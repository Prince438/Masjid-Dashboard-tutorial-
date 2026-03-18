"use client";

import { useEffect, useState } from "react";
import { HADITHS } from "@/config/hadiths";
import { BookOpen } from "lucide-react";

interface Props {
  tvMode?: boolean;
  autoInterval?: number;
}

export default function HadithCard({ tvMode = false, autoInterval = 12000 }: Props) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % HADITHS.length);
        setVisible(true);
      }, 500);
    }, autoInterval);
    return () => clearInterval(timer);
  }, [autoInterval]);

  const hadith = HADITHS[index];

  return (
    <div
      className={`w-full rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-teal-950/60 backdrop-blur-sm overflow-hidden transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 bg-teal-900/30">
        <BookOpen className={`${tvMode ? "w-7 h-7" : "w-4 h-4"} text-teal-400`} />
        <span className={`${tvMode ? "text-xl" : "text-xs"} text-teal-300 font-semibold uppercase tracking-widest`}>
          Hadith & Reminders
        </span>
      </div>

      {/* Body */}
      <div className={tvMode ? "p-10" : "p-5"}>
        {hadith.arabic && (
          <p
            className={`text-right leading-loose text-white/80 mb-4 ${tvMode ? "text-4xl" : "text-xl"}`}
            dir="rtl"
            lang="ar"
            style={{ fontFamily: "'Amiri', serif" }}
          >
            {hadith.arabic}
          </p>
        )}
        <p className={`${tvMode ? "text-2xl leading-relaxed" : "text-sm leading-relaxed"} text-white/70 ${hadith.arabic ? "border-t border-white/10 pt-4" : ""}`}>
          &ldquo;{hadith.text}&rdquo;
        </p>
        <p className={`mt-3 ${tvMode ? "text-xl" : "text-xs"} text-teal-400 font-semibold`}>
          — {hadith.source}
        </p>
      </div>
    </div>
  );
}
