// Nudge v5.1 — Chrome / Chromium MV3 Service Worker (Cross-Origin Iframe Relay + Screenshot)
async function injectAllFrames(tabId) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      matchOriginAsFallback: true,
      files: ["content.js"],
    });
    return;
  } catch (_) {}

  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      files: ["content.js"],
    });
    return;
  } catch (_) {}

  try {
    await chrome.scripting.executeScript({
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
    url.startsWith("chrome:") ||
    url.startsWith("chrome-extension:") ||
    url.startsWith("edge:") ||
    url.startsWith("about:") ||
    url.startsWith("https://chromewebstore.google.com")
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
  } catch (_) {
    // Content script not yet injected on this tab
  }

  await injectAllFrames(tab.id);
}

chrome.action.onClicked.addListener((tab) => {
  toggleNudge(tab);
});

// Chrome MV3 requires sendResponse + return true for async listeners
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || !msg.type) return false;

  if (msg.type === "NUDGE_CAPTURE_SCREENSHOT") {
    const windowId = sender && sender.tab ? sender.tab.windowId : undefined;
    chrome.tabs
      .captureVisibleTab(windowId, { format: "png" })
      .then((dataUrl) => sendResponse({ ok: true, dataUrl }))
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

  return false;
});
