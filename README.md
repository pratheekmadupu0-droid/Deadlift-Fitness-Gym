# Deadlift Fitness Studio — Website Proposal

A production-ready static editorial website concept created for **Deadlift Fitness Studio** (Safilguda, Malkajgiri, Hyderabad, Telangana).

> **Important Notice:** This build runs in **Demo Test Mode** (`VITE_DEMO_MODE=true`) and displays an unofficial concept proposal with `noindex, nofollow` enabled (`public/robots.txt` blocks crawlers). No pricing, timings, trainer names, or testimonials are fabricated; unverified sections remain hidden or clearly marked pending owner verification.

---

## Tech Stack

- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4**
- **Motion (`motion/react`)** with automatic `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">`)
- **Lucide Icons (`lucide-react`)**
- **Config-driven architecture** (`src/config/studioConfig.ts`)

---

## Visual System

- **Palette:** `#080808` (Primary Black), `#101010` (Secondary Surface), `#181818` (Elevated Card), `#D4FF00` (Electric Lime), `#F5F5F0` (Warm Off-White), `#A3A3A3` (Muted Gray), `#272727` (Hairline Borders)
- **Typography:** `Anton` (oversized display headings), `Barlow Condensed` (subheadings & technical labels), `Manrope` (body & form typography)
- **Imagery:** Local optimized `.jpg` photography inside `public/images/` (`loading="lazy"` below the fold, `fetchPriority="high"` on the hero background)

---

## Local Installation & Commands

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a local environment file from `.env.example` (optional; defaults to Demo Mode):
   ```bash
   cp .env.example .env.local
   ```

3. Start the local dev server:
   ```bash
   npm run dev
   ```

4. Run TypeScript checks, linting, and production build:
   ```bash
   npx tsc -b
   npm run lint
   npm run build
   ```

5. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

---

## Customizing for Client Approval & Launch

All business text, contacts, images, visibility flags, and SEO fields are centralized in `src/config/studioConfig.ts`:

1. **Confirm Business Details:** Update `contact.phoneDisplay`, `contact.whatsappRaw`, `contact.fullAddress`, `contact.operatingHoursNote`, and set `operatingHoursVerified: true` once verified.
2. **Replace Concept Photos:** Replace licensed demonstration images in `public/images/*.jpg` with actual studio photography and update `gallery.conceptNotice` / `alt` descriptions.
3. **Add Confirmed Pricing / Trainers / Testimonials:**
   - Update `membership.plans[i].priceDisplay`
   - Populate `trainers.items` and set `trainers.isVerified = true`
   - Populate `testimonials.items` and set `testimonials.isVerified = true`
4. **Go Live (Exit Demo Mode & Enable Indexing):**
   - Set `VITE_DEMO_MODE=false`
   - Set `VITE_ALLOW_INDEXING=true` and update `public/robots.txt` + `public/sitemap.xml` with your production domain (`VITE_SITE_URL`).

---

## Deployment

Build static assets with `npm run build` and deploy the `dist/` directory to Vercel, Netlify, Cloudflare Pages, or any static host over HTTPS. Keep `.env.local` out of version control.

---

## Unverified Information Requiring Client Confirmation

- Exact studio operating hours (`Monday – Sunday`)
- Verified monthly, quarterly, and annual fee structure
- Official WhatsApp business desk number & dedicated call line confirmation
- Verified coach profiles, certifications, and portraits
- Studio-owned interior photography replacing licensed concept media
- Official Instagram / YouTube handles & verified member reviews
- Exact Google Maps business pin URL
