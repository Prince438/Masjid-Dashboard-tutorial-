"use client";

import { MASJID_CONFIG, PRAYER_NAMES } from "@/config/masjid";
import { PrayerTime } from "@/lib/prayerTimes";

interface Props {
  prayers: PrayerTime[];
  currentPrayer: PrayerTime | null;
  tvMode?: boolean;
}

function addMinutes(timeStr: string, mins: number): string {
  const [h, m] = timeStr.split(":").map(Number);
  const total = h * 60 + m + mins;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  return `${String(nh).padStart(2, "0")}:${String(nm).padStart(2, "0")}`;
}

export default function PrayerTimesCard({ prayers, currentPrayer, tvMode = false }: Props) {
  const base = tvMode ? "text-3xl" : "text-base";
  const nameSize = tvMode ? "text-4xl font-bold" : "text-sm font-semibold";
  const timeSize = tvMode ? "text-3xl font-mono" : "text-sm font-mono";
  const iqamahSize = tvMode ? "text-2xl" : "text-xs";
  const rowPad = tvMode ? "py-5 px-6" : "py-3 px-4";

  return (
    <div className={`w-full rounded-2xl overflow-hidden border border-white/10 ${base}`}>
      {/* Header */}
      <div className="bg-emerald-900/60 px-4 py-2 flex items-center justify-between border-b border-white/10">
        <span className={`${tvMode ? "text-2xl" : "text-xs"} text-emerald-300 font-semibold uppercase tracking-widest`}>
          Prayer Times
        </span>
        <span className={`${tvMode ? "text-xl" : "text-xs"} text-white/50`}>AZAN / IQAMAH</span>
      </div>

      {/* Prayer Rows */}
      <div className="divide-y divide-white/5">
        {prayers.map((prayer) => {
          const isActive = currentPrayer?.name === prayer.name;
          const offset = MASJID_CONFIG.iqamahOffsets[prayer.name as keyof typeof MASJID_CONFIG.iqamahOffsets] ?? 10;
          const iqamahTime = addMinutes(prayer.time, offset);

          return (
            <div
              key={prayer.name}
              className={`flex items-center justify-between ${rowPad} transition-all duration-500 ${
                isActive
                  ? "bg-emerald-500/20 border-l-4 border-emerald-400"
                  : "bg-white/3 hover:bg-white/5 border-l-4 border-transparent"
              }`}
            >
              {/* Prayer Name */}
              <div className="flex items-center gap-3">
                {isActive && (
                  <span className={`inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse ${tvMode ? "h-4 w-4" : ""}`} />
                )}
                {!isActive && <span className={`inline-flex ${tvMode ? "h-4 w-4" : "h-2 w-2"}`} />}
                <span className={`${nameSize} ${isActive ? "text-emerald-300" : "text-white/90"}`}>
                  {PRAYER_NAMES[prayer.name] || prayer.name}
                </span>
              </div>

              {/* Times */}
              <div className="flex items-center gap-4 md:gap-8">
                <span className={`${timeSize} ${isActive ? "text-emerald-200" : "text-white/80"}`}>
                  {prayer.time}
                </span>
                <span className={`${iqamahSize} text-white/40`}>
                  {iqamahTime}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
