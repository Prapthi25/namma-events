"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="services" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Services"
          subtitle="Every celebration, handled end to end — staged, decorated and coordinated by one experienced team."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-ink-border bg-ink-card transition-all duration-500 hover:border-gold/50 hover:shadow-gold"
              >
                <div className="relative h-48 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-ink-card/40 to-transparent" />
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ink/70 backdrop-blur-sm">
                    <Icon className="h-5 w-5 text-gold" />
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/60">
                    {service.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink-border bg-ink/50 px-3 py-1 text-xs text-cream/70"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button className="mt-5 flex items-center gap-2 text-sm font-medium text-gold transition-all group-hover:gap-3">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
