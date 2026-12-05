---
name: Thiago da Silva — Developer Portfolio
description: Warm paper, amber marker and ink-blue detail for a full stack developer who ships real systems.
colors:
  ink: "#231f16"
  amber-link: "#8a5a00"
  paper: "#faf6ec"
  card-paper: "#fffdf7"
  kraft-line: "#bfb18b"
  kraft-line-strong: "#8f8365"
  graphite-muted: "#5e5642"
  marker-amber: "#f2b01e"
  ink-blue: "#1e4a7a"
  dark-ink: "#f3eedf"
  dark-amber-link: "#f2c25a"
  dark-paper: "#0e1621"
  dark-card: "#152030"
  dark-line: "#2b3c52"
  dark-line-strong: "#4a6080"
  dark-muted: "#aab4c1"
  dark-marker: "#f2b01e"
  dark-ink-blue: "#8db4e0"
  hc-black: "#000000"
  hc-white: "#ffffff"
  hc-yellow: "#ffff00"
typography:
  display:
    fontFamily: "Syne Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(44px, 6vw, 84px)"
    lineHeight: 1.15
  headline:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "35px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "DM Mono, Courier New, monospace"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.05em"
rounded:
  tag: "4px"
  button: "8px"
  field: "12px"
  tile: "14px"
  card: "16px"
  pill: "9999px"
spacing:
  section-inline: "clamp(20px, 5vw, 50px)"
  section-block: "clamp(80px, 10vh, 140px)"
  section-gap: "100px"
  grid-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.marker-amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "5px 10px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.amber-link}"
    rounded: "{rounded.button}"
    padding: "5px 10px"
  project-tag:
    backgroundColor: "{colors.marker-amber}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "3px 10px"
  tech-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "0"
    padding: "3px 12px"
  card:
    backgroundColor: "{colors.card-paper}"
    rounded: "{rounded.card}"
  input:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 18px"
---

# Design System: Thiago da Silva — Developer Portfolio

## Overview

**Creative North Star: "The Workbench Ledger"**

The portfolio reads like the notebook of someone who fixes real equipment and then writes the software to track it: warm paper, a highlighter-amber marker for what matters, ink blue for technical detail, and monospace labels that recall asset tags. The work it shows (eduAssets running at a public school, tagged laptops, a Raspberry Pi with RFID) is physical and concrete, and the interface should feel the same: tactile, legible, honest, never glossy.

Density is moderate. Content leads; chrome stays quiet. Personality comes from type contrast (Syne display against DM Sans body and DM Mono labels) and from the amber marker used sparingly, not from extra colour or decoration.

The three themes (light, dark, high contrast) are part of the identity, not variants of it. Every visual decision must hold in all three.

**Key Characteristics:**
- Warm paper surfaces with a single amber accent and an ink-blue secondary for technical detail.
- Syne for display moments, DM Sans for everything read, DM Mono for labels, numbers and tags.
- Thin kraft-coloured borders define surfaces; shadows are soft and appear mostly on hover.
- Monospace "asset tag" details: project numbers, tech chips with an ink-blue left rule, uppercase category tags.

## Colors

The palette is locked. It is the owner's identity and cannot change.

### Primary
- **Marker Amber** (light and dark `#f2b01e`, HC `#ffff00`): fill for the primary button, category tags and the short bar under section titles. Text on it is always `--on-fill`.
- **Amber Link** (light `#8a5a00`, dark `#f2c25a`, HC `#ffff00`): links, outline buttons, focus rings, stack line in the hero, numbers and small highlights.

### Secondary
- **Ink Blue** (light `#1e4a7a`, dark `#8db4e0`, HC `#ffffff`): technical detail only. Skill glyphs, the left rule on tech chips, the icon wells on experience cards.

