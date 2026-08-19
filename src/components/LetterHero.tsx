"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, MailOpen, ArrowDown } from "lucide-react";
import { soundEngine } from "@/lib/ambient-sound";
import { triggerRoseRain } from "./LoveConfetti";

interface LetterHeroProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function LetterHero({ isOpen, onOpen }: LetterHeroProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleOpenEnvelope = () => {
    if (soundEngine) {
      soundEngine.playPaperSound();
      soundEngine.startPianoAmbient();
    }
    triggerRoseRain();
    onOpen();
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden">
      {/* Background Decorative Ambient Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#fae3d9]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#e8dacb]/50 rounded-full blur-2xl pointer-events-none" />

      {/* Floating Header Tag */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f4e6da] border border-[#e5d0c0] text-[#784d40] text-xs font-semibold tracking-wider uppercase mb-6 shadow-xs"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#b94242]" />
        <span>Surat Balasan Buat Sayang</span>
      </motion.div>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#2d1e18] font-bold tracking-tight max-w-2xl leading-tight mb-4"
      >
        Untuk Sayangku, <br />
        <span className="italic font-serif font-normal text-[#9e3a3a] block mt-1 text-2xl sm:text-4xl">
          "Balasan Surat Terindah Dari Kamu"
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="text-[#6d5045] text-sm sm:text-base max-w-lg mb-10 font-normal leading-relaxed"
      >
        Surat dari kamu kemarin udah aku baca berulang-ulang... dan ini balasan jujur dari isi hatiku buat kamu. 🤍
      </motion.p>

      {/* The Envelope Interactive Widget */}
      <div className="relative w-full max-w-sm sm:max-w-md mx-auto my-4 perspective-1000">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="relative cursor-pointer group"
              onClick={handleOpenEnvelope}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Envelope Body */}
              <div className="relative w-full aspect-[4/3] rounded-3xl bg-gradient-to-b from-[#f7eee4] via-[#f0e2d3] to-[#e4cfbe] border-2 border-[#d9c0ab] p-6 shadow-xl flex flex-col items-center justify-between overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]">
                
                {/* Envelope Flap visual geometry */}
                <div className="absolute top-0 left-0 right-0 h-1/2 border-b-2 border-[#d1b7a0]/60 [clip-path:polygon(0_0,100%_0,50%_80%)] bg-[#ebd8c7]/90 z-10" />

                {/* Stamp & Postmark */}
                <div className="w-full flex justify-between items-start z-20">
                  <div className="text-left font-hand text-xl text-[#7a5448] leading-tight">
                    <span className="text-xs font-sans uppercase tracking-widest text-[#9c7569] block">
                      Penerima:
                    </span>
                    Sayangku Tercinta 🤍
                  </div>
                  
                  {/* Vintage Postal Stamp */}
                  <div className="w-12 h-14 bg-white/90 border-2 border-dashed border-[#b94242]/70 rounded-md flex flex-col items-center justify-center p-1 rotate-3 shadow-xs">
                    <Heart className="w-5 h-5 text-[#b94242] fill-[#b94242]" />
                    <span className="text-[8px] font-bold text-[#b94242] mt-0.5 tracking-tighter">
                      CINTA • 2026
                    </span>
                  </div>
                </div>

                {/* Center Wax Seal Interactive Trigger */}
                <div className="z-30 flex flex-col items-center my-auto">
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full wax-seal flex flex-col items-center justify-center text-white cursor-pointer shadow-2xl border-2 border-[#ffb4b4]/40 transition-all duration-300"
                  >
                    <Heart className="w-7 h-7 sm:w-8 sm:h-8 fill-white/90 text-white animate-pulse" />
                    <span className="text-[9px] sm:text-[10px] font-serif font-bold uppercase tracking-widest mt-1 text-white/95">
                      Buka
                    </span>
                  </motion.div>
                  <span className="text-xs font-hand text-xl sm:text-2xl text-[#6b473d] mt-3 font-semibold">
                    Ketuk segel untuk membuka balasan ✨
                  </span>
                </div>

                {/* Bottom Sender tag */}
                <div className="w-full text-right z-20">
                  <span className="text-[11px] font-sans text-[#8a685c]">
                    Dari: Seseorang yang bersyukur memilikimu
                  </span>
                </div>
              </div>

              {/* Pulsing Hint Badge */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#7e5c50] animate-bounce">
                <MailOpen className="w-4 h-4 text-[#b94242]" />
                <span>Klik amplop untuk buka suratnya ya 💌</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="opened-envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="py-4"
            >
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#7d564b] bg-[#f5e9de] px-4 py-2 rounded-full border border-[#dec9b8] shadow-xs">
                <Heart className="w-4 h-4 text-[#b94242] fill-[#b94242]" />
                <span>Suratnya udah kebuka 💌 • Gulir ke bawah ya Sayang</span>
              </div>
              <div className="mt-4 animate-bounce">
                <a
                  href="#surat-utama"
                  className="inline-flex items-center gap-1.5 text-xs text-[#9e3a3a] font-semibold hover:underline"
                >
                  <span>Mulai Membaca Balasan</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
