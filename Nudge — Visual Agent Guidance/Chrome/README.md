# Nudge v11.14 — Visual Agent Guidance (Chrome MV3)

Minimal floating Cobalt orb & visual CSS inspector for Chrome & Edge (Manifest V3) with Figma-style `C`-key comments, Figma-style Gradient Panel & On-Canvas Gradient Handles, Flex reordering & duplication, Site Tokens, CSP-safe Google Font preview, Dev Panel error/network replay, 2-option screenshot capture (`Visible Viewport` + `Crop Area`), sensitive-data redaction, and clean Markdown handoff for AI coding agents.


## What's New in v11.14.0
- **OCR 2-Stage Hardening Pass (8 Verified Fixes, Zero Behavior Regressions)**:
  - **Top-Frame Reset All (`Shift+R`) -> Child Iframe Sync**: Fixed `resetAllPageTweaks()` relay payload (`action: "RESET_ALL_TWEAKS"`) and child `NUDGE_FROM_TOP` listener so `Shift+R` / Reset All reliably reverts live CSS tweaks inside embedded iframes.
  - **Child Iframe Multi-Select & Region Relay**: Preserved `multiTargets` and `region` metadata in child `ADD_ANNOTATION` relay messages so grouped and region comments inside iframes export in full to the top-frame Comments Drawer and Markdown prompt.
  - **Full Deactivation Cleanup**: Stopping Nudge (`setActive(false)`) now clears multi-select highlights and stops the `120ms` rect tracker / `ResizeObserver` in both top frames and child iframes, closing any open child Sidebar, Quick Pill, or floating popovers cleanly.
  - **Chrome MV3 / Invalidated-Context `sendMessage` & `storage` Safety**: Guarded `relayToTop`, `broadcastToChildren`, `resetAllPageTweaks`, and session storage calls against `undefined` returns or synchronous throws when an extension context is invalidated.
  - **Stuck-Drag & Zero-Width `NaN` Prevention**: Added `Escape`, `pointercancel`, and `window.blur` cancellation for Region Drag (`Ctrl+Drag`) and Flex Drag, added `pointercancel` + safe `setPointerCapture` across all drag/scrub controllers, and guarded zero-width rects in Color Picker & Opacity Slider.
  - **Null `getComputedStyle()` & Multi-Select Deselect Polish**: Guarded `getComputedStyle()` calls against `null` returns on hidden/detached nodes, closed stale Quick Pill when `Cmd/Ctrl + Click` deselects the last multi-selected element, and validated `r.ok` on both Google Fonts CSS & `.woff2` fetches in Firefox/Chrome `background.js`.

## What's New in v11.13.0
- **Inline Right-Aligned WCAG Contrast Badge**: Moved `.nd-contrast-badge` directly inside the Text Color trigger pill (`#nd-sb-color-btn` / `.dk-color-btn`), aligned to the right edge (`margin-left: auto; flex-shrink: 0; font-variant-numeric: tabular-nums`) beside the swatch and color value, with calm semantic contrast tints and live ratio updates on color pick.
- **Zero Stacked Token Sub-Rows**: Removed cluttered `.nd-token-match-pill` / `.nd-inline-meta-row` sub-rows beneath **Color**, **Fill**, and **Border**. Matched CSS variable names are appended cleanly to each button's `data-tip` (e.g. `Text Color · Matches --token-name`), while full clickable `--*` token browsing remains inside the Color Picker popover.
- **Sidebar Row Alignment & Rhythm Polish**: Unified `178px × 36px` right-column alignment across Font, Weight, Color, Fill, Border summary, Elevation, and Flex Child Order controls, tightened expanded Border row fit, and refined vertical folder rhythm across every Properties Sidebar section.

## What's New in v11.12.0
- **Expanded 5-Comment Comments Drawer**: Increased `#nd-drawer` (`max-height: min(640px, calc(100vh - 104px))`) and `#nd-drawer-list` (`max-height: min(440px, calc(100vh - 270px))`) with `overscroll-behavior: contain` so up to 5 stacked comment cards display cleanly before smooth scrolling kicks in.
- **One-Time First-Time Startup Guide Modal**: Restored `#nd-welcome-backdrop` + `#nd-welcome-modal` with the beveled **"Start Nudging"** button (`#nd-welcome-start-btn`) in Nudge's clean Framer/Linear aesthetic (zero dither strip, zero CSS gradients, concentric `14px` / `9px` geometry, 2×3 quick-start grid with accurate v11.12 shortcuts). Gated once per user via `nudge_startup_guide_v11` in `storage.local` (with `localStorage` fallback), dismissible via button, `Esc`, or backdrop click, and cleanly non-conflicting with `#nd-first-hint`.

