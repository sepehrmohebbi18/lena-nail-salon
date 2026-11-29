import Image from "next/image";
import { ArrowLeft, BadgeCheck, CalendarDays, Clock3, MapPin, Sparkles } from "lucide-react";
import { IMAGES } from "./data";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[760px] overflow-hidden pt-[88px] lg:min-h-[820px]">
      <div className="pointer-events-none absolute -right-36 top-16 size-[440px] rounded-full bg-mid/60 blur-[90px] soft-pulse" />
      <div className="pointer-events-none absolute bottom-0 left-[30%] size-64 rounded-full bg-[#e5dcfb]/70 blur-[80px]" />

      <div className="relative mx-auto grid max-w-[1380px] items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[.93fr_1.07fr] lg:gap-20 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="animate-enter relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e9b6cf] bg-white/60 px-4 py-2 text-[11px] font-extrabold text-deeprose backdrop-blur sm:text-xs">
            <Sparkles className="size-3.5 text-rosegold" /> سالن تخصصی ناخن در بلوار استاد معین
          </div>
          <h1 className="mt-7 text-[clamp(2.25rem,5.4vw,4.6rem)] font-black leading-[1.32] tracking-[-.035em] text-plum">
            تخصصی‌ترین خدمات زیبایی
            <br className="hidden sm:block" /> و کاشت ناخن
            <span className="mt-1 block bg-gradient-to-l from-rosegold via-deeprose to-rosesoft bg-clip-text font-medium text-transparent">در سالن لنا</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-8 text-softplum sm:text-lg sm:leading-9">
            محیطی آرام و کاملاً بهداشتی، متریال درجه یک و طراحی حرفه‌ای؛ برای زیبایی‌ای که روی دستان شما ماندگار بماند.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#booking" className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-l from-[#c2839a] to-deeprose px-7 py-4 text-sm font-extrabold text-white shadow-[0_16px_35px_rgba(166,61,110,.25)] transition hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(166,61,110,.32)]">
              <CalendarDays className="size-5" /> رزرو آنلاین نوبت
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/70 px-7 py-4 text-sm font-extrabold text-plum backdrop-blur transition hover:-translate-y-1 hover:border-rosesoft hover:bg-white hover:text-deeprose">
              مشاهده خدمات و قیمت‌ها
            </a>
          </div>

          <div className="mt-10 grid gap-4 border-t border-line pt-7 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mid/70 text-deeprose"><Clock3 className="size-4" /></span>
              <div><p className="text-xs font-black text-plum">ساعت کاری</p><p className="mt-1 text-[11px] font-semibold leading-5 text-softplum">شنبه تا پنجشنبه، ۱۰ تا ۱۹<br />جمعه‌ها تعطیل</p></div>
            </div>
            <a href="#contact" className="flex items-start gap-3 transition hover:text-deeprose">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5dcfb]/80 text-lav"><MapPin className="size-4" /></span>
              <div><p className="text-xs font-black text-plum">موقعیت سالن</p><p className="mt-1 text-[11px] font-semibold leading-5 text-softplum">بلوار استاد معین،<br />خیابان صاحب‌الزمان</p></div>
            </a>
          </div>
        </div>

        <div className="animate-enter relative mx-auto w-full max-w-[650px] lg:mx-0" style={{ animationDelay: ".12s" }}>
          <div className="absolute -inset-3 rounded-t-[220px] rounded-b-[40px] border border-[#e9b6cf] sm:-inset-5" />
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[190px] rounded-b-[32px] bg-mid shadow-[0_30px_80px_rgba(166,61,110,.16)] sm:rounded-t-[240px]">
            <Image src={IMAGES.hero} alt="مانیکور صورتی ظریف در سالن ناخن لنا" fill priority sizes="(max-width: 1024px) 90vw, 50vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-deeprose/30 via-transparent to-white/10" />
            <div className="hero-grain pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light" />
            <div className="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-2xl border border-white/50 bg-white/85 p-4 shadow-xl backdrop-blur-md sm:inset-x-8 sm:bottom-8">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-rosegold to-deeprose text-white"><BadgeCheck className="size-5" /></span>
                <div><p className="text-xs font-black text-plum sm:text-sm">ظرافت، تخصص، ماندگاری</p><p className="mt-1 text-[10px] font-semibold text-softplum sm:text-xs">متریال درجه یک و ابزار استریل</p></div>
              </div>
            </div>
          </div>
          <div className="animate-float absolute -left-3 top-[20%] hidden w-32 overflow-hidden rounded-[70px] border-[6px] border-base shadow-[0_18px_45px_rgba(166,61,110,.18)] sm:block lg:-left-10 lg:w-36">
            <Image src={IMAGES.heroDetail} alt="رنگ لاک ژل صورتی" width={300} height={400} className="aspect-[3/4] object-cover" />
          </div>
          <span className="absolute -right-5 top-[14%] hidden font-serif text-sm italic tracking-[.2em] text-rosegold [writing-mode:vertical-rl] lg:block" dir="ltr">BEAUTY IN EVERY DETAIL</span>
        </div>
      </div>

      <div className="relative border-y border-line bg-white/60">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-[11px] font-extrabold text-softplum sm:justify-between sm:px-8 lg:px-12">
          <span>کاشت ژل و پودر</span><i className="hidden size-1 rounded-full bg-rosesoft sm:block" />
          <span>ترمیم ناخن</span><i className="hidden size-1 rounded-full bg-lav sm:block" />
          <span>مانیکور و پدیکور</span><i className="hidden size-1 rounded-full bg-gold sm:block" />
          <span>ژلیش و دیزاین ژورنالی</span><i className="hidden size-1 rounded-full bg-coral sm:block" />
        </div>
      </div>
    </section>
  );
}
