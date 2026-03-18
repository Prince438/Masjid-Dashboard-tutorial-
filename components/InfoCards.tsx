"use client";

import { MASJID_CONFIG } from "@/config/masjid";
import { Phone, Mail, Heart, Calendar } from "lucide-react";
import Image from "next/image";

export default function InfoCards() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">

      {/* Donation Card */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-400" />
          <h3 className="text-sm font-semibold text-rose-300 uppercase tracking-widest">Donation & Infaq</h3>
        </div>
        {/* QR placeholder — swap with real image in public/images/donation-qr.png */}
        <div className="flex justify-center">
          <div className="relative w-36 h-36 rounded-xl overflow-hidden bg-white p-2">
            <Image
              src="/images/donation-qr.png"
              alt="QR Donation"
              fill
              className="object-contain"
              onError={(e) => {
                const el = e.currentTarget as HTMLImageElement;
                el.style.display = "none";
              }}
            />
            {/* Fallback QR grid pattern */}
            <div className="absolute inset-2 grid grid-cols-6 gap-0.5 opacity-80">
              {Array.from({ length: 36 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-sm"
                  style={{ background: Math.random() > 0.4 ? "#000" : "#fff" }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs text-white/40 mb-1">Bank Account</p>
          <p className="text-sm font-bold text-white">{MASJID_CONFIG.bankDetails.bankName}</p>
          <p className="text-xs text-white/60">{MASJID_CONFIG.bankDetails.accountName}</p>
          <p className="text-sm font-mono font-bold text-emerald-300 mt-1">
            {MASJID_CONFIG.bankDetails.accountNumber}
          </p>
        </div>
      </div>

      {/* Contact Card */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-widest">Contact Us</h3>
        </div>
        <div className="space-y-3">
          <a href={`tel:${MASJID_CONFIG.contact.phone}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-colors">
            <Phone className="w-4 h-4 text-blue-400 shrink-0" />
            <div>
              <p className="text-xs text-white/40">Phone</p>
              <p className="text-sm font-semibold text-white">{MASJID_CONFIG.contact.phone}</p>
            </div>
          </a>
          <a href={`mailto:${MASJID_CONFIG.contact.email}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-colors">
            <Mail className="w-4 h-4 text-blue-400 shrink-0" />
            <div>
              <p className="text-xs text-white/40">Email</p>
              <p className="text-sm font-semibold text-white break-all">{MASJID_CONFIG.contact.email}</p>
            </div>
          </a>
        </div>
      </div>

      {/* Imam/Bilal Schedule */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-purple-400" />
          <h3 className="text-sm font-semibold text-purple-300 uppercase tracking-widest">Imam Schedule</h3>
        </div>
        <div className="space-y-2">
          {[
            { role: "Head Imam", name: "Ustaz Ahmad Rashid" },
            { role: "Asst. Imam", name: "Ustaz Muhammad Faris" },
            { role: "Bilal", name: "Zulkifli Abdullah" },
            { role: "Bilal (Backup)", name: "Hazwan Mohd" },
          ].map((entry) => (
            <div key={entry.role} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
              <span className="text-xs text-white/40">{entry.role}</span>
              <span className="text-sm font-semibold text-white">{entry.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Activities */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-semibold text-amber-300 uppercase tracking-widest">Weekly Activities</h3>
        </div>
        <div className="space-y-2">
          {[
            { day: "Sunday", activity: "Tafsir Al-Quran Class", time: "8:30 AM" },
            { day: "Monday", activity: "Tajweed Circle", time: "8:00 PM" },
            { day: "Wednesday", activity: "Adult Fard Ain Class", time: "After Isha" },
            { day: "Thursday", activity: "Yassin & Tahlil", time: "8:00 PM" },
            { day: "Friday", activity: "Dawn Lecture", time: "6:30 AM" },
          ].map((item) => (
            <div key={item.day} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
              <span className="text-xs font-bold text-amber-400 w-16 shrink-0">{item.day}</span>
              <span className="text-xs text-white/70 flex-1">{item.activity}</span>
              <span className="text-xs text-white/40 shrink-0">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
