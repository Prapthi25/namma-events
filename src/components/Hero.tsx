"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { CONTACT, HERO_IMAGES } from "@/data/content";

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background — warm gold ballroom slideshow */}
      <div className="absolute inset-0 select-none pointer-events-none">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGES[index]})` }}
          />
        </AnimatePresence>
        {/* Warm gold + black overlay to match live site */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.22),transparent_60%)]" />
      </div>

      {/* Floating embers */}
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gold/70"
          style={{
            left: `${(i * 8.3 + 5) % 100}%`,
            top: `${(i * 13 + 20) % 80}%`,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{
            duration: 4 + (i % 4),
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 text-sm font-medium uppercase tracking-[0.45em] text-gold"
          >
            Premium Event Management
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[12vw] sm:text-7xl lg:text-8xl font-bold leading-[0.95] text-cream whitespace-nowrap"
          >
            Namma <span className="shimmer-text">Events</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 flex items-center gap-3 text-lg font-light tracking-wide text-cream/90 sm:text-xl"
          >
            <span>We Plan</span>
            <span className="text-gold">|</span>
            <span>We Manage</span>
            <span className="text-gold">|</span>
            <span>You Celebrate</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/70"
          >
            From intimate gatherings to grand celebrations, we make every moment
            memorable — with perfection and passion. Weddings, birthdays,
            corporate events, photography, decor &amp; more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}
              className="flex items-center gap-2.5 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-ink shadow-gold-lg transition-transform hover:scale-105"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2.5 rounded-full border border-gold/60 px-7 py-3.5 text-sm font-semibold text-gold transition-colors hover:bg-gold/10"
            >
              <MessageCircle className="h-4 w-4" /> Enquire Now
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-gold/50 p-1.5">
          <div className="h-2 w-1 rounded-full bg-gold" />
        </div>
      </motion.div>
    </section>
  );
}
