# Namma Events

Premium luxury event management website. **We Plan · We Manage · You Celebrate.**

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Deploy

This project is ready for [Vercel](https://vercel.com). Push to GitHub and import the repo — no extra config needed.

## Project structure

```
namma-events/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout, fonts, SEO metadata
│   │   ├── page.tsx          # Assembles all sections
│   │   └── globals.css       # Brand styles, scrollbar, reduced-motion
│   ├── components/
│   │   ├── Navbar.tsx        # Sticky nav + mobile hamburger
│   │   ├── Hero.tsx          # Gold ballroom hero
│   │   ├── Services.tsx      # 13 service cards
│   │   ├── About.tsx         # Story + animated stats + mission/vision
│   │   ├── Gallery.tsx       # Filterable gallery + lightbox
│   │   ├── WhyChooseUs.tsx   # Why-us cards + packages
│   │   ├── Testimonials.tsx  # Auto-sliding carousel
│   │   ├── Contact.tsx       # Full form → WhatsApp
│   │   ├── Footer.tsx        # Links + contact + social
│   │   ├── FloatingActions.tsx # WhatsApp/Call/Top buttons
│   │   └── SectionHeading.tsx  # Shared heading
│   └── data/
│       └── content.ts        # All services, stats, testimonials, contact
├── tailwind.config.ts        # Brand tokens (gold/ink palette)
└── package.json
```

## Customising

- **Content** — edit `src/data/content.ts` (services, packages, testimonials, contact details).
- **Colors** — edit the `gold` / `ink` tokens in `tailwind.config.ts`.
- **Images** — replace the Unsplash placeholder URLs with your own event photos. For best results, host them in `public/` and reference `/your-image.jpg`.
- **Contact form** — submissions open WhatsApp pre-filled to the first number in `content.ts`. Swap for an email/API handler in `Contact.tsx` if preferred.

## Brand

| Token | Value |
|-------|-------|
| Gold | `#D4AF37` |
| Black | `#0A0A0A` |
| Cream | `#FBF8F2` |
| Display font | Cormorant Garamond |
| Body font | Jost |
