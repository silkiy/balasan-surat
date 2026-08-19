"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, X, MailCheck, ShieldAlert } from "lucide-react";
import { EMERGENCY_CAPSULES, EmergencyCapsule } from "@/lib/letter-data";
import { soundEngine } from "@/lib/ambient-sound";
import { triggerHeartConfetti } from "./LoveConfetti";
import { openWhatsAppChat } from "@/lib/whatsapp";

export function EmergencyCapsules() {
  const [activeCapsule, setActiveCapsule] = useState<EmergencyCapsule | null>(null);
  const [hugGiven, setHugGiven] = useState(false);

  const handleOpenCapsule = (cap: EmergencyCapsule) => {
    setActiveCapsule(cap);
    setHugGiven(false);
    if (soundEngine) {
      soundEngine.playTone(523.25, 0.9, 0, "sine");
    }
  };

  const handleVirtualHug = () => {
    if (soundEngine) {
      soundEngine.playChime();
    }
    triggerHeartConfetti();
    setHugGiven(true);
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fdeee9] text-[#914646] text-xs font-semibold uppercase tracking-wider mb-2">
          <Heart className="w-3.5 h-3.5 fill-[#b94242] text-[#b94242]" />
          <span>Pesan Buat Kamu</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2f201b] font-bold">
          Buka Ini Pas Kamu Lagi Butuh Teman / Pelukan
        </h3>
        <p className="text-xs sm:text-sm text-[#73584e] max-w-md mx-auto mt-2">
          Kapan pun suasana hatimu lagi butuh disemangatin atau ditenangin, klik salah satu amplop di bawah ini ya.
        </p>
      </div>

      {/* 4 Capsule Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {EMERGENCY_CAPSULES.map((cap, idx) => (
          <motion.div
            key={cap.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => handleOpenCapsule(cap)}
            className="group cursor-pointer rounded-2xl bg-gradient-to-br from-[#fffdfa] to-[#f8efe6] p-5 border border-[#e8d5c4] shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#faf0e6] border border-[#ecdacb] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                {cap.icon}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9e4444] bg-[#f9e5dd] px-2 py-0.5 rounded-full">
                  {cap.badge}
                </span>
                <h4 className="font-serif text-sm sm:text-base font-bold text-[#3d2721] mt-1">
                  {cap.title}
                </h4>
                <p className="text-xs text-[#856559] mt-0.5 line-clamp-1">
                  {cap.trigger}
                </p>
              </div>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-[#f0dfd1] text-[#6b473b] text-xs font-semibold group-hover:bg-[#b94242] group-hover:text-white transition-colors shrink-0">
              Buka 💌
            </div>
          </motion.div>
        ))}
      </div>

      {/* Capsule Modal Window */}
      <AnimatePresence>
        {activeCapsule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-[#dfc9b8] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveCapsule(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#ebdacf] hover:bg-[#e0c8b8] text-[#5c4036] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <div className="text-5xl mb-3">{activeCapsule.icon}</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#9e3a3a] bg-[#f7ded4] px-3 py-1 rounded-full">
                  {activeCapsule.badge}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3b251e] mt-2 mb-4">
                  {activeCapsule.title}
                </h3>
              </div>

              {/* Message Content */}
              <div className="space-y-3.5 bg-white/85 p-5 rounded-2xl border border-[#ebd8cb] text-[#4d352c] text-sm sm:text-base leading-relaxed text-left my-4">
                {activeCapsule.message.map((msg, i) => (
                  <p key={i}>{msg}</p>
                ))}
              </div>

              {/* Reassurance Callout */}
              <div className="p-3.5 bg-[#fdf2ec] rounded-xl border-l-3 border-[#b94242] text-left mb-6">
                <p className="font-serif italic text-sm text-[#7a3737]">
                  "{activeCapsule.reassurance}"
                </p>
              </div>

              {/* Virtual Hug Interaction Button */}
              <div className="space-y-2">
                <button
                  onClick={handleVirtualHug}
                  className="w-full py-3 rounded-2xl bg-[#b94242] hover:bg-[#a13333] text-white font-semibold text-sm shadow-md transition-all cursor-pointer active:scale-98 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{hugGiven ? "Pelukan Erat Diterima! 🤍" : activeCapsule.actionText}</span>
                </button>

                <button
                  onClick={() => setActiveCapsule(null)}
                  className="w-full py-2 text-xs text-[#8c675a] hover:text-[#3d2721] cursor-pointer"
                >
                  Simpan Kapsul Ini Kembali
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
