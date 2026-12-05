"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Menu, Phone, X } from "./icons";
import { BUSINESS } from "./data";

const LINKS = [
  { id: "home", label: "صفحه اصلی" },
  { id: "services", label: "خدمات" },
  { id: "gallery", label: "نمونه‌کارها" },
  { id: "contact", label: "آدرس و تماس" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "home";
      for (const id of ["home", "services", "gallery", "contact"]) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 180) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 border-b border-line bg-base/95 backdrop-blur-xl transition-shadow duration-300 ${scrolled || open ? "shadow-[0_10px_40px_rgba(166,61,110,.10)]" : ""}`}>
      <div className={`mx-auto flex max-w-[1380px] items-center gap-3 px-5 lg:justify-between transition-all sm:px-8 lg:px-12 h-[72px] lg:h-[88px]`}>
        <button type="button" onClick={() => setOpen(value => !value)} className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white/80 text-plum lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "بستن منو" : "باز کردن منو"}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <a href="#home" onClick={() => setOpen(false)} className="group flex items-center gap-3" aria-label="لنا، صفحه اصلی">
          <span className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-rosesoft to-deeprose text-white shadow-[0_8px_24px_rgba(166,61,110,.25)] transition group-hover:shadow-[0_10px_28px_rgba(166,61,110,.35)]">
            <span className="font-serif text-2xl italic">L</span>
            <span className="absolute bottom-1.5 h-px w-4 bg-white/60" />
          </span>
          <span>
            <span className="block text-[17px] font-black leading-5 text-plum">لنا <span className="mx-1 font-light text-rosegold">|</span> خدمات ناخن</span>
            <span className="mt-1 block text-[9px] font-semibold tracking-[.26em] text-rosegold" dir="ltr">LENA NAILS</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="ناوبری اصلی">
          {LINKS.map(link => (
            <a key={link.id} href={`#${link.id}`} className={`relative py-2 text-[13px] font-bold transition-colors hover:text-deeprose ${active === link.id ? "text-deeprose" : "text-softplum"}`}>
              {link.label}
              <span className={`absolute inset-x-0 -bottom-0.5 mx-auto h-px bg-deeprose transition-all ${active === link.id ? "w-full" : "w-0"}`} />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={BUSINESS.phoneHref} className="flex items-center gap-2 text-xs font-extrabold text-softplum transition hover:text-deeprose">
            <Phone className="size-4 text-rosegold" /> <span dir="ltr">{BUSINESS.phone}</span>
          </a>
          <a href="#booking" className="group flex items-center gap-2 rounded-full bg-gradient-to-l from-[#c2839a] to-deeprose px-6 py-3.5 text-[13px] font-extrabold text-white shadow-[0_10px_25px_rgba(166,61,110,.22)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(166,61,110,.3)]">
            <CalendarDays className="size-4" /> رزرو نوبت
          </a>
        </div>

        <a href="#booking" onClick={() => setOpen(false)} className="ms-auto grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-l from-[#c2839a] to-deeprose text-white shadow-[0_8px_20px_rgba(166,61,110,.25)] lg:hidden" aria-label="رزرو نوبت"><CalendarDays className="size-5" /></a>
      </div>

      {open && (
        <div id="mobile-menu" className="animate-enter border-t border-line bg-base px-5 pb-6 pt-3 lg:hidden">
          <nav className="mx-auto max-w-[1380px]" aria-label="ناوبری موبایل">
            {LINKS.map(link => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line/70 px-2 py-4 text-sm font-bold text-plum">
                {link.label}<span className="text-rosesoft">←</span>
              </a>
            ))}
            <a href="#booking" onClick={() => setOpen(false)} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#c2839a] to-deeprose py-4 text-sm font-extrabold text-white"><CalendarDays className="size-4" /> رزرو آنلاین نوبت</a>
            <a href={BUSINESS.phoneHref} className="mt-3 flex items-center justify-center gap-2 py-2 text-xs font-bold text-softplum"><Phone className="size-4 text-rosegold" /> تماس با لنا: <span dir="ltr">{BUSINESS.phone}</span></a>
          </nav>
        </div>
      )}
    </header>
  );
}
