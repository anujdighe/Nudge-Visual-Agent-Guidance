```markdown
# Nudge

**Visual guidance for AI coding agents.** Point at any element on a webpage, leave quick comments, snap annotated screenshots, and copy full HTML, CSS, and interactive context straight into Antigravity, Claude Code, Cursor, Gemini, or Codex.

[

```

[https://img.shields.io/badge/Chrome%20%2F%20Brave%20%2F%20Edge-Download%20ZIP-2563EB?style=for-the-badge]](https://github.com/YOUR_USERNAME/nudge/releases/latest/download/nudge-chrome-extension.zip)
[[https://img.shields.io/badge/Firefox-Add--on-FF5A1F?style=for-the-badge]](https://addons.mozilla.org/firefox/addon/nudge-visual-agent-guidance/)

---

## Features

* **Minimal Floating Orb**: Launches collapsed as a draggable circular dithered orb with a corner comment badge, smoothly unfolding into a compact single-row dock.
* **Full-Context Copy**: Copies structured Markdown with clean selectors, bounding boxes, computed layout/typography/color CSS, noise-stripped `outerHTML`, and inline JS/state attributes.
* **Smart Control Promotion**: Clicking inner SVG icons or spans automatically targets the parent `button`, link, or interactive control (`Shift + Click` inspects raw inner nodes; `Alt + Click` passes clicks through to open dropdowns/menus live).
* **Cross-Origin Iframe Support**: Annotate elements inside embedded iframes while managing and copying everything from one unified floating dock.
* **On-Demand Annotated Screenshots**: Capture the visible tab with numbered cobalt pins and a note legend burned onto the PNG, ready to copy or save.
* **Freeze Animations & Region Selection**: Press `Space` to pause CSS animations and videos mid-frame, or `Shift + Drag` to annotate a layout region or whitespace.
* **1-Click Intent Chips**: Tag comments as `Fix`, `Style`, `Copy`, or `Remove` (click `Add` directly on `Remove` with no typing needed).
* **Adaptive High-Contrast Highlights**: Selection and hover borders automatically switch to crisp white when highlighting blue surfaces.
* **100% Local & Private**: Zero external requests, zero analytics, automatic OS Light/Dark theme, and subtle Web Audio micro-sounds with a 1-click mute toggle.

---

## Installation

### Chrome / Brave / Edge / Arc

1. Download **[`nudge-chrome-extension.zip`](https://github.com/YOUR_USERNAME/nudge/releases/latest/download/nudge-chrome-extension.zip)** from the [latest release](https://github.com/YOUR_USERNAME/nudge/releases/latest) and unzip it.
2. Open `chrome://extensions` (or `brave://extensions` / `edge://extensions`).
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the unzipped folder.
5. Pin **Nudge** to your toolbar from the Extensions menu.

### Firefox

* **Firefox Add-ons (Recommended)**: Install directly from [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/nudge-visual-agent-guidance/).
* **Manual / Local**: Download **[`nudge-firefox-addon.zip`](https://github.com/YOUR_USERNAME/nudge/releases/latest/download/nudge-firefox-addon.zip)**, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on...**, and select the `.zip` file.

---

## Usage

1. Click the **Nudge** toolbar icon or press `Alt + Shift + A` on any webpage.
2. Click any element to drop a numbered pin, pick an optional intent chip (`Fix`, `Style`, `Copy`, `Remove`), type your comment, and click **Add** (or press `Enter`).
3. Click the floating orb (or press `\`) to open the compact dock.
4. Click **Copy** (or press `C`) to copy the full Markdown + CSS + HTML + JS prompt and paste it directly into your AI coding agent.
5. Optionally click the **Camera** icon (or press `S`) to snap an annotated PNG screenshot.

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt + Shift + A` | Toggle Nudge on / off |
| `\` | Expand / collapse floating orb |
| `P` / `B` | Switch between **Point** and **Browse** mode |
| `Alt + Click` | Interact with page / open dropdowns without leaving Point mode |
| `Shift + Drag` | Select a layout region / area |
| `Shift + Click` | Inspect raw inner SVG / span node |
| `Space` | Freeze / resume CSS animations & videos |
| `S` | Snap annotated PNG screenshot |
| `C` | Copy full-context Markdown + CSS + HTML + JS |
| `N` | Open / hide Comments drawer |
| `M` | Mute / unmute micro-sounds |
| `D` | Toggle Light / Dark theme |
| `K` | Open shortcuts cheatsheet |
| `Esc` | Close active panel / popover or collapse dock |

---

## Project Structure

```text
nudge/
├── README.md
├── LICENSE
├── firefox/
│   ├── manifest.json
│   ├── background.js
│   ├── content.js
│   └── icons/
└── chrome/
    ├── manifest.json
    ├── background.js
    ├── content.js
    └── icons/

```

---

## Privacy

Nudge runs 100% locally in your browser. It collects no user data, makes zero network requests, and stores active session notes strictly in your tab's `sessionStorage`.

## License

MIT

```

```
