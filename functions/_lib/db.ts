export interface D1Result<T = unknown> {
  results: T[];
  success: boolean;
  meta: Record<string, unknown>;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec(query: string): Promise<unknown>;
}

export interface Env {
  DB?: D1Database;
  ADMIN_PASSWORD?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

export interface PagesContext {
  request: Request;
  env: Env;
}

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface BookingRow {
  id: number;
  code: string;
  service_id: string;
  service_name: string;
  price: number;
  duration: number;
  booking_date: string;
  booking_time: string;
  customer_name: string;
  customer_phone: string;
  note: string;
  status: BookingStatus;
  created_at: string;
}

export const SERVICES_CATALOG: Record<string, { name: string; price: number; duration: number }> = {
  extensions: { name: "کاشت ناخن", price: 1000000, duration: 120 },
  laminate: { name: "لمینیت ناخن", price: 550000, duration: 90 },
  "gel-polish": { name: "ژلیش ساده دست / پا", price: 450000, duration: 60 },
  "pedicure-gel": { name: "ژلیش پا + موادگذاری شست پا", price: 550000, duration: 75 },
  "nail-art": { name: "طراحی و دیزاین", price: 25000, duration: 45 },
};

export const VALID_TIME_SLOTS = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
export const VALID_STATUSES: BookingStatus[] = ["pending", "confirmed", "completed", "cancelled"];

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export function generateBookingCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "LN-";
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function ensureSchema(db: D1Database): Promise<void> {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT NOT NULL UNIQUE,
        service_id TEXT NOT NULL,
        service_name TEXT NOT NULL,
        price INTEGER NOT NULL,
        duration INTEGER NOT NULL,
        booking_date TEXT NOT NULL,
        booking_time TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        note TEXT DEFAULT '',
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`
    )
    .run();
}
