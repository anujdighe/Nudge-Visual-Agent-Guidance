# Nudge v3.5 — Visual Agent Guidance + Annotated Screenshots (Firefox Add-on)

Point out UI issues on any webpage, snap an annotated screenshot with numbered pin callouts and element HTML snippets, and copy everything straight into your AI coding agent.

## Quick Install in Firefox
1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on...**
3. Select `nudge-firefox-addon.zip` directly (or unzip and select `manifest.json`).
4. Pin **Nudge** to your toolbar from the Extensions icon.

*(On Firefox Developer Edition / Nightly, set `xpinstall.signatures.required` to `false` in `about:config`, rename `.zip` to `.xpi`, and drag onto Firefox for a permanent install.)*

## What's New in v3.5
- **Annotated Screenshot Capture**: Click the **Camera** button (`Shot`) to capture the live tab with Nudge's dock hidden and numbered cobalt boxes + a clean footer legend burned onto the PNG.
- **Copy Screenshot + Notes + HTML Code**:
  - **Copy All** writes both `image/png` (annotated screenshot) and `text/plain` (Markdown notes + selectors + clean HTML code snippets) to your clipboard together when a screenshot is attached.
  - Use the attachment strip's **PNG** or **Save** buttons anytime if your target chat app prefers pasting the image separately from the text.
- **Zero Gradients + Dotted Orb**: Pure flat Paper Light / Ink Dark surfaces, Bayer cobalt pixel dither, authentic Lucide icons, and a live `libraries.dev/orbs`-inspired Canvas 2D dotted orb.
