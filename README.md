# NewWorld Business Solutions (NBS) — Corporate Website

Official corporate website for **NewWorld Business Solutions (NBS)**, an AI-led business solutions company.

**Tagline:** _Intelligence, Engineered for Growth._

**Motto:** _Your Growth. Our Business._

The site is a static, content-driven brochure and enquiry platform built with Astro. It presents NBS's four divisions, its method, the role of AI, the industries it serves, illustrative engagement scenarios, its learning offer and editorial insights. It does not claim clients, results, staff, history or certifications that have not been supplied.

---

## Project status

The build is delivered in stages. **Stages 1–4 are complete**; Stage 5 is not yet implemented.

| Stage | Scope | Status |
| --- | --- | --- |
| 1 | Astro foundation, design system, official logo, header/nav/footer, homepage sections 1–12, supporting Insights infrastructure (index + article template + 3 authored articles), SEO/OG/sitemap/robots, honest `noindex` placeholders for Stage 2–4 routes | **Implemented and verified** |
| 2 | Full Solutions overview and four division pages (`/solutions`, `/solutions/business-advisory`, `/solutions/sales-growth`, `/solutions/ai-digital`, `/solutions/learning`) | **Implemented and verified** |
| 3 | Full About, Approach and Industries pages; expanded Insights index and article experience; structured Privacy draft (`noindex`, pending legal details) | **Implemented and verified** |
| 4 | Contact page, enquiry form, WhatsApp/email handoff, copy-message fallback, demo-mode safeguards | **Implemented and verified** (real contact channels configured) |
| 5 | Full accessibility/responsive/Lighthouse QA, documentation, final review | Not yet implemented |

> **Do not launch publicly while placeholders remain.** `/privacy` is a structured `noindex` draft with `[to be confirmed]` legal fields and is excluded from the sitemap by `astro.config.mjs`. Remove it from `placeholderPaths` only when real, verified legal details replace the draft. `/contact` is live and included in the sitemap because real contact channels are configured.

---

## Stack and dependencies

- **Astro 7** (static output, TypeScript checking via `astro check`)
- **TypeScript** for configuration and data
- **Plain CSS** with custom properties — no Tailwind, Bootstrap, React or CSS-in-JS
- **Self-hosted fonts** via Fontsource: Manrope (headings) and Inter (body)
- **`@astrojs/sitemap`** for the generated sitemap
- **Minimal JavaScript**: header interactions, mobile `<dialog>` menu and an IntersectionObserver reveal effect. Everything else is HTML and CSS.

No backend, database, analytics, paid APIs or third-party embeds are used.

### Known audits

`npm audit` reports **5 advisories (3 moderate, 2 high)** in transitive build-time dependencies of `astro` (`svgo` → `css-select` → `css-what` and `domutils`). None of these packages ship to the browser; they are used during the build. The only offered fix downgrades Astro to `5.15.9` (a breaking change) and was **not** applied. Re-check after a compatible Astro update. See the audit output for the specific advisories.

---

## Getting started

Requires Node.js 20+ (developed on Node 26).

```bash
npm install
npm run dev        # local dev server
npm run check      # astro check (types, content, templates)
npm run build      # astro check && astro build → dist/
npm run preview    # preview the production build
```

> Astro 7's dev/preview commands run as a background service in this environment and print the active URL (for example `http://127.0.0.1:4321`). Stop with `npx astro dev stop` / `npx astro preview stop` if needed.

### Production build

The output is fully static in `dist/` and can be deployed to any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages, S3, etc.). No adapter is required.

Set the live domain before building:

```bash
SITE_URL="https://your-live-domain.com" npm run build
```

`SITE_URL` drives canonical URLs, Open Graph URLs, the sitemap, `robots.txt`'s sitemap reference and JSON-LD. If unset, the placeholder `https://newworldbusinesssolutions.com` is used. Replace the placeholder domain in `astro.config.mjs` / hosting environment before launch.

---

## Site structure

