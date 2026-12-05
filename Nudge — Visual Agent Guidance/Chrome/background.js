// Nudge v11.9.0 — Chrome MV3 Service Worker (Session-Persisted Active Tabs + Per-Site Always On + Bulletproof Per-Frame Cross-Origin Iframe Penetration + Dynamic Subframe Auto-Reinjection + CSP-Safe Font Cache + Cross-Origin CSS Reader)
const api = typeof chrome !== "undefined" ? chrome : browser;
const fontCache = new Map();
const cssCache = new Map();
const MAX_CSS_CACHE = 30;
const ACTIVE_TABS_KEY = "nudge_active_tabs";
const ALWAYS_ON_ORIGINS_KEY = "nudge_always_on_origins";
const activeTabsFallback = new Set();

function normalizeOrigin(raw) {
  if (typeof raw !== "string" || !raw.trim()) return "";
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    return u.origin;
  } catch (_) {
    return "";
  }
}

async function readActiveTabs() {
  if (api.storage && api.storage.session) {
    try {
      const res = await api.storage.session.get(ACTIVE_TABS_KEY);
      if (res && Array.isArray(res[ACTIVE_TABS_KEY])) {
        const set = new Set(res[ACTIVE_TABS_KEY].filter((id) => typeof id === "number"));
        activeTabsFallback.clear();
        set.forEach((id) => activeTabsFallback.add(id));
        return set;
      }
    } catch (_) {}
  }
  return new Set(activeTabsFallback);
}

async function writeActiveTabs(tabSet) {
  activeTabsFallback.clear();
  tabSet.forEach((id) => activeTabsFallback.add(id));
  if (api.storage && api.storage.session) {
    try {
      await api.storage.session.set({ [ACTIVE_TABS_KEY]: Array.from(tabSet) });
    } catch (_) {}
  }
}

async function addActiveTab(tabId) {
  if (typeof tabId !== "number") return;
  activeTabsFallback.add(tabId);
  const tabs = await readActiveTabs();
  tabs.add(tabId);
  await writeActiveTabs(tabs);
}

async function removeActiveTab(tabId) {
  if (typeof tabId !== "number") return;
  activeTabsFallback.delete(tabId);
  const tabs = await readActiveTabs();
  tabs.delete(tabId);
  await writeActiveTabs(tabs);
}

async function isTabActive(tabId) {
  if (typeof tabId !== "number") return false;
  const tabs = await readActiveTabs();
  return tabs.has(tabId);
}

async function getAlwaysOnOrigins() {
  if (!api.storage || !api.storage.local) return [];
  try {
    const res = await api.storage.local.get(ALWAYS_ON_ORIGINS_KEY);
    const list = res && Array.isArray(res[ALWAYS_ON_ORIGINS_KEY]) ? res[ALWAYS_ON_ORIGINS_KEY] : [];
    const deduped = [];
    const seen = new Set();
    for (let i = 0; i < list.length; i += 1) {
      const norm = normalizeOrigin(list[i]);
      if (norm && !seen.has(norm)) {
        seen.add(norm);
        deduped.push(norm);
      }
    }
    return deduped;
  } catch (_) {
    return [];
  }
}

async function setAlwaysOnOrigin(rawOrigin, enabled) {
  const origin = normalizeOrigin(rawOrigin);
  if (!origin) {
    return { ok: false, enabled: false, origin: "" };
  }
  const current = await getAlwaysOnOrigins();
  const nextSet = new Set(current);
  if (enabled) {
    nextSet.add(origin);
  } else {
    nextSet.delete(origin);
  }
  const nextList = Array.from(nextSet);
  if (api.storage && api.storage.local) {
    try {
      await api.storage.local.set({ [ALWAYS_ON_ORIGINS_KEY]: nextList });
    } catch (_) {}
  }
  return { ok: true, enabled: Boolean(enabled), origin, origins: nextList };
}

if (chrome.tabs && chrome.tabs.onRemoved) {
  chrome.tabs.onRemoved.addListener((tabId) => {
    removeActiveTab(tabId);
  });
}

async function execAcrossFrames(tabId, opts) {
  if (chrome.webNavigation && typeof chrome.webNavigation.getAllFrames === "function") {
    try {
      const frames = await chrome.webNavigation.getAllFrames({ tabId });
      if (Array.isArray(frames) && frames.length > 0) {
        const results = await Promise.allSettled(
          frames.map((f) =>
            chrome.scripting.executeScript({
              target: { tabId, frameIds: [f.frameId] },
              ...opts,
            })
          )
        );
        return results.some((r) => r.status === "fulfilled");
      }
    } catch (_) {}
  }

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

async function injectSingleFrame(tabId, frameId) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId, frameIds: [frameId] },
      world: "MAIN",
      files: ["page-bridge.js"],
    });
  } catch (_) {}

  try {
    await chrome.scripting.executeScript({
      target: { tabId, frameIds: [frameId] },
      files: ["layout-core.js", "feature-core.js", "content.js"],
    });
    return true;
  } catch (_) {
    return false;
  }
}

async function injectMissingSubframes(tabId) {
  if (!chrome.webNavigation || typeof chrome.webNavigation.getAllFrames !== "function") {
    return false;
  }
  try {
    const frames = await chrome.webNavigation.getAllFrames({ tabId });
    if (!Array.isArray(frames) || frames.length === 0) return false;
    const subframes = frames.filter((f) => f && f.frameId !== 0);
    if (subframes.length === 0) return true;
    await Promise.allSettled(subframes.map((f) => injectSingleFrame(tabId, f.frameId)));
    return true;
  } catch (_) {
    return false;
  }
}

