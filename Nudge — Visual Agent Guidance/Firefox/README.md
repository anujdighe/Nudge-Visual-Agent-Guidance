# Nudge v10.5 — Visual Agent Guidance

Nudge is a minimal floating-orb visual inspector, live CSS & Flex layout editor, and opt-in Dev debugger for Firefox (MV3) that packages exact selectors, React/Vue/Svelte component chains, isolated Component CSS, live before→after CSS & layout diffs, redacted HTML snippets, and optional runtime/API errors into clean Markdown for AI coding agents.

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

### What's New in v10.5
- **Always On Auto-Starts in Browse Mode**: Enabling Always On auto-injects Nudge in non-intrusive `Browse` mode (`window.__NUDGE_AUTO_START__`) so normal clicks are never intercepted until you switch to Inspect (`P`) or Quick Comment (`C`). Manual toolbar activation still starts in Inspect mode.
- **Crisp Cobalt Blue Floating Orb**: Restored the signature Cobalt `#2563EB` / `#3B82F6` dotted orb & tactile accent ring across both Inspect and Browse modes.
- **Optically Matched Dock Collapse Button**: Sized `#nd-collapse-btn` (`.nd-close-orb`) to `48px × 48px` with a crisp `20px` `×` icon to match `#nd-bar`'s exact rendered height.
- **Full-Viewport Collapsed Orb Dragging**: Fixed `clampShellPosition()` and `attachDrag(elOrbPill)` to measure the compact `46px` orb bounds when collapsed so it drags freely to any edge or corner.
- **Full Sandboxed / `srcdoc` Iframe Parity**: `background.js` injects `page-bridge.js` (`MAIN`) and `["layout-core.js", "content.js"]` with `allFrames: true` + `matchOriginAsFallback: true` (with graceful fallback).
