# Bulvar Flowers

Production-ready, fully responsive landing page for a flower shop ("Цветочная
лавка у дома"), built from a design export with **Next.js (App Router,
TypeScript)** and **Tailwind CSS v4**.

## Stack

- Next.js 16 (App Router, statically generated)
- TypeScript
- Tailwind CSS v4 (theme tokens defined in `src/app/globals.css` via `@theme`)
- Fonts via `next/font/google` — Cormorant Garamond (headings) + Alegreya Sans
  (body), with Cyrillic subsets and no layout shift
- All images through `next/image` (lazy by default, `priority` on the hero)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static)
npm run start    # serve the production build
npm run lint
```

## Project structure

```
src/
  app/
    layout.tsx        # <html lang="ru">, fonts, Russian metadata
    page.tsx          # page composition
    globals.css       # Tailwind + design tokens (@theme)
  components/
    Header.tsx        # sticky header, accessible hamburger menu ("use client")
    Hero.tsx          # #top — headline + hero illustration
    ShopSection.tsx   # #shop — product grid
    ProductCard.tsx
    ServicesSection.tsx  # #services
    AboutSection.tsx     # #about — dark forest section
    VisitSection.tsx     # #visit — storefront + details
    Footer.tsx
    SectionDivider.tsx
    FlowerMark.tsx       # decorative SVG flower
    DecorativeMotif.tsx  # subtle folk-floral corner motif (desktop only)
  data/
    products.ts       # typed product & service arrays (swap for API later)
public/
  images/             # logo, hero, bouquet-1..4, storefront, motifs, etc.
```

## Design tokens

Defined once in `src/app/globals.css` and exposed as Tailwind utilities
(`bg-cream`, `text-forest`, `font-heading`, `text-hero`, …):

| Token      | Value     |
| ---------- | --------- |
| cream      | `#FBF8EB` |
| cream-dark | `#F5F1DF` |
| forest     | `#47613F` |
| sage-soft  | `#6B7C60` |
| sage       | `#6FA36A` |
| sand       | `#DFD8BE` |
| ivory      | `#F0EEDC` |

## Responsiveness

Mobile-first. Verified with no horizontal overflow at 320 / 375 / 768 / 1024 /
1440 px. Nav collapses to an accessible hamburger on mobile (`aria-expanded`,
closes on link click and `Escape`); grids collapse 4→2→1; fluid headline via
`clamp()`; sticky header with `scroll-mt` offsets on every section.

## Extending with a backend

`src/data/products.ts` holds the catalogue as plain typed arrays. To move to a
real backend, replace those with data fetched in a Server Component (or an API
route) — `ProductCard` / `ShopSection` need no changes. The cart pill is wired
as a link and ready to become stateful.

---

The original design export is kept under `Flower store website design/` for
reference only; it is excluded from lint and the build.
