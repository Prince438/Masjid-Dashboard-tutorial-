import { DISPLAY_PRAYERS, MASJID_CONFIG } from "@/config/masjid";

export interface PrayerTime {
  name: string;
  time: string; // "HH:MM"
  timestamp: number; // ms since epoch today
}

export interface PrayerTimesResult {
  prayers: PrayerTime[];
  date: string;
  hijriDate: string;
}

function timeStringToTimestamp(timeStr: string, baseDate: Date): number {
  const [hours, minutes] = timeStr.split(":").map(Number);
  const d = new Date(baseDate);
  d.setHours(hours, minutes, 0, 0);
  return d.getTime();
}

export async function fetchPrayerTimes(
  city: string,
  country: string,
  date?: Date
): Promise<PrayerTimesResult> {
  const d = date || new Date();
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();

  const url = `https://api.aladhan.com/v1/timingsByCity/${day}-${month}-${year}?city=${city}&country=${country}&method=${MASJID_CONFIG.method}&school=${MASJID_CONFIG.school}`;

  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("Failed to fetch prayer times");

  const json = await res.json();
  const timings = json.data.timings;
  const dateInfo = json.data.date;

  const prayers: PrayerTime[] = DISPLAY_PRAYERS.map((key) => ({
    name: key,
    time: timings[key],
    timestamp: timeStringToTimestamp(timings[key], d),
  }));

  return {
    prayers,
    date: `${day}/${month}/${year}`,
    hijriDate: `${dateInfo.hijri.day} ${dateInfo.hijri.month.en} ${dateInfo.hijri.year}H`,
  };
}

export function getCurrentAndNextPrayer(prayers: PrayerTime[]): {
  current: PrayerTime | null;
  next: PrayerTime | null;
} {
  const now = Date.now();
  let current: PrayerTime | null = null;
  let next: PrayerTime | null = null;

  for (let i = 0; i < prayers.length; i++) {
    if (prayers[i].timestamp <= now) {
      current = prayers[i];
      next = prayers[i + 1] || prayers[0]; // wrap to Fajr next day
    }
  }

  if (!current) {
    // Before Fajr — current is yesterday's Isha, next is Fajr
    next = prayers[0];
  }

  return { current, next };
}

const CACHE_KEY = "masjid_prayer_times_cache";

export function savePrayerTimesCache(data: PrayerTimesResult) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...data, cachedAt: Date.now() }));
  } catch {}
}

export function loadPrayerTimesCache(): PrayerTimesResult | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Invalidate cache older than 24 hours
    if (Date.now() - parsed.cachedAt > 24 * 60 * 60 * 1000) return null;
    return parsed as PrayerTimesResult;
  } catch {
    return null;
  }
}
