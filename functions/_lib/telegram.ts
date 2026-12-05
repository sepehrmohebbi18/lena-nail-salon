import { Env } from "./db";

export interface BookingNotification {
  code: string;
  serviceName: string;
  price: number;
  date: string;
  time: string;
  customerName: string;
  customerPhone: string;
  note: string;
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

export async function sendBookingTelegramAlert(env: Env, booking: BookingNotification): Promise<void> {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const rawChatIds = env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !rawChatIds) return;

  const chatIds = rawChatIds
    .split(",")
    .map(id => id.trim())
    .filter(Boolean);

  if (chatIds.length === 0) return;

  const lines = [
    "💅 <b>رزرو جدید — لنا</b>",
    "",
    `🔖 <b>کد پیگیری:</b> <code>${escapeHtml(booking.code)}</code>`,
    `👤 <b>نام مشتری:</b> ${escapeHtml(booking.customerName)}`,
    `📞 <b>شماره تماس:</b> <code>${escapeHtml(booking.customerPhone)}</code>`,
    `✨ <b>خدمت:</b> ${escapeHtml(booking.serviceName)} (${toPersianDigits(booking.price.toLocaleString("en-US"))} تومان)`,
    `📅 <b>تاریخ:</b> ${new Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: "Asia/Tehran", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${booking.date}T12:00:00Z`))}`,
    `⏰ <b>ساعت:</b> ${toPersianDigits(booking.time)}`,
  ];

  if (booking.note) {
    lines.push(`📝 <b>توضیحات:</b> ${escapeHtml(booking.note)}`);
  }

  const text = lines.join("\n");
  const endpoint = `https://api.telegram.org/bot${token}/sendMessage`;

  await Promise.allSettled(
    chatIds.map(async chatId => {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
        });
        if (!res.ok) {
          console.error("Telegram API error:", res.status, await res.text());
        }
      } catch (err) {
        console.error("Telegram fetch failed:", err);
      }
    })
  );
}
