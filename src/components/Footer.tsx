import { ArrowUp, Camera, Clock3, MapPin, Phone, Sparkles } from "lucide-react";
import { BUSINESS } from "./data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#f9dcec]">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.3fr_.7fr_1fr_1fr] lg:px-12 lg:py-20">
        <div>
          <a href="#home" className="flex w-fit items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-rosesoft to-deeprose font-serif text-2xl italic text-white">L</span>
            <span><span className="block text-lg font-black text-plum">لنا <span className="font-light text-rosegold">|</span> خدمات ناخن</span><span className="mt-1 block text-[9px] tracking-[.24em] text-rosegold" dir="ltr">LENA NAIL SALON</span></span>
          </a>
          <p className="mt-5 max-w-sm text-xs leading-7 text-softplum">مراقبت تخصصی، کاشت و طراحی ناخن در محیطی آرام و بهداشتی؛ برای زیبایی و سلامت دستان شما.</p>
          <a href={BUSINESS.instagramHref} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-full border border-rosesoft/40 bg-white/70 px-4 py-3 text-xs font-bold text-deeprose transition hover:bg-deeprose hover:text-white"><Camera className="size-4 text-rosegold" /><span dir="ltr">{BUSINESS.instagram}</span></a>
        </div>
        <div>
          <h2 className="text-sm font-black text-plum">دسترسی سریع</h2>
          <ul className="mt-5 space-y-3 text-xs font-semibold text-softplum">
            {[["home", "صفحه اصلی"], ["services", "خدمات و قیمت‌ها"], ["gallery", "نمونه‌کارها"], ["about", "درباره سالن لنا"], ["contact", "آدرس و تماس"], ["booking", "رزرو نوبت"]].map(([id, label]) => <li key={id}><a href={`#${id}`} className="transition hover:text-deeprose">{label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-black text-plum">تماس با لنا</h2>
          <ul className="mt-5 space-y-5 text-xs leading-6 text-softplum">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-rosegold" /><span>{BUSINESS.address}</span></li>
            <li><a href={BUSINESS.phoneHref} className="flex items-center gap-3 transition hover:text-deeprose"><Phone className="size-4 shrink-0 text-rosegold" /><span dir="ltr">{BUSINESS.phone}</span></a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-black text-plum">ساعت کاری</h2>
          <div className="mt-5 space-y-3 text-xs text-softplum">
            <p className="flex items-start gap-3"><Clock3 className="mt-0.5 size-4 shrink-0 text-lav" /><span>شنبه تا پنجشنبه<br /><strong className="mt-1 block font-bold text-plum">۱۰ صبح تا ۷ شب</strong></span></p>
            <p className="pr-7">جمعه‌ها تعطیل</p>
          </div>
          <a href="#home" className="mt-7 inline-flex items-center gap-2 text-[11px] font-black text-deeprose transition hover:text-plum">بازگشت به بالا <ArrowUp className="size-3.5" /></a>
        </div>
      </div>
      <div className="border-t border-rosesoft/30 bg-white/40">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-5 py-6 text-center text-[10px] font-semibold text-softplum sm:flex-row sm:px-8 lg:px-12">
          <p>© تمامی حقوق برای سالن ناخن لنا محفوظ است.</p>
          <p className="flex items-center gap-2"><Sparkles className="size-3 text-rosegold" /> زیبایی، با وسواس در جزئیات</p>
        </div>
      </div>
    </footer>
  );
}
