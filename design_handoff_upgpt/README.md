# Handoff: UpGPT Design System

## Overview

This package contains the **UpGPT Design System** — a complete set of design tokens, typography rules, component specs, and interactive HTML reference files for the UpGPT enterprise AI assistant product.

UpGPT is a retrieval-augmented AI chat interface (Perplexity / ChatGPT style) designed for mixed-script (English + Traditional Chinese) enterprise use. It inherits from the UpDay Vuetify UI library and re-skins it with a warm cream canvas, a cyan-blue brand accent, and a clean sidebar-plus-thread layout.

---

## About the Design Files

The files in this bundle are **design references created in HTML** — interactive component sheets showing intended look, states, and behavior. They are **not** production code to copy directly.

The task is to **recreate these designs in your target codebase** (Vue + Vuetify, React, etc.) using its established patterns, component libraries, and conventions. Use `colors_and_type.css` as your token source and the `preview/` HTML files as the visual specification for each component.

## Fidelity

All reference files are **high-fidelity**: exact colors, typography, spacing, border radii, shadows, and interaction states are documented. Developers should implement pixel-accurately using the codebase's existing framework.

---

## File Structure

```
design_handoff_upgpt/
├── README.md                    ← this file
├── UpGPT Design System.html     ← master browser: open this to browse all sections
├── colors_and_type.css          ← ALL design tokens as CSS custom properties
├── fonts/
│   ├── SegoeUI-Bold.ttf         ← Segoe UI 700
│   └── SegoeUI-Black.ttf        ← Segoe UI 900
├── assets/
│   ├── upgpt-logo.svg           ← primary wordmark (SVG)
│   └── upgpt-logo.png           ← raster fallback
└── preview/
    ├── logo.html                ← Logo usage
    ├── colors-primary.html      ← Primary & Portal Blue scales
    ├── colors-neutrals.html     ← Grey ramp
    ├── colors-semantic.html     ← Green / Yellow / Red / Purple
    ├── type-families.html       ← Font family showcase
    ├── type-display.html        ← H1–H5 heading scale
    ├── type-body.html           ← P1, P2, P3 body/assistive text
    ├── spacing.html             ← 8-step spacing ramp
    ├── radii.html               ← Border radius scale
    ├── shadows.html             ← Named shadow tokens
    ├── buttons.html             ← Button variants × states × sizes
    ├── inputs.html              ← Input components × states
    ├── chips-badges.html        ← Chips and badges
    ├── cards.html               ← Card surfaces
    ├── icons.html               ← Icon set
    └── icons-data.js            ← Icon data (Material Symbols names + SVGs)
```

> **Start here:** Open `UpGPT Design System.html` in a browser. It provides a sidebar-navigated view of every section with live previews.

---

## Design Tokens

All tokens live in `colors_and_type.css` as CSS custom properties on `:root`. Reference them directly in your implementation. Key values are reproduced below.

### Primary Brand Colors

| Token | Value | Usage |
|---|---|---|
| `--blue-500` / `--primary` | `#14C6DE` | Primary brand — buttons, focus, selected states |
| `--blue-600` / `--primary-hover` | `#07B2D3` | Hover state |
| `--blue-700` / `--primary-active` | `#1095AF` | Active/press state |
| `--blue-100` / `--primary-tint` | `#E9F3F8` | Hover background tint |
| `--blue-200` / `--primary-weak` | `#D6F7FF` | Selected state background |
| `--portal-500` | `#04608B` | Text links (default) |
| `--portal-400` | `#0EACF6` | Text links (hover) |

### Neutral / Grey

| Token | Value |
|---|---|
| `--grey-0` / `--white` | `#FFFFFF` |
| `--grey-100` | `#F4F4F4` |
| `--grey-200` | `#E8E8E8` |
| `--grey-300` | `#CCCCCC` |
| `--grey-400` | `#999999` |
| `--grey-500` | `#888888` |
| `--grey-600` | `#666666` |
| `--grey-700` | `#555555` |
| `--grey-800` | `#444444` |
| `--grey-900` | `#222222` |

### Semantic Colors

| Token | Value | Usage |
|---|---|---|
| `--green-400` / `--success` | `#34C759` | Success |
| `--yellow-300` / `--warning` | `#AA9100` | Warning |
| `--red-400` / `--danger` | `#ED4242` | Error / Danger |
| `--purple-400` | `#AF5BE6` | Info / tag accent |

### Surfaces

| Token | Value | Usage |
|---|---|---|
| `--bg-canvas` | `#FCFBF7` | App canvas (warm cream) |
| `--bg-sidebar` | `#F3F3EE` | Sidebar background |
| `--bg-surface` | `#FFFFFF` | Cards, panels |
| `--bg-muted` | `#F4F4F4` | Disabled fields, muted rows |
| `--bg-hover` | `rgba(20,198,222,0.08)` | Hover tint on list items |
| `--bg-selected` | `#D6F7FF` | Selected row/item |

