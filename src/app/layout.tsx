import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Namma Events | We Plan · We Manage · You Celebrate",
  description:
    "Namma Events is a premium luxury event management company in Mysore, Karnataka. Weddings, birthdays, corporate events, photography, decor and complete event coordination.",
  keywords: [
    "event management Mysore",
    "wedding planner Karnataka",
    "Namma Events",
    "corporate events Mysore",
    "birthday decoration",
    "wedding decoration Karnataka",
  ],
  openGraph: {
    title: "Namma Events | We Plan · We Manage · You Celebrate",
    description:
      "Premium luxury event management — weddings, celebrations and corporate events across Karnataka.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784947368/WhatsApp_Image_2026-07-25_at_8.05.43_AM_pwf34q.jpg",
    apple: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784947368/WhatsApp_Image_2026-07-25_at_8.05.43_AM_pwf34q.jpg",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`} data-scroll-behavior="smooth">
      <body className="font-body bg-ink text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