### Neutral
- **Ink** (light `#231f16`, dark `#f3eedf`, HC `#ffffff`): headings and body text.
- **Graphite Muted** (light `#5e5642`, dark `#aab4c1`, HC `#ffffff`): secondary text, descriptions, labels.
- **Paper** (light `#faf6ec`, dark ink-blue night `#0e1621`, HC `#000000`): page background.
- **Card Paper** (light `#fffdf7`, dark `#152030`, HC `#000000`): cards, inputs, tiles.
- **Kraft Line** (light `#bfb18b`, dark `#2b3c52`, HC `#ffffff`): default borders and section dividers.
- **Kraft Line Strong** (light `#8f8365`, dark `#4a6080`, HC `#ffffff`): input borders and stronger separators.

Feedback colours (success, error, character counter) live in `src/shared/styles/tokens.css` and are functional, not decorative.

### Named Rules
**The Locked Palette Rule.** The tokens in `src/shared/styles/tokens.css` are final in all three themes. The dark theme is "ink-blue night" (chosen 2026-12-05): the light theme's ink blue becomes the ground, while paper text and amber stay. No new hues. Variations are allowed only when derived from a token: alpha (`bg-link/8`), `color-mix()` with another token, or gradients between tokens.

**The Marker Rule.** Marker Amber is a highlighter, not a paint bucket. One filled amber element per viewport region (a primary button, a tag, a title bar). Large amber areas are off-limits.

**The Theme Parity Rule.** Every change is checked in light, dark and high contrast. In high contrast, decoration drops away: shadows and gradients become transparent, borders become white, and the accent becomes yellow.

## Typography

**Display Font:** Syne Variable (with DM Sans Variable, system-ui)
**Body Font:** DM Sans Variable (with system-ui, sans-serif)
**Label/Mono Font:** DM Mono 400/500 (with Courier New)

**Character:** Syne gives the name and project titles a wide, slightly architectural voice; DM Sans keeps reading easy; DM Mono turns metadata into something that looks catalogued.

### Hierarchy
- **Display** (Syne, `clamp(44px, 6vw, 84px)`, line-height 1.15): the hero name and the project page title. Nowhere else today.
- **Headline** (DM Sans 600, 35px, line-height 1.15, -0.02em): section titles, centred, with a 48 × 3px amber bar underneath.
- **Title** (DM Sans 600, 19–28px by card weight): project card titles (28 / 22 / 19px for featured / secondary / compact), experience titles.
- **Body** (DM Sans 500, 13.5–17.6px, line-height 1.6–1.8): descriptions and article text. Article column is about 600px.
- **Label** (DM Mono 12–15px, 0.04–0.05em tracking; uppercase for tags): hero stack line, project numbers, category tags, tech chips, date ranges.

### Named Rules
**The Three Voices Rule.** Syne speaks, DM Sans explains, DM Mono labels. Do not set body copy in Syne or headings in DM Mono.

## Layout

The body is capped at 1400px and centred; `html` carries the page background so wide screens stay covered. Sections use `clamp(20px, 5vw, 50px)` inline padding, a top border, `clamp(80px, 10vh, 140px)` block padding and 100px bottom margin. Section titles are centred.

The hero fills the first viewport (`calc(100vh - 110px)`) with a single centred column (max 780px). Projects use a `1.4fr 1fr` row (featured + secondary) followed by a two-column row of compact cards, collapsing to one column at 1024px and below. Skills use a tile grid (3–5 columns by width). About is two columns (bio left, education/experience cards right) followed by the full-width current-role card. Contact is a single centred column of about 560px. Project pages are a single column of about 600px under a full-width cover.

Breakpoints in use: 360, 480, 600, 640, 740, 768, 850, 1024, 1200 and 1400px (Tailwind variants `bpNNN` / `max-bpNNN` in `src/app/styles/app.css`).

## Elevation & Depth

Mostly flat with tonal layering: paper page, card-paper surfaces, kraft borders. Shadows are warm (tinted with the link or text token) and soft. They appear at rest only on the featured project card and the pill navigation; everywhere else they are a hover response paired with a small lift (`translateY(-4px to -6px)`). In high contrast every shadow token is transparent.

