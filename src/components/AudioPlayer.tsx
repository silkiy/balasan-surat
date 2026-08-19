"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Music, CloudRain, Sparkles } from "lucide-react";
import { soundEngine } from "@/lib/ambient-sound";

export function AudioPlayer() {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isPlayingRain, setIsPlayingRain] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (soundEngine) {
      soundEngine.setMasterVolume(volume);
    }
  }, [volume]);

  const toggleMusic = () => {
    setHasInteracted(true);
    if (!soundEngine) return;
    if (isPlayingMusic) {
      soundEngine.stopPianoAmbient();
      setIsPlayingMusic(false);
    } else {
      soundEngine.startPianoAmbient();
      setIsPlayingMusic(true);
    }
  };

  const toggleRain = () => {
    setHasInteracted(true);
    if (!soundEngine) return;
    if (isPlayingRain) {
      soundEngine.stopRainAmbient();
      setIsPlayingRain(false);
    } else {
      soundEngine.startRainAmbient();
      setIsPlayingRain(true);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {/* Expanded Control Box */}
      {isExpanded && (
        <div className="glass-panel p-4 rounded-2xl shadow-xl w-72 mb-1 border border-[#e0cbba] text-[#3d2e29] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center justify-between pb-2 border-b border-[#ebd8cb] mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#b94242]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7a5247]">
                Suasana Membaca
              </span>
            </div>
            <span className="text-[10px] text-[#9c786c] bg-[#f7ede2] px-2 py-0.5 rounded-full">
              Lo-Fi & Ambient
            </span>
          </div>

          {/* Music Toggle */}
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <Music className={`w-4 h-4 ${isPlayingMusic ? "text-[#b94242]" : "text-[#a89083]"}`} />
              <span className="text-xs font-medium">Melodi Piano Hangat</span>
            </div>
            <button
              onClick={toggleMusic}
              className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${
                isPlayingMusic
                  ? "bg-[#b94242] text-white shadow-sm"
                  : "bg-[#ebdacf] text-[#6b4c41] hover:bg-[#e2cdc0]"
              }`}
            >
              {isPlayingMusic ? "Menyala" : "Nyalakan"}
            </button>
          </div>

          {/* Rain Sound Toggle */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CloudRain className={`w-4 h-4 ${isPlayingRain ? "text-[#4a7c82]" : "text-[#a89083]"}`} />
              <span className="text-xs font-medium">Suara Hujan & Petrichor</span>
            </div>
            <button
              onClick={toggleRain}
              className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${
                isPlayingRain
                  ? "bg-[#4a7c82] text-white shadow-sm"
                  : "bg-[#ebdacf] text-[#6b4c41] hover:bg-[#e2cdc0]"
              }`}
            >
              {isPlayingRain ? "Menyala" : "Nyalakan"}
            </button>
          </div>

          {/* Volume Slider */}
          <div className="space-y-1 pt-1 border-t border-[#ebd8cb]">
            <div className="flex justify-between text-[11px] text-[#856559]">
              <span>Volume</span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-[#ebdacf] rounded-lg appearance-none cursor-pointer accent-[#b94242]"
            />
          </div>

          <p className="text-[10px] text-[#a08074] italic text-center mt-3">
            "Dibuat agar membaca surat ini terasa semakin dekat di hati."
          </p>
        </div>
      )}

      {/* Main Floating Bubble */}
      <div className="flex items-center gap-2">
        {(isPlayingMusic || isPlayingRain) && (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2]/90 backdrop-blur border border-[#e5d0c2] text-xs text-[#6e4e43] shadow-sm">
            <span className="inline-flex gap-0.5 items-end h-3">
              <span className="w-1 bg-[#b94242] rounded-full animate-[bounce_1s_infinite_100ms] h-2"></span>
              <span className="w-1 bg-[#b94242] rounded-full animate-[bounce_1s_infinite_300ms] h-3"></span>
              <span className="w-1 bg-[#b94242] rounded-full animate-[bounce_1s_infinite_200ms] h-1.5"></span>
            </span>
            <span className="font-medium text-[11px]">Sedang Berputar</span>
          </div>
        )}

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-all duration-300 border-2 ${
            isPlayingMusic || isPlayingRain
              ? "bg-[#b94242] text-white border-[#f0c2c2] ring-4 ring-[#b94242]/20 scale-105"
              : "bg-[#f4ebe1] text-[#6b473c] border-[#dfcbbe] hover:bg-[#ebdacf]"
          }`}
          aria-label="Pengaturan Audio"
          title="Pengaturan Musik & Suara Hujan"
        >
          {isPlayingMusic || isPlayingRain ? (
            <Volume2 className="w-5 h-5 animate-pulse" />
          ) : (
            <Music className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
