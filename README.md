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

## Pages

| Route            | Description                                                            |
| ---------------- | --------------------------------------------------------------------- |
| `/`              | Homepage — hero, services, results, process, testimonials, CTA        |
| `/about`         | Mission, vision, values, journey timeline, leadership, stats          |
| `/services`      | All 9 services with feature lists + engagement process                |
| `/pricing`       | 3 plans (Starter / Growth / Enterprise), billing toggle, custom quote, FAQ |
| `/blog`          | Magazine layout with live category filtering                          |
| `/blog/[slug]`   | Full article pages (statically generated) with related posts          |
| `/contact`       | Lead/audit form with success state, contact info, map, FAQ            |

All pages share `PageHero`, `CtaBand`, `SectionHeading`, `Reveal`, `CountUp`, and `Faq`
primitives in `components/ui`. Blog content lives in `lib/blog.ts`.

> The contact form is front-end only — wire it to your CRM/email API
> (e.g. a Next.js route handler) when ready. Look for the note in
> `components/contact-form.tsx`.

## Next steps

Optional additions from the original brief: Case Studies, Careers, and per-service
detail pages — all can reuse the existing primitives.
