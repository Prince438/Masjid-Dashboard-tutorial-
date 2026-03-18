"use client";

import { useEffect, useState } from "react";
import PrayerTimesCard from "@/components/PrayerTimesCard";
import CountdownTimer from "@/components/CountdownTimer";
import AnnouncementSlider from "@/components/AnnouncementSlider";
import HadithCard from "@/components/HadithCard";
import { usePrayerTimes } from "@/lib/hooks/usePrayerTimes";
import { MASJID_CONFIG } from "@/config/masjid";

type Section = "prayer" | "announcements" | "hadith";
const SECTIONS: Section[] = ["prayer", "announcements", "hadith"];
const SECTION_DURATION = 12000; // ms per section

export default function TVSection() {
  const [sectionIdx, setSectionIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const { prayers, currentPrayer, nextPrayer, hijriDate } = usePrayerTimes();

  // Rotate sections
  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setSectionIdx((prev) => (prev + 1) % SECTIONS.length);
        setVisible(true);
      }, 600);
    }, SECTION_DURATION);
    return () => clearInterval(timer);
  }, []);

  // Auto-refresh page every 60 s
  useEffect(() => {
    const r = setInterval(() => window.location.reload(), 60 * 1000);
    return () => clearInterval(r);
  }, []);

  const section = SECTIONS[sectionIdx];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 flex flex-col text-white overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-10 py-4 border-b border-white/10 bg-black/30 backdrop-blur-sm">
        <div>
          <p className="text-3xl font-bold text-emerald-300 tracking-wide">{MASJID_CONFIG.name}</p>
          <p className="text-lg text-white/50">{MASJID_CONFIG.address}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold text-white" suppressHydrationWarning>
            <LiveClock />
          </p>
          <p className="text-base text-white/50">{hijriDate}</p>
        </div>
      </div>

      {/* Section Indicator */}
      <div className="flex justify-center gap-3 py-3">
        {SECTIONS.map((s, i) => (
          <div
            key={s}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === sectionIdx ? "w-12 bg-emerald-400" : "w-3 bg-white/20"}`}
          />
        ))}
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 px-10 pb-6 transition-all duration-600 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        style={{ transition: "opacity 0.6s ease, transform 0.6s ease" }}
      >
        {section === "prayer" && (
          <div className="h-full flex flex-col gap-6 justify-center">
            <CountdownTimer nextPrayer={nextPrayer} currentPrayer={currentPrayer} tvMode />
            <PrayerTimesCard prayers={prayers} currentPrayer={currentPrayer} tvMode />
          </div>
        )}

        {section === "announcements" && (
          <div className="h-full flex flex-col justify-center">
            <AnnouncementSlider tvMode autoInterval={10000} />
          </div>
        )}

        {section === "hadith" && (
          <div className="h-full flex flex-col justify-center">
            <HadithCard tvMode autoInterval={10000} />
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-10 py-3 border-t border-white/10 bg-black/30 text-white/30 text-sm">
        <span>In the name of Allah, the Most Gracious, the Most Merciful</span>
        <span>{MASJID_CONFIG.contact.phone}</span>
      </div>
    </div>
  );
}

function LiveClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("ms-MY", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return <>{time}</>;
}