```
nbs-website/
├─ public/
│  ├─ favicon.png            official symbol crop (180×180)
│  ├─ apple-touch-icon.png   same crop for iOS
│  ├─ og-default.png         generated 1200×630 social preview
│  └─ nbs-logo.png           official horizontal logo on white
├─ src/
│  ├─ assets/nbs-logo.png    original supplied logo (opaque white background)
│  ├─ config/site.ts         central identity, contacts, nav, footer, SEO, demo mode
│  ├─ data/
│  │  ├─ services.ts         master service list (source of truth)
│  │  ├─ divisions.ts        four divisions, built from services
│  │  ├─ solutions.ts        division-specific editorial detail, engagement phases, starting points
│  │  ├─ method.ts           four-step method, engagement shapes, working boundaries
│  │  ├─ about.ts            operating principles and verifiable at-a-glance facts
│  │  ├─ industries.ts       9 industry entries
│  │  └─ training.ts         two training tracks + delivery formats
│  ├─ content.config.ts      Insights collection schema
│  ├─ content/insights/      three authored markdown articles
│  ├─ styles/
│  │  ├─ tokens.css          palette, contrast-safe tokens, spacing, type, motion
│  │  └─ global.css          reset, typography, focus, buttons, links, reveal
│  ├─ layouts/BaseLayout.astro   shell, SEO/OG/JSON-LD, fonts, reveal observer
│  ├─ components/
│  │  ├─ SiteHeader.astro    sticky header, nav, Solutions dropdown, mobile dialog
│  │  ├─ SiteFooter.astro    footer with white logo plate and contact links
│  │  ├─ Logo.astro, ArrowIcon.astro, StagePlaceholder.astro
│  │  ├─ HeroSystemMap.astro, AiWorkflowMap.astro   original SVG diagrams
│  │  ├─ solutions/          ProcessRail, SolutionsCTA
│  │  └─ home/               HomeHero, HomePosition, HomeDivisions, HomeMethod,
│  │                         HomeAI, HomeIndustries, HomeScenarios, HomeLearning,
│  │                         HomeInsights, HomeCTA
│  └─ pages/
│     ├─ index.astro         full homepage (sections 1–12)
│     ├─ about, approach, industries   full pages
│     ├─ insights/           index (featured, topic filters) + [slug] articles (related reading)
│     ├─ solutions/          index + [division] (4 division pages)
│     ├─ privacy.astro       structured noindex draft (legal fields to be confirmed)
│     ├─ 404.astro
│     ├─ robots.txt.ts
│     └─ contact.astro       (placeholder)
├─ astro.config.mjs
└─ PHOTO-CREDITS.md
```

### Routes

| Route | Current state |
| --- | --- |
| `/` | Complete homepage |
| `/about` | Full About page (no invented history, people or credentials) |
| `/approach` | Full Approach page (method, engagement shapes, boundaries) |
| `/industries` | Full Industries page (9 sector dossiers, division links) |
| `/insights` | Featured article, topic filters, all 3 authored articles |
| `/insights/[slug]` | Articles with TOC, related reading and `Article` JSON-LD |
| `/solutions`, `/solutions/business-advisory`, `/solutions/sales-growth`, `/solutions/ai-digital`, `/solutions/learning` | Complete Stage 2 pages (index + four divisions) |
| `/privacy` | Structured `noindex` draft with `[to be confirmed]` legal fields |
| `/contact` | Honest `noindex` placeholder (Stage 4) |
| `/404` | Styled not-found page |

---

## Customising the site

### Business identity and contact details

Edit `src/config/site.ts`:

- `name`, `abbreviation`, `tagline`, `motto`, `description`, `mission`, `vision`
- `contact.email`, `contact.phone`, `contact.whatsapp` (international format, digits only, e.g. `233XXXXXXXXX`), `contact.address`, `contact.location`, `contact.coverage`, `contact.availability`
- `socials` — add `{ label, href }` entries to show them in the footer
- `navigation`, `primaryCta`, `footer`
- `seo` — default title, title separator, OG image path, Twitter handle

**Empty contact fields are hidden automatically.** Nothing is invented: the footer and contact areas only render channels that have a real value. `hasContactChannel()` reports whether any of email, phone or WhatsApp is set.

### Demo mode

`site.demoMode` is `true`. It keeps illustrative content clearly labelled (e.g. the homepage scenarios section) and suppresses unverified social proof. It must not be used to fake clients, testimonials, results, awards or certifications. When real, verified content is supplied, set `demoMode: false` and remove the illustrative labels accordingly.

### Services and divisions

- Add or edit services in `src/data/services.ts` (one source of truth, grouped by `division`).
- Division names, taglines, summaries, problems, accents and CTA labels live in `src/data/divisions.ts`; division capabilities are derived from the service list.
- Each division has an `accent` (`teal`, `blue`, `coral`, `slate`) used for its number, chips and page accents. `src/data/solutions.ts` holds the editorial detail for each division page (lead, flow labels, engagement phases, outputs, cross-division hand-offs and a related insight). Service names and descriptions are never duplicated there.

