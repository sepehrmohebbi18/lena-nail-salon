"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpLeft, Camera, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { BUSINESS, GALLERY } from "./data";

const FILTERS = [
  { id: "all", label: "همه نمونه‌کارها" },
  { id: "extensions", label: "کاشت" },
  { id: "gel", label: "ژلیش" },
  { id: "art", label: "دیزاین" },
  { id: "care", label: "مانیکور و پدیکور" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = useMemo(() => GALLERY.filter(item => filter === "all" || item.category === filter), [filter]);
  const activeItem = activeIndex === null ? null : items[activeIndex];

  const move = useCallback((direction: number) => {
    setActiveIndex(current => current === null ? null : (current + direction + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") move(1);
      if (event.key === "ArrowRight") move(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, move]);

  return (
    <section id="gallery" className="bg-soft py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-black tracking-[.18em] text-deeprose"><span className="h-px w-9 bg-deeprose" /> OUR PORTFOLIO</p>
            <h2 className="mt-4 text-3xl font-black text-plum sm:text-4xl lg:text-[46px]">نمونه‌کارهای لنا</h2>
            <p className="mt-4 max-w-xl text-sm leading-8 text-softplum">جزئیات تمیز، رنگ‌های خاص و فرم‌هایی که با دستان شما هماهنگ‌اند. برای مشاهده کامل، روی هر نمونه بزنید.</p>
          </div>
          <a href={BUSINESS.instagramHref} target="_blank" rel="noreferrer" className="group inline-flex w-fit items-center gap-3 rounded-full border border-rosesoft/40 bg-white/70 px-5 py-3 text-xs font-extrabold text-deeprose transition hover:bg-deeprose hover:text-white">
            <Camera className="size-4 text-rosegold group-hover:text-white" /> <span dir="ltr">{BUSINESS.instagram}</span><ArrowUpLeft className="size-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        <div className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="فیلتر نمونه‌کارها">
          {FILTERS.map(item => (
            <button key={item.id} type="button" onClick={() => { setFilter(item.id); setActiveIndex(null); }} aria-pressed={filter === item.id} className={`shrink-0 rounded-full px-5 py-2.5 text-[11px] font-extrabold transition ${filter === item.id ? "bg-plum text-white" : "border border-line bg-white/70 text-softplum hover:border-rosesoft"}`}>{item.label}</button>
          ))}
        </div>

        <div className="mt-5 grid auto-rows-[155px] grid-cols-2 gap-3 sm:auto-rows-[205px] sm:grid-cols-3 lg:auto-rows-[230px] lg:grid-cols-4">
          {items.map((item, index) => (
            <button key={item.src} type="button" onClick={() => setActiveIndex(index)} className={`group relative overflow-hidden rounded-[22px] bg-mid text-right ${index === 0 ? "col-span-2 row-span-2" : ""} ${index === 4 && items.length > 6 ? "row-span-2" : ""}`} aria-label={`بزرگ‌نمایی ${item.title}`}>
              <Image src={item.src} alt={item.title} fill sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 50vw, 25vw"} className="object-cover transition duration-700 ease-out group-hover:scale-[1.055]" />
              <span className="absolute inset-0 bg-gradient-to-t from-plum/70 via-transparent to-transparent opacity-60 transition group-hover:opacity-90" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-5">
                <span><span className="block text-xs font-black sm:text-sm">{item.title}</span><span className="mt-1 block text-[10px] font-semibold text-white/75">{item.label}</span></span>
                <span className="grid size-8 shrink-0 translate-y-2 place-items-center rounded-full bg-white/25 opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100"><Expand className="size-3.5" /></span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-plum/95 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={activeItem.title} onClick={() => setActiveIndex(null)}>
          <button type="button" onClick={() => setActiveIndex(null)} className="absolute left-5 top-5 z-10 grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-plum" aria-label="بستن"><X className="size-5" /></button>
          {items.length > 1 && <>
            <button type="button" onClick={event => { event.stopPropagation(); move(-1); }} className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-plum sm:right-8" aria-label="نمونه قبلی"><ChevronRight /></button>
            <button type="button" onClick={event => { event.stopPropagation(); move(1); }} className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-plum sm:left-8" aria-label="نمونه بعدی"><ChevronLeft /></button>
          </>}
          <figure className="animate-enter w-full max-w-3xl" onClick={event => event.stopPropagation()}>
            <div className="relative mx-auto h-[70vh] max-h-[760px] overflow-hidden rounded-[26px] bg-mid">
              <Image src={activeItem.src} alt={activeItem.title} fill sizes="90vw" className="object-contain" priority />
            </div>
            <figcaption className="mt-4 flex items-center justify-center gap-3 text-white"><span className="text-sm font-black">{activeItem.title}</span><span className="rounded-full bg-mid px-3 py-1 text-[10px] font-extrabold text-deeprose">{activeItem.label}</span><span className="text-[10px] text-white/50">{activeIndex + 1} / {items.length}</span></figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
