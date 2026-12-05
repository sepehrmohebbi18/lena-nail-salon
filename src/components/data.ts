export const BUSINESS = {
  name: "خدمات ناخن لنا",
  shortName: "لنا",
  category: "خدمات تخصصی ناخن",
  address: "تهران، جی، بلوار استاد معین، خیابان صاحب‌الزمان",
  phone: "۰۹۳۰  ۶۶۵  ۴۸۲۹",
  phoneHref: "tel:+989306654829",
  instagram: "@nails.lenaz",
  instagramHref: "https://www.instagram.com/nails.lenaz/",
  baladUrl: "https://balad.ir/p/%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D9%86%D8%A7%D8%AE%D9%86-%D9%84%D9%86%D8%A7_makeup-and-trimming-3XipEFlx7Xo4TK",
  hours: "شنبه تا پنجشنبه، ۱۰ صبح تا ۷ شب",
};

export const IMAGES = {
  hero: "/images/gallery-burgundy-gradient.jpg",
  heroDetail: "/images/gallery-pink-shimmer.jpg",
  aboutDetail: "/images/about-detail-nude-matte.jpg",
};

export type Accent = {
  /** icon chip classes (light tint -> solid on group hover) */
  chip: string;
  /** accent text color */
  text: string;
  /** primary action button hover classes */
  btn: string;
};

export type Service = {
  id: string;
  name: string;
  english: string;
  description: string;
  price: number;
  duration: number;
  features: string[];
  accent: Accent;
};

const accents = {
  deepRose: { chip: "bg-[#a63d6e]/10 text-[#a63d6e] group-hover:bg-[#a63d6e] group-hover:text-white", text: "text-[#a63d6e]", btn: "hover:bg-[#a63d6e] hover:text-white" },
  roseGold: { chip: "bg-[#b76e79]/10 text-[#b76e79] group-hover:bg-[#b76e79] group-hover:text-white", text: "text-[#b76e79]", btn: "hover:bg-[#b76e79] hover:text-white" },
  lavender: { chip: "bg-[#8f7fc9]/10 text-[#8f7fc9] group-hover:bg-[#8f7fc9] group-hover:text-white", text: "text-[#8f7fc9]", btn: "hover:bg-[#8f7fc9] hover:text-white" },
  gold: { chip: "bg-[#c09a5e]/10 text-[#b08a4c] group-hover:bg-[#c09a5e] group-hover:text-white", text: "text-[#b08a4c]", btn: "hover:bg-[#c09a5e] hover:text-white" },
  coral: { chip: "bg-[#e58a77]/10 text-[#d9775f] group-hover:bg-[#e58a77] group-hover:text-white", text: "text-[#d9775f]", btn: "hover:bg-[#e58a77] hover:text-white" },
};

export const SERVICES: Service[] = [
  {
    id: "extensions",
    name: "کاشت ناخن",
    english: "Nail Extensions",
    description: "فرم‌دهی اختصاصی متناسب با آناتومی دست؛ سبک، یکدست و با ماندگاری بالا.",
    price: 1000000,
    duration: 120,
    features: ["کاشت ناخن از ۱,۰۰۰,۰۰۰ تومان", "ترمیم / کاشت پایه: ۶۵۰,۰۰۰ تومان"],
    accent: accents.deepRose,
  },
  {
    id: "laminate",
    name: "لمینیت ناخن",
    english: "Nail Lamination",
    description: "استحکام‌بخشی و فرم‌دهی طبیعی بستر ناخن بدون ضخامت اضافی و با دوام بالا.",
    price: 550000,
    duration: 90,
    features: ["مناسب ناخن‌های شکننده و طبیعی", "اصلاح ناخن شکسته: ۵۰,۰۰۰ تومان"],
    accent: accents.roseGold,
  },
  {
    id: "gel-polish",
    name: "ژلیش ساده دست / پا",
    english: "Simple Gel Polish",
    description: "رنگ‌آمیزی یکدست و براق با لاک ژل درجه یک، مناسب ناخن دست و پا.",
    price: 450000,
    duration: 60,
    features: ["ماندگاری و براقیت بالا", "تنوع رنگ‌های نود و ژورنالی"],
    accent: accents.gold,
  },
  {
    id: "pedicure-gel",
    name: "ژلیش پا + موادگذاری شست پا",
    english: "Toe Gel & Reconstruction",
    description: "ژلیش تخصصی پا همراه با فرم‌دهی و موادگذاری حرفه‌ای ناخن شست پا.",
    price: 550000,
    duration: 75,
    features: ["فرم‌دهی یکدست ناخن شست پا", "ظرافت، تمیزی و ماندگاری بالا"],
    accent: accents.lavender,
  },
  {
    id: "nail-art",
    name: "طراحی و دیزاین",
    english: "Editorial Nail Art",
    description: "فرنچ، آیس، کروم، آمبره و طراحی تک انگشت؛ اجرای تمیز و ظریف مطابق سلیقه شما.",
    price: 25000,
    duration: 45,
    features: ["فرنچ، آیس و کروم: +۱۵۰,۰۰۰ تومان", "آمبره: +۲۵۰,۰۰۰ | تک انگشت: +۲۵,۰۰۰ تومان"],
    accent: accents.coral,
  },
];

