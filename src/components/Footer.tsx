"use client";

import { Instagram, Youtube, Phone, Mail, MapPin, CalendarHeart } from "lucide-react";
import { CONTACT } from "@/data/content";
import Link from "next/link";
import Image from "next/image";

const QUICK = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const OUR_SERVICES = [
  "Wedding Events",
  "Birthday Events",
  "Corporate Events",
  "Photography & Videography",
  "Decoration Services",
];

export function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Image 
                src="https://res.cloudinary.com/dk05wqwo1/image/upload/v1784947368/WhatsApp_Image_2026-07-25_at_8.05.43_AM_pwf34q.jpg" 
                alt="Namma Events Logo" 
                width={150} 
                height={50} 
                className="h-12 w-auto rounded object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/55">
              A full-service event management company dedicated to creating
              unforgettable celebrations.
            </p>
            <p className="mt-4 text-sm italic text-gold/80">
              We Make Your Memories Book
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={CONTACT.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {QUICK.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-gold">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {OUR_SERVICES.map((s) => (
                <li key={s} className="text-sm text-cream/60">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-gold">
              Contact
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm text-cream/60">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {CONTACT.phones[0]}
                  {CONTACT.phones[1] && (
                    <>
                      <br />
                      {CONTACT.phones[1]}
                    </>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="break-all">{CONTACT.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ink-border py-6 text-center">
          <p className="text-sm text-cream/45">
            © {new Date().getFullYear()} Namma Events. All Rights Reserved.
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-gold/60">
            We Plan · We Manage · You Celebrate
          </p>
        </div>
      </div>
    </footer>
  );
}
