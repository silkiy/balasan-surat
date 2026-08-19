"use client";

import React, { useState, useEffect } from "react";
import { Heart, Clock, Calendar, Sparkles } from "lucide-react";
import { ANNIVERSARY_CONFIG } from "@/lib/letter-data";

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function TimeCounter() {
  const [startDateStr, setStartDateStr] = useState<string>(ANNIVERSARY_CONFIG.startDate);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [timeElapsed, setTimeElapsed] = useState<TimeElapsed>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Try to load saved date from localStorage if available
    const saved = localStorage.getItem("our_special_anniversary_date");
    if (saved) {
      setStartDateStr(saved);
    } else {
      setStartDateStr(ANNIVERSARY_CONFIG.startDate);
    }
  }, []);

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDateStr).getTime();
      const now = new Date().getTime();
      const difference = Math.max(0, now - start);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeElapsed({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [startDateStr]);

  const handleSaveDate = (newDate: string) => {
    setStartDateStr(newDate);
    localStorage.setItem("our_special_anniversary_date", newDate);
    setIsEditing(false);
  };

  return (
    <section className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#fffdfa] via-[#fcf6f0] to-[#f7ece2] p-6 sm:p-8 border border-[#e8d5c4] shadow-sm text-center">
        {/* Background Subtle Flourish */}
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#f5d7d7]/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-[#e6dbcf]/40 rounded-full blur-2xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f3e5d8] text-[#7a4f42] text-xs font-semibold tracking-wider uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#b94242]" />
          <span>Waktu Kita Berdua</span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-[#362723] font-semibold mb-2">
          Waktu yang Udah Kita Lewatin Bareng
        </h3>
        <p className="text-sm text-[#73584e] max-w-lg mx-auto mb-6">
          Dihitung sejak tanggal jadian kita, 16 Januari 2026.
        </p>

        {/* Counter Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto mb-6">
          <div className="bg-white/85 backdrop-blur rounded-2xl p-4 border border-[#ecdacb] shadow-xs">
            <span className="block font-serif text-3xl sm:text-4xl font-bold text-[#9e3a3a]">
              {timeElapsed.days}
            </span>
            <span className="text-xs text-[#826458] font-medium tracking-wide uppercase">
              Hari Indah
            </span>
          </div>

          <div className="bg-white/85 backdrop-blur rounded-2xl p-4 border border-[#ecdacb] shadow-xs">
            <span className="block font-serif text-3xl sm:text-4xl font-bold text-[#8a4e3d]">
              {timeElapsed.hours}
            </span>
            <span className="text-xs text-[#826458] font-medium tracking-wide uppercase">
              Jam Hangat
            </span>
          </div>

          <div className="bg-white/85 backdrop-blur rounded-2xl p-4 border border-[#ecdacb] shadow-xs">
            <span className="block font-serif text-3xl sm:text-4xl font-bold text-[#6d5747]">
              {timeElapsed.minutes}
            </span>
            <span className="text-xs text-[#826458] font-medium tracking-wide uppercase">
              Menit Manis
            </span>
          </div>

          <div className="bg-white/85 backdrop-blur rounded-2xl p-4 border border-[#ecdacb] shadow-xs">
            <span className="block font-serif text-3xl sm:text-4xl font-bold text-[#b94242] tabular-nums">
              {timeElapsed.seconds}
            </span>
            <span className="text-xs text-[#826458] font-medium tracking-wide uppercase">
              Detik Berharga
            </span>
          </div>
        </div>

        {/* Date adjustment control */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-[#7e6055]">
          {!isEditing ? (
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#a85858]" />
              <span>
                Dihitung sejak:{" "}
                <strong className="font-semibold text-[#4a342c]">
                  {new Date(startDateStr).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </strong>
              </span>
              <button
                onClick={() => setIsEditing(true)}
                className="underline hover:text-[#b94242] ml-1 cursor-pointer"
              >
                (Ganti tanggal jadian/ketemu)
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[#d6bead]">
              <input
                type="date"
                defaultValue={startDateStr}
                onChange={(e) => e.target.value && handleSaveDate(e.target.value)}
                className="text-xs text-[#3d2e29] outline-none"
              />
              <button
                onClick={() => setIsEditing(false)}
                className="px-2 py-0.5 bg-[#ebdacf] rounded text-[11px] font-medium hover:bg-[#dfc8b8]"
              >
                Selesai
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
