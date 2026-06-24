# ZediaX

Premium product-style website for **ZediaX** — a full-service **digital marketing & growth agency**. Built to feel like Stripe / Linear / Vercel: it sells digitalization and measurable growth (SEO, paid ads, social, content, CRO) rather than looking like a traditional agency site.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** (custom design tokens)
- **Framer Motion** (scroll reveals, counters, carousel, micro-interactions)
- **next-themes** (dark / light mode, defaults to dark)
- **lucide-react** (icons)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's included (homepage)

- Sticky glassmorphic navbar with mega menu + mobile drawer
- Scroll progress bar
- Hero with gradient mesh, animated code mockup, floating cards
- Trusted-by marquee
- Services grid (9 services) with hover effects
- "Why ZediaX" with animated count-up stats
- Featured products — horizontal scroll case-study cards
- 7-step development process timeline
- Industries interactive grid
- Auto-rotating testimonials carousel
- Technologies logo groups
- Final CTA + rich footer with newsletter, social, back-to-top

## Design tokens

| Token            | Value     |
| ---------------- | --------- |
| Primary (blue)   | `#2563EB` |
| Secondary (purple) | `#7C3AED` |
| Accent (cyan)    | `#06B6D4` |
| Background (dark) | `#0B1120` |
| Surface (dark)   | `#111827` |

Brand gradient: **blue → purple → cyan**.

## Next steps

The homepage is complete. Sub-pages from the brief (About, Services detail, Portfolio,
Case Studies, Pricing, Blog, Careers, Contact) can be added as routes under `app/`,
reusing the shared `components/ui` primitives.
