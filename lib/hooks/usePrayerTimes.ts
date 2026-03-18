import useSWR from "swr";
import { useEffect, useState } from "react";
import {
  fetchPrayerTimes,
  getCurrentAndNextPrayer,
  loadPrayerTimesCache,
  PrayerTime,
  PrayerTimesResult,
  savePrayerTimesCache,
} from "@/lib/prayerTimes";
import { MASJID_CONFIG } from "@/config/masjid";

export interface UsePrayerTimesReturn {
  prayers: PrayerTime[];
  hijriDate: string;
  date: string;
  currentPrayer: PrayerTime | null;
  nextPrayer: PrayerTime | null;
  isLoading: boolean;
  isOffline: boolean;
  error: Error | null;
}

export function usePrayerTimes(): UsePrayerTimesReturn {
  const [cachedData, setCachedData] = useState<PrayerTimesResult | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const cached = loadPrayerTimesCache();
    if (cached) setCachedData(cached);
    setIsOffline(!navigator.onLine);

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const { data, error, isLoading } = useSWR<PrayerTimesResult>(
    "prayer-times",
    () => fetchPrayerTimes(MASJID_CONFIG.city || "Johannesburg", MASJID_CONFIG.country || "South Africa"),
    {
      refreshInterval: 60 * 60 * 1000, // refetch every hour
      onSuccess: (d) => savePrayerTimesCache(d),
      fallbackData: cachedData ?? undefined,
    }
  );

  const displayData = data || cachedData;
  const prayers = displayData?.prayers ?? [];
  const { current, next } = getCurrentAndNextPrayer(prayers);

  return {
    prayers,
    hijriDate: displayData?.hijriDate ?? "",
    date: displayData?.date ?? "",
    currentPrayer: current,
    nextPrayer: next,
    isLoading: isLoading && !cachedData,
    isOffline,
    error: error ?? null,
  };
}
