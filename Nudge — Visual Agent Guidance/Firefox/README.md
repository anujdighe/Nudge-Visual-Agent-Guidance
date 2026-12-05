# Nudge v11.14 — Visual Agent Guidance

Nudge is a minimal floating-orb visual inspector, live CSS & Flex layout editor, and opt-in Dev debugger for Firefox (MV3) that packages exact selectors, React/Vue/Svelte component chains, isolated Component CSS, live before→after CSS & layout diffs, redacted HTML snippets, and optional runtime/API errors into clean Markdown for AI coding agents.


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

## What's New in v11.10
- **Zero-Setup React / Next.js / Vite / Turbopack `file:line` Source Detection**:
  - Added pure `normalizeSourcePath(rawPath)` in `feature-core.js` (and inline mirror in `page-bridge.js`) stripping `turbopack:///[project]/`, `turbopack:///`, `webpack-internal:///./`, `webpack-internal:///`, `webpack:///./`, `webpack:///`, `/@fs/`, and origin URL prefixes while filtering out `node_modules/` and `/.vite/deps/`.
  - `detectReact(el)` walks the React Fiber tree for `_debugSource`, `_debugOwner._debugSource` (React 18), and `_debugStack.stack` (React 19 dev owner stacks) to emit clean project-relative `sourceLocation` (`src/components/Button.tsx:42`), shown in the hover badge and `buildMarkdownPrompt()` (with `data-nudge-source` attribute fallback).
- **True Freeze-Everything (`Shift+F`)**:
  - Extended `applyFreezeState(frozen)` to pause running Web Animations (`document.getAnimations()`, skipping `#nudge-shadow-host`) and playing `<video>` elements, resuming only those exact animations and videos on unfreeze.
- **Output Detail Toggle (`Compact | Standard | Detailed`)**:
  - Added concentric segmented control (`#nd-output-detail-seg`) in the Comments Drawer header, persisted via `nudgeOutputDetail` in `storage.local`.
  - Controls `buildMarkdownPrompt()` verbosity across `compact` (label + source + selector + comment + CSS diffs), `standard` (default, + component tree & key identifying attrs), and `detailed` (forensic: + bounds/viewport, computed style snapshot, HTML snippet, and iframe tag).
- **Dual Human-Readable + Agent/Code-Exact Labels & `Cmd/Ctrl + Click` Multi-Element Select**:
  - Added pure `formatHumanElementLabel(info)` in `feature-core.js` producing clean labels (`button "Submit"`, `heading "Pricing"`, `switch "Dark Mode"`, `icon (svg)`) while stripping hashed/minified class noise (`._871cbca`, `.css-1x2y3z`, `.sc-abc123`), paired with exact code identifiers in Markdown.
  - Holding `Cmd/Ctrl + Click` in annotate mode toggles multiple elements with blue `.nd-multi-box` highlights; pressing `C` or clicking Comment saves a single grouped annotation with `multiTargets` and clears selection on save or `Esc`.

## What's New in v11.9
- **Zero-Friction Activation & Auto-Saved Live Tweaks**:
  - Manual toolbar/shortcut activation now opens the dock expanded immediately, replacing the blocking welcome modal with a dismissible `#nd-first-hint` status pill.
  - Live CSS tweaks auto-save into `liveTweaksMap` and enable `#nd-copy-btn` (**Copy for AI**) immediately without requiring a separate Pin Tweaks step; closing the Quick Pill preserves all live edits, and clicking **Pin Tweaks** keeps the Inspector Sidebar open.
- **Quiet Browse Mode & Pause Orb Motion**:
  - Browse mode ignores single-letter shortcuts (`P`, `C`, `M`, `S`) so normal page interaction never triggers Nudge tools accidentally.
  - Added **Pause Orb Motion** (`#nd-set-pause-anim`) in Settings to keep the floating orb static on hover and save battery.
