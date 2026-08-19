"use client";

import React, { useState } from "react";
import { Send, Check, Heart } from "lucide-react";
import { soundEngine } from "@/lib/ambient-sound";
import { triggerHeartConfetti } from "./LoveConfetti";

const WA_NUMBER = "6281232522276"; // +62 812-3252-2276

export function WhatsAppReplyForm() {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    if (soundEngine) soundEngine.playChime();
    triggerHeartConfetti();
    setIsSending(true);

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message.trim())}`;

    setTimeout(() => {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setIsSending(false);
      setMessage("");
    }, 500);
  };

  return (
    <section id="kirim-pesan" className="w-full max-w-2xl mx-auto px-4 py-10">
      <div className="relative rounded-3xl paper-texture p-6 sm:p-10 border border-[#e5d0be] letter-shadow overflow-hidden">
        {/* Soft corner accents */}
        <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#d9bfa9] rounded-tl pointer-events-none" />
        <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#d9bfa9] rounded-tr pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#d9bfa9] rounded-bl pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#d9bfa9] rounded-br pointer-events-none" />

        {/* Header */}
        <div className="text-center mb-6">
          <span className="font-hand text-2xl text-[#9e3a3a] block mb-1">
            Dari kamu untuk aku
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#36221c] font-bold">
            Ada yang Mau Kamu Sampaikan?
          </h3>
          <p className="text-xs sm:text-sm text-[#73584e] max-w-md mx-auto mt-2 leading-relaxed">
            Kalau ada hal yang lagi kamu rasain, pengin kamu ceritain, atau sekadar pengin nyapa, tulis di sini ya. Nanti pesannya langsung masuk ke WhatsApp aku.
          </p>
        </div>

        {/* Message Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tulis pesan kamu di sini ya, Sayang..."
              required
              className="w-full p-4 rounded-2xl bg-white/90 border border-[#dfcbbe] focus:border-[#b94242] focus:ring-2 focus:ring-[#b94242]/15 outline-none text-sm text-[#3d2e29] leading-relaxed transition-all resize-none placeholder:text-[#ab9388] placeholder:font-sans"
            />
          </div>

          <button
            type="submit"
            disabled={isSending || !message.trim()}
            className="w-full py-3.5 px-6 rounded-2xl bg-[#b94242] hover:bg-[#a33232] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            {isSending ? (
              <>
                <Check className="w-4 h-4" />
                <span>Membuka WhatsApp...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Kirim ke WhatsApp 💬</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
