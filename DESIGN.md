# Design System — Wrotx Properties (Jaipur)

## Visual World
**1920s Jaipur Royal Architectural Gazette & Indigo Monograph** — pairing sun-bleached lime-chalk (`araish`) pages with deep princely Jaipur indigo structural bands, antique brass-sand hairlines, and restrained sindoor-garnet accents. Intentionally rejects standard black-and-gold luxury tropes and cream-and-terracotta templates.

## Color Tokens (`src/styles/tokens.css`)
- **Grounds:**
  - `--surface-chalk`: `#f2efe9` (primary mineral plaster ground)
  - `--surface-chalk-raised`: `#faf8f4` (framed plates & cards)
  - `--surface-alabaster`: `#e5e0d5` (secondary office/ledger surface)
  - `--surface-indigo`: `#11203b` (masthead, enclave atlas, featured spotlight)
  - `--surface-indigo-deep`: `#0b1426` (footer, drawer scrim)
  - `--surface-indigo-raised`: `#1a2d50` (hover surface step on indigo)
- **Accent & Metals:**
  - `--accent-sindoor`: `#8f2436` (primary action, active enclave, pre-release stamp)
  - `--accent-sindoor-hover`: `#a62b40`
  - `--metal-sand`: `#b9a98a` (hairline arch & spotlight frames)
  - `--metal-sand-soft`: `#d5c9b1` (timeline years, subtle rules on indigo)
- **Text Roles:**
  - On chalk: `--ink-primary` `#11203b`, `--ink-secondary` `#344157`, `--ink-muted` `#536074`
  - On indigo: `--ink-indigo-primary` `#f2efe9`, `--ink-indigo-secondary` `#cbd2df`, `--ink-indigo-muted` `#9aa7bf`

## Typography
- **Display Serif:** `Rozha One` (headings, estate titles, brand wordmark)
- **Body & UI Sans:** `Source Sans 3` (weights 400, 500, 600; tabular numerals on prices, areas, and dates)
- **Reference Mono:** `Azeret Mono` (exclusively for deed codes like `JP-1921-01`, coordinates, and timeline years)

## Layout & Components
- **Masthead:** Sticky 70px deep indigo bar, jharokha arch `BrandMark`, 4 links, 1 `Book viewing` button.
- **Broadsheet Split Hero:** Chalk ground, bold display headline + quick facts left, vertical arched jharokha-framed courtyard photo right.
- **Interactive Enclave Atlas:** 5-column indigo grid (`Civil Lines`, `Amber Road`, `Rambagh`, `C-Scheme`, `Bani Park`) filtering the portfolio live.
- **Portfolio Archive:** Typology tabs + search + `Plates` / `Ledger` switch; lead horizontal spread over balanced 2×2 plates, or ruled ledger in `₹ Cr` and `sq ft`.
- **Spotlight Band:** Deep indigo section with `Indigo salon` / `Courtyard arches` crossfading plate switcher and restoration chronology.
- **Dossier Slide-Over Drawer:** Three-tab (`Overview`, `Provenance & materials`, `Book viewing`) drawer with `Escape` and `ArrowLeft`/`ArrowRight` stepping.

## Motion Grammar
- Curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Press feedback: `scale(0.97)` on buttons (`140ms`).
- Spotlight & drawer tab crossfade: opacity + `blur(2px)` mask (`180–200ms`).
- Drawer slide: `translateX` (`420ms --ease-drawer`).
- All hover transforms gated behind `@media (hover: hover) and (pointer: fine)`; `prefers-reduced-motion` strips movement and clip sweeps while preserving gentle opacity cues.