## What's New in v11.11.0
- **Comments Drawer Redesign**: Calm Jakub Krehel `better-ui` / `better-layout` surface hierarchy with tabular count badge (`#nd-drawer-count`), unified Verify / Clear / Close action cluster, concentric `Prompt` detail segmented control, non-overlapping comment cards with quiet status dots (`Applied` / `Pending` / `Missing`), and compact metadata chips (`sourceLocation`, tweak/element counts).
- **OKLCH & HSL Color Picker Upgrade**: Added `OKLCH` to the Color Picker format switcher (`HEX` | `RGB` | `HSL` | `OKLCH`), live `oklch(...)` / `oklab(...)` / `color-mix(...)` parsing & direct CSS application, and a 10-swatch perceptual OKLCH palette (`#nd-cp-oklch-palette`).
- **Reliable First-Time Onboarding Hint**: Updated `#nd-first-hint` to storage key `nudge_first_hint_v11`, centered directly above the Dock (`bottom: 78px`) with crisp 1-line guidance and auto-dismiss on click or `×`.
- **Whole-App UI, Contrast, Concentric Geometry & Micro-Animation Pass**: Lifted dark/light muted text contrast (`#A1A1AA` / `#9CA3AF` dark, `#52525B` light), enforced concentric radii and `overscroll-behavior: contain`, and standardized GPU-only micro-animations (`--nd-ease-out`, `--nd-ease-in-out`, `--nd-ease-drawer`) with zero `transition: all`, zero zero-scale jumps, and opacity-only reduced-motion fallbacks.

## Install in Chrome / Edge (Unpacked)
1. Unzip `nudge-v11.13-chrome.zip` to a local folder.
2. Open `chrome://extensions` (or `edge://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.
4. Click the Nudge toolbar icon or press `Alt+Shift+A` on any page.

## Highlights (v11.10)
- **v11.10 Agent-Ready Upgrades**: Zero-setup React 18/19, Next.js, Vite, and Turbopack `file:line` source detection (`_debugSource` / `_debugStack` + `data-nudge-source`), True Freeze-Everything (CSS + Web Animations + `<video>`), Comments Drawer **Output Detail Toggle** (`Compact | Standard | Detailed`), clean human-readable element labels paired with code-exact selectors, and `Cmd/Ctrl + Click` multi-element grouped annotations.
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

## What's New in v11.9.0
- **Zero-Friction Activation & Auto-Saved Live Tweaks**: Manual click opens the dock expanded immediately with a non-blocking `#nd-first-hint` pill (replacing the welcome modal). Live tweaks enable **Copy for AI** (`#nd-copy-btn`) immediately without clicking Pin Tweaks, closing the Quick Pill preserves live edits, and the Sidebar stays open after **Pin Tweaks**.
- **Quiet Browse Mode & Pause Orb Motion**: Browse mode ignores single-letter shortcuts (`P`, `C`, `M`, `S`), and Settings adds **Pause Orb Motion** (`#nd-set-pause-anim`).
- **On-Demand `page-bridge.js` Hooks & MV3 Session Storage**: `window.fetch` / `XMLHttpRequest` / `console.error` remain untouched until Dev Mode is enabled via `event.source === window` (`NUDGE_SET_DEV_MODE`), synced to child iframes. Service worker `background.js` persists active tabs in `chrome.storage.session` (`nudge_active_tabs`) and scopes Always On per site (`nudge_always_on_origins`).
- **Modern CSS Colors & Cleaner Copy Labels**: `feature-core.js` adds `hsl/hsla`, `oklch`, `oklab`, `color-mix()`, and `splitTopLevelSelectors`; removed duplicate controls (`#nd-sb-settings-btn`, `#nd-cp-opacity-input`, `#nd-pane-style`) and clarified **Copy for AI**, **Copy File**, **Copy Component**, and **Copy SVG**.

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
