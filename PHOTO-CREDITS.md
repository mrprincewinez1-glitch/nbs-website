# Photo, Asset and Font Credits

This site contains **no stock photography, no AI-generated imagery and no third-party illustrations**. All visuals are either supplied brand assets or original code-built graphics.

## Brand assets

| Asset | Source | Notes |
| --- | --- | --- |
| `src/assets/nbs-logo.png`, `public/nbs-logo.png` | Supplied by NewWorld Business Solutions (client); approved sub-line update | Official horizontal logo; opaque white background. Symbol and wordmark preserved unchanged; only the sub-line was updated to the approved tagline in Inter Variable Italic, colour-matched to the wordmark's N (`#2AA8A0`), B (`#2457B5`) and S (`#EE6C5E`) initials with `for` in black and a coral dash. The motto beneath the footer logo is live HTML text, not baked into the image. |
| `public/favicon.png`, `public/apple-touch-icon.png` | Derived from the official NBS logo | Symbol crop only. |
| `public/og-default.png` | Generated in-house from the official logo and brand palette | 1200×630 social preview. Regenerate if branding changes. |

## Original graphics

- Hero "NBS Operating System" map (`src/components/HeroSystemMap.astro`)
- AI operating-loop diagram (`src/components/AiWorkflowMap.astro`)
- CTA network diagram (`src/components/home/HomeCTA.astro`)
- Section icons and arrows (`ArrowIcon.astro`, inline SVGs in components)

All of the above are original SVG/CSS created for this project. No external icon packs or image libraries are used.

## Fonts

Both fonts are bundled locally through Fontsource packages (SIL Open Font License 1.1) — no external font CDN requests.

| Font | Role | Package | Licence |
| --- | --- | --- | --- |
| Manrope Variable | Headings | `@fontsource-variable/manrope` | SIL Open Font License 1.1 |
| Inter Variable | Body | `@fontsource-variable/inter` | SIL Open Font License 1.1 |

## Code

Astro and its integrations are MIT-licensed. See `node_modules/*/LICENSE` for full texts.