async function relayToChildren(tabId, payload) {
  const message = {
    type: "NUDGE_FROM_TOP",
    payload,
  };
  if (chrome.webNavigation && typeof chrome.webNavigation.getAllFrames === "function") {
    try {
      const frames = await chrome.webNavigation.getAllFrames({ tabId });
      if (Array.isArray(frames) && frames.length > 0) {
        const subframes = frames.filter((f) => f && f.frameId !== 0);
        if (subframes.length > 0) {
          await Promise.allSettled(
            subframes.map((f) =>
              chrome.tabs.sendMessage(tabId, message, { frameId: f.frameId }).catch(() => null)
            )
          );
        }
        return { ok: true, delivered: subframes.length };
      }
    } catch (_) {}
  }

  return chrome.tabs
    .sendMessage(tabId, message)
    .then((res) => res || { ok: true })
    .catch(() => ({ ok: false }));
}

async function injectAllFrames(tabId, options = {}) {
  await addActiveTab(tabId);

  // 1. Inject universal framework bridge in MAIN world across all frames individually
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

  // 3. Inject Nudge layout-core + feature-core + content UI in ISOLATED world across all frames individually
  await execAcrossFrames(tabId, {
    files: ["layout-core.js", "feature-core.js", "content.js"],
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
    if (response && response.ok) {
      if (response.active) {
        await addActiveTab(tab.id);
        await injectMissingSubframes(tab.id);
      } else {
        await removeActiveTab(tab.id);
      }
      return;
    }
  } catch (_) {}

  await injectAllFrames(tab.id, { autoStart: false });
}

chrome.action.onClicked.addListener((tab) => {
  toggleNudge(tab);
});

if (chrome.webNavigation && chrome.webNavigation.onCompleted) {
  chrome.webNavigation.onCompleted.addListener(async (details) => {
    if (!details || details.frameId === 0) return;
    if (!(await isTabActive(details.tabId))) return;
    injectSingleFrame(details.tabId, details.frameId);
  });
}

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
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      })
      .then((cssText) => {
        const m = cssText.match(/url\((https:\/\/fonts\.gstatic\.com[^)]+\.woff2)\)/i);
        if (!m) return null;
        return fetch(m[1]).then((r) => {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.arrayBuffer();
        });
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

  if (msg.type === "NUDGE_FETCH_STYLESHEET" && msg.url) {
    const url = String(msg.url).trim();
    if (!/^https?:\/\//i.test(url)) {
      sendResponse({ ok: false, error: "Invalid stylesheet URL" });
      return;
    }
    if (cssCache.has(url)) {
      sendResponse({ ok: true, cssText: cssCache.get(url) });
      return;
    }
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      })
      .then((cssText) => {
        if (cssCache.size >= MAX_CSS_CACHE) {
          const oldestKey = cssCache.keys().next().value;
          if (oldestKey !== undefined) cssCache.delete(oldestKey);
        }
        cssCache.set(url, cssText);
        sendResponse({ ok: true, cssText });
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

  if (msg.type === "NUDGE_REINJECT_FRAMES" && sender && sender.tab) {
    addActiveTab(sender.tab.id)
      .then(() => injectMissingSubframes(sender.tab.id))
      .then((ok) => sendResponse({ ok }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }

  if (msg.type === "NUDGE_RELAY_TO_CHILDREN" && sender && sender.tab) {
    relayToChildren(sender.tab.id, msg.payload)
      .then((res) => sendResponse(res || { ok: true }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }

  if (msg.type === "NUDGE_GET_ALWAYS_ON") {
    const rawOrigin = msg.origin || (sender && sender.tab && sender.tab.url) || "";
    const origin = normalizeOrigin(rawOrigin);
    if (!origin) {
      sendResponse({ ok: true, enabled: false });
      return;
    }
    getAlwaysOnOrigins()
      .then((origins) => sendResponse({ ok: true, enabled: origins.includes(origin) }))
      .catch(() => sendResponse({ ok: true, enabled: false }));
    return true;
  }

  if (msg.type === "NUDGE_SET_ALWAYS_ON") {
    const enabled = Boolean(msg.enabled);
    const rawOrigin = msg.origin || (sender && sender.tab && sender.tab.url) || "";
    const origin = normalizeOrigin(rawOrigin);
    if (!origin) {
      sendResponse({ ok: false, enabled: false });
      return;
    }
    const persist = () => setAlwaysOnOrigin(origin, enabled);
    if (enabled && chrome.permissions && typeof chrome.permissions.request === "function") {
      chrome.permissions
        .request({ origins: [`${origin}/*`] })
        .catch(() => true)
        .then(() => persist())
        .then((res) => sendResponse(res))
        .catch(() => sendResponse({ ok: true, enabled, origin }));
      return true;
    }
    persist()
      .then((res) => sendResponse(res))
      .catch(() => sendResponse({ ok: true, enabled, origin }));
    return true;
  }
});

if (chrome.tabs && chrome.tabs.onUpdated) {
  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status !== "complete") return;
    const origin = normalizeOrigin((tab && tab.url) || "");
    if (!origin) return;
    getAlwaysOnOrigins()
      .then((origins) => {
        if (origins.includes(origin)) {
          injectAllFrames(tabId, { autoStart: true });
        }
      })
      .catch(() => {});
  });
}
