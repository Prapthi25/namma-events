"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Maximize2, X, MessageCircle } from "lucide-react";
import { SERVICES, CONTACT, type Service } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="relative bg-ink py-24 sm:py-32 overflow-hidden">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Premium Services"
          subtitle="Every celebration staged, decorated and coordinated by one dedicated team with master craftsmanship."
        />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-border bg-ink-card transition-all duration-500 hover:border-gold/60 hover:shadow-gold"
              >
                {/* Image Header with Zoom Lens & Lightbox Trigger */}
                <div
                  onClick={() => setSelectedService(service)}
                  className="relative h-60 sm:h-64 w-full cursor-pointer overflow-hidden"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-ink-card/40 to-transparent" />

                  {/* Icon Badge */}
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-gold shadow-lg backdrop-blur-md">
                    <Icon className="h-5 w-5" />
                  </span>

                  {/* Hover Lightbox Icon */}
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-gold opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110 shadow-lg backdrop-blur-md">
                    <Maximize2 className="h-4 w-4" />
                  </div>

                  {/* Category Pill on Image */}
                  <span className="absolute bottom-3 left-4 rounded-full bg-gold/20 border border-gold/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold backdrop-blur-md">
                    {service.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold text-cream group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-cream/70">
                    {service.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink-border bg-ink/60 px-3 py-1 text-xs text-cream/75"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6 flex items-center justify-between">
                    <a
                      href={`https://wa.me/91${CONTACT.phones[0].replace(/\D/g, "")}?text=${encodeURIComponent(
                        `Hi Namma Events, I am interested in your service: ${service.title}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold hover:text-cream transition-colors"
                    >
                      Enquire Service <ArrowRight className="h-4 w-4" />
                    </a>

                    <button
                      onClick={() => setSelectedService(service)}
                      className="text-xs text-cream/50 hover:text-gold transition-colors underline underline-offset-4"
                    >
                      View Photo
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Service Photos */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/95 p-4 sm:p-8 backdrop-blur-md"
          >
            <button
              aria-label="Close preview"
              onClick={() => setSelectedService(null)}
              className="absolute right-4 top-4 sm:right-8 sm:top-8 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-cream transition-colors hover:bg-gold hover:text-ink"
            >
              <X className="h-6 w-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[75vh] max-w-4xl overflow-hidden rounded-2xl border border-gold/40 bg-ink-card shadow-2xl flex items-center justify-center p-2"
            >
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-2xl rounded-2xl border border-ink-border bg-ink-card/90 p-4 px-6 backdrop-blur-md"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {selectedService.category} Service
                </span>
                <h3 className="text-base font-semibold text-cream">
                  {selectedService.title}
                </h3>
              </div>

              <a
                href={`https://wa.me/91${CONTACT.phones[0].replace(/\D/g, "")}?text=${encodeURIComponent(
                  `Hi Namma Events, I saw your ${selectedService.title} service photograph and would like more information.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-semibold text-ink shadow-gold transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" /> Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
