# Talya Yücel — Portfolio Design System

Design system for **Eylül Talya Yücel**'s industrial design portfolio — a single-person personal site, not a multi-product company. One product: the portfolio website (`index.html`, hero → work → about → contact, one page).

**Sources.** Everything here is extracted from an attached local codebase, `talya-portfolio/` (mounted read-only), which already shipped its own `tokens.json` and a `design-system.html` specimen page — those were the ground truth for every value below. No Figma or GitHub link was provided. If the user reattaches the codebase later at a different path, re-sync token values and assets from `tokens.json`, `style.css`, and `assets/`.

## Who Talya is
Industrial Designer and Innovation Design Management graduate student (MA, University of Europe for Applied Sciences, 2025–ongoing; BS Industrial Design, METU, 2019–2024; Erasmus exchange, Academy of Fine Arts Gdańsk, 2023). Work spans product design, service design, sustainability and graphic design, based between Berlin and Ankara.

## Content fundamentals
- **Voice:** first person, plain and warm. The hero literally says *"I'm an Industrial Designer with strong interpersonal skills and a natural ability to navigate challenging situations with clarity and composure."* No design-speak, no superlatives ("revolutionary," "cutting-edge").
- **Case studies** open with the problem/goal in one or two direct sentences, then advisor/partner, program code, and year — year is always bold and right-aligned in the meta row.
- **Casing:** sentence case everywhere except the uppercase eyebrow/meta labels (letter-spaced +0.06em).
- **No emoji.** The only non-text glyphs are a few Unicode symbols in the contact list (✉ ☎ "in" "Be") and the single geometric bullet character of the signature dot — never used as decoration or emphasis in body copy.
- **Numbers used sparingly and only when real:** "500% income growth," "600 members," "86% engagement" — all sourced achievements, not invented stats.

## Visual foundations
- **Color:** one accent hue (blue), five depths (`900`→`100`) plus a quiet neutral scale (ink/body/body-soft/line/paper/paper-soft). Blue 700 is the workhorse — signature dot, links, primary buttons. Blue 200/400 exist only for the hero's soft→bold headline treatment ("Hello," → "It's" → "Talya.") and tint backgrounds — not general decoration. See `guidelines/colors-*.html`.
- **Type:** Quicksand (display, 500/600/700) for every heading, nav logo and section label — rounded, geometric, carries the personality. Poppins (body, 300–600) for everything read in paragraphs. Never swap in a sharp-edged grotesk. JetBrains Mono appears only in this design system's own specimen labels, never on the live site.
- **Backgrounds:** flat paper white or paper-soft alternating sections — no gradients, patterns, or textures, with one exception: the dark contact panel uses a 135° Blue 700→900 gradient with a single oversized soft white circle bleeding off the top-right corner. No photography as background; photos live inside rounded frames only.
- **Animation:** CSS transitions only, no bounce/spring easing — always plain `ease`, 0.2s for hover/press micro-interactions, 0.35s for surface changes (nav blur-in, card lift), 0.7s fade+rise for scroll-reveal (24px translateY → 0, IntersectionObserver-triggered, fires once).
- **Hover states:** primary buttons and cards translateY(-2px to -6px) and pick up `--shadow-soft` (never present at rest); ghost buttons/links shift text+border to accent blue; the dark contact links lighten from 10%→20% white overlay and nudge right 4px. No hover state ever changes size/scale except thumb images inside cards (subtle 1.04–1.05x zoom, clipped by the card).
- **Press states:** none defined explicitly in source — buttons rely on the same hover transform; no distinct `:active` shrink/darken was found. Flag if you need one.
- **Borders:** 1px hairline `--color-line` on cards and dividers; 1.5px on ghost buttons. No colored borders, no left-border accent bars.
- **Shadows:** exactly one — `--shadow-soft` (`0 20px 50px -25px rgba(18,74,104,.35)`), reserved for hover/elevated states, never at rest.
- **Corner radii:** 10 / 18 / 28 / 36px steps plus a 100px pill for all interactive controls (buttons, tags, chips, badges, progress bars). Never a sharp 0px corner, never a uniform "8px everywhere" grid.
- **Cards:** always `#fff` fill, 1px line border, radius per size class (28px project cards, 18px graphic cards), no shadow at rest, hover-only lift + shadow + border fades to transparent.
- **Transparency/blur:** only on the sticky nav once scrolled (`rgba(255,255,255,.88)` + 14px backdrop-blur) and the project-card page-count badge (`rgba(18,74,104,.78)` + 4px blur). Not used elsewhere.
- **Imagery:** warm portrait photography (natural light, no filter/grain) for the profile photo; case-study spreads are clean white-background product-design mockups and posters, cool-neutral, no color grading. Shown edge-to-edge in the lightbox, never cropped into decorative shapes — always the standard rounded-rect frame.
- **Layout:** fixed top nav (transparent → blurred on scroll), 1180px max content width, 32px/22px side padding (desktop/mobile), 112px/76px section rhythm. Two-column project grid → one column under 900px.

## Iconography
No icon library, no SVG icon set, no PNG icons, and **no logo** — none exists in the source, so none was invented; the nav/footer render Talya's name as text next to the signature dot instead of a mark. Iconography is minimal by design: a handful of Unicode characters (✉ ☎ "in" "Be" ✕ ‹ ›) stand in for email/phone/LinkedIn/Behance/close/prev/next. If real social icons are wanted, source simple line-style SVGs (stroke matching the 1.5px button border weight) — flagged here as a gap, not filled with placeholders.

## Intentional additions
None — every component below has a direct counterpart in the source site's CSS/markup. `SignatureDot` is broken out as its own primitive (source inlines `<span class="dot">`) purely so it's reusable and tweakable by size/color; it introduces no new visual.

## Index

- `styles.css` — root stylesheet, `@import`s only. Link this one file.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `motion.css`, `fonts.css`
- `base.css` — resets, body/heading defaults, link/selection/focus states, `.wrap` container
- `components.css` — shared classnames the components below reference (buttons, cards, nav, lightbox, contact panel, timeline, chips)
- `components/core/` — `Button`, `SignatureDot`, `Tag`, `Chip`
- `components/cards/` — `ProjectCard`, `GraphicCard`
- `components/sections/` — `SectionHeader`, `ContactPanel`, `TimelineItem`, `LanguageBar`, `NavBar`
- `components/overlay/` — `Lightbox`
- `guidelines/` — foundation specimen cards (colors, type, spacing, radius, shadow, brand dot, voice)
- `ui_kits/portfolio/` — `index.html` + `HomeScreen.jsx`, full interactive one-page recreation with working project/graphic galleries
- `assets/` — profile photo + all case-study spread images, organized by project (`vessels/`, `velocity/`, `bruquette/`, `cita/`, `graphic/`, `misc/`)

## Caveats
- No press/active state, no logo, and no icon library exist in source — noted above rather than invented.
- Fonts are Google-hosted via `@import` in `tokens/fonts.css`. Poppins (body) and JetBrains Mono (specimen labels) needed no substitution. The display font is **Michroma** (Google Fonts), swapped in at the user's request in place of the site's original Quicksand.
- The UI kit recreates the single product (the portfolio site) at one breakpoint; mobile nav drawer and responsive stacking exist in source CSS but aren't demoed interactively here.

**Ask:** tell me what feels off — wrong shadow depth, a missing hover/press detail, a component that should split differently — and I'll iterate until this matches the real site exactly.
