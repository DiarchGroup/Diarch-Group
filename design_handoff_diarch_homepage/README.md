# Handoff: Diarch — Corporate Homepage

## Overview

This is a high-fidelity design for **Diarch**, a private investment & advisory firm — a long-scroll corporate marketing homepage in the editorial register of major financial-services sites. The page introduces the firm, presents its seven practices via a carousel, surfaces stats and a chairman's letter, and ends with insights, global footprint, and a careers band.

The headline interaction is a **mega-menu dropdown** on the primary nav with smooth height + cross-fade animations.

## About the Design Files

The files in `design/` are **design references created in HTML, CSS, and vanilla JavaScript**. They are prototypes showing intended look and behavior, **not production code to ship directly**.

Your task is to **recreate this design in the target codebase's existing environment** (React/Next.js, Vue/Nuxt, SwiftUI, native, etc.) using its established patterns, component library, and routing. If no environment exists yet, pick the framework most appropriate to the project — Next.js (App Router) with TypeScript and CSS Modules / Tailwind is a sensible default for a marketing site like this.

Match the visual design precisely (colors, type, spacing, motion), but lean on the target codebase's component conventions rather than copying the HTML wholesale.

## Fidelity

**High-fidelity.** Pixel-perfect mockup with final colors, typography, spacing, and interactions. Recreate the UI faithfully — colors and type scale are locked, layout dimensions and timing values are intentional.

## Files in This Bundle

```
design_handoff_diarch_homepage/
├── README.md                  ← this file
└── design/
    ├── index.html             ← full reference page (static HTML)
    ├── styles.css             ← all design tokens + component CSS
    └── app.js                 ← vanilla JS for interactions
```

Open `design/index.html` in a browser to see the running reference. All design decisions can be reverse-engineered from these three files; this README documents the intent.

---

## Design Tokens

### Colors — "white-cobalt" palette

| Token         | Hex       | Role |
|---------------|-----------|------|
| `--paper`     | `#ffffff` | Page background |
| `--paper-2`   | `#f4f1e9` | Warm-tinted alt surface (mission band, insights section) |
| `--paper-3`   | `#e9e4d6` | Card hover surface |
| `--ink`       | `#0d1117` | Primary text, dark backgrounds (stats, careers, mega feature) |
| `--ink-2`     | `#1e242c` | Slightly lighter ink for variation on dark |
| `--ink-soft`  | `#4a5260` | Tertiary text, descriptors |
| `--bronze`    | `#1f4d8c` | **PRIMARY (cobalt blue)** — accents, links, eyebrow text, italic accent words |
| `--bronze-2`  | `#163668` | Primary on hover/active |
| `--bronze-3`  | `#4a78b8` | Primary tinted up for use on dark surfaces |
| `--accent`    | `#dc4c2a` | Brick-red accent (sparing — reserved for emphasis, e.g. a single tweak/state) |
| `--muted`     | `#8a8472` | Muted text (footer legal, hq tags) |
| `--line`      | `#dcd6c5` | 1px hairlines (rules, borders) |
| `--line-2`    | `#c5beac` | 1px hairlines for borders on cards / hover |

> The prototype's CSS keeps the token names `--bronze*` (it was a Tweaks-swappable palette), but in this build they are the **cobalt-blue primary**. When porting, you may rename to `--primary` / `--primary-dark` / `--primary-light` for clarity. The accent (`--accent` = brick) is a separate hue.

### Typography

| Family              | Use | Source |
|---------------------|-----|--------|
| **Source Serif 4**  | All display headings (h1–h3), eyebrow-adjacent serif titles, mega-menu link labels, signature, mega-wordmark | Google Fonts — `Source+Serif+4:ital,opsz,wght@0,8..60,300..700;1,8..60,300..700` |
| **Manrope**         | Body text, nav, buttons, footer links | Google Fonts — `Manrope:wght@300;400;500;600;700` |
| **IBM Plex Mono**   | Eyebrows, section labels, region headers, signature title, footer column headers | Google Fonts — `IBM+Plex+Mono:wght@400;500` |

#### Type scale

