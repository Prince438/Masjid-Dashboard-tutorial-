"use client";

import { WifiOff } from "lucide-react";

export default function OfflineBanner() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-300">
      <WifiOff className="w-4 h-4 shrink-0" />
      <p className="text-xs leading-snug">
        <span className="font-bold">Offline Mode.</span> Prayer times shown are from the last cache. Connect to the internet for the most accurate timings.
      </p>
    </div>
  );
}
