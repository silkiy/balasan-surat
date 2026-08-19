"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Sparkles, X, Heart, Eye } from "lucide-react";
import { POLAROID_MEMORIES, PolaroidMemory } from "@/lib/letter-data";
import { soundEngine } from "@/lib/ambient-sound";
import { openWhatsAppChat } from "@/lib/whatsapp";

export function PolaroidKeepsakes() {
  const [selectedMemory, setSelectedMemory] = useState<PolaroidMemory | null>(null);

  const handleOpenMemory = (mem: PolaroidMemory) => {
    setSelectedMemory(mem);
    if (soundEngine) {
      soundEngine.playChime();
    }
  };

  const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-2", "rotate-1"];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4e4d7] text-[#734c40] text-xs font-semibold uppercase tracking-wider mb-2">
          <Camera className="w-3.5 h-3.5 text-[#b94242]" />
          <span>Momen Favorit Kita</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2f201b] font-bold">
          Momen-Momen Manis Bareng Kamu
        </h3>
        <p className="text-xs sm:text-sm text-[#73584e] max-w-lg mx-auto mt-2">
          Hal-hal kecil yang selalu bikin aku senyum dan makin sayang tiap kali ngeliatnya.
        </p>
      </div>

      {/* Polaroid Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {POLAROID_MEMORIES.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.04, rotate: 0, y: -6 }}
            onClick={() => handleOpenMemory(item)}
            className={`cursor-pointer ${rotations[idx % rotations.length]} transition-all duration-300`}
          >
            {/* Polaroid Frame */}
            <div className="relative bg-white p-4 pb-6 rounded-2xl shadow-md border border-[#e2d0bf] flex flex-col items-center">
              {/* Washi Tape Accent on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#f7d6cb]/80 backdrop-blur-xs border-y border-[#e2b7a8]/60 shadow-xs -rotate-2 rounded-xs pointer-events-none" />

              {/* Photo Canvas Area */}
              <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-tr from-[#f6ebe1] via-[#faede6] to-[#f9f4ef] border border-[#e8d5c4] relative overflow-hidden group">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                />

                {/* Top Badge */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="text-[10px] font-semibold text-[#8c5a4b] bg-white/90 backdrop-blur-xs px-2.5 py-0.5 rounded-full shadow-xs">
                    {item.tag}
                  </span>
                </div>

                <div className="absolute inset-0 bg-[#40261f]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-semibold text-white bg-[#b94242] px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Eye className="w-3 h-3" /> Buka Detail
                  </span>
                </div>
              </div>

              {/* Polaroid Bottom Caption */}
              <div className="w-full mt-3 text-center">
                <h4 className="font-serif font-bold text-[#3d2721] text-base">
                  {item.title}
                </h4>
                <p className="font-hand text-lg text-[#9e4444] leading-tight mt-0.5 line-clamp-1">
                  {item.customNote}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-[#e2d0bf] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#5c4036] transition-all cursor-pointer z-10 shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                {/* Photo Preview in Modal */}
                <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#ebd8cb] shadow-sm mb-4">
                  <img
                    src={selectedMemory.imageSrc}
                    alt={selectedMemory.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9e4444] bg-[#f8e4dc] px-3 py-1 rounded-full">
                  {selectedMemory.tag}
                </span>

                <h4 className="font-serif text-2xl font-bold text-[#38231d] mt-2 mb-1">
                  {selectedMemory.title}
                </h4>

                <p className="text-xs text-[#8c675a] font-medium mb-4">
                  {selectedMemory.subtitle}
                </p>

                <div className="bg-white/80 p-4 rounded-2xl border border-[#ebd8cb] text-sm text-[#4d362e] leading-relaxed text-left mb-4">
                  {selectedMemory.description}
                </div>

                <div className="p-3.5 bg-[#fdf2ec] rounded-xl border-l-3 border-[#b94242] text-left">
                  <p className="font-hand text-xl text-[#7a3939] leading-snug">
                    {selectedMemory.customNote}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedMemory(null)}
                  className="mt-6 w-full py-2.5 rounded-xl bg-[#b94242] text-white text-xs font-semibold hover:bg-[#a13333] transition-all cursor-pointer shadow-sm"
                >
                  Tutup Kenangan 🤍
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
