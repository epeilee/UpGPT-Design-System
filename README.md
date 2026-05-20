# UpGPT Design System

UpGPT is an **enterprise AI assistant** built in the style of Perplexity / ChatGPT — a threaded chat interface with retrieval-augmented answers, a Knowledge Base, custom Agents, and rich references (inline citations, related images, web cards). It's designed for mixed-script content (English + Traditional Chinese) and feels distinctly *corporate-trustworthy* rather than playful.

The system descends from UpDay — a broader enterprise Vuetify-based UI library — so components inherit that library's conservative typography, tight grids, and Material-leaning interactions. UpGPT re-skins the UpDay shell with a **warm cream canvas**, a **cyan-blue brand accent**, and a **clean sidebar-plus-thread** layout.

> **UpGPT primary:** `#14C6DE` (Cyan-Blue) · **Canvas:** `#FCFBF7` (warm cream) · **Sidebar:** `#F3F3EE`
> **UpAgent primary:** `#4694B5` (Steel Blue) · **Canvas:** `#FAFEFF` · **Sidebar:** `#EFF9FB`
> **Type:** Segoe UI Regular/Bold/Black (EN) · Noto Sans TC (TC fallback) · Roboto (data/forms)

---

## Sources

- **Figma file** — `UI library.fig` (mounted as a virtual filesystem):
  - `/UpDay-UI-Guide` — 38 frames — the master design-system doc (palette, spacing, shadow, fonts, buttons, chips, inputs, sidebar, tabs, toasts, tooltip, drawer, dialog, etc.)
  - `/Vuetify` — 33 frames — Vuetify-style primitives (`v-btn`, `v-chip`, `v-text-field`, `v-badge`, etc.)
  - `/Draft` — 74 frames — the UpGPT product (landing, thread, references drawer, knowledge base, agent picker, profile, etc.)
- **Uploads:** `UpGPT Logo.svg` / `UpGPT Logo.png` · `UpAgent Logo.png` · `segoeuib.ttf` · `seguibl.ttf` · `segoeui.ttf` (Regular)

---

## CONTENT FUNDAMENTALS

**Voice & tone**
- **Direct and assistive.** UpGPT speaks to the user as a capable colleague — not cute, not apologetic. Example of the landing prompt: *"What can I help you with?"* (never "Hi there! 👋").
- **Product-literal labels.** UI copy names the action or the thing: `New Thread`, `References`, `Related Images`, `Search images by image`, `Knowledge`, `Agents`. No clever verbs.
- **Mixed bilingual.** English UI chrome sits alongside Traditional Chinese user-generated content. Examples from the product:
  - *"圖書館"* (sidebar header for Knowledge library)
  - *"給我 iPhone 16 的規格及售價"* (a sample thread prompt)
  - *"多用於每個頁面的主要搜尋條件"* (a form helper line)
- **Sentence-case everywhere.** Buttons like `New Thread`, `Add knowledge`, section headers like `Related Images` (important nouns may cap, but never ALL CAPS).
- **You / the user.** When a state is addressed directly, it's *you*. When the system describes itself, it's neutral third-person: *"UpGPT found 7 references."* Avoid *"I"*.
- **No emoji.** No emoji anywhere — not in empty states, not in toasts, not in onboarding. Iconography carries all visual reinforcement.
- **Numbers.** Shown in Roboto, usually in a badge (`14`) or a count-with-label (`7 references`). Round figures; no decimal cruft.
- **Helper text** is short and descriptive, never instructional: *"Select one or more files"*, not *"Please select your files below."*

**Micro-copy patterns**
- Empty states: `No related image` · `No data` · `No references yet`.
- Loading: Skeleton shimmers, never spinners with text.
- Errors: Red inline text beneath the field, lowercase sentence. *"invalid email"* not *"Please enter a valid email address."*
- Confirmations: past-tense verbs. `Saved`, `Copied`, `Removed`.

