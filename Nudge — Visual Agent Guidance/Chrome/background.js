// Nudge v10.4 — Chrome MV3 Service Worker (All-Frames + Srcdoc Iframe Parity + CSP-Safe Font Cache + Always On Browse Auto-Start)
const fontCache = new Map();

async function execAcrossFrames(tabId, opts) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      matchOriginAsFallback: true,
      ...opts,
    });
    return true;
  } catch (_) {}

  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      ...opts,
    });
    return true;
  } catch (_) {}

  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      ...opts,
    });
    return true;
  } catch (err) {
    console.error("[Nudge] Injection failed:", err);
    return false;
  }
}

async function injectAllFrames(tabId, options = {}) {
  // 1. Inject universal framework bridge in MAIN world across all frames (including sandboxed/srcdoc)
  await execAcrossFrames(tabId, {
    world: "MAIN",
    files: ["page-bridge.js"],
  });

  // 2. If auto-started by Always On, flag all frames to boot in Browse mode so normal page clicks are never intercepted
  if (options && options.autoStart) {
    await execAcrossFrames(tabId, {
      func: () => {
        window.__NUDGE_AUTO_START__ = true;
      },
    });
  }

  // 3. Inject Nudge layout-core + content UI in ISOLATED world across all frames (including sandboxed/srcdoc)
  await execAcrossFrames(tabId, {
    files: ["layout-core.js", "content.js"],
  });
}

async function toggleNudge(tab) {
  if (!tab || !tab.id) return;

  const url = tab.url || "";
  if (
    url.startsWith("chrome:") ||
    url.startsWith("chrome-extension:") ||
    url.startsWith("edge:") ||
    url.startsWith("about:")
  ) {
    return;
  }

  try {
    const response = await chrome.tabs.sendMessage(
      tab.id,
      { type: "NUDGE_TOGGLE" },
      { frameId: 0 }
    );
    if (response && response.ok) return;
  } catch (_) {}

  await injectAllFrames(tab.id, { autoStart: false });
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

  if (msg.type === "NUDGE_SET_ALWAYS_ON") {
    const enabled = Boolean(msg.enabled);
    const persist = () =>
      chrome.storage && chrome.storage.local
        ? chrome.storage.local.set({ nudge_always_on: enabled }).then(() => ({ ok: true, enabled }))
        : Promise.resolve({ ok: true, enabled });
    if (enabled && chrome.permissions && typeof chrome.permissions.request === "function") {
      chrome.permissions
        .request({ origins: ["<all_urls>"] })
        .catch(() => true)
        .then(() => persist())
        .then((res) => sendResponse(res))
        .catch(() => sendResponse({ ok: true, enabled }));
      return true;
    }
    persist()
      .then((res) => sendResponse(res))
      .catch(() => sendResponse({ ok: true, enabled }));
    return true;
  }
});

if (chrome.tabs && chrome.tabs.onUpdated) {
  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status !== "complete") return;
    const url = (tab && tab.url) || "";
    if (!url.startsWith("http://") && !url.startsWith("https://")) return;
    if (!chrome.storage || !chrome.storage.local) return;
    chrome.storage.local
      .get("nudge_always_on")
      .then((res) => {
        if (res && res.nudge_always_on) {
          injectAllFrames(tabId, { autoStart: true });
        }
      })
      .catch(() => {});
  });
}
