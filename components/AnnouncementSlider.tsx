"use client";

import { useEffect, useState } from "react";
import { ANNOUNCEMENTS } from "@/config/announcements";
import { Megaphone } from "lucide-react";

interface Props {
  tvMode?: boolean;
  autoInterval?: number; // ms
}

const BADGE_COLORS: Record<string, string> = {
  emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  blue: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  amber: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  rose: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  purple: "bg-purple-500/20 text-purple-300 border-purple-500/30",
};

export default function AnnouncementSlider({ tvMode = false, autoInterval = 5000 }: Props) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % ANNOUNCEMENTS.length);
        setVisible(true);
      }, 400);
    }, autoInterval);
    return () => clearInterval(timer);
  }, [autoInterval]);

  const ann = ANNOUNCEMENTS[active];
  const badgeClass = ann.badgeColor ? BADGE_COLORS[ann.badgeColor] : BADGE_COLORS.emerald;

  return (
    <div className={`w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden`}>
      {/* Header Bar */}
      <div className="flex items-center gap-2 bg-amber-900/40 border-b border-white/10 px-4 py-2">
        <Megaphone className={`${tvMode ? "w-7 h-7" : "w-4 h-4"} text-amber-400`} />
        <span className={`${tvMode ? "text-xl" : "text-xs"} text-amber-300 font-semibold uppercase tracking-widest`}>
          Announcements
        </span>
        {/* Dots */}
        <div className="ml-auto flex gap-1">
          {ANNOUNCEMENTS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setVisible(false); setTimeout(() => { setActive(i); setVisible(true); }, 300); }}
              className={`rounded-full transition-all duration-300 ${i === active ? "bg-amber-400 w-4 h-2" : "bg-white/20 w-2 h-2"}`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div
        className={`transition-all duration-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"} ${tvMode ? "p-10" : "p-5"}`}
        style={{ minHeight: tvMode ? 220 : 110 }}
      >
        {ann.badge && (
          <span className={`inline-flex items-center border rounded-full px-3 py-0.5 ${tvMode ? "text-lg mb-4" : "text-xs mb-2"} font-bold tracking-widest ${badgeClass}`}>
            {ann.badge}
          </span>
        )}
        <h3 className={`${tvMode ? "text-4xl font-bold mb-4" : "text-base font-bold mb-1"} text-white leading-snug`}>
          {ann.title}
        </h3>
        <p className={`${tvMode ? "text-2xl" : "text-sm"} text-white/60 leading-relaxed`}>
          {ann.body}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="h-0.5 bg-white/5">
        <div
          key={active}
          className="h-full bg-amber-400/60 rounded-full animate-progress"
          style={{ animationDuration: `${autoInterval}ms`, width: "100%" }}
        />
      </div>
    </div>
  );
}
