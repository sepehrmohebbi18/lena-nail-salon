"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { CalendarCheck, CalendarDays, Check, CheckCircle2, ChevronDown, Clock3, Download, LoaderCircle, Phone, ShieldCheck, UserRound } from "lucide-react";
import { BUSINESS, SERVICES, TIME_SLOTS, formatDuration, formatPrice, toPersianDigits } from "./data";

type SuccessBooking = { code: string; service: string; date: string; time: string; duration: number };
const inputClass = "mt-2 w-full rounded-2xl border border-line bg-base px-4 py-3.5 text-sm font-bold text-plum outline-none transition placeholder:font-normal placeholder:text-rosesoft/70 focus:border-deeprose focus:bg-white focus:ring-4 focus:ring-deeprose/10";
const toEnglishDigits = (value: string) => value.replace(/[\u06F0-\u06F9]/g, d => String("\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9".indexOf(d))).replace(/[\u0660-\u0669]/g, d => String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(d)));

export default function BookingForm() {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [loadingTimes, setLoadingTimes] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<SuccessBooking | null>(null);

  const service = SERVICES.find(item => item.id === serviceId) ?? SERVICES[0];
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const maxDate = useMemo(() => { const value = new Date(); value.setDate(value.getDate() + 60); return value.toISOString().slice(0, 10); }, []);
  const isFriday = Boolean(date) && new Date(`${date}T12:00:00Z`).getUTCDay() === 5;
  const allowedTimes = TIME_SLOTS.filter(slot => {
    const [hours, minutes] = slot.split(":").map(Number);
    return hours * 60 + minutes + service.duration <= 19 * 60;
  });

  useEffect(() => {
    const selectService = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (SERVICES.some(item => item.id === id)) { setServiceId(id); setTime(""); setSuccess(null); setError(""); }
    };
    window.addEventListener("lena:select-service", selectService);
    return () => window.removeEventListener("lena:select-service", selectService);
  }, []);

  useEffect(() => {
    if (!date || isFriday) { setBookedTimes([]); return; }
    const controller = new AbortController();
    setLoadingTimes(true);
    fetch(`/api/bookings?date=${date}&serviceId=${serviceId}`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) return { bookedTimes: [] };
        return response.json() as Promise<{ bookedTimes?: string[] }>;
      })
      .then(data => setBookedTimes(Array.isArray(data.bookedTimes) ? data.bookedTimes : []))
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return;
        setBookedTimes([]);
      })
      .finally(() => { if (!controller.signal.aborted) setLoadingTimes(false); });
    return () => controller.abort();
  }, [date, isFriday, serviceId]);

  useEffect(() => {
    if (time && (!allowedTimes.includes(time) || bookedTimes.includes(time))) setTime("");
  }, [allowedTimes, bookedTimes, time]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (isFriday) { setError("سالن لنا جمعه‌ها تعطیل است؛ لطفاً روز دیگری انتخاب کنید."); return; }
    if (!date || !time) { setError("لطفاً تاریخ و ساعت مراجعه را انتخاب کنید."); return; }
    const normalizedPhone = toEnglishDigits(phone).replace(/\D/g, "");
    if (normalizedPhone.length < 10 || normalizedPhone.length > 12) { setError("شماره تماس معتبر وارد کنید."); return; }
    if (name.trim().length < 3) { setError("لطفاً نام و نام خانوادگی را وارد کنید."); return; }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId, date, time, name: name.trim(), phone: normalizedPhone, note: note.trim() }),
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("سرور ثبت نوبت در دسترس نیست (این بخش روی کلادفلر فعال می‌شود).");
      }
      const data = (await response.json()) as { error?: string; booking?: { code: string } };
      if (!response.ok || !data.booking) throw new Error(data.error || "ثبت نوبت انجام نشد.");
      setSuccess({ code: data.booking.code, service: service.name, date, time, duration: service.duration });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "خطا در ارتباط با سرور؛ دوباره تلاش کنید.");
      if (date) {
        const refreshed = await fetch(`/api/bookings?date=${date}&serviceId=${serviceId}`)
          .then(result => (result.ok ? result.json() : null))
          .catch(() => null) as { bookedTimes?: string[] } | null;
        if (refreshed?.bookedTimes) setBookedTimes(refreshed.bookedTimes);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const downloadCalendar = () => {
    if (!success) return;
    const [hours, minutes] = success.time.split(":").map(Number);
    const end = hours * 60 + minutes + success.duration;
    const compactDate = success.date.replaceAll("-", "");
    const compactTime = success.time.replace(":", "") + "00";
    const endTime = `${String(Math.floor(end / 60)).padStart(2, "0")}${String(end % 60).padStart(2, "0")}00`;
    const content = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Lena Nail Salon//FA", "BEGIN:VEVENT", `UID:${success.code}@lena-nail`, `DTSTART:${compactDate}T${compactTime}`, `DTEND:${compactDate}T${endTime}`, `SUMMARY:نوبت ${success.service} — سالن ناخن لنا`, `LOCATION:${BUSINESS.address}`, `DESCRIPTION:کد پیگیری ${success.code}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/calendar;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `lena-${success.code}.ics`; anchor.click();
    URL.revokeObjectURL(url);
  };

  if (success) return (
    <div className="animate-enter rounded-[30px] border border-line bg-white p-7 text-center text-plum shadow-[0_24px_70px_rgba(166,61,110,.14)] sm:p-10" aria-live="polite">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#e8f3ea] text-[#4f8d61]"><CheckCircle2 className="size-8" /></span>
      <p className="mt-5 text-[11px] font-black tracking-widest text-rosegold">BOOKING RECEIVED</p>
      <h3 className="mt-2 text-2xl font-black">درخواست نوبت شما ثبت شد</h3>
      <p className="mx-auto mt-3 max-w-md text-xs leading-7 text-softplum">نوبت شما با موفقیت در سیستم ثبت شد. کد پیگیری را نزد خود نگه دارید؛ در صورت نیاز می‌توانید با سالن تماس بگیرید.</p>
      <div className="mx-auto mt-6 max-w-md rounded-2xl border border-dashed border-rosesoft/60 bg-soft p-5">
        <p className="text-[10px] font-bold text-softplum">کد پیگیری</p>
        <p className="mt-1 text-2xl font-black tracking-[.12em] text-deeprose" dir="ltr">{success.code}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-rosesoft/30 pt-4 text-[11px] font-bold text-plum">
          <span>{success.service}</span><span dir="ltr">{toPersianDigits(success.date)}</span><span>{toPersianDigits(success.time)}</span>
        </div>
      </div>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={BUSINESS.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-plum px-6 py-3.5 text-xs font-black text-white transition hover:bg-deeprose"><Phone className="size-4" /> تماس با سالن</a>
        <button type="button" onClick={downloadCalendar} className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-xs font-black text-plum transition hover:border-rosesoft hover:text-deeprose"><Download className="size-4" /> افزودن به تقویم</button>
        <button type="button" onClick={() => { setSuccess(null); setDate(""); setTime(""); setName(""); setPhone(""); setNote(""); }} className="rounded-full border border-line bg-white px-6 py-3.5 text-xs font-black text-plum transition hover:border-rosesoft hover:text-deeprose">ثبت نوبت دیگر</button>
      </div>
    </div>
  );

  return (
    <form onSubmit={submit} className="rounded-[30px] border border-line bg-white p-6 text-plum shadow-[0_24px_70px_rgba(166,61,110,.14)] sm:p-8 lg:p-10" noValidate>
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-[10px] font-black tracking-[.16em] text-rosegold">ONLINE APPOINTMENT</p><h3 className="mt-2 text-xl font-black sm:text-2xl">رزرو آنلاین نوبت</h3></div>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mid/70 text-deeprose"><CalendarCheck className="size-5" /></span>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-black sm:col-span-2">خدمت موردنظر
          <span className="relative block"><select value={serviceId} onChange={event => { setServiceId(event.target.value); setTime(""); }} className={`${inputClass} appearance-none [-webkit-appearance:none] [-moz-appearance:none] pl-11`}>{SERVICES.map(item => <option key={item.id} value={item.id}>{item.name} — {formatPrice(item.price)}</option>)}</select><ChevronDown className="pointer-events-none absolute left-4 top-1/2 mt-1 size-4 -translate-y-1/2 text-softplum" /></span>
        </label>
        <label className="text-xs font-black">نام و نام خانوادگی
          <span className="relative block"><UserRound className="absolute right-4 top-[27px] size-4 text-rosesoft" /><input value={name} onChange={event => setName(event.target.value)} required minLength={3} autoComplete="name" placeholder="نام شما" className={`${inputClass} pr-11`} /></span>
        </label>
        <label className="text-xs font-black">شماره تماس
          <span className="relative block"><Phone className="absolute right-4 top-[27px] size-4 text-rosesoft" /><input value={phone} onChange={event => setPhone(event.target.value)} required inputMode="tel" autoComplete="tel" placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷" className={`${inputClass} pr-11`} dir="rtl" /></span>
        </label>
        <label className="text-xs font-black sm:col-span-2">تاریخ مراجعه
          <span className="relative block"><CalendarDays className="pointer-events-none absolute right-4 top-[27px] size-4 text-rosesoft" /><input type="date" value={date} min={today} max={maxDate} onChange={event => { setDate(event.target.value); setTime(""); setError(""); }} required className={`${inputClass} pr-11`} /></span>
          {isFriday && <span className="mt-2 block text-[11px] font-bold text-coral">جمعه‌ها تعطیل هستیم؛ لطفاً شنبه تا پنجشنبه را انتخاب کنید.</span>}
        </label>
      </div>

      <fieldset className="mt-6" disabled={!date || isFriday || loadingTimes}>
        <legend className="flex w-full items-center justify-between text-xs font-black">ساعت مراجعه {loadingTimes && <span className="flex items-center gap-1 text-[10px] font-semibold text-softplum"><LoaderCircle className="size-3 animate-spin" /> بررسی نوبت‌ها</span>}</legend>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {TIME_SLOTS.map(slot => {
            const allowed = allowedTimes.includes(slot);
            const booked = bookedTimes.includes(slot);
            const disabled = !allowed || booked;
            return <button key={slot} type="button" disabled={disabled} onClick={() => setTime(slot)} aria-pressed={time === slot} title={!allowed ? "زمان این خدمت با ساعت پایان کار سالن سازگار نیست" : booked ? "این ساعت قبلاً رزرو شده است" : `انتخاب ساعت ${toPersianDigits(slot)}`} className={`rounded-xl border py-3 text-xs font-black transition disabled:cursor-not-allowed disabled:border-transparent disabled:bg-soft disabled:text-rosesoft/60 disabled:line-through ${time === slot ? "border-deeprose bg-deeprose text-white" : "border-line bg-white text-plum hover:border-rosesoft hover:bg-soft"}`}>{toPersianDigits(slot)}</button>;
          })}
        </div>
        {!date && <p className="mt-2 text-[10px] font-semibold text-softplum/80">برای دیدن ساعت‌های خالی ابتدا تاریخ را انتخاب کنید.</p>}
      </fieldset>

      <label className="mt-6 block text-xs font-black">توضیحات <span className="font-normal text-softplum">(اختیاری)</span>
        <textarea value={note} onChange={event => setNote(event.target.value)} maxLength={500} rows={3} placeholder="فرم یا دیزاین موردنظرتان را بنویسید..." className={`${inputClass} resize-none`} />
      </label>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-soft px-4 py-3 text-[11px] font-bold text-softplum">
        <span className="flex items-center gap-2"><Clock3 className="size-4 text-rosegold" /> زمان تقریبی: {formatDuration(service.duration)}</span>
        <span>شروع از <strong className="text-deeprose">{formatPrice(service.price)}</strong></span>
      </div>

      {error && <p className="mt-4 rounded-xl bg-[#ffe9ea] px-4 py-3 text-xs font-bold leading-6 text-[#c2454f]" role="alert">{error}</p>}
      <button type="submit" disabled={submitting || isFriday} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#c2839a] to-deeprose py-4 text-sm font-black text-white shadow-[0_14px_30px_rgba(166,61,110,.22)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(166,61,110,.28)] disabled:cursor-not-allowed disabled:opacity-60">
        {submitting ? <><LoaderCircle className="size-5 animate-spin" /> در حال ثبت نوبت...</> : <><Check className="size-5" /> ثبت نوبت در سالن لنا</>}
      </button>
      <p className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] font-semibold leading-5 text-softplum"><ShieldCheck className="size-3.5 shrink-0 text-rosesoft" /> اطلاعات شما فقط برای هماهنگی نوبت استفاده می‌شود.</p>
    </form>
  );
}
