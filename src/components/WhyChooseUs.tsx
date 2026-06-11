"use client";

import { motion } from "framer-motion";
import { Award, Workflow, UserCheck, Wallet, Check } from "lucide-react";
import { WHY_US, PACKAGES } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

const ICONS = [Award, Workflow, UserCheck, Wallet];

export function WhyChooseUs() {
  return (
    <section className="relative bg-ink-soft py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Difference"
          title="Why Namma Events"
          subtitle="Experience, reliability and a genuine love for celebration."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl border border-ink-border bg-ink-card p-7 transition-all hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-gold"
              >
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gold-gradient">
                  <Icon className="h-7 w-7 text-ink" />
                </span>
                <h3 className="font-display text-xl font-semibold text-cream">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/60">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Packages */}
        <div className="mt-24">
          <SectionHeading eyebrow="Pricing" title="Custom Packages" />
          <div className="grid gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg, i) => {
              const featured = pkg.tier === "gold";
              return (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative rounded-2xl border p-8 ${
                    featured
                      ? "border-gold bg-gradient-to-b from-ink-card to-ink shadow-gold-lg lg:-translate-y-3"
                      : "border-ink-border bg-ink-card"
                  }`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient px-4 py-1 text-xs font-semibold uppercase tracking-wider text-ink">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-semibold text-gold-gradient">
                    {pkg.name} Package
                  </h3>
                  <p className="mt-4 text-xs uppercase tracking-wider text-cream/50">
                    Starting from
                  </p>
                  <p className="font-display text-4xl font-bold text-cream">
                    {pkg.price}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm text-cream/75"
                      >
                        <Check className="h-4 w-4 shrink-0 text-gold" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-transform hover:scale-[1.03] ${
                      featured
                        ? "bg-gold-gradient text-ink"
                        : "border border-gold/50 text-gold hover:bg-gold/10"
                    }`}
                  >
                    Get Quote
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