export const PRICE_LIST_BASE: Array<{ title: string; price: string }> = [
  { title: "کاشت ناخن (شروع قیمت)", price: "از ۱,۰۰۰,۰۰۰ تومان" },
  { title: "ترمیم / کاشت پایه", price: "۶۵۰,۰۰۰ تومان" },
  { title: "لمینیت ناخن", price: "۵۵۰,۰۰۰ تومان" },
  { title: "ژلیش ساده دست / پا", price: "۴۵۰,۰۰۰ تومان" },
  { title: "ژلیش پا + موادگذاری شست پا", price: "۵۵۰,۰۰۰ تومان" },
  { title: "ناخن شکسته", price: "۵۰,۰۰۰ تومان" },
];

export const PRICE_LIST_DESIGNS: Array<{ title: string; price: string }> = [
  { title: "فرنچ", price: "+۱۵۰,۰۰۰ تومان" },
  { title: "آیس", price: "+۱۵۰,۰۰۰ تومان" },
  { title: "کروم", price: "+۱۵۰,۰۰۰ تومان" },
  { title: "آمبره", price: "+۲۵۰,۰۰۰ تومان" },
  { title: "طراحی تک انگشت", price: "+۲۵,۰۰۰ تومان" },
];

export const TIME_SLOTS = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];

export type GalleryItem = { src: string; title: string; category: string; label: string };

export const GALLERY: GalleryItem[] = [
  { src: "/images/gallery-burgundy-gradient.jpg", title: "کاشت چشم‌گربه‌ای قرمز", category: "extensions", label: "کاشت" },
  { src: "/images/gallery-cow-print-art.jpg", title: "فرنچ طرح‌دار و ستاره قرمز", category: "art", label: "دیزاین" },
  { src: "/images/about-detail-nude-matte.jpg", title: "کاشت بالرینا نود مات", category: "extensions", label: "کاشت" },
  { src: "/images/gallery-blue-gel.jpg", title: "ژلیش آبی کاربنی با طراحی", category: "gel", label: "ژلیش" },
  { src: "/images/gallery-french-minimal.jpg", title: "فرنچ قهوه‌ای مینیمال", category: "art", label: "دیزاین" },
  { src: "/images/hero-cat-eye-red.jpg", title: "دیزاین زرد و فرنچ پلنگی", category: "art", label: "دیزاین" },
  { src: "/images/gallery-yellow-leopard.jpg", title: "ژلیش قرمز با ستاره مشکی", category: "art", label: "دیزاین" },
  { src: "/images/gallery-plum-gloss.jpg", title: "ژلیش بادمجانی براق", category: "gel", label: "ژلیش" },
  { src: "/images/gallery-new-2.jpg", title: "فرنچ سفید کلاسیک", category: "art", label: "دیزاین" },
  { src: "/images/gallery-new-1.jpg", title: "کاشت آبی چشم‌گربه‌ای", category: "extensions", label: "کاشت" },
  { src: "/images/gallery-brown-dots.jpg", title: "ژلیش قهوه‌ای با خال سفید", category: "art", label: "دیزاین" },
  { src: "/images/gallery-red-cateye.jpg", title: "ژلیش قرمز چشم‌گربه‌ای", category: "gel", label: "ژلیش" },
  { src: "/images/gallery-purple-flower.jpg", title: "ژلیش بنفش با دیزاین گل", category: "art", label: "دیزاین" },
  { src: "/images/gallery-brown-french-gold.jpg", title: "فرنچ قهوه‌ای با دیزاین گل طلایی", category: "art", label: "دیزاین" },
  { src: "/images/gallery-lilac-french-star.jpg", title: "فرنچ یاسی با ستاره بنفش", category: "art", label: "دیزاین" },
  { src: "/images/gallery-white-french-almond.jpg", title: "فرنچ سفید بادامی", category: "art", label: "دیزاین" },
  { src: "/images/gallery-silver-star.jpg", title: "ژلیش آیس نقره‌ای با دیزاین ستاره", category: "art", label: "دیزاین" },
  { src: "/images/gallery-burgundy-croc.jpg", title: "ژلیش زرشکی چشم‌گربه‌ای با دیزاین کروکودیل", category: "art", label: "دیزاین" },
  { src: "/images/gallery-blue-pink-dots.jpg", title: "ژلیش آبی آیس با دیزاین خال و گل صورتی", category: "art", label: "دیزاین" },
];

export const formatPrice = (value: number) => `${value.toLocaleString("fa-IR")} تومان`;
export const toPersianDigits = (value: string | number) => String(value).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
export const formatDuration = (minutes: number) => minutes >= 60 ? `${toPersianDigits(Math.floor(minutes / 60))} ساعت${minutes % 60 ? ` و ${toPersianDigits(minutes % 60)} دقیقه` : ""}` : `${toPersianDigits(minutes)} دقیقه`;