---

## VISUAL FOUNDATIONS

### Color vibe
Warm, calm, slightly **cream-tinted**. The canvas is `#FCFBF7` — not pure white — which reads softer and less clinical than a typical SaaS surface. Cyan-blue (`#14C6DE`) is used sparingly as the **only** primary accent — on buttons, focus borders, selected thread rows, the logo's "earth" glyph, and in tabbed selections. Deeper `#04608B` (Portal Blue) is reserved for text links. Semantic colors (green, yellow, red, purple) are used only for status — never decoratively.

### Typography
- **EN uses Segoe UI** — all UI chrome, headings, and body. Headings H1–H5 are all **weight 700**.
- **TC uses Noto Sans TC** — declared as the second family in every stack so CJK codepoints render in Noto while Latin stays in Segoe.
- **Body & "Content" text is 16px** (both Important/600 and Regular/400).
- **Tracking is 0.5px** across the whole system — a UpDay-guide rule. Line-height is **1.6** ("160%") for nearly everything.
- Large display (36/28) is restricted to hero moments — the landing prompt, thread titles in H2 mode.

### Spacing
A **6-step ramp**: 8 / 16 / 24 / 36 / 40 / 48. Cards use 16-24 inside; sections use 36-48 between. No ad-hoc spacing — everything snaps to the ramp.

### Borders & radii
- **Default radius is 4-5px.** Cards `5px`, buttons `4px`, panels `8px`.
- Chips/pills are `36px` (fully rounded).
- Avatar/dot badges are circular.
- Border colors come straight from the grey ramp — `#CCCCCC` for strong strokes (buttons, inputs), `#E8E8E8` for dividers, `#F4F4F4` for very-quiet separators.
- Focus rings: **1px solid `#14C6DE`** (the primary).

### Shadows
Six named shadows, documented in the Shadow section:
- `shadow-center` — `0 0 10px rgba(0,0,0,0.3)` — dialogs, modals, active menus.
- `shadow-card-hover` / `shadow-card-active` — restrained lift on cards.
- `shadow-down` / `shadow-up` / `shadow-left` / `shadow-right` — directional, for drawers and popovers that slide in from an edge.

Elevation is **subtle** — never the puffy drop-shadow of a modern consumer app.

### Backgrounds & imagery
- **Canvas** is the warm cream (`#FCFBF7`).
- **Sidebars** are `#F3F3EE` — one shade warmer than the canvas.
- **Cards** are pure white (`#FFFFFF`) with a thin grey border — they "punch up" from the cream.
- **Imagery** in thread answers is full-color product/editorial photography (iPhones, landscapes, articles). No illustration. No gradients. No textures. No grain. The brand logo uses a small **yellow "page-fold"** detail as its only playful moment.
- **No gradients** anywhere in chrome. Color is always flat.

### Animation & motion
- **Short and functional.** 150-200 ms ease-out for opacity/translate. Nothing bounces.
- Hover states are typically **a color shift or a subtle background tint** (`rgba(20,198,222,0.08)`), **not** a scale or shadow.
- Press states **darken** the background (move one step darker on the grey/blue ramp).
- Drawers slide from the right with the corresponding `shadow-left` attached.
- Skeleton shimmers use a muted grey→light-grey sweep.

### Interaction states
- **Hover:** background tints toward `blue-100` for primary surfaces; text stays. Buttons move from `blue-500` → `blue-600`.
- **Active/press:** one step darker again (`blue-700`).
- **Focus:** 1px solid primary border + a subtle `blue-100` fill.
- **Disabled:** text and border both fall to `grey-300` (`#CCCCCC`); no reduced opacity.
- **Selected:** `blue-200` background with a `blue-400` left border or a surrounding `blue-500` stroke.