### Shadow Vocabulary
- **Rest, featured** (`0 8px 24px var(--shadow-dark-md)`): featured project card.
- **Hover, lifted** (`0 12px 32px var(--shadow-dark-md)`): featured card on hover.
- **Hover, amber glow** (`0 10px 30px color-mix(in srgb, var(--link-color) 12%, transparent), 0 2px 8px color-mix(in srgb, var(--link-color) 8%, transparent)`): skill tiles and social icons.
- **Button lift** (`0 8px 24px var(--shadow-link-sm)` / `--shadow-link-md`): buttons on hover.
- **Focus halo** (`0 0 0 3px var(--shadow-link-focus)`): inputs on focus.

### Named Rules
**The Earned Shadow Rule.** Surfaces are flat at rest. A shadow appears in response to state (hover, focus, elevation of the navigation), except on the single featured card.

## Shapes

Soft, friendly corners on containers (16px cards, 14px tiles, 12px inputs, 8px buttons), full pills for the navigation and icon buttons, and deliberately square, tag-like chips: category tags at 4px, tech chips with square corners and a 2px ink-blue left rule. Borders are 1–1.5px; the learning ("evolving") skill uses a dashed border.

## Components

### Buttons
- **Shape:** gently rounded (8px).
- **Primary:** Marker Amber fill, `--on-fill` text, 2px matching border, icon + label.
- **Outline:** transparent, 2px Amber Link border, Amber Link text.
- **Hover / Focus:** lift `-4px`, `brightness(0.9)`, warm shadow; focus uses the global 2px Amber Link outline with 3px offset.

### Chips
- **Category tag:** Marker Amber fill, DM Mono 12px uppercase, 4px radius.
- **Tech chip:** Paper fill, kraft border with a 2px ink-blue left rule, DM Mono 13px, square corners. Hover lifts 1.5px and tints amber.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** Card Paper; the featured project card's info area is tinted 6% toward Amber Link, the secondary card 4% toward Ink.
- **Shadow Strategy:** see Elevation & Depth.
- **Border:** 1px Kraft Line; featured card 1.5px Amber Link at 55%.
- **Internal Padding:** 28–40px desktop, 22–26px mobile.

### Inputs / Fields
- **Style:** 1.5px Kraft Line Strong border, Card Paper fill, 12px radius, 14px × 18px padding, DM Sans 15px. Uppercase 12px labels above.
- **Focus:** border turns Amber Link with a 3px focus halo.
- **Error / Success:** inline message with a 3px left rule in the feedback colours; live character counter shifts colour at 1000 / 1500 / 1800 characters.

### Navigation
- **Style:** floating pill (full radius, backdrop blur) with icon-only links, theme and contrast toggles, CV and language. Active toggle gets a 1.5px Amber Link ring.
- **Mobile:** hamburger button opens a side drawer. On inner pages the pill hides once the cover scrolls away and returns when the pointer reaches the top.

### Skill Tile (signature)
Square-ish tile with an ink-blue glyph in a tinted well and a 12px label. Hover lifts 5px, warms the border, and sweeps a faint amber diagonal sheen across the tile.

### Project Card (signature)
Image area (or photo carousel with dots and a play/pause control) over an info block: DM Mono order number, amber category tag, title, description, tech chips and link buttons. The whole card is a link via a stretched `::after` on the title.

## Do's and Don'ts

### Do:
- **Do** derive every new tint from a token with alpha or `color-mix()`.
- **Do** keep Syne for display moments, DM Sans for reading, DM Mono for labels and figures.
- **Do** use `font-variant-numeric: tabular-nums` (DM Mono or DM Sans tabular) for any figure that animates.
- **Do** check every change in light, dark and high contrast, at 390px and 1440px.
- **Do** run motion through `useMotion` in `src/shared/lib/motion.ts`, animate only `transform` and `opacity`, and respect `prefers-reduced-motion` and the "Pause the images" control.

### Don't:
- **Don't** add colours, fonts or copy outside the locked tokens, the three families and the locale files.
- **Don't** add inline scripts; the Content-Security-Policy is hash-based.
- **Don't** paint large surfaces in Marker Amber.
- **Don't** add shadows or gradients that survive into high-contrast mode.
