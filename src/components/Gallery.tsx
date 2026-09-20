"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, LayoutGrid, Rows, Maximize2, MessageCircle } from "lucide-react";
import { GALLERY, CONTACT, type GalleryItem } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

const CATEGORIES = [
  "All",
  "Wedding",
  "Birthday",
  "Anniversary",
  "Baby Shower",
  "Naming Ceremony",
  "House Warming",
  "Corporate",
  "Decor",
] as const;

export function Gallery() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("masonry");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeTab === "All"
      ? GALLERY
      : GALLERY.filter((g) => g.category === activeTab);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1
    );
  }, [lightboxIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1
    );
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard controls for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") handleCloseLightbox();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative bg-ink py-24 sm:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Staged Portfolio"
          title="Celebration Gallery"
          subtitle="A complete showcase of weddings, birthdays, traditional rituals & bespoke decor crafted by Namma Events."
        />

        {/* Filters and View Switcher Header */}
        <div className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? GALLERY.length
                  : GALLERY.filter((g) => g.category === cat).length;

              if (count === 0 && cat !== "All") return null;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                    activeTab === cat
                      ? "bg-gold-gradient text-ink font-semibold shadow-gold scale-105"
                      : "border border-ink-border text-cream/70 hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      activeTab === cat
                        ? "bg-ink/20 text-ink"
                        : "bg-ink-border text-cream/60"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 rounded-full border border-ink-border bg-ink-card p-1">
            <button
              onClick={() => setViewMode("masonry")}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "masonry"
                  ? "bg-gold text-ink font-semibold"
                  : "text-cream/60 hover:text-cream"
              }`}
            >
              <Rows className="h-3.5 w-3.5" /> Masonry
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "grid"
                  ? "bg-gold text-ink font-semibold"
                  : "text-cream/60 hover:text-cream"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Uniform Grid
            </button>
          </div>
        </div>

        {/* Gallery Grid / Masonry Container */}
        <motion.div
          layout
          className={
            viewMode === "masonry"
              ? "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
          }
        >
          <AnimatePresence>
            {filteredItems.map((item, i) => (
              <motion.button
                key={`${item.src}-${i}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
                onClick={() => handleOpenLightbox(i)}
                className={`group relative block w-full overflow-hidden rounded-2xl border border-ink-border bg-ink-card text-left transition-all duration-500 hover:border-gold/60 hover:shadow-gold focus:outline-none ${
                  viewMode === "masonry" ? "break-inside-avoid" : "aspect-[4/3]"
                }`}
              >
                <div className="relative w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full transition-transform duration-700 group-hover:scale-105 ${
                      viewMode === "masonry" ? "h-auto object-cover" : "h-full w-full object-cover"
                    }`}
                  />
                  {/* Subtle Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                {/* Hover icon */}
                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/75 backdrop-blur-sm border border-gold/40 text-gold opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
                  <Maximize2 className="h-4 w-4" />
                </div>

                {/* Bottom Card Info */}
                <div className="absolute bottom-0 inset-x-0 p-4 transition-transform duration-300">
                  <span className="inline-block rounded-full bg-gold/20 border border-gold/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold mb-1 backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-medium text-cream line-clamp-2 group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Enhanced Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/95 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Top Bar: Counter & Close */}
            <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-8 sm:right-8 flex items-center justify-between z-20">
              <div className="flex items-center gap-3 rounded-full border border-gold/30 bg-ink/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-md">
                <span>{activeItem.category}</span>
                <span className="text-cream/40">•</span>
                <span>
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                aria-label="Close image preview"
                onClick={handleCloseLightbox}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-cream transition-colors hover:bg-gold hover:text-ink"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Left Nav Button */}
            <button
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 sm:left-6 top-1/2 z-20 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-gold transition-all hover:bg-gold hover:text-ink hover:scale-110"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Right Nav Button */}
            <button
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 sm:right-6 top-1/2 z-20 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-gold transition-all hover:bg-gold hover:text-ink hover:scale-110"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Main Lightbox Photo Frame */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[75vh] max-w-5xl overflow-hidden rounded-2xl border border-gold/30 bg-ink-card shadow-2xl flex items-center justify-center p-2"
            >
              <motion.img
                key={activeItem.src}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            {/* Modal Bottom Metadata & Contact Button */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-3xl rounded-2xl border border-ink-border bg-ink-card/90 p-4 px-6 backdrop-blur-md z-20"
            >
              <div>
                <h3 className="text-base font-semibold text-cream">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-cream/50 mt-0.5">
                  Namma Events Mysore • High Precision Decor &amp; Planning
                </p>
              </div>

              <a
                href={`https://wa.me/91${CONTACT.phones[0].replace(/\D/g, "")}?text=${encodeURIComponent(
                  `Hi Namma Events, I loved this setup in your gallery: "${activeItem.title}" (${activeItem.category}). Can you share details & pricing?`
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
