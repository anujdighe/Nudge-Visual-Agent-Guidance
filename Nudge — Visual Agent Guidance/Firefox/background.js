// Nudge v6.0 — Firefox Background Script (MV3, Cross-Origin Iframe Relay + MAIN-World Component Bridge)
const api = typeof browser !== "undefined" ? browser : chrome;

async function injectAllFrames(tabId) {
  // 1. Inject MAIN-world component detector bridge (React/Vue/Svelte/Angular/Astro)
  try {
    await api.scripting.executeScript({
      target: { tabId, allFrames: true },
      world: "MAIN",
      files: ["page-bridge.js"],
    });
  } catch (_) {}

  // 2. Inject Nudge UI into all frames (including sandboxed/srcdoc iframes on Firefox 128+)
  try {
    await api.scripting.executeScript({
      target: { tabId, allFrames: true },
      matchOriginAsFallback: true,
      files: ["content.js"],
    });
    return;
  } catch (_) {}

  try {
    await api.scripting.executeScript({
      target: { tabId, allFrames: true },
      files: ["content.js"],
    });
    return;
  } catch (_) {}

  try {
    await api.scripting.executeScript({
      target: { tabId },
      files: ["content.js"],
    });
  } catch (err) {
    console.error("[Nudge] Injection failed:", err);
  }
}

async function toggleNudge(tab) {
  if (!tab || !tab.id) return;

  const url = tab.url || "";
  if (
    url.startsWith("about:") ||
    url.startsWith("moz-extension:") ||
    url.startsWith("chrome:") ||
    url.startsWith("chrome-extension:")
  ) {
    return;
  }

  try {
    const response = await api.tabs.sendMessage(
      tab.id,
      { type: "NUDGE_TOGGLE" },
      { frameId: 0 }
    );
    if (response && response.ok) return;
  } catch (_) {}

  await injectAllFrames(tab.id);
}

api.action.onClicked.addListener((tab) => {
  toggleNudge(tab);
});

api.runtime.onMessage.addListener((msg, sender) => {
  if (!msg || !msg.type) return;

  if (msg.type === "NUDGE_CAPTURE_SCREENSHOT") {
    const windowId = sender && sender.tab ? sender.tab.windowId : null;
    return api.tabs
      .captureVisibleTab(windowId, { format: "png" })
      .then((dataUrl) => ({ ok: true, dataUrl }))
      .catch((err) => ({ ok: false, error: String(err) }));
  }

  if (msg.type === "NUDGE_RELAY_TO_TOP" && sender && sender.tab) {
    return api.tabs
      .sendMessage(
        sender.tab.id,
        {
          type: "NUDGE_FROM_CHILD",
          fromFrameId: sender.frameId,
          payload: msg.payload,
        },
        { frameId: 0 }
      )
      .catch(() => ({ ok: false }));
  }

  if (msg.type === "NUDGE_FETCH_FONT" && msg.family) {
    const fam = String(msg.family).trim();
    if (!fam) return Promise.resolve({ ok: false });
    if (!globalThis.__nudgeFontCache) globalThis.__nudgeFontCache = new Map();
    if (globalThis.__nudgeFontCache.has(fam)) {
      return Promise.resolve({ ok: true, b64: globalThis.__nudgeFontCache.get(fam) });
    }
    const cssUrl = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(fam).replace(/%20/g, "+") + ":wght@400;600&display=swap";
    return fetch(cssUrl)
      .then((r) => r.text())
      .then((cssText) => {
        const m = cssText.match(/url\((https:\/\/fonts\.gstatic\.com[^)]+\.woff2)\)/i);
        if (!m) return { ok: false, error: "No woff2 URL" };
        return fetch(m[1]).then((r) => r.arrayBuffer());
      })
      .then((buf) => {
        if (!buf || !(buf instanceof ArrayBuffer)) return { ok: false };
        const bytes = new Uint8Array(buf);
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        }
        const b64 = btoa(bin);
        globalThis.__nudgeFontCache.set(fam, b64);
        return { ok: true, b64 };
      })
      .catch((err) => ({ ok: false, error: String(err) }));
  }

  if (msg.type === "NUDGE_RELAY_TO_CHILDREN" && sender && sender.tab) {
    return api.tabs
      .sendMessage(sender.tab.id, {
        type: "NUDGE_FROM_TOP",
        payload: msg.payload,
      })
      .catch(() => ({ ok: false }));
  }
});
