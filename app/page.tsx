"use client";

import { usePrayerTimes } from "@/lib/hooks/usePrayerTimes";
import PrayerTimesCard from "@/components/PrayerTimesCard";
import CountdownTimer from "@/components/CountdownTimer";
import AnnouncementSlider from "@/components/AnnouncementSlider";
import HadithCard from "@/components/HadithCard";
import InfoCards from "@/components/InfoCards";
import OfflineBanner from "@/components/OfflineBanner";
import { MASJID_CONFIG } from "@/config/masjid";
import { MapPin, Tv } from "lucide-react";
import Link from "next/link";

function SkeletonRow() {
  return <div className="h-10 rounded-xl bg-white/5 animate-pulse w-full" />;
}

export default function HomePage() {
  const { prayers, hijriDate, date, currentPrayer, nextPrayer, isLoading, isOffline } = usePrayerTimes();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950/30 to-slate-900">
      {/* Islamic geometric background */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2334d399' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-lg mx-auto px-4 py-6 space-y-5">

        {/* Header */}
        <header className="text-center space-y-1">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🕌</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{MASJID_CONFIG.name}</h1>
          <div className="flex items-center justify-center gap-1 text-white/40 text-xs">
            <MapPin className="w-3 h-3" />
            <span>{MASJID_CONFIG.address}</span>
          </div>
          {(date || hijriDate) && (
            <div className="flex flex-col items-center gap-0.5 mt-2">
              <span className="text-xs text-emerald-400 font-semibold">{hijriDate}</span>
              <span className="text-xs text-white/30">{date}</span>
            </div>
          )}
        </header>

        {/* TV Mode Link */}
        <Link
          href="/tv"
          className="hidden md:flex items-center justify-center gap-2 w-full py-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
        >
          <Tv className="w-4 h-4" />
          TV Board / Display Mode
        </Link>

        {/* Offline Banner */}
        {isOffline && <OfflineBanner />}

        {/* Countdown */}
        {isLoading ? (
          <div className="h-44 rounded-2xl bg-white/5 animate-pulse" />
        ) : (
          <CountdownTimer nextPrayer={nextPrayer} currentPrayer={currentPrayer} />
        )}

        {/* Prayer Times */}
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
          </div>
        ) : (
          <PrayerTimesCard prayers={prayers} currentPrayer={currentPrayer} />
        )}

        {/* Announcements */}
        <AnnouncementSlider autoInterval={6000} />

        {/* Hadith */}
        <HadithCard autoInterval={14000} />

        {/* Info Cards */}
        <section>
          <h2 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">Masjid Information</h2>
          <InfoCards />
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-white/20 pb-8 pt-4 space-y-1">
          <p className="text-base" style={{ fontFamily: "'Amiri', serif" }}>In the name of Allah, Most Gracious, Most Merciful</p>
          <p>{MASJID_CONFIG.name} • {MASJID_CONFIG.contact.phone}</p>
        </footer>
      </div>
    </div>
  );
}
