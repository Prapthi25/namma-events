"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Target, Eye, Maximize2, X, Sparkles } from "lucide-react";
import { STATS } from "@/data/content";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="text-gold-gradient">
      {count}
      {suffix}
    </span>
  );
}

const ABOUT_COLLAGE = [
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/8_dczto7.jpg",
    title: "Grand Flower Mandap Decor",
    tag: "Weddings",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784903936/IMG-20260528-WA0036_iwfnah.jpg",
    title: "Theme Balloon & Stage Setup",
    tag: "Birthdays",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789831361/house_warming_dmk4vz.jpg",
    title: "Traditional Pooja Entrance",
    tag: "House Warming",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/10_xf1hvv.jpg",
    title: "Floral Cradle & Name Reveal",
    tag: "Naming Ceremony",
  },
];

export function About() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="about" className="relative bg-ink-soft py-24 sm:py-32 overflow-hidden">
      {/* Glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left Column — Text & Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              <Sparkles className="h-3.5 w-3.5" /> Who We Are
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
              Crafting Unforgettable Celebrations Across Karnataka
            </h2>
            <div className="gold-rule mt-5 h-px w-24" />

            <p className="mt-6 text-base leading-relaxed text-cream/80">
              Namma Events is a premier full-service event management &amp; decoration company based in
              Hunsur, Mysore, Karnataka. From the first conceptual design to final execution, our team plans, decorates, and coordinates every ritual so you can simply be present and celebrate.
            </p>
            <p className="mt-4 text-base leading-relaxed text-cream/70">
              Weddings, traditional functions, grand birthdays, baby showers, and corporate events — whatever the scale, we combine artisanal floral craft with seamless event management.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink-border bg-ink-card p-5 transition-colors hover:border-gold/40">
                <Target className="mb-3 h-6 w-6 text-gold" />
                <h3 className="font-display text-xl font-semibold text-cream">
                  Our Mission
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-cream/65">
                  To deliver stress-free, visually captivating events that turn cherished occasions into lifelong memories.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-border bg-ink-card p-5 transition-colors hover:border-gold/40">
                <Eye className="mb-3 h-6 w-6 text-gold" />
                <h3 className="font-display text-xl font-semibold text-cream">
                  Our Vision
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-cream/65">
                  To be Karnataka&apos;s most trusted name in luxury event management, stage design &amp; celebration craft.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Photo Showcase Collage */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 grid grid-cols-2 gap-4"
          >
            {ABOUT_COLLAGE.map((photo, i) => (
              <motion.button
                key={photo.title}
                whileHover={{ scale: 1.03 }}
                onClick={() => setLightbox(photo.src)}
                className={`group relative overflow-hidden rounded-2xl border border-ink-border bg-ink-card text-left transition-all duration-500 hover:border-gold/60 hover:shadow-gold focus:outline-none ${
                  i === 0 ? "h-64 sm:h-72" : i === 3 ? "h-64 sm:h-72" : "h-52 sm:h-60"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/75 border border-gold/40 text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block rounded-full bg-gold/20 border border-gold/40 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-gold mb-1 backdrop-blur-sm">
                    {photo.tag}
                  </span>
                  <h4 className="text-xs font-semibold text-cream group-hover:text-gold transition-colors line-clamp-1">
                    {photo.title}
                  </h4>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Stats Counter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card flex flex-col items-center justify-center rounded-2xl py-8 px-4 text-center transition-transform hover:-translate-y-1 hover:border-gold/50"
            >
              <div className="font-display text-4xl font-bold sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-xs uppercase tracking-wider text-cream/70 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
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
              alt="About showcase preview"
              className="max-h-[85vh] max-w-full rounded-2xl border border-gold/40 object-contain shadow-gold-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
