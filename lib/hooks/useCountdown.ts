import { useEffect, useState } from "react";
import { PrayerTime } from "@/lib/prayerTimes";

export interface CountdownTime {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export function useCountdown(nextPrayer: PrayerTime | null): CountdownTime {
  const [countdown, setCountdown] = useState<CountdownTime>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
  });

  useEffect(() => {
    if (!nextPrayer) return;

    const tick = () => {
      const now = Date.now();
      let diff = nextPrayer.timestamp - now;

      // If next prayer is tomorrow's Fajr (timestamp in the past), add 24h
      if (diff < 0) {
        diff += 24 * 60 * 60 * 1000;
      }

      const totalSeconds = Math.max(0, Math.floor(diff / 1000));
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setCountdown({ hours, minutes, seconds, totalSeconds });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [nextPrayer]);

  return countdown;
}
