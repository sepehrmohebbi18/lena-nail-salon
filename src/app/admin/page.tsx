"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import { formatPrice, toPersianDigits } from "@/components/data";

type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

type AdminBooking = {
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
};

const TOKEN_KEY = "lena_admin_token";

const STATUS_META: Record<BookingStatus, { label: string; badge: string }> = {
  pending: { label: "در انتظار تأیید", badge: "bg-[#fef3c7] text-[#b45309] border-[#fde68a]" },
  confirmed: { label: "تأیید شده", badge: "bg-[#e0f2fe] text-[#0369a1] border-[#bae6fd]" },
  completed: { label: "انجام شده", badge: "bg-[#dcfce7] text-[#15803d] border-[#bbf7d0]" },
  cancelled: { label: "لغو شده", badge: "bg-[#fee2e2] text-[#b91c1c] border-[#fecaca]" },
};

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | BookingStatus>("all");
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setBookings([]);
  }, []);

  const fetchBookings = useCallback(
    async (authToken: string) => {
      setLoadingList(true);
      setListError("");
      try {
        const res = await fetch("/api/admin/bookings", {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          throw new Error("API کلادفلر در دسترس نیست (این پنل روی نسخه منتشرشده در Cloudflare Pages کار می‌کند).");
        }
        const data = (await res.json()) as { bookings?: AdminBooking[]; error?: string };
        if (res.status === 401) {
          logout();
          setLoginError("نشست شما منقضی شده؛ لطفاً دوباره وارد شوید.");
          return;
        }
        if (!res.ok) throw new Error(data.error || "خطا در دریافت رزروها.");
        setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      } catch (err) {
        setListError(err instanceof Error ? err.message : "خطا در ارتباط با سرور.");
      } finally {
        setLoadingList(false);
      }
    },
    [logout]
  );

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY);
    if (saved) {
      setToken(saved);
      fetchBookings(saved);
    }
    setReady(true);
  }, [fetchBookings]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("سرور احراز هویت در دسترس نیست (روی Cloudflare Pages فعال می‌شود).");
      }
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) throw new Error(data.error || "ورود ناموفق بود.");
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword("");
      await fetchBookings(data.token);
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "خطا در ورود.");
    } finally {
      setLoggingIn(false);
    }
  };

  const updateStatus = async (id: number, status: BookingStatus) => {
    if (!token) return;
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setBookings(prev => prev.map(b => (b.id === id ? { ...b, status } : b)));
      }
    } finally {
      setBusyId(null);
    }
  };

  const deleteBooking = async (id: number, customerName: string) => {
    if (!token) return;
    if (!window.confirm(`رزرو «${customerName}» برای همیشه حذف شود؟`)) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/bookings?id=${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setBookings(prev => prev.filter(b => b.id !== id));
      }
    } finally {
      setBusyId(null);
    }
  };

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      pending: bookings.filter(b => b.status === "pending").length,
      confirmed: bookings.filter(b => b.status === "confirmed").length,
      completed: bookings.filter(b => b.status === "completed").length,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter(b => {
      if (filterStatus !== "all" && b.status !== filterStatus) return false;
      if (!q) return true;
      return (
        b.customer_name.toLowerCase().includes(q) ||
        b.customer_phone.includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.service_name.toLowerCase().includes(q)
      );
    });
  }, [bookings, filterStatus, search]);

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center bg-base">
        <LoaderCircle className="size-8 animate-spin text-deeprose" />
      </div>
    );
  }

  if (!token) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-base px-4 py-12">
        <div className="w-full max-w-md rounded-[30px] border border-line bg-white p-8 shadow-[0_24px_70px_rgba(166,61,110,.14)]">
          <div className="text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-mid/70 text-deeprose">
              <Lock className="size-6" />
            </span>
            <p className="mt-4 text-[10px] font-black tracking-[.18em] text-rosegold">LENA ADMIN</p>
            <h1 className="mt-2 text-2xl font-black text-plum">پنل مدیریت سالن لنا</h1>
            <p className="mt-2 text-xs leading-6 text-softplum">برای مشاهده و مدیریت رزروهای مشتریان، رمز عبور مدیریت را وارد کنید.</p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-5">
            <label className="block text-xs font-black text-plum">
              رمز عبور مدیریت
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoFocus
                placeholder="رمز عبور را وارد کنید..."
                className="mt-2 w-full rounded-2xl border border-line bg-base px-4 py-3.5 text-sm font-bold text-plum outline-none transition focus:border-deeprose focus:bg-white focus:ring-4 focus:ring-deeprose/10"
              />
            </label>

            {loginError && (
              <p className="rounded-xl bg-[#ffe9ea] px-4 py-3 text-xs font-bold leading-6 text-[#c2454f]" role="alert">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#c2839a] to-deeprose py-4 text-sm font-black text-white shadow-[0_14px_30px_rgba(166,61,110,.22)] transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              {loggingIn ? <LoaderCircle className="size-5 animate-spin" /> : "ورود به پنل مدیریت"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-softplum transition hover:text-deeprose">
              <ArrowRight className="size-3.5" /> بازگشت به سایت
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-base text-plum">
      <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-rosesoft to-deeprose text-white">
              <Sparkles className="size-5" />
            </span>
            <div>
              <h1 className="text-base font-black sm:text-lg">پنل مدیریت رزروها — سالن لنا</h1>
              <p className="text-[11px] font-semibold text-softplum">مشاهده، تأیید و پیگیری نوبت‌های ثبت‌شده</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchBookings(token)}
              disabled={loadingList}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-extrabold text-plum transition hover:border-rosesoft hover:text-deeprose disabled:opacity-50"
            >
              <RefreshCw className={`size-3.5 ${loadingList ? "animate-spin" : ""}`} /> بروزرسانی
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-extrabold text-plum transition hover:border-rosesoft hover:text-deeprose"
            >
              مشاهده سایت
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full bg-soft px-4 py-2 text-xs font-extrabold text-deeprose transition hover:bg-deeprose hover:text-white"
            >
              <LogOut className="size-3.5" /> خروج
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-[24px] border border-line bg-white p-5">
            <p className="text-xs font-bold text-softplum">کل رزروها</p>
            <p className="mt-2 text-2xl font-black text-plum">{toPersianDigits(stats.total)}</p>
          </div>
          <div className="rounded-[24px] border border-line bg-white p-5">
            <p className="text-xs font-bold text-[#b45309]">در انتظار تأیید</p>
            <p className="mt-2 text-2xl font-black text-[#b45309]">{toPersianDigits(stats.pending)}</p>
          </div>
          <div className="rounded-[24px] border border-line bg-white p-5">
            <p className="text-xs font-bold text-[#0369a1]">تأیید شده</p>
            <p className="mt-2 text-2xl font-black text-[#0369a1]">{toPersianDigits(stats.confirmed)}</p>
          </div>
          <div className="rounded-[24px] border border-line bg-white p-5">
            <p className="text-xs font-bold text-[#15803d]">انجام شده</p>
            <p className="mt-2 text-2xl font-black text-[#15803d]">{toPersianDigits(stats.completed)}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-[24px] border border-line bg-white p-4 sm:flex-row sm:items-center">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:pb-0">
            {(
              [
                ["all", "همه"],
                ["pending", "در انتظار"],
                ["confirmed", "تأیید شده"],
                ["completed", "انجام شده"],
                ["cancelled", "لغو شده"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilterStatus(key)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                  filterStatus === key
                    ? "bg-plum text-white"
                    : "border border-line bg-base text-softplum hover:border-rosesoft"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-rosesoft" />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="جستجو نام، تلفن یا کد پیگیری..."
              className="w-full rounded-full border border-line bg-base py-2.5 pl-4 pr-10 text-xs font-bold text-plum outline-none transition focus:border-deeprose focus:bg-white"
            />
          </div>
        </div>

        {listError && (
          <div className="mt-6 rounded-2xl border border-[#fecaca] bg-[#ffe9ea] p-4 text-xs font-bold leading-6 text-[#c2454f]">
            {listError}
          </div>
        )}

        {loadingList && bookings.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-softplum">
            <LoaderCircle className="size-8 animate-spin text-deeprose" />
            <p className="text-xs font-bold">در حال دریافت رزروها...</p>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="mt-6 rounded-[28px] border border-dashed border-rosesoft/50 bg-white/70 p-12 text-center">
            <p className="text-sm font-black text-plum">هنوز رزروی با این مشخصات ثبت نشده است.</p>
            <p className="mt-2 text-xs text-softplum">هر رزروی که مشتریان در سایت ثبت کنند، بلافاصله اینجا نمایش داده می‌شود.</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            {filteredBookings.map(item => {
              const meta = STATUS_META[item.status] || STATUS_META.pending;
              const isBusy = busyId === item.id;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between gap-5 rounded-[26px] border border-line bg-white p-5 shadow-[0_8px_28px_rgba(166,61,110,.05)] transition hover:border-rosesoft/70 lg:flex-row lg:items-center"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-soft px-3 py-1 text-[11px] font-black tracking-wider text-deeprose" dir="ltr">
                        {item.code}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[11px] font-extrabold ${meta.badge}`}>
                        {meta.label}
                      </span>
                      <span className="text-sm font-black text-plum">{item.customer_name}</span>
                      <a
                        href={`tel:${item.customer_phone}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-base px-3 py-1 text-xs font-bold text-deeprose transition hover:bg-mid"
                        dir="ltr"
                      >
                        <Phone className="size-3" /> {toPersianDigits(item.customer_phone)}
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-softplum">
                      <span className="text-plum">{item.service_name} ({formatPrice(item.price)})</span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="size-3.5 text-rosegold" />
                        <span dir="ltr">{toPersianDigits(item.booking_date)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="size-3.5 text-rosegold" />
                        ساعت {toPersianDigits(item.booking_time)}
                      </span>
                    </div>

                    {item.note && (
                      <p className="rounded-xl bg-base px-3.5 py-2 text-xs leading-6 text-softplum">
                        <strong className="text-plum">توضیحات مشتری:</strong> {item.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4 lg:border-t-0 lg:pt-0">
                    {item.status !== "confirmed" && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => updateStatus(item.id, "confirmed")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#e0f2fe] px-3.5 py-2 text-xs font-extrabold text-[#0369a1] transition hover:bg-[#0369a1] hover:text-white disabled:opacity-50"
                      >
                        <CheckCircle2 className="size-3.5" /> تأیید
                      </button>
                    )}
                    {item.status !== "completed" && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => updateStatus(item.id, "completed")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#dcfce7] px-3.5 py-2 text-xs font-extrabold text-[#15803d] transition hover:bg-[#15803d] hover:text-white disabled:opacity-50"
                      >
                        انجام شد
                      </button>
                    )}
                    {item.status !== "cancelled" && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => updateStatus(item.id, "cancelled")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#fee2e2] px-3.5 py-2 text-xs font-extrabold text-[#b91c1c] transition hover:bg-[#b91c1c] hover:text-white disabled:opacity-50"
                      >
                        <XCircle className="size-3.5" /> لغو
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => deleteBooking(item.id, item.customer_name)}
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-2 text-xs font-bold text-softplum transition hover:border-[#b91c1c] hover:text-[#b91c1c] disabled:opacity-50"
                      title="حذف رزرو"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
