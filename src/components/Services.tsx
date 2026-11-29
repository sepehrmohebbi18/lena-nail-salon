"use client";

import { ArrowLeft, Check, Clock3, Gift, Hand, Layers3, Paintbrush, RefreshCw, Sparkles } from "lucide-react";
import { PRICE_LIST_BASE, PRICE_LIST_DESIGNS, SERVICES, formatDuration, formatPrice } from "./data";

const ICONS = [Layers3, RefreshCw, Hand, Sparkles, Paintbrush];

export default function Services() {
  const bookService = (id: string) => {
    window.dispatchEvent(new CustomEvent("lena:select-service", { detail: id }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="services" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[11px] font-black tracking-[.18em] text-rosegold"><span className="h-px w-9 bg-rosegold" /> LENA SERVICES</p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-plum sm:text-4xl lg:text-[46px]">خدمات ناخن لنا</h2>
            <p className="mt-4 text-sm leading-8 text-softplum sm:text-base">مراقبت تخصصی، فرم‌دهی دقیق و طراحی ماندگار؛ متناسب با فرم دست و سبک زندگی شما.</p>
          </div>
          <p className="max-w-xs border-r-2 border-mid pr-4 text-xs font-semibold leading-6 text-softplum">قیمت‌های پایه برای انتخاب اولیه است؛ تعرفه نهایی پس از بررسی فرم و دیزاین اعلام می‌شود.</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[index];
            const wide = index < 2;
            return (
              <article key={service.id} className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-white p-6 shadow-[0_8px_30px_rgba(166,61,110,.045)] transition-all duration-300 hover:-translate-y-1.5 hover:border-rosesoft/70 hover:shadow-[0_22px_50px_rgba(166,61,110,.12)] sm:p-7 ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <span className="absolute -left-12 -top-12 size-32 rounded-full bg-mid/40 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className={`grid size-13 place-items-center rounded-2xl transition-colors ${service.accent.chip}`}><Icon className="size-6" strokeWidth={1.7} /></span>
                  <span className="pt-1 text-[9px] font-semibold tracking-[.12em] text-rosesoft/70" dir="ltr">{service.english}</span>
                </div>
                <h3 className="relative mt-6 text-lg font-black text-plum sm:text-xl">{service.name}</h3>
                <p className="relative mt-3 min-h-[56px] text-[13px] leading-7 text-softplum">{service.description}</p>
                <ul className="relative mt-4 space-y-2">
                  {service.features.map(feature => <li key={feature} className="flex items-center gap-2 text-[11px] font-bold text-plum/75"><Check className="size-3.5 text-rosesoft" />{feature}</li>)}
                </ul>
                <div className="relative mt-6 flex items-center gap-2 text-[11px] font-bold text-softplum"><Clock3 className="size-4 text-rosegold" /> حدود {formatDuration(service.duration)}</div>
                <div className="relative mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-end sm:justify-between">
                  <div><p className="text-[10px] font-semibold text-softplum">شروع قیمت از</p><p className="mt-1 text-base font-black text-deeprose">{formatPrice(service.price)}</p></div>
                  <button type="button" onClick={() => bookService(service.id)} className={`inline-flex items-center justify-center gap-2 rounded-full bg-soft px-5 py-3 text-[11px] font-black text-deeprose transition ${service.accent.btn}`}>
                    انتخاب و رزرو <ArrowLeft className="size-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[28px] border border-line bg-white p-6 shadow-[0_8px_30px_rgba(166,61,110,.045)] sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
              <h3 className="text-lg font-black text-plum">لیست قیمت خدمات پایه</h3>
              <span className="rounded-full bg-soft px-3 py-1 text-[10px] font-extrabold text-deeprose">PRICE LIST</span>
            </div>
            <ul className="mt-5 space-y-3.5">
              {PRICE_LIST_BASE.map(item => (
                <li key={item.title} className="flex items-center justify-between gap-4 border-b border-dashed border-line/70 pb-3 text-xs last:border-b-0 last:pb-0 sm:text-sm">
                  <span className="font-bold text-plum">{item.title}</span>
                  <span className="shrink-0 font-black text-deeprose">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-[28px] border border-line bg-white p-6 shadow-[0_8px_30px_rgba(166,61,110,.045)] sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                <h3 className="text-lg font-black text-plum">تعرفه دیزاین‌ها</h3>
                <span className="rounded-full bg-soft px-3 py-1 text-[10px] font-extrabold text-rosegold">NAIL ART</span>
              </div>
              <ul className="mt-5 space-y-3.5">
                {PRICE_LIST_DESIGNS.map(item => (
                  <li key={item.title} className="flex items-center justify-between gap-4 border-b border-dashed border-line/70 pb-3 text-xs last:border-b-0 last:pb-0 sm:text-sm">
                    <span className="font-bold text-plum">{item.title}</span>
                    <span className="shrink-0 font-black text-deeprose" dir="ltr">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#e9b6cf] bg-gradient-to-l from-soft to-white p-4 sm:p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-rosegold to-deeprose text-white shadow-sm">
                <Gift className="size-5" />
              </span>
              <div>
                <p className="text-xs font-black text-deeprose sm:text-sm">با معرفی هر نفر، جفتتون ۲۰٪ تخفیف بگیرید!</p>
                <p className="mt-1 text-[11px] font-semibold text-softplum">تخفیف ویژه معرفی دوستان برای نوبت بعدی شما و دوستتان</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
