"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Sparkles, Heart, ArrowRight } from "lucide-react";
import { LETTER_DIALOG_SECTIONS } from "@/lib/letter-data";
import { soundEngine } from "@/lib/ambient-sound";

export function LetterDialog() {
  const [activeTab, setActiveTab] = useState(0);

  const handleSelectTab = (idx: number) => {
    setActiveTab(idx);
    if (soundEngine) {
      soundEngine.playTone(440 + idx * 60, 0.8, 0, "sine");
    }
  };

  const currentSection = LETTER_DIALOG_SECTIONS[activeTab];

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f1e2d5] text-[#734c40] text-xs font-semibold uppercase tracking-wider mb-2">
          <MessageCircle className="w-3.5 h-3.5 text-[#b94242]" />
          <span>Saling Menjawab Rasa</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2f201b] font-bold">
          Jawaban Jujur Buat Setiap Kata di Suratmu
        </h3>
        <p className="text-xs sm:text-sm text-[#73584e] max-w-md mx-auto mt-2">
          Pilih bagian di bawah ini buat lihat jawabanku untuk tiap hal yang kamu tulis ya.
        </p>
      </div>

      {/* Tabs / Selection Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {LETTER_DIALOG_SECTIONS.map((section, idx) => (
          <button
            key={idx}
            onClick={() => handleSelectTab(idx)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              activeTab === idx
                ? "bg-[#9e3a3a] text-white shadow-sm scale-102"
                : "bg-white/80 hover:bg-white text-[#6b4c41] border border-[#e2cfbe]"
            }`}
          >
            <span className="font-semibold">{idx + 1}.</span> {section.title.replace(/^\d+\.\s*/, "")}
          </button>
        ))}
      </div>

      {/* Interactive Comparative Card */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#fffefc] to-[#f9f2ea] p-6 sm:p-8 border border-[#e6d3c2] shadow-md overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Header Badge */}
            <div className="flex items-center justify-between pb-3 border-b border-[#ecdad0]">
              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#452b24]">
                {currentSection.title}
              </h4>
              <div className="flex items-center gap-1 text-xs text-[#9e3a3a] font-medium">
                <Heart className="w-3.5 h-3.5 fill-[#9e3a3a]" />
                <span>Bagian {activeTab + 1} dari 4</span>
              </div>
            </div>

            {/* Side-by-side / Dual Perspective Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              
              {/* Left Column: Her Words */}
              <div className="rounded-2xl bg-[#fdf5f2] p-5 border border-[#f0d4cc] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-[#d66a6a]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#914646]">
                      Kata-Kata Dari Suratmu 💌
                    </span>
                  </div>
                  <blockquote className="font-serif italic text-sm sm:text-base text-[#5c3732] leading-relaxed">
                    {currentSection.originalText}
                  </blockquote>
                </div>
                <div className="mt-4 pt-3 border-t border-[#f5dfd8] text-[11px] text-[#9c6a61] flex items-center gap-1">
                  <span>Surat Asli Dari Kamu</span>
                </div>
              </div>

              {/* Right Column: His Heartfelt Reply */}
              <div className="rounded-2xl bg-[#f5fbf6] p-5 border border-[#cee5d4] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-[#4e8b5d]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#356d43]">
                      Balasan Dari Hatiku 🤍
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#2d4835] leading-relaxed font-normal">
                    {currentSection.responseText}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#daeedf] text-[11px] text-[#558260] flex items-center gap-1 font-medium">
                  <Sparkles className="w-3 h-3" />
                  <span>Jujur Dari Hatiku</span>
                </div>
              </div>
            </div>

            {/* Bottom Insight / Reflection Callout */}
            <div className="mt-6 p-4 rounded-2xl bg-[#faf3eb] border border-[#e8d8c9] flex items-start gap-3 text-left">
              <div className="p-2 rounded-xl bg-[#eddccb] text-[#7a4e40] mt-0.5">
                <Heart className="w-4 h-4 text-[#9e3a3a] fill-[#9e3a3a]" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#85594b] block mb-0.5">
                  Catatan Manis:
                </span>
                <p className="font-hand text-lg text-[#6b472e] leading-snug">
                  "{currentSection.reflection}"
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-[#ede0d4]">
          <button
            onClick={() => handleSelectTab(Math.max(0, activeTab - 1))}
            disabled={activeTab === 0}
            className="text-xs text-[#805f53] hover:text-[#382620] disabled:opacity-30 disabled:cursor-not-allowed font-medium px-3 py-1.5 rounded-lg border border-[#dfccbe]"
          >
            ← Bagian Sebelumnya
          </button>

          <span className="text-xs text-[#9c786c]">
            {activeTab + 1} / {LETTER_DIALOG_SECTIONS.length}
          </span>

          <button
            onClick={() =>
              handleSelectTab(
                Math.min(LETTER_DIALOG_SECTIONS.length - 1, activeTab + 1)
              )
            }
            disabled={activeTab === LETTER_DIALOG_SECTIONS.length - 1}
            className="text-xs text-[#805f53] hover:text-[#382620] disabled:opacity-30 disabled:cursor-not-allowed font-medium px-3 py-1.5 rounded-lg border border-[#dfccbe]"
          >
            Bagian Selanjutnya →
          </button>
        </div>
      </div>
    </section>
  );
}
