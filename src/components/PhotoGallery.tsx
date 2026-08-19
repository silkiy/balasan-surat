"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Images,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Eye,
  Play,
  Pause,
  LayoutGrid,
  Film,
} from "lucide-react";
import { ALL_GALLERY_PHOTOS, GalleryPhoto } from "@/lib/letter-data";
import { soundEngine } from "@/lib/ambient-sound";
import { triggerHeartConfetti } from "./LoveConfetti";
import { openWhatsAppChat } from "@/lib/whatsapp";

export function PhotoGallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "slideshow">("grid");
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState<boolean>(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [likes, setLikes] = useState<{ [key: number]: number }>({});

  const categories = [
    { id: "all", label: "Semua (20 Foto)", emoji: "✨" },
    { id: "senyum", label: "Senyum & Cantikmu", emoji: "🌸" },
    { id: "kebersamaan", label: "Momen Berdua", emoji: "📸" },
    { id: "awal", label: "Awal Cerita", emoji: "💌" },
    { id: "selamanya", label: "16 Jan & Selamanya", emoji: "🤍" },
  ];

  const filteredPhotos =
    activeCategory === "all"
      ? ALL_GALLERY_PHOTOS
      : ALL_GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  // Slideshow auto-advance timer
  useEffect(() => {
    let timer: any;
    if (viewMode === "slideshow" && isPlayingSlideshow) {
      timer = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % filteredPhotos.length);
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [viewMode, isPlayingSlideshow, filteredPhotos.length]);

  const handleOpenPhoto = (photoId: number) => {
    const idx = ALL_GALLERY_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setSelectedPhotoIndex(idx);
      if (soundEngine) soundEngine.playTone(520, 0.4, 0, "sine");
    }
  };

  const handleNextPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      const next = (selectedPhotoIndex + 1) % ALL_GALLERY_PHOTOS.length;
      setSelectedPhotoIndex(next);
      if (soundEngine) soundEngine.playTone(580, 0.35, 0, "sine");
    }
  };

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      const prev = (selectedPhotoIndex - 1 + ALL_GALLERY_PHOTOS.length) % ALL_GALLERY_PHOTOS.length;
      setSelectedPhotoIndex(prev);
      if (soundEngine) soundEngine.playTone(460, 0.35, 0, "sine");
    }
  };

  const handleLike = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
    if (soundEngine) soundEngine.playChime();
    triggerHeartConfetti();
  };

  const rotations = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2", "-rotate-1", "rotate-1"];

  return (
    <section id="galeri-foto" className="w-full max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fdeee9] text-[#914646] text-xs font-semibold uppercase tracking-wider mb-2">
          <Images className="w-3.5 h-3.5 text-[#b94242]" />
          <span>Galeri Foto Kita</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-4xl text-[#2f201b] font-bold">
          Koleksi Foto & Cerita Berdua
        </h3>
        <p className="text-xs sm:text-sm text-[#73584e] max-w-lg mx-auto mt-2">
          Kumpulan foto kita berdua sejak tanggal 16 Januari 2026 sampai sekarang. Setiap foto punya cerita manisnya sendiri.
        </p>
      </div>

      {/* Mode & Category Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#fffdfa] p-3 rounded-2xl border border-[#ebdacf] shadow-xs">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setCurrentSlideIndex(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? "bg-[#b94242] text-white shadow-xs"
                  : "bg-[#f7efe7] hover:bg-[#ebdacf] text-[#6b4c41]"
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 bg-[#f5ede5] p-1 rounded-xl shrink-0">
          <button
            onClick={() => {
              setViewMode("grid");
              setIsPlayingSlideshow(false);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === "grid" ? "bg-white text-[#8c3535] shadow-2xs font-semibold" : "text-[#7a5b51]"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid Polaroid</span>
          </button>

          <button
            onClick={() => {
              setViewMode("slideshow");
              setIsPlayingSlideshow(true);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === "slideshow" ? "bg-white text-[#8c3535] shadow-2xs font-semibold" : "text-[#7a5b51]"
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Slideshow</span>
          </button>
        </div>
      </div>

      {/* VIEW MODE 1: GRID POLAROID */}
      {viewMode === "grid" && (
        <motion.div
          key="grid-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {filteredPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 8) * 0.04 }}
              whileHover={{ scale: 1.04, rotate: 0, y: -4 }}
              onClick={() => handleOpenPhoto(photo.id)}
              className={`cursor-pointer group ${rotations[idx % rotations.length]} transition-all duration-300`}
            >
              {/* Polaroid Card */}
              <div className="bg-white p-3 pb-4 rounded-2xl shadow-sm hover:shadow-md border border-[#e4d2c2] flex flex-col items-center">
                {/* Washi Tape Accent */}
                <div className="w-14 h-4 bg-[#f8d7cc]/75 border-y border-[#e2b7a8]/50 shadow-2xs -rotate-2 mb-2 rounded-xs pointer-events-none" />

                {/* Image Frame with intelligent fit */}
                <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#f3eae1] relative border border-[#ebd8cb]">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-106"
                    loading="lazy"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#361e18]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2 rounded-full bg-white/95 text-[#b94242] shadow-sm">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Tag badge */}
                  <div className="absolute bottom-2 left-2">
                    <span className="text-[9px] font-semibold text-white bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-full">
                      {photo.tag}
                    </span>
                  </div>
                </div>

                {/* Caption & Like */}
                <div className="w-full mt-2.5 px-0.5 flex items-center justify-between gap-1">
                  <p className="font-hand text-base text-[#4a322b] line-clamp-1 flex-1 leading-tight">
                    {photo.caption}
                  </p>
                  <button
                    onClick={(e) => handleLike(e, photo.id)}
                    className="p-1 text-[#b94242] hover:scale-125 transition-transform"
                    title="Beri Love"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        likes[photo.id] ? "fill-[#b94242]" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* VIEW MODE 2: INTERACTIVE SLIDESHOW */}
      {viewMode === "slideshow" && (
        <motion.div
          key="slideshow-view"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative max-w-2xl mx-auto rounded-3xl bg-white p-5 sm:p-8 border border-[#e4d2c2] shadow-lg flex flex-col items-center"
        >
          {/* Main Slide Image Box */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-[#241b18] flex items-center justify-center shadow-inner">
            {/* Background Ambient Blur of the photo */}
            <div
              className="absolute inset-0 bg-cover bg-center blur-xl opacity-40 scale-110"
              style={{ backgroundImage: `url(${filteredPhotos[currentSlideIndex].src})` }}
            />

            {/* Main Crisp Image */}
            <img
              src={filteredPhotos[currentSlideIndex].src}
              alt={filteredPhotos[currentSlideIndex].caption}
              className="relative z-10 w-full h-full object-contain"
            />

            {/* Navigation Arrows */}
            <button
              onClick={() =>
                setCurrentSlideIndex(
                  (prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() =>
                setCurrentSlideIndex((prev) => (prev + 1) % filteredPhotos.length)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Slide Caption & Controls */}
          <div className="w-full mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9e4444] bg-[#f9e5dd] px-2.5 py-0.5 rounded-full">
                {filteredPhotos[currentSlideIndex].tag}
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#38231d] mt-1">
                "{filteredPhotos[currentSlideIndex].caption}"
              </h4>
              <span className="text-xs text-[#8c675a]">
                Foto {currentSlideIndex + 1} dari {filteredPhotos.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlayingSlideshow(!isPlayingSlideshow)}
                className="px-3.5 py-1.5 rounded-xl bg-[#f2e2d5] hover:bg-[#e8d2c2] text-[#6b473c] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {isPlayingSlideshow ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Jeda
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" /> Putar Otomatis
                  </>
                )}
              </button>

              <button
                onClick={(e) => handleLike(e, filteredPhotos[currentSlideIndex].id)}
                className="px-3.5 py-1.5 rounded-xl bg-[#b94242] hover:bg-[#a13333] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>{likes[filteredPhotos[currentSlideIndex].id] || 0}</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setSelectedPhotoIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#FAF7F2] rounded-3xl p-4 sm:p-6 border border-[#dfc9b8] shadow-2xl overflow-hidden flex flex-col items-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhotoIndex(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/85 hover:bg-white text-[#5c4036] transition-all cursor-pointer z-20 shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Photo Box with Blurred Ambient Backdrop */}
              <div className="relative w-full max-h-[68vh] aspect-[4/3] rounded-2xl overflow-hidden bg-[#1f1715] flex items-center justify-center border border-[#ebdacf]">
                {/* Background Ambient Blur */}
                <div
                  className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110"
                  style={{ backgroundImage: `url(${ALL_GALLERY_PHOTOS[selectedPhotoIndex].src})` }}
                />

                {/* 100% Uncropped Full High-Res Photo */}
                <img
                  src={ALL_GALLERY_PHOTOS[selectedPhotoIndex].src}
                  alt={ALL_GALLERY_PHOTOS[selectedPhotoIndex].caption}
                  className="relative z-10 w-full h-full object-contain"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={handlePrevPhoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/80 hover:bg-white text-[#4a322b] shadow-md transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextPhoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/80 hover:bg-white text-[#4a322b] shadow-md transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption & Controls */}
              <div className="w-full mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9e4444] bg-[#f9e5dd] px-2.5 py-0.5 rounded-full">
                    {ALL_GALLERY_PHOTOS[selectedPhotoIndex].tag}
                  </span>
                  <p className="font-serif text-lg sm:text-xl font-bold text-[#38231d] mt-1">
                    "{ALL_GALLERY_PHOTOS[selectedPhotoIndex].caption}"
                  </p>
                  <span className="text-xs text-[#8c675a]">
                    Foto {selectedPhotoIndex + 1} dari {ALL_GALLERY_PHOTOS.length}
                  </span>
                </div>

                <button
                  onClick={(e) => handleLike(e, ALL_GALLERY_PHOTOS[selectedPhotoIndex].id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#b94242] hover:bg-[#a13333] text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>
                    Love ({likes[ALL_GALLERY_PHOTOS[selectedPhotoIndex].id] || 0})
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