- **Hardened Lazy Dev Capture & Per-Site Session Storage**:
  - `page-bridge.js` defers patching `window.fetch`, `XMLHttpRequest`, and `console.error` until `NUDGE_SET_DEV_MODE { enabled: true }` arrives from `event.source === window`, and syncs Dev Mode across child iframes via `SYNC_STATE`.
  - `background.js` persists active tabs in `storage.session` (`nudge_active_tabs`) and scopes Always On per origin (`nudge_always_on_origins`).
- **Modern CSS Color & Selector Engine + UI Streamlining**:
  - `feature-core.js` parses modern `hsl()`/`hsla()`, `oklch()`, `oklab()`, and `color-mix()` colors plus nested functional pseudo-selectors (`splitTopLevelSelectors`).
  - Removed duplicate controls (`#nd-sb-settings-btn`, `#nd-cp-opacity-input`, `#nd-pane-style`) and clarified action labels (**Copy for AI**, **Copy File**, **Copy Component**, **Copy SVG**).

## What's New in v11.8
- **1-Click Left / Right Sidebar Dock Flip (`#nd-sb-side-btn`)**:
  - Added Lucide `panelLeft` and `panelRight` icons and a 1-click dock-flip button right in the Inspector Sidebar header action cluster (`Move sidebar to left` / `Move sidebar to right`).
  - Flips the Sidebar smoothly between right-docked and left-docked (`.nd-sidebar.is-left`, mirrored resize handle, Linear Bézier spring transition), plays a subtle `modeSwitch` cue, persists `nudgeSidebarSide` in `storage.local` + `localStorage`, and syncs `sidebarSide` via `SYNC_STATE` so child iframes (e.g., Perchance) stay on the exact same side.
  - Smart viewport-aware popup placement for the Color Picker (`#nd-cp-pop`), Font Picker (`#nd-font-menu`), Custom Select (`#nd-select-menu`), and Token Autofill (`#nd-token-menu`) opens popups cleanly to the right of a left-docked Sidebar and live-repositions open popups on flip.

## What's New in v11.7
- **Bulletproof Cross-Origin & Dynamic Iframe Penetration (Perchance, Gemini Canvas, CodePen, Storybook)**:
  - Promoted `"<all_urls>"` into `host_permissions` and added `"webNavigation"` to `permissions` so cross-origin preview iframes (`*.perchance.org`, `null.perchance.org`, `*.googleusercontent.com`, CodePen, Storybook) are immediately inspectable without manual Always On prompts.
  - Upgraded `background.js` with `webNavigation.getAllFrames()` per-frame `Promise.allSettled` injection (removing the invalid `matchOriginAsFallback` option) so one restricted ad or extension iframe never blocks sibling preview frames.
  - Added `activeTabs` tracking + `webNavigation.onCompleted` subframe auto-reinjection + `NUDGE_REINJECT_FRAMES` (backed by a top-frame `MutationObserver` & iframe `load` watcher) so dynamically mounted or reloaded `srcdoc`/cross-origin iframes stay 100% inspectable automatically.
  - Upgraded `NUDGE_RELAY_TO_CHILDREN` to deliver `NUDGE_FROM_TOP` / `SYNC_STATE` explicitly to every subframe by `{ frameId }`, and added a safe `IS_CHILD_FRAME` re-injection guard in `content.js` that re-syncs via `CHILD_HELLO` instead of toggling Nudge off.

## What's New in v11.6
- **3-Zone Sidebar Code Tab Redesign (`better-ui` + `better-layout` + `ui-skills`)**:
  - **Zone 1 (Identity & Calm Fidelity Status Row)**: Full readable monospace element selector with ellipsis + `data-tip` paired with a quiet `#nd-code-fidelity-badge` status pill featuring a `6px` status dot (`#22C55E` Fidelity, `#F59E0B` Approx, `#94A3B8` Raster) and Title Case label.
  - **Zone 2 (Concentric Segmented File Switcher)**: Native Framer/Linear segmented control (`9px` outer track, `3px` padding, `6px` inner active tab, zero CSS gradients, quiet `tabular-nums` count badges, `0.96` tactile press scale gated by `prefers-reduced-motion`).
  - **Zone 3 (Inset Code Card with Integrated Action Toolbar)**: Framed `10px` code card with a `36px` toolbar displaying the active filename (`component.html`, `styles.css`, `states.css`, `tokens.css`, `toggle.js`), compact `26×26px` icon-only `#nd-copy-svg-btn` (when an SVG is present), secondary `"Copy"` (`#nd-code-copy-tab-btn`), and one elevated primary `"Copy All"` (`#nd-code-copy-all-btn`) above a scrollable `<pre>` with `overscroll-behavior: contain`.
