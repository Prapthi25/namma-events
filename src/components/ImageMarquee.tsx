"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY, CONTACT, type GalleryItem } from "@/data/content";
import { Maximize2, X, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";

export function ImageMarquee() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Duplicate list to create a seamless infinite loop
  const marqueePhotos = [...GALLERY, ...GALLERY];

  const handlePhotoClick = (item: GalleryItem, index: number) => {
    setSelectedPhoto(item);
    setSelectedIndex(index % GALLERY.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIdx = (selectedIndex - 1 + GALLERY.length) % GALLERY.length;
    setSelectedIndex(newIdx);
    setSelectedPhoto(GALLERY[newIdx]);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIdx = (selectedIndex + 1) % GALLERY.length;
    setSelectedIndex(newIdx);
    setSelectedPhoto(GALLERY[newIdx]);
  };

  return (
    <section className="relative overflow-hidden bg-ink py-16 sm:py-24 border-y border-ink-border">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.08),transparent_70%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-gold">
            Visual Portfolio Showcase
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-cream sm:text-4xl">
            Captured Moments &amp; Staged Perfection
          </h2>
        </div>
        <p className="text-xs text-cream/50 max-w-xs">
          Hover to pause · Click any photograph to view high resolution preview &amp; details.
        </p>
      </div>

      {/* Infinite scrolling Marquee track */}
      <div className="group relative flex overflow-hidden select-none">
        <div className="flex shrink-0 animate-[marquee_45s_linear_infinite] group-hover:[animation-play-state:paused] gap-4 sm:gap-6 pr-4 sm:pr-6">
          {marqueePhotos.map((item, i) => (
            <button
              key={`marquee-1-${i}`}
              onClick={() => handlePhotoClick(item, i)}
              className="relative h-64 sm:h-72 w-80 sm:w-96 shrink-0 overflow-hidden rounded-2xl border border-ink-border bg-ink-card text-left transition-all duration-500 hover:scale-[1.03] hover:border-gold/60 hover:shadow-gold focus:outline-none"
            >
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-80 transition-opacity hover:opacity-100" />
              
              <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 backdrop-blur-sm border border-gold/40 text-gold shadow-lg opacity-0 transition-opacity hover:scale-110 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block rounded-full bg-gold/20 border border-gold/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold mb-1.5 backdrop-blur-sm">
                  {item.category}
                </span>
                <h3 className="text-sm font-semibold text-cream line-clamp-1 group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Marquee */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/95 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              aria-label="Close modal"
              onClick={() => setSelectedPhoto(null)}
              className="absolute right-4 top-4 sm:right-8 sm:top-8 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-cream transition-colors hover:bg-gold hover:text-ink"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left / Right Nav Arrows */}
            <button
              aria-label="Previous image"
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 top-1/2 z-10 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-gold transition-all hover:bg-gold hover:text-ink hover:scale-110"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              aria-label="Next image"
              onClick={handleNext}
              className="absolute right-3 sm:right-6 top-1/2 z-10 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-gold transition-all hover:bg-gold hover:text-ink hover:scale-110"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Main Image Container preserving natural aspect ratio */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[75vh] max-w-5xl overflow-hidden rounded-2xl border border-gold/30 bg-ink-card shadow-2xl flex items-center justify-center p-2"
            >
              <motion.img
                key={selectedPhoto.src}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            {/* Info Footer */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-3xl rounded-2xl border border-ink-border bg-ink-card/90 p-4 px-6 backdrop-blur-md"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {selectedPhoto.category} • {selectedIndex + 1} of {GALLERY.length}
                </span>
                <h3 className="text-base font-semibold text-cream">
                  {selectedPhoto.title}
                </h3>
              </div>

              <a
                href={`https://wa.me/91${CONTACT.phones[0].replace(/\D/g, "")}?text=${encodeURIComponent(
                  `Hi Namma Events, I am interested in the design setup: "${selectedPhoto.title}" (${selectedPhoto.category})`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-semibold text-ink shadow-gold transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" /> Enquire About This Setup
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
