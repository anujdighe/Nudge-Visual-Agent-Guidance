# Nudge v10.5 — Visual Agent Guidance (Chrome MV3)

Minimal floating Cobalt orb & visual CSS inspector for Chrome & Edge (Manifest V3) with Figma-style `C`-key comments, Flex reordering & duplication, Site Tokens, CSP-safe Google Font preview, Dev Panel error/network replay, 2-option screenshot capture (`Visible Viewport` + `Crop Area`), sensitive-data redaction, and clean Markdown handoff for AI coding agents.

## Install in Chrome / Edge (Unpacked)
1. Unzip `nudge-v10.5-chrome.zip` to a local folder.
2. Open `chrome://extensions` (or `edge://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.
4. Click the Nudge toolbar icon or press `Alt+Shift+A` on any page.

## Highlights (v10.5)
- **Aligned `Padding` & `Radius` Stepper Rows**: `178px` `.nd-row-ctrl-pair` flex rows align every sidebar control on one exact vertical edge with zero label clipping.
- **Zero Native `<select>` Elements**: Every dropdown in the Sidebar (`Distribute`, `Align Self`, `Weight`, `Border Style`) and Color Picker (`HEX`/`RGB`/`HSL`) uses a Linear-animated, keyboard-navigable `#nd-select-menu` popover.
- **Reversible `Hide / Unhide` Toggle & Calm Action Buttons**: Toggles `display: none` in-place without losing selection, `Flex Child` controls, or sidebar scroll position.
- **Viewport-Clamped Tooltips & Sleek Thin Scrollbars**: Tooltips never clip off the right edge, and `6px` custom `::-webkit-scrollbar` styling keeps Chrome & Edge scrollbars razor-clean.
- **2-Option Capture Menu**: Click Capture for `Visible Viewport` (`S`) or `Crop Area` (crosshair selection overlay with live `W × H` badge and DPI-accurate Canvas 2D cropping) — zero extra permissions required.
