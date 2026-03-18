"use client";

import { useCountdown } from "@/lib/hooks/useCountdown";
import { PrayerTime } from "@/lib/prayerTimes";
import { PRAYER_NAMES } from "@/config/masjid";

interface Props {
  nextPrayer: PrayerTime | null;
  currentPrayer: PrayerTime | null;
  tvMode?: boolean;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function CountdownTimer({ nextPrayer, currentPrayer, tvMode = false }: Props) {
  const { hours, minutes, seconds } = useCountdown(nextPrayer);

  const nextName = nextPrayer ? (PRAYER_NAMES[nextPrayer.name] || nextPrayer.name) : "—";
  const currName = currentPrayer ? (PRAYER_NAMES[currentPrayer.name] || currentPrayer.name) : null;

  const digitClass = tvMode
    ? "text-8xl font-black font-mono tracking-tight tabular-nums"
    : "text-5xl font-black font-mono tracking-tight tabular-nums";

  const labelClass = tvMode ? "text-2xl" : "text-sm";
  const colonClass = tvMode ? "text-7xl font-black font-mono opacity-60" : "text-4xl font-black font-mono opacity-60";

  return (
    <div className={`w-full rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-950/80 via-teal-950/60 to-slate-900/80 backdrop-blur-sm ${tvMode ? "p-10" : "p-5"} text-center`}>
      {/* Current Prayer Badge */}
      {currName && (
        <div className="mb-3">
          <span className={`inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 ${tvMode ? "text-xl" : "text-xs"} font-semibold uppercase tracking-widest`}>
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
            Current: {currName}
          </span>
        </div>
      )}

      {/* Countdown Label */}
      <p className={`${labelClass} text-white/50 uppercase tracking-widest mb-2`}>
        Time to {nextName}
      </p>

      {/* Digit Display */}
      <div className="flex items-center justify-center gap-1">
        <div className="flex flex-col items-center">
          <span className={digitClass} style={{ color: "#34d399" }}>
            {pad(hours)}
          </span>
          <span className={`${tvMode ? "text-lg" : "text-[10px]"} text-white/30 uppercase tracking-widest`}>Hrs</span>
        </div>
        <span className={`${colonClass} mb-4`}>:</span>
        <div className="flex flex-col items-center">
          <span className={digitClass} style={{ color: "#34d399" }}>
            {pad(minutes)}
          </span>
          <span className={`${tvMode ? "text-lg" : "text-[10px]"} text-white/30 uppercase tracking-widest`}>Min</span>
        </div>
        <span className={`${colonClass} mb-4`}>:</span>
        <div className="flex flex-col items-center">
          <span className={`${digitClass} text-white/60`}>
            {pad(seconds)}
          </span>
          <span className={`${tvMode ? "text-lg" : "text-[10px]"} text-white/30 uppercase tracking-widest`}>Sec</span>
        </div>
      </div>
    </div>
  );
}