- **Calibrated System-Matched Web Audio Gain**: Boosted internal cue gain ceiling in `playSound()` (~0.22–0.46 peak amplitude at 100% with perceptual `Math.pow(vol, 1.4)` curve, `0.65` hard clamp, and a `DynamicsCompressorNode` soft limiter) so default `70%` volume sounds crisp and clearly audible without clipping.

## What's New in v11.5
- **DialKit-Style Sound Volume Slider (`#nd-setting-volume-row`)**: Tactile scrubbable volume slider directly beneath the Sound toggle in Settings (`#nd-settings-pop`, default `70%`, smoothly hidden when Sound is OFF). Supports pointer drag scrubbing (`setPointerCapture`), click-to-jump, keyboard arrows (`role="slider"`), confirmation audio tick on release, persistence via `storage.local` + `localStorage` (`nudgeSoundVolume`), and Web Audio gain scaling across all sound cues.
- **Tailwind v4 / Modern CSS Full-State Extractor Fixes**:
  - Recursively unwraps `@layer`, `@supports`, `@media (hover: hover)` / `@media (pointer: fine)` blocks and flattens CSS Nesting (`&`) rules (plus fixes `CSSLayerBlockRule` vs `CSSKeyframesRule` detection in CSSOM).
  - Deep & recursive `var(--token)` resolution (up to 4 hops, cycle-safe) across `rootEl`, `::before`/`::after`, subtree nodes, ancestors, and parsed stylesheet custom properties—capturing nested fallbacks like `var(--raise-lifted, var(--raise-shadow))`.
  - Full state selector coverage (`:focus-visible`, `[data-loading]`, `[data-pending]`, `[data-disabled]`, `[data-hovered]`, `[data-pressed]`, `[data-expanded]`, `[data-closed]`, `[data-unchecked]`, `:is()` / `:where()` / `:has()`, and escaped Tailwind class names like `.group\/button` and `.focus-visible\:outline-2`).
  - Collapses generic wildcard `*[data-disabled]` noise to root/interactive elements and groups identical state declarations cleanly.

## What's New in v11.3
- **Full-Fidelity All-States Standalone Component Copy**: Extracts ALL interactive & component CSS states (`:hover`, `:active`, `:focus`, `:focus-visible`, `:focus-within`, `:disabled`, `:checked`, `[aria-checked]`, `[aria-pressed]`, `[aria-expanded]`, `[aria-selected]`, `[data-state]`, `.is-loading`, `.is-active`, `.is-open`, etc.), pseudo-elements (`::before`, `::after`, `::placeholder`, `::marker`, `::selection`, slider thumbs), ancestor/descendant & sibling combinators (`.nd-c0.is-loading .nd-c1`, `.nd-c1:checked + .nd-c2`), and `@media (prefers-reduced-motion|prefers-color-scheme)` rules.
- **Animations, Transitions, `@keyframes`, & Scoped `:root` Variables**: Captures `transition` and `animation` declarations on both elements and `::before`/`::after`, extracts all referenced `@keyframes` blocks (plus live WAAPI fallbacks via `getAnimations()`), resolves only referenced `var(--token)` values into a compact `:root { ... }` block, and awaits cross-origin stylesheet prefetching (`ensureCrossOriginSheetsCached()`) before copying.
- **Interactive Switch / Toggle Preservation**: Preserves `role="switch"`, `aria-checked`, `data-state`, and native form attributes in copied HTML, and appends a tiny 5-line vanilla `<script>` toggle for ARIA/data-state switches (omitted for native `<input type="checkbox">`).

