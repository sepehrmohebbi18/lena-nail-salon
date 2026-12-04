import { ArrowUpLeft, Camera, Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { BUSINESS } from "./data";
import BookingForm from "./BookingForm";

const cardClass = "flex items-start gap-4 rounded-[24px] border border-line bg-white/80 p-6 backdrop-blur transition hover:border-rosesoft/70 hover:bg-white hover:shadow-[0_15px_40px_rgba(166,61,110,.1)]";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-b from-soft to-base py-24 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-10 size-[420px] rounded-full bg-mid/50 blur-[100px]" />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-[11px] font-black tracking-[.18em] text-rosegold"><span className="h-px w-9 bg-rosegold" /> LOCATION & CONTACT</p>
          <h2 className="mt-4 text-3xl font-black text-plum sm:text-4xl lg:text-[46px]">موقعیت و راه‌های ارتباطی</h2>
          <p className="mt-4 text-sm leading-8 text-softplum">برای رزرو نوبت پیش لنا، مشاوره انتخاب خدمت یا مسیریابی، از راه‌های زیر با لنا در ارتباط باشید.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a href={BUSINESS.baladUrl} target="_blank" rel="noreferrer" className={`group ${cardClass}`}>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-rosesoft to-deeprose text-white"><MapPin className="size-5" /></span>
              <span><span className="block text-sm font-black text-plum">آدرس مراجعه</span><span className="mt-2 block text-xs leading-7 text-softplum">{BUSINESS.address}</span><span className="mt-3 flex items-center gap-1 text-[10px] font-bold text-deeprose">مشاهده در بلد <ArrowUpLeft className="size-3 transition group-hover:-translate-x-1" /></span></span>
            </a>
            <a href={BUSINESS.phoneHref} className={cardClass}>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e5dcfb]/90 text-lav"><Phone className="size-5" /></span>
              <span><span className="block text-sm font-black text-plum">تلفن تماس و رزرو</span><span className="mt-2 block text-xl font-black text-deeprose" dir="ltr">{BUSINESS.phone}</span><span className="mt-2 block text-[10px] text-softplum">برای هماهنگی و مشاوره خدمات</span></span>
            </a>
            <div className={cardClass}>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f6e7cf] text-gold"><Clock3 className="size-5" /></span>
              <div className="grow"><p className="text-sm font-black text-plum">ساعت کاری</p><div className="mt-3 space-y-2 text-xs text-softplum"><p className="flex justify-between gap-3"><span>شنبه تا پنجشنبه</span><span className="font-bold text-plum">۱۰ صبح — ۷ شب</span></p><p className="flex justify-between gap-3"><span>جمعه</span><span className="font-bold text-coral">تعطیل</span></p></div></div>
            </div>
            <a href={BUSINESS.instagramHref} target="_blank" rel="noreferrer" className={`group flex items-center gap-4 ${cardClass}`}>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#fbdcd2]/80 text-coral"><Camera className="size-5" /></span>
              <span><span className="block text-sm font-black text-plum">اینستاگرام لنا</span><span className="mt-1 block text-xs text-softplum" dir="ltr">{BUSINESS.instagram}</span></span><ArrowUpLeft className="mr-auto size-4 text-rosesoft transition group-hover:-translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          <div className="map-grid relative min-h-[470px] overflow-hidden rounded-[30px] border border-line text-plum shadow-[0_15px_45px_rgba(166,61,110,.1)] lg:min-h-full">
            <svg viewBox="0 0 700 520" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path d="M-40 390 C140 330 200 160 380 200 S590 320 760 210" fill="none" stroke="#fffdfb" strokeWidth="42" />
              <path d="M-40 390 C140 330 200 160 380 200 S590 320 760 210" fill="none" stroke="#e8b9d0" strokeWidth="2" strokeDasharray="10 12" />
              <path d="M120 -30 C170 140 290 240 250 580" fill="none" stroke="#fffdfb" strokeWidth="30" />
              <path d="M500 -30 C450 160 560 310 520 580" fill="none" stroke="#fffdfb" strokeWidth="25" />
              <path d="M-20 110 L720 450" fill="none" stroke="#f0cddd" strokeWidth="10" />
              <circle cx="170" cy="110" r="54" fill="#f5d9e8" /><circle cx="610" cy="400" r="65" fill="#f5d9e8" />
            </svg>
            <span className="absolute right-[12%] top-[43%] -rotate-12 text-[11px] font-black text-rosegold">بلوار استاد معین</span>
            <span className="absolute bottom-[20%] left-[24%] rotate-6 text-[10px] font-bold text-softplum">خیابان صاحب‌الزمان</span>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="relative mx-auto grid size-20 place-items-center rounded-full bg-deeprose/10"><span className="absolute inset-0 animate-ping rounded-full bg-deeprose/15" /><span className="relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-rosesoft to-deeprose text-white shadow-[0_12px_30px_rgba(166,61,110,.35)]"><MapPin className="size-7" /></span></span>
              <span className="mt-4 block rounded-full bg-white px-5 py-2 text-xs font-black text-plum shadow-lg">خدمات ناخن لنا</span>
            </div>
            <div className="absolute inset-x-5 bottom-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-white bg-white/90 p-4 shadow-lg backdrop-blur sm:flex-row sm:px-5">
              <p className="text-center text-[11px] font-bold leading-6 text-softplum sm:text-right">محله جی، بلوار استاد معین<br />خیابان صاحب‌الزمان</p>
              <a href={BUSINESS.baladUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-plum px-5 py-3 text-[11px] font-black text-white transition hover:bg-deeprose"><Navigation className="size-4" /> مسیریابی با بلد</a>
            </div>
          </div>
        </div>

        <div id="booking" className="mx-auto mt-16 max-w-3xl scroll-mt-28">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
