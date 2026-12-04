import { createAdminToken } from "../../_lib/auth";
import { PagesContext, jsonResponse } from "../../_lib/db";

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  if (!env.ADMIN_PASSWORD) {
    return jsonResponse(
      { error: "رمز عبور ادمین (ADMIN_PASSWORD) در تنظیمات کلادفلر تعریف نشده است." },
      500
    );
  }

  let body: { password?: unknown };
  try {
    body = (await request.json()) as { password?: unknown };
  } catch {
    return jsonResponse({ error: "درخواست نامعتبر است." }, 400);
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!password || password !== env.ADMIN_PASSWORD) {
    return jsonResponse({ error: "رمز عبور اشتباه است." }, 401);
  }

  const token = await createAdminToken(env.ADMIN_PASSWORD);
  return jsonResponse({ token });
}
