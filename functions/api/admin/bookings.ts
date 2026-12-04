import { requireAdmin } from "../../_lib/auth";
import {
  BookingRow,
  BookingStatus,
  PagesContext,
  VALID_STATUSES,
  ensureSchema,
  jsonResponse,
} from "../../_lib/db";

export async function onRequestGet({ request, env }: PagesContext): Promise<Response> {
  const authError = await requireAdmin(request, env);
  if (authError) return authError;

  if (!env.DB) {
    return jsonResponse({ error: "دیتابیس D1 متصل نشده است." }, 500);
  }

  try {
    await ensureSchema(env.DB);
    const { results } = await env.DB
      .prepare(
        `SELECT id, code, service_id, service_name, price, duration, booking_date, booking_time, customer_name, customer_phone, note, status, created_at
         FROM bookings
         ORDER BY booking_date DESC, booking_time DESC, id DESC`
      )
      .all<BookingRow>();

    return jsonResponse({ bookings: results });
  } catch (err) {
    console.error("GET /api/admin/bookings error:", err);
    return jsonResponse({ error: "خطا در دریافت لیست رزروها." }, 500);
  }
}

export async function onRequestPatch({ request, env }: PagesContext): Promise<Response> {
  const authError = await requireAdmin(request, env);
  if (authError) return authError;

  if (!env.DB) {
    return jsonResponse({ error: "دیتابیس D1 متصل نشده است." }, 500);
  }

  let body: { id?: unknown; status?: unknown };
  try {
    body = (await request.json()) as { id?: unknown; status?: unknown };
  } catch {
    return jsonResponse({ error: "درخواست نامعتبر است." }, 400);
  }

  const id = typeof body.id === "number" ? body.id : Number(body.id);
  const status = typeof body.status === "string" ? (body.status as BookingStatus) : null;

  if (!Number.isInteger(id) || id <= 0) {
    return jsonResponse({ error: "شناسه رزرو معتبر نیست." }, 400);
  }
  if (!status || !VALID_STATUSES.includes(status)) {
    return jsonResponse({ error: "وضعیت انتخاب‌شده معتبر نیست." }, 400);
  }

  try {
    await ensureSchema(env.DB);
    await env.DB.prepare(`UPDATE bookings SET status = ? WHERE id = ?`).bind(status, id).run();
    return jsonResponse({ ok: true, id, status });
  } catch (err) {
    console.error("PATCH /api/admin/bookings error:", err);
    return jsonResponse({ error: "خطا در بروزرسانی وضعیت رزرو." }, 500);
  }
}

export async function onRequestDelete({ request, env }: PagesContext): Promise<Response> {
  const authError = await requireAdmin(request, env);
  if (authError) return authError;

  if (!env.DB) {
    return jsonResponse({ error: "دیتابیس D1 متصل نشده است." }, 500);
  }

  const url = new URL(request.url);
  const idParam = url.searchParams.get("id");
  const id = Number(idParam);

  if (!Number.isInteger(id) || id <= 0) {
    return jsonResponse({ error: "شناسه رزرو معتبر نیست." }, 400);
  }

  try {
    await ensureSchema(env.DB);
    await env.DB.prepare(`DELETE FROM bookings WHERE id = ?`).bind(id).run();
    return jsonResponse({ ok: true, id });
  } catch (err) {
    console.error("DELETE /api/admin/bookings error:", err);
    return jsonResponse({ error: "خطا در حذف رزرو." }, 500);
  }
}
