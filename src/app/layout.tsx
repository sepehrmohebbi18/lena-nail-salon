import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn", display: "swap" });

export const metadata: Metadata = {
  title: "سالن ناخن لنا | کاشت و طراحی تخصصی ناخن",
  description: "خدمات تخصصی کاشت پودر و ژل، ترمیم، مانیکور، پدیکور، ژلیش و طراحی ناخن در سالن ناخن لنا، بلوار استاد معین تهران.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>{children}</body>
    </html>
  );
}