### Leading topic markers

Eyebrow labels use a `32px × 6px` coral (`#D06B64`, third logo colour) block bar via `.eyebrow::before` in `src/styles/global.css`. Mid-sentence em dashes are typography, not markers, and are left unchanged.

### Industries and training

- `src/data/industries.ts` — 9 industries with `challenge`, `detail`, `possibleSolutions` and related `divisions`.
- `src/data/training.ts` — two tracks (`sales`, `ai`) with topics, plus delivery formats.

### Insights articles

Add markdown files in `src/content/insights/`. The schema in `src/content.config.ts` requires:

```yaml
---
title: "Article title"
description: "60–220 character summary"
publishDate: 2026-12-16
updatedDate: 2026-12-20      # optional
category: "AI Adoption"      # Sales Systems | AI & Automation | AI Adoption | Business Strategy | Digital Transformation | Learning
readingTime: "5 min read"
author: "NBS Editorial"      # optional
featured: false              # optional
draft: false                 # optional
---
```

Draft articles are excluded from listings and generated routes. The homepage "Insights" section automatically features the latest articles.

### Colours and typography

Official palette (preserved in `src/config/site.ts` and `src/styles/tokens.css`):

| Token | Hex | Use |
| --- | --- | --- |
| Navy | `#17262F` | Primary dark surfaces, headings |
| Teal | `#52B8AB` | Primary accent, highlights, focus |
| Blue | `#2757B0` | Secondary accent, links |
| Coral | `#D06B64` | Tertiary accent, emphasis |
| White | `#FFFFFF` | Light surfaces |
| Neutral | `#F5F8F8` | Section backgrounds |
| Muted | `#5C6D76` | Body/secondary text on light |

Accessible derived tokens exist for small text: `--color-teal-ink` (`#146B62`), `--color-blue-ink`, `--color-coral-ink` (`#A84640`). Teal, coral and light blue fail AA for small text on white, so they are reserved for large text, graphics, borders and dark backgrounds. Keep this rule when extending the design.

Fonts are bundled from Fontsource packages (`@fontsource-variable/manrope`, `@fontsource-variable/inter`) — no external font requests.

### Logo and brand assets

The official horizontal logo was supplied by the client and has an **opaque white background**. It must never be placed directly on a dark surface without a white plate, and must not be recoloured, cropped or distorted. The symbol and wordmark are preserved unchanged; the sub-line beneath them carries the approved tagline (`Intelligence, Engineered for Growth.`) in Inter Variable Italic, colour-matched to the wordmark's N (`#2AA8A0`), B (`#2457B5`) and S (`#EE6C5E`) initials with `for` in black and a coral dash. The motto (`Your Growth. Our Business.`) is live HTML text beneath the footer logo (`SiteFooter.astro`), not baked into the logo asset.