### Layout
- **Fixed 240px left sidebar** (menu + threads) on every signed-in screen.
- **Conversation column** is a centered 800px max-width stream, aligned to the viewport center, not the content area — giving it space when the right drawer is open.
- **Right drawer** is 400px, slides in for References / Images / Details, with a tab bar at top.
- **Header** on UpDay surfaces is 60px tall, white.

### Transparency / blur
- No translucency or backdrop-blur effects anywhere in chrome.
- The one exception: a `rgba(0,0,0,0.1)` multiply dim over the canvas when a dialog is open.

### Cards
White surface, 1px `grey-200` border, `radius-md` (5px), no shadow at rest. Hover adds `shadow-card-hover`. Content inside uses 16-24px padding.

### Iconography
See **ICONOGRAPHY** below.

---

## ICONOGRAPHY

UpGPT / UpDay does **not** ship its own icon font. Figma mixes three sources:

1. **Material Icons** (regular, 24px) — the most-used set in chrome (account_circle, menu, crop_square, add, close, check, arrow, search).
2. **Phosphor / Lucide / Tabler** cameo icons — via named SVGs in the Figma file (`LucideBookOpen`, `MdiFolderUpload`, `PhNote`, `TablerTable`, `RiTeamLine`).
3. **Hand-drawn product glyphs** — the custom "earth", "Knowledge-round", "Agents", "Library", "Channel" icons that represent UpGPT-specific concepts. These are **flat-filled with primary cyan** and live in `assets/icons/`.

**In this design system:**
- We link **Material Symbols Outlined** from Google Fonts CDN as the default UI icon set. It covers the Material coverage natively and the Lucide overlaps acceptably.
- Custom product icons from the Figma file are **copied as SVG** into `assets/icons/` and referenced by filename.
- **Emoji are not used.** Unicode characters are not used as icons (no `✓`, no `×`).
- Icon sizes follow the UpDay ladder: **XS 12 / S 16 / M 20 / L 24 / XL 28 / 2XL 36**.

> **Substitution flagged:** Not every Figma icon was copied programmatically (the Figma VFS exposed some as pseudocode-only Vector paths). If you spot a missing glyph in a generated artifact, please drop the SVG into `assets/icons/` and we'll wire it up. Material Symbols is the fallback.

---

## PRODUCTS

### 1. UpGPT (AI thread app) — *the primary product*
A retrieval-augmented AI assistant with threads, a knowledge library, and custom agents. Surfaces:
- **Landing** — centered composer with prompt suggestions
- **Thread** — answer stream with inline references + images gallery
- **References Drawer** — right-side 400px drawer with tabs (References / Images / Related)
- **Knowledge / Library** — document management
- **Profile / Settings**

### 2. UpDay UI Library — *the underlying system*
The Vuetify-flavored design system UpGPT is built on. Components: buttons, chips, badges, inputs (text / dropdown / date / password / textarea), tabs, toasts, tooltip, dialog, drawer, breadcrumb, sidebar menu, table, skeleton, pagination, stepper.

See `ui_kits/upgpt/` for the clickable UpGPT recreation.

---

## INDEX — What's in this folder

```
README.md                    ← you are here
SKILL.md                     ← Agent-Skill wrapper (Claude Code compatible)
colors_and_type.css          ← all CSS variables + typography utilities
fonts/
  SegoeUI-Regular.ttf        ← weight 400 (Regular)
  SegoeUI-Bold.ttf           ← weight 700
  SegoeUI-Black.ttf          ← weight 900
assets/
  upgpt-logo.svg             ← UpGPT primary wordmark (use this one)
  upgpt-logo.png             ← UpGPT raster fallback
  upagent-logo.png           ← UpAgent wordmark
  icons/                     ← product-specific glyphs (SVG)
preview/                     ← Design System review pages (logo, colors, type, tokens, components)
ui_kits/
  upgpt/
    README.md
    index.html               ← clickable recreation of UpGPT
    *.jsx                    ← individual components (Sidebar, Composer, Answer, ReferencesDrawer, ...)
```
