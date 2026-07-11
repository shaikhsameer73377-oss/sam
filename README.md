# ProofMindAI — Marketing Website

Public marketing site for **ProofMindAI**, "The All-in-One AI Content Verification Platform."
This repository contains the **frontend-only marketing site**. It does not include the SaaS
application, authentication, payments, or any real AI detection backend — see
[Current limitations](#current-limitations--placeholder-integrations) below.

## Technology stack

- **Next.js 16** (App Router, Turbopack, Node.js runtime)
- **React 19.2**
- **TypeScript** (strict mode)
- **Tailwind CSS 3**
- **Framer Motion** for animation
- **ESLint 9** (flat config, `eslint-config-next`)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Linting

```bash
npm run lint
```

## Production build

```bash
npm run build
npm run start
```

`npm run build` has been verified to complete with zero TypeScript errors, zero ESLint errors,
and all 14 routes prerendered as static content.

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. In Vercel, **Add New Project** → import the repository. Vercel auto-detects Next.js; no
   build configuration is required.
3. Deploy. Vercel will build with Turbopack and serve the site over its global CDN with
   automatic HTTPS.
4. **Connect the domain**: in the Vercel project → **Settings → Domains**, add
   `proofmindai.com` and `www.proofmindai.com`. Vercel will show the DNS records to add.
5. **In Hostinger's DNS zone for proofmindai.com**, add the records Vercel provides — typically:
   - An `A` record for the root domain pointing to Vercel's IP, **or**
   - A `CNAME` record for `www` pointing to `cname.vercel-dns.com`
6. Hostinger continues to manage DNS only; no hosting migration or Node setup is required on
   Hostinger's side for this site.

## Project structure

```
app/
  about/ api/ blog/ coming-soon/ contact/ cookies/ features/ pricing/ privacy/ terms/
  layout.tsx      Root layout: global chrome, JSON-LD, metadata defaults
  page.tsx         Homepage, assembles all homepage sections
  globals.css
  robots.ts        robots.txt generator
  sitemap.ts       sitemap.xml generator
  icon.png         Favicon

components/
  layout/          Navbar, Footer, AnnouncementBar, CookieBanner, StickyMobileCTA, ExitIntentPopup, Logo
  sections/        Hero, TrustStrip, FeatureGridSection, StatsSection, HowItWorks,
                    HumanStyleWriting, WhyChoose, UseCases, PricingSection,
                    RevenueCalculator, TestimonialsSection, PrivacySection, FaqSection,
                    FinalCta, DemosSection
  forms/           WaitlistForm, ContactForm
  demos/           TextDetectorDemo, ImageDetectorDemo (fully local, simulated results)
  ui/              Button, SectionHeading, FeatureCard, PricingCard, TrustBadge,
                    AnimatedCounter, Modal, FaqAccordion, BackToTop

lib/
  constants.ts     Nav links, pricing data, FAQ copy, feature copy, etc.
  metadata.ts       buildMetadata() helper for per-page SEO metadata
  utils.ts          cn(), countWords(), seededScore() (deterministic demo scoring)

public/
  images/og-default.png
  icons/logo.png
```

## Current limitations (frontend-only)

This is a **static marketing site**. The following are intentionally **not implemented**, per
scope:

- No authentication (no Clerk or equivalent)
- No payments (no Stripe, no real subscriptions)
- No database (no PostgreSQL/Prisma)
- No file storage (no AWS S3, no real file processing)
- No AI backend (no OpenAI/Anthropic API calls, no real detection or rewriting engine)
- No user or admin dashboard
- No browser extension
- No real user accounts

### Placeholder integrations in this repo

- **Text/Image detector demos** — run entirely client-side using a deterministic hash-based
  scoring function (`lib/utils.ts: seededScore`). No content is uploaded anywhere.
- **Waitlist form** — validates email and stores submissions in `localStorage` only. No email
  is sent.
- **Contact form** — validates fields and shows a success state. No message is actually sent.
- **PDF/DOCX upload buttons** — disabled, styled as "coming soon."
- **Pricing CTAs** — Free/Premium link to `/coming-soon`; Team links to `/contact`.
- **Statistics section** — explicitly labeled "Planned platform targets," not verified metrics.
- **Testimonials** — explicitly labeled "Sample testimonials for design preview."

## Future backend roadmap

1. Authentication (Clerk) + user accounts
2. Real AI text/image detection engine (model hosting or Anthropic/OpenAI API integration)
3. File upload + storage (S3) with automatic deletion policy
4. Stripe subscriptions matching the Free / Premium / Team tiers shown on `/pricing`
5. User dashboard (scan history, reports, team management)
6. Public API (endpoints previewed on `/api`)
7. Browser extension
8. Admin dashboard for team/enterprise accounts

## SEO implemented

- Per-page metadata via `lib/metadata.ts` (title, description, canonical, Open Graph, Twitter)
- `app/sitemap.ts` and `app/robots.ts`
- JSON-LD: `Organization`, `SoftwareApplication` (root layout), `FAQPage` (homepage)
- Semantic HTML and heading hierarchy throughout

## Accessibility implemented

- Visible focus rings (`.focus-ring` utility) on all interactive elements
- Keyboard-operable FAQ accordion and modals (Escape to close, focus moved to close button)
- `prefers-reduced-motion` respected globally
- Labelled form fields with `aria-invalid` / `aria-describedby` on error
- Skip-to-content link
- Alt text on the image-preview element in the image demo
