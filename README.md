# Nudge

**Visual inspection, live CSS & flex layout editing, and clean agent handoff in your browser.** Point at any element on a webpage, tweak styles or reorder flex layouts live, pin comments, capture viewport or cropped screenshots, and copy structured Markdown—with selectors, React/Vue/Svelte component chains, design tokens, and before→after CSS diffs—straight into Claude Code, Cursor, Gemini, Windsurf, or Codex.

[[https://img.shields.io/badge/Chrome%20%2F%20Brave%20%2F%20Edge-Download%20ZIP-2563EB?style=for-the-badge]](https://github.com/YOUR_USERNAME/nudge/releases/latest/download/nudge-chrome-extension.zip)
[[https://img.shields.io/badge/Firefox-Add--on-FF5A1F?style=for-the-badge]](https://addons.mozilla.org/firefox/addon/nudge-visual-agent-guidance/)

## Features

- **Minimal Floating Orb & Dock**: Launches collapsed as a freely draggable Cobalt dotted orb with a live comment badge, smoothly unfolding into a compact dock (`Inspect | Browse`, `Comments`, `Capture`, `Freeze`, `Settings`, `Stop`, `Copy`, and optional `Dev` when enabled).
- **Two-Tier Live CSS Inspector**: Click any element for a compact floating pill (text presets, colors, spacing, flex nudges, comment), or expand the resizable right sidebar with a **Figma-style nested Layers accordion**, drag-scrub numeric steppers with clickable unit cycling (`px` / `%` / `rem` / `auto`), 2×2 per-side **Padding** & **Corner Radius** grids, unified **Border** & **Elevation** controls, and a DialKit-style **Opacity** slider.
- **Flex Layout Editing (Framer Style)**: Drag any flex child directly on canvas (or in the sidebar Children list, or via `←`/`→`/`↑`/`↓` and `[`/`]`) to preview reordering via CSS `order` without mutating React/Vue DOM. Supports `row-reverse`, `column-reverse`, `RTL`, multi-line `flex-wrap`, **Make Flex** (`Row` / `Col`), **Duplicate** (`⇧D`), and reversible **Hide / Unhide**.
- **Live Site CSS Variables & Design Tokens**: Automatically reads `:root` and stylesheet `--*` custom properties from the open page—grouping color tokens into searchable folders in the detachable Solid / Linear / Radial Color Picker and surfacing spacing, radius, and font tokens via keyboard-navigable autofill popovers (`var(--token)`).
- **Isolated Component HTML + CSS Code Tab**: View and 1-click copy syntax-highlighted (Light+ & Dark+) `/* Component CSS */`, live diffs, and clean `<!-- Element HTML -->` for the selected element.
- **Figma-Style Quick Comment Mode (`C`)**: Press `C` to switch to a comment-bubble cursor and click any element to drop a numbered pin with optional 1-click intent chips (`Fix`, `Style`, `Copy`, `Remove`).
- **Hold-to-Compare (`\`) & Spacing Guides (`Alt + Hover`)**: Hold `\` (or the sidebar Compare button) to flash between the untouched page and your live tweaks; hold `Alt` while hovering neighbors to see live pixel distance rulers.
- **Visible Viewport & Crop Area Screenshots**: Capture the full visible viewport (`S`) or drag a **Crop Area** rectangle so sensitive sidebars or account data stay out of shared PNGs.
- **Opt-In Dev Mode (Off by Default)**: Enable **Dev Mode** in Settings (`sliders` icon) to unlock a dedicated floating Dev Panel with expandable **Runtime & Console Errors** (full stack traces, single & bulk Copy) and **Network** capture (all `2xx`/`4xx`/`5xx` `fetch`/`XHR` calls with best-effort component attribution and live editable JSON **Payload Replay**).
- **Full Sandboxed & Cross-Origin Iframe Support**: Inspect, tweak, reorder, and annotate inside embedded `<iframe>` / `srcdoc` sandboxes with unified top-frame copy and reset.
- **Privacy-First Redaction & Always On Option**: Automatically strips `<input type="hidden">`, masks `value` / `<textarea>` contents, and drops query strings from `href`/`action`/`src` before copying. Optional **Always On** setting auto-starts Nudge in `Browse` mode on visited sites.

## Installation

### Chrome / Brave / Edge / Arc

1. Download **[`nudge-chrome-extension.zip`](https://github.com/YOUR_USERNAME/nudge/releases/latest/download/nudge-chrome-extension.zip)** from the [latest release](https://github.com/YOUR_USERNAME/nudge/releases/latest) and unzip it.
2. Open `chrome://extensions` (or `edge://extensions` / `brave://extensions`).
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the unzipped folder.
5. Pin **Nudge** to your toolbar from the Extensions menu.

### Firefox

- **Firefox Add-ons (Recommended)**: Install directly from [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/nudge-visual-agent-guidance/).
- **Manual / Local**: Download **[`nudge-firefox-addon.zip`](https://github.com/YOUR_USERNAME/nudge/releases/latest/download/nudge-firefox-addon.zip)**, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on...**, and select the `.zip` file.

## Usage

1. Click the **Nudge** toolbar icon or press `Alt + Shift + A` on any webpage.
2. Click any element to open the quick CSS pill or expand the full sidebar; drag flex items directly to reorder, or press `C` to drop a comment pin.
3. Click **Copy** (or press `Ctrl/Cmd + Shift + X`) to copy structured Markdown (selectors, component chain, CSS diff, layout changes, and redacted HTML) and paste it directly into your AI coding agent.
4. Click the **Camera** icon to capture either the **Visible Viewport** (`S`) or a **Crop Area** PNG.
5. Open **Settings** (`sliders` icon) to toggle Light/Dark theme, Sound, **Dev Mode**, or **Always On**.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt + Shift + A` | Toggle Nudge on / off |
| `H` | Expand / collapse floating orb |
| `P` / `B` | Switch between **Inspect** and **Browse** mode |
| `C` | Toggle Figma-style **Quick Comment** mode |
| `Drag` (on flex item) | Reorder flex item among siblings |
| `[` / `]` or `←`/`→`/`↑`/`↓` | Nudge selected flex item earlier / later |
| `Shift + D` | Duplicate selected element (preview) |
| `Ctrl/Cmd + Drag` | Region box select |
| `Alt + Click` | Pass click through to real page (e.g., open menus) |
| `Alt + Hover` | Show live spacing distance guides from selected element |
| `Shift + Click` | Inspect raw inner SVG / span node |
| `\` (Hold) | Hold to compare original page vs. live tweaks |
| `Ctrl/Cmd + Z` / `Ctrl/Cmd + Y` | Undo / Redo across CSS tweaks and layout edits |
| `Shift + R` | Reset all live CSS tweaks & layout previews on page |
| `Shift + F` | Freeze / resume CSS animations & videos |
| `S` | Capture visible viewport PNG |
| `Ctrl/Cmd + Shift + X` | Copy full-context Markdown to clipboard |
| `N` | Open / hide Comments drawer |
| `M` | Mute / unmute micro-sounds |
| `D` | Toggle Light / Dark theme |
| `K` | Open shortcuts cheatsheet |
| `Esc` | Cancel drag / close active popover or panel |

## Project Structure

```text
nudge/
├── README.md
├── LICENSE
├── firefox/
│   ├── manifest.json
│   ├── background.js
│   ├── layout-core.js
│   ├── content.js
│   ├── page-bridge.js
│   └── icons/
└── chrome/
    ├── manifest.json
    ├── background.js
    ├── layout-core.js
    ├── content.js
    ├── page-bridge.js
    └── icons/
```

## Privacy

* **Local-First & Zero Telemetry**: Nudge collects no user data and sends no analytics.
* **Extension-Only Storage**: Active annotations and settings are stored strictly in `browser.storage.local` / `chrome.storage.local` (isolated per page path with automatic 7-day expiry) — never written to page-readable `localStorage` or `sessionStorage`.
* **On-Demand Font Previews**: When previewing web fonts in the Font Picker, the background script fetches and caches `.woff2` buffers from Google Fonts on demand and registers them via `FontFace(ArrayBuffer)` without injecting external stylesheets into the host page.
* **Clipboard Redaction**: Hidden inputs, input `value` attributes, `<textarea>` contents, auth headers/cookies, and URL query strings are stripped by default before copying to your clipboard.

## License

MIT

```

```
