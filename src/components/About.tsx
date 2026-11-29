import Image from "next/image";
import { BadgeCheck, Gem, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { IMAGES } from "./data";

const VALUES = [
  { icon: ShieldCheck, title: "بهداشت و استریل ابزار", text: "ضدعفونی سطوح و استریل اصولی ابزار قبل از هر نوبت؛ لوازم مصرفی به‌صورت جداگانه برای هر مراجع.", tint: "bg-mid/70 text-deeprose" },
  { icon: BadgeCheck, title: "اجرای تخصصی و دقیق", text: "بررسی بستر ناخن و آناتومی دست پیش از شروع، برای انتخاب متد و فرمی که زیبا و بادوام باشد.", tint: "bg-[#e5dcfb]/80 text-lav" },
  { icon: Gem, title: "متریال درجه یک", text: "استفاده از محصولات باکیفیت و مناسب برای کاشت، ژلیش و مراقبت، با اولویت سلامت ناخن طبیعی.", tint: "bg-[#f6e7cf]/70 text-gold" },
  { icon: HeartHandshake, title: "مشاوره متناسب با سلیقه شما", text: "انتخاب رنگ، فرم و دیزاین بر اساس سبک زندگی و سلیقه شخصی شما، نه صرفاً مدل‌های پرتکرار.", tint: "bg-[#fbdcd2]/70 text-coral" },
];

const STEPS: Array<[string, string, string]> = [
  ["۰۱", "انتخاب خدمت", "خدمت و بازه زمانی دلخواهتان را آنلاین انتخاب کنید."],
  ["۰۲", "مشاوره و طراحی", "در سالن فرم، رنگ و جزئیات اجرا را با هم نهایی می‌کنیم."],
  ["۰۳", "مراقبت پس از اجرا", "نکات نگهداری برای ماندگاری بیشتر را با شما مرور می‌کنیم."],
];

export default function About() {
  return (
    <section id="about" className="overflow-hidden py-24 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-24 lg:px-12">
        <div className="relative mx-auto w-full max-w-[520px] pb-12 pl-8 sm:pl-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] rounded-tl-[130px] shadow-[0_30px_70px_rgba(166,61,110,.15)]">
            <Image src={IMAGES.about} alt="اجرای دقیق ژلیش توسط متخصص ناخن" fill sizes="(max-width: 1024px) 90vw, 42vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-deeprose/25 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 w-[46%] overflow-hidden rounded-[24px] border-[7px] border-base bg-white shadow-[0_20px_45px_rgba(166,61,110,.18)]">
            <Image src={IMAGES.aboutDetail} alt="انتخاب رنگ از پالت لاک ناخن" width={500} height={600} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -right-3 top-10 grid size-24 place-items-center rounded-full border border-rosesoft/40 bg-white text-center shadow-lg sm:-right-7 sm:size-28">
            <div><Sparkles className="mx-auto size-5 text-rosegold" /><p className="mt-1 text-[10px] font-black leading-4 text-deeprose">زیبایی در<br />جزئیات</p></div>
          </div>
        </div>

        <div>
          <p className="flex items-center gap-3 text-[11px] font-black tracking-[.18em] text-rosegold"><span className="h-px w-9 bg-rosegold" /> ABOUT LENA</p>
          <h2 className="mt-4 text-3xl font-black leading-tight text-plum sm:text-4xl lg:text-[46px]">درباره سالن لنا</h2>
          <p className="mt-5 text-sm leading-8 text-softplum sm:text-base sm:leading-9">لنا فضایی آرام و زنانه برای مراقبت تخصصی از ناخن‌هاست. اینجا هر اجرا با گوش‌دادن به سلیقه شما و بررسی وضعیت ناخن آغاز می‌شود؛ تا نتیجه علاوه بر زیبایی، تمیز، راحت و متناسب با دستانتان باشد.</p>

          <div className="mt-8 grid gap-x-7 gap-y-7 sm:grid-cols-2">
            {VALUES.map(value => (
              <div key={value.title} className="group">
                <span className={`grid size-11 place-items-center rounded-full transition group-hover:scale-105 ${value.tint}`}><value.icon className="size-5" strokeWidth={1.7} /></span>
                <h3 className="mt-4 text-sm font-black text-plum">{value.title}</h3>
                <p className="mt-2 text-xs leading-6 text-softplum">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-[30px] border border-line bg-white shadow-[0_15px_45px_rgba(166,61,110,.07)] md:grid-cols-3">
          {STEPS.map(([number, title, text], index) => (
            <div key={number} className={`relative p-7 sm:p-8 ${index < 2 ? "border-b border-line md:border-b-0 md:border-l" : ""}`}>
              <span className="font-serif text-4xl italic text-rosegold">{number}</span>
              <h3 className="mt-3 text-base font-black text-plum">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-softplum">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