## What's New in v11.2
- **Unmistakable `copy-plus` Duplicate Icon**: Quick Pill Duplicate (`⇧D`) now uses Lucide's `copy-plus` icon (overlapping squares with `+`) so it's never confused with Copy.
- **Compact, Neutral States Pill (`#nd-pill-states-btn`)**: Auto-hugging (`width: auto`, `max-width: 112px`, `28px` height), calm neutral styling across Default and active states, and compact `Focus Ring` label for `:focus-visible`.
- **Toggle / Switch `Checked` State Preview**: Recognizes `role="switch"`, `role="checkbox"`, `input[type="checkbox"|"radio"]`, `[aria-checked]`, and `[data-state="checked"|"unchecked"|"on"|"off"]` elements, applies matched `:checked` / `[aria-checked="true"]` / `[data-state="checked"|"on"]` CSS rules, and safely snapshots/restores `aria-checked`, `data-state`, and `.checked` without dispatching events.

## Highlights
- **Streamlined Floating Orb & Dock**: Starts collapsed in the corner; expands into Inspect (`P`), Browse (`B`), Comments Drawer (`N`), Visible Viewport Capture (`S`), **Freeze Motion (`⇧F`)** with `pause`/`play` icon swap directly on the dock, Settings (`#nd-settings-pop`), Dev Panel (hidden until Dev Mode is enabled), `Stop`, `Copy`, and the Collapse `×` orb positioned on the **far right** so expanding and collapsing happen in the exact same spot. All `LUCIDE_DEFS` icons are `>= 18px`, with tactile Web Audio cues enabled by default (`soundEnabled: true`).
- **Tactile Beveled Controls & Linear-Style Motion**: Multi-layer `box-shadow` tactile bevels (zero CSS gradients, light & dark modes) unified across Dock `Stop`, Cobalt `Copy`, and every Dev Panel action button (`Copy All`, `Clear`, `Replay`, `Copy Request`, `Copy for Agent`, and individual error Copy icons). All popovers, modals, drawers, and panels use custom Bézier curves (`--nd-bezier-out`, `--nd-bezier-spring`, `--nd-bezier-exit`), directional `transform-origin`, a 220ms landing pulse on reorder/duplicate commits, and full `prefers-reduced-motion: reduce` support.
- **Conflict-Free Direct Flex Reordering vs. Region Box Select**: Plain click-and-drag (past 5px threshold) on **any** flex child immediately starts live Flex Reordering—zero accidental region boxes. Holding **`Ctrl + Drag`** (or **`Cmd + Drag`** on macOS) draws a **Region Box Select** annotation. Also supports `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`, `[` / `]`, `Make Flex` (`Row`/`Column`), undoable Duplicate (`⇧D`, strips IDs) and Hide (`display: none`), and a clean info chip on CSS Grid containers.
- **Smart `Fonts | Tokens` Picker & Token Autofill Popover**: `#nd-font-menu` displays a Paper-style `Fonts | Tokens` segmented header (with `×` close) whenever the page defines `--font-*` tokens—or a clean direct searchable Fonts list when none exist—with `ArrowDown`/`ArrowUp`/`Enter` keyboard navigation. Radius, Padding, Gap, and Font Size steppers replace cluttered inline token pills with a Linear-animated `#nd-token-menu` autofill popover (filtering live as you type, `ArrowDown`/`ArrowUp` + `Enter` to apply `var(--token)`, or plain numbers like `16` + `Enter` for `16px`).
- **Figma-Style 2×2 Per-Side Grids & Dynamic-Contrast Color Picker**: Per-Side Corner Radius (`[TL] [TR]` / `[BL] [BR]`) and Per-Side Padding (`[Left] [Top]` / `[Right] [Bottom]`) render in roomy 2×2 grids (`.nd-perside-grid`) with directional 16px SVG icons and drag-scrubbable numeric inputs. The `Solid | Linear | Radial` Color Picker computes effective blended luminance on its Opacity slider to switch automatically between crisp `#0A0A0D` text + dark pin on bright colors (`#E3E3E3`–`#FFFFFF`) and `#FFFFFF` text + light pin on dark/saturated colors.
- **Scroll-Preserving Inspector, Zero Ghost Popovers & Non-Squishing Dev Panel**: `renderSidebarProperties()`, `renderDevPanel()`, and `renderLayersTree()` preserve `scrollTop` across edits and live incoming updates so the viewport never jumps. Switching elements runs `closeAllFloatingPopups(false)` to eliminate orphaned popovers (`#nd-ctx-sub`, `#nd-token-menu`, `#nd-font-menu`, `#nd-settings-pop`). Dev Panel rows enforce `flex-shrink: 0` and `min-height: 38px` inside a `min-height: 0; overflow-y: auto;` body so 15–30+ captured errors or network requests never collapse or clip.
- **Settings Popover with Opt-In Always On (`#nd-set-always-on`) & Dedicated Dev Panel**: Toggle Theme (`Light`/`Dark`), Sound, Dev Mode, and **Always On** (OFF by default; when enabled, automatically injects Nudge on `http://` and `https://` pages via `tabs.onUpdated`) from `#nd-settings-pop`. When Dev Mode is ON, open the draggable `#nd-dev-panel` to inspect `Errors` (expandable stack traces, individual Copy, bulk `Copy All`) and `Network` (2xx + 4xx/5xx capture with component attribution, editable JSON payload inspector, and live one-click `Replay`).
- **Privacy-First Redaction & Extension-Only Storage**: Strips `<input type="hidden">`, masks `value` attributes and `<textarea>` contents, drops query strings from URLs, and stores annotations only in `browser.storage.local` (isolated per page path with automatic 7-day expiry).