| Use | Family | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Hero h1 (`.h1`) | Source Serif 4 | `clamp(48px, 6.4vw, 96px)` | 400 | 1.02 | `-0.02em` |
| Section h2 (`.h2`) | Source Serif 4 | `clamp(36px, 4.4vw, 64px)` | 400 | 1.02 | `-0.02em` |
| Card / insight h3 (`.h3`) | Source Serif 4 | `clamp(24px, 2.2vw, 32px)` | 500 | 1.15 | `-0.01em` |
| Lede (`.lede`) | Source Serif 4 | `clamp(20px, 1.6vw, 26px)` | 300 | 1.45 | normal |
| Mega-menu link | Source Serif 4 | 19px | 400 | 1.15 | `-0.005em` |
| Mission band statement | Source Serif 4 | `clamp(32px, 3.6vw, 56px)` | 400 | 1.1 | `-0.015em` |
| Body | Manrope | 17px | 400 | 1.55 | normal |
| Card body | Manrope | 15px | 400 | 1.55 | normal |
| Button | Manrope | 13px | 600 | normal | `0.14em` uppercase |
| Eyebrow (`.eyebrow`) | IBM Plex Mono | 11px | 500 | normal | `0.18em` uppercase |
| Footer column header | IBM Plex Mono | 11px | 500 | normal | `0.16em` uppercase |
| Stat number | Source Serif 4 | `clamp(56px, 6.4vw, 96px)` | 300 | 0.95 | `-0.025em` |
| Mega-wordmark (footer) | Source Serif 4 | `clamp(120px, 22vw, 360px)` | 400 | 0.9 | `-0.04em` |

The italic register of Source Serif 4 is used deliberately for **accent words** in headlines (e.g. "_An institution by design_", "_Where can we go together?_") — colored `--bronze` (cobalt).

### Spacing & Layout

- **Container:** `max-width: 1440px`, gutter `56px` desktop / `32px` ≤ 1100px.
- **Section vertical rhythm:** `120px` top + bottom on each section (`80px` ≤ 1100px).
- **Grid gaps:** `24px` for card rows, `64px` between large columns, `48px` between regions in the global-presence section.
- **Cards have no border-radius.** Squared corners throughout — this is editorial, not consumer-app.
- **Buttons have no border-radius either.** Sharp rectangles.

### Motion

| Element | Property | Duration | Easing |
|---|---|---|---|
| Header background fade-in (on scroll) | `background`, `border-color` | 300ms | `ease` |
| Mega-menu height open/close | `grid-template-rows` (0fr → 1fr) | 420ms | `cubic-bezier(.32,.72,.32,1)` |
| Mega-menu container fade | `opacity` | 260ms | `ease` |
| Mega panel cross-fade | `opacity`, `transform: translateY(10px → 0)` | 320ms / 420ms | `ease` / `cubic-bezier(.32,.72,.32,1)` |
| Mega panel child stagger | `@keyframes megaItemIn` | 500ms, delays 40/80/120/160/200ms | `cubic-bezier(.32,.72,.32,1)` |
| Carousel slide | `transform: translateX` | 600ms | `cubic-bezier(.4,0,.2,1)` |
| Scroll-reveal sections | `opacity`, `transform: translateY(24px → 0)` | 800ms | `ease` |
| Mobile drawer | `transform: translateX(100% → 0)` | 350ms | `ease` |
| Card hover (insights) | `transform: translateY(-4px)` | 250ms | `ease` |
| Mega-menu link hover | `color`, `transform: translateX(3px)` | 150ms / 250ms | `ease` / `cubic-bezier(.32,.72,.32,1)` |
| Mega-menu close delay | — | 160ms (cursor must remain outside header) | — |

---

## Page Structure

The page is one long scroll. Section IDs are anchor targets from the nav. Each section is labeled in the spec below with its `[data-screen-label]` from the reference HTML.

### 01 Header (fixed)

Fixed-position, full-width. Three states:

