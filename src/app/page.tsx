"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LetterHero } from "@/components/LetterHero";
import { TimeCounter } from "@/components/TimeCounter";
import { LetterContent } from "@/components/LetterContent";
import { LetterDialog } from "@/components/LetterDialog";
import { PolaroidKeepsakes } from "@/components/PolaroidKeepsakes";
import { PhotoGallery } from "@/components/PhotoGallery";
import { PromiseCards } from "@/components/PromiseCards";
import { EmergencyCapsules } from "@/components/EmergencyCapsules";
import { WhatsAppReplyForm } from "@/components/WhatsAppReplyForm";
import { FooterSign } from "@/components/FooterSign";
import { AudioPlayer } from "@/components/AudioPlayer";

export default function Home() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#FAF7F2] text-[#2D2422] flex flex-col items-center selection:bg-[#f2d4ce] selection:text-[#802a2a]">
      {/* Floating Audio Controller */}
      <AudioPlayer />

      {/* Hero: Envelope & Wax Seal */}
      <LetterHero
        isOpen={isLetterOpen}
        onOpen={() => setIsLetterOpen(true)}
      />

      {/* Main Content Revealed When Opened (or scrolled down) */}
      <AnimatePresence>
        {isLetterOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full flex flex-col items-center space-y-12 sm:space-y-16"
          >
            {/* 1. Live Journey & Time Counter */}
            <TimeCounter />

            {/* 2. Main Response Letter on Tactile Parchment */}
            <LetterContent />

            {/* 3. Parallel Dialogue: How Every Word from Her Letter is Heard */}
            <LetterDialog />

            {/* 4. Little Things & Polaroid Keepsakes */}
            <PolaroidKeepsakes />

            {/* 5. Complete Photo Gallery Album (All 20 Photos) */}
            <PhotoGallery />

            {/* 6. 4 Sacred Commitments & Promises */}
            <PromiseCards />

            {/* 7. Emergency Love Capsules */}
            <EmergencyCapsules />

            {/* 8. Send Reply to WhatsApp (+62 812-3252-2276) */}
            <WhatsAppReplyForm />

            {/* 9. Romantic Footer */}
            <FooterSign />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
