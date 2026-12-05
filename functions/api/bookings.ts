import {
  Env,
  PagesContext,
  SERVICES_CATALOG,
  VALID_TIME_SLOTS,
  ensureSchema,
  generateBookingCode,
  jsonResponse,
} from "../_lib/db";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function overlaps(
  startA: number,
  durationA: number,
  startB: number,
  durationB: number
): boolean {
  return startA < startB + durationB && startB < startA + durationA;
}

// Optional Telegram alert for a new booking. No-op until both secrets are
// set in Cloudflare; a failed alert never fails the booking itself.
async function notifyNewBooking(
  env: Env,
  booking: {
    code: string;
    serviceName: string;
    date: string;
    time: string;
    name: string;
    phone: string;
    note: string;
  }
): Promise<void> {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return;
  try {
    const jalaliDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      timeZone: "Asia/Tehran",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${booking.date}T12:00:00Z`));
    const lines = [
      "رزرو جدید — لنا",
      `خدمت: ${booking.serviceName}`,
      `تاریخ: ${jalaliDate} ساعت ${booking.time}`,
      `نام: ${booking.name}`,
      `تلفن: ${booking.phone}`,
      `کد پیگیری: ${booking.code}`,
    ];
    if (booking.note) lines.push(`توضیحات: ${booking.note}`);
    await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: lines.join("\n"),
        }),
      }
    );
  } catch (err) {
    console.error("Telegram booking notification failed:", err);
  }
}

export async function onRequestGet({ request, env }: PagesContext): Promise<Response> {
  if (!env.DB) {
    return jsonResponse({ bookedTimes: [], warning: "DB binding not configured" });
  }
  const url = new URL(request.url);
  const date = url.searchParams.get("date") || "";
  if (!DATE_RE.test(date)) {
    return jsonResponse({ error: "فرمت تاریخ معتبر نیست." }, 400);
  }

  const serviceId = url.searchParams.get("serviceId") || "";
  const requestedDuration = Math.max(SERVICES_CATALOG[serviceId]?.duration ?? 0, 1);

  try {
    await ensureSchema(env.DB);
    const { results } = await env.DB
      .prepare(
        `SELECT booking_time, duration FROM bookings WHERE booking_date = ? AND status != 'cancelled'`
      )
      .bind(date)
      .all<{ booking_time: string; duration: number }>();

    const bookedTimes = VALID_TIME_SLOTS.filter(slot =>
      results.some(booking =>
        overlaps(
          toMinutes(slot),
          requestedDuration,
          toMinutes(booking.booking_time),
          booking.duration
        )
      )
    );
    return jsonResponse({ bookedTimes });
  } catch (err) {
    console.error("GET /api/bookings error:", err);
    return jsonResponse({ error: "خطا در بررسی ساعت‌های خالی." }, 500);
  }
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  if (!env.DB) {
    return jsonResponse(
      { error: "دیتابیس کلادفلر (D1 binding = DB) هنوز متصل نشده است." },
      500
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "درخواست نامعتبر است." }, 400);
  }

  const serviceId = typeof body.serviceId === "string" ? body.serviceId.trim() : "";
  const date = typeof body.date === "string" ? body.date.trim() : "";
  const time = typeof body.time === "string" ? body.time.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.replace(/\D/g, "") : "";
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 500) : "";

  const service = SERVICES_CATALOG[serviceId];
  if (!service) {
    return jsonResponse({ error: "خدمت انتخاب‌شده معتبر نیست." }, 400);
  }
  if (!DATE_RE.test(date)) {
    return jsonResponse({ error: "تاریخ انتخاب‌شده معتبر نیست." }, 400);
  }
  if (new Date(`${date}T12:00:00Z`).getUTCDay() === 5) {
    return jsonResponse({ error: "جمعه‌ها نوبت داده نمی‌شود؛ لطفاً روز دیگری انتخاب کنید." }, 400);
  }
  if (!VALID_TIME_SLOTS.includes(time)) {
    return jsonResponse({ error: "ساعت انتخاب‌شده معتبر نیست." }, 400);
  }
  const [hours, minutes] = time.split(":").map(Number);
  if (hours * 60 + minutes + service.duration > 19 * 60) {
    return jsonResponse({ error: "زمان این خدمت با ساعت پایان کار سازگار نیست." }, 400);
  }
  if (name.length < 3 || name.length > 100) {
    return jsonResponse({ error: "لطفاً نام و نام خانوادگی معتبر وارد کنید." }, 400);
  }
  if (phone.length < 10 || phone.length > 12) {
    return jsonResponse({ error: "شماره تماس معتبر وارد کنید." }, 400);
  }

  try {
    await ensureSchema(env.DB);

    const { results: existing } = await env.DB
      .prepare(
        `SELECT booking_time, duration FROM bookings WHERE booking_date = ? AND status != 'cancelled'`
      )
      .bind(date)
      .all<{ booking_time: string; duration: number }>();

    const conflict = existing.some(booking =>
      overlaps(
        toMinutes(time),
        service.duration,
        toMinutes(booking.booking_time),
        booking.duration
      )
    );

    if (conflict) {
      return jsonResponse({ error: "این ساعت با نوبت دیگری هم‌پوشانی دارد؛ لطفاً ساعت دیگری انتخاب کنید." }, 409);
    }

    const code = generateBookingCode();
    await env.DB
      .prepare(
        `INSERT INTO bookings (code, service_id, service_name, price, duration, booking_date, booking_time, customer_name, customer_phone, note, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
      )
      .bind(code, serviceId, service.name, service.price, service.duration, date, time, name, phone, note)
      .run();

    await notifyNewBooking(env, {
      code,
      serviceName: service.name,
      date,
      time,
      name,
      phone,
      note,
    });

    return jsonResponse(
      {
        booking: {
          code,
          serviceId,
          serviceName: service.name,
          date,
          time,
          duration: service.duration,
          status: "pending",
        },
      },
      201
    );
  } catch (err) {
    console.error("POST /api/bookings error:", err);
    return jsonResponse({ error: "خطا در ثبت نوبت؛ لطفاً دوباره تلاش کنید." }, 500);
  }
}
