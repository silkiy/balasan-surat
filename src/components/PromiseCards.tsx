"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Compass, SunMedium, Infinity, Sparkles, ChevronDown } from "lucide-react";
import { PROMISES_LIST, PromiseItem } from "@/lib/letter-data";
import { soundEngine } from "@/lib/ambient-sound";

export function PromiseCards() {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldHeart":
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-[#b94242]" />;
      case "Compass":
        return <Compass className="w-6 h-6 text-[#52796f]" />;
      case "SunMedium":
        return <SunMedium className="w-6 h-6 text-[#cb7a38]" />;
      case "Infinity":
        return <Infinity className="w-6 h-6 text-[#8a4e8a]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#b94242]" />;
    }
  };

  const handleToggle = (id: number) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
      if (soundEngine) {
        soundEngine.playTone(380 + id * 50, 0.7, 0, "triangle");
      }
    }
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f1e5d8] text-[#704d41] text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#b94242]" />
          <span>Janjiku Buat Kamu</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2e201a] font-bold">
          4 Hal yang Selalu Aku Janjikan Buat Kamu
        </h3>
        <p className="text-xs sm:text-sm text-[#73584e] max-w-md mx-auto mt-2">
          Bukan cuma omongan manis, tapi komitmen yang pengin selalu aku jaga buat hubungan kita.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {PROMISES_LIST.map((promise) => {
          const isExpanded = expandedId === promise.id;
          return (
            <motion.div
              key={promise.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`rounded-3xl p-6 border transition-all duration-300 cursor-pointer ${
                isExpanded
                  ? "bg-white border-[#d8bda8] shadow-md ring-2 ring-[#b94242]/15"
                  : "bg-white/70 hover:bg-white border-[#e8d5c4] shadow-xs"
              }`}
              onClick={() => handleToggle(promise.id)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#faf2ea] border border-[#ebdacf] flex items-center justify-center shrink-0">
                    {getIcon(promise.icon)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9e5f52] block">
                      Janji #{promise.id}
                    </span>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#38231c]">
                      {promise.title}
                    </h4>
                  </div>
                </div>

                <div
                  className={`p-1.5 rounded-full bg-[#f4e8dc] text-[#7a5448] transition-transform duration-300 shrink-0 ${
                    isExpanded ? "rotate-180 bg-[#b94242] text-white" : ""
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>

              <p className="text-xs text-[#8c695d] font-medium mt-2">
                {promise.subtitle}
              </p>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-[#ede0d4]">
                      <p className="text-sm text-[#47332c] leading-relaxed mb-3">
                        {promise.details}
                      </p>
                      <div className="p-2.5 rounded-xl bg-[#faf1e8] border border-[#ecdacb]">
                        <span className="font-hand text-base sm:text-lg text-[#853e3e] font-semibold block text-center">
                          "{promise.tagline}"
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
