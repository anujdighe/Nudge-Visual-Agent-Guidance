# Nudge v11.8 — Visual Agent Guidance (Chrome MV3)

Minimal floating Cobalt orb & visual CSS inspector for Chrome & Edge (Manifest V3) with Figma-style `C`-key comments, Figma-style Gradient Panel & On-Canvas Gradient Handles, Flex reordering & duplication, Site Tokens, CSP-safe Google Font preview, Dev Panel error/network replay, 2-option screenshot capture (`Visible Viewport` + `Crop Area`), sensitive-data redaction, and clean Markdown handoff for AI coding agents.

## Install in Chrome / Edge (Unpacked)
1. Unzip `nudge-v11.8-chrome.zip` to a local folder.
2. Open `chrome://extensions` (or `edge://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.
4. Click the Nudge toolbar icon or press `Alt+Shift+A` on any page.

## Highlights (v11.8)
- **v11.5 DialKit-Style Sound Volume Slider**: Scrubbable horizontal volume slider (`#nd-setting-volume-row`, default `70%`, hidden when Sound is OFF) inside Settings with pointer drag, keyboard arrows, `nudgeSoundVolume` persistence, and live Web Audio gain scaling.
- **v11.5 Tailwind v4 / Modern CSS Extractor Fixes**: Recursively unwraps `@layer`, `@supports`, `@media (hover: hover)`/`(pointer: fine)`, and CSS Nesting (`&`); resolves nested & chained `var(--raise-lifted, var(--raise-shadow))` tokens up to 4 hops across pseudo-elements, subtree, ancestors, and stylesheets; supports `:is()`/`:where()`/`:has()`, `[data-loading]`/`[data-pending]`/`[data-disabled]`, escaped Tailwind classes, and wildcard `[data-disabled]` noise collapsing.
- **v11.3 Full-Fidelity All-States Standalone Component Copy**: Copies complete HTML + CSS with all interactive/component states (`:hover`, `:active`, `:focus-visible`, `:disabled`, `:checked`, `[aria-checked]`, `[data-state]`, `.is-loading`), pseudo-elements (`::before`/`::after`/`::placeholder`), descendant & sibling combinators, `transition`/`animation` properties, referenced `@keyframes` (+ WAAPI fallback), scoped `:root` CSS variables, cross-origin stylesheet prefetching, and a tiny vanilla `<script>` toggle for ARIA/data-state switches.
- **v11.2 Quick Pill Polish & Toggle `Checked` State Preview**: Lucide `copy-plus` icon for Duplicate (`⇧D`), compact auto-hugging neutral `#nd-pill-states-btn` (`Focus Ring` label, zero blue accent), and full `Checked` state preview/restore for switches, checkboxes, and radios (`:checked`, `[aria-checked="true"]`, `[data-state="checked"|"on"]`) plus cross-origin stylesheet reading (`NUDGE_FETCH_STYLESHEET`).
- **Figma-Style Gradient Panel (`#nd-cp-grad-panel`)**: Recessed drag-scrubbable angle pill, **Flip Gradient** (`100 - pos`), **Rotate +45°**, `26px` Canvas 2D gradient bar with `18px × 18px` square-frame stop handles (Cobalt `#2563EB` active ring), click-to-insert stops, and an editable `Stops` list (`%`, swatch + `#HEX` + alpha, and `−` remove).
- **On-Canvas Gradient Manipulator (`#nd-grad-overlay`)**: Live SVG connecting line and draggable square color-swatch handles directly over the inspected element in Linear & Radial modes—drag endpoints to rotate and spread/contract stops in 2D, drag middle stops along the line, with automatic scroll/resize repositioning.
- **Zero Native `<select>` Elements & Aligned Sidebar Rows**: Every dropdown uses `#nd-select-menu` and every stepper pair aligns cleanly on a `178px` `.nd-row-ctrl-pair` grid.
- **2-Option Capture Menu**: Click Capture for `Visible Viewport` (`S`) or `Crop Area` with DPI-accurate Canvas 2D cropping.
- **Standalone HTML+CSS Copy & 1-Click `Copy SVG`**: Copy clean, deduplicated HTML+CSS components (up to 500 nodes, `::before`/`::after`, `fixed`/`sticky` normalized) and `currentColor`-resolved SVGs from the Quick Pill or Sidebar `Code` tab.
- **CSS State Cycling, Verify Loop & Inline WCAG/Token Badges**: Preview `Hover`/`Focus`/`Active`/`Disabled` states, verify pinned annotations (`✓ Applied` / `○ Pending` / `✕ Missing`) in the Comments Drawer, and inspect live WCAG contrast + 1-click `≈ --token` pills directly in the Sidebar.

## What's New in v11.8.0
- **1-Click Left / Right Sidebar Dock Flip (`#nd-sb-side-btn`)**: Flip the Inspector Sidebar between right-docked and left-docked (`.nd-sidebar.is-left`) in one click from the Sidebar header (`panelLeft` / `panelRight` Lucide icons), persisted via `nudgeSidebarSide` (`storage.local` + `localStorage`), synced to child iframes via `SYNC_STATE`, with mirrored edge resizing and smart rightward popup positioning for Color Picker, Font Picker, Select Menu, and Token Autofill.

## What's New in v11.7.0
- **Bulletproof Cross-Origin & Dynamic Iframe Penetration**: Moved `"<all_urls>"` into `host_permissions`, added `"webNavigation"` permission, replaced `allFrames` / invalid `matchOriginAsFallback` with per-frame `webNavigation.getAllFrames()` + `Promise.allSettled` injection, added `webNavigation.onCompleted` dynamic subframe auto-reinjection + `NUDGE_REINJECT_FRAMES` (`sendResponse` + `return true`), upgraded `NUDGE_RELAY_TO_CHILDREN` to explicit per-`frameId` delivery, and guarded `IS_CHILD_FRAME` re-injection to send `CHILD_HELLO` instead of toggling off.

## What's New in v11.6.0
- **3-Zone Sidebar Code Tab Redesign**: Replaced the cramped top bar and flat VS Code underline tabs with a spacious 3-zone hierarchy—readable selector + calm `6px`-dot Fidelity status badge, concentric segmented file switcher (`9px` outer / `6px` inner / `3px` padding, zero CSS gradients), and an inset code card with active-filename toolbar, compact icon-only SVG copy (`#nd-copy-svg-btn`), secondary `"Copy"` (`#nd-code-copy-tab-btn`), and one elevated primary `"Copy All"` (`#nd-code-copy-all-btn`) above a `<pre>` with `overscroll-behavior: contain`.
- **Calibrated Web Audio Gain**: Tuned `playSound()` with a `3.2×` master boost, perceptual `Math.pow(vol, 1.4)` curve, `0.65` clamp, and `DynamicsCompressorNode` soft limiter so cues at default `70%` sound crisp and system-matched with zero clipping.

## What's New in v11.5.0
- **VS Code-Style File Sub-Tabs & Fidelity Indicator (Sidebar Code Tab)**: Split standalone component preview into compact **`HTML`** (`component.html`), **`CSS`** (`styles.css`), **`States`** (`states.css`), **`Tokens`** (`tokens.css`), and **`JS`** (`toggle.js`, auto-hidden when unused) sub-tabs with **Copy Tab** and **Copy All** actions plus a live **`Fidelity` / `Approx` / `Raster`** badge.
- **Tier-1–4 Standalone Component Copy Upgrades**:
  - Runtime `CSS.registerProperty` and `document.fonts` bridge hooks (`page-bridge.js` -> `tokens.css`).
  - Automatic `isolation: isolate` on `.nd-c0` for negative `z-index` / positioned pseudo-elements plus a minimal box-sizing/button reset.
  - `@property`, `@font-face` extraction with relative `url(...)` absolutization, `img.currentSrc` preservation, and `<svg><use href="#id">` symbol inlining into hidden `<defs>`.
  - Shadow DOM (`rootEl.getRootNode()`, descendant `shadowRoot`) and `adoptedStyleSheets` stylesheet traversal.
  - `@starting-style`, `@container`, `prefers-color-scheme`, `prefers-reduced-motion`, `[data-theme]` preservation, and explicit `/* MISSING: --x */` diagnostics in `:root`.
  - Dynamic `width: fit-content` sizing for text-driven buttons/links, `lang` preservation, and i18n/platform CSS capture (`direction`, `writing-mode`, `user-select`, `-webkit-font-smoothing`, `font-variant-numeric`, `font-feature-settings`, `color-scheme`, `overflow-wrap`, `text-overflow`).
- **State-Leak & Relay Hardening**: Eliminated stale `Remove` intent leakage on Sidebar **Pin Tweaks**, added cross-element tweak ownership guards in `savePopover()`, completed iframe `UPDATE_ANNOTATION` relay (`comment`, `intent`, `tweaks`, `beforeComputed`), and ensured `deleteAnnotation()` fully clears `tweakSession` and state preview.