## Keyboard Shortcuts
- `Alt + Shift + A` — Toggle Nudge on/off
- `P` — Inspect / Quick CSS Pill mode
- `B` — Browse page normally
- `C` — Toggle Figma-style Quick Comment mode
- `Drag` — Reorder Flex items directly on canvas
- `Ctrl + Drag` (or `Cmd + Drag`) — Region Box Select
- `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` or `[` / `]` — Move selected Flex child Earlier / Later
- `Shift + D` — Duplicate selected element (strips IDs, undoable)
- `\` (Hold) — Compare Original vs. Live Tweaks
- `Alt + Hover` — Figma-style spacing distance guides
- `Ctrl/Cmd + Z` / `Ctrl/Cmd + Y` (or `Ctrl+Shift+Z`) — Undo / Redo CSS & layout tweaks
- `Shift + R` — Reset all live CSS & layout tweaks on page (including iframes)
- `Shift + F` — Freeze / Resume page animations
- `M` — Mute / Unmute tactile sound cues
- `D` — Toggle Light / Dark theme
- `Ctrl/Cmd + Shift + X` — Copy full Markdown context to clipboard
- `S` — Capture visible viewport PNG
- `N` — Toggle comments drawer
- `H` — Collapse / Expand floating dock
- `K` — Open shortcuts cheatsheet
- `Esc` — Close active popover, sidebar, panel, or drawer

### What's New in v10.6
- **Always On Auto-Starts in Browse Mode**: Enabling Always On auto-injects Nudge in non-intrusive `Browse` mode (`window.__NUDGE_AUTO_START__`) so normal clicks are never intercepted until you switch to Inspect (`P`) or Quick Comment (`C`). Manual toolbar activation still starts in Inspect mode.
- **Crisp Cobalt Blue Floating Orb**: Restored the signature Cobalt `#2563EB` / `#3B82F6` dotted orb & tactile accent ring across both Inspect and Browse modes.
- **Optically Matched Dock Collapse Button**: Sized `#nd-collapse-btn` (`.nd-close-orb`) to `48px × 48px` with a crisp `20px` `×` icon to match `#nd-bar`'s exact rendered height.
- **Full-Viewport Collapsed Orb Dragging**: Fixed `clampShellPosition()` and `attachDrag(elOrbPill)` to measure the compact `46px` orb bounds when collapsed so it drags freely to any edge or corner.
- **Full Sandboxed / `srcdoc` Iframe Parity**: `background.js` injects `page-bridge.js` (`MAIN`) and `["layout-core.js", "content.js"]` with `allFrames: true` + `matchOriginAsFallback: true` (with graceful fallback).

