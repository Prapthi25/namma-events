"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Maximize2, X, ChevronRight, Play, Pause } from "lucide-react";
import { CONTACT, HERO_IMAGES } from "@/data/content";

const HERO_TITLES = [
  "Royal Mandap & Stage Decoration",
  "Luxury Ballroom Lighting & Decor",
  "Golden Traditional Stage Setup",
  "Grand Reception Celebration Hall",
  "Bespoke Floral Wedding Decor",
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-ink"
    >
      {/* Background — warm gold ballroom slideshow */}
      <div className="absolute inset-0 select-none">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGES[index]})` }}
          />
        </AnimatePresence>
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(212,175,55,0.18),transparent_60%)]" />
      </div>

      {/* Floating embers */}
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gold/70 pointer-events-none"
          style={{
            left: `${(i * 7.1 + 4) % 100}%`,
            top: `${(i * 11 + 15) % 85}%`,
          }}
          animate={{ y: [0, -35, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{
            duration: 4 + (i % 4),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ink/70 px-4 py-1.5 backdrop-blur-md mb-5"
          >
            <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              Premier Luxury Event Management
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.98] text-cream"
          >
            Namma <span className="shimmer-text">Events</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 flex flex-wrap items-center gap-3 text-base sm:text-xl font-light tracking-wide text-cream/90"
          >
            <span>We make</span>
            <span className="text-gold font-bold">•</span>
            <span>Your</span>
            <span className="text-gold font-bold">•</span>
            <span>  Memories book</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/80"
          >
            From grand weddings to intimate traditional rituals, we craft, decorate
            and coordinate every detail with flawless precision. Mysore &amp; Karnataka&apos;s most trusted celebration team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}
              className="flex items-center gap-2.5 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-ink shadow-gold-lg transition-transform hover:scale-105"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2.5 rounded-full border border-gold/60 bg-ink/50 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-gold transition-colors hover:bg-gold/10"
            >
              <MessageCircle className="h-4 w-4" /> Enquire Now
            </a>
            <button
              onClick={() => setLightbox(HERO_IMAGES[index])}
              className="flex items-center gap-2 rounded-full border border-cream/20 bg-ink/60 px-5 py-3.5 text-xs font-medium text-cream/80 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
            >
              <Maximize2 className="h-3.5 w-3.5 text-gold" /> View Background Photo
            </button>
          </motion.div>
        </div>
      </div>

      {/* Interactive Photo Thumbnail Strip (Bottom Right) */}
      <div className="absolute bottom-6 right-5 sm:right-8 z-20 flex flex-col items-end gap-3 max-w-sm sm:max-w-md">
        {/* Caption & Play/Pause controls */}
        <div className="flex items-center gap-3 rounded-full border border-gold/30 bg-ink/80 px-4 py-1.5 backdrop-blur-md text-xs">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            className="text-gold hover:text-cream transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <span className="text-cream/90 font-medium truncate max-w-[180px] sm:max-w-[220px]">
            {HERO_TITLES[index] || "Event Setup"}
          </span>
          <span className="text-gold font-bold">
            {index + 1}/{HERO_IMAGES.length}
          </span>
        </div>

        {/* Thumbnail Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto p-1.5 rounded-2xl border border-ink-border bg-ink/85 backdrop-blur-md">
          {HERO_IMAGES.map((imgUrl, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i);
                setIsPlaying(false);
              }}
              className={`relative h-14 w-20 sm:h-16 sm:w-24 shrink-0 overflow-hidden rounded-xl border transition-all ${
                i === index
                  ? "border-gold scale-105 shadow-gold ring-2 ring-gold/50"
                  : "border-ink-border opacity-60 hover:opacity-100 hover:border-gold/40"
              }`}
            >
              <img
                src={imgUrl}
                alt={`Hero thumbnail ${i + 1}`}
                className="h-full w-full object-cover"
              />
              {i === index && (
                <div className="absolute inset-0 bg-gold/10" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox for Hero Background Photo */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-6 backdrop-blur-md"
          >
            <button
              aria-label="Close preview"
              className="absolute right-6 top-6 text-cream hover:text-gold flex items-center gap-2 rounded-full border border-gold/30 bg-ink/80 px-4 py-2 text-xs font-semibold text-gold"
              onClick={() => setLightbox(null)}
            >
              <X className="h-5 w-5" /> Close Preview
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox}
              alt="Hero showcase preview"
              className="max-h-[85vh] max-w-full rounded-2xl border border-gold/40 object-contain shadow-gold-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
