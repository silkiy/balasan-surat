"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Copy, Check, Sparkles, Feather, Quote } from "lucide-react";
import { REPLY_LETTER } from "@/lib/letter-data";
import { triggerHeartConfetti } from "./LoveConfetti";
import { soundEngine } from "@/lib/ambient-sound";
import { openWhatsAppMessage } from "@/lib/whatsapp";

export function LetterContent() {
  const [copied, setCopied] = useState(false);
  const [loved, setLoved] = useState(false);

  const handleCopy = () => {
    const fullText = `${REPLY_LETTER.salutation}\n\n${REPLY_LETTER.paragraphs.join(
      "\n\n"
    )}\n\n${REPLY_LETTER.signOff}\n${REPLY_LETTER.signatureName}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendLove = () => {
    if (soundEngine) {
      soundEngine.playChime();
    }
    triggerHeartConfetti();
    setLoved(true);
    setTimeout(() => setLoved(false), 2500);

    // Smoothly scroll down to the manual message form so she can write her own words
    const formElement = document.getElementById("kirim-pesan");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="surat-utama" className="w-full max-w-3xl mx-auto px-4 py-10">
      {/* Decorative Top Banner */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="h-[1px] w-12 sm:w-24 bg-[#dcc4b2]" />
        <Feather className="w-4 h-4 text-[#a85858]" />
        <span className="font-serif italic text-sm text-[#7e5b50]">
          Balasan Tertulis Dengan Sepenuh Hati
        </span>
        <div className="h-[1px] w-12 sm:w-24 bg-[#dcc4b2]" />
      </div>

      {/* Main Letter Card */}
      <div className="relative rounded-3xl paper-texture p-6 sm:p-12 border border-[#e5d0be] letter-shadow overflow-hidden">
        {/* Soft Decorative Corner Borders */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#d9bfa9] rounded-tl-lg pointer-events-none" />
        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#d9bfa9] rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#d9bfa9] rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#d9bfa9] rounded-br-lg pointer-events-none" />

        {/* Letter Date & Meta */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-[#ebd8cb] mb-8 gap-2">
          <div className="text-xs text-[#8e6b5f] font-medium tracking-wide">
            Balasan Untuk Surat Tersayang
          </div>
          <div className="font-hand text-lg text-[#9e4444]">
            {REPLY_LETTER.dateText}
          </div>
        </div>

        {/* Salutation */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#36231d] font-bold tracking-tight">
            {REPLY_LETTER.salutation}
          </h2>
          <div className="h-0.5 w-16 bg-[#b94242] mt-3 rounded-full" />
        </div>

        {/* Letter Body Paragraphs */}
        <div className="space-y-6 text-[#45322b] leading-relaxed text-base sm:text-lg font-normal">
          {REPLY_LETTER.paragraphs.map((p, idx) => {
            // Drop cap on first paragraph
            if (idx === 0) {
              const firstLetter = p.charAt(0);
              const restOfP = p.slice(1);
              return (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <span className="float-left font-serif text-4xl sm:text-5xl leading-none font-bold text-[#9e3a3a] mr-3 mt-1">
                    {firstLetter}
                  </span>
                  {restOfP}
                </motion.p>
              );
            }

            // Paragraph with custom highlighted quote in the middle
            if (idx === 2) {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-4"
                >
                  <p>{p}</p>
                  <div className="my-6 p-4 sm:p-5 rounded-2xl bg-[#f7ede2]/80 border-l-4 border-[#b94242] italic font-serif text-[#663b33] text-sm sm:text-base flex items-start gap-3 shadow-xs">
                    <Quote className="w-5 h-5 text-[#b94242] shrink-0 mt-0.5 opacity-80" />
                    <span>
                      "Bersamamu, aku nggak perlu pura-pura kuat. Kamu adalah tempat pulang paling teduh yang pernah aku temukan di dunia ini."
                    </span>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {p}
              </motion.p>
            );
          })}
        </div>

        {/* Letter Sign-off and Signature */}
        <div className="mt-12 pt-8 border-t border-[#ebd8cb] flex flex-col items-end text-right">
          <p className="text-xs sm:text-sm text-[#7e5c50] italic">
            {REPLY_LETTER.signOff}
          </p>
          <div className="font-hand text-3xl sm:text-4xl text-[#9e3a3a] font-bold mt-2">
            {REPLY_LETTER.signatureName}
          </div>
          <div className="inline-flex items-center gap-1 text-[11px] text-[#9c786c] mt-1">
            <Heart className="w-3 h-3 text-[#b94242] fill-[#b94242]" />
            <span>Terikat oleh cinta & janji yang tulus</span>
          </div>
        </div>

        {/* Action Buttons Toolbar at bottom of letter */}
        <div className="mt-10 pt-6 border-t border-dashed border-[#e0cbba] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 hover:bg-white text-[#5c4036] border border-[#d6bead] text-xs font-semibold shadow-xs transition-all cursor-pointer active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-600" />
                <span>Surat Berhasil Disalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#8c675a]" />
                <span>Salin Teks Surat</span>
              </>
            )}
          </button>

          <button
            onClick={handleSendLove}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#b94242] hover:bg-[#a33232] text-white text-xs font-semibold shadow-md transition-all cursor-pointer active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{loved ? "Pelukan Terkirim! 🤍" : "Kirim Pelukan Virtual 💖"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
