// Nudge v9.2.2 — Chrome MV3 Service Worker (All-Frames Injection + Iframe Relay + CSP-Safe Font Cache)
const fontCache = new Map();

async function injectAllFrames(tabId) {
  // 1. Inject universal framework bridge in MAIN world
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      files: ["page-bridge.js"],
      world: "MAIN",
    });
  } catch (_) {
    try {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ["page-bridge.js"],
        world: "MAIN",
      });
    } catch (_) {}
  }

  // 2. Inject Nudge content UI in ISOLATED world across all frames
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      files: ["content.js"],
    });
  } catch (_) {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["content.js"],
    });
  }
}

async function toggleNudge(tab) {
  if (!tab || !tab.id) return;
  try {
    const response = await chrome.tabs.sendMessage(
      tab.id,
      { type: "NUDGE_TOGGLE" },
      { frameId: 0 }
    );
    if (response && response.ok) return;
  } catch (_) {}

  await injectAllFrames(tab.id);
}

chrome.action.onClicked.addListener((tab) => {
  toggleNudge(tab);
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || !msg.type) return;

  if (msg.type === "NUDGE_CAPTURE_SCREENSHOT") {
    const windowId = sender && sender.tab ? sender.tab.windowId : null;
    chrome.tabs
      .captureVisibleTab(windowId, { format: "png" })
      .then((dataUrl) => sendResponse({ ok: true, dataUrl }))
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }

  if (msg.type === "NUDGE_FETCH_FONT" && msg.family) {
    const fam = String(msg.family).trim();
    if (!fam) {
      sendResponse({ ok: false });
      return;
    }
    if (fontCache.has(fam)) {
      sendResponse({ ok: true, b64: fontCache.get(fam) });
      return;
    }
    const cssUrl =
      "https://fonts.googleapis.com/css2?family=" +
      encodeURIComponent(fam).replace(/%20/g, "+") +
      ":wght@400;600&display=swap";
    fetch(cssUrl)
      .then((r) => r.text())
      .then((cssText) => {
        const m = cssText.match(/url\((https:\/\/fonts\.gstatic\.com[^)]+\.woff2)\)/i);
        if (!m) return null;
        return fetch(m[1]).then((r) => r.arrayBuffer());
      })
      .then((buf) => {
        if (!buf || !(buf instanceof ArrayBuffer)) {
          sendResponse({ ok: false });
          return;
        }
        const bytes = new Uint8Array(buf);
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        }
        const b64 = btoa(bin);
        fontCache.set(fam, b64);
        sendResponse({ ok: true, b64 });
      })
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }

  if (msg.type === "NUDGE_RELAY_TO_TOP" && sender && sender.tab) {
    chrome.tabs
      .sendMessage(
        sender.tab.id,
        {
          type: "NUDGE_FROM_CHILD",
          fromFrameId: sender.frameId,
          payload: msg.payload,
        },
        { frameId: 0 }
      )
      .then((res) => sendResponse(res || { ok: true }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }

  if (msg.type === "NUDGE_RELAY_TO_CHILDREN" && sender && sender.tab) {
    chrome.tabs
      .sendMessage(sender.tab.id, {
        type: "NUDGE_FROM_TOP",
        payload: msg.payload,
      })
      .then((res) => sendResponse(res || { ok: true }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }
});
