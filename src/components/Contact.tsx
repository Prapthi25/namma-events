"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import { CONTACT, EVENT_TYPES, BUDGET_RANGES } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

type FormState = {
  name: string;
  phone: string;
  eventType: string;
  date: string;
  location: string;
  budget: string;
  message: string;
};

const EMPTY: FormState = {
  name: "",
  phone: "",
  eventType: "",
  date: "",
  location: "",
  budget: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const update = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.eventType) {
      setError("Please add your name, phone number and event type.");
      return;
    }
    setError("");

    const text = [
      `New enquiry from ${form.name}`,
      `Phone: ${form.phone}`,
      `Event: ${form.eventType}`,
      form.date && `Date: ${form.date}`,
      form.location && `Location: ${form.location}`,
      form.budget && `Budget: ${form.budget}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const wa = CONTACT.phones[0].replace(/\D/g, "");
    window.open(
      `https://wa.me/91${wa}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
    setSent(true);
    setForm(EMPTY);
    setTimeout(() => setSent(false), 5000);
  };

  const field =
    "w-full rounded-xl border border-ink-border bg-ink/60 px-4 py-3 text-sm text-cream placeholder-cream/40 transition-colors focus:border-gold focus:outline-none";

  return (
    <section id="contact" className="relative bg-ink-soft py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Create Something Beautiful"
          subtitle="Share your requirements and we'll plan your perfect event."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                className={field}
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
              <input
                className={field}
                placeholder="Mobile Number *"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
              <select
                className={`${field} ${form.eventType ? "" : "text-cream/40"}`}
                value={form.eventType}
                onChange={(e) => update("eventType", e.target.value)}
              >
                <option value="">Event Type *</option>
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t} className="text-ink">
                    {t}
                  </option>
                ))}
              </select>
              <input
                type="date"
                className={`${field} text-cream/70`}
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
              />
              <input
                className={field}
                placeholder="Location"
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
              />
              <select
                className={`${field} ${form.budget ? "" : "text-cream/40"}`}
                value={form.budget}
                onChange={(e) => update("budget", e.target.value)}
              >
                <option value="">Budget Range</option>
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b} className="text-ink">
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={4}
              className={`${field} mt-4 resize-none`}
              placeholder="Tell us about your event"
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
            />

            {error && (
              <p className="mt-3 text-sm text-red-400">{error}</p>
            )}

            <button
              onClick={handleSubmit}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-sm font-semibold text-ink shadow-gold transition-transform hover:scale-[1.02]"
            >
              {sent ? (
                <>
                  <Check className="h-4 w-4" /> Sent — we&apos;ll be in touch!
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Book Free Consultation
                </>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-cream/45">
              Submitting opens WhatsApp with your details ready to send.
            </p>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="space-y-4">
              <a
                href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}
                className="block rounded-2xl border border-ink-border bg-ink-card p-5 transition-colors hover:border-gold/50"
              >
                <p className="text-xs uppercase tracking-wider text-gold">
                  Call / WhatsApp
                </p>
                <p className="mt-1 text-cream">{CONTACT.phones[0]}</p>
                <p className="text-cream/70">{CONTACT.phones[1]}</p>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="block rounded-2xl border border-ink-border bg-ink-card p-5 transition-colors hover:border-gold/50"
              >
                <p className="text-xs uppercase tracking-wider text-gold">
                  Email
                </p>
                <p className="mt-1 break-all text-cream">{CONTACT.email}</p>
              </a>
              <div className="rounded-2xl border border-ink-border bg-ink-card p-5">
                <p className="text-xs uppercase tracking-wider text-gold">
                  Office
                </p>
                <p className="mt-1 text-cream/85">{CONTACT.address}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
