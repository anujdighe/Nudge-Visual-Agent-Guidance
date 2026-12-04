# Nudge v9.2 — Visual Agent Guidance

Nudge is a minimal floating-orb visual inspector & live CSS tweaker for Chrome (Manifest V3) that packages exact selectors, React/Vue/Svelte component chains, live before→after CSS diffs, and redacted HTML snippets into clean Markdown for AI coding agents.

## Highlights
- **Floating Orb & Compact Dock**: Starts collapsed in the corner; expands into Inspect (`P`), Browse (`B`), Quick Comment (`C`), Comments Drawer (`N`), Visible Viewport Capture (`S`), Reset All Tweaks (`⇧R`), Freeze Motion (`⇧F`), Sound (`M`, off by default), and Theme (`D`).
- **Two-Tier Live CSS Inspector**: Compact floating pill for quick edits + resizable right inspector sidebar with a Figma-style nested accordion Layers tree, drag-scrub numeric steppers with clickable unit cycling (`px`/`%`/`rem`/`auto`), DialKit thick-pin Opacity slider, detachable Solid + Opacity + Gradient Color Picker, Border Color, and Elevation presets.
- **CSP-Safe Lazy Font Picker**: Fetches and caches `.woff2` buffers on demand in the background script and registers them via `new FontFace(name, arrayBuffer)` as you scroll or pick—never injecting `<link>` tags into the host page.
- **Privacy-First Clipboard Redaction**: By default, strips `<input type="hidden">`, masks `value` attributes and `<textarea>` contents, and drops query strings from `href`/`action`/`src` before copying Markdown to your clipboard.
- **Extension-Only Storage**: Annotations are stored only in `chrome.storage.local` (isolated per page path with automatic 7-day expiry)—never written to page-readable `localStorage` or `sessionStorage`.

## Keyboard Shortcuts
- `P` — Inspect / Quick CSS Pill mode
- `B` — Browse page normally
- `C` — Toggle Figma-style Quick Comment mode
- `\` (Hold) — Compare Original vs. Live Tweaks
- `Alt + Hover` — Figma-style spacing distance guides
- `Ctrl/Cmd + Z` / `Ctrl/Cmd + Y` (or `Ctrl+Shift+Z`) — Undo / Redo CSS tweaks
- `Shift + R` — Reset all live CSS tweaks on page (including iframes)
- `Shift + F` — Freeze / Resume page animations
- `Ctrl/Cmd + Shift + X` — Copy full Markdown context to clipboard
- `S` — Capture visible viewport PNG
- `N` — Toggle comments drawer
- `H` — Collapse / Expand floating dock
- `K` — Open shortcuts cheatsheet
