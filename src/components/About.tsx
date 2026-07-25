"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Eye } from "lucide-react";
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

export function About() {
  return (
    <section id="about" className="relative bg-ink-soft py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.4em] text-gold">
              Who We Are
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
              Crafting unforgettable celebrations
            </h2>
            <div className="gold-rule mt-5 h-px w-24" />
            <p className="mt-6 text-base leading-relaxed text-cream/70">
              Namma Events is a full-service event management company based in
              Hunsur, Mysore, Karnataka, dedicated to creating unforgettable
              celebrations. From the first idea to the final farewell, we plan,
              decorate and coordinate every detail so you can simply be present
              and enjoy the moment.
            </p>
            <p className="mt-4 text-base leading-relaxed text-cream/70">
              Weddings, traditional ceremonies, birthdays and corporate events —
              whatever the occasion, our experienced team brings perfection and
              passion to every gathering.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-ink-border bg-ink-card p-5">
                <Target className="mb-3 h-6 w-6 text-gold" />
                <h3 className="font-display text-xl font-semibold text-cream">
                  Our Mission
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/60">
                  To deliver flawless, stress-free events that turn every
                  occasion into a cherished memory.
                </p>
              </div>
              <div className="rounded-xl border border-ink-border bg-ink-card p-5">
                <Eye className="mb-3 h-6 w-6 text-gold" />
                <h3 className="font-display text-xl font-semibold text-cream">
                  Our Vision
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/60">
                  To be Karnataka&apos;s most trusted name in luxury event
                  management and celebration design.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-5"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-card flex flex-col items-center justify-center rounded-2xl py-10 text-center"
              >
                <div className="font-display text-5xl font-bold sm:text-6xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm uppercase tracking-wider text-cream/65">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