### Text Colors

| Token | Value | Usage |
|---|---|---|
| `--fg-1` | `#000000` | Primary / headings |
| `--fg-2` | `#444444` | Body text |
| `--fg-3` | `#666666` | Secondary / labels |
| `--fg-4` | `#888888` | Muted / placeholder |
| `--fg-disabled` | `#CCCCCC` | Disabled text |
| `--fg-inverse` | `#FFFFFF` | Text on dark/colored bg |

### Borders

| Token | Value | Usage |
|---|---|---|
| `--border-default` | `#CCCCCC` | Inputs, buttons |
| `--border-subtle` | `#E8E8E8` | Cards, dividers |
| `--border-muted` | `#F4F4F4` | Very quiet separators |
| `--border-focus` | `#14C6DE` | Focus ring |

---

## Typography

### Font Families

| Role | Family | Fallback |
|---|---|---|
| UI / Headings / Body (EN) | **Segoe UI** (local TTF provided) | system-ui, -apple-system, BlinkMacSystemFont |
| Traditional Chinese (TC) | **Noto Sans TC** (Google Fonts) | Segoe UI |
| Data / Forms / Numbers | **Roboto** (Google Fonts) | Segoe UI |
| Code | `ui-monospace`, SF Mono, Menlo, Consolas | — |

Declare Segoe UI via `@font-face` from the `fonts/` folder. Use `--font-ui`, `--font-body`, `--font-display`, `--font-tc`, `--font-number`, `--font-mono` tokens.

### Display Scale (Headings)

All headings: Segoe UI · weight **700** · line-height **160%** · tracking **0.5px**

| Level | Size | TC Weight |
|---|---|---|
| H1 | 36px | 700 |
| H2 | 28px | 700 |
| H3 | 20px | 700 |
| H4 | 18px | 700 |
| H5 | 16px | 700 |

### Body Scale

| Level | Name | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| P1 | Content | 14px | 400 | 160% | 0.5px |
| P2 | Assistive Text | 12px | 400 | 150% | 0.5px |
| P3 | Assistive Text – Small | 11px | 400 | 150% | 0.5px |

---

## Spacing

6-step ramp. Never use ad-hoc values — snap to the ramp.

| Token | Value | Usage |
|---|---|---|
| `--space-1` | 4px | Micro gaps |
| `--space-2` | 8px | Tight gaps, icon margins |
| `--space-3` | 16px | Default inner padding |
| `--space-4` | 24px | Card padding |
| `--space-5` | 36px | Section gaps |
| `--space-6` | 40px | Large vertical rhythm |
| `--space-7` | 48px | Section breaks |

---

## Border Radii

| Token | Value | Usage |
|---|---|---|
| `--radius-none` | 0px | Tables, flush elements |
| `--radius-sm` | 4px | Buttons, inputs, chips |
| `--radius-md` | 8px | Panels, drawers |
| `--radius-lg` | 16px | Large cards |
| `--radius-xl` | 32px | Modals |
| `--radius-round` / `--radius-pill` | 999px | Pills, avatars, toggles |

---

## Shadows

| Token | Value | Usage |
|---|---|---|
| `--shadow-center` | `0 0 10px 0 rgba(0,0,0,0.3)` | Dialogs, modals, active menus |
| `--shadow-card-hover` | `0 2px 8px 0 rgba(0,0,0,0.12)` | Card hover lift |
| `--shadow-card-active` | `0 1px 2px 0 rgba(0,0,0,0.18)` | Card press |
| `--shadow-down` | `0 4px 10px 0 rgba(0,0,0,0.18)` | Dropdowns, tooltips below |
| `--shadow-up` | `0 -4px 10px 0 rgba(0,0,0,0.18)` | Popovers above |
| `--shadow-left` | `-4px 0 10px 0 rgba(0,0,0,0.18)` | Right-side drawers |
| `--shadow-right` | `4px 0 10px 0 rgba(0,0,0,0.18)` | Left-side drawers |

Elevation is subtle — avoid heavy consumer-app shadows.

---

## Components

### Buttons

See `preview/buttons.html`. Three variants × two styles × two sizes:

**Variants:** Primary Blue · Error Red · Grey (outline-only)  
**Styles:** Filled · Outline  
**Sizes:** M (32px height, 13px) · S (26px height, 12px)

Key specs:
- `border-radius: 4px`
- `font-weight: 600`, `letter-spacing: 0.3px`
- Primary filled: `background: #14C6DE`, white text
- Hover: one step darker (`#07B2D3`); Active: `#1095AF`
- Disabled: `#B5ECF4` background (filled) or `#B5ECF4` border (outline)
- Icon-only buttons: 32×32px (M) or 26×26px (S)