- Source copy: `src/assets/nbs-logo.png` (uses Astro's image pipeline for responsive WebP output).
- Static copy: `public/nbs-logo.png`.
- Favicon / Apple touch icon: `public/favicon.png`, `public/apple-touch-icon.png` (official symbol crop).
- Social preview: `public/og-default.png` (1200×630). If the logo or brand wording changes, regenerate this image.

### SEO, structured data and robots

- `BaseLayout.astro` emits unique title/description, canonical URL, Open Graph and Twitter tags, `robots` (`noindex, nofollow` for placeholders), and optional JSON-LD.
- Homepage includes `Organization` + `WebSite` schema; About has `AboutPage`, Approach `WebPage`, Solutions/Industries/Insights `CollectionPage`, division pages `Service`, and articles `Article`, each with `BreadcrumbList` where appropriate. No ratings, reviews, awards or addresses are fabricated.
- `src/pages/robots.txt.ts` generates `robots.txt` and points to the sitemap.
- `@astrojs/sitemap` generates `/sitemap-index.xml` + `/sitemap-0.xml`; placeholder routes are excluded until implemented.
- 404 page is `noindex`.

### Stage 4 enquiry integration

No enquiry delivery exists yet. The contact page is a placeholder and no form claims to send messages. Stage 4 will implement configurable WhatsApp/email handoff with a copy-message fallback and will not state that a message was delivered unless it was. Do not add a fake success state before then.

---

## Design and engineering notes

- **Direction:** "connected business system" — editorial typography, precise diagrammatic visuals, asymmetric grids, numbered rows instead of repeated cards, and a deliberate light → dark → light rhythm across the homepage.
- **Original visuals:** hero system map, AI workflow map and CTA diagram are hand-built inline SVG; no stock photography, robots, handshake imagery, fake logos or fake metrics are used. See `PHOTO-CREDITS.md`.
- **Accessibility:** semantic landmarks, one `h1` per page, skip link, visible `:focus-visible` styles, keyboard-operable dropdown with `aria-expanded`/Escape/outside-click, native `<dialog>` mobile menu (modal focus containment, Escape close, focus restore), alt text and `aria-label`s on SVG diagrams, reduced-motion support (`prefers-reduced-motion`), no-JS fallback that keeps all content visible.
- **Responsive:** verified at 360, 390, 768, 1024 and 1440 px with no horizontal overflow or clipped headings.
- **Performance:** static HTML, minimal inline JS, self-hosted variable fonts, SVG visuals, Astro image optimisation for the logo, inline critical CSS where beneficial (`inlineStylesheets: "auto"`).
- **Privacy:** no analytics, cookies, trackers or third-party network requests.

---

## QA performed in Stage 1

- `npm run build` (`astro check && astro build`): 0 errors, 0 warnings, 0 hints; all routes generated.
- Playwright/Chromium checks at 360/390/768/1024/1440 px: no horizontal overflow, no clipped headings, no console errors, no failed requests, fonts loaded.
- Interaction checks: Solutions dropdown (hover, click pin/unpin, Enter/Space, Tab into menu, Escape returns focus), mobile menu `<dialog>` open/close/Escape/focus containment/focus restore, skip link focus and jump to `#main-content`.
- Reduced motion: all reveal content visible, link animations disabled. No-JS: all content visible.
- Route crawl: all internal links return 200; 404 returns 404 with a styled page; placeholder routes are `noindex` and excluded from the sitemap; articles emit valid JSON-LD.
- Visual review of all homepage sections at desktop and mobile widths.

---

## QA performed in Stage 2

- `npm run build` (`astro check && astro build`): 0 errors, 0 warnings, 0 hints; 16 pages built.
- Solutions routes emit unique titles/descriptions, canonical URLs, Open Graph tags, `index, follow` robots and valid `CollectionPage` / `Service` / `BreadcrumbList` JSON-LD.
- `/sitemap-0.xml` now contains `/solutions` and all four division pages; the five remaining placeholders are still excluded.
- Playwright/Chromium checks at 360/390/768/1024/1440 px on all five pages: no horizontal overflow, no console errors, no failed requests.
- All eyebrow markers verified as `32px × 6px` coral `#D06B64` with `2px` radius across all five pages; text contrast audit on all five pages found zero AA failures.
- Internal link crawl (17 unique links), in-page anchor targets, and Solutions dropdown active-state check passed. Links to `/about`, `/approach`, `/contact`, `/industries` and `/privacy` still resolve to `noindex` Stage 3–4 placeholders as intended.

## QA performed in Stage 3

- `npm run build` (`astro check && astro build`): 0 errors, 0 warnings, 0 hints; 16 pages built; `sitemap-0.xml` contains 13 live URLs (Stage 3 pages included, `/contact` and `/privacy` excluded).
- Playwright/Chromium checks at 360/390/768/1024/1440 px across 12 routes: no horizontal overflow, console errors or failed requests.
- All eyebrow markers verified as `32px × 6px` coral `#D06B64`; text contrast audit across all 12 routes found zero AA failures (also fixed two pre-existing homepage contrast issues: hero separator and Learning eyebrow on navy).
- Internal link crawl (26 unique links), all in-page anchors (including homepage `/industries#…` links and Privacy TOC), and valid JSON-LD checked.
- Insights topic filter: hides non-matching rows, updates count and `aria-pressed`, resets to all; no-JS hides filter controls and shows all articles.
- `/privacy` verified `noindex, nofollow` and excluded from the sitemap.

## Remaining work (Stages 4–5)

1. **Stage 4:** Contact page and enquiry flow (configurable WhatsApp/email, copy-message fallback, honest states, demo-mode safeguards); complete and legally review `/privacy` with real entity, registration, contact, hosting and jurisdiction details before removing its `noindex`.
2. **Stage 5:** Final accessibility and Lighthouse audits, cross-browser checks, content review, deployment checklist, final documentation.

Also required before launch: real contact channels, real domain via `SITE_URL`, verified claims and any real business/legal details, and regeneration of `og-default.png` if branding changes.