1. **Default (over hero):** transparent background, no border.
2. **Scrolled (`scrollY > 24px`):** solid `--paper` background + 1px `--line` bottom border.
3. **Mega-menu open:** solid `--paper` background, **no** bottom border (the mega's bottom border replaces it).

**Left:** Wordmark — "Diarch" in Source Serif 4 500 / 28px, followed by a small mono eyebrow "Est. 1995" in `--bronze` separated by a 1px left rule.

**Center:** Five nav links spaced 36px apart, 14px Manrope 500. First four (Practices, Sectors, Insights, About) have a small chevron caret (an 8×8 square rotated 45° with right+bottom borders). Caret rotates `-135deg` when that menu is the active mega panel. Hover state: text color → `--bronze`.

**Right:** Search icon button, "EN · Global" region link, "Investor Login" pill (1px outlined rectangle, 12px caps Manrope 600, `0.1em` tracking; inverts to `--ink` fill on hover), mobile menu hamburger (≤ 1100px).

**Header height:** 84px.

### Mega Menu (dropdown)

Triggered by hover/focus on any of the four caret nav items. **Full-bleed below header**, 1px `--line` bottom border.

**Animation system:**

- Container uses CSS Grid with `grid-template-rows: 0fr → 1fr` to animate height smoothly (with `overflow: hidden` and `min-height: 0` on the inner). This is materially better than `max-height` — it animates to the real content height.
- All four panels stack in the **same** grid cell (`grid-area: 1 / 1`), so the container takes the height of the **tallest** panel and stays at that height across menu switches — no layout jump when swapping between menus.
- Active panel: `opacity: 1; visibility: visible; transform: none`.
- Inactive panels: `opacity: 0; visibility: hidden; transform: translateY(10px); pointer-events: none`.
- On menu switch, the new active panel's direct children re-fire their `megaItemIn` keyframe (5-step stagger, ~40ms apart) for a satisfying content-changes-in feel.

**Open/close logic:**

- `mouseenter` on a trigger → open (or switch panel).
- `mouseenter` on a plain nav link without a menu (Careers) → close.
- `mouseleave` on the entire `<header>` → close after **160ms** (gives slack for sloppy cursors).
- `mouseenter` on the mega itself → cancels close timer.
- Backdrop scrim click → close immediately.
- `Esc` key → close immediately.

**Backdrop scrim:** fixed full-viewport overlay, `rgba(10,14,22,0.28)`, fades in/out with the menu.

**Panel layout:** 5-column grid `1.05fr 1fr 1fr 1fr 0.9fr`, 56px gap, 56px top / 64px bottom padding.

Each panel has:

1. **Cap column:** Eyebrow ("Practices"), serif h4 ("Seven disciplines, one balance sheet."), descriptor paragraph, "View all →" link.
2. **Three link columns:** Each has a mono uppercase h5 header on a 1px bottom rule, then a list of links. Each link is a Source Serif 4 19px title with a small sans descriptor (`<small>`) underneath.
3. **Feature tile:** A 280px-wide dark card with a striped-photo placeholder (55% opacity, scales to 1.04 on hover), eyebrow + serif h4 + arrow link at the bottom. Bronze-tinted text on dark ink.

The four panels are: **Practices** (Capital / Advisory / Wealth & Research), **Sectors** (Financial / Industry / Frontier), **Insights** (Latest / Series / Library), **About** (Firm / Citizenship / Connect). See `design/index.html` for exact link inventory.

### 02 Hero

Top padding `168px` (clears the fixed header), bottom padding follows section rhythm. Two-column grid: `1.05fr | 1fr` with 64px gap.

- **Left:** Mono eyebrow "Annual Letter · 2026", h1 in three lines — "Patient capital. / Plain dealing. / _An institution by design._" (the third line in italic + `--bronze`). Below: a 520px-max-width lede paragraph. Then a primary CTA (ink-filled rect, paper text, arrow icon) and a text link "See the portfolio →".
- **Right:** A `4:5` aspect-ratio placeholder labeled `/portrait — chairman, 2026`.

**Placeholder treatment** (used throughout): `--paper-2` background with a 135° repeating-linear-gradient of 1px rules at 15px pitch (5% ink). A mono label sits in the bottom-left in a paper-tinted chip. Three variants: default (light), `.dark` (ink background, paper-tinted gradient), `.bronze` (cobalt background, white-tinted gradient).

### 03 Mission Band

`--paper-2` background, 1px line above and below. Two-column grid: a `200px` eyebrow column ("Our Charter") and a content column.

The statement is a 56px serif paragraph with an italic `--bronze` phrase mid-sentence: "…sit at the _center of everything we build_."

Below: a `mission-foot` row with 3 stats (`$48B` / `162` / `14×`), each with a giant serif number and a mono caption max-width 180px.

### 04 Solutions / Practices Carousel

Section head: `200px` eyebrow column + serif h2 title + carousel controls aligned to the right (two circular 56px buttons with chevron icons; the active button hover fills with ink).

Title pattern: regular weight + italic accent in `--bronze` ("Where can we _go together?_").

Track: 7 cards in a flex row, **4 visible at a time** at desktop. Cards have flex-basis `calc((100% - 72px) / 4)` (3 gaps of 24px between 4 cards). The track translates by `cardWidth + gap` per step. Cards: `--paper-2` background, 40/32/32 padding, 380px min-height. Top edge is a 1px `--line` border. Each card: 48px line-icon in `--bronze`, h3 (serif 28/1.1), descriptor `--ink-soft`, "Learn more →" link aligned to flex-start.

Below the carousel: a centered row of 8px dot indicators (active = `--bronze` fill, scale 1.25).

Touch swipe support. Per-page = 1 ≤ 1100px, 4 above.

### 05 Stats Strip

`--ink` background, `--paper` text. 96px top/bottom padding.

A 4-column grid with 1px transparent gaps + a 1px white-tinted outer border, creating a hairline grid effect over the dark surface. Each cell: 48/36 padding. Mono uppercase label, giant serif number (clamp 56–96), then a small descriptor at 70% opacity.

Stats: `$112B` capital deployed · `162` portfolio · `14` offices · `31yrs` tenure.

### 06 Letter Feature

Plain `--paper` background. Two-column grid `1.1fr | 1fr` with 80px gap.

- **Left:** A 5:6 portrait placeholder.
- **Right:** Mono eyebrow "From the chairman", a serif italic pull-quote at 28–38px with stylized open/close quotes in `--bronze`. Below: a 1px `--line` top-bordered signature row — a hand-drawn-look SVG signature (a sine-wave bezier path), the name in serif italic 22px, and the title in mono uppercase. Then a ghost button "Read the full letter →".

### 07 Insights

`--paper-2` background, 1px `--line` top border. Section head, then a 3-column 24px-gap grid of cards.

- **Card 1 (`.insight.dark.feature`):** Full ink-bg dark card. 1:1 photo (striped dark placeholder) on top, body below on `--ink`. Bronze meta line, paper h3, light grey body, bronze "Read essay →" link.
- **Cards 2 & 3:** Light cards on `--paper`. 4:3 photo on top, body below with 32/28/36 padding. Card 2 uses a `--bronze`-tinted placeholder; card 3 uses the default light placeholder.

Cards lift `4px` on hover.

### 08 Global Presence

Plain `--paper`. Two-column grid (200px eyebrow / content). Title: "Fourteen offices. / _One firm._".

Then a 3-column region grid (`Americas` / `EMEA` / `Asia-Pacific`). Each region: mono uppercase h4 with a 1px `--line` bottom rule (16px pad-bottom, 20px margin), then a list of cities — serif 22px, with optional mono "HQ" / "Hub" tag in `--bronze` aligned right.

### 09 Careers

`--ink` background, paper text. Two-column grid 1:1, 80px gap. Left: 4:3 dark placeholder. Right: bronze eyebrow, serif h2 with italic `--bronze` accent ("Build a _long career_, not a quick exit."), descriptor at 75% paper, primary CTA inverted (`--paper` fill, `--ink` text, hover → bronze).

### 10 Footer

`--paper`, 96px top / 32px bottom padding, 1px `--line` top border.

- **Mega-wordmark:** A massive Source Serif 4 "Diarch." in `--ink` with the period in `--bronze`. Clamp 120–360px. 64px margin below + 1px rule.
- **Footer top:** 5-column grid `1.2fr 1fr 1fr 1fr 1fr` — brand description column + four link columns (Practices / Firm / Clients / Careers), each with a mono h5 and 12px-gap link list.
- **Footer legal:** 1px top border; copyright left, legal links right (28px gap).

### Mobile drawer (≤ 1100px)

Full-viewport `--paper` overlay sliding in from the right. Wordmark + close button in a 60px head. Then a vertical stack of large serif anchors (36px) with 1px `--line` dividers between them. Body scroll lock while open.

---

## Interactions & Behavior

### Sticky header
- IIFE in `app.js` adds class `.solid` to `#header` when `scrollY > 24`.

### Mega menu
See detail above. Key bits:
- Event surface = `<header>` itself (the mega is a DOM child of header, positioned `absolute; top: 100%`), so mouseleave on `<header>` fires only when the cursor leaves both the trigger row AND the dropped panel.
- Close delay (160ms) absorbs sloppy cursor paths.
- On menu switch, the active panel's children have their `animation` style toggled to `'none'` then back to `''` (forcing reflow) to restart the stagger keyframe.

### Carousel
- `IntersectionObserver` not used; just flex translate.
- Per-page is responsive (1 / 1 / 4 by breakpoint).
- Dots are generated to match `maxIndex + 1`.
- Touch: ≥ 40px horizontal swipe advances or retreats.
- Re-renders on resize via `requestAnimationFrame`.

### Scroll reveal
`IntersectionObserver` with threshold `0.12`. Elements with class `.reveal` get class `.in` added (which transitions opacity + translateY from `24px` to `0`). Observed once then unobserved.

### Smooth anchor scroll
Hijacks `<a href="#…">` clicks site-wide; scrolls to `el.top - 60` (clears the header) with `behavior: 'smooth'`.

### Mobile drawer
Class toggles + `body.style.overflow = 'hidden'` while open. All drawer links close on click.

---

## State / Data Requirements

This is a marketing page — no live data fetches in the reference. When porting:

- **Annual letter CTA**, **insights cards**, **stats numbers**, **office list**, and **open-roles count** are good candidates to pull from a CMS (Sanity / Contentful / a JSON file). Everything else can be authored content.
- The **carousel cards** are static; could be CMS-driven if the practice list changes often.
- **No auth required** for the page itself. "Investor Login" links to whatever portal exists.

---

## Assets

All imagery is currently a **striped placeholder** with a monospace label denoting the intended subject (`/portrait — chairman, 2026`, `/photo — wide cityscape, dusk`, etc.). When porting:

1. Replace each `<div class="ph" data-label="…">` with an `<img>` (or `<picture>`/`<Image>`) at the same aspect ratio.
2. For the dark-card variants, retain a dark ~60% overlay on top of the photo so the overlaid text stays legible.
3. The carousel icons are inline SVGs hand-drawn at 48px (1.25 stroke). These can stay, or you can replace with whichever icon set the codebase uses (Heroicons outline weight is close).

The chairman signature is an inline SVG bezier path — replace with the principal's actual scanned signature when available.

---

## Accessibility Notes

- All interactive elements use semantic HTML (`<a>`, `<button>`, `<nav>`).
- Nav triggers have `aria-haspopup="true"`.
- Mega root has `aria-hidden` flipping with state.
- Carousel buttons have `aria-label` and `disabled` state at bounds.
- Mobile drawer has `aria-hidden` flipping.
- Focus opens the mega (not just hover), so keyboard users can navigate it.
- `Esc` closes the mega.

When porting:
- Add focus-trap to the mega when open if you make it keyboard-navigable through links.
- Use `prefers-reduced-motion` to skip the reveal/stagger animations.
- Ensure all icon-only buttons (search, mobile menu) have accessible names.

---

## Suggested Component Breakdown

If you're using React/Vue/etc., a sensible split:

- `<Header />` — sticky chrome, hosts `<MegaMenu />`
- `<MegaMenu />` — manages open/close state + active panel
- `<MegaPanel kind="practices|sectors|insights|about" />` — content for each panel
- `<Hero />`
- `<MissionBand />`
- `<PracticesCarousel />` (encapsulates touch + dots)
- `<StatsStrip />`
- `<LetterFeature />`
- `<InsightsGrid />`
- `<GlobalPresence />`
- `<CareersBand />`
- `<SiteFooter />`
- `<MobileDrawer />`
- `<Placeholder shape="dark|bronze|default" ratio="4/5" label="…" />` — until imagery is supplied

A `useScrollReveal()` hook can replace the manual IntersectionObserver wiring in `app.js`.

---

## Final Notes

- Keep the **squared-corner** aesthetic — no border-radius on cards or buttons unless the codebase's design system forces it.
- The **italic accent in `--bronze`** is a recurring motif in every section's title — preserve it.
- The **mono eyebrow** above every section title is the structural through-line — every section starts with one.
- Generous whitespace: don't compress the 120px section vertical rhythm.
- The mega-menu height-stability across panel switches is intentional — do **not** let the dropdown jump in size between menus.
