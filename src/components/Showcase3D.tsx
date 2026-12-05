"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GALLERY } from "./data";
import { Sparkles } from "./icons";

const PICKS = [16, 17, 18, 0, 12, 14].map(index => GALLERY[index]);

export default function Showcase3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const value = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress(value);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const rotation = progress * -330;

  return (
    <section ref={sectionRef} className="relative h-[260vh]" aria-label="نمایش سه‌بعدی نمونه‌کارها">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-base via-soft to-base px-5">
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mid/50 blur-3xl" />
        <p className="relative flex items-center gap-2 text-[11px] font-black tracking-[.18em] text-rosegold">
          <Sparkles className="size-4" /> 3D SHOWCASE
        </p>
        <h2 className="relative mt-3 text-center text-3xl font-black text-plum sm:text-4xl">نمونه‌کارها، از نزدیک</h2>
        <p className="relative mt-3 text-center text-xs font-semibold text-softplum">اسکرول کنید تا بچرخند</p>

        <div className="relative mt-10 h-[340px] w-full sm:h-[400px]" style={{ perspective: "1300px" }}>
          <div
            className="absolute left-1/2 top-1/2 h-0 w-0"
            style={{ transformStyle: "preserve-3d", transform: `rotateX(-9deg) rotateY(${rotation}deg)` }}
          >
            {PICKS.map((item, index) => (
              <figure
                key={item.src}
                className="absolute overflow-hidden rounded-[26px] border-4 border-white shadow-[0_30px_60px_rgba(166,61,110,.28)]"
                style={{
                  width: "min(52vw, 235px)",
                  aspectRatio: "3 / 4",
                  left: "calc(min(52vw, 235px) / -2)",
                  top: "calc(min(52vw, 235px) * 4 / 3 / -2)",
                  transform: `rotateY(${index * 60}deg) translateZ(min(44vw, 360px))`,
                  backfaceVisibility: "hidden",
                }}
              >
                <Image src={item.src} alt={item.title} fill sizes="235px" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum/75 to-transparent px-4 pb-3 pt-10 text-[11px] font-black text-white">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="relative mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-mid">
          <div className="h-full rounded-full bg-deeprose transition-[width] duration-100" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}