### What's New in v11.0
- **Standalone HTML+CSS Component Copy (`#nd-copy-standalone-btn` & Quick Pill)**: Walks up to 500 DOM nodes, diffs computed styles against a cached tag baseline (dropping defaults & inherited values), captures `::before`/`::after` rules, normalizes `position: fixed/sticky` to `relative`, strips framework/event attributes, and emits a deduplicated `<style>...</style>` + HTML snippet.
- **1-Click `Copy SVG` (`#nd-ctx-copy-svg` & `#nd-copy-svg-btn`)**: Appears automatically on `<svg>` elements or containers holding an `<svg>`, resolving `currentColor` to the live computed color for direct paste into Figma, Framer, Paper, or code.
- **CSS State Cycling (`Default | Hover | Focus | Active | Disabled`)**: Scans same-origin stylesheets for pseudo-state rules matching the inspected element and renders a `States` segmented bar in the Sidebar to preview and revert states cleanly.
- **Live Verify Loop in Comments Drawer (`#nd-verify-btn`)**: Auto-verifies pinned annotations against live DOM computed styles on drawer open and on click, displaying crisp `✓ Applied`, `○ Pending`, or `✕ Missing` badges.
- **Inline WCAG Contrast Badge & 1-Click Token Match Pill**: Computes live WCAG contrast (`AAA` / `AA` / `Fail`) against effective ancestor backgrounds next to Text Color and offers 1-click `≈ --token` pills on Text & Fill colors to switch raw values to `var(--token)`.

### What's New in v11.1
- **Standalone HTML+CSS Auto-Background Wrapper & Framework Noise Stripping**: Automatically walks up ancestors when a copied root element has a transparent background to emit a clean `body { margin: 24px; background: <bgColor>; }` preview wrapper (so dark-mode components render visibly when pasted into a blank `.html` file), and strips noisy Angular/Google/framework attributes (`jslog`, `cdk-*`, `cdkoverlayorigin`, `mat-*`, `matbadgeposition`, `maticonbutton`, `gemmenutrigger`, `periodictabletrigger`, `gemtooltipposition`, `xapfileselectordropzone`, `tooltipanchorposition`, `trace`, `atmentions`, `glassmenutheme`, `data-mat-*`, `data-test-id`, `data-gramm`, `data-node-type`).
- **Streamlined Quick Pill vs. Sidebar `Code` Tab**: Keeps Standalone HTML+CSS Copy (`#nd-pill-copy-standalone`) cleanly in the Quick Pill while removing the duplicate button from the Sidebar `Code` tab (retaining icon-only `Copy Code` and `Copy SVG` when an SVG is present).
- **Single-Line Translucent Right-Edge Fade on Color Variable Triggers**: Prevents long `var(--...)` names from wrapping inside `.nd-cp-trigger` (`white-space: nowrap; overflow: hidden; max-width: 178px;`) and applies a smooth right-edge SVG alpha `mask-image` fade instead of `...` ellipsis (zero CSS gradients).
- **Quick Pill `States` Dropdown (`#nd-pill-states-btn`)**: Renders a compact `State` dropdown directly in the Quick Pill for interactive or stateful elements, opening `#nd-select-menu` (`Default | Hover | Focus | Focus-Visible | Active | Disabled`) to preview CSS states live with Cobalt active highlighting and full Sidebar sync.
- **Cross-Origin CSS Reader (`NUDGE_FETCH_STYLESHEET`)**: `background.js` caches up to 30 public cross-origin stylesheets locally on demand when `sheet.cssRules` throws a CORS `SecurityError`, enabling live pseudo-state detection and preview on sites served from external CDNs.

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