### Inputs

See `preview/inputs.html`. Full matrix of states × input types.

**Types:** Text · Password · Search · Number · Textarea · Select · Prefix/Suffix group · Checkbox · Radio · Toggle

**States:** Default · Focus · Adornment · Error · Disabled

Key specs:
- Height: **32px** (single-line), Textarea: **64px** min
- `border: 1px solid #CCC`, `border-radius: 4px`
- Font: Segoe UI 12px / 400
- Placeholder: `#AAA`
- Focus: `border-color: #14C6DE`, `box-shadow: 0 0 0 2px rgba(20,198,222,.12)`, `background: #FAFFFF`
- Error: `border-color: #ED4242`, helper text `#ED4242` at 10px
- Disabled: `background: #F4F4F4`, `color: #CCC`, `border-color: #E8E8E8`
- Checkbox/Radio size: **16×16px**, checked fill: `#14C6DE`
- Toggle: 36×20px pill, on: `#14C6DE`, off: `#CCC`, thumb: white 16px circle

### Cards

See `preview/cards.html`.
- Background: `#FFFFFF`
- Border: `1px solid #E8E8E8`
- Radius: `5px`
- No shadow at rest; hover: `--shadow-card-hover`
- Inner padding: 16–24px

### Chips & Badges

See `preview/chips-badges.html`.
- Chips: `border-radius: 999px`, height 24–28px
- Badges: small rounded pill, right-anchored on parent element

---

## Interaction States

| State | Spec |
|---|---|
| Hover | Background tints toward `blue-100`; text stays; buttons step one shade darker |
| Active/Press | One further step darker (`blue-700`) |
| Focus | `1px solid #14C6DE` border + subtle `rgba(20,198,222,.12)` ring |
| Disabled | Text and border fall to `#CCCCCC`; no opacity reduction |
| Selected | `#D6F7FF` background with `blue-500` stroke or left border |

---

## Animation

- Duration: **150–200ms**, `ease-out`
- Hover: color/background shift only — no scale or shadow animation
- Press: darken one ramp step
- Drawers: slide from edge with matching directional shadow
- Skeleton loaders: muted grey sweep shimmer
- **No bounce, no spring, no gradient backgrounds**

---

## Layout (UpGPT App)

| Zone | Spec |
|---|---|
| Left sidebar | Fixed 240px, `background: #F3F3EE` |
| Main content | Centered 800px max-width thread column |
| Right drawer | 400px, slides in, `shadow-left` |
| Top header | 60px, `background: #FFFFFF`, `border-bottom: 1px solid #E8E8E8` |

---

## Iconography

- Primary set: **Material Symbols Outlined** (Google Fonts CDN)
- Product icons: custom SVGs in `assets/icons/` — flat-filled with `#14C6DE`
- Sizes: XS 12 / S 16 / M 20 / L 24 / XL 28 / 2XL 36px
- **No emoji** anywhere in the UI

---

## Voice & Copy Rules

- **Sentence-case** everywhere (not ALL CAPS, not Title Case for all words)
- **No emoji** in UI
- Labels name the action or object: `New Thread`, `Add knowledge`, `References`
- Error messages: lowercase sentence, inline below field — `"invalid email"` not `"Please enter a valid email address."`
- Empty states: `No data` · `No references yet` · `No related image`
- Confirmations: past tense — `Saved`, `Copied`, `Removed`
- Numbers in **Roboto**; always in a badge or count-with-label

---

## Assets

| File | Usage |
|---|---|
| `assets/upgpt-logo.svg` | Primary wordmark — use this |
| `assets/upgpt-logo.png` | Raster fallback |
| `fonts/SegoeUI-Bold.ttf` | Segoe UI weight 700 |
| `fonts/SegoeUI-Black.ttf` | Segoe UI weight 900 |

Noto Sans TC and Roboto are loaded from Google Fonts CDN — no local files needed.

---

## Quick-Start CSS

```css
/* 1. Load local fonts */
@font-face {
  font-family: "Segoe UI";
  src: url("fonts/SegoeUI-Bold.ttf") format("truetype");
  font-weight: 700;
}
@font-face {
  font-family: "Segoe UI";
  src: url("fonts/SegoeUI-Black.ttf") format("truetype");
  font-weight: 900;
}

/* 2. Import from Google Fonts */
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Roboto:wght@400;500;700&display=swap");

/* 3. Import all tokens */
@import "colors_and_type.css";

/* 4. Base */
html {
  font-family: var(--font-ui);
  background: var(--bg-canvas);
  color: var(--fg-2);
}
```
