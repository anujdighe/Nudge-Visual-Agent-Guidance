// Nudge v5.0 — Background Script (Firefox MV3, Bulletproof Cross-Origin & Sandboxed Iframe Relay)
const api = typeof browser !== "undefined" ? browser : chrome;

async function injectAllFrames(tabId) {
  // First try injecting into all frames including about:blank / srcdoc / sandboxed iframes (Firefox 128+)
  try {
    await api.scripting.executeScript({
      target: { tabId, allFrames: true },
      matchOriginAsFallback: true,
      files: ["content.js"],
    });
    return;
  } catch (_) {}

  // Fallback for Firefox 109–127 without matchOriginAsFallback
  try {
    await api.scripting.executeScript({
      target: { tabId, allFrames: true },
      files: ["content.js"],
    });
    return;
  } catch (_) {}

  // Final fallback: top frame only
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
    if (response && response.ok) {
      return;
    }
  } catch (_) {
    // Not yet injected on this tab
  }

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

  if (msg.type === "NUDGE_RELAY_TO_CHILDREN" && sender && sender.tab) {
    return api.tabs
      .sendMessage(sender.tab.id, {
        type: "NUDGE_FROM_TOP",
        payload: msg.payload,
      })
      .catch(() => ({ ok: false }));
  }
});
