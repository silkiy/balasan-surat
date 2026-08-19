"use client";

import React, { useState } from "react";
import { Heart, Sparkles, Send } from "lucide-react";
import { triggerRoseRain } from "./LoveConfetti";
import { soundEngine } from "@/lib/ambient-sound";
import { openWhatsAppChat } from "@/lib/whatsapp";

export function FooterSign() {
  const [counter, setCounter] = useState(0);

  const handleSendLove = () => {
    setCounter((prev) => prev + 1);
    if (soundEngine) {
      soundEngine.playChime();
    }
    triggerRoseRain();
  };

  return (
    <footer className="w-full max-w-3xl mx-auto px-4 pt-10 pb-20 text-center">
      {/* Decorative Divider */}
      <div className="flex items-center justify-center gap-3 my-8">
        <div className="h-[1px] w-16 bg-[#e0cbba]" />
        <div className="w-3 h-3 rounded-full bg-[#b94242]" />
        <div className="h-[1px] w-16 bg-[#e0cbba]" />
      </div>

      <div className="bg-[#FAF7F2] rounded-3xl p-8 border border-[#e8d5c4] shadow-xs">
        <h4 className="font-serif text-xl sm:text-2xl text-[#36221c] font-bold mb-3">
          "Makasih udah selalu ada dan milih buat jalan bareng aku."
        </h4>
        <p className="font-hand text-2xl text-[#9e3a3a] mb-6">
          Aku sayang banget sama kamu, hari ini, besok, dan seterusnya. 🤍
        </p>

        {/* Love Tap Button */}
        <div className="flex flex-col items-center justify-center gap-2">
          <button
            onClick={handleSendLove}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#b94242] to-[#c25555] hover:from-[#a13333] hover:to-[#b04545] text-white font-semibold text-xs sm:text-sm shadow-md transition-all cursor-pointer active:scale-95"
          >
            <Heart className="w-4 h-4 fill-white animate-pulse" />
            <span>Kirim Pelukan Hangat Buat Aku 🤗</span>
          </button>

          {counter > 0 && (
            <span className="text-xs text-[#8c675a] animate-fade-in font-medium mt-1">
              Pelukan terkirim {counter} kali! 🌸
            </span>
          )}
        </div>
      </div>

      <div className="mt-8 text-xs text-[#a08276] space-y-1">
        <p>Dibuat khusus untuk Sayang • Sejak 16 Januari 2026</p>
        <p className="italic font-hand text-lg text-[#855f52]">
          "Tempat ternyaman untuk pulang."
        </p>
      </div>
    </footer>
  );
}
