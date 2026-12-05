(() => {
  const api =
    typeof browser !== "undefined"
      ? browser
      : typeof chrome !== "undefined"
      ? chrome
      : null;
  const HOST_ID = "nudge-shadow-host";
  const IS_CHILD_FRAME = (() => { try { return window.self !== window.top; } catch (_) { return true; } })();
  const FRAME_TAG = IS_CHILD_FRAME ? (location.host || redactSensitiveUrl(location.href).slice(0, 60) || "sandboxed-iframe") : "";
  const STORAGE_KEY = "nudge_flow_v92_" + location.origin + "_" + (location.pathname || "/");
  const getCurrentPath = () => (location.pathname || "/") + (location.hash || "");
  const ICON_URI = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAK9UlEQVR42u1bb2wcxRX/vZnZ29s939nGTgISDQ0olQgNahtFKqlahEBKoaJSCkEtIqEtNFAVvqD2CwI5Lv2A1JKqCgiJFkWiiA9xq0qV+iGVKpUiAioYUJ0aSkhKDCghNvhP8dl3MzuvH2b3bn0+3x/7HKehI60cZWf35r157/1+7+0boJXBTNcOsML/yLh2gBWYqZW5zSftZokhity/D8vP9XzjS8z6yyRwGay9mq1p6TWrMxgkFCDEP9jiFJH38ttTf3oNQ7dFi9bevgKYMADCINlNd53ZoGSwF9buEdLbSjILgMCs11D4lBLIA8DgaB420iMQ4rcmmnvm309f/CEGWGAQDBC3roABFhgkCwCb7566n0g8JLzcemuKYDPHDEQAQLTm0sceCo6FkaQCEiqE1bNnme3Pjv+m52CtTI0VEE+8dPexi4Kezzwpva7brJ6BjbQhQIBInNcBgNkyYIX0lPAKiPQnh+em3vvh+0Of/7ieEqie8BtvP9Xrhz1HpF/YbubGNQEKRMvebSmAVp5mBiLbMUUwA0YF67yoNPNKqTi1c+y5yyZrlaAW+DwAJ3zhiPSC7WburCYS3grNEx//h8HMTecqSciHhBamthDeiQjwzNxZrfze7X5oj2y8/dTOMWDayUq8wAJ2H2Y5dBtFm+8a/53M9t+yUuGJ3G4GGcKdNwTwvcZKIgLen7A4/MI8MgqdUULVK7QK1nvR/MTvjz+97tZE1qoCYri44nsf/sgL1j1u5ic0udC67CEEoDXQVyD8/Vd9LT1z7JTB1x+aRD4gWO60ElirbL+n58bvO3FowxOJzAJgwhDs5XecXi+kesTqGUuEFZEey4A2gI6AsnEuYCL3fyZafJW0+zv1SXWeNp1VABGU1TNWSPXI5XecXo8hWIBJbNs3rABimVF7Zaan10Yl21rIWtqcgwzhory7ersIngKUbH5lM85ikme9jroCkY1KVmZ6emVG7QWIt+0bVoSBAbFldL/ShfHXhQqvtLrIy4U6JYGPZix+cmsO+24MYSLAU0BXllpSqYmA2XkH6oKAew/O4PljZRQC6gw6MFvhhWRN8U1vZt0XR7fsNwKDg7bUPbGVVLjFmiJWivOJBRRCt4v5YKHwDBccIwtYu1iB3TlCT84973U4GIJIWFMEqXBLqXtiKwYHrQAAQXSNUAGYEXXid5IAVs+PKeYFUrhAuRQX4A4HwdT7I6ECCKJrqjzA0hWd/iGi6pWGupki49i7BkK4Hf/C5R6UrHkOK4lCre6Sk1k5s+StbM2qcnvLgCRg5F2Dbw5OwvcIvTnC0V/2oTsmP3QOMgsiEFsDBm+tKIDAEc7RUALoCgi+IuSya5dNJTKLJKM8d8mrC36W3bWWWXRVAZ/icV6XuaSokqTa+JAgxQWtgOlZxvi0hdaLiVBXIDrCE85LBSS7vef6AF+5KoOsV40XHHOJPxwt4eSZaMG9C0cB8d9dO/wl57xxUuOt9w1Cn8ArcIfz2gVMBNhYMopJimWXJ8yVUMkcLbt4ccEpwDFEWkSoBAGFHKEv73KGknFJFF0oCkhY4aOHZ/HGSQ0dAXdcF2DXDt+ZOgEH7s5j3jhi9erbGnc+No1cltqOB20poFFxs2PFzFSgG35H4y+vl1EywI4rPQB+xdfDLCGM5xdyBBnDpeX2IFK1syuNiptdgYDyO2sJOZ/QnSOUDeB7VDdrlMLFg/Fpi/mSs4B2ILKpAtLFzXtuChcVN9OwNDYeraR6XjeBSmoHi9JqqlrkposlHtmbhxdnle1AZEsKYAsEGeDHt4RLznv9hMbxD8w5yehq+cKl/QIP7AoXrOXN9wyCDLkdWq4CLANRTXGzUJO6JlFZm+Wls0lSxFyN92nS06p7RnZ5a1HNSlvZjHthurhZTwHLEZ4A5LIEQQvRTlA1deYWLSEJgO2uRTUqbt5z0+LiJjpQreG4ODJbYtz5i+kFFaF0XBkdc0xvSttVc6OmFlAIadX8Vxvg+ZHykrscZAhZb3Vqgy3HAGZHOeulpJ1QQj5cuipkbetxYNWSodriZsdrhRZrOlQnd7NVRVXmoj6+p91wTRXAXIWpJMI2ytySb3q15MOy2+kkm0vPS9Nry4CNFlLvNVMAM5DxnNCZFuwkH7rsrBy54JUeggChqvS2r0DI+Y62FksMHbnQH2RoAdMslnjVrUAtldjkQ8Lhv5Xw0psa2gCFkHBgX94VIFI8ILGKA3fnoa0TJJuJ78U7+OjhWbxxQkNb4Ntfy+LoY30wluFJwr0HZ/DiP8soR8A9NwXYd2OIsmFkVHxvtAwh6NwqgBnwFOHkGYN/feDMtS9PKGnAj2GpNjMMs0svMsnqynFW150j6AjwpCNaUgKSgdB3sJvcS0jXmrmA7xFC39HgQugWt5RfphdaGwiTrK6kgXzgXuBJN2kqLnyWDTBX5gX3pFhjGEx/qCxpR1pyWUJZMzZdLHFpv6y4Q6Pob2MuIQRw4rTBy29p6IgRZAjfuTaLr16VQWSBqzcpHB3VYDCkIEx+wlACKK8VEarQVlGlrVICE1MWP92bxwPfChFZLKKy9WDPAugJCUMvlPDcX+crbjXyZH8lVrz2jsEND36MfJYQMZDNEMIsoViya6eA2sRFSWA+JGTa6CBKILJsnBV0ZQhau/dNFxn5wJlPSTO6gipC6AbQuiZEqMIJ2ixDJxBZCF11Z7bElXclX38qlhKntQygJ5c0SdAiaD3vmGC9kYbIdAHzuwemkfFoSXcxFugOCX/c3+s6xiwQ+OlKcacVQO0HW06VqwTV7/ZIQ2S9AmYtoiR5vZIu/e7tIoR+851Pf3FmahE5YpnjBgmS7Qrve1RpdWlVWekCpu8RokgscCVtFt4rG1eKY26s4ErbDVovpCQyxw0SNEJCXc8MbpbMpEnSy29pmMgxv9pWl4YFzD15SAlkPUI25duf3bDwXpChhhBb23ZDwikjgc96cYoZTEKBQCOJ8rD5BxP3yUzvQTP3kSGillLksgaM5QqcHT3Qh+7cuWt1SSi7FMCLoxo3759EV/xhxPdoSStgZqOCPhWVJ+8//uv+x5WL7vwSmTkQQbbqAhkPyBJBGwdnnBRQrDPXRruWfERJLKOVe3URKW7pFOTabrr8aostL7150po5WOaXAEBgYED40/0jbIqjQoUAs21VCZWKbqq4KZtUjtKBrlEQbBZbBLlAKcgRpnTbDS+9aCtUCDbFUX+6fwQDA0JtO32zHB6i8ubvjx8iGfyc9WxEaK1ZssIS5x1L9D3X1LDnevcdLzHRTo70d8NX39Ho8glTswzfa95mz2BLMlDQc4dGh6i8bd+rnhp+apsBmKLymWcgph4U0u9mW27Zk9PFzYQm79jiIbI+zCr0niWFmeHjGn9+rYzunFtmmGmG5cxC+iIqT01GZfMMwDT8FIwAiLEb4uSzl5y1kXlYeAXBDLOc4mZ3nDEWQgEpXOqcQGWnLi92j0KOUMi538z5zYkMM4zwCsJG5uGTz15yFrshAIrPAg5RFB8ieGLzXePXqWBd2wcmrAUMACGokvGtpgt8NOP6AVwTRbNnqgcmThza8MTiAxNuGmEAtPH4WLc7MpPbbkqTbZ8aSSBSR6ubyTeCukXC+71epGdfKRVndo5t3jidPkaXwnxigGnsucsmN95+aqcfiiMqWN/2oakEIn1vdclAI6hLAN8dmlofH5qaqR6aSp0h/P+xubov+VQfnKyJCZ/Oo7PpcYEfnm7Vxi7Y4/P/Beyx9lzIIj9qAAAAAElFTkSuQmCC";

  if (window.__NUDGE_ANNOTATOR__) {
    if (IS_CHILD_FRAME) {
      try {
        if (api && api.runtime && api.runtime.sendMessage) {
          const p = api.runtime.sendMessage({ type: "NUDGE_RELAY_TO_TOP", payload: { action: "CHILD_HELLO" } });
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      } catch (_) {}
    } else {
      window.__NUDGE_ANNOTATOR__.toggle();
    }
    return;
  }

  // ---------------------------------------------------------------------------
  // State (Collapsed by default, follows OS theme automatically)
  // ---------------------------------------------------------------------------
  const systemDarkMq =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  const IS_AUTO_START = Boolean(window.__NUDGE_AUTO_START__);
  if (IS_AUTO_START) {
    try { delete window.__NUDGE_AUTO_START__; } catch (_) { window.__NUDGE_AUTO_START__ = false; }
  }

  function clampSoundVolume(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 0.7;
    return Math.max(0, Math.min(1, Math.round(n * 100) / 100));
  }

  const hasExtStorage = Boolean(api && api.storage && api.storage.local);

  let initialSoundVolume = 0.7;
  let initialSidebarSide = "right";
  let initialPauseAnimations = false;
  let initialOutputDetail = "standard";
  if (!hasExtStorage) {
    try {
      const storedVol = window.localStorage && window.localStorage.getItem("nudgeSoundVolume");
      if (storedVol !== null && storedVol !== "") {
        initialSoundVolume = clampSoundVolume(parseFloat(storedVol));
      }
      const storedSide = window.localStorage && window.localStorage.getItem("nudgeSidebarSide");
      if (storedSide === "left" || storedSide === "right") {
        initialSidebarSide = storedSide;
      }
      const storedPause = window.localStorage && window.localStorage.getItem("nudgePauseAnimations");
      if (storedPause === "true") {
        initialPauseAnimations = true;
      }
      const storedDetail = window.localStorage && window.localStorage.getItem("nudgeOutputDetail");
      if (storedDetail === "compact" || storedDetail === "standard" || storedDetail === "detailed") {
        initialOutputDetail = storedDetail;
      }
    } catch (_) {}
  }

  function normalizeSidebarSide(val) {
    return val === "left" ? "left" : "right";
  }

  function normalizeOutputDetail(val) {
    return val === "compact" || val === "detailed" ? val : "standard";
  }

  const state = {
    active: true,
    collapsed: IS_AUTO_START ? true : false,
    mode: IS_AUTO_START ? "browse" : "annotate", // "annotate" | "browse"
    theme: systemDarkMq && systemDarkMq.matches ? "dark" : "light",
    themeManual: false,
    soundEnabled: true,
    soundVolume: initialSoundVolume,
    pauseAnimations: initialPauseAnimations,
    outputDetail: initialOutputDetail,
    multiSelectEls: [],
    drawerOpen: false,
    optionsOpen: false,
    command: "",
    annotations: [],
    nextNumber: 1,
    hoveredEl: null,
    editingId: null,
    pendingTarget: null,
    orbState: "active", // "active" | "idle" | "copied" | "capturing"
    screenshot: null,
    lightboxOpen: false,
    shortcutsOpen: false,
    frozen: false,
    pendingIntent: "",
    popTab: "comment",
    sidebarOpen: false,
    sidebarSide: initialSidebarSide, // "right" | "left"
    sidebarTab: "props", // "props" | "code"
    codeFileTab: "html", // "html" | "css" | "states" | "tokens" | "js"
    sidebarWidth: 338,
    ctxSubOpen: "",
    commentMode: false, // Figma-style C key quick comment mode!
    devMode: false,
    alwaysOn: false,
    devErrorsEnabled: false,
    devPanelOpen: false,
    settingsOpen: false,
    devTab: "errors",
    devSearch: "",
    devErrors: [],
    devNetwork: [],
    devExpandedErrKey: null,
    devExpandedNetId: null,
    devReplayingId: null,
  };

  // ---------------------------------------------------------------------------
  // Full-Context DOM, CSS, HTML & JS-Signal Extractor
  // ---------------------------------------------------------------------------
  const NOISE_CLASS_RE =
    /^(ng-tns-|ng-star-inserted|ng-trigger-|ng-animating|_ngcontent-|_nghost-|svelte-[a-z0-9]+|css-[a-z0-9]{5,}|sc-[a-z0-9]{5,}|jsx-[0-9]+|emotion-[a-z0-9]+|nudge-)/i;

  const NOISE_ATTR_RE = /^(_ngcontent|_nghost|ng-reflect-|data-v-|data-svelte|data-nudge)/i;

  function isOwnElement(node) {
    if (!node) return false;
    if (node.id === HOST_ID) return true;
    const root = node.getRootNode && node.getRootNode();
    if (root && root.host && root.host.id === HOST_ID) return true;
    return false;
  }

  function deepElementFromPoint(x, y) {
    if (typeof document.elementFromPoint !== "function") return null;
    let el = document.elementFromPoint(x, y);
    let depth = 0;
    while (el && el.shadowRoot && typeof el.shadowRoot.elementFromPoint === "function" && depth < 12) {
      if (el.id === HOST_ID || isOwnElement(el)) return el;
      const inner = el.shadowRoot.elementFromPoint(x, y);
      if (!inner || inner === el || isOwnElement(inner)) break;
      el = inner;
      depth++;
    }
    return el;
  }


  const INTERACTIVE_PROMOTE_SEL =
    'button, a[href], input, select, textarea, label, summary, [role="button"], [role="option"], [role="menuitem"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"]';

  function promoteHit(el, bypassPromote = false) {
    if (!el || el === document.documentElement || el === document.body) return el;
    if (bypassPromote) return el;
    // Climb out of SVG primitives (<path>, <circle>, <rect>, <line>, <g>, etc.)
    const svgRoot = el.closest && el.closest("svg");
    const base = svgRoot && !isOwnElement(svgRoot) ? svgRoot : el;
    // Promote inner spans/icons to their interactive control (buttons, pills, links, options)
    const ctrl = base.closest && base.closest(INTERACTIVE_PROMOTE_SEL);
    if (ctrl && !isOwnElement(ctrl)) return ctrl;
    // Also promote icon/svg hits inside custom clickable divs (cursor: pointer)
    if (svgRoot && base.parentElement && !isOwnElement(base.parentElement)) {
      const pStyle = window.getComputedStyle(base.parentElement);
      if (pStyle && pStyle.cursor === "pointer") return base.parentElement;
    }
    return base;
  }

  function cssEscape(str) {
    if (typeof CSS !== "undefined" && CSS.escape) return CSS.escape(str);
    return String(str).replace(/([ !"#$%&'()*+,.\/:;<=>?@[\\\]^`{|}~])/g, "\\$1");
  }

  function getSemanticClasses(el) {
    if (!el.classList || el.classList.length === 0) return [];
    return Array.from(el.classList).filter(
      (c) => c && c.length <= 48 && !NOISE_CLASS_RE.test(c)
    );
  }

  function getShortLabel(el) {
    const tag = el.tagName.toLowerCase();
    if (el.id && !NOISE_CLASS_RE.test(el.id)) return `${tag}#${el.id}`;
    const testId =
      el.getAttribute("data-testid") ||
      el.getAttribute("data-qa") ||
      el.getAttribute("data-cy");
    if (testId) return `${tag}[data-testid="${testId}"]`;
    const classes = getSemanticClasses(el).slice(0, 2);
    if (classes.length) return `${tag}.${classes.join(".")}`;
    return tag;
  }

  const SENSITIVE_ATTR_RE = /^(value|data-.*(token|secret|key|auth|csrf|session))$/i;

  function redactSensitiveUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    const SENSITIVE_PARAM_RE = /(token|key|secret|auth|session|sig|code|pass|pwd|jwt|csrf|nonce|api[_-]?key|access[_-]?token)/i;
    try {
      const u = new URL(raw, window.location.href);
      let changed = false;
      for (const [k] of u.searchParams.entries()) {
        if (SENSITIVE_PARAM_RE.test(k)) {
          u.searchParams.set(k, "[REDACTED]");
          changed = true;
        }
      }
      return changed ? u.toString() : raw;
    } catch (_) {
      return raw.replace(/([?&])([^=&]+)=([^&#]*)/g, (m, sep, k, v) =>
        SENSITIVE_PARAM_RE.test(k) ? `${sep}${k}=[REDACTED]` : m
      );
    }
  }

  // Shallow, character-capped HTML serializer (never clones huge DOM subtrees & redacts secrets/inputs)
  function getCleanOuterHtml(el) {
    if (!el || el.nodeType !== 1) return "";
    const MAX_LEN = 720;
    const VOID_TAGS = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
    let out = "";

    const walk = (node, depth) => {
      if (out.length >= MAX_LEN) return;
      if (node.nodeType === 3) {
        const txt = (node.textContent || "").replace(/\s+/g, " ");
        if (txt.trim()) out += txt.slice(0, MAX_LEN - out.length);
        return;
      }
      if (node.nodeType !== 1 || isOwnElement(node)) return;
      const tag = node.tagName.toLowerCase();
      if (tag === "script" || tag === "style" || tag === "noscript") return;
      // Redact password & hidden inputs completely
      if (tag === "input") {
        const t = (node.getAttribute("type") || "").toLowerCase();
        if (t === "hidden") return; // Strip hidden CSRF/token inputs completely
        if (t === "password") {
          out += `<input type="password" value="[REDACTED]">`;
          return;
        }
      }
      if (tag === "textarea") {
        out += `<textarea>[REDACTED]</textarea>`;
        return;
      }
      let open = `<${tag}`;
      if (node.attributes) {
        for (let i = 0; i < node.attributes.length; i++) {
          const name = node.attributes[i].name;
          let val = node.attributes[i].value || "";
          if (NOISE_ATTR_RE.test(name)) continue;
          if (name === "class") {
            const kept = getSemanticClasses(node);
            if (!kept.length) continue;
            val = kept.join(" ");
          } else if (SENSITIVE_ATTR_RE.test(name)) {
            val = "[REDACTED]";
          } else if (name === "href" || name === "action" || name === "src") {
            val = val.startsWith("data:") ? "[data-uri]" : val.split("?")[0].split("#")[0];
          }
          if (val.length > 96) val = val.slice(0, 93) + "...";
          open += ` ${name}="${val.replace(/"/g, "&quot;")}"`;
        }
      }
      open += ">";
      out += open;
      if (VOID_TAGS.has(tag)) return;
      if (depth < 4) {
        for (let c = node.firstChild; c && out.length < MAX_LEN; c = c.nextSibling) {
          walk(c, depth + 1);
        }
      }
      if (out.length < MAX_LEN) out += `</${tag}>`;
    };

    try {
      walk(el, 0);
      out = out.replace(/\s+/g, " ").trim();
      return out.length >= MAX_LEN ? out.slice(0, MAX_LEN - 4) + " ..." : out;
    } catch (_) {
      return "";
    }
  }

  function getJsSignals(el) {
    const signals = [];
    if (!el || !el.attributes) return signals;

    for (let i = 0; i < el.attributes.length; i++) {
      const { name, value } = el.attributes[i];
      if (NOISE_ATTR_RE.test(name)) continue;

      // Inline JS event handlers (onclick, onchange, onsubmit, etc.)
      if (/^on[a-z]+$/i.test(name)) {
        signals.push(`${name}="${value.slice(0, 120)}"`);
        continue;
      }
      // Alpine / HTMX / Vue / Stimulus / Livewire / interactive state attrs
      if (
        /^(hx-|x-on:|x-model|x-data|@|v-on:|data-action|data-controller|data-state|data-target|aria-expanded|aria-selected|aria-checked|aria-controls|href|action|src|method|type|name|disabled|role)$/i.test(
          name
        )
      ) {
        let outVal = value;
        if (/^(href|action|src)$/i.test(name) && outVal) {
          outVal = outVal.startsWith("data:") ? "[data-uri]" : outVal.split("?")[0].split("#")[0];
        }
        signals.push(
          outVal ? `${name}="${outVal.slice(0, 90)}"` : name
        );
      }
    }

    // Inline <script> inside the element if any
    const inlineScript = el.querySelector && el.querySelector("script");
    if (inlineScript && inlineScript.textContent && inlineScript.textContent.trim()) {
      const code = inlineScript.textContent.replace(/\s+/g, " ").trim().slice(0, 160);
      signals.push(`inline <script>: ${code}`);
    }

    // Parent form action if button/input inside a form
    if (el.form && el.form.getAttribute("action")) {
      const rawAction = el.form.getAttribute("action");
      const cleanAction = rawAction.startsWith("data:") ? "[data-uri]" : rawAction.split("?")[0].split("#")[0];
      signals.push(`form.action="${cleanAction}"`);
    }

    return signals;
  }

  function getUniqueSelector(el) {
    if (!el || el.nodeType !== 1) return "";
    if (el.id && !NOISE_CLASS_RE.test(el.id)) {
      const idSel = `#${cssEscape(el.id)}`;
      try {
        if (document.querySelectorAll(idSel).length === 1) return idSel;
      } catch (_) {}
    }

    const testAttr = ["data-testid", "data-qa", "data-cy"].find((a) =>
      el.hasAttribute(a)
    );
    if (testAttr) {
      const val = el.getAttribute(testAttr);
      const attrSel = `[${testAttr}="${val.replace(/"/g, '\\"')}"]`;
      try {
        if (document.querySelectorAll(attrSel).length === 1) return attrSel;
      } catch (_) {}
    }

    const parts = [];
    let curr = el;
    let depth = 0;

    while (
      curr &&
      curr.nodeType === 1 &&
      curr !== document.documentElement &&
      depth < 5
    ) {
      let part = curr.tagName.toLowerCase();

      if (curr.id && !NOISE_CLASS_RE.test(curr.id)) {
        part = `#${cssEscape(curr.id)}`;
        parts.unshift(part);
        break;
      }

      const classes = getSemanticClasses(curr).slice(0, 2);
      if (classes.length) {
        part += "." + classes.map(cssEscape).join(".");
      }

      const parent = curr.parentElement;
      if (parent) {
        const sameTag = Array.from(parent.children).filter(
          (child) => child.tagName === curr.tagName
        );
        if (sameTag.length > 1) {
          const idx = sameTag.indexOf(curr) + 1;
          part += `:nth-of-type(${idx})`;
        }
      }

      parts.unshift(part);
      const candidate = parts.join(" > ");
      try {
        if (document.querySelectorAll(candidate).length === 1) {
          return candidate;
        }
      } catch (_) {}

      curr = parent;
      depth++;
    }

    return parts.join(" > ");
  }


  function getLandmarkPath(el) {
    const segs = [];
    let curr = el;
    let depth = 0;
    while (curr && curr.nodeType === 1 && curr !== document.body && curr !== document.documentElement && depth < 5) {
      const tag = curr.tagName.toLowerCase();
      if (
        depth === 0 ||
        tag.includes("-") ||
        ["header", "nav", "main", "section", "article", "aside", "footer", "form", "dialog"].includes(tag) ||
        curr.id
      ) {
        segs.unshift(getShortLabel(curr));
      }
      curr = curr.parentElement;
      depth++;
    }
    return segs.slice(-4);
  }

  function probeComponentInfo(el) {
    if (!el || el.nodeType !== 1) return null;
    try {
      delete document.documentElement.dataset.nudgeProbeResult;
      el.setAttribute("data-nudge-probe", "1");
      document.dispatchEvent(new CustomEvent("nudge:probe-component"));
      el.removeAttribute("data-nudge-probe");
      const raw = document.documentElement.dataset.nudgeProbeResult;
      delete document.documentElement.dataset.nudgeProbeResult;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.framework || parsed.source)) return parsed;
      }
    } catch (_) {
      try { el.removeAttribute("data-nudge-probe"); } catch (_2) {}
    }

    // Universal HTML / CSS / Web Component fallback when no JS framework is present
    const tag = el.tagName.toLowerCase();
    if (tag.includes("-")) {
      return { framework: "WebComponent", chain: [`<${tag}>`], source: "" };
    }
    const chain = getLandmarkPath(el);
    return chain.length ? { framework: "HTML", chain, source: "" } : null;
  }

  function getElementSourceLocation(el, comp) {
    const fc = (typeof globalThis !== "undefined" && globalThis.__NUDGE_FEATURE_CORE__) || null;
    const norm = (raw) => {
      if (!raw || typeof raw !== "string") return "";
      const cleaned = fc && typeof fc.normalizeSourcePath === "function" ? fc.normalizeSourcePath(raw) : raw.trim();
      return cleaned || "";
    };
    const fromComp = comp && (comp.sourceLocation || comp.source);
    if (fromComp) {
      const n = norm(fromComp);
      if (n) return n;
    }
    if (el && typeof el.getAttribute === "function") {
      const attrSrc = el.getAttribute("data-nudge-source");
      if (attrSrc) {
        const n = norm(attrSrc);
        return n || attrSrc.trim();
      }
    }
    return "";
  }

  function getKeyIdentifyingAttrs(el) {
    if (!el || typeof el.getAttribute !== "function") return [];
    const keys = ["data-testid", "aria-label", "role", "name"];
    const out = [];
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const v = el.getAttribute(k);
      if (v && String(v).trim()) {
        out.push(`${k}="${String(v).trim().replace(/"/g, "'")}"`);
      }
    }
    return out;
  }

  function getHumanElementLabel(el) {
    if (!el || el.nodeType !== 1) return "";
    const fc = (typeof globalThis !== "undefined" && globalThis.__NUDGE_FEATURE_CORE__) || null;
    if (!fc || typeof fc.formatHumanElementLabel !== "function") {
      return getShortLabel(el);
    }
    const rawText = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
    return fc.formatHumanElementLabel({
      tag: el.tagName ? el.tagName.toLowerCase() : "element",
      role: el.getAttribute ? el.getAttribute("role") || "" : "",
      type: el.getAttribute ? el.getAttribute("type") || "" : "",
      text: rawText.slice(0, 60),
      ariaLabel: el.getAttribute ? el.getAttribute("aria-label") || "" : "",
      placeholder: el.getAttribute ? el.getAttribute("placeholder") || "" : "",
      alt: el.getAttribute ? el.getAttribute("alt") || "" : "",
      name: el.getAttribute ? el.getAttribute("name") || "" : "",
      id: el.id || "",
      classes: el.classList ? Array.from(el.classList) : [],
    });
  }

  function getElementSummary(el) {
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el) || {
      display: "", position: "", width: "", height: "", flexDirection: "",
      justifyContent: "", alignItems: "", gap: "", fontFamily: "", fontSize: "",
      fontWeight: "", lineHeight: "", color: "", backgroundColor: "", padding: "",
      margin: "", borderWidth: "", border: "", borderRadius: "", boxShadow: "",
      opacity: "1", zIndex: "auto",
    };
    const rawText = (el.innerText || el.textContent || "")
      .replace(/\s+/g, " ")
      .trim();
    const comp = probeComponentInfo(el);
    const sourceLocation = getElementSourceLocation(el, comp);
    const humanLabel = getHumanElementLabel(el);
    const keyAttrs = getKeyIdentifyingAttrs(el);

    return {
      tag: el.tagName.toLowerCase(),
      shortLabel: getShortLabel(el),
      humanLabel,
      sourceLocation,
      keyAttrs,
      id: el.id || "",
      classes: getSemanticClasses(el).slice(0, 10),
      ariaLabel:
        el.getAttribute("aria-label") ||
        el.getAttribute("placeholder") ||
        el.getAttribute("alt") ||
        "",
      text: rawText.length > 180 ? rawText.slice(0, 180) + "…" : rawText,
      component: comp,
      htmlSnippet: getCleanOuterHtml(el),
      jsSignals: getJsSignals(el),
      rect: {
        x: Math.round(rect.left + window.scrollX),
        y: Math.round(rect.top + window.scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      },
      styles: {
        display: cs.display,
        position: cs.position,
        width: cs.width,
        height: cs.height,
        flexDirection: cs.display.includes("flex") ? cs.flexDirection : "",
        justifyContent:
          cs.display.includes("flex") || cs.display.includes("grid")
            ? cs.justifyContent
            : "",
        alignItems:
          cs.display.includes("flex") || cs.display.includes("grid")
            ? cs.alignItems
            : "",
        gap: cs.gap,
        fontFamily: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        padding: cs.padding,
        margin: cs.margin,
        border: cs.borderWidth && cs.borderWidth !== "0px" ? cs.border : "",
        borderRadius: cs.borderRadius,
        boxShadow: cs.boxShadow && cs.boxShadow !== "none" ? cs.boxShadow : "",
        opacity: cs.opacity !== "1" ? cs.opacity : "",
        zIndex: cs.zIndex && cs.zIndex !== "auto" ? cs.zIndex : "",
      },
    };
  }

  function resolveAnnotationElement(ann) {
    if (ann.el && document.contains(ann.el)) return ann.el;
    try {
      const found = document.querySelector(ann.selector);
      if (found) {
        ann.el = found;
        return found;
      }
    } catch (_) {}
    return null;
  }


  const FREEZE_STYLE_ID = "nudge-freeze-animations-style";
  const pausedWebAnimations = new Set();
  const pausedVideos = new Set();

  function isAnimationInsideHost(anim) {
    try {
      const target = anim && anim.effect && anim.effect.target;
      if (!target) return false;
      if (isOwnElement(target)) return true;
      if (typeof target.closest === "function" && target.closest("#" + HOST_ID)) return true;
      const host = document.getElementById(HOST_ID);
      if (host && (host === target || (typeof host.contains === "function" && host.contains(target)))) return true;
    } catch (_) {}
    return false;
  }

  function applyFreezeState(frozen) {
    let styleEl = document.getElementById(FREEZE_STYLE_ID);
    if (frozen) {
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = FREEZE_STYLE_ID;
        styleEl.textContent =
          "*:not(#nudge-shadow-host), *:not(#nudge-shadow-host)::before, *:not(#nudge-shadow-host)::after { animation-play-state: paused !important; transition: none !important; }";
        (document.head || document.documentElement).appendChild(styleEl);
      }
      if (typeof document.getAnimations === "function") {
        try {
          const anims = document.getAnimations();
          for (let i = 0; i < anims.length; i++) {
            const anim = anims[i];
            if (anim && anim.playState === "running" && !isAnimationInsideHost(anim)) {
              try {
                anim.pause();
                pausedWebAnimations.add(anim);
              } catch (_) {}
            }
          }
        } catch (_) {}
      }
      document.querySelectorAll("video").forEach((v) => {
        try {
          if (!v.paused && !v.ended) {
            v.pause();
            pausedVideos.add(v);
          }
        } catch (_) {}
      });
    } else {
      if (styleEl) styleEl.remove();
      pausedWebAnimations.forEach((anim) => {
        try {
          if (anim && typeof anim.play === "function") anim.play();
        } catch (_) {}
      });
      pausedWebAnimations.clear();
      pausedVideos.forEach((v) => {
        try {
          if (v && typeof v.play === "function") {
            const p = v.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
        } catch (_) {}
      });
      pausedVideos.clear();
    }
  }


  // ---------------------------------------------------------------------------
  // Live CSS Controller Engine (Non-Destructive Snapshots + Undo/Redo + Google Fonts)
  // ---------------------------------------------------------------------------
  const GOOGLE_FONTS = [
    "",
    "system-ui",
    "DM Sans",
    "Inter",
    "Plus Jakarta Sans",
    "Space Grotesk",
    "Bricolage Grotesque",
    "Outfit",
    "Manrope",
    "Sora",
    "Instrument Serif",
    "Playfair Display",
    "Fraunces",
    "Syne",
    "Poppins",
    "Montserrat",
    "Work Sans",
    "Rubik",
    "Lato",
    "IBM Plex Sans",
    "IBM Plex Mono",
    "JetBrains Mono",
    "Fira Code",
    "Space Mono",
    "Lora",
    "Merriweather",
  ];

  const loadedFonts = new Set();
  const fontFaceCache = new Set();
  async function ensureGoogleFont(family) {
    if (!family || family === "system-ui" || fontFaceCache.has(family)) return;
    fontFaceCache.add(family);
    try {
      if (api && api.runtime && api.runtime.sendMessage) {
        const res = await api.runtime.sendMessage({ type: "NUDGE_FETCH_FONT", family });
        if (res && res.ok && res.b64) {
          const bin = atob(res.b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          const face = new FontFace(family, bytes.buffer);
          await face.load();
          document.fonts.add(face);
        }
      }
    } catch (_) {}
  }

  function rgbToHex(rgbStr) {
    const rgb = parseRgb(rgbStr);
    if (!rgb || rgb.a === 0) return "#000000";
    const toH = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
    return "#" + toH(rgb.r) + toH(rgb.g) + toH(rgb.b);
  }

  // Stores original inline style per DOM element so Cancel / Delete / Reset restores cleanly
  const elementOriginals = new WeakMap();
  const tweakedElementsSet = new Set();
  const liveTweaksMap = new Map();
  const expandedLayers = new WeakSet();

  function getLiveTweakedElements() {
    const out = [];
    liveTweaksMap.forEach((tw, el) => {
      if (!el || !el.isConnected) {
        liveTweaksMap.delete(el);
        return;
      }
      if (countActiveTweaks(tw) > 0) out.push(el);
    });
    return out;
  }


  const PURE_TEXT_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "li", "label", "strong", "em", "small", "code", "blockquote", "figcaption", "dt", "dd", "td", "th"]);
  function isTextElement(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName.toLowerCase();
    const visibleText = (el.innerText || "").replace(/\s+/g, " ").trim();
    if (!visibleText) return false; // Icon-only buttons, SVGs, images, empty boxes -> NEVER text controls!
    if (PURE_TEXT_TAGS.has(tag)) return true;
    if (tag === "a" || tag === "button") return visibleText.length > 0;
    // Direct non-whitespace text node inside a leaf container
    for (let i = 0; i < el.childNodes.length; i++) {
      const n = el.childNodes[i];
      if (n.nodeType === 3 && n.textContent && n.textContent.trim().length > 0) return true;
    }
    return false;
  }

  function ensureElementSnapshot(el) {
    if (!el) return null;
    if (!elementOriginals.has(el)) {
      const cs = window.getComputedStyle(el);
      elementOriginals.set(el, {
        inlineStyle: el.getAttribute("style"),
        computed: {
          "border-radius": cs.borderRadius,
          padding: cs.padding,
          gap: cs.gap,
          opacity: cs.opacity,
          width: cs.width,
          height: cs.height,
          "font-family": cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
          "font-size": cs.fontSize,
          "font-weight": cs.fontWeight,
          "line-height": cs.lineHeight,
          "letter-spacing": cs.letterSpacing,
          color: cs.color,
          "background-color": cs.backgroundColor,
          "border-color": cs.borderColor,
          "border-width": cs.borderWidth,
          "border-style": cs.borderStyle,
          "padding-inline": cs.paddingLeft,
          "padding-block": cs.paddingTop,
          "margin-inline": cs.marginLeft,
          "margin-block": cs.marginTop,
          "font-style": cs.fontStyle,
          "text-align": cs.textAlign,
          "max-width": cs.maxWidth,
          position: cs.position,
        },
      });
    }
    return elementOriginals.get(el);
  }

  function recordPropOriginal(el, prop) {
    const snap = ensureElementSnapshot(el);
    if (!snap.touchedProps) snap.touchedProps = new Map();
    if (!snap.touchedProps.has(prop)) {
      snap.touchedProps.set(prop, {
        value: el.style.getPropertyValue(prop),
        priority: el.style.getPropertyPriority(prop),
      });
    }
  }

  const layoutObservers = new Set();

  function setTracked(el, prop, value) {
    if (!el || !el.style || !prop) return;
    recordPropOriginal(el, prop);
    tweakedElementsSet.add(el);
    el.style.setProperty(prop, String(value), "important");
  }

  function clearTracked(el, prop) {
    if (!el || !el.style || !prop) return;
    const snap = elementOriginals.get(el);
    if (!snap || !snap.touchedProps || !snap.touchedProps.has(prop)) return;
    const orig = snap.touchedProps.get(prop);
    if (orig && orig.value) el.style.setProperty(prop, orig.value, orig.priority || "");
    else el.style.removeProperty(prop);
    snap.touchedProps.delete(prop);
    if (snap.touchedProps.size === 0) tweakedElementsSet.delete(el);
  }

  function restoreElementTouchedProps(el) {
    const snap = elementOriginals.get(el);
    if (!snap || !snap.touchedProps) return;
    snap.touchedProps.forEach((orig, prop) => {
      if (orig.value) el.style.setProperty(prop, orig.value, orig.priority || "");
      else el.style.removeProperty(prop);
    });
  }

  let hiddenPreviewEls = new WeakSet();

  function clearAllTracked() {
    hiddenPreviewEls = new WeakSet();
    layoutObservers.forEach((obs) => {
      try { obs.disconnect(); } catch (_) {}
    });
    layoutObservers.clear();

    try {
      document.querySelectorAll("[data-nudge-clone]").forEach((clone) => {
        clone.__nudgeRemoving = true;
        clone.remove();
      });
    } catch (_) {}

    let revertedCount = 0;
    tweakedElementsSet.forEach((el) => {
      if (!el || !el.isConnected) return;
      restoreElementTouchedProps(el);
      const snap = elementOriginals.get(el);
      if (snap && snap.touchedProps) snap.touchedProps.clear();
      revertedCount++;
    });
    tweakedElementsSet.clear();
    liveTweaksMap.clear();
    return revertedCount;
  }

  function applyTweaksToElement(el, tweaks) {
    if (!el || !el.isConnected) return;
    ensureElementSnapshot(el);
    if (tweaks && countActiveTweaks(tweaks) > 0) {
      tweakedElementsSet.add(el);
      liveTweaksMap.set(el, { ...tweaks });
    } else {
      liveTweaksMap.delete(el);
    }
    // Restore only properties previously touched by Nudge (never clobber React/Vue inline styles!)
    restoreElementTouchedProps(el);

    if (!tweaks) return;
    for (const prop in tweaks) {
      const val = tweaks[prop];
      if (!val) continue;
      if (prop === "__custom__") {
        val.split(";").forEach((decl) => {
          const i = decl.indexOf(":");
          if (i !== -1) {
            const p = decl.slice(0, i).trim();
            const v = decl.slice(i + 1).trim();
            if (p && v) {
              setTracked(el, p, v);
            }
          }
        });
      } else {
        if (prop === "font-family") ensureGoogleFont(val.replace(/["']/g, "").split(",")[0].trim());
        setTracked(el, prop, val);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // v10.0: Live Site CSS Variables Extraction
  // ---------------------------------------------------------------------------
  const LC = (typeof globalThis !== "undefined" && globalThis.__NUDGE_LAYOUT_CORE__) || null;
  const FC = (typeof globalThis !== "undefined" && globalThis.__NUDGE_FEATURE_CORE__) || null;
  let _siteTokensCache = null;
  let _siteTokensCacheAt = 0;

  function extractSiteCssTokens(forceRefresh = false) {
    const now = Date.now();
    if (!forceRefresh && _siteTokensCache && now - _siteTokensCacheAt < 2500) {
      return _siteTokensCache;
    }
    const rawMap = new Map();
    const rootStyle = window.getComputedStyle(document.documentElement);
    const bodyStyle = document.body ? window.getComputedStyle(document.body) : null;

    const collectDecl = (styleDecl) => {
      if (!styleDecl) return;
      for (let i = 0; i < styleDecl.length; i++) {
        const prop = styleDecl[i];
        if (!prop || !prop.startsWith("--") || prop.startsWith("--nd-")) continue;
        if (rawMap.has(prop)) continue;
        let val = rootStyle.getPropertyValue(prop).trim();
        if (!val && bodyStyle) val = bodyStyle.getPropertyValue(prop).trim();
        if (!val) val = styleDecl.getPropertyValue(prop).trim();
        if (val) rawMap.set(prop, val);
      }
    };

    const walkRules = (rules) => {
      if (!rules) return;
      for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        if (!rule) continue;
        if (rule.style) collectDecl(rule.style);
        if (rule.cssRules) {
          try { walkRules(rule.cssRules); } catch (_) {}
        }
      }
    };

    try {
      const sheets = document.styleSheets || [];
      for (let i = 0; i < sheets.length; i++) {
        let rules = null;
        try { rules = sheets[i].cssRules; } catch (_) { continue; }
        walkRules(rules);
      }
    } catch (_) {}

    try { collectDecl(document.documentElement.style); } catch (_) {}
    try { if (document.body) collectDecl(document.body.style); } catch (_) {}

    const rawVars = [];
    rawMap.forEach((value, name) => rawVars.push({ name, value }));

    let categorized = { colors: [], spacing: [], radius: [], fontSizes: [], fontFamilies: [] };
    if (LC && typeof LC.categorizeCssTokens === "function") {
      categorized = LC.categorizeCssTokens(rawVars);
    } else {
      rawVars.forEach((v) => {
        if (/^#|^(rgba?|hsla?|oklch|oklab|color)\(/i.test(v.value)) categorized.colors.push(v);
        else if (/radius|round/i.test(v.name)) categorized.radius.push(v);
        else if (/space|gap|pad|margin/i.test(v.name)) categorized.spacing.push(v);
        else if (/font-?size|text-/i.test(v.name)) categorized.fontSizes.push(v);
        else if (/font/i.test(v.name) && !/^-?\d+(?:\.\d+)?(?:px|rem|em|%)?$/i.test(v.value)) categorized.fontFamilies.push(v);
      });
    }
    if (!categorized.fontFamilies) categorized.fontFamilies = [];
    _siteTokensCache = categorized;
    _siteTokensCacheAt = now;
    return categorized;
  }

  // ---------------------------------------------------------------------------
  // v11.0: Standalone HTML+CSS Copy, Clean SVG Copy, CSS State Cycling,
  //        Effective Background / WCAG Contrast, & Live Annotation Verify Loop
  // ---------------------------------------------------------------------------
  const STANDALONE_CSS_PROPS = [
    "display", "position", "top", "right", "bottom", "left", "z-index",
    "box-sizing", "width", "height", "min-width", "max-width", "min-height", "max-height",
    "margin-top", "margin-right", "margin-bottom", "margin-left",
    "padding-top", "padding-right", "padding-bottom", "padding-left",
    "flex-direction", "flex-wrap", "justify-content", "align-items", "align-content",
    "align-self", "flex-grow", "flex-shrink", "flex-basis", "gap", "row-gap", "column-gap", "order",
    "grid-template-columns", "grid-template-rows", "grid-auto-flow",
    "font-family", "font-size", "font-weight", "font-style", "line-height", "letter-spacing",
    "text-align", "text-decoration", "text-transform", "white-space", "color",
    "background-color", "background-image", "background-size", "background-position", "background-repeat",
    "border-top-width", "border-top-style", "border-top-color",
    "border-right-width", "border-right-style", "border-right-color",
    "border-bottom-width", "border-bottom-style", "border-bottom-color",
    "border-left-width", "border-left-style", "border-left-color",
    "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius",
    "box-shadow", "opacity", "overflow", "overflow-x", "overflow-y",
    "cursor", "outline", "outline-offset", "transform", "transform-origin", "will-change",
    "transition", "transition-property", "transition-duration", "transition-timing-function", "transition-delay",
    "animation", "animation-name", "animation-duration", "animation-timing-function", "animation-delay",
    "animation-iteration-count", "animation-direction", "animation-fill-mode", "animation-play-state",
    "filter", "backdrop-filter", "object-fit",
    "direction", "writing-mode", "user-select", "-webkit-font-smoothing",
    "font-variant-numeric", "font-feature-settings", "color-scheme",
    "overflow-wrap", "text-overflow",
  ];

  const TRANSITION_LONGHANDS = new Set([
    "transition-property", "transition-duration", "transition-timing-function", "transition-delay",
  ]);

  const ANIMATION_LONGHANDS = new Set([
    "animation-name", "animation-duration", "animation-timing-function", "animation-delay",
    "animation-iteration-count", "animation-direction", "animation-fill-mode", "animation-play-state",
  ]);

  const INHERITED_CSS_PROPS = new Set([
    "color", "font-family", "font-size", "font-weight", "font-style",
    "line-height", "letter-spacing", "text-align", "text-transform",
    "white-space", "cursor", "direction", "writing-mode", "user-select",
    "-webkit-font-smoothing", "font-variant-numeric", "font-feature-settings",
    "color-scheme", "overflow-wrap",
  ]);

  const PSEUDO_CSS_PROPS = [
    "content", "display", "position", "top", "right", "bottom", "left", "inset", "z-index",
    "width", "height", "margin", "padding", "background-color", "background-image", "color",
    "border", "border-width", "border-style", "border-color", "border-radius", "box-shadow",
    "opacity", "font-size", "font-weight", "transform", "transform-origin",
    "transition", "transition-property", "transition-duration", "transition-timing-function", "transition-delay",
    "animation", "animation-name", "animation-duration", "animation-timing-function", "animation-delay",
    "animation-iteration-count", "animation-direction", "animation-fill-mode", "animation-play-state",
    "pointer-events", "filter", "backdrop-filter",
  ];

  const VOID_HTML_TAGS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
  ]);

  const _baselineStyleCache = new Map();

  function cssPropToCamel(prop) {
    return String(prop).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
  }

  function readComputedProp(cs, prop) {
    if (!cs) return "";
    const direct = typeof cs.getPropertyValue === "function" ? cs.getPropertyValue(prop) : "";
    if (direct !== undefined && direct !== null && String(direct).trim() !== "") {
      return String(direct).trim();
    }
    const camel = cssPropToCamel(prop);
    const val = cs[camel] !== undefined ? cs[camel] : cs[prop];
    return val !== undefined && val !== null ? String(val).trim() : "";
  }

  function getBaselineTagStyle(tagLower) {
    if (_baselineStyleCache.has(tagLower)) return _baselineStyleCache.get(tagLower);
    const map = {};
    try {
      const host = document.createElement("div");
      host.setAttribute("data-nudge-internal", "1");
      host.style.cssText = "position:fixed;left:-99999px;top:-99999px;visibility:hidden;pointer-events:none;all:initial;";
      const probe = document.createElement(tagLower || "div");
      host.appendChild(probe);
      if (document.body) {
        document.body.appendChild(host);
        const pcs = window.getComputedStyle(probe);
        for (let i = 0; i < STANDALONE_CSS_PROPS.length; i++) {
          const p = STANDALONE_CSS_PROPS[i];
          map[p] = readComputedProp(pcs, p);
        }
        host.remove();
      }
    } catch (_) {}
    _baselineStyleCache.set(tagLower, map);
    return map;
  }

  function isDefaultNoopCssValue(prop, val) {
    if (!val) return true;
    const v = val.toLowerCase();
    if (prop === "background-color" && (v === "rgba(0, 0, 0, 0)" || v === "transparent")) return true;
    if ((prop === "background-image" || prop === "box-shadow" || prop === "transform" || prop === "filter" || prop === "backdrop-filter" || prop === "text-transform" || prop === "transition") && (v === "none" || v === "all 0s ease 0s")) return true;
    if ((prop === "letter-spacing" || prop === "gap" || prop === "row-gap" || prop === "column-gap" || prop === "font-style") && (v === "normal" || v === "0px")) return true;
    if (prop === "position" && v === "static") return true;
    if ((prop === "z-index" || prop === "top" || prop === "right" || prop === "bottom" || prop === "left" || prop === "min-width" || prop === "min-height") && (v === "auto" || v === "0px")) return true;
    if ((prop === "max-width" || prop === "max-height") && v === "none") return true;
    if (prop === "opacity" && v === "1") return true;
    if (prop === "order" && v === "0") return true;
    if ((prop === "overflow" || prop === "overflow-x" || prop === "overflow-y") && v === "visible") return true;
    if (prop.startsWith("margin-") || prop.startsWith("padding-") || prop.endsWith("-radius")) {
      if (v === "0px" || v === "0") return true;
    }
    if (prop.endsWith("-width") && prop.startsWith("border-") && (v === "0px" || v === "0")) return true;
    if (prop.endsWith("-style") && prop.startsWith("border-") && v === "none") return true;
    if (prop === "border" && (v === "none" || v === "0px none" || v.startsWith("0px none"))) return true;
    if (prop === "outline" && (v === "none" || v.startsWith("0px none") || v.includes(" none "))) return true;
    if (prop === "outline-offset" && (v === "0px" || v === "0")) return true;
    if (prop === "will-change" && v === "auto") return true;
    if (prop === "pointer-events" && v === "auto") return true;
    if (prop === "inset" && (v === "auto" || v === "0px")) return true;
    if (prop === "transition-property" && (v === "none" || v === "all")) return true;
    if ((prop === "transition-duration" || prop === "transition-delay") && (v === "0s" || v === "0ms")) return true;
    if (prop === "transition-timing-function" && v === "ease") return true;
    if (prop === "animation" && (v === "none" || v.startsWith("none 0s") || v === "0s ease 0s 1 normal none running none")) return true;
    if (prop === "animation-name" && v === "none") return true;
    if ((prop === "animation-duration" || prop === "animation-delay") && (v === "0s" || v === "0ms")) return true;
    if (prop === "animation-timing-function" && v === "ease") return true;
    if (prop === "animation-iteration-count" && v === "1") return true;
    if (prop === "animation-direction" && v === "normal") return true;
    if (prop === "animation-fill-mode" && v === "none") return true;
    if (prop === "animation-play-state" && v === "running") return true;
    if (prop === "direction" && v === "ltr") return true;
    if (prop === "writing-mode" && v === "horizontal-tb") return true;
    if (prop === "user-select" && v === "auto") return true;
    if ((prop === "font-variant-numeric" || prop === "font-feature-settings" || prop === "color-scheme" || prop === "overflow-wrap") && v === "normal") return true;
    if (prop === "text-overflow" && v === "clip") return true;
    if (prop === "-webkit-font-smoothing" && v === "auto") return true;
    return false;
  }

  function escapeHtmlText(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeHtmlAttr(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function getElementAttrsArray(node) {
    const out = [];
    if (!node || !node.attributes) return out;
    if (typeof node.attributes.length === "number") {
      for (let i = 0; i < node.attributes.length; i++) {
        const a = node.attributes[i];
        if (a && a.name) out.push({ name: a.name, value: a.value });
      }
    } else if (node.attributes instanceof Map) {
      node.attributes.forEach((value, name) => out.push({ name, value }));
    }
    return out;
  }

  function serializeStyleRuleDecls(styleDecl) {
    const pairs = extractRuleStylePairs(styleDecl);
    if (!pairs.length) return "";
    return pairs.map(([p, v]) => `${p}: ${v}`).join("; ") + ";";
  }

  function serializeKeyframesRule(rule) {
    if (!rule || !rule.name) return "";
    if (typeof rule.cssText === "string" && rule.cssText.trim().startsWith("@")) {
      return rule.cssText.replace(/\s+/g, " ").trim();
    }
    const frames = [];
    const sub = rule.cssRules || [];
    for (let i = 0; i < sub.length; i++) {
      const f = sub[i];
      if (!f) continue;
      const key = f.keyText || "";
      const decls = f.style ? serializeStyleRuleDecls(f.style) : "";
      if (key && decls) frames.push(`${key} { ${decls} }`);
    }
    if (!frames.length) return "";
    return `@keyframes ${rule.name} { ${frames.join(" ")} }`;
  }

  // v11.5 Runtime CSS.registerProperty & FontFace bridge cache
  const _runtimeRegisteredProps = new Map();
  let _runtimeFontsList = [];
  let _runtimeCssRequested = false;

  try {
    window.addEventListener("message", (ev) => {
      try {
        const d = ev && ev.data;
        if (!d || d.source !== "nudge-page-bridge" || d.type !== "NUDGE_RUNTIME_CSS_UPDATE") return;
        if (Array.isArray(d.properties)) {
          for (let i = 0; i < d.properties.length; i++) {
            const p = d.properties[i];
            if (p && typeof p.name === "string" && p.name.startsWith("--")) {
              _runtimeRegisteredProps.set(p.name, p);
            }
          }
        }
        if (Array.isArray(d.fonts)) {
          _runtimeFontsList = d.fonts.slice();
        }
      } catch (_) {}
    });
  } catch (_) {}

  function requestRuntimeCssFromBridge() {
    if (_runtimeCssRequested) return;
    _runtimeCssRequested = true;
    try {
      window.postMessage({ type: "NUDGE_GET_RUNTIME_CSS" }, "*");
    } catch (_) {}
  }

  function collectComponentCssSources(rootEl) {
    requestRuntimeCssFromBridge();
    const sources = [];
    const visitedSheets = new Set();
    const docBaseUri = (typeof document !== "undefined" && document.baseURI) || (typeof location !== "undefined" && location.href) || "";

    const flattenNestedSelector = (parentSel, childSel) => {
      if (!parentSel) return childSel;
      if (!childSel) return parentSel;
      const parents = String(parentSel).split(",").map((s) => s.trim()).filter(Boolean);
      const children = String(childSel).split(",").map((s) => s.trim()).filter(Boolean);
      const out = [];
      for (let pi = 0; pi < parents.length; pi++) {
        for (let ci = 0; ci < children.length; ci++) {
          const c = children[ci];
          out.push(c.includes("&") ? c.replace(/&/g, parents[pi]) : `${parents[pi]} ${c}`);
        }
      }
      return out.join(", ");
    };
    const isKeyframesRule = (rule) => {
      if (!rule) return false;
      if (rule.type === 7) return true;
      if (typeof CSSKeyframesRule !== "undefined" && rule instanceof CSSKeyframesRule) return true;
      if (rule.name && rule.cssRules && !rule.selectorText) {
        if (typeof rule.cssText === "string" && /^@(?:-[a-z]+-)?keyframes\b/i.test(rule.cssText.trim())) {
          return true;
        }
        try {
          if (rule.cssRules.length > 0 && typeof rule.cssRules[0].keyText === "string") return true;
        } catch (_) {}
      }
      return false;
    };
    const walkRules = (rules, activeMedia, parentSelector, sheetBaseUrl) => {
      if (!rules) return;
      for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        if (!rule) continue;
        if (isKeyframesRule(rule)) {
          const kfCss = serializeKeyframesRule(rule);
          if (kfCss) {
            sources.push({ type: "keyframes", name: rule.name, cssText: kfCss });
          }
          continue;
        }
        const rawCssText = typeof rule.cssText === "string" ? rule.cssText.trim() : "";
        if (rawCssText && /^@property\s+(--[a-zA-Z0-9_-]+)/i.test(rawCssText)) {
          const pm = rawCssText.match(/^@property\s+(--[a-zA-Z0-9_-]+)/i);
          if (pm) sources.push({ type: "property", name: pm[1], cssText: rawCssText.replace(/\s+/g, " ") });
          continue;
        }
        if (rule.type === 5 || (rawCssText && /^@font-face\b/i.test(rawCssText))) {
          if (rawCssText) {
            const fm = rawCssText.match(/font-family\s*:\s*([^;]+)/i);
            const fam = fm ? fm[1].split(",")[0].replace(/^["']|["']$/g, "").trim() : "";
            sources.push({ type: "font-face", family: fam, cssText: rawCssText.replace(/\s+/g, " "), baseUrl: sheetBaseUrl });
          }
          continue;
        }
        let nextParent = parentSelector || "";
        if (rule.selectorText && rule.style) {
          const resolvedSel = flattenNestedSelector(parentSelector, rule.selectorText);
          nextParent = resolvedSel;
          const decls = serializeStyleRuleDecls(rule.style);
          if (decls) {
            sources.push({
              type: "style",
              selectorText: resolvedSel,
              decls,
              media: activeMedia || "",
              baseUrl: sheetBaseUrl,
            });
          }
        }
        if (rule.cssRules) {
          let nextMedia = activeMedia || "";
          const cond = rule.conditionText || (rule.media && rule.media.mediaText) || "";
          if (cond && /\bprint\b/i.test(cond) && !/\bscreen\b/i.test(cond)) {
            continue;
          }
          if (rawCssText && /^@starting-style\b/i.test(rawCssText)) {
            nextMedia = "@starting-style";
          } else if (rawCssText && /^@container\b/i.test(rawCssText)) {
            const cm = rawCssText.match(/^(@container[^{]+)/i);
            nextMedia = cm ? cm[1].replace(/\s+/g, " ").trim() : `@container ${cond}`.trim();
          } else if (cond && /prefers-(?:reduced-motion|color-scheme)/i.test(cond)) {
            nextMedia = `@media ${String(cond).replace(/\s+/g, " ").trim()}`;
          }
          try { walkRules(rule.cssRules, nextMedia, nextParent, sheetBaseUrl); } catch (_) {}
        }
      }
    };

    const collectSheet = (sheet) => {
      if (!sheet || visitedSheets.has(sheet)) return;
      visitedSheets.add(sheet);
      const sheetBaseUrl = (sheet && sheet.href) || docBaseUri;
      const owner = sheet && sheet.ownerNode;
      const rawStyleText =
        owner && String(owner.tagName || "").toUpperCase() === "STYLE" && typeof owner.textContent === "string"
          ? owner.textContent
          : "";
      let rules = null;
      try {
        rules = sheet.cssRules;
      } catch (_) {
        const href = sheet && sheet.href;
        if (href && _xOriginSheetRawCssCache.has(href)) {
          const rawCss = _xOriginSheetRawCssCache.get(href);
          if (rawCss) sources.push({ type: "raw", cssText: rawCss, baseUrl: href });
        }
        return;
      }
      if (
        rawStyleText &&
        (/@layer\b|@supports\b|@property\b|@font-face\b|@starting-style\b|@container\b|&/.test(rawStyleText) ||
          !rules ||
          rules.length === 0)
      ) {
        sources.push({ type: "raw", cssText: rawStyleText, baseUrl: sheetBaseUrl });
      }
      walkRules(rules, "", "", sheetBaseUrl);
    };

    const collectRootSheets = (rootObj) => {
      if (!rootObj) return;
      try {
        const sheets = rootObj.styleSheets || [];
        for (let i = 0; i < sheets.length; i++) collectSheet(sheets[i]);
      } catch (_) {}
      try {
        const adopted = rootObj.adoptedStyleSheets || [];
        for (let i = 0; i < adopted.length; i++) collectSheet(adopted[i]);
      } catch (_) {}
    };

    collectRootSheets(document);

    // Enclosing ShadowRoot (if rootEl lives inside a Shadow DOM)
    try {
      if (rootEl && typeof rootEl.getRootNode === "function") {
        const rn = rootEl.getRootNode();
        if (rn && rn !== document && (rn.styleSheets || rn.adoptedStyleSheets)) {
          collectRootSheets(rn);
        }
      }
    } catch (_) {}

    // Descendant open shadowRoots inside rootEl
    try {
      if (rootEl && rootEl.nodeType === 1) {
        const queue = [rootEl];
        let scanned = 0;
        while (queue.length > 0 && scanned < 200) {
          const cur = queue.shift();
          scanned += 1;
          if (cur && cur.shadowRoot) {
            collectRootSheets(cur.shadowRoot);
          }
          const ch = cur && cur.children ? cur.children : [];
          for (let i = 0; i < ch.length; i++) queue.push(ch[i]);
        }
      }
    } catch (_) {}

    return sources;
  }

  function buildWaapiFallbackKeyframes(walkedNodes, existingKfNames) {
    const extraStateRules = [];
    const extraKeyframes = [];
    let waapiIdx = 0;

    for (let i = 0; i < walkedNodes.length; i++) {
      const w = walkedNodes[i];
      const node = w.el;
      if (!node || typeof node.getAnimations !== "function") continue;
      let anims = [];
      try { anims = node.getAnimations() || []; } catch (_) { anims = []; }
      for (let a = 0; a < anims.length; a++) {
        const anim = anims[a];
        if (!anim || !anim.effect || typeof anim.effect.getKeyframes !== "function") continue;
        if (anim.animationName && existingKfNames.has(anim.animationName)) continue;
        let frames = [];
        try { frames = anim.effect.getKeyframes() || []; } catch (_) { frames = []; }
        if (frames.length < 2) continue;

        const kfSteps = [];
        const skipKeys = new Set(["offset", "computedOffset", "easing", "composite"]);
        for (let f = 0; f < frames.length; f++) {
          const frame = frames[f];
          const offset = typeof frame.computedOffset === "number"
            ? frame.computedOffset
            : typeof frame.offset === "number"
            ? frame.offset
            : f / (frames.length - 1);
          const pct = Math.round(offset * 100) + "%";
          const decls = [];
          for (const [k, v] of Object.entries(frame)) {
            if (skipKeys.has(k) || v === undefined || v === null || v === "") continue;
            const kebab = k.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            decls.push(`${kebab}: ${v}`);
          }
          if (decls.length) kfSteps.push(`${pct} { ${decls.join("; ")}; }`);
        }
        if (kfSteps.length < 2) continue;

        const kfName = `nd-waapi-${waapiIdx++}`;
        existingKfNames.add(kfName);
        extraKeyframes.push(`@keyframes ${kfName} { ${kfSteps.join(" ")} }`);

        const timing = typeof anim.effect.getTiming === "function" ? (anim.effect.getTiming() || {}) : {};
        const dur = typeof timing.duration === "number" && timing.duration > 0 ? `${timing.duration}ms` : "300ms";
        const easing = timing.easing && timing.easing !== "linear" ? timing.easing : "linear";
        const iter = timing.iterations === Infinity ? "infinite" : (timing.iterations || 1);
        const dir = timing.direction && timing.direction !== "normal" ? ` ${timing.direction}` : "";
        const fill = timing.fill && timing.fill !== "none" ? ` ${timing.fill}` : "";
        if (w.stateClass) {
          if (w.provisional) w.treeNode.extraClasses.push(w.stateClass);
          extraStateRules.push(`.${w.stateClass} { animation: ${kfName} ${dur} ${easing} ${iter}${dir}${fill}; }`);
        }
      }
    }
    return { extraStateRules, extraKeyframes };
  }

  const TOGGLE_INTERACTIVE_SCRIPT = [
    "document.querySelectorAll('[role=\"switch\"],[aria-checked],[data-state=\"checked\"],[data-state=\"unchecked\"],[data-state=\"on\"],[data-state=\"off\"]').forEach(function(el) {",
    "  el.addEventListener('click', function() {",
    "    var on = el.getAttribute('aria-checked') === 'true' || el.getAttribute('data-state') === 'checked' || el.getAttribute('data-state') === 'on';",
    "    if (el.hasAttribute('aria-checked')) el.setAttribute('aria-checked', String(!on));",
    "    if (el.hasAttribute('data-state')) { var ds = el.getAttribute('data-state'); el.setAttribute('data-state', (ds === 'on' || ds === 'off') ? (on ? 'off' : 'on') : (on ? 'unchecked' : 'checked')); }",
    "  });",
    "});",
  ].join("\n");

  function serializeCleanSvgNodeForDefs(node) {
    if (!node || node.nodeType !== 1) return "";
    const tag = String(node.tagName || "").toLowerCase();
    const rawAttrs = getElementAttrsArray(node).filter((a) => {
      const l = String(a.name || "").toLowerCase();
      return !l.startsWith("on") && !l.startsWith("data-nudge");
    });
    const attrStr = rawAttrs.map((a) => `${a.name}="${escapeHtmlAttr(a.value)}"`).join(" ");
    const open = attrStr ? `<${tag} ${attrStr}>` : `<${tag}>`;
    const ch = node.childNodes || [];
    if (!ch.length) return `${open}</${tag}>`;
    const inner = [];
    for (let i = 0; i < ch.length; i++) {
      if (ch[i].nodeType === 1) inner.push(serializeCleanSvgNodeForDefs(ch[i]));
      else if (ch[i].nodeType === 3 && ch[i].textContent) inner.push(escapeHtmlText(ch[i].textContent));
    }
    return `${open}${inner.join("")}</${tag}>`;
  }

  function extractStandaloneBundle(rootEl) {
    if (!rootEl) {
      return {
        combined: "",
        html: "",
        css: "",
        statesCss: "",
        tokensCss: "",
        script: "",
        meta: {
          nodeCount: 0,
          capped: false,
          stateCount: 0,
          keyframeCount: 0,
          missingVars: [],
          fidelityMode: "fidelity",
          fidelityReasons: [],
          hasInteractiveScript: false,
          fontNames: [],
        },
      };
    }
    const MAX_NODES = 500;
    let nodeCount = 0;
    let capped = false;
    const ruleEntries = [];
    const walkedNodes = [];
    const fontSet = new Set();
    const seenTags = [];
    const nativeControls = [];
    const baseUrl = (typeof document !== "undefined" && document.baseURI) || (typeof location !== "undefined" && location.href) || "";
    let hasCustomToggle = false;
    let hasNativeCheckInput = false;
    let hasButtonElement = false;
    let hasFixedOrSticky = false;
    let needsStackingIsolation = false;
    let hasViewportUnits = false;
    const VIEWPORT_UNIT_RE = /\b\d+(?:\.\d+)?(?:d|s|l)?v[wh]\b/i;

    const cssSources = collectComponentCssSources(rootEl);

    // Pre-scan authored rules for explicit width declarations & viewport units
    const authoredWidthRules = [];
    for (let i = 0; i < cssSources.length; i++) {
      const s = cssSources[i];
      if (!s) continue;
      if (typeof s === "object" && s.selectorText && s.decls) {
        if (/(?:^|;)\s*width\s*:\s*(?!auto\b)[^;]+/i.test(s.decls)) {
          authoredWidthRules.push(s.selectorText);
        }
      }
    }

    function hasExplicitAuthoredWidth(node) {
      try {
        if (node && node.style && typeof node.style.getPropertyValue === "function") {
          const inlineW = node.style.getPropertyValue("width");
          if (inlineW && inlineW.trim() && inlineW.trim().toLowerCase() !== "auto") return true;
        }
        if (node && typeof node.matches === "function") {
          for (let i = 0; i < authoredWidthRules.length; i++) {
            try {
              if (node.matches(authoredWidthRules[i])) return true;
            } catch (_) {}
          }
        }
      } catch (_) {}
      return false;
    }

    function capturePseudo(node, pseudoName) {
      let pcs = null;
      try { pcs = window.getComputedStyle(node, pseudoName); } catch (_) { return ""; }
      if (!pcs) return "";
      const content = readComputedProp(pcs, "content");
      if (!content || content === "none" || content === "normal") return "";
      const pz = parseInt(readComputedProp(pcs, "z-index"), 10);
      if (!Number.isNaN(pz) && pz < 0) needsStackingIsolation = true;
      const transShort = readComputedProp(pcs, "transition");
      const hasTransShort = Boolean(transShort && !isDefaultNoopCssValue("transition", transShort));
      const transDur = readComputedProp(pcs, "transition-duration");
      const hasTransDur = Boolean(transDur && !isDefaultNoopCssValue("transition-duration", transDur));
      const animShort = readComputedProp(pcs, "animation");
      const hasAnimShort = Boolean(animShort && !isDefaultNoopCssValue("animation", animShort));
      const animName = readComputedProp(pcs, "animation-name");
      const hasAnimName = Boolean(animName && !isDefaultNoopCssValue("animation-name", animName));

      const parts = [];
      for (let i = 0; i < PSEUDO_CSS_PROPS.length; i++) {
        const prop = PSEUDO_CSS_PROPS[i];
        if (TRANSITION_LONGHANDS.has(prop) && (hasTransShort || !hasTransDur)) continue;
        if (ANIMATION_LONGHANDS.has(prop) && (hasAnimShort || !hasAnimName)) continue;
        const val = readComputedProp(pcs, prop);
        if (!val) continue;
        if (prop !== "content" && isDefaultNoopCssValue(prop, val)) continue;
        parts.push(`${prop}: ${val}`);
      }
      return parts.join("; ");
    }

    function walkNode(node, parentCs, isRoot, parentWalkIdx, prevSibWalkIdx) {
      if (!node) return null;
      if (node.nodeType === 3) {
        const txt = node.textContent || "";
        return txt ? { type: "text", text: txt } : null;
      }
      if (node.nodeType !== 1) return null;
      if (nodeCount >= MAX_NODES) {
        capped = true;
        return null;
      }
      nodeCount += 1;

      const tagLower = String(node.tagName || "div").toLowerCase();
      seenTags.push(tagLower);
      if (tagLower === "button") hasButtonElement = true;

      const cs = window.getComputedStyle(node);
      const base = getBaselineTagStyle(tagLower);

      // Check inline style for viewport units
      try {
        if (node.style && typeof node.style.cssText === "string" && VIEWPORT_UNIT_RE.test(node.style.cssText)) {
          hasViewportUnits = true;
        }
      } catch (_) {}

      // Track native form controls for fidelity classification
      if (tagLower === "select" || tagLower === "input") {
        const appVal = readComputedProp(cs, "appearance") || readComputedProp(cs, "-webkit-appearance") || "";
        nativeControls.push({
          tag: tagLower,
          type: tagLower === "input" ? String(node.getAttribute("type") || node.type || "text").toLowerCase() : "",
          appearance: appVal,
        });
      }

      const rawPos = readComputedProp(cs, "position");
      if (rawPos === "fixed" || rawPos === "sticky") {
        hasFixedOrSticky = true;
      }
      const rawZ = parseInt(readComputedProp(cs, "z-index"), 10);
      if (!Number.isNaN(rawZ) && rawZ < 0) {
        needsStackingIsolation = true;
      }

      // Dynamic sizing heuristic: avoid locking text-driven buttons/links/inline-flex to subpixel width
      const dispVal = readComputedProp(cs, "display");
      const hasTextContent = Boolean(node.textContent && node.textContent.trim().length > 0);
      const isTextDrivenInline =
        hasTextContent &&
        (tagLower === "button" || tagLower === "a" || dispVal === "inline-flex" || dispVal === "inline-block") &&
        !hasExplicitAuthoredWidth(node);

      const transShort = readComputedProp(cs, "transition");
      const hasTransShort = Boolean(transShort && !isDefaultNoopCssValue("transition", transShort));
      const transDur = readComputedProp(cs, "transition-duration");
      const hasTransDur = Boolean(transDur && !isDefaultNoopCssValue("transition-duration", transDur));
      const animShort = readComputedProp(cs, "animation");
      const hasAnimShort = Boolean(animShort && !isDefaultNoopCssValue("animation", animShort));
      const animName = readComputedProp(cs, "animation-name");
      const hasAnimName = Boolean(animName && !isDefaultNoopCssValue("animation-name", animName));

      const declParts = [];
      for (let i = 0; i < STANDALONE_CSS_PROPS.length; i++) {
        const prop = STANDALONE_CSS_PROPS[i];
        if (TRANSITION_LONGHANDS.has(prop) && (hasTransShort || !hasTransDur)) continue;
        if (ANIMATION_LONGHANDS.has(prop) && (hasAnimShort || !hasAnimName)) continue;
        let val = readComputedProp(cs, prop);
        if (!val) continue;
        if (prop === "position" && (val === "fixed" || val === "sticky")) {
          val = "relative";
        }
        if (prop === "width" && isTextDrivenInline && /^\d+(?:\.\d+)?px$/i.test(val)) {
          val = "fit-content";
        }
        if (prop === "font-family") {
          const stack = val.split(",");
          for (let fi = 0; fi < stack.length; fi++) {
            const fam = stack[fi].replace(/["']/g, "").trim();
            if (fam && !/^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-sans-serif|ui-serif|ui-monospace|-apple-system|blinkmacsystemfont)$/i.test(fam)) {
              fontSet.add(fam);
            }
          }
        }
        if (!isRoot && INHERITED_CSS_PROPS.has(prop) && parentCs) {
          const pVal = readComputedProp(parentCs, prop);
          if (pVal && pVal === val) continue;
        }
        if (base[prop] && base[prop] === val && !(prop === "position" && val === "relative")) {
          continue;
        }
        if (isDefaultNoopCssValue(prop, val)) continue;
        if (prop.endsWith("-color") && prop.startsWith("border-")) {
          const side = prop.slice(0, -6);
          const bw = readComputedProp(cs, side + "-width");
          const bs = readComputedProp(cs, side + "-style");
          if (!bw || bw === "0px" || !bs || bs === "none") continue;
        }
        declParts.push(`${prop}: ${val}`);
      }

      const mainEntryIdx = ruleEntries.length;
      ruleEntries.push({ decls: declParts.join("; ") });

      let beforeIdx = -1;
      const beforeDecls = capturePseudo(node, "::before");
      if (beforeDecls) {
        beforeIdx = ruleEntries.length;
        ruleEntries.push({ decls: beforeDecls, pseudo: "::before" });
        if (rawPos === "relative" || rawPos === "fixed" || rawPos === "sticky") {
          needsStackingIsolation = true;
        }
      }

      let afterIdx = -1;
      const afterDecls = capturePseudo(node, "::after");
      if (afterDecls) {
        afterIdx = ruleEntries.length;
        ruleEntries.push({ decls: afterDecls, pseudo: "::after" });
        if (rawPos === "relative" || rawPos === "fixed" || rawPos === "sticky") {
          needsStackingIsolation = true;
        }
      }

      const rawAttrs = getElementAttrsArray(node).filter((a) => {
        const l = String(a.name || "").toLowerCase();
        return l !== "style" && l !== "class";
      });
      const cleanedAttrs =
        FC && typeof FC.cleanComponentAttributes === "function"
          ? FC.cleanComponentAttributes(rawAttrs, baseUrl)
          : Object.fromEntries(rawAttrs.map((a) => [a.name, a.value]));

      // Preserve lang attribute explicitly if present on node
      if (node.lang && !("lang" in cleanedAttrs)) {
        cleanedAttrs.lang = String(node.lang);
      }

      // Preserve img.currentSrc || img.src (absolutized)
      if (tagLower === "img") {
        const rawSrc = (node.currentSrc && String(node.currentSrc).trim()) || (node.src && String(node.src).trim()) || cleanedAttrs.src || "";
        if (rawSrc) {
          try {
            cleanedAttrs.src = /^(?:https?:|data:|blob:)/i.test(rawSrc) ? rawSrc : (baseUrl ? new URL(rawSrc, baseUrl).href : rawSrc);
          } catch (_) {
            cleanedAttrs.src = rawSrc;
          }
        }
      }

      // Preserve live DOM checked/disabled states on form controls
      if (tagLower === "input") {
        const inputType = String(cleanedAttrs.type || node.type || "").toLowerCase();
        if (inputType === "checkbox" || inputType === "radio") {
          hasNativeCheckInput = true;
          if (node.checked === true && !("checked" in cleanedAttrs)) {
            cleanedAttrs.checked = "";
          }
        }
      }
      if (node.disabled === true && !("disabled" in cleanedAttrs)) {
        cleanedAttrs.disabled = "";
      }

      // Detect ARIA / data-state switch or toggle
      const roleVal = String(cleanedAttrs.role || "").toLowerCase();
      const dsVal = String(cleanedAttrs["data-state"] || "").toLowerCase();
      const isNativeToggleInput = tagLower === "input" && (String(cleanedAttrs.type || "").toLowerCase() === "checkbox" || String(cleanedAttrs.type || "").toLowerCase() === "radio");
      if (
        !isNativeToggleInput &&
        (roleVal === "switch" ||
          "aria-checked" in cleanedAttrs ||
          dsVal === "checked" ||
          dsVal === "unchecked" ||
          dsVal === "on" ||
          dsVal === "off")
      ) {
        hasCustomToggle = true;
      }

      // Inline referenced <svg><use href="#id"> symbols into hidden <defs>
      const inlinedSvgDefs = [];
      if (tagLower === "svg") {
        try {
          const uses = typeof node.querySelectorAll === "function" ? node.querySelectorAll("use") : [];
          const addedDefIds = new Set();
          const rootNode = typeof node.getRootNode === "function" ? node.getRootNode() : document;
          for (let u = 0; u < uses.length; u++) {
            const uEl = uses[u];
            const hrefVal = uEl.getAttribute("href") || uEl.getAttribute("xlink:href") || "";
            if (!hrefVal || !hrefVal.startsWith("#")) continue;
            const refId = hrefVal.slice(1);
            if (!refId || addedDefIds.has(refId)) continue;
            // Skip if already defined inside this <svg>
            if (typeof node.querySelector === "function") {
              try {
                if (node.querySelector(`[id="${refId.replace(/"/g, '\"')}"]`)) continue;
              } catch (_) {}
            }
            let targetDef = null;
            if (rootNode && typeof rootNode.getElementById === "function") {
              targetDef = rootNode.getElementById(refId);
            }
            if (!targetDef && typeof document.getElementById === "function") {
              targetDef = document.getElementById(refId);
            }
            if (targetDef && targetDef.nodeType === 1) {
              const dt = String(targetDef.tagName || "").toLowerCase();
              if (dt === "symbol" || dt === "g" || dt === "path" || dt === "circle" || dt === "rect" || dt === "polygon") {
                addedDefIds.add(refId);
                inlinedSvgDefs.push(serializeCleanSvgNodeForDefs(targetDef));
              }
            }
          }
        } catch (_) {}
      }

      const treeNode = {
        type: "el",
        tag: tagLower,
        attrs: cleanedAttrs,
        mainEntryIdx,
        beforeIdx,
        afterIdx,
        extraClasses: [],
        inlinedSvgDefs,
        children: [],
      };

      const myWalkIdx = walkedNodes.length;
      walkedNodes.push({
        el: node,
        treeNode,
        parentIndex: parentWalkIdx,
        prevSiblingIndex: prevSibWalkIdx,
        stateClass: "",
        provisional: false,
      });

      const childNodes = node.childNodes || [];
      let lastElChildWalkIdx = -1;
      for (let i = 0; i < childNodes.length; i++) {
        if (nodeCount >= MAX_NODES) {
          capped = true;
          break;
        }
        const ch = childNodes[i];
        const prevIdxForChild = ch && ch.nodeType === 1 ? lastElChildWalkIdx : -1;
        const childRes = walkNode(ch, cs, false, myWalkIdx, prevIdxForChild);
        if (childRes) {
          treeNode.children.push(childRes);
          if (childRes.type === "el") {
            for (let w = walkedNodes.length - 1; w >= myWalkIdx; w--) {
              if (walkedNodes[w].treeNode === childRes) {
                lastElChildWalkIdx = w;
                break;
              }
            }
          }
        }
      }

      return treeNode;
    }

    const tree = walkNode(rootEl, null, true, -1, -1);

    // Emit isolation: isolate on .nd-c0 when negative z-index or positioned pseudo-elements exist
    if (needsStackingIsolation && ruleEntries.length > 0) {
      const rootDecls = ruleEntries[0].decls || "";
      if (!/\bisolation\s*:/i.test(rootDecls)) {
        ruleEntries[0].decls = rootDecls ? `${rootDecls}; isolation: isolate` : "isolation: isolate";
      }
    }

    const deduped =
      FC && typeof FC.dedupeCssRules === "function"
        ? FC.dedupeCssRules(ruleEntries)
        : { classMap: [], cssText: "" };

    // Assign stable per-node class anchors for state-rule remapping
    const classUsage = new Map();
    let maxClassNum = -1;
    for (let i = 0; i < deduped.classMap.length; i++) {
      const c = deduped.classMap[i];
      if (!c) continue;
      const m = c.match(/^nd-c(\d+)$/);
      if (m) maxClassNum = Math.max(maxClassNum, parseInt(m[1], 10));
    }
    for (let i = 0; i < walkedNodes.length; i++) {
      const baseCls = deduped.classMap[walkedNodes[i].treeNode.mainEntryIdx] || "";
      if (baseCls) classUsage.set(baseCls, (classUsage.get(baseCls) || 0) + 1);
    }

    let nextClassNum = maxClassNum + 1;
    const nodeEntries = walkedNodes.map((w) => {
      const baseCls = deduped.classMap[w.treeNode.mainEntryIdx] || "";
      if (baseCls && classUsage.get(baseCls) === 1) {
        w.stateClass = baseCls;
        w.provisional = false;
      } else {
        w.stateClass = `nd-c${nextClassNum++}`;
        w.provisional = true;
      }
      return {
        className: w.stateClass,
        parentIndex: w.parentIndex,
        prevSiblingIndex: w.prevSiblingIndex,
        tag: w.treeNode ? w.treeNode.tag : String(w.el.tagName || "").toLowerCase(),
        attrs: w.treeNode ? w.treeNode.attrs : {},
        matches: (sel) => {
          try { return typeof w.el.matches === "function" && w.el.matches(sel); } catch (_) { return false; }
        },
      };
    });

    // Check matched authored CSS rules for viewport units (vw/vh/dvh)
    if (!hasViewportUnits) {
      for (let i = 0; i < cssSources.length && !hasViewportUnits; i++) {
        const s = cssSources[i];
        if (s && typeof s === "object" && s.selectorText && s.decls && VIEWPORT_UNIT_RE.test(s.decls)) {
          for (let n = 0; n < walkedNodes.length; n++) {
            try {
              if (typeof walkedNodes[n].el.matches === "function" && walkedNodes[n].el.matches(s.selectorText)) {
                hasViewportUnits = true;
                break;
              }
            } catch (_) {}
          }
        }
      }
    }

    // Extract full-fidelity interactive states, pseudo-elements, @keyframes, @property, @font-face, and referenced CSS variables
    let stateResult = {
      stateRules: [],
      stateCssText: "",
      keyframes: [],
      keyframesCssText: "",
      referencedVars: [],
      missingVars: [],
      rootVarsCssText: "",
      propertiesCssText: "",
      fontFacesCssText: "",
      themeVarsCssText: "",
      tokensCssText: "",
      usedClasses: [],
      stateCount: 0,
      keyframeCount: 0,
    };
    const fontNames = Array.from(fontSet).slice(0, 6);
    if (FC && typeof FC.extractComponentStateCss === "function") {
      const varCsPool = [];
      const addCsForNode = (el) => {
        if (!el || el.nodeType !== 1) return;
        try { const c = window.getComputedStyle(el); if (c) varCsPool.push(c); } catch (_) {}
        try { const cb = window.getComputedStyle(el, "::before"); if (cb) varCsPool.push(cb); } catch (_) {}
        try { const ca = window.getComputedStyle(el, "::after"); if (ca) varCsPool.push(ca); } catch (_) {}
      };
      addCsForNode(rootEl);
      for (let i = 1; i < walkedNodes.length; i++) {
        addCsForNode(walkedNodes[i].el);
      }
      let anc = rootEl.parentElement;
      while (anc && anc.nodeType === 1) {
        try { const ac = window.getComputedStyle(anc); if (ac) varCsPool.push(ac); } catch (_) {}
        anc = anc.parentElement;
      }
      if (document.documentElement) {
        try {
          const docCs = window.getComputedStyle(document.documentElement);
          if (docCs && !varCsPool.includes(docCs)) varCsPool.push(docCs);
        } catch (_) {}
      }
      const resolveVar = (varName) => {
        for (let i = 0; i < varCsPool.length; i++) {
          const v = readComputedProp(varCsPool[i], varName);
          if (v) return v;
        }
        return "";
      };
      stateResult = FC.extractComponentStateCss(cssSources, nodeEntries, {
        baseCssText: deduped.cssText,
        resolveVar,
        baseUrl,
        fontFamilies: fontNames,
        runtimeProperties: Array.from(_runtimeRegisteredProps.values()),
      });
      const usedSet = new Set(stateResult.usedClasses || []);
      for (let i = 0; i < walkedNodes.length; i++) {
        const w = walkedNodes[i];
        if (w.provisional && usedSet.has(w.stateClass)) {
          w.treeNode.extraClasses.push(w.stateClass);
        }
      }
    }

    // Check live WAAPI animations not already covered by CSS @keyframes
    const existingKfNames = new Set((stateResult.keyframes || []).map((k) => k.name));
    const waapiExtra = buildWaapiFallbackKeyframes(walkedNodes, existingKfNames);

    function serializeTree(item, depth) {
      if (!item) return "";
      if (item.type === "text") {
        const t = item.text.replace(/\s+/g, " ");
        return t.trim() ? escapeHtmlText(t) : "";
      }
      const classes = [];
      const pushCls = (c) => { if (c && !classes.includes(c)) classes.push(c); };
      pushCls(deduped.classMap[item.mainEntryIdx]);
      if (item.beforeIdx !== -1) pushCls(deduped.classMap[item.beforeIdx]);
      if (item.afterIdx !== -1) pushCls(deduped.classMap[item.afterIdx]);
      if (Array.isArray(item.extraClasses)) {
        item.extraClasses.forEach(pushCls);
      }

      const attrParts = [];
      if (classes.length) attrParts.push(`class="${escapeHtmlAttr(classes.join(" "))}"`);
      for (const [k, v] of Object.entries(item.attrs || {})) {
        attrParts.push(`${k}="${escapeHtmlAttr(v)}"`);
      }
      const openTag = attrParts.length ? `<${item.tag} ${attrParts.join(" ")}>` : `<${item.tag}>`;
      const indent = "  ".repeat(depth);
      if (VOID_HTML_TAGS.has(item.tag)) {
        return `${indent}${openTag}`;
      }
      const defsStr =
        Array.isArray(item.inlinedSvgDefs) && item.inlinedSvgDefs.length > 0
          ? `${"  ".repeat(depth + 1)}<defs style="display:none">${item.inlinedSvgDefs.join("")}</defs>`
          : "";
      const childStrs = item.children.map((c) => serializeTree(c, depth + 1)).filter(Boolean);
      if (defsStr) childStrs.unshift(defsStr);
      if (childStrs.length === 0) {
        return `${indent}${openTag}</${item.tag}>`;
      }
      if (!defsStr && childStrs.length === 1 && item.children[0].type === "text") {
        return `${indent}${openTag}${childStrs[0].trim()}</${item.tag}>`;
      }
      return `${indent}${openTag}\n${childStrs.join("\n")}\n${indent}</${item.tag}>`;
    }

    let previewBgWrapper = "";
    try {
      const rootCs = window.getComputedStyle(rootEl);
      const rootBg = readComputedProp(rootCs, "background-color");
      const rootParsed = rootBg && FC && typeof FC.parseColorRgba === "function" ? FC.parseColorRgba(rootBg) : null;
      const rootIsTransparent =
        !rootBg ||
        rootBg === "transparent" ||
        rootBg === "rgba(0, 0, 0, 0)" ||
        (rootParsed ? rootParsed.a <= 0.05 : false);
      if (rootIsTransparent) {
        let ancestorBg = "";
        let cur = rootEl.parentElement;
        while (cur && cur.nodeType === 1) {
          const acs = window.getComputedStyle(cur);
          const abg = readComputedProp(acs, "background-color");
          if (abg) {
            const ap = FC && typeof FC.parseColorRgba === "function" ? FC.parseColorRgba(abg) : null;
            if ((ap && ap.a > 0.05) || (!ap && abg !== "transparent" && abg !== "rgba(0, 0, 0, 0)")) {
              ancestorBg = abg;
              break;
            }
          }
          cur = cur.parentElement;
        }
        if (ancestorBg) {
          previewBgWrapper = `body { margin: 24px; background: ${ancestorBg}; }`;
        }
      }
    } catch (_) {}

    const minimalResetLines = ["*, *::before, *::after { box-sizing: border-box; }"];
    if (hasButtonElement) {
      minimalResetLines.push("button { font: inherit; color: inherit; background: none; border: 0; }");
    }
    const minimalResetCss = minimalResetLines.join("\n");

    const baseStylesSections = [minimalResetCss];
    if (previewBgWrapper) baseStylesSections.push(previewBgWrapper);
    if (deduped.cssText) baseStylesSections.push(deduped.cssText);
    const stylesCss = baseStylesSections.filter(Boolean).join("\n\n");

    const combinedStateCss = [stateResult.stateCssText, ...waapiExtra.extraStateRules].filter(Boolean).join("\n");
    const combinedKfCss = [stateResult.keyframesCssText, ...waapiExtra.extraKeyframes].filter(Boolean).join("\n");
    const statesCssSections = [];
    if (combinedStateCss) statesCssSections.push(`/* Interactive & Component States */\n${combinedStateCss}`);
    if (combinedKfCss) statesCssSections.push(`/* Keyframes */\n${combinedKfCss}`);
    const statesCss = statesCssSections.join("\n\n");

    const tokensCss = stateResult.tokensCssText || stateResult.rootVarsCssText || "";

    const allCssSections = [minimalResetCss];
    if (previewBgWrapper) allCssSections.push(previewBgWrapper);
    if (tokensCss) allCssSections.push(tokensCss);
    if (deduped.cssText) allCssSections.push(deduped.cssText);
    if (statesCss) allCssSections.push(statesCss);
    const combinedCssText = allCssSections.filter(Boolean).join("\n\n");

    const htmlStr = serializeTree(tree, 0);
    const hasToggleScript = Boolean(hasCustomToggle && !hasNativeCheckInput);
    const scriptStr = hasToggleScript ? TOGGLE_INTERACTIVE_SCRIPT : "";
    const fmtOpts = {
      html: htmlStr,
      cssText: combinedCssText,
      fontFamilies: fontNames,
      scriptText: scriptStr,
    };
    fmtOpts["title"] = `Nudge Standalone Component (${getShortLabel(rootEl)})`;

    const combined =
      FC && typeof FC.formatStandaloneHtml === "function"
        ? FC.formatStandaloneHtml(fmtOpts)
        : (combinedCssText ? `<style>\n${combinedCssText}\n</style>\n` : "") +
          htmlStr +
          (scriptStr ? `\n<script>\n${scriptStr}\n<\/script>` : "");

    const totalStateCount = (stateResult.stateCount || 0) + waapiExtra.extraStateRules.length;
    const totalKeyframeCount = (stateResult.keyframeCount || 0) + waapiExtra.extraKeyframes.length;
    const missingVars = Array.isArray(stateResult.missingVars) ? stateResult.missingVars : [];

    if (!hasViewportUnits && VIEWPORT_UNIT_RE.test(statesCss)) {
      hasViewportUnits = true;
    }

    const fidelity =
      FC && typeof FC.classifyComponentFidelity === "function"
        ? FC.classifyComponentFidelity({
            tags: seenTags,
            hasFixedOrSticky,
            nativeControls,
            missingVars,
            hasViewportUnits,
          })
        : { mode: "fidelity", reasons: [] };

    return {
      combined,
      html: htmlStr,
      css: stylesCss,
      statesCss,
      tokensCss,
      script: scriptStr,
      meta: {
        nodeCount,
        capped,
        stateCount: totalStateCount,
        keyframeCount: totalKeyframeCount,
        missingVars,
        fidelityMode: fidelity.mode,
        fidelityReasons: fidelity.reasons,
        hasInteractiveScript: hasToggleScript,
        fontNames,
      },
    };
  }

  function extractStandaloneComponent(rootEl) {
    const bundle = extractStandaloneBundle(rootEl);
    return {
      code: bundle.combined,
      nodeCount: bundle.meta.nodeCount,
      capped: bundle.meta.capped,
      stateCount: bundle.meta.stateCount,
      keyframeCount: bundle.meta.keyframeCount,
      hasToggleScript: bundle.meta.hasInteractiveScript,
      meta: bundle.meta,
      bundle,
    };
  }

  function findTargetSvg(el) {
    if (!el || el.nodeType !== 1) return null;
    if (String(el.tagName || "").toUpperCase() === "SVG") return el;
    if (typeof el.querySelector === "function") {
      return el.querySelector("svg");
    }
    return null;
  }

  function serializeXmlChildren(parent) {
    if (!parent || !parent.childNodes) return "";
    const out = [];
    for (let i = 0; i < parent.childNodes.length; i++) {
      const ch = parent.childNodes[i];
      if (!ch) continue;
      if (ch.nodeType === 3) {
        const txt = ch.textContent || "";
        if (txt.trim()) out.push(escapeHtmlText(txt));
      } else if (ch.nodeType === 1) {
        const tag = String(ch.tagName || "").toLowerCase();
        const attrs = getElementAttrsArray(ch)
          .filter((a) => {
            const l = String(a.name || "").toLowerCase();
            return l !== "class" && !l.startsWith("data-nudge");
          })
          .map((a) => `${a.name}="${escapeHtmlAttr(a.value)}"`)
          .join(" ");
        const inner = serializeXmlChildren(ch);
        const open = attrs ? `<${tag} ${attrs}>` : `<${tag}>`;
        out.push(inner ? `${open}${inner}</${tag}>` : `<${tag}${attrs ? " " + attrs : ""} />`);
      }
    }
    return out.join("");
  }

  function extractCleanSvg(el) {
    const svg = findTargetSvg(el);
    if (!svg) return "";
    const cs = window.getComputedStyle(svg);
    const resolvedColor = (cs && cs.color) ? String(cs.color).trim() : "#000000";
    const rect = typeof svg.getBoundingClientRect === "function" ? svg.getBoundingClientRect() : { width: 0, height: 0 };
    const attrMap = {};
    getElementAttrsArray(svg).forEach((a) => {
      const l = String(a.name || "").toLowerCase();
      if (l === "class" || l === "style" || l === "xmlns") return;
      attrMap[a.name] = a.value;
    });

    const width = attrMap.width || (rect.width > 0 ? String(Math.round(rect.width)) : undefined);
    const height = attrMap.height || (rect.height > 0 ? String(Math.round(rect.height)) : undefined);
    const content = serializeXmlChildren(svg);

    const meta = {
      resolvedColor,
      viewBox: attrMap.viewBox || attrMap.viewbox,
      width,
      height,
      fill: attrMap.fill,
      stroke: attrMap.stroke,
      strokeWidth: attrMap["stroke-width"],
      strokeLinecap: attrMap["stroke-linecap"],
      strokeLinejoin: attrMap["stroke-linejoin"],
      attrs: attrMap,
      content,
    };

    if (FC && typeof FC.serializeCleanSvg === "function") {
      return FC.serializeCleanSvg(meta);
    }
    return `<svg xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
  }

  // --- C. CSS State Cycling ---
  const statePreview = {
    el: null,
    activeState: "default",
    appliedProps: [],
    touchedAriaDisabled: false,
    hadAriaDisabled: false,
    prevAriaDisabled: null,
    touchedAriaChecked: false,
    hadAriaChecked: false,
    prevAriaChecked: null,
    touchedDataState: false,
    hadDataState: false,
    prevDataState: null,
    touchedCheckedProp: false,
    prevCheckedProp: false,
  };

  function extractRuleStylePairs(styleDecl) {
    const pairs = [];
    if (!styleDecl) return pairs;
    if (typeof styleDecl.length === "number" && styleDecl.length > 0) {
      for (let i = 0; i < styleDecl.length; i++) {
        const p = styleDecl[i];
        if (!p) continue;
        const v = typeof styleDecl.getPropertyValue === "function" ? styleDecl.getPropertyValue(p).trim() : "";
        if (v) pairs.push([p, v]);
      }
      if (pairs.length > 0) return pairs;
    }
    if (styleDecl._map instanceof Map) {
      styleDecl._map.forEach((entry, k) => {
        if (entry && entry.value) pairs.push([k, entry.value]);
      });
      if (pairs.length > 0) return pairs;
    }
    if (typeof styleDecl.cssText === "string" && styleDecl.cssText.trim()) {
      styleDecl.cssText.split(";").forEach((decl) => {
        const idx = decl.indexOf(":");
        if (idx === -1) return;
        const k = decl.slice(0, idx).trim();
        const v = decl.slice(idx + 1).replace(/\s*!important\s*$/i, "").trim();
        if (k && v) pairs.push([k, v]);
      });
    }
    return pairs;
  }

  const _xOriginSheetRulesCache = new Map();
  const _xOriginSheetRawCssCache = new Map();
  const _xOriginSheetInFlight = new Set();
  const _xOriginSheetPromises = new Map();

  function parseCssDeclBlock(body) {
    const pairs = [];
    if (!body) return pairs;
    const parts = String(body).split(";");
    for (let i = 0; i < parts.length; i++) {
      const decl = parts[i];
      const idx = decl.indexOf(":");
      if (idx === -1) continue;
      const k = decl.slice(0, idx).trim();
      const v = decl.slice(idx + 1).replace(/\s*!important\s*$/i, "").trim();
      if (k && v && /^[a-zA-Z_-][a-zA-Z0-9_-]*$/.test(k)) {
        pairs.push([k, v]);
      }
    }
    return pairs;
  }

  function parsePseudoStateRulesFromCssText(cssText) {
    const out = [];
    if (!cssText || typeof cssText !== "string") return out;
    const cleaned = cssText.replace(/\/\*[\s\S]*?\*\//g, "");
    const len = cleaned.length;
    let i = 0;

    function scanRange(start, end) {
      let pos = start;
      while (pos < end) {
        while (pos < end && /\s/.test(cleaned[pos])) pos++;
        if (pos >= end) break;
        const braceIdx = cleaned.indexOf("{", pos);
        const semiIdx = cleaned.indexOf(";", pos);
        if (braceIdx === -1 || braceIdx >= end) break;
        if (semiIdx !== -1 && semiIdx < braceIdx) {
          pos = semiIdx + 1;
          continue;
        }
        const header = cleaned.slice(pos, braceIdx).trim();
        let depth = 1;
        let k = braceIdx + 1;
        while (k < end && depth > 0) {
          const ch = cleaned[k];
          if (ch === "{") depth++;
          else if (ch === "}") depth--;
          k++;
        }
        const blockEnd = k - 1;
        if (header.startsWith("@")) {
          if (/^@(?:media|supports|layer|document|container)\b/i.test(header)) {
            scanRange(braceIdx + 1, blockEnd);
          }
        } else if (/(?::(?:hover|focus-visible|focus|active|checked|disabled)(?![a-zA-Z0-9_-])|\[\s*aria-checked\s*=\s*["']?true["']?\s*\]|\[\s*data-state\s*=\s*["']?(?:checked|on)["']?\s*\])/i.test(header)) {
          const pairs = parseCssDeclBlock(cleaned.slice(braceIdx + 1, blockEnd));
          if (pairs.length > 0) {
            out.push({ selectorText: header, pairs });
          }
        }
        pos = k;
      }
    }

    scanRange(i, len);
    return out;
  }

  function requestCrossOriginStylesheet(href) {
    if (!href || !/^https?:\/\//i.test(href)) return Promise.resolve();
    if (_xOriginSheetRulesCache.has(href)) return Promise.resolve();
    if (_xOriginSheetPromises.has(href)) return _xOriginSheetPromises.get(href);
    if (!api || !api.runtime || typeof api.runtime.sendMessage !== "function") return Promise.resolve();
    _xOriginSheetInFlight.add(href);
    const p = Promise.resolve()
      .then(() => api.runtime.sendMessage({ type: "NUDGE_FETCH_STYLESHEET", url: href }))
      .then((res) => {
        _xOriginSheetInFlight.delete(href);
        _xOriginSheetPromises.delete(href);
        if (res && res.ok && typeof res.cssText === "string") {
          _xOriginSheetRawCssCache.set(href, res.cssText);
          _xOriginSheetRulesCache.set(href, parsePseudoStateRulesFromCssText(res.cssText));
          if (focusedTargetEl && elCtxPill && elCtxPill.classList.contains("open") && typeof renderContextualPill === "function") {
            renderContextualPill(focusedTargetEl);
          }
          if (state.sidebarOpen && state.sidebarTab === "props" && typeof renderSidebarProperties === "function") {
            renderSidebarProperties();
          }
        } else {
          _xOriginSheetRawCssCache.set(href, "");
          _xOriginSheetRulesCache.set(href, []);
        }
      })
      .catch(() => {
        _xOriginSheetInFlight.delete(href);
        _xOriginSheetPromises.delete(href);
        _xOriginSheetRawCssCache.set(href, "");
        _xOriginSheetRulesCache.set(href, []);
      });
    _xOriginSheetPromises.set(href, p);
    return p;
  }

  async function ensureCrossOriginSheetsCached() {
    const pending = [];
    try {
      const sheets = document.styleSheets || [];
      for (let i = 0; i < sheets.length; i++) {
        try {
          void sheets[i].cssRules;
        } catch (_) {
          const href = sheets[i] && sheets[i].href;
          if (href && /^https?:\/\//i.test(href) && !_xOriginSheetRawCssCache.has(href)) {
            pending.push(requestCrossOriginStylesheet(href));
          }
        }
      }
    } catch (_) {}
    if (pending.length > 0) {
      await Promise.all(pending.map((p) => Promise.resolve(p).catch(() => {})));
    }
  }

  function scanElementPseudoStates(el) {
    const declarations = {};
    const detectedSet = new Set();
    if (!el || el.nodeType !== 1) return { states: [], declarations };

    const stripPseudoRe = /(?::(?:hover|focus-visible|focus|active|checked|disabled)(?![a-zA-Z0-9_-])|\[\s*aria-checked\s*=\s*["']?true["']?\s*\]|\[\s*data-state\s*=\s*["']?(?:checked|on)["']?\s*\])/gi;

    const matchSelectorPairs = (selectorText, pairs) => {
      if (!selectorText || !pairs || pairs.length === 0) return;
      const selectors = String(selectorText).split(",");
      for (let j = 0; j < selectors.length; j++) {
        const sel = selectors[j].trim();
        if (!sel) continue;
        const states =
          FC && typeof FC.extractPseudoStatesFromSelectors === "function"
            ? FC.extractPseudoStatesFromSelectors(sel)
            : [];
        if (states.length === 0) continue;
        const baseSel = sel.replace(stripPseudoRe, "").trim();
        if (!baseSel) continue;
        let matched = false;
        try { matched = typeof el.matches === "function" && el.matches(baseSel); } catch (_) { matched = false; }
        if (!matched) continue;
        states.forEach((st) => {
          detectedSet.add(st);
          if (!declarations[st]) declarations[st] = {};
          pairs.forEach(([p, v]) => {
            declarations[st][p] = v;
          });
        });
      }
    };

    const walkRules = (rules) => {
      if (!rules) return;
      for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        if (!rule) continue;
        if (rule.selectorText && rule.style) {
          const pairs = extractRuleStylePairs(rule.style);
          matchSelectorPairs(rule.selectorText, pairs);
        }
        if (rule.cssRules) {
          try { walkRules(rule.cssRules); } catch (_) {}
        }
      }
    };

    try {
      const sheets = document.styleSheets || [];
      for (let i = 0; i < sheets.length; i++) {
        let rules = null;
        try {
          rules = sheets[i].cssRules;
        } catch (_) {
          const href = sheets[i] && sheets[i].href;
          if (href) {
            if (_xOriginSheetRulesCache.has(href)) {
              const cached = _xOriginSheetRulesCache.get(href) || [];
              for (let c = 0; c < cached.length; c++) {
                matchSelectorPairs(cached[c].selectorText, cached[c].pairs);
              }
            } else {
              requestCrossOriginStylesheet(href);
            }
          }
          continue;
        }
        walkRules(rules);
      }
    } catch (_) {}

    const tag = String(el.tagName || "").toUpperCase();
    const role = String((typeof el.getAttribute === "function" && el.getAttribute("role")) || "").toLowerCase();
    const inputType = tag === "INPUT" ? String((typeof el.getAttribute === "function" && el.getAttribute("type")) || el.type || "").toLowerCase() : "";
    const hasAriaChecked = typeof el.hasAttribute === "function" && el.hasAttribute("aria-checked");
    const dataState = String((typeof el.getAttribute === "function" && el.getAttribute("data-state")) || "").toLowerCase();
    const isToggleable =
      role === "switch" ||
      role === "checkbox" ||
      (tag === "INPUT" && (inputType === "checkbox" || inputType === "radio")) ||
      hasAriaChecked ||
      dataState === "checked" ||
      dataState === "unchecked" ||
      dataState === "on" ||
      dataState === "off";
    const isInteractive =
      tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" ||
      role === "button" || role === "link" || isToggleable;
    if (isInteractive) {
      detectedSet.add("hover");
      detectedSet.add("disabled");
    }
    if (isToggleable) {
      detectedSet.add("checked");
    }

    const order = ["hover", "focus", "focus-visible", "active", "checked", "disabled"];
    const states = order.filter((st) => detectedSet.has(st));
    return { states, declarations };
  }

  function clearStatePreview() {
    const prevEl = statePreview.el;
    if (prevEl) {
      statePreview.appliedProps.forEach((prop) => {
        clearTracked(prevEl, prop);
      });
      if (statePreview.touchedAriaDisabled) {
        if (statePreview.hadAriaDisabled) {
          prevEl.setAttribute("aria-disabled", statePreview.prevAriaDisabled || "");
        } else {
          prevEl.removeAttribute("aria-disabled");
        }
      }
      if (statePreview.touchedAriaChecked) {
        if (statePreview.hadAriaChecked) {
          prevEl.setAttribute("aria-checked", statePreview.prevAriaChecked != null ? statePreview.prevAriaChecked : "");
        } else {
          prevEl.removeAttribute("aria-checked");
        }
      }
      if (statePreview.touchedDataState) {
        if (statePreview.hadDataState) {
          prevEl.setAttribute("data-state", statePreview.prevDataState != null ? statePreview.prevDataState : "");
        } else {
          prevEl.removeAttribute("data-state");
        }
      }
      if (statePreview.touchedCheckedProp) {
        prevEl.checked = statePreview.prevCheckedProp;
      }
      if (prevEl === tweakSession.el) {
        const tw = currentTweaks();
        if (tw && Object.keys(tw).length > 0) {
          applyTweaksToElement(prevEl, tw);
        }
      }
    }
    statePreview.el = null;
    statePreview.activeState = "default";
    statePreview.appliedProps = [];
    statePreview.touchedAriaDisabled = false;
    statePreview.hadAriaDisabled = false;
    statePreview.prevAriaDisabled = null;
    statePreview.touchedAriaChecked = false;
    statePreview.hadAriaChecked = false;
    statePreview.prevAriaChecked = null;
    statePreview.touchedDataState = false;
    statePreview.hadDataState = false;
    statePreview.prevDataState = null;
    statePreview.touchedCheckedProp = false;
    statePreview.prevCheckedProp = false;
  }

  function applyStatePreview(el, stateName, declMap) {
    clearStatePreview();
    if (!el || !stateName || stateName === "default") return;
    statePreview.el = el;
    statePreview.activeState = stateName;
    statePreview.appliedProps = [];
    statePreview.touchedAriaDisabled = false;
    statePreview.touchedAriaChecked = false;
    statePreview.touchedDataState = false;
    statePreview.touchedCheckedProp = false;

    const decls = (declMap && declMap[stateName]) || {};
    const entries = Object.entries(decls);
    entries.forEach(([prop, val]) => {
      setTracked(el, prop, val);
      statePreview.appliedProps.push(prop);
    });

    if (stateName === "disabled" && entries.length === 0) {
      statePreview.hadAriaDisabled = typeof el.hasAttribute === "function" && el.hasAttribute("aria-disabled");
      statePreview.prevAriaDisabled = typeof el.getAttribute === "function" ? el.getAttribute("aria-disabled") : null;
      statePreview.touchedAriaDisabled = true;
      el.setAttribute("aria-disabled", "true");
      setTracked(el, "opacity", "0.5");
      setTracked(el, "pointer-events", "none");
      statePreview.appliedProps.push("opacity", "pointer-events");
    }

    if (stateName === "checked") {
      if (typeof el.hasAttribute === "function" && el.hasAttribute("aria-checked")) {
        statePreview.hadAriaChecked = true;
        statePreview.prevAriaChecked = typeof el.getAttribute === "function" ? el.getAttribute("aria-checked") : null;
        statePreview.touchedAriaChecked = true;
        el.setAttribute("aria-checked", "true");
      }
      if (typeof el.hasAttribute === "function" && el.hasAttribute("data-state")) {
        statePreview.hadDataState = true;
        statePreview.prevDataState = typeof el.getAttribute === "function" ? el.getAttribute("data-state") : null;
        statePreview.touchedDataState = true;
        el.setAttribute("data-state", "checked");
      }
      const tag = String(el.tagName || "").toUpperCase();
      const inputType = tag === "INPUT" ? String((typeof el.getAttribute === "function" && el.getAttribute("type")) || el.type || "").toLowerCase() : "";
      if (tag === "INPUT" && (inputType === "checkbox" || inputType === "radio")) {
        statePreview.touchedCheckedProp = true;
        statePreview.prevCheckedProp = Boolean(el.checked);
        el.checked = true;
      }
    }
  }

  function applyElementStatePreview(el, stateName, declMap) {
    const resolvedDecls = declMap || (el ? scanElementPseudoStates(el).declarations : {});
    return applyStatePreview(el, stateName, resolvedDecls);
  }

  // --- E. Effective Background for WCAG Contrast ---
  function getEffectiveBackgroundColor(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const cs = window.getComputedStyle(cur);
      const bg = cs && cs.backgroundColor ? String(cs.backgroundColor).trim() : "";
      if (bg && FC && typeof FC.parseColorRgba === "function") {
        const parsed = FC.parseColorRgba(bg);
        if (parsed && parsed.a > 0.05) return bg;
      } else if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") {
        return bg;
      }
      cur = cur.parentElement;
    }
    return "#FFFFFF";
  }

  // --- D. Live Annotation Verify Loop ---
  const verificationResults = new Map();

  function evaluateSingleAnnotation(ann) {
    if (!ann) return { status: "missing", detail: "Missing annotation" };
    let target = null;
    if (ann.selector) {
      try { target = document.querySelector(ann.selector); } catch (_) { target = null; }
    }
    if (!target && ann.el && document.contains(ann.el)) {
      target = ann.el;
    }
    if (!target) {
      return FC && typeof FC.evaluateAnnotationVerification === "function"
        ? FC.evaluateAnnotationVerification(ann, { found: false })
        : { status: "missing", detail: "Pinned element not found in live DOM" };
    }

    const cs = window.getComputedStyle(target);
    const computed = {};
    const propKeys = new Set([
      ...Object.keys(ann.tweaks || {}),
      ...Object.keys(ann.layout || {}),
    ]);
    propKeys.forEach((k) => {
      if (k === "__custom__") return;
      const kebab = String(k).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
      const val = readComputedProp(cs, kebab);
      if (val !== "") computed[k] = val;
    });

    return FC && typeof FC.evaluateAnnotationVerification === "function"
      ? FC.evaluateAnnotationVerification(ann, { found: true, computed })
      : { status: "pending", detail: "Verification core unavailable" };
  }

  function runVerifyAnnotations(showFeedback = false) {
    const counts = { pass: 0, pending: 0, missing: 0 };
    const curPath = getCurrentPath();
    state.annotations.forEach((ann) => {
      if (ann.pagePath && ann.pagePath !== curPath) return;
      const res = evaluateSingleAnnotation(ann);
      verificationResults.set(ann.id, res);
      if (res && counts[res.status] !== undefined) counts[res.status] += 1;
    });
    if (typeof renderDrawer === "function") renderDrawer();
    if (showFeedback) {
      playSound("modeSwitch");
      showToast(`Verified: ${counts.pass} applied, ${counts.pending} pending, ${counts.missing} missing`);
    }
    return counts;
  }

  // ---------------------------------------------------------------------------
  // v10.0: Flex Layout Engine + Unified Layout History
  // ---------------------------------------------------------------------------
  const layoutHistory = {
    stack: [],
    index: -1,
    max: 50,
  };

  function pushLayoutHistory(entry) {
    layoutHistory.stack = layoutHistory.stack.slice(0, layoutHistory.index + 1);
    layoutHistory.stack.push({ ...entry, ts: Date.now() });
    if (layoutHistory.stack.length > layoutHistory.max) layoutHistory.stack.shift();
    layoutHistory.index = layoutHistory.stack.length - 1;
  }

  function isInFlowElementChild(child) {
    if (!child || child.nodeType !== 1 || isOwnElement(child)) return false;
    const tag = child.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META" || tag === "TEMPLATE") return false;
    const cs = window.getComputedStyle(child);
    if ((cs.display === "none" && !hiddenPreviewEls.has(child)) || cs.position === "absolute" || cs.position === "fixed") return false;
    return true;
  }

  function getOrderedInFlowChildren(container) {
    if (!container || !container.children) return [];
    const raw = [];
    const kids = Array.from(container.children);
    for (let i = 0; i < kids.length; i++) {
      const c = kids[i];
      if (!isInFlowElementChild(c)) continue;
      const cs = window.getComputedStyle(c);
      raw.push({
        id: String(i),
        el: c,
        order: parseInt(cs.order, 10) || 0,
        domIndex: i,
        inFlow: true,
      });
    }
    if (LC && typeof LC.buildSequence === "function") {
      const seq = LC.buildSequence(raw);
      const byId = new Map(raw.map((r) => [r.id, r.el]));
      return seq.map((id) => byId.get(id)).filter(Boolean);
    }
    raw.sort((a, b) => (a.order !== b.order ? a.order - b.order : a.domIndex - b.domIndex));
    return raw.map((r) => r.el);
  }

  function resolveFlexAxis(containerEl) {
    if (!containerEl) return { mainIsX: true, mainSign: 1, crossSign: 1, wrap: false, unsupported: false };
    const cs = window.getComputedStyle(containerEl);
    const opts = {
      flexDirection: cs.flexDirection,
      direction: cs.direction,
      writingMode: cs.writingMode,
      flexWrap: cs.flexWrap,
    };
    if (LC && typeof LC.getAxisConfig === "function") {
      return LC.getAxisConfig(opts);
    }
    const isCol = (cs.flexDirection || "").startsWith("column");
    return {
      mainIsX: !isCol,
      mainSign: (cs.flexDirection || "").endsWith("reverse") ? -1 : 1,
      crossSign: cs.flexWrap === "wrap-reverse" ? -1 : 1,
      wrap: cs.flexWrap === "wrap" || cs.flexWrap === "wrap-reverse",
      unsupported: Boolean(cs.writingMode && cs.writingMode !== "horizontal-tb"),
    };
  }

  function checkContainerGuardrails(containerEl) {
    const reasons = [];
    if (!containerEl) return reasons;
    const axis = resolveFlexAxis(containerEl);
    if (axis.unsupported) reasons.push("vertical-writing-mode");
    const kids = Array.from(containerEl.children || []).filter((c) => c.nodeType === 1 && !isOwnElement(c));
    if (kids.length > 200) reasons.push("too-many-siblings");
    for (let i = 0; i < Math.min(kids.length, 200); i++) {
      const kidCs = window.getComputedStyle(kids[i]);
      if (kidCs && kidCs.display === "contents") {
        reasons.push("display-contents");
        break;
      }
    }
    return reasons;
  }

  function getLayoutContext(el) {
    const empty = {
      kind: "none",
      parent: null,
      container: null,
      selfContainer: null,
      parentContainer: null,
      axis: null,
      containerAxis: null,
      siblings: [],
      children: [],
      reasons: [],
    };
    if (!el || el.nodeType !== 1 || !document.contains(el)) return empty;
    const cs = window.getComputedStyle(el);
    const isHiddenPreview = hiddenPreviewEls.has(el);
    const origDisplay = isHiddenPreview && elementOriginals.get(el) && elementOriginals.get(el).touchedProps && elementOriginals.get(el).touchedProps.get("display")
      ? elementOriginals.get(el).touchedProps.get("display").value
      : "";
    const selfIsFlex = cs.display === "flex" || cs.display === "inline-flex" || origDisplay === "flex" || origDisplay === "inline-flex";
    const selfIsGrid = cs.display === "grid" || cs.display === "inline-grid";

    const parent = el.parentElement;
    const reasons = [];
    if (!parent || el.getRootNode() !== document) {
      reasons.push("shadow-or-root");
    }
    const parentCs = parent ? window.getComputedStyle(parent) : null;
    const parentIsFlex = Boolean(parentCs && (parentCs.display === "flex" || parentCs.display === "inline-flex"));
    const parentIsGrid = Boolean(parentCs && (parentCs.display === "grid" || parentCs.display === "inline-grid"));

    let kind = "none";
    if (selfIsFlex && parentIsFlex) kind = "both";
    else if (selfIsFlex) kind = "flex-container";
    else if (parentIsFlex) kind = "flex-child";
    else if (selfIsGrid || parentIsGrid) kind = "grid";

    const parentReasons = parentIsFlex ? checkContainerGuardrails(parent) : [];
    const selfReasons = selfIsFlex ? checkContainerGuardrails(el) : [];

    const siblings = parentIsFlex && parentReasons.length === 0 ? getOrderedInFlowChildren(parent) : [];
    const children = selfIsFlex && selfReasons.length === 0 ? getOrderedInFlowChildren(el) : [];
    const axis = parentIsFlex ? resolveFlexAxis(parent) : (selfIsFlex ? resolveFlexAxis(el) : null);
    const containerAxis = selfIsFlex ? resolveFlexAxis(el) : null;

    return {
      kind,
      parent: parent || null,
      container: parentIsFlex ? parent : (selfIsFlex ? el : null),
      selfContainer: selfIsFlex ? el : null,
      parentContainer: parentIsFlex ? parent : null,
      axis,
      containerAxis,
      siblings,
      children,
      reasons: Array.from(new Set([...reasons, ...parentReasons, ...selfReasons])),
    };
  }

  function getFriendlyChildLabel(el) {
    if (!el) return "item";
    const txt = (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 20);
    const short = getShortLabel(el);
    return txt ? `${short} "${txt}"` : short;
  }

  function syncAfterLayoutChange() {
    saveSession();
    renderAll();
    repositionPins();
    updateSelectedRing();
    if (state.sidebarOpen) renderSidebar();
    if (focusedTargetEl && elCtxPill.classList.contains("open")) renderContextualPill(focusedTargetEl);
  }

  function commitReorder(container, movedEl, insertIndex) {
    if (!container || !movedEl || !document.contains(container) || !document.contains(movedEl)) return false;
    const kids = Array.from(container.children);
    const records = [];
    const idToEl = new Map();
    const labels = {};
    let movedId = null;
    let hasExistingOrder = false;

    for (let i = 0; i < kids.length; i++) {
      const c = kids[i];
      if (!isInFlowElementChild(c)) continue;
      const id = `c_${i}`;
      const cs = window.getComputedStyle(c);
      const ord = parseInt(cs.order, 10) || 0;
      if (ord !== 0) hasExistingOrder = true;
      records.push({ id, order: ord, domIndex: i, inFlow: true });
      idToEl.set(id, c);
      labels[id] = getFriendlyChildLabel(c);
      if (c === movedEl) movedId = id;
    }

    if (!movedId || records.length < 2) return false;
    const beforeIds = LC ? LC.buildSequence(records) : records.map((r) => r.id);
    const afterIds = LC ? LC.applyMove(beforeIds, movedId, insertIndex) : beforeIds.slice();
    if (beforeIds.join(",") === afterIds.join(",")) return false;

    const orders = LC ? LC.assignOrders(afterIds) : Object.fromEntries(afterIds.map((id, idx) => [id, idx]));

    // Snapshot previous inline orders for undo
    const prevOrders = [];
    const nextOrders = [];
    afterIds.forEach((id) => {
      const sibEl = idToEl.get(id);
      if (!sibEl) return;
      const sibCs = window.getComputedStyle(sibEl);
      const curOrder = parseInt(sibCs && sibCs.order, 10) || 0;
      const targetOrder = orders[id];
      const hadInline = sibEl.style.getPropertyValue("order");
      const hadPrio = sibEl.style.getPropertyPriority("order");
      if (curOrder !== targetOrder || hadInline !== String(targetOrder)) {
        prevOrders.push({ el: sibEl, hadInline, hadPrio });
        nextOrders.push({ el: sibEl, val: String(targetOrder) });
        setTracked(sibEl, "order", String(targetOrder));
      }
    });

    const containerSelector = getUniqueSelector(container);
    const containerLabel = getShortLabel(container);
    const movedLabel = labels[movedId];
    const fromIndex = beforeIds.indexOf(movedId) + 1;
    const toIndex = afterIds.indexOf(movedId) + 1;
    const beforeLabels = beforeIds.map((id) => labels[id]);
    const afterLabels = afterIds.map((id) => labels[id]);
    const desc = LC
      ? LC.describeReorder({ containerLabel, labels, before: beforeIds, after: afterIds, movedId })
      : `Reorder: move ${movedLabel} from #${fromIndex} to #${toIndex} in ${containerLabel}`;

    const layoutObj = {
      type: "reorder",
      containerSelector,
      containerLabel,
      movedLabel,
      fromIndex,
      toIndex,
      count: afterIds.length,
      before: beforeLabels,
      after: afterLabels,
      hasExistingOrder,
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      childrenSummary: afterLabels,
    };

    const existingIdx = state.annotations.findIndex(
      (a) => a.layout && a.layout.type === "reorder" && a.layout.containerSelector === containerSelector
    );
    const prevAnnSnapshot = existingIdx !== -1 ? { ...state.annotations[existingIdx], layout: { ...state.annotations[existingIdx].layout } } : null;
    let annId = null;

    if (existingIdx !== -1) {
      const ex = state.annotations[existingIdx];
      // Preserve earliest original order when merging multiple reorders on same container
      layoutObj.before = (ex.layout && ex.layout.before) || beforeLabels;
      ex.comment = desc;
      ex.layout = layoutObj;
      ex.el = container;
      annId = ex.id;
    } else {
      const item = {
        id: "nd_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        number: state.nextNumber++,
        selector: containerSelector,
        summary: getElementSummary(container),
        comment: desc,
        intent: "Layout",
        tweaks: null,
        beforeComputed: null,
        region: null,
        selectedText: "",
        layout: layoutObj,
        pagePath: getCurrentPath(),
        pageUrl: redactSensitiveUrl(location.href),
        frameTag: FRAME_TAG,
        el: container,
      };
      state.annotations.push(item);
      annId = item.id;
      if (IS_CHILD_FRAME) {
        relayToTop({
          action: "ADD_ANNOTATION",
          annotation: {
            id: item.id,
            selector: item.selector,
            summary: item.summary,
            comment: item.comment,
            intent: item.intent,
            tweaks: item.tweaks,
            beforeComputed: item.beforeComputed,
            selectedText: item.selectedText,
            layout: item.layout,
            frameTag: item.frameTag,
          },
        });
      }
    }

    pushLayoutHistory({
      label: desc,
      undo: () => {
        prevOrders.forEach(({ el: sibEl, hadInline, hadPrio }) => {
          if (!sibEl || !document.contains(sibEl)) return;
          if (hadInline) sibEl.style.setProperty("order", hadInline, hadPrio || "");
          else clearTracked(sibEl, "order");
        });
        if (prevAnnSnapshot) {
          const idx = state.annotations.findIndex((a) => a.id === annId);
          if (idx !== -1) state.annotations[idx] = prevAnnSnapshot;
        } else {
          state.annotations = state.annotations.filter((a) => a.id !== annId);
          state.annotations.forEach((a, i) => (a.number = i + 1));
          state.nextNumber = state.annotations.length + 1;
        }
      },
      redo: () => {
        nextOrders.forEach(({ el: sibEl, val }) => {
          if (sibEl && document.contains(sibEl)) setTracked(sibEl, "order", val);
        });
        const idx = state.annotations.findIndex((a) => a.id === annId);
        if (idx !== -1) {
          state.annotations[idx].comment = desc;
          state.annotations[idx].layout = layoutObj;
        } else {
          state.annotations.push({
            id: annId,
            number: state.nextNumber++,
            selector: containerSelector,
            summary: getElementSummary(container),
            comment: desc,
            intent: "Layout",
            tweaks: null,
            beforeComputed: null,
            region: null,
            selectedText: "",
            layout: layoutObj,
            pagePath: getCurrentPath(),
            pageUrl: redactSensitiveUrl(location.href),
            frameTag: FRAME_TAG,
            el: container,
          });
        }
      },
    });

    playSound("pinAdd");
    syncAfterLayoutChange();
    triggerLandingPulse();
    showToast(`Moved ${movedLabel} to #${toIndex}`);
    return true;
  }

  function moveFlexChildByDelta(el, delta) {
    const ctx = getLayoutContext(el);
    if (!ctx || (ctx.kind !== "flex-child" && ctx.kind !== "both") || ctx.reasons.length > 0) {
      showToast("Select a flex child to reorder");
      return false;
    }
    const idx = ctx.siblings.indexOf(el);
    if (idx === -1) return false;
    const targetIdx = Math.max(0, Math.min(ctx.siblings.length - 1, idx + delta));
    if (targetIdx === idx) {
      showToast(delta < 0 ? "Already at start" : "Already at end");
      return false;
    }
    return commitReorder(ctx.parentContainer, el, targetIdx);
  }

  function duplicateElement(el, count = 1) {
    if (!el || el.nodeType !== 1 || !document.contains(el)) return null;
    const tag = el.tagName.toLowerCase();
    if (tag === "html" || tag === "body" || tag === "head" || el.parentElement === document.head || !el.parentElement) {
      showToast("Cannot duplicate document root elements");
      return null;
    }
    if (el.matches("iframe, video, canvas") || (el.querySelector && el.querySelector("iframe, video, canvas"))) {
      showToast("Preview only — iframe/video/canvas clones may not replay");
    }

    const parent = el.parentElement;
    const opId = "dup_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
    const clones = [];
    let anchor = el;
    const parentCs = window.getComputedStyle(parent);
    const parentIsFlex = parentCs.display === "flex" || parentCs.display === "inline-flex";
    const elCs = parentIsFlex ? window.getComputedStyle(el) : null;
    const srcOrder = parentIsFlex ? (parseInt(elCs && elCs.order, 10) || 0) : 0;

    for (let i = 0; i < Math.max(1, count); i++) {
      const clone = el.cloneNode(true);
      clone.removeAttribute("id");
      clone.removeAttribute("autofocus");
      clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
      clone.querySelectorAll("script").forEach((s) => s.remove());
      clone.querySelectorAll("[autofocus]").forEach((n) => n.removeAttribute("autofocus"));
      clone.setAttribute("data-nudge-clone", opId);
      anchor.after(clone);
      if (parentIsFlex) setTracked(clone, "order", String(srcOrder));
      clones.push(clone);
      anchor = clone;
    }

    // Re-normalize flex order sequence if inside a flex container
    const prevOrders = [];
    if (parentIsFlex) {
      const ordered = getOrderedInFlowChildren(parent);
      ordered.forEach((sib, idx) => {
        const hadInline = sib.style.getPropertyValue("order");
        const hadPrio = sib.style.getPropertyPriority("order");
        const sibCs = window.getComputedStyle(sib);
        const curOrd = parseInt(sibCs && sibCs.order, 10) || 0;
        if (curOrd !== idx || hadInline !== String(idx)) {
          prevOrders.push({ el: sib, hadInline, hadPrio });
          setTracked(sib, "order", String(idx));
        }
      });
    }

    const targetSelector = getUniqueSelector(el);
    const targetLabel = getShortLabel(el);
    const desc = `Duplicate: ${targetLabel}${count > 1 ? ` (×${count})` : ""}`;
    const annItem = {
      id: "nd_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      number: state.nextNumber++,
      selector: targetSelector,
      summary: getElementSummary(el),
      comment: desc,
      intent: "Layout",
      tweaks: null,
      beforeComputed: null,
      region: null,
      selectedText: "",
      layout: {
        type: "duplicate",
        count: clones.length,
        targetLabel,
        targetSelector,
        opId,
        lostByRerender: false,
      },
      pagePath: getCurrentPath(),
      pageUrl: redactSensitiveUrl(location.href),
      frameTag: FRAME_TAG,
      el,
    };
    state.annotations.push(annItem);

    let obs = null;
    const attachCloneObserver = () => {
      if (!parent || typeof MutationObserver === "undefined") return;
      obs = new MutationObserver(() => {
        const missing = clones.some((c) => !c.__nudgeRemoving && !document.contains(c));
        if (missing) {
          annItem.layout.lostByRerender = true;
          try { obs.disconnect(); } catch (_) {}
          layoutObservers.delete(obs);
          renderDrawer();
        }
      });
      obs.observe(parent, { childList: true });
      layoutObservers.add(obs);
    };
    attachCloneObserver();

    if (IS_CHILD_FRAME) {
      relayToTop({
        action: "ADD_ANNOTATION",
        annotation: {
          id: annItem.id,
          selector: annItem.selector,
          summary: annItem.summary,
          comment: annItem.comment,
          intent: annItem.intent,
          tweaks: annItem.tweaks,
          beforeComputed: annItem.beforeComputed,
          selectedText: annItem.selectedText,
          layout: annItem.layout,
          frameTag: annItem.frameTag,
        },
      });
    }

    pushLayoutHistory({
      label: desc,
      undo: () => {
        if (obs) {
          try { obs.disconnect(); } catch (_) {}
          layoutObservers.delete(obs);
        }
        clones.forEach((c) => {
          c.__nudgeRemoving = true;
          c.remove();
        });
        prevOrders.forEach(({ el: sibEl, hadInline, hadPrio }) => {
          if (!sibEl || !document.contains(sibEl)) return;
          if (hadInline) sibEl.style.setProperty("order", hadInline, hadPrio || "");
          else clearTracked(sibEl, "order");
        });
        state.annotations = state.annotations.filter((a) => a.id !== annItem.id);
        state.annotations.forEach((a, i) => (a.number = i + 1));
        state.nextNumber = state.annotations.length + 1;
      },
      redo: () => {
        if (!document.contains(el)) return;
        let a = el;
        clones.forEach((c) => {
          c.__nudgeRemoving = false;
          a.after(c);
          a = c;
        });
        annItem.layout.lostByRerender = false;
        attachCloneObserver();
        if (!state.annotations.some((x) => x.id === annItem.id)) {
          annItem.number = state.nextNumber++;
          state.annotations.push(annItem);
        }
      },
    });

    playSound("pinAdd");
    syncAfterLayoutChange();
    triggerLandingPulse();
    showToast(`Duplicated ${targetLabel}`);
    return clones[0];
  }

  function toggleHideElementPreview(el) {
    if (!el || el.nodeType !== 1 || !el.isConnected) return;
    const tag = el.tagName.toLowerCase();
    if (tag === "html" || tag === "body") {
      showToast("Cannot hide document root");
      return;
    }
    const savedScroll = elSbBodyProps ? elSbBodyProps.scrollTop : 0;
    const targetSelector = getUniqueSelector(el);
    const targetLabel = getShortLabel(el);

    if (hiddenPreviewEls.has(el)) {
      const removedAnns = state.annotations.filter(
        (a) => a.layout && a.layout.type === "remove" && (a.el === el || a.layout.targetSelector === targetSelector)
      );
      clearTracked(el, "display");
      hiddenPreviewEls.delete(el);
      if (removedAnns.length > 0) {
        const rmIds = new Set(removedAnns.map((a) => a.id));
        state.annotations = state.annotations.filter((a) => !rmIds.has(a.id));
        state.annotations.forEach((a, i) => (a.number = i + 1));
        state.nextNumber = state.annotations.length + 1;
      }

      pushLayoutHistory({
        label: `Unhide: ${targetLabel}`,
        undo: () => {
          setTracked(el, "display", "none");
          hiddenPreviewEls.add(el);
          removedAnns.forEach((a) => {
            if (!state.annotations.some((x) => x.id === a.id)) {
              a.number = state.nextNumber++;
              state.annotations.push(a);
            }
          });
        },
        redo: () => {
          clearTracked(el, "display");
          hiddenPreviewEls.delete(el);
          const rmIds = new Set(removedAnns.map((a) => a.id));
          state.annotations = state.annotations.filter((a) => !rmIds.has(a.id));
          state.annotations.forEach((a, i) => (a.number = i + 1));
          state.nextNumber = state.annotations.length + 1;
        },
      });

      playSound("modeSwitch");
      syncAfterLayoutChange();
      if (elSbBodyProps) {
        elSbBodyProps.scrollTop = savedScroll;
        requestAnimationFrame(() => { if (elSbBodyProps) elSbBodyProps.scrollTop = savedScroll; });
      }
      showToast(`Unhidden ${targetLabel}`);
      return;
    }

    setTracked(el, "display", "none");
    hiddenPreviewEls.add(el);

    const desc = `Hide: ${targetLabel} (preview display: none)`;
    const annItem = {
      id: "nd_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      number: state.nextNumber++,
      selector: targetSelector,
      summary: getElementSummary(el),
      comment: desc,
      intent: "Remove",
      tweaks: null,
      beforeComputed: null,
      region: null,
      selectedText: "",
      layout: {
        type: "remove",
        targetLabel,
        targetSelector,
      },
      pagePath: getCurrentPath(),
      pageUrl: redactSensitiveUrl(location.href),
      frameTag: FRAME_TAG,
      el,
    };
    state.annotations.push(annItem);

    pushLayoutHistory({
      label: desc,
      undo: () => {
        clearTracked(el, "display");
        hiddenPreviewEls.delete(el);
        state.annotations = state.annotations.filter((a) => a.id !== annItem.id);
        state.annotations.forEach((a, i) => (a.number = i + 1));
        state.nextNumber = state.annotations.length + 1;
      },
      redo: () => {
        setTracked(el, "display", "none");
        hiddenPreviewEls.add(el);
        if (!state.annotations.some((x) => x.id === annItem.id)) {
          annItem.number = state.nextNumber++;
          state.annotations.push(annItem);
        }
      },
    });

    playSound("delete");
    syncAfterLayoutChange();
    if (elSbBodyProps) {
      elSbBodyProps.scrollTop = savedScroll;
      requestAnimationFrame(() => { if (elSbBodyProps) elSbBodyProps.scrollTop = savedScroll; });
    }
    showToast(`Hidden ${targetLabel} (click again to unhide)`);
  }
  const hideElementPreview = toggleHideElementPreview;

  function undoLayout() {
    if (layoutHistory.index < 0) return false;
    const entry = layoutHistory.stack[layoutHistory.index];
    layoutHistory.index--;
    if (entry && typeof entry.undo === "function") entry.undo();
    playSound("modeSwitch");
    syncAfterLayoutChange();
    return true;
  }

  function redoLayout() {
    if (layoutHistory.index >= layoutHistory.stack.length - 1) return false;
    layoutHistory.index++;
    const entry = layoutHistory.stack[layoutHistory.index];
    if (entry && typeof entry.redo === "function") entry.redo();
    playSound("modeSwitch");
    syncAfterLayoutChange();
    return true;
  }

  function performUnifiedUndo() {
    const canLayout = layoutHistory.index >= 0;
    const canTweak = Boolean(tweakSession.el && tweakSession.index > 0);
    if (!canLayout && !canTweak) return;
    const layoutTs = canLayout ? (layoutHistory.stack[layoutHistory.index].ts || 0) : -1;
    const tweakTs = canTweak ? (tweakSession.timestamps[tweakSession.index] || 0) : -1;
    if (canLayout && layoutTs >= tweakTs) {
      undoLayout();
    } else if (canTweak) {
      undoTweak();
      if (state.sidebarOpen) renderSidebar();
      if (focusedTargetEl && elCtxPill.classList.contains("open")) renderContextualPill(focusedTargetEl);
    }
  }

  function performUnifiedRedo() {
    const canLayout = layoutHistory.index < layoutHistory.stack.length - 1;
    const canTweak = Boolean(tweakSession.el && tweakSession.index < tweakSession.history.length - 1);
    if (!canLayout && !canTweak) return;
    const layoutTs = canLayout ? (layoutHistory.stack[layoutHistory.index + 1].ts || 0) : Infinity;
    const tweakTs = canTweak ? (tweakSession.timestamps[tweakSession.index + 1] || 0) : Infinity;
    if (canLayout && (!canTweak || layoutTs <= tweakTs)) {
      redoLayout();
    } else if (canTweak) {
      redoTweak();
      if (state.sidebarOpen) renderSidebar();
      if (focusedTargetEl && elCtxPill.classList.contains("open")) renderContextualPill(focusedTargetEl);
    }
  }

  // Active popover tweak session with Undo / Redo history
  const tweakSession = {
    el: null,
    history: [{}],
    timestamps: [0],
    index: 0,
    initialSaved: {}, // snapshot when popover opened (for Cancel revert)
    commitTimer: null,
  };

  function currentTweaks() {
    return tweakSession.history[tweakSession.index] || {};
  }

  function countActiveTweaks(tweaksObj) {
    if (!tweaksObj) return 0;
    return Object.keys(tweaksObj).filter((k) => Boolean(tweaksObj[k])).length;
  }


  function resetAllPageTweaks(fromBroadcast = false) {
    clearStatePreview();
    const revertedCount = clearAllTracked();
    layoutHistory.stack = [];
    layoutHistory.index = -1;

    let hadPinnedTweaks = false;
    state.annotations = state.annotations.filter((ann) => {
      if (ann.layout) {
        hadPinnedTweaks = true;
        return false;
      }
      if (ann.tweaks && Object.keys(ann.tweaks).length > 0) {
        hadPinnedTweaks = true;
        if (!ann.comment || !ann.comment.trim()) return false;
        ann.tweaks = null;
        ann.cssDiff = [];
      }
      return true;
    });
    state.annotations.forEach((a, i) => (a.number = i + 1));
    state.nextNumber = state.annotations.length + 1;

    if (tweakSession.el) {
      tweakSession.initialSaved = {};
      tweakSession.history = [{}];
      tweakSession.timestamps = [0];
      tweakSession.index = 0;
    }

    saveSession();
    if (state.sidebarOpen) renderSidebar();
    if (focusedTargetEl && elCtxPill.classList.contains("open")) renderContextualPill(focusedTargetEl);
    updateSelectedRing();
    renderAll();

    if (!fromBroadcast) {
      if (!IS_CHILD_FRAME && api && api.runtime && api.runtime.sendMessage) {
        try {
          const p = api.runtime.sendMessage({
            type: "NUDGE_RELAY_TO_CHILDREN",
            payload: { action: "RESET_ALL_TWEAKS", resetAllTweaks: true },
          });
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch (_) {}
      }
      if (revertedCount > 0 || hadPinnedTweaks) {
        playSound("stop");
        showToast(`Reset all CSS tweaks (${Math.max(revertedCount, 1)} element${revertedCount === 1 ? "" : "s"})`);
      } else {
        showToast("No live CSS tweaks to reset");
      }
    }
  }

  function startTweakSession(el, existingTweaks) {
    clearTimeout(tweakSession.commitTimer);
    tweakSession.el = el || null;
    const base = existingTweaks ? { ...existingTweaks } : {};
    tweakSession.initialSaved = { ...base };
    tweakSession.history = [{ ...base }];
    tweakSession.timestamps = [Date.now()];
    tweakSession.index = 0;
    if (el) ensureElementSnapshot(el);
  }

  function setTweakProp(prop, value, immediate = false) {
    if (!tweakSession.el) return;
    const next = { ...currentTweaks() };
    if (value === "" || value === null || value === undefined) delete next[prop];
    else next[prop] = String(value);

    // Apply live immediately for 60fps feedback
    applyTweaksToElement(tweakSession.el, next);
    if (typeof renderDockState === "function") renderDockState();

    const pushState = () => {
      tweakSession.history = tweakSession.history.slice(0, tweakSession.index + 1);
      tweakSession.timestamps = tweakSession.timestamps.slice(0, tweakSession.index + 1);
      tweakSession.history.push(next);
      tweakSession.timestamps.push(Date.now());
      if (tweakSession.history.length > 40) {
        tweakSession.history.shift();
        tweakSession.timestamps.shift();
      }
      tweakSession.index = tweakSession.history.length - 1;
      syncTweakControlsUI();
    };

    clearTimeout(tweakSession.commitTimer);
    if (immediate) {
      pushState();
    } else {
      // Update tip immediately while scrubbing, commit cleanly to history after 180ms pause
      tweakSession.history[tweakSession.index] = next;
      tweakSession.timestamps[tweakSession.index] = Date.now();
      syncTweakMetaUI();
      tweakSession.commitTimer = setTimeout(() => {
        tweakSession.history = tweakSession.history.slice(0, tweakSession.index + 1);
        tweakSession.timestamps = tweakSession.timestamps.slice(0, tweakSession.index + 1);
        tweakSession.history.push({ ...next });
        tweakSession.timestamps.push(Date.now());
        tweakSession.index = tweakSession.history.length - 1;
        syncTweakMetaUI();
      }, 180);
    }
  }

  function undoTweak() {
    if (tweakSession.index <= 0) return;
    tweakSession.index--;
    playSound("modeSwitch");
    applyTweaksToElement(tweakSession.el, currentTweaks());
    syncTweakControlsUI();
    if (typeof renderDockState === "function") renderDockState();
  }

  function redoTweak() {
    if (tweakSession.index >= tweakSession.history.length - 1) return;
    tweakSession.index++;
    playSound("modeSwitch");
    applyTweaksToElement(tweakSession.el, currentTweaks());
    syncTweakControlsUI();
    if (typeof renderDockState === "function") renderDockState();
  }

  function resetTweaks() {
    if (!tweakSession.el) return;
    playSound("delete");
    tweakSession.history = tweakSession.history.slice(0, tweakSession.index + 1);
    tweakSession.timestamps = tweakSession.timestamps.slice(0, tweakSession.index + 1);
    tweakSession.history.push({});
    tweakSession.timestamps.push(Date.now());
    tweakSession.index = tweakSession.history.length - 1;
    applyTweaksToElement(tweakSession.el, {});
    syncTweakControlsUI();
    if (typeof renderDockState === "function") renderDockState();
  }

  function revertUnsavedTweaks() {
    if (tweakSession.el) {
      applyTweaksToElement(tweakSession.el, tweakSession.initialSaved);
    }
  }

  function buildCssDiffLines(el, tweaks, beforeSnapshot) {
    if (!tweaks) return [];
    const before = beforeSnapshot || (el && elementOriginals.get(el) && elementOriginals.get(el).computed) || {};
    const out = [];
    for (const prop in tweaks) {
      const val = tweaks[prop];
      if (!val) continue;
      if (prop === "__custom__") {
        val.split(";").forEach((d) => {
          const clean = d.trim();
          if (clean) out.push(`${clean}; /* custom */`);
        });
      } else {
        const prev = before[prop];
        out.push(prev ? `${prop}: ${prev} -> ${val};` : `${prop}: ${val};`);
      }
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // Session Persistence
  // ---------------------------------------------------------------------------
  function applyLoadedPayload(parsed) {
    if (!parsed) return;
    if (parsed.themeManual && (parsed.theme === "light" || parsed.theme === "dark")) {
      state.theme = parsed.theme;
      state.themeManual = true;
    }
    if (typeof parsed.soundEnabled === "boolean") state.soundEnabled = parsed.soundEnabled;
    if (typeof parsed.soundVolume === "number" && Number.isFinite(parsed.soundVolume)) {
      state.soundVolume = clampSoundVolume(parsed.soundVolume);
    }
    if (parsed.sidebarSide === "left" || parsed.sidebarSide === "right") {
      state.sidebarSide = parsed.sidebarSide;
    }
    if (typeof parsed.pauseAnimations === "boolean") {
      state.pauseAnimations = parsed.pauseAnimations;
    }
    if (IS_AUTO_START && typeof parsed.collapsed === "boolean") state.collapsed = parsed.collapsed;
    if (typeof parsed.command === "string") state.command = parsed.command;
    if (Array.isArray(parsed.annotations)) {
      const curPath = getCurrentPath();
      state.annotations = parsed.annotations.map((a) => {
        const pagePath = a.pagePath || curPath;
        let el = null;
        if (pagePath === curPath && !a.region) {
          try { el = document.querySelector(a.selector); } catch (_) {}
        }
        return { ...a, pagePath, el };
      });
      state.nextNumber =
        parsed.nextNumber ||
        state.annotations.reduce((m, a) => Math.max(m, a.number), 0) + 1;
    }
  }

  const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7-day automatic expiry

  function saveSession() {
    const payload = {
      savedAt: Date.now(),
      theme: state.theme,
      themeManual: state.themeManual,
      soundEnabled: state.soundEnabled,
      soundVolume: state.soundVolume,
      sidebarSide: state.sidebarSide,
      pauseAnimations: state.pauseAnimations,
      collapsed: state.collapsed,
      command: state.command,
      nextNumber: state.nextNumber,
      annotations: state.annotations.map((a) => ({
        id: a.id,
        number: a.number,
        pagePath: a.pagePath || getCurrentPath(),
        pageUrl: redactSensitiveUrl(a.pageUrl || window.location.href),
        selector: a.selector,
        fingerprint: a.fingerprint || null,
        summary: a.summary,
        comment: a.comment,
        intent: a.intent || "",
        tweaks: a.tweaks || null,
        beforeComputed: a.beforeComputed || null,
        region: a.region || null,
        frameTag: a.frameTag || "",
        selectedText: a.selectedText || "",
        layout: a.layout || null,
        multiTargets: Array.isArray(a.multiTargets) ? a.multiTargets : null,
      })),
    };
    if (api && api.storage && api.storage.local) {
      try {
        const setP = api.storage.local.set({
          [STORAGE_KEY]: payload,
          nudgeSoundVolume: state.soundVolume,
          nudgeSidebarSide: state.sidebarSide,
          nudgePauseAnimations: state.pauseAnimations,
          nudgeOutputDetail: state.outputDetail,
        });
        if (setP && typeof setP.catch === "function") setP.catch(() => {});
      } catch (_) {}
    } else {
      try {
        if (window.localStorage) {
          window.localStorage.setItem("nudgeSoundVolume", String(state.soundVolume));
          window.localStorage.setItem("nudgeSidebarSide", state.sidebarSide);
          window.localStorage.setItem("nudgePauseAnimations", String(state.pauseAnimations));
          window.localStorage.setItem("nudgeOutputDetail", state.outputDetail);
        }
      } catch (_) {}
    }
  }

  function loadSession() {
    try {
      if (api && api.storage && api.storage.local) {
        const getP = api.storage.local.get([
          STORAGE_KEY,
          "nudgeSoundVolume",
          "nudgeSidebarSide",
          "nudgePauseAnimations",
          "nudgeOutputDetail",
        ]);
        if (getP && typeof getP.then === "function") {
          getP
            .then((res) => {
              if (res && typeof res.nudgeSoundVolume === "number" && Number.isFinite(res.nudgeSoundVolume)) {
                state.soundVolume = clampSoundVolume(res.nudgeSoundVolume);
              }
              if (res && (res.nudgeSidebarSide === "left" || res.nudgeSidebarSide === "right")) {
                state.sidebarSide = res.nudgeSidebarSide;
              }
              if (res && typeof res.nudgePauseAnimations === "boolean") {
                state.pauseAnimations = res.nudgePauseAnimations;
              }
              if (res && (res.nudgeOutputDetail === "compact" || res.nudgeOutputDetail === "standard" || res.nudgeOutputDetail === "detailed")) {
                state.outputDetail = res.nudgeOutputDetail;
              }
              const p = res && res[STORAGE_KEY];
              if (p) {
                if (p.savedAt && Date.now() - p.savedAt > SESSION_TTL_MS) {
                  try {
                    const rmP = api.storage.local.remove(STORAGE_KEY);
                    if (rmP && typeof rmP.catch === "function") rmP.catch(() => {});
                  } catch (_) {}
                } else {
                  applyLoadedPayload(p);
                }
              }
              renderAll();
              broadcastToChildren();
            })
            .catch(() => {});
        }
      }
    } catch (_) {}
  }

  // ---------------------------------------------------------------------------
  // Single Full-Context Markdown Builder (Always Includes Full CSS + HTML + JS)
  // ---------------------------------------------------------------------------
  function buildMarkdownPrompt() {
    const lines = [];
    const cmd = state.command.trim();
    const detail = normalizeOutputDetail(state.outputDetail);

    if (cmd) {
      lines.push(cmd);
      lines.push("");
    }

    lines.push(`## Page Context`);
    lines.push(`- **URL:** ${redactSensitiveUrl(location.href)}`);
    if (document.title) lines.push(`- **Title:** ${document.title}`);
    lines.push(`- **Viewport:** ${window.innerWidth}×${window.innerHeight}`);
    lines.push("");
    const uniqueRoutes = Array.from(new Set(state.annotations.map((a) => a.pagePath || getCurrentPath())));
    const isMultiPage = uniqueRoutes.length > 1;
    lines.push(
      isMultiPage
        ? `## Nudge Flow Notes (${state.annotations.length} across ${uniqueRoutes.length} pages)`
        : `## Nudge Notes (${state.annotations.length})`
    );
    lines.push("");

    const formatStyleParts = (st) => {
      if (!st) return [];
      return [
        `display: ${st.display}`,
        st.position && st.position !== "static" ? `position: ${st.position}` : null,
        st.flexDirection ? `flex-direction: ${st.flexDirection}` : null,
        st.justifyContent && st.justifyContent !== "normal" ? `justify-content: ${st.justifyContent}` : null,
        st.alignItems && st.alignItems !== "normal" ? `align-items: ${st.alignItems}` : null,
        st.gap && st.gap !== "normal" ? `gap: ${st.gap}` : null,
        `width: ${st.width}`,
        `height: ${st.height}`,
        `font: ${st.fontWeight} ${st.fontSize}/${st.lineHeight} ${st.fontFamily}`,
        `color: ${st.color}`,
        st.backgroundColor && st.backgroundColor !== "rgba(0, 0, 0, 0)" ? `background: ${st.backgroundColor}` : null,
        st.padding && st.padding !== "0px" ? `padding: ${st.padding}` : null,
        st.margin && st.margin !== "0px" ? `margin: ${st.margin}` : null,
        st.border ? `border: ${st.border}` : null,
        st.borderRadius && st.borderRadius !== "0px" ? `border-radius: ${st.borderRadius}` : null,
        st.boxShadow ? `box-shadow: ${st.boxShadow}` : null,
        st.opacity ? `opacity: ${st.opacity}` : null,
        st.zIndex ? `z-index: ${st.zIndex}` : null,
      ].filter(Boolean);
    };

    let lastRoute = null;
    state.annotations.forEach((ann) => {
      const s = ann.summary || {};
      const route = ann.pagePath || getCurrentPath();
      if (isMultiPage && route !== lastRoute) {
        lines.push(`### Page: \`${route}\``);
        lines.push("");
        lastRoute = route;
      }

      const isMulti = Array.isArray(ann.multiTargets) && ann.multiTargets.length >= 2;
      const humanLabel = isMulti
        ? ann.multiTargets.map((t) => t.humanLabel || t.selector).join(" + ")
        : (s.humanLabel || s.shortLabel || ann.selector);
      const intentTag = ann.intent ? ` [${ann.intent}]` : "";
      lines.push(`${isMultiPage ? "####" : "###"} #${ann.number}${intentTag} ${humanLabel}`);

      if (isMulti) {
        lines.push(`- **Targets (${ann.multiTargets.length}):**`);
        ann.multiTargets.forEach((t) => {
          const parts = [`${t.humanLabel || t.selector}`, `Selector: \`${t.selector}\``];
          if (t.sourceLocation) parts.push(`Source: \`${t.sourceLocation}\``);
          if (detail !== "compact" && t.component) parts.push(`Component: \`${t.component}\``);
          lines.push(`  - ${parts.join(" — ")}`);
        });
      } else {
        const srcLoc =
          s.sourceLocation ||
          (s.component && (s.component.sourceLocation || s.component.source)) ||
          (ann.el && typeof ann.el.getAttribute === "function" ? getElementSourceLocation(ann.el, s.component) : "");
        if (srcLoc) {
          lines.push(`- **Source:** \`${srcLoc}\``);
        }
        lines.push(`- **Selector:** \`${ann.selector}\``);

        if (detail !== "compact") {
          if (s.component && s.component.chain && s.component.chain.length) {
            lines.push(`- **Component:** \`${s.component.framework}: ${s.component.chain.join(" > ")}\``);
          }
          if (Array.isArray(s.keyAttrs) && s.keyAttrs.length) {
            lines.push(`- **Attrs:** \`${s.keyAttrs.join(", ")}\``);
          }
        }
      }

      lines.push(`- **Comment:** ${ann.comment}`);

      if (!isMulti && detail !== "compact") {
        if (ann.selectedText) {
          lines.push(`- **Selected Text:** "${ann.selectedText}"`);
        }
        if (s.jsSignals && s.jsSignals.length) {
          lines.push(`- **JS / Interactive:** \`${s.jsSignals.join(" | ")}\``);
        }
      }

      if (!isMulti && detail === "detailed") {
        if (ann.frameTag) {
          lines.push(`- **Iframe:** \`${ann.frameTag}\``);
        }
        if (s.text && s.text !== ann.selectedText) {
          lines.push(`- **Element Text:** "${s.text}"`);
        }
        if (s.ariaLabel) {
          lines.push(`- **Label/Placeholder:** "${s.ariaLabel}"`);
        }
        if (s.classes && s.classes.length) {
          lines.push(`- **Classes:** \`${s.classes.join(" ")}\``);
        }
        if (s.rect) {
          lines.push(
            `- **Bounds:** \`x:${s.rect.x}, y:${s.rect.y}, width:${s.rect.width}px, height:${s.rect.height}px (viewport: ${window.innerWidth}×${window.innerHeight})\` `
              .trimEnd()
          );
        }
      }

      if (!isMulti && s.styles && detail !== "compact") {
        const styleParts = formatStyleParts(s.styles);
        if (detail === "detailed" && styleParts.length) {
          lines.push(`- **Styles:** \`${styleParts.join("; ")}\``);
        }
        if (styleParts.length) {
          lines.push(`- **Component CSS:**`);
          lines.push("```css");
          lines.push(`/* Component CSS */`);
          lines.push(`${ann.selector} {`);
          styleParts.forEach((sp) => lines.push(`  ${sp};`));
          lines.push(`}`);
          lines.push("```");
        }
      }

      if (!isMulti && detail === "detailed" && s.htmlSnippet) {
        lines.push("```html");
        lines.push(s.htmlSnippet);
        lines.push("```");
      }

      if (ann.layout) {
        const L = ann.layout;
        if (L.type === "reorder") {
          lines.push(`- **Layout change: reorder**`);
          lines.push(`- **Container:** \`${L.containerLabel || ann.selector}\` (\`${L.containerSelector || ann.selector}\`)`);
          lines.push(`- **Move:** \`${L.movedLabel}\` from position ${L.fromIndex} to position ${L.toIndex} (of ${L.count})`);
          if (Array.isArray(L.after) && L.after.length) {
            lines.push(`- **New Order:** ${L.after.join(" > ")}`);
          }
          if (Array.isArray(L.before) && L.before.length) {
            lines.push(`- **Previous Order:** ${L.before.join(" > ")}`);
          }
          lines.push(`- **Preview Applied:** CSS \`order\`${L.hasExistingOrder ? " (container had pre-existing CSS order values)" : ""}`);
          lines.push(`- **Implementation:** Change the source markup order of the children rather than relying on CSS \`order\` so DOM/focus order matches visual order.`);
          lines.push(`- **Viewport:** ${L.viewport || `${window.innerWidth}×${window.innerHeight}`}`);
          if (Array.isArray(L.childrenSummary) && L.childrenSummary.length) {
            lines.push(`- **Direct Children:** ${L.childrenSummary.join(", ")}`);
          }
        } else if (L.type === "duplicate") {
          lines.push(`- **Duplicate:** ×${L.count || 1} of \`${L.targetLabel || ann.selector}\` (\`${L.targetSelector || ann.selector}\`)`);
          lines.push(`- **Preview Notes:** IDs removed from copies. Duplicate the source component/markup item in code rather than cloning DOM nodes.`);
          if (L.lostByRerender) {
            lines.push(`- **Status:** Preview clone was removed by a page re-render.`);
          }
        } else if (L.type === "remove") {
          lines.push(`- **Hide Preview:** \`display: none\` applied to \`${L.targetLabel || ann.selector}\` (\`${L.targetSelector || ann.selector}\`).`);
        } else if (L.type === "container" || L.type === "child") {
          lines.push(`- **Flex Layout (${L.type}):** ${L.axisNote || "Flex properties adjusted"}`);
        }
      }

      if (ann.tweaks && countActiveTweaks(ann.tweaks) > 0) {
        const diffLines = buildCssDiffLines(ann.el, ann.tweaks, ann.beforeComputed);
        if (diffLines.length) {
          lines.push("- **Live CSS Tweaks (Before -> After):**");
          lines.push("```css");
          diffLines.forEach((dl) => lines.push(dl));
          lines.push("```");
        }
      }

      lines.push("");
    });

    const pinnedEls = new Set(state.annotations.map((a) => a.el).filter(Boolean));
    const pinnedSelectors = new Set(state.annotations.map((a) => a.selector).filter(Boolean));
    const unpinnedLive = getLiveTweakedElements().filter((el) => {
      if (pinnedEls.has(el)) return false;
      const sel = getUniqueSelector(el);
      if (sel && pinnedSelectors.has(sel)) return false;
      return true;
    });

    if (unpinnedLive.length > 0) {
      lines.push(`## Live CSS Tweaks (${unpinnedLive.length})`);
      lines.push("");
      unpinnedLive.forEach((el, idx) => {
        const tw = liveTweaksMap.get(el);
        const sel = getUniqueSelector(el);
        const s = getElementSummary(el) || {};
        const beforeSnap = elementOriginals.get(el) ? elementOriginals.get(el).computed : null;
        const diffLines = buildCssDiffLines(el, tw, beforeSnap);
        if (!diffLines.length) return;
        const hLabel = s.humanLabel || s.shortLabel || sel;
        lines.push(`### #${idx + 1} ${hLabel}`);
        const srcLoc = s.sourceLocation || (s.component && (s.component.sourceLocation || s.component.source)) || "";
        if (srcLoc) {
          lines.push(`- **Source:** \`${srcLoc}\``);
        }
        lines.push(`- **Selector:** \`${sel}\``);
        if (detail !== "compact") {
          if (s.component && s.component.chain && s.component.chain.length) {
            lines.push(`- **Component:** \`${s.component.framework}: ${s.component.chain.join(" > ")}\``);
          }
          if (Array.isArray(s.keyAttrs) && s.keyAttrs.length) {
            lines.push(`- **Attrs:** \`${s.keyAttrs.join(", ")}\``);
          }
        }
        if (detail === "detailed") {
          if (s.text) lines.push(`- **Element Text:** "${s.text}"`);
          if (s.rect) {
            lines.push(`- **Bounds:** \`x:${s.rect.x}, y:${s.rect.y}, width:${s.rect.width}px, height:${s.rect.height}px (viewport: ${window.innerWidth}×${window.innerHeight})\``);
          }
          if (s.htmlSnippet) {
            lines.push("```html");
            lines.push(s.htmlSnippet);
            lines.push("```");
          }
        }
        lines.push("- **Live CSS Tweaks (Before -> After):**");
        lines.push("```css");
        diffLines.forEach((dl) => lines.push(dl));
        lines.push("```");
        lines.push("");
      });
    }

    if (state.devErrorsEnabled && state.devErrors.length > 0) {
      lines.push("## Runtime & Failed API Errors");
      lines.push("");
      state.devErrors.forEach((err) => {
        const badge = String(err.status || "ERR");
        const loc = err.method && err.path
          ? `${err.method} ${err.path}`
          : (err.path || err.kind || "runtime");
        const msg = String(err.message || "").replace(/\s+/g, " ").trim();
        lines.push(`- **[${badge}]** \`${loc}\`${msg ? " — " + msg : ""}`);
      });
      lines.push("");
    }

    return lines.join("\n").trim() + "\n";
  }

  // ---------------------------------------------------------------------------
  // On-Demand Annotated Screenshot Capture & Composite PNG
  // ---------------------------------------------------------------------------
  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(",");
    const mime = parts[0].match(/:(.*?);/)[1];
    const bin = atob(parts[1]);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  function renderFallbackPreviewCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, vw, vh);

    const els = document.querySelectorAll(
      "header, nav, section, article, h1, h2, h3, p, button, pre, div.status-chip, div.dither-sky"
    );
    els.forEach((el) => {
      if (isOwnElement(el)) return;
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > vh) return;
      const cs = getComputedStyle(el);
      const bg = cs.backgroundColor;
      if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
        ctx.fillStyle = bg;
        ctx.fillRect(r.left, r.top, r.width, r.height);
      }
      const bw = parseFloat(cs.borderTopWidth) || 0;
      if (bw > 0 && cs.borderTopColor && cs.borderTopColor !== "rgba(0, 0, 0, 0)") {
        ctx.strokeStyle = cs.borderTopColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(r.left + 0.5, r.top + 0.5, r.width - 1, r.height - 1);
      }
      if (["H1", "H2", "H3", "P", "BUTTON", "SPAN"].includes(el.tagName)) {
        const txt = (el.innerText || "").replace(/\s+/g, " ").trim();
        if (txt && txt.length < 140) {
          ctx.fillStyle = cs.color || "#0A0A0D";
          ctx.font = `${cs.fontWeight || 500} ${cs.fontSize || "14px"} -apple-system, Inter, sans-serif`;
          ctx.textBaseline = "top";
          ctx.fillText(txt.slice(0, 72), r.left + 8, r.top + 8, Math.max(20, r.width - 16));
        }
      }
    });
    return canvas.toDataURL("image/png");
  }

  function composeAnnotatedPng(rawDataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scaleX = img.width / window.innerWidth;
        const scaleY = img.height / window.innerHeight;
        const scale = (scaleX + scaleY) / 2;

        const hasLegend = state.annotations.length > 0;
        const rowH = Math.round(28 * scale);
        const headerH = Math.round(34 * scale);
        const pad = Math.round(14 * scale);
        const legendH = hasLegend ? headerH + state.annotations.length * rowH + pad : 0;

        const out = document.createElement("canvas");
        out.width = img.width;
        out.height = img.height + legendH;
        const ctx = out.getContext("2d");

        ctx.drawImage(img, 0, 0);

        state.annotations.forEach((ann) => {
          let r = null;
          if (ann.region) {
            r = {
              left: ann.region.x - window.scrollX,
              top: ann.region.y - window.scrollY,
              width: ann.region.width,
              height: ann.region.height,
              bottom: ann.region.y - window.scrollY + ann.region.height,
            };
          } else {
            const el = resolveAnnotationElement(ann);
            if (!el) return;
            r = el.getBoundingClientRect();
          }
          if (r.width <= 0 || r.height <= 0 || r.bottom < 0 || r.top > window.innerHeight) return;

          const x = Math.round(r.left * scaleX);
          const y = Math.round(r.top * scaleY);
          const w = Math.round(r.width * scaleX);
          const h = Math.round(r.height * scaleY);

          ctx.fillStyle = "rgba(37, 99, 235, 0.08)";
          ctx.fillRect(x, y, w, h);
          ctx.strokeStyle = "#2563EB";
          ctx.lineWidth = Math.max(2, Math.round(2 * scale));
          ctx.strokeRect(x, y, w, h);

          const bs = Math.round(24 * scale);
          const bx = Math.min(img.width - bs - 4, Math.max(4, x + w - Math.round(bs * 0.5)));
          const by = Math.min(img.height - bs - 4, Math.max(4, y - Math.round(bs * 0.5)));

          ctx.fillStyle = "#2563EB";
          ctx.fillRect(bx, by, bs, bs);
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = Math.max(1.5, Math.round(1.5 * scale));
          ctx.strokeRect(bx, by, bs, bs);

          const dot = Math.max(4, Math.round(6 * scale));
          ctx.fillStyle = "#FF5A1F";
          ctx.fillRect(bx + bs - Math.round(dot * 0.6), by - Math.round(dot * 0.4), dot, dot);

          ctx.fillStyle = "#FFFFFF";
          ctx.font = `700 ${Math.round(12 * scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(ann.number), bx + bs / 2, by + bs / 2 + 1);
        });

        if (hasLegend) {
          const ly = img.height;
          ctx.fillStyle = "#0B0B0E";
          ctx.fillRect(0, ly, out.width, legendH);
          ctx.fillStyle = "#2563EB";
          ctx.fillRect(0, ly, out.width, Math.max(2, Math.round(3 * scale)));

          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#93C5FD";
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          const headerTxt = state.command.trim()
            ? `NUDGE · ${state.command.trim().slice(0, 95)}`
            : `NUDGE · ${location.host}${location.pathname}`;
          ctx.fillText(headerTxt, pad, ly + Math.round(headerH * 0.56));

          state.annotations.forEach((ann, idx) => {
            const ry = ly + headerH + idx * rowH + Math.round(rowH * 0.45);
            const chipW = Math.round(20 * scale);
            const chipH = Math.round(18 * scale);

            ctx.fillStyle = "#2563EB";
            ctx.fillRect(pad, ry - chipH / 2, chipW, chipH);
            ctx.fillStyle = "#FFFFFF";
            ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, Menlo, monospace`;
            ctx.textAlign = "center";
            ctx.fillText(String(ann.number), pad + chipW / 2, ry + 0.5);

            ctx.textAlign = "left";
            const selLabel = (ann.summary && ann.summary.shortLabel) || ann.selector;
            const noteStr = `${selLabel}  —  ${ann.comment}`;
            ctx.fillStyle = "#F7F7F9";
            ctx.font = `500 ${Math.round(12 * scale)}px -apple-system, Inter, sans-serif`;
            ctx.fillText(
              noteStr.slice(0, 140),
              pad + chipW + Math.round(10 * scale),
              ry + 0.5,
              out.width - pad * 2 - chipW - Math.round(12 * scale)
            );
          });
        }

        resolve({
          dataUrl: out.toDataURL("image/png"),
          width: out.width,
          height: out.height,
          pinCount: state.annotations.length,
        });
      };
      img.onerror = reject;
      img.src = rawDataUrl;
    });
  }

  async function captureAnnotatedScreenshot() {
    state.orbState = "capturing";
    state.optionsOpen = false;
    hideHover();

    const prevVis = elRoot.style.visibility;
    elRoot.style.visibility = "hidden";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    let rawDataUrl = null;
    try {
      if (api && api.runtime && api.runtime.sendMessage) {
        const res = await api.runtime.sendMessage({ type: "NUDGE_CAPTURE_SCREENSHOT" });
        if (res && res.ok && res.dataUrl) rawDataUrl = res.dataUrl;
      }
    } catch (_) {}

    elRoot.style.visibility = prevVis;
    if (!rawDataUrl) {
      state.orbState = "active";
      renderDockState();
      showToast("Visible viewport capture unavailable on this page");
      return;
    }

    try {
      const composed = await composeAnnotatedPng(rawDataUrl);
      playSound("shutter");
      state.screenshot = composed;
      state.orbState = "active";
      renderDockState();
      showToast("Annotated PNG ready — click Copy PNG or Save");
    } catch (err) {
      state.orbState = "active";
      showToast("Could not capture screenshot");
      console.error("[Nudge] Screenshot error:", err);
    }
  }

  async function copyTextOnly(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    ta.remove();
    return ok;
  }

  async function copyImageOnly(dataUrl) {
    if (!navigator.clipboard || !navigator.clipboard.write || typeof ClipboardItem === "undefined") {
      return false;
    }
    try {
      const pngBlob = dataUrlToBlob(dataUrl);
      await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
      return true;
    } catch (_) {
      return false;
    }
  }


  // ---------------------------------------------------------------------------
  // Tactile Web Audio Micro-Sound Engine (Zero-latency acoustic foley)
  // ---------------------------------------------------------------------------
  let audioCtx = null;
  let audioMasterOut = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      audioMasterOut = null;
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getAudioDest(ctx) {
    if (audioMasterOut) return audioMasterOut;
    try {
      if (typeof ctx.createDynamicsCompressor === "function") {
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-6, ctx.currentTime);
        comp.knee.setValueAtTime(12, ctx.currentTime);
        comp.ratio.setValueAtTime(8, ctx.currentTime);
        comp.attack.setValueAtTime(0.002, ctx.currentTime);
        comp.release.setValueAtTime(0.06, ctx.currentTime);
        comp.connect(ctx.destination);
        audioMasterOut = comp;
        return audioMasterOut;
      }
    } catch (_) {}
    return ctx.destination;
  }

  function playNoiseClick(ctx, startTime, duration, freq, q, gainVal) {
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp((-i / sampleCount) * 6);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const g = ctx.createGain();
    g.gain.setValueAtTime(gainVal, startTime);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    noise.connect(filter);
    filter.connect(g);
    g.connect(getAudioDest(ctx));
    noise.start(startTime);
  }

  function playTone(ctx, startTime, duration, fStart, fEnd, type, gainVal) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fStart, startTime);
    if (fEnd !== fStart) {
      osc.frequency.exponentialRampToValueAtTime(fEnd, startTime + duration);
    }
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(gainVal, startTime + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(g);
    g.connect(getAudioDest(ctx));
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  function playSound(kind) {
    const vol = clampSoundVolume(state.soundVolume);
    if (!state.soundEnabled || vol <= 0) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const t = ctx.currentTime;
      // v11.6: Calibrated system-matched gain ceiling (~0.22–0.46 at 100%) with perceptual curve + hard clamp
      const SOUND_MASTER_BOOST = 3.2;
      const curvedVol = Math.pow(vol, 1.4);
      const g = (base) => Math.min(0.65, Math.max(0.0002, base * SOUND_MASTER_BOOST * curvedVol));

      if (kind === "orbOpen") {
        playNoiseClick(ctx, t, 0.014, 2400, 1.8, g(0.10));
        playTone(ctx, t, 0.048, 520, 760, "sine", g(0.095));
      } else if (kind === "orbClose") {
        playNoiseClick(ctx, t, 0.012, 1800, 1.5, g(0.085));
        playTone(ctx, t, 0.045, 620, 380, "sine", g(0.085));
      } else if (kind === "modeSwitch") {
        playNoiseClick(ctx, t, 0.011, 2800, 2.2, g(0.095));
        playTone(ctx, t, 0.028, 880, 680, "triangle", g(0.07));
      } else if (kind === "volumeTick" || kind === "tick") {
        playNoiseClick(ctx, t, 0.010, 2500, 2.0, g(0.085));
        playTone(ctx, t, 0.024, 780, 620, "sine", g(0.07));
      } else if (kind === "theme") {
        playTone(ctx, t, 0.042, 520, 680, "sine", g(0.08));
      } else if (kind === "pinAdd") {
        // Warm matte woody pop
        playTone(ctx, t, 0.058, 340, 580, "sine", g(0.135));
        playNoiseClick(ctx, t, 0.012, 1600, 1.4, g(0.075));
      } else if (kind === "copy") {
        // Crisp two-note harmonic confirmation chime (E5 -> B5)
        playTone(ctx, t, 0.08, 659.25, 659.25, "sine", g(0.11));
        playTone(ctx, t + 0.048, 0.12, 987.77, 987.77, "sine", g(0.13));
      } else if (kind === "shutter") {
        // Minimalist macOS-style double shutter click
        playNoiseClick(ctx, t, 0.018, 1900, 1.2, g(0.145));
        playNoiseClick(ctx, t + 0.052, 0.02, 2900, 1.4, g(0.14));
      } else if (kind === "delete") {
        playTone(ctx, t, 0.052, 280, 150, "sine", g(0.095));
      } else if (kind === "stop") {
        // Gentle descending power-down click
        playTone(ctx, t, 0.085, 500, 220, "sine", g(0.11));
        playNoiseClick(ctx, t, 0.012, 1400, 1.4, g(0.075));
      }
    } catch (_) {}
  }

  // ---------------------------------------------------------------------------
  // Bayer Pixel-Dither SVG Assets (Zero Gradients)
  // ---------------------------------------------------------------------------
  const DITHER_STRIP_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="8" viewBox="0 0 16 8" shape-rendering="crispEdges">
        <rect x="0" y="0" width="2" height="2" fill="#2563EB"/>
        <rect x="4" y="0" width="2" height="2" fill="#2563EB"/>
        <rect x="8" y="0" width="2" height="2" fill="#2563EB"/>
        <rect x="12" y="0" width="2" height="2" fill="#2563EB"/>
        <rect x="2" y="2" width="2" height="2" fill="#2563EB"/>
        <rect x="6" y="2" width="2" height="2" fill="#2563EB"/>
        <rect x="10" y="2" width="2" height="2" fill="#2563EB"/>
        <rect x="14" y="2" width="2" height="2" fill="#2563EB"/>
        <rect x="0" y="4" width="2" height="2" fill="#2563EB" opacity="0.65"/>
        <rect x="8" y="4" width="2" height="2" fill="#2563EB" opacity="0.65"/>
        <rect x="4" y="6" width="2" height="2" fill="#2563EB" opacity="0.30"/>
        <rect x="12" y="6" width="2" height="2" fill="#2563EB" opacity="0.30"/>
      </svg>`
    );

  const COMMENT_CURSOR_URI =
    "url(\"data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M4 19.5V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8.5L4 21Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/><circle cx="9.5" cy="10" r="1.2" fill="#FFFFFF"/><circle cx="14.5" cy="10" r="1.2" fill="#FFFFFF"/></svg>`
    ) +
    "\") 4 20, crosshair";

  const PIN_DITHER_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4" viewBox="0 0 4 4" shape-rendering="crispEdges">
        <rect x="0" y="0" width="1" height="1" fill="#FFFFFF" opacity="0.22"/>
        <rect x="2" y="2" width="1" height="1" fill="#0A0A0D" opacity="0.18"/>
      </svg>`
    );

  const HOVER_DITHER_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" shape-rendering="crispEdges">
        <rect x="0" y="0" width="2" height="2" fill="#2563EB" opacity="0.14"/>
        <rect x="3" y="3" width="2" height="2" fill="#2563EB" opacity="0.14"/>
      </svg>`
    );

  // ---------------------------------------------------------------------------
  // Authentic Lucide Icons (lucide.dev — 24x24, stroke-width 2)
  // ---------------------------------------------------------------------------
  const SVG_NS = "http://www.w3.org/2000/svg";
  const LUCIDE_DEFS = {
    // 100% Authentic Lucide Icons (lucide.dev, 24x24 grid, clean 1.9px strokes)
    pointerClick: { s: 20, sw: 1.9, els: [
      ["path", { d: "M14 4.1 12 6" }],
      ["path", { d: "m5.1 8-2.9-.8" }],
      ["path", { d: "m6 12-1.9 2" }],
      ["path", { d: "M7.2 2.2 8 5.1" }],
      ["path", { d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" }],
    ]},
    hand: { s: 20, sw: 1.9, els: [
      ["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }],
      ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }],
      ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }],
      ["path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" }],
    ]},
    pin: { s: 20, sw: 1.9, els: [
      ["path", { d: "M12 17v5" }],
      ["path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" }],
    ]},
    camera: { s: 20, sw: 1.9, els: [
      ["path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }],
      ["circle", { cx: "12", cy: "13", r: "3" }],
    ]},
    crop: { s: 18, sw: 1.9, els: [
      ["path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }],
      ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2" }],
    ]},
    image: { s: 18, sw: 1.9, els: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }],
      ["circle", { cx: "9", cy: "9", r: "2" }],
      ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }],
    ]},
    download: { s: 18, sw: 1.9, els: [
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
      ["polyline", { points: "7 10 12 15 17 10" }],
      ["line", { x1: "12", x2: "12", y1: "15", y2: "3" }],
    ]},
    copy: { s: 20, sw: 1.9, els: [
      ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }],
      ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }],
    ]},
    check: { s: 20, sw: 2.1, els: [
      ["path", { d: "M20 6 9 17l-5-5" }],
    ]},
    grip: { s: 18, sw: 1.9, els: [
      ["circle", { cx: "9", cy: "12", r: "1" }],
      ["circle", { cx: "9", cy: "5", r: "1" }],
      ["circle", { cx: "9", cy: "19", r: "1" }],
      ["circle", { cx: "15", cy: "12", r: "1" }],
      ["circle", { cx: "15", cy: "5", r: "1" }],
      ["circle", { cx: "15", cy: "19", r: "1" }],
    ]},
    sun: { s: 18, sw: 1.9, els: [
      ["circle", { cx: "12", cy: "12", r: "4" }],
      ["path", { d: "M12 2v2" }],
      ["path", { d: "M12 20v2" }],
      ["path", { d: "m4.93 4.93 1.41 1.41" }],
      ["path", { d: "m17.66 17.66 1.41 1.41" }],
      ["path", { d: "M2 12h2" }],
      ["path", { d: "M20 12h2" }],
      ["path", { d: "m6.34 17.66-1.41 1.41" }],
      ["path", { d: "m19.07 4.93-1.41 1.41" }],
    ]},
    moon: { s: 18, sw: 1.9, els: [
      ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }],
    ]},
    trash: { s: 18, sw: 1.9, els: [
      ["path", { d: "M3 6h18" }],
      ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }],
      ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }],
      ["line", { x1: "10", x2: "10", y1: "11", y2: "17" }],
      ["line", { x1: "14", x2: "14", y1: "11", y2: "17" }],
    ]},
    pause: { s: 18, sw: 1.9, els: [
      ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }],
      ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }],
    ]},
    play: { s: 18, sw: 1.9, els: [
      ["polygon", { points: "6 3 20 12 6 21 6 3" }],
    ]},
    volumeOn: { s: 18, sw: 1.9, els: [
      ["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }],
      ["path", { d: "M16 9a5 5 0 0 1 0 6" }],
      ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }],
    ]},
    volumeOff: { s: 18, sw: 1.9, els: [
      ["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }],
      ["line", { x1: "22", x2: "16", y1: "9", y2: "15" }],
      ["line", { x1: "16", x2: "22", y1: "9", y2: "15" }],
    ]},
    bold: { s: 18, sw: 2.1, els: [
      ["path", { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" }],
    ]},
    italic: { s: 18, sw: 1.9, els: [
      ["line", { x1: "19", x2: "10", y1: "4", y2: "4" }],
      ["line", { x1: "14", x2: "5", y1: "20", y2: "20" }],
      ["line", { x1: "15", x2: "9", y1: "4", y2: "20" }],
    ]},
    alignLeft: { s: 18, sw: 1.9, els: [
      ["path", { d: "M15 12H3" }],
      ["path", { d: "M17 18H3" }],
      ["path", { d: "M21 6H3" }],
    ]},
    alignCenter: { s: 18, sw: 1.9, els: [
      ["path", { d: "M17 12H7" }],
      ["path", { d: "M19 18H5" }],
      ["path", { d: "M21 6H3" }],
    ]},
    alignRight: { s: 18, sw: 1.9, els: [
      ["path", { d: "M21 12H9" }],
      ["path", { d: "M21 18H7" }],
      ["path", { d: "M21 6H3" }],
    ]},
    alignJustify: { s: 18, sw: 1.9, els: [
      ["path", { d: "M3 12h18" }],
      ["path", { d: "M3 18h18" }],
      ["path", { d: "M3 6h18" }],
    ]},
    typeIcon: { s: 18, sw: 1.9, els: [
      ["polyline", { points: "4 7 4 4 20 4 20 7" }],
      ["line", { x1: "9", x2: "15", y1: "20", y2: "20" }],
      ["line", { x1: "12", x2: "12", y1: "4", y2: "20" }],
    ]},
    radiusIcon: { s: 18, sw: 2, els: [
      ["path", { d: "M6 18V12a6 6 0 0 1 6-6h6" }],
    ]},
    spacingIcon: { s: 18, sw: 2, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M14 17h-4" }],
      ["path", { d: "M14 7h-4" }],
      ["path", { d: "M17 14v-4" }],
      ["path", { d: "M7 14v-4" }],
    ]},
    padH: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M7 15V9" }],
      ["path", { d: "M17 15V9" }],
    ]},
    padV: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M9 7h6" }],
      ["path", { d: "M9 17h6" }],
    ]},
    borderIcon: { s: 18, sw: 1.9, els: [
      ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "3" }],
    ]},
    strokeBox: { s: 18, sw: 1.9, els: [
      ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "3" }],
    ]},
    moveLeft: { s: 18, sw: 1.9, els: [
      ["path", { d: "m15 18-6-6 6-6" }],
    ]},
    moveRight: { s: 18, sw: 1.9, els: [
      ["path", { d: "m9 18 6-6-6-6" }],
    ]},
    duplicate: { s: 18, sw: 1.9, els: [
      ["line", { x1: "15", x2: "15", y1: "12", y2: "18" }],
      ["line", { x1: "12", x2: "18", y1: "15", y2: "15" }],
      ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }],
      ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }],
    ]},
    arrowLeftRight: { s: 18, sw: 1.9, els: [
      ["path", { d: "M8 3 4 7l4 4" }],
      ["path", { d: "M4 7h16" }],
      ["path", { d: "m16 21 4-4-4-4" }],
      ["path", { d: "M20 17H4" }],
    ]},
    arrowUpDown: { s: 18, sw: 1.9, els: [
      ["path", { d: "m21 16-4 4-4-4" }],
      ["path", { d: "M17 20V4" }],
      ["path", { d: "m3 8 4-4 4 4" }],
      ["path", { d: "M7 4v16" }],
    ]},
    alignStart: { s: 18, sw: 1.9, els: [
      ["path", { d: "M4 4v16" }],
      ["rect", { width: "10", height: "5", x: "8", y: "6", rx: "1" }],
      ["rect", { width: "6", height: "5", x: "8", y: "13", rx: "1" }],
    ]},
    alignMiddle: { s: 18, sw: 1.9, els: [
      ["path", { d: "M12 3v18" }],
      ["rect", { width: "12", height: "5", x: "6", y: "6", rx: "1" }],
      ["rect", { width: "8", height: "5", x: "8", y: "13", rx: "1" }],
    ]},
    alignEnd: { s: 18, sw: 1.9, els: [
      ["path", { d: "M20 4v16" }],
      ["rect", { width: "10", height: "5", x: "6", y: "6", rx: "1" }],
      ["rect", { width: "6", height: "5", x: "10", y: "13", rx: "1" }],
    ]},
    squareAll: { s: 18, sw: 1.9, els: [
      ["rect", { width: "14", height: "14", x: "5", y: "5", rx: "2" }],
    ]},
    squarePerSide: { s: 18, sw: 1.9, els: [
      ["path", { d: "M8 4h8" }],
      ["path", { d: "M8 20h8" }],
      ["path", { d: "M4 8v8" }],
      ["path", { d: "M20 8v8" }],
    ]},
    messageSquare: { s: 18, sw: 1.9, els: [
      ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }],
    ]},
    ellipsis: { s: 18, sw: 1.9, els: [
      ["circle", { cx: "12", cy: "12", r: "1" }],
      ["circle", { cx: "19", cy: "12", r: "1" }],
      ["circle", { cx: "5", cy: "12", r: "1" }],
    ]},
    minus: { s: 18, sw: 2, els: [
      ["path", { d: "M5 12h14" }],
    ]},
    plus: { s: 18, sw: 2, els: [
      ["path", { d: "M5 12h14" }],
      ["path", { d: "M12 5v14" }],
    ]},
    eye: { s: 18, sw: 1.9, els: [
      ["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }],
      ["circle", { cx: "12", cy: "12", r: "3" }],
    ]},
    eyeOff: { s: 18, sw: 1.9, els: [
      ["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
      ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
      ["path", { d: "m2 2 20 20" }],
    ]},
    layers: { s: 18, sw: 1.9, els: [
      ["path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }],
      ["path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }],
      ["path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" }],
    ]},
    chevRight: { s: 18, sw: 2, els: [
      ["path", { d: "m9 18 6-6-6-6" }],
    ]},
    chevDown: { s: 18, sw: 2, els: [
      ["path", { d: "m6 9 6 6 6-6" }],
    ]},
    ban: { s: 18, sw: 1.9, els: [
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["path", { d: "m4.9 4.9 14.2 14.2" }],
    ]},
    boxIcon: { s: 18, sw: 1.9, els: [
      ["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
      ["path", { d: "m3.3 7 8.7 5 8.7-5" }],
      ["path", { d: "M12 22V12" }],
    ]},
    squareBtn: { s: 18, sw: 1.9, els: [
      ["rect", { width: "18", height: "12", x: "3", y: "6", rx: "2" }],
      ["path", { d: "M9 12h6" }],
    ]},
    undo: { s: 18, sw: 1.9, els: [
      ["path", { d: "M9 14 4 9l5-5" }],
      ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" }],
    ]},
    redo: { s: 18, sw: 1.9, els: [
      ["path", { d: "m15 14 5-5-5-5" }],
      ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" }],
    ]},
    reset: { s: 18, sw: 1.9, els: [
      ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
      ["path", { d: "M3 3v5h5" }],
    ]},
    compare: { s: 18, sw: 1.9, els: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
      ["path", { d: "M12 3v18" }],
    ]},
    power: { s: 20, sw: 1.9, els: [
      ["path", { d: "M12 2v10" }],
      ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04" }],
    ]},
    x: { s: 18, sw: 1.9, els: [
      ["path", { d: "M18 6 6 18" }],
      ["path", { d: "m6 6 12 12" }],
    ]},
    slidersHorizontal: { s: 20, sw: 1.9, els: [
      ["line", { x1: "21", x2: "14", y1: "4", y2: "4" }],
      ["line", { x1: "10", x2: "3", y1: "4", y2: "4" }],
      ["line", { x1: "21", x2: "12", y1: "12", y2: "12" }],
      ["line", { x1: "8", x2: "3", y1: "12", y2: "12" }],
      ["line", { x1: "21", x2: "16", y1: "20", y2: "20" }],
      ["line", { x1: "12", x2: "3", y1: "20", y2: "20" }],
      ["line", { x1: "14", x2: "14", y1: "2", y2: "6" }],
      ["line", { x1: "8", x2: "8", y1: "10", y2: "14" }],
      ["line", { x1: "16", x2: "16", y1: "18", y2: "22" }],
    ]},
    folder: { s: 18, sw: 1.9, els: [
      ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }],
    ]},
    search: { s: 18, sw: 1.9, els: [
      ["circle", { cx: "11", cy: "11", r: "8" }],
      ["path", { d: "m21 21-4.3-4.3" }],
    ]},
    pipette: { s: 18, sw: 1.9, els: [
      ["path", { d: "m2 22 1-1h3l9-9" }],
      ["path", { d: "M3 21v-3l9-9" }],
      ["path", { d: "m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" }],
    ]},
    terminal: { s: 20, sw: 1.9, els: [
      ["polyline", { points: "4 17 10 11 4 5" }],
      ["line", { x1: "12", x2: "20", y1: "19", y2: "19" }],
    ]},
    chevronDown: { s: 18, sw: 2, els: [
      ["path", { d: "m6 9 6 6 6-6" }],
    ]},
    cornerTL: { s: 18, sw: 1.9, els: [
      ["path", { d: "M6 18V11a5 5 0 0 1 5-5h7" }],
    ]},
    cornerTR: { s: 18, sw: 1.9, els: [
      ["path", { d: "M18 18V11a5 5 0 0 0-5-5H6" }],
    ]},
    cornerBL: { s: 18, sw: 1.9, els: [
      ["path", { d: "M6 6v7a5 5 0 0 0 5 5h7" }],
    ]},
    cornerBR: { s: 18, sw: 1.9, els: [
      ["path", { d: "M18 6v7a5 5 0 0 1-5 5H6" }],
    ]},
    sideLeft: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M7 8v8" }],
    ]},
    sideTop: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M8 7h8" }],
    ]},
    sideRight: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M17 8v8" }],
    ]},
    sideBottom: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M8 17h8" }],
    ]},
    codeXml: { s: 18, sw: 1.9, els: [
      ["path", { d: "m18 16 4-4-4-4" }],
      ["path", { d: "m6 8-4 4 4 4" }],
      ["path", { d: "m14.5 4-5 16" }],
    ]},
    vectorSvg: { s: 18, sw: 1.9, els: [
      ["path", { d: "M12 19l7-7 3 3-7 7-3-3z" }],
      ["path", { d: "M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" }],
      ["path", { d: "M2 2l7.586 7.586" }],
      ["circle", { cx: "11", cy: "11", r: "2" }],
    ]},
    checkCircle: { s: 18, sw: 1.9, els: [
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["path", { d: "m9 12 2 2 4-4" }],
    ]},
    panelLeft: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M9 3v18" }],
    ]},
    panelRight: { s: 18, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M15 3v18" }],
    ]},
  };

  function iconEl(name) {
    const def = LUCIDE_DEFS[name];
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(def.s));
    svg.setAttribute("height", String(def.s));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", String(def.sw));
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    def.els.forEach(([tag, attrs]) => {
      const node = document.createElementNS(SVG_NS, tag);
      for (const k in attrs) node.setAttribute(k, attrs[k]);
      svg.appendChild(node);
    });
    return svg;
  }

  function h(tag, attrs, children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (attrs[k] === undefined || attrs[k] === null) continue;
        if (k === "style" && typeof attrs[k] === "string") el.style.cssText = attrs[k];
        else el.setAttribute(k, String(attrs[k]));
      }
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach((ch) => {
        if (ch === null || ch === undefined || ch === false) return;
        el.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
      });
    }
    return el;
  }

  // ---------------------------------------------------------------------------
  // Shadow DOM + Compact transitions.dev Pill Dock (Zero Gradients)
  // ---------------------------------------------------------------------------
  const host = document.createElement("div");
  host.id = HOST_ID;
  host.style.cssText =
    "position:fixed;inset:0;z-index:2147483647;pointer-events:none;font-size:16px;";
  document.documentElement.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  const STYLES = `
    :host {
      all: initial;
      --nd-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
      --nd-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
      --nd-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
      --nd-bezier-out: var(--nd-ease-out);
      --nd-bezier-spring: var(--nd-ease-out);
      --nd-bezier-exit: cubic-bezier(0.4, 0, 1, 1);
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .nd-root {
      --nd-bg: #FFFFFF;
      --nd-surface: #F4F5F8;
      --nd-surface-hover: #EAECEF;
      --nd-border: #E2E5EC;
      --nd-border-strong: #CBD0DC;
      --nd-text: #0A0A0D;
      --nd-text-muted: #52525B;
      --nd-text-dim: #52525B;
      --nd-primary-bg: #0A0A0D;
      --nd-primary-fg: #FFFFFF;
      --nd-primary-hover: #22252E;
      --nd-cobalt: #2563EB;
      --nd-cobalt-soft: #EFF4FF;
      --nd-cobalt-border: #BFDBFE;
      --nd-orange: #FF5A1F;
      --nd-success: #16A34A;
      --nd-danger: #DC2626;
      --nd-danger-soft: #FEF2F2;
      --nd-shadow: 0 20px 48px -12px rgba(10, 10, 13, 0.18), 0 4px 12px -4px rgba(10, 10, 13, 0.08);
      --nd-bezier-out: cubic-bezier(0.22, 1, 0.36, 1);
      --nd-bezier-spring: cubic-bezier(0.19, 1, 0.22, 1);
      --nd-bezier-exit: cubic-bezier(0.4, 0, 1, 1);
      --nd-spring: var(--nd-bezier-spring);
      --nd-ease: var(--nd-bezier-out);

      position: fixed;
      inset: 0;
      pointer-events: none;
      color: var(--nd-text);
      font-size: 13px;
      line-height: 1.45;
    }

    .nd-root[data-theme="dark"] {
      --nd-bg: #0D0E12;
      --nd-surface: #16181F;
      --nd-surface-hover: #20232C;
      --nd-border: #262934;
      --nd-border-strong: #383C4B;
      --nd-text: #F7F7F9;
      --nd-text-muted: #A1A1AA;
      --nd-text-dim: #9CA3AF;
      --nd-primary-bg: #FFFFFF;
      --nd-primary-fg: #0A0A0D;
      --nd-primary-hover: #E5E7EB;
      --nd-cobalt: #3B82F6;
      --nd-cobalt-soft: #131E36;
      --nd-cobalt-border: #1E3A8A;
      --nd-orange: #FF5A1F;
      --nd-success: #22C55E;
      --nd-danger: #F87171;
      --nd-danger-soft: #2A1215;
      --nd-shadow: 0 24px 58px -14px rgba(0, 0, 0, 0.74), 0 6px 16px -4px rgba(0, 0, 0, 0.48);
    }

    .nd-root.is-hidden {
      display: none;
    }

    /* ---------------- Hover Highlight ---------------- */
    .nd-hover-box {
      position: fixed;
      pointer-events: none;
      border-radius: 6px;
      border: 1.5px solid var(--nd-cobalt);
      background-image: url("${HOVER_DITHER_SVG}");
      background-repeat: repeat;
      image-rendering: pixelated;
      transition: transform 65ms var(--nd-ease), width 65ms var(--nd-ease), height 65ms var(--nd-ease), opacity 90ms ease;
      opacity: 0;
      will-change: transform, width, height;
    }

    .nd-hover-box.visible { opacity: 1; }

    .nd-hover-label {
      position: fixed;
      pointer-events: none;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 9px;
      border-radius: 7px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      color: var(--nd-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11px;
      font-weight: 500;
      box-shadow: var(--nd-shadow);
      white-space: nowrap;
      max-width: 340px;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      transition: opacity 90ms ease;
    }

    .nd-hover-label.visible { opacity: 1; }

    .nd-hover-dims {
      color: var(--nd-text-dim);
      font-variant-numeric: tabular-nums;
    }
    .nd-hover-source {
      color: var(--nd-cobalt);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 500;
      max-width: 220px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .nd-multi-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 2147483640;
    }
    .nd-multi-box {
      position: fixed;
      pointer-events: none;
      border-radius: 7px;
      border: 2px solid var(--nd-cobalt);
      background: rgba(37, 99, 235, 0.08);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.45);
    }


    /* Thick Focused Selection Highlight Ring (adaptive contrast!) */
    .nd-selected-box {
      position: fixed;
      pointer-events: none;
      border-radius: 7px;
      border: 2.5px solid var(--nd-cobalt);
      background: rgba(37, 99, 235, 0.08);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.55);
      opacity: 0;
      transition: transform 90ms var(--nd-ease), width 90ms var(--nd-ease), height 90ms var(--nd-ease), opacity 140ms ease, border-color 140ms ease;
      will-change: transform, width, height;
    }

    .nd-selected-box.visible {
      opacity: 1;
    }

    @keyframes nd-landed-pulse {
      0% { scale: 1; opacity: 1; }
      45% { scale: 1.035; opacity: 0.72; }
      100% { scale: 1; opacity: 1; }
    }

    .nd-selected-box.nd-landed {
      animation: nd-landed-pulse 220ms var(--nd-bezier-spring) both;
    }


    /* 1-Click Intent Chips in Comment Popover */

    /* ---------------- Comment | Style Tab Switcher & Live CSS Controller ---------------- */

    /* ---------------- Tier 1: Contextual Floating Pill (Claude Design / Figma style) ---------------- */
    .nd-ctx-pill {
      position: fixed;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 4px 5px;
      border-radius: 12px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 35;
      transform-origin: bottom center;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-ctx-pill.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 190ms var(--nd-bezier-spring), transform 210ms var(--nd-bezier-spring), filter 190ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-ctx-btn {
      height: 30px;
      min-width: 30px;
      padding: 0 7px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease, border-color 120ms ease, transform 110ms var(--nd-spring);
    }

    .nd-ctx-btn:hover { background: var(--nd-surface); color: var(--nd-text); }
    .nd-ctx-btn:active { transform: scale(0.94); }
    .nd-ctx-btn.active { background: var(--nd-cobalt-soft); color: var(--nd-cobalt); border-color: var(--nd-cobalt-border); }

    .nd-ctx-swatch-wrap {
      width: 26px;
      height: 26px;
      border-radius: 7px;
      border: 1px solid var(--nd-border-strong);
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin: 0 2px;
    }

    .nd-ctx-swatch-wrap input[type="color"] {
      width: 34px;
      height: 34px;
      border: none;
      padding: 0;
      background: transparent;
      cursor: pointer;
    }

    /* Contextual Micro-Popover (above pill) */
    .nd-ctx-sub {
      position: fixed;
      min-width: 224px;
      padding: 10px 11px;
      border-radius: 12px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 38;
      display: flex;
      flex-direction: column;
      gap: 8px;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-ctx-sub.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 180ms var(--nd-bezier-spring), transform 200ms var(--nd-bezier-spring), filter 180ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    /* ---------------- DialKit-Inspired Numeric Stepper (- [16] +) ---------------- */
    .dk-stepper {
      display: inline-flex;
      align-items: center;
      height: 32px;
      border-radius: 8px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      overflow: hidden;
      transition: border-color 120ms ease;
    }

    .dk-stepper:focus-within {
      border-color: var(--nd-cobalt);
      background: var(--nd-bg);
    }

    .dk-step-btn {
      width: 26px;
      height: 100%;
      border: none;
      background: transparent;
      color: var(--nd-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 110ms ease, color 110ms ease;
    }

    .dk-step-btn:hover { background: var(--nd-surface-hover); color: var(--nd-text); }
    .dk-step-btn:active { background: var(--nd-cobalt-soft); color: var(--nd-cobalt); }

    .dk-step-input {
      width: 48px;
      height: 100%;
      border: none;
      background: transparent;
      color: var(--nd-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      text-align: center;
      outline: none;
    }

    .dk-step-unit {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      color: var(--nd-text-dim);
      padding-right: 4px;
      user-select: none;
    }

    /* DialKit 36px Filled-Track Opacity Slider */
    .dk-slider-row {
      position: relative;
      height: 36px;
      border-radius: 8px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 11px;
      overflow: hidden;
      cursor: ew-resize;
      user-select: none;
    }

    .dk-slider-fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: var(--nd-cobalt-soft);
      border-right: 2px solid var(--nd-cobalt);
      pointer-events: none;
      transition: width 40ms linear;
    }

    .dk-slider-label,
    .dk-slider-val {
      position: relative;
      z-index: 1;
      font-size: 12px;
      font-weight: 550;
      pointer-events: none;
    }

    .dk-slider-label { color: var(--nd-text-muted); }
    .dk-slider-val {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      font-weight: 650;
      color: var(--nd-text);
      font-variant-numeric: tabular-nums;
    }

    /* ---------------- Tier 2: DialKit Resizable Right Inspector Sidebar ---------------- */
    .nd-sidebar {
      position: fixed;
      top: 12px;
      right: 12px;
      bottom: 12px;
      width: 312px;
      border-radius: 14px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 42;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      opacity: 0;
      transform: translateX(24px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-sidebar.open {
      opacity: 1;
      transform: translateX(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 200ms var(--nd-bezier-spring), transform 220ms var(--nd-bezier-spring), filter 200ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-sidebar.is-left {
      left: 16px;
      right: auto;
      transform-origin: left center;
      transform: translateX(-16px) scale(0.96);
    }

    .nd-sidebar.is-left.open {
      transform: translateX(0) scale(1);
    }

    .nd-sidebar.is-left .nd-sb-resize {
      left: auto;
      right: 0;
    }

    .nd-sb-resize {
      position: absolute;
      top: 0;
      left: 0;
      bottom: 0;
      width: 6px;
      cursor: ew-resize;
      z-index: 5;
    }

    .nd-sb-resize:hover {
      background: var(--nd-cobalt-soft);
    }

    .nd-sb-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 8px 10px 8px 12px;
      border-bottom: 1px solid var(--nd-border);
    }

    .nd-sb-tabs {
      display: inline-flex;
      gap: 2px;
      background: var(--nd-surface);
      padding: 2px;
      border-radius: 8px;
      border: 1px solid var(--nd-border);
    }

    .nd-sb-tab {
      border: none;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 6px;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease;
    }

    .nd-sb-tab.active {
      background: var(--nd-bg);
      color: var(--nd-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    /* Layers Tree (Top of Sidebar) */
    .nd-layers-box {
      border-bottom: 1px solid var(--nd-border);
      max-height: 175px;
      overflow-y: auto;
      padding: 6px 8px;
      background: var(--nd-surface);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .nd-layer-row {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 26px;
      padding: 0 7px;
      border-radius: 6px;
      font-size: 11.5px;
      color: var(--nd-text-muted);
      cursor: pointer;
      transition: background 100ms ease, color 100ms ease;
    }

    .nd-layer-row:hover { background: var(--nd-surface-hover); color: var(--nd-text); }
    .nd-layer-row.selected {
      background: var(--nd-cobalt);
      color: #FFFFFF;
      font-weight: 600;
    }

    .nd-layer-name {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
    }

    .nd-layer-eye {
      width: 20px;
      height: 20px;
      border: none;
      background: transparent;
      color: inherit;
      opacity: 0.7;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 4px;
    }

    .nd-layer-eye:hover { opacity: 1; background: rgba(128, 128, 128, 0.2); }

    /* DialKit Sidebar Body */
    .nd-sb-body {
      flex: 1;
      overflow-y: auto;
      padding: 10px 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .dk-folder {
      display: flex;
      flex-direction: column;
      gap: 7px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--nd-border);
    }

    .dk-folder:last-child { border-bottom: none; padding-bottom: 0; }

    .dk-folder-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11.5px;
      font-weight: 700;
      color: var(--nd-text);
      letter-spacing: -0.01em;
    }

    .dk-prop-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 34px;
    }

    .dk-prop-label {
      font-size: 12px;
      color: var(--nd-text-muted);
      font-weight: 500;
    }

    .dk-seg-group {
      display: inline-flex;
      padding: 2px;
      border-radius: 8px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      gap: 2px;
    }

    .dk-seg-btn {
      width: 30px;
      height: 26px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--nd-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 110ms ease, color 110ms ease;
    }

    .dk-seg-btn:hover { color: var(--nd-text); }
    .dk-seg-btn.active { background: var(--nd-cobalt); color: #FFFFFF; }

    .nd-sb-code-pre {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      line-height: 1.55;
      color: var(--nd-text);
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      border-radius: 10px;
      padding: 10px;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .nd-sb-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 8px 12px;
      border-top: 1px solid var(--nd-border);
      background: var(--nd-surface);
    }

    /* Child iframes keep full Contextual Pill + Sidebar + Color Picker; only .nd-shell (orb/dock) stays in top frame */

    .nd-pop-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px;
      padding: 3px;
      border-radius: 10px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
    }

    .nd-pop-tab {
      border: none;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 650;
      padding: 5px 8px;
      border-radius: 7px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      transition: background 140ms ease, color 140ms ease;
    }

    .nd-pop-tab:hover { color: var(--nd-text); }
    .nd-pop-tab.active {
      background: var(--nd-bg);
      color: var(--nd-text);
      box-shadow: 0 1px 3px rgba(10, 10, 13, 0.12);
    }

    .nd-tab-count {
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      border-radius: 9999px;
      background: var(--nd-cobalt);
      color: #FFFFFF;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9.5px;
      font-weight: 700;
      display: none;
      align-items: center;
      justify-content: center;
    }

    .nd-tab-count.visible { display: inline-flex; }

    .nd-pane { display: none; flex-direction: column; gap: 9px; }
    .nd-pane.active { display: flex; }

    .nd-style-scroll {
      max-height: 295px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-right: 2px;
    }

    .nd-style-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-bottom: 6px;
      border-bottom: 1px solid var(--nd-border);
    }

    .nd-style-status {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      color: var(--nd-text-muted);
    }

    .nd-style-group {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .nd-style-group-title {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--nd-text-dim);
    }

    .nd-ctrl-row {
      display: grid;
      grid-template-columns: 74px 1fr 48px;
      align-items: center;
      gap: 8px;
    }

    .nd-ctrl-label {
      font-size: 11.5px;
      color: var(--nd-text-muted);
      font-weight: 550;
    }

    .nd-range {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 4px;
      border-radius: 9999px;
      background: var(--nd-border-strong);
      outline: none;
      cursor: pointer;
    }

    .nd-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      background: var(--nd-cobalt);
      border: 2px solid var(--nd-bg);
      box-shadow: 0 1px 4px rgba(10, 10, 13, 0.3);
      cursor: pointer;
    }

    .nd-range::-moz-range-thumb {
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      background: var(--nd-cobalt);
      border: 2px solid var(--nd-bg);
      cursor: pointer;
    }

    .nd-ctrl-val {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      color: var(--nd-text);
      text-align: right;
      font-variant-numeric: tabular-nums;
    }

    .nd-ctrl-2col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
    }

    .nd-field {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .nd-mini-input,
    .nd-mini-select {
      width: 100%;
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      padding: 0 7px;
      outline: none;
    }

    .nd-mini-input:focus,
    .nd-mini-select:focus {
      border-color: var(--nd-cobalt);
      background: var(--nd-bg);
    }

    .nd-color-row {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 28px;
      padding: 0 7px;
      border-radius: 8px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
    }

    .nd-color-swatch {
      width: 16px;
      height: 16px;
      border: none;
      padding: 0;
      background: transparent;
      cursor: pointer;
      flex-shrink: 0;
    }

    .nd-color-hex {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      color: var(--nd-text);
      flex: 1;
      min-width: 0;
    }

    .nd-intents {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
    }

    .nd-intent-chip {
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 6px;
      cursor: pointer;
      transition: background 120ms ease, border-color 120ms ease, color 120ms ease, transform 110ms var(--nd-spring);
    }

    .nd-intent-chip:hover {
      color: var(--nd-text);
      border-color: var(--nd-border-strong);
    }

    .nd-intent-chip.active {
      background: var(--nd-cobalt);
      border-color: var(--nd-cobalt);
      color: #FFFFFF;
    }

    .nd-intent-chip:active {
      transform: scale(0.94);
    }

    /* Region / Area Selection Drag Box (Shift + Drag) */
    .nd-region-box {
      position: fixed;
      pointer-events: none;
      border: 2px dashed var(--nd-cobalt);
      background-image: url("${HOVER_DITHER_SVG}");
      background-repeat: repeat;
      border-radius: 6px;
      opacity: 0;
      z-index: 25;
    }

    .nd-region-box.visible {
      opacity: 1;
    }

    .nd-flash-ring {
      position: fixed;
      pointer-events: none;
      border-radius: 8px;
      border: 2px solid var(--nd-orange);
      background-image: url("${HOVER_DITHER_SVG}");
      opacity: 0;
      transition: opacity 380ms ease;
    }

    .nd-flash-ring.active { opacity: 1; }

    /* ---------------- Numbered Pins ---------------- */
    .nd-pins-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
    }

    @keyframes t-pin-drop {
      0% { opacity: 0; transform: scale(0.35) translateY(-10px); filter: blur(3px); }
      65% { opacity: 1; transform: scale(1.12) translateY(0); filter: blur(0); }
      100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
    }

    @keyframes t-badge-pop {
      0% { transform: scale(0.4); opacity: 0; }
      65% { transform: scale(1.18); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }

    @keyframes t-item-in {
      from { opacity: 0; transform: translateY(6px); filter: blur(2px); }
      to { opacity: 1; transform: translateY(0); filter: blur(0); }
    }

    .nd-pin {
      position: fixed;
      pointer-events: auto;
      width: 28px;
      height: 28px;
      margin-left: -14px;
      margin-top: -14px;
      border-radius: 9999px;
      border: 2px solid var(--nd-bg);
      background-color: var(--nd-cobalt);
      background-image: url("${PIN_DITHER_SVG}");
      background-repeat: repeat;
      image-rendering: pixelated;
      color: #FFFFFF;
      text-shadow: 0 1px 2px rgba(10, 10, 13, 0.55);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      user-select: none;
      box-shadow: 0 6px 16px -4px rgba(37, 99, 235, 0.58);
      animation: t-pin-drop 320ms cubic-bezier(0.34, 1.56, 0.64, 1);
      transition: transform 200ms var(--nd-spring), background-color 140ms ease, opacity 160ms ease, box-shadow 180ms ease;
    }

    .nd-pin::after {
      content: "";
      position: absolute;
      top: -2px;
      right: -2px;
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      background: var(--nd-orange);
      border: 1.5px solid var(--nd-bg);
    }

    .nd-pin:hover { transform: scale(1.14) translateY(-1px); background: #1D4ED8; }
    .nd-pin:active { transform: scale(0.94); }
    .nd-pin.is-editing { transform: scale(1.16); background: var(--nd-orange); }
    .nd-pin.is-offscreen { opacity: 0; pointer-events: none; }

    /* ---------------- transitions.dev Panel Reveal (Popover & Drawer) ---------------- */
    .nd-popover {
      position: fixed;
      pointer-events: auto;
      width: 356px;
      border-radius: 16px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      opacity: 0;
      transform: translateY(8px) scale(0.96);
      filter: blur(4px);
      pointer-events: none;
      transition: opacity 180ms var(--nd-spring), transform 220ms var(--nd-spring), filter 180ms var(--nd-spring);
    }

    .nd-popover.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
    }

    .nd-pop-inner {
      padding: 12px 13px 13px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }

    .nd-pop-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .nd-pop-target { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }
    .nd-pop-num {
      flex-shrink: 0;
      width: 21px;
      height: 21px;
      border-radius: 9999px;
      background: var(--nd-cobalt);
      color: #FFFFFF;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .nd-pop-selector {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11.5px;
      color: var(--nd-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nd-pop-dims {
      flex-shrink: 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      color: var(--nd-text-dim);
      font-variant-numeric: tabular-nums;
    }
    .nd-pop-comp {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 600;
      color: var(--nd-text);
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      border-radius: 7px;
      padding: 4px 8px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nd-route-pill {
      display: inline-block;
      margin-left: 6px;
      padding: 1px 5px;
      border-radius: 4px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9.5px;
      color: var(--nd-text-muted);
    }
    .nd-pop-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      color: var(--nd-cobalt);
      background: var(--nd-cobalt-soft);
      border: 1px solid var(--nd-cobalt-border);
      border-radius: 8px;
      padding: 5px 8px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nd-pop-quote {
      font-size: 11.5px;
      color: var(--nd-text-muted);
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      border-radius: 8px;
      padding: 6px 9px;
      max-height: 44px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    .nd-pop-textarea {
      width: 100%;
      min-height: 76px;
      max-height: 180px;
      resize: vertical;
      border-radius: 10px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: inherit;
      font-size: 13px;
      line-height: 1.45;
      padding: 9px 11px;
      outline: none;
      transition: border-color 130ms ease, background 130ms ease;
    }
    .nd-pop-textarea::placeholder { color: var(--nd-text-dim); }
    .nd-pop-textarea:focus { border-color: var(--nd-cobalt); background: var(--nd-bg); }
    .nd-pop-footer { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .nd-pop-actions { display: flex; align-items: center; gap: 6px; margin-left: auto; }

    /* ---------------- Floating Draggable Shell ---------------- */
    .nd-shell {
      position: fixed;
      right: 22px;
      bottom: 24px;
      pointer-events: auto;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      z-index: 10;
    }

    .nd-shell.is-dragged {
      right: auto;
      bottom: auto;
      align-items: flex-start;
    }

    /* ---------------- Layered Morph Stage (Orb <-> Compact Dock) ---------------- */
    .nd-stage {
      position: relative;
      display: grid;
      align-items: end;
      justify-items: end;
    }

    .nd-shell.is-dragged .nd-stage {
      justify-items: start;
    }

    .nd-stage > .nd-orb-pill,
    .nd-stage > .nd-compact-wrap {
      grid-area: 1 / 1;
    }

    /* Pure Circular Floating Dithered Orb (transitions.dev origin-aware spring morph) */
    .nd-orb-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 46px;
      height: 46px;
      border-radius: 9999px;
      background: var(--nd-bg);
      border: 1.5px solid var(--nd-cobalt-border);
      box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.14), 0 8px 22px -6px rgba(37, 99, 235, 0.3), var(--nd-shadow);
      cursor: grab;
      user-select: none;
      transform-origin: center;
      opacity: 0;
      transform: scale(0.65);
      filter: blur(5px);
      pointer-events: none;
      transition:
        opacity 220ms var(--nd-spring),
        transform 320ms cubic-bezier(0.22, 1.12, 0.36, 1),
        filter 220ms var(--nd-spring),
        border-color 160ms ease,
        box-shadow 160ms ease;
    }

    .nd-shell.is-collapsed .nd-orb-pill {
      opacity: 1;
      transform: scale(1);
      filter: blur(0);
      pointer-events: auto;
    }

    .nd-shell.is-collapsed .nd-orb-pill:hover {
      transform: scale(1.08) translateY(-1px);
      border-color: var(--nd-cobalt);
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.24), 0 10px 26px -6px rgba(37, 99, 235, 0.4), var(--nd-shadow);
    }

    .nd-shell.is-collapsed .nd-orb-pill:active {
      cursor: grabbing;
      transform: scale(0.94);
    }

    .nd-orb-canvas {
      display: block;
      width: 34px;
      height: 34px;
      flex-shrink: 0;
      pointer-events: none;
    }

    .nd-orb-badge {
      position: absolute;
      top: -3px;
      right: -3px;
      min-width: 19px;
      height: 19px;
      padding: 0 5px;
      border-radius: 9999px;
      background: var(--nd-cobalt);
      color: #FFFFFF;
      border: 2px solid var(--nd-bg);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      display: none;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      box-shadow: 0 3px 8px rgba(37, 99, 235, 0.45);
    }

    .nd-orb-badge.visible {
      display: inline-flex;
      animation: t-badge-pop 280ms cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .nd-theme-mini {
      width: 28px;
      height: 28px;
      padding: 0;
      min-width: 28px;
      color: var(--nd-text-dim);
    }

    .nd-theme-mini:hover {
      color: var(--nd-text);
    }

    .nd-stop-btn {
      height: 34px;
      padding: 0 11px;
      border-radius: 9999px;
      border: 1px solid var(--nd-border-strong);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      transition: background 130ms ease, border-color 130ms ease, color 130ms ease, transform 130ms var(--nd-spring);
    }

    .nd-stop-btn:hover {
      background: var(--nd-danger-soft);
      border-color: var(--nd-danger);
      color: var(--nd-danger);
    }

    .nd-stop-btn:active {
      transform: scale(0.95);
    }

    .nd-drawer-cmd-wrap {
      padding: 8px 10px 4px;
    }

    /* ---------------- Ultra-Compact transitions.dev Dock Bar (Unfolds smoothly from orb) ---------------- */
    .nd-compact-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      transform-origin: right center;
      opacity: 1;
      transform: translateX(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
      transition:
        opacity 220ms var(--nd-spring),
        transform 320ms cubic-bezier(0.22, 1.06, 0.36, 1),
        filter 220ms var(--nd-spring);
    }

    .nd-shell.is-dragged .nd-compact-wrap {
      transform-origin: left center;
    }

    .nd-shell.is-collapsed .nd-compact-wrap {
      opacity: 0;
      transform: translateX(12px) scale(0.84);
      filter: blur(6px);
      pointer-events: none;
    }

    .nd-shell.is-dragged.is-collapsed .nd-compact-wrap {
      transform: translateX(-12px) scale(0.84);
    }

    @keyframes nd-bar-in {
      from { opacity: 0; transform: translateY(10px) scale(0.96); filter: blur(4px); }
      to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }

    .nd-close-orb {
      width: 48px;
      height: 48px;
      flex-shrink: 0;
      border-radius: 9999px;
      border: 1px solid var(--nd-border-strong);
      background: var(--nd-bg);
      color: var(--nd-text-muted);
      box-shadow: var(--nd-shadow);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: color 130ms ease, background 130ms ease, transform 160ms var(--nd-spring);
    }

    .nd-close-orb svg { width: 20px; height: 20px; }
    .nd-close-orb:hover { color: var(--nd-text); background: var(--nd-surface); transform: scale(1.05); }
    .nd-close-orb:active { transform: scale(0.94); }

    .nd-bar {
      position: relative;
      min-height: 48px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 5px 6px 5px 7px;
      border-radius: 9999px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
    }

    .nd-drag-handle {
      width: 22px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--nd-text-dim);
      cursor: grab;
      border-radius: 9999px;
      transition: color 120ms ease, background 120ms ease;
    }
    .nd-drag-handle:hover { color: var(--nd-text); background: var(--nd-surface); }
    .nd-drag-handle:active { cursor: grabbing; }

    .nd-orb-slot {
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-right: 2px;
    }

    /* Sliding Pill Tablist (.t-tabs-pill from transitions.dev) */
    .t-tt-group {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .nd-modes {
      position: relative;
      display: inline-flex;
      align-items: center;
      padding: 2px;
      border-radius: 9999px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
    }

    .t-tabs-pill {
      position: absolute;
      top: 2px;
      left: 2px;
      height: calc(100% - 4px);
      border-radius: 9999px;
      background: var(--nd-cobalt);
      transition: transform 260ms var(--nd-spring), width 260ms var(--nd-spring);
      pointer-events: none;
      z-index: 0;
    }

    .nd-mode-btn {
      position: relative;
      z-index: 1;
      width: 34px;
      height: 30px;
      border: none;
      background: transparent;
      color: var(--nd-text-muted);
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: color 160ms ease, transform 120ms var(--nd-spring);
    }

    .nd-mode-btn:hover { color: var(--nd-text); }
    .nd-mode-btn[aria-selected="true"] { color: #FFFFFF; }
    .nd-mode-btn:active { transform: scale(0.93); }

    .nd-sep {
      width: 1px;
      height: 20px;
      background: var(--nd-border);
      margin: 0 3px;
      flex-shrink: 0;
    }

    /* Compact Icon Action Buttons */
    .nd-tool-btn {
      position: relative;
      height: 34px;
      min-width: 34px;
      padding: 0 8px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-text-muted);
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      cursor: pointer;
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      transition: color 140ms ease, background 140ms ease, border-color 140ms ease, transform 120ms var(--nd-spring);
    }

    .nd-tool-btn:hover { color: var(--nd-text); background: var(--nd-surface); }
    .nd-tool-btn:active { transform: scale(0.94); }
    .nd-tool-btn.is-active {
      color: var(--nd-cobalt);
      background: var(--nd-cobalt-soft);
      border-color: var(--nd-cobalt-border);
    }

    .nd-mini-badge {
      min-width: 17px;
      height: 17px;
      padding: 0 4px;
      border-radius: 9999px;
      background: var(--nd-cobalt);
      color: #FFFFFF;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    /* Shared Floating Tooltip (.t-tt from transitions.dev) */
    /* Custom Uiverse-inspired Arrow Tooltip (Zero native browser tooltips!) */
    .nd-tip {
      position: fixed;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 7px;
      background: var(--nd-primary-bg);
      color: var(--nd-primary-fg);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      pointer-events: none;
      transform-origin: bottom center;
      transform: translate(0, -100%) scale(0.55);
      opacity: 0;
      visibility: hidden;
      filter: drop-shadow(0 6px 14px rgba(10, 10, 13, 0.24));
      transition:
        opacity 160ms var(--nd-spring),
        transform 200ms var(--nd-spring),
        visibility 160ms var(--nd-spring),
        left 180ms var(--nd-spring),
        top 180ms var(--nd-spring);
      z-index: 80;
    }

    .nd-tip::after {
      content: "";
      position: absolute;
      top: calc(100% - 1px);
      left: var(--nd-tip-arrow-x, 50%);
      transform: translateX(-50%);
      width: 11px;
      height: 5px;
      background: var(--nd-primary-bg);
      clip-path: polygon(50% 100%, 0 0, 100% 0);
    }

    .nd-tip[data-show="true"] {
      opacity: 1;
      visibility: visible;
      transform: translate(0, -100%) scale(1);
    }

    /* Options Dropdown (.t-dropdown from transitions.dev) */
    .nd-opt-wrap {
      position: relative;
      display: inline-flex;
    }

    .nd-opt-btn {
      height: 34px;
      padding: 0 10px 0 11px;
      border-radius: 9999px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-text);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      transition: background 140ms ease, transform 120ms var(--nd-spring);
    }

    .nd-opt-btn:hover { background: var(--nd-surface); }
    .nd-opt-btn:active { transform: scale(0.96); }
    .nd-opt-chev { transition: transform 200ms var(--nd-spring); color: var(--nd-text-muted); display: inline-flex; }
    .nd-opt-btn[aria-expanded="true"] .nd-opt-chev { transform: rotate(180deg); }

    .t-dropdown {
      position: absolute;
      bottom: calc(100% + 10px);
      right: 0;
      width: 248px;
      border-radius: 14px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 3px;
      transform-origin: bottom right;
      opacity: 0;
      transform: translateY(6px) scale(0.94);
      filter: blur(4px);
      pointer-events: none;
      transition: opacity 160ms var(--nd-spring), transform 220ms var(--nd-spring), filter 180ms var(--nd-spring);
      z-index: 40;
    }

    .t-dropdown.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
    }

    .nd-dd-input-wrap {
      padding: 4px 4px 6px;
      border-bottom: 1px solid var(--nd-border);
      margin-bottom: 3px;
    }

    .nd-dd-input {
      width: 100%;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      border-radius: 8px;
      padding: 6px 8px;
      font-family: inherit;
      font-size: 12px;
      outline: none;
      transition: border-color 120ms ease, background 120ms ease;
    }

    .nd-dd-input:focus { border-color: var(--nd-cobalt); background: var(--nd-bg); }
    .nd-dd-input::placeholder { color: var(--nd-text-dim); }

    .nd-dd-item {
      width: 100%;
      border: none;
      background: transparent;
      color: var(--nd-text);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 550;
      padding: 7px 9px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      gap: 9px;
      cursor: pointer;
      text-align: left;
      transition: background 120ms ease, color 120ms ease;
    }

    .nd-dd-item:hover { background: var(--nd-surface); }
    .nd-dd-item.danger { color: var(--nd-danger); }
    .nd-dd-item.danger:hover { background: var(--nd-danger-soft); }
    .nd-dd-ic { color: var(--nd-text-muted); display: inline-flex; flex-shrink: 0; }
    .nd-dd-item.danger .nd-dd-ic { color: var(--nd-danger); }
    .nd-dd-label { flex: 1; }
    .nd-dd-check {
      color: var(--nd-cobalt);
      display: inline-flex;
      opacity: 0;
      transform: scale(0.7);
      transition: opacity 150ms ease, transform 180ms var(--nd-spring);
    }
    .nd-dd-item[aria-checked="true"] .nd-dd-check { opacity: 1; transform: scale(1); }

    /* Primary Copy Pill Button (.cap + .t-icon-swap + .t-morph from transitions.dev) */
    .nd-cap {
      height: 34px;
      padding: 0 13px 0 11px;
      border-radius: 9999px;
      border: 1px solid var(--nd-primary-bg);
      background: var(--nd-primary-bg);
      color: var(--nd-primary-fg);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 650;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: background 150ms ease, border-color 150ms ease, transform 140ms var(--nd-spring), opacity 140ms ease;
    }

    .nd-cap:hover:not(:disabled) {
      background: var(--nd-primary-hover);
      border-color: var(--nd-primary-hover);
    }
    .nd-cap:active:not(:disabled) { transform: scale(0.95); }
    .nd-cap:disabled { opacity: 0.35; cursor: not-allowed; }
    .nd-cap.copied {
      background: var(--nd-success);
      border-color: var(--nd-success);
      color: #FFFFFF;
    }

    .t-icon-swap {
      position: relative;
      width: 15px;
      height: 15px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .t-icon-swap .t-icon {
      position: absolute;
      inset: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: opacity 180ms var(--nd-spring), transform 220ms var(--nd-spring), filter 180ms var(--nd-spring);
    }

    .t-icon-swap[data-state="a"] .t-icon[data-icon="a"],
    .t-icon-swap[data-state="b"] .t-icon[data-icon="b"] {
      opacity: 1;
      transform: scale(1) rotate(0deg);
      filter: blur(0);
    }

    .t-icon-swap[data-state="a"] .t-icon[data-icon="b"],
    .t-icon-swap[data-state="b"] .t-icon[data-icon="a"] {
      opacity: 0;
      transform: scale(0.55) rotate(-18deg);
      filter: blur(3px);
    }

    /* ---------------- Floating Screenshot Attachment Card (above compact bar) ---------------- */
    .nd-shot-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 7px 9px;
      border-radius: 14px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-cobalt-border);
      box-shadow: var(--nd-shadow);
      transform-origin: bottom right;
      opacity: 0;
      transform: translateY(10px) scale(0.95);
      filter: blur(4px);
      pointer-events: none;
      max-height: 0;
      margin-bottom: -10px;
      padding-top: 0;
      padding-bottom: 0;
      border-width: 0;
      overflow: hidden;
      transition:
        opacity 200ms var(--nd-spring),
        transform 260ms var(--nd-spring),
        filter 200ms var(--nd-spring),
        max-height 260ms var(--nd-spring),
        margin-bottom 260ms var(--nd-spring),
        padding 260ms var(--nd-spring);
    }

    .nd-shot-card.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
      max-height: 64px;
      margin-bottom: 0;
      padding-top: 7px;
      padding-bottom: 7px;
      border-width: 1px;
    }
    .nd-shot-left { display: flex; align-items: center; gap: 9px; }
    .nd-shot-thumb {
      width: 46px;
      height: 28px;
      border-radius: 6px;
      object-fit: cover;
      border: 1px solid var(--nd-cobalt-border);
      cursor: pointer;
      transition: transform 140ms var(--nd-spring);
    }
    .nd-shot-thumb:hover { transform: scale(1.06); }
    .nd-shot-meta { display: flex; flex-direction: column; gap: 1px; }
    .nd-shot-title { font-size: 12px; font-weight: 650; color: var(--nd-text); }
    .nd-shot-sub { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px; color: var(--nd-cobalt); }
    .nd-shot-actions { display: flex; align-items: center; gap: 5px; }

    /* ---------------- Shared Flat Buttons (Popover / Drawer / Shot Card) ---------------- */
    .nd-btn {
      border: 1px solid var(--nd-border);
      background: var(--nd-bg);
      color: var(--nd-text);
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      padding: 5px 9px;
      border-radius: 9px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: background 120ms ease, border-color 120ms ease, transform 110ms var(--nd-spring);
    }
    .nd-btn:hover { background: var(--nd-surface-hover); border-color: var(--nd-border-strong); }
    .nd-btn:active { transform: scale(0.96); }
    .nd-btn-primary {
      border-color: var(--nd-primary-bg);
      background: var(--nd-primary-bg);
      color: var(--nd-primary-fg);
    }
    .nd-btn-primary:hover { background: var(--nd-primary-hover); border-color: var(--nd-primary-hover); }
    .nd-btn-ghost { border-color: transparent; background: transparent; color: var(--nd-text-muted); }
    .nd-btn-ghost:hover { background: var(--nd-surface-hover); color: var(--nd-text); border-color: transparent; }
    .nd-btn-danger { border-color: transparent; background: transparent; color: var(--nd-danger); }
    .nd-btn-danger:hover { background: var(--nd-danger-soft); border-color: transparent; }
    .nd-icon-btn { width: 28px; height: 28px; padding: 0; justify-content: center; border-radius: 8px; }

    /* ---------------- Floating Notes Drawer (.t-panel Slide-Y + Blur) ---------------- */
    .nd-drawer {
      width: min(390px, calc(100vw - 28px));
      max-height: 0;
      margin-bottom: -10px;
      border-radius: 16px;
      background: var(--nd-bg);
      border: 0 solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transform-origin: bottom right;
      opacity: 0;
      transform: translateY(10px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition:
        opacity 120ms var(--nd-bezier-exit),
        transform 120ms var(--nd-bezier-exit),
        filter 120ms var(--nd-bezier-exit),
        max-height 120ms var(--nd-bezier-exit),
        margin-bottom 120ms var(--nd-bezier-exit),
        visibility 0ms linear 120ms;
    }
    .nd-drawer.open {
      max-height: 280px;
      margin-bottom: 0;
      border-width: 1px;
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition:
        opacity 200ms var(--nd-bezier-spring),
        transform 220ms var(--nd-bezier-spring),
        filter 200ms var(--nd-bezier-spring),
        max-height 220ms var(--nd-bezier-spring),
        margin-bottom 220ms var(--nd-bezier-spring),
        visibility 0ms linear 0ms;
    }
    .nd-drawer-item {
      animation: t-item-in 220ms var(--nd-spring) both;
    }
    .nd-drawer-header {
      display: flex;
      flex-direction: column;
      gap: 7px;
      padding: 9px 13px;
      border-bottom: 1px solid var(--nd-border);
      font-size: 12px;
      font-weight: 650;
      color: var(--nd-text-muted);
    }
    .nd-drawer-header-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }
    .nd-drawer-detail-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
    }
    .nd-drawer-detail-lbl {
      font-size: 11px;
      font-weight: 550;
      color: var(--nd-text-dim);
    }
    .nd-detail-seg {
      display: inline-flex;
      align-items: center;
      padding: 2px;
      border-radius: 8px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
      gap: 2px;
    }
    .nd-detail-seg-btn {
      appearance: none;
      border: 0;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: inherit;
      font-size: 11px;
      font-weight: 550;
      padding: 3px 8px;
      border-radius: 6px;
      cursor: pointer;
      line-height: 1.2;
      transition: background 120ms ease, color 120ms ease, box-shadow 120ms ease;
    }
    .nd-detail-seg-btn:hover {
      color: var(--nd-text);
    }
    .nd-detail-seg-btn.is-active {
      background: var(--nd-bg);
      color: var(--nd-text);
      font-weight: 650;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    }
    .nd-drawer-list { overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 4px; }
    .nd-drawer-empty { padding: 20px 14px; text-align: center; color: var(--nd-text-dim); font-size: 12.5px; }
    .nd-drawer-item {
      display: flex;
      align-items: flex-start;
      gap: 9px;
      padding: 8px 10px;
      border-radius: 10px;
      cursor: pointer;
      transition: background 110ms ease;
    }
    .nd-drawer-item:hover { background: var(--nd-surface); }
    .nd-drawer-item-body { flex: 1; min-width: 0; }
    .nd-drawer-item-sel {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      color: var(--nd-cobalt);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nd-drawer-item-note { font-size: 12.5px; color: var(--nd-text); margin-top: 2px; word-break: break-word; }
    .nd-drawer.open.has-dev { max-height: 468px; }
    .nd-dev-pill {
      height: 22px;
      padding: 0 8px;
      border-radius: 9999px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 650;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
    }
    .nd-dev-pill:hover { background: var(--nd-surface-hover); color: var(--nd-text); }
    .nd-dev-pill.active {
      background: var(--nd-cobalt-soft);
      border-color: var(--nd-cobalt-border);
      color: var(--nd-cobalt);
    }
    .nd-dev-card {
      margin: 0 8px 8px;
      border-radius: 10px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      flex-shrink: 0;
    }
    .nd-dev-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 6px 9px;
      border-bottom: 1px solid var(--nd-border);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 700;
      color: var(--nd-text-muted);
    }
    .nd-dev-card-body {
      max-height: 128px;
      overflow-y: auto;
      padding: 5px 7px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
    }
    .nd-dev-empty {
      padding: 8px 4px;
      text-align: center;
      color: var(--nd-text-dim);
      font-size: 11px;
    }
    .nd-dev-row {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      padding: 4px 5px;
      border-radius: 6px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border);
    }
    .nd-dev-status {
      flex-shrink: 0;
      padding: 1px 5px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      background: var(--nd-danger-soft);
      color: var(--nd-danger);
    }
    .nd-dev-status.is-ok {
      background: rgba(22, 163, 74, 0.14);
      color: var(--nd-success);
    }
    .nd-dev-status.is-warn {
      background: rgba(217, 119, 6, 0.14);
      color: #D97706;
    }
    .nd-root[data-theme="dark"] .nd-dev-status.is-warn {
      background: rgba(245, 158, 11, 0.16);
      color: #FBBF24;
    }
    .nd-dev-tabs {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px;
      border-radius: 7px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border);
    }
    .nd-dev-tab {
      border: none;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 650;
      font-variant-numeric: tabular-nums;
      padding: 2px 7px;
      border-radius: 5px;
      cursor: pointer;
      transition: background 110ms ease, color 110ms ease;
    }
    .nd-dev-tab:hover { color: var(--nd-text); }
    .nd-dev-tab.active {
      background: var(--nd-cobalt-soft);
      color: var(--nd-cobalt);
    }
    .nd-dev-net-item {
      display: flex;
      flex-direction: column;
      border-radius: 7px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border);
      overflow: hidden;
    }
    .nd-dev-net-row {
      width: 100%;
      border: none;
      background: transparent;
      color: inherit;
      font-family: inherit;
      font-size: inherit;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 6px;
      cursor: pointer;
      transition: background 100ms ease;
    }
    .nd-dev-net-row:hover { background: var(--nd-surface-hover); }
    .nd-dev-net-main {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }
    .nd-dev-net-line {
      display: flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
    }
    .nd-dev-method {
      font-weight: 700;
      color: var(--nd-text-muted);
      flex-shrink: 0;
    }
    .nd-dev-ms {
      font-size: 10px;
      color: var(--nd-text-dim);
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }
    .nd-dev-attr {
      font-size: 9.5px;
      color: var(--nd-text-dim);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nd-dev-net-detail {
      padding: 7px 8px;
      border-top: 1px solid var(--nd-border);
      background: var(--nd-surface);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .nd-dev-detail-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 10px;
      font-weight: 700;
      color: var(--nd-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .nd-dev-payload {
      width: 100%;
      min-height: 46px;
      max-height: 96px;
      resize: vertical;
      border-radius: 6px;
      border: 1px solid var(--nd-border);
      background: var(--nd-bg);
      color: var(--nd-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      line-height: 1.4;
      padding: 5px 6px;
      outline: none;
    }
    .nd-dev-payload:focus { border-color: var(--nd-cobalt); }
    .nd-dev-res {
      margin: 0;
      max-height: 76px;
      overflow-y: auto;
      padding: 5px 6px;
      border-radius: 6px;
      border: 1px solid var(--nd-border);
      background: var(--nd-bg);
      color: var(--nd-text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      line-height: 1.4;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .nd-dev-replay-btn {
      height: 22px;
      padding: 0 9px;
      border-radius: 6px;
      border: 1px solid var(--nd-cobalt);
      background: var(--nd-cobalt);
      color: #FFFFFF;
      font-family: inherit;
      font-size: 10.5px;
      font-weight: 650;
      cursor: pointer;
      transition: opacity 110ms ease, transform 110ms var(--nd-spring);
    }
    .nd-dev-replay-btn:hover:not(:disabled) { opacity: 0.9; }
    .nd-dev-replay-btn:active:not(:disabled) { transform: scale(0.95); }
    .nd-dev-replay-btn:disabled { opacity: 0.55; cursor: wait; }
    .nd-dev-row-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
    .nd-dev-path {
      color: var(--nd-text);
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nd-dev-msg {
      color: var(--nd-text-muted);
      word-break: break-word;
      line-height: 1.35;
    }

    /* ---------------- Lightbox Modal (.t-modal) ---------------- */
    .nd-lightbox {
      position: fixed;
      inset: 0;
      background: rgba(10, 10, 13, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      opacity: 0;
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
      z-index: 50;
    }
    .nd-lightbox.open {
      opacity: 1;
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 200ms var(--nd-bezier-spring), filter 200ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }
    .nd-lightbox-card {
      max-width: min(920px, 92vw);
      max-height: 88vh;
      border-radius: 16px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transform: scale(0.95);
      transition: transform 220ms var(--nd-spring);
    }
    .nd-lightbox.open .nd-lightbox-card { transform: scale(1); }
    .nd-lightbox-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 14px;
      border-bottom: 1px solid var(--nd-border);
    }
    .nd-lightbox-title { font-size: 12.5px; font-weight: 700; display: inline-flex; align-items: center; gap: 7px; }
    .nd-lightbox-body { padding: 14px; background: var(--nd-surface); overflow: auto; display: flex; justify-content: center; }
    .nd-lightbox-img { max-width: 100%; max-height: 68vh; border-radius: 10px; border: 1px solid var(--nd-border-strong); display: block; }

    /* ---------------- Toast ---------------- */
    .nd-toast {
      position: fixed;
      top: 18px;
      left: 50%;
      transform: translateX(-50%) translateY(-10px);
      padding: 7px 14px;
      border-radius: 9999px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      color: var(--nd-text);
      font-size: 12px;
      font-weight: 550;
      box-shadow: var(--nd-shadow);
      display: inline-flex;
      align-items: center;
      gap: 8px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 160ms ease, transform 200ms var(--nd-spring);
      z-index: 60;
    }
    .nd-toast.visible { opacity: 1; transform: translateX(-50%) translateY(0); }


    .nd-root.is-child-frame .nd-shell,
    .nd-root.is-child-frame .nd-lightbox,
    .nd-root.is-child-frame .nd-toast,
    .nd-root.is-child-frame .nd-shortcuts-modal,
    .nd-root.is-child-frame .nd-welcome-backdrop {
      display: none !important;
    }

    .nd-kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 17px;
      padding: 0 4px;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      font-weight: 700;
      background: rgba(128, 128, 128, 0.25);
      color: inherit;
      line-height: 1;
    }

    .nd-shortcuts-card {
      width: min(370px, 92vw);
      border-radius: 16px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      overflow: hidden;
      opacity: 0;
      transform: translateY(8px) scale(0.96);
      filter: blur(3px);
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit);
    }

    .nd-lightbox.open .nd-shortcuts-card {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      transition: opacity 200ms var(--nd-bezier-spring), transform 220ms var(--nd-bezier-spring), filter 200ms var(--nd-bezier-spring);
    }

    .nd-sc-list {
      padding: 10px 14px 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .nd-sc-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12.5px;
      color: var(--nd-text);
      padding: 4px 2px;
      border-bottom: 1px solid var(--nd-border);
    }

    .nd-sc-row:last-child {
      border-bottom: none;
    }

    .nd-sc-keys {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .nd-sc-keys .nd-kbd {
      background: var(--nd-surface);
      border: 1px solid var(--nd-border-strong);
      color: var(--nd-text);
      height: 21px;
      min-width: 22px;
      padding: 0 6px;
      font-size: 10.5px;
    }


    /* ---------------- Neutral Claude-Design Inspector Palette (v8.1) ---------------- */
    .nd-root {
      --nd-sb-bg: #FFFFFF;
      --nd-sb-elevated: #FFFFFF;
      --nd-sb-field: #F3F3F5;
      --nd-sb-field-hover: #EAEAEF;
      --nd-sb-active: #E4E4E8;
      --nd-sb-divider: #E6E6EA;
      --nd-sb-text: #111114;
      --nd-sb-muted: #52525B;
      --nd-sb-text-muted: #52525B;
      --nd-sb-dim: #62626C;
      --nd-sb-focus: #64748B;
      --nd-accent-muted: #5B76A8;
    }

    .nd-root[data-theme="dark"] {
      --nd-sb-bg: #1C1C1E;
      --nd-sb-elevated: #343438;
      --nd-sb-field: #27272A;
      --nd-sb-field-hover: #303034;
      --nd-sb-active: #3A3A3F;
      --nd-sb-divider: #2C2C30;
      --nd-sb-text: #F4F4F6;
      --nd-sb-muted: #A1A1AA;
      --nd-sb-text-muted: #A1A1AA;
      --nd-sb-dim: #9CA3AF;
      --nd-sb-focus: #64748B;
      --nd-accent-muted: #6E87B8;
    }

    .nd-sidebar {
      background: var(--nd-sb-bg);
      border: 1px solid var(--nd-sb-divider);
      color: var(--nd-sb-text);
    }

    .nd-sb-header {
      border-bottom: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-bg);
    }

    .nd-sb-tabs {
      background: transparent;
      border: none;
      padding: 0;
      gap: 12px;
    }

    .nd-sb-tab {
      padding: 4px 2px;
      border-radius: 0;
      font-size: 12.5px;
      font-weight: 500;
      color: var(--nd-sb-muted);
      box-shadow: none !important;
      background: transparent !important;
    }

    .nd-sb-tab:hover { color: var(--nd-sb-text); }
    .nd-sb-tab.active {
      color: var(--nd-sb-text);
      font-weight: 650;
    }

    .nd-layers-box {
      background: var(--nd-sb-bg);
      border-bottom: none;
      height: 148px;
      max-height: none;
      min-height: 64px;
      flex-shrink: 0;
    }

    /* Vertically resizable Layers drag handle */
    .nd-layers-resizer {
      height: 7px;
      flex-shrink: 0;
      cursor: ns-resize;
      display: flex;
      align-items: center;
      justify-content: center;
      border-top: 1px solid var(--nd-sb-divider);
      border-bottom: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-bg);
      transition: background 120ms ease;
    }

    .nd-layers-resizer::after {
      content: "";
      width: 28px;
      height: 2px;
      border-radius: 9999px;
      background: var(--nd-sb-divider);
      transition: background 120ms ease;
    }

    .nd-layers-resizer:hover { background: var(--nd-sb-field); }
    .nd-layers-resizer:hover::after { background: var(--nd-sb-muted); }

    .nd-layer-row {
      color: var(--nd-sb-muted);
      border-radius: 7px;
      height: 27px;
    }

    .nd-layer-row:hover { background: var(--nd-sb-field); color: var(--nd-sb-text); }
    .nd-layer-row.selected {
      background: var(--nd-sb-active);
      color: var(--nd-sb-text);
      font-weight: 600;
    }

    .nd-sb-body {
      background: var(--nd-sb-bg);
      gap: 14px;
    }

    .dk-folder {
      border-bottom: 1px solid var(--nd-sb-divider);
      padding-bottom: 12px;
      gap: 8px;
    }

    .dk-folder-head {
      font-size: 12.5px;
      font-weight: 650;
      color: var(--nd-sb-text);
    }

    .dk-prop-label {
      color: var(--nd-sb-muted);
      font-size: 12px;
    }

    .dk-stepper {
      background: var(--nd-sb-field);
      border: 1px solid transparent;
      border-radius: 8px;
      height: 30px;
    }

    .dk-stepper:hover { background: var(--nd-sb-field-hover); }
    .dk-stepper:focus-within {
      border-color: var(--nd-accent-muted);
      background: var(--nd-sb-field);
    }

    .dk-step-btn { color: var(--nd-sb-muted); width: 24px; }
    .dk-step-btn:hover { background: var(--nd-sb-active); color: var(--nd-sb-text); }
    .dk-step-btn:active { background: var(--nd-sb-active); color: var(--nd-sb-text); }
    .dk-step-input { color: var(--nd-sb-text); width: 46px; }
    .dk-step-unit { color: var(--nd-sb-dim); }

    .nd-mini-input,
    .nd-mini-select {
      background: var(--nd-sb-field);
      border: 1px solid transparent;
      color: var(--nd-sb-text);
      height: 30px;
    }

    .nd-mini-input:hover,
    .nd-mini-select:hover { background: var(--nd-sb-field-hover); }
    .nd-mini-input:focus,
    .nd-mini-select:focus { border-color: var(--nd-accent-muted); background: var(--nd-sb-field); }

    .dk-seg-group {
      background: var(--nd-sb-field);
      border: 1px solid transparent;
      border-radius: 8px;
      padding: 2px;
    }

    .dk-seg-btn { color: var(--nd-sb-muted); }
    .dk-seg-btn:hover { color: var(--nd-sb-text); }
    .dk-seg-btn.active {
      background: var(--nd-sb-active);
      color: var(--nd-sb-text);
      border: 1px solid var(--nd-sb-divider);
    }

    /* Claude-Design Opacity Track (neutral pill + crisp white knob) */
    .dk-slider-row {
      background: var(--nd-sb-field);
      border: 1px solid transparent;
      height: 30px;
      border-radius: 8px;
      padding: 0 10px;
    }

    .dk-slider-fill {
      background: var(--nd-sb-active);
      border-right: 3px solid var(--nd-sb-text);
    }

    .dk-slider-label { color: var(--nd-sb-muted); font-size: 11.5px; }
    .dk-slider-val { color: var(--nd-sb-text); font-size: 11px; }

    .nd-sb-footer {
      background: var(--nd-sb-bg);
      border-top: 1px solid var(--nd-sb-divider);
    }

    .nd-ctx-btn.active {
      background: var(--nd-sb-active);
      color: var(--nd-sb-text);
      border-color: var(--nd-sb-divider);
    }

    /* ---------------- Custom AntD-Inspired Color Picker Popover ---------------- */
    .nd-cp-trigger {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 30px;
      max-width: 178px;
      padding: 0 9px 0 6px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      cursor: pointer;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      white-space: nowrap;
      overflow: hidden;
      transition: background 120ms ease, border-color 120ms ease;
    }

    .nd-cp-trigger .nd-cp-label {
      flex: 1 1 auto;
      min-width: 0;
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: clip;
      text-align: left;
      -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='1' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0' stop-color='%23000' stop-opacity='1'/%3E%3Cstop offset='0.82' stop-color='%23000' stop-opacity='1'/%3E%3Cstop offset='1' stop-color='%23000' stop-opacity='0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='1' fill='url(%23g)'/%3E%3C/svg%3E");
      mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='1' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0' stop-color='%23000' stop-opacity='1'/%3E%3Cstop offset='0.82' stop-color='%23000' stop-opacity='1'/%3E%3Cstop offset='1' stop-color='%23000' stop-opacity='0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='1' fill='url(%23g)'/%3E%3C/svg%3E");
      -webkit-mask-size: 100% 100%;
      mask-size: 100% 100%;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
    }

    .nd-cp-trigger:hover { background: var(--nd-sb-field-hover); }
    .nd-cp-trigger.compact {
      width: 28px;
      height: 28px;
      padding: 0;
      justify-content: center;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
    }

    .nd-cp-dot {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      border: 1px solid rgba(128, 128, 128, 0.35);
      flex-shrink: 0;
    }

    .nd-cp-dot.is-none {
      background-color: #ffffff;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'%3E%3Crect width='4' height='4' fill='%23d4d4d8'/%3E%3Crect x='4' y='4' width='4' height='4' fill='%23d4d4d8'/%3E%3C/svg%3E");
    }

    .nd-cp-pop {
      position: fixed;
      width: 236px;
      padding: 10px;
      border-radius: 12px;
      background: var(--nd-sb-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 90;
      display: flex;
      flex-direction: column;
      gap: 9px;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-cp-pop.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 190ms var(--nd-bezier-spring), transform 210ms var(--nd-bezier-spring), filter 190ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-cp-sv-wrap {
      position: relative;
      width: 100%;
      height: 128px;
      border-radius: 8px;
      overflow: hidden;
      cursor: crosshair;
      border: 1px solid var(--nd-sb-divider);
    }

    .nd-cp-sv-canvas,
    .nd-cp-hue-canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    .nd-cp-sv-thumb {
      position: absolute;
      width: 12px;
      height: 12px;
      margin-left: -6px;
      margin-top: -6px;
      border-radius: 9999px;
      border: 2px solid #FFFFFF;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.55);
      pointer-events: none;
    }

    .nd-cp-hue-wrap {
      position: relative;
      width: 100%;
      height: 12px;
      border-radius: 9999px;
      overflow: hidden;
      cursor: ew-resize;
      border: 1px solid var(--nd-sb-divider);
    }

    .nd-cp-hue-thumb {
      position: absolute;
      top: 50%;
      width: 10px;
      height: 10px;
      margin-left: -5px;
      margin-top: -5px;
      border-radius: 9999px;
      background: #FFFFFF;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }

    .nd-cp-presets {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 5px;
    }

    .nd-cp-swatch {
      width: 100%;
      aspect-ratio: 1;
      border-radius: 5px;
      border: 1px solid rgba(128, 128, 128, 0.3);
      cursor: pointer;
      transition: transform 100ms ease;
    }

    .nd-cp-swatch:hover { transform: scale(1.14); }

    .nd-cp-hex-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }


    /* ---------------- Nudge v8.2: Spacious Claude-Design Sizing & Authentic DialKit Thick-Pin Slider ---------------- */
    .nd-sidebar {
      width: 338px;
      border-radius: 14px;
    }

    .nd-sb-header {
      padding: 11px 14px 11px 16px;
    }

    .nd-sb-tab {
      font-size: 13.5px;
    }

    .nd-layers-box {
      padding: 8px 10px;
      height: 168px;
    }

    .nd-layer-row {
      height: 32px;
      font-size: 12.5px;
      padding: 0 9px;
      gap: 8px;
    }

    .nd-layer-name {
      font-size: 12px;
    }

    .nd-sb-body {
      padding: 14px 16px 18px;
      gap: 16px;
    }

    .dk-folder {
      gap: 10px;
      padding-bottom: 14px;
    }

    .dk-folder-head {
      font-size: 13.5px;
      font-weight: 650;
      margin-bottom: 2px;
    }

    .dk-prop-row {
      min-height: 36px;
      gap: 12px;
    }

    .dk-prop-label {
      font-size: 13px;
      min-width: 82px;
    }

    .dk-stepper {
      height: 36px;
      width: 178px;
      border-radius: 8px;
    }

    .dk-step-btn {
      width: 32px;
    }

    .dk-step-input {
      flex: 1;
      width: auto;
      min-width: 44px;
      font-size: 13px;
    }

    .dk-step-unit {
      font-size: 11.5px;
      padding-right: 6px;
    }

    .nd-mini-input,
    .nd-mini-select {
      height: 36px;
      font-size: 13px;
      padding: 0 10px;
      border-radius: 8px;
    }

    .nd-cp-trigger:not(.compact) {
      height: 36px;
      width: 178px;
      max-width: 178px;
      padding: 0 10px 0 8px;
      font-size: 13px;
      border-radius: 8px;
      justify-content: flex-start;
      white-space: nowrap;
      overflow: hidden;
    }

    .nd-cp-dot {
      width: 18px;
      height: 18px;
      border-radius: 5px;
    }

    .dk-seg-group {
      height: 36px;
      width: 178px;
      padding: 3px;
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
    }

    .dk-seg-btn {
      width: auto;
      height: 100%;
    }

    /* Authentic DialKit 36px Filled-Track Slider with Thick Vertical Pill Handle & Hashmarks */
    .dk-slider-row {
      position: relative;
      height: 36px;
      width: 100%;
      border-radius: 8px;
      background: var(--nd-sb-field);
      border: 1px solid transparent;
      padding: 0 12px;
      cursor: ew-resize;
      overflow: hidden;
    }

    .dk-slider-row:hover {
      background: var(--nd-sb-field-hover);
    }

    .dk-slider-fill {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      background: var(--nd-sb-active);
      border-right: none;
      pointer-events: none;
    }

    .dk-slider-hashmarks {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 1;
    }

    .dk-slider-hashmark {
      position: absolute;
      top: 50%;
      width: 1px;
      height: 8px;
      border-radius: 999px;
      transform: translate(-50%, -50%);
      background: transparent;
      transition: background 180ms ease;
    }

    .dk-slider-row.is-active .dk-slider-hashmark {
      background: var(--nd-sb-dim);
    }

    .dk-slider-handle {
      position: absolute;
      top: 50%;
      width: 4px;
      height: 20px;
      border-radius: 999px;
      background: var(--nd-sb-text);
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 2;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }

    .dk-slider-label {
      position: relative;
      z-index: 3;
      font-size: 13px;
      font-weight: 500;
      color: var(--nd-sb-muted);
    }

    .dk-slider-val {
      position: relative;
      z-index: 3;
      font-size: 13px;
      font-weight: 600;
      color: var(--nd-sb-text);
    }

    .nd-sb-footer {
      padding: 10px 14px;
    }


    /* ---------------- Nudge v8.3: Segmented Pill Switcher, Edge-to-Edge Slider & VS Code Viewer ---------------- */
    .nd-sb-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      padding: 3px;
      border-radius: 10px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      gap: 2px;
      min-width: 162px;
    }

    .nd-sb-tab {
      padding: 5px 12px;
      border-radius: 7px;
      font-size: 12.5px;
      font-weight: 550;
      color: var(--nd-sb-muted);
      background: transparent !important;
      border: 1px solid transparent;
      text-align: center;
      transition: background 150ms ease, color 150ms ease, box-shadow 150ms ease;
    }

    .nd-sb-tab:hover { color: var(--nd-sb-text); }
    .nd-sb-tab.active {
      background: var(--nd-sb-bg) !important;
      color: var(--nd-sb-text);
      font-weight: 650;
      border-color: var(--nd-sb-divider);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.10) !important;
    }

    /* Full Edge-to-Edge Thick Slider Handle */
    .dk-slider-handle {
      top: 0;
      bottom: 0;
      height: 100%;
      width: 4px;
      border-radius: 0;
      transform: translateX(-50%);
      box-shadow: none;
    }

    /* VS Code-Style Syntax-Highlighted Code Viewer */
    .nd-vscode {
      border-radius: 10px;
      border: 1px solid var(--nd-sb-divider);
      background: #1E1E1E;
      color: #D4D4D4;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11.5px;
      line-height: 1.6;
    }

    .nd-vscode-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 10px;
      background: #252526;
      border-bottom: 1px solid #333336;
      font-size: 11px;
      color: #9CDCFE;
    }

    .nd-vscode-copy {
      border: 1px solid #3C3C40;
      background: #2D2D30;
      color: #D4D4D4;
      border-radius: 6px;
      padding: 2px 8px;
      font-family: inherit;
      font-size: 10.5px;
      cursor: pointer;
    }

    .nd-vscode-copy:hover { background: #3E3E42; color: #FFFFFF; }

    .nd-vscode-lines {
      padding: 8px 0;
      overflow-x: hidden;
      max-height: 380px;
      overflow-y: auto;
    }

    .nd-vscode-line {
      display: grid;
      grid-template-columns: 32px 1fr;
      padding: 0 10px 0 0;
    }

    .nd-vscode-line:hover {
      background: rgba(255, 255, 255, 0.04);
    }

    .nd-vscode-ln {
      text-align: right;
      padding-right: 10px;
      color: #6E7681;
      user-select: none;
      font-variant-numeric: tabular-nums;
    }

    .nd-vscode-code {
      white-space: pre-wrap;
      word-break: break-word;
      overflow-wrap: anywhere;
      min-width: 0;
    }

    .tok-comment { color: #6A9955; font-style: italic; }
    .tok-tag { color: #569CD6; }
    .tok-attr { color: #9CDCFE; }
    .tok-str { color: #CE9178; }
    .tok-punct { color: #808080; }
    .tok-prop { color: #9CDCFE; }
    .tok-val { color: #DCDCAA; }
    .tok-arrow { color: #C586C0; font-weight: 700; }

    /* ---------------- v11.0: Standalone Copy, SVG Copy, States Bar, Verify Badges, Contrast & Token Match ---------------- */
    .nd-vscode-bar-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .nd-vscode-action-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 22px;
      padding: 0 7px;
      border-radius: 5px;
      border: 1px solid var(--nd-border);
      background: var(--nd-bg-elev);
      color: var(--nd-text);
      font-family: var(--nd-sans);
      font-size: 10.5px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
    }
    .nd-vscode-action-btn:hover {
      background: var(--nd-surface-hover);
      border-color: var(--nd-border-strong);
      color: var(--nd-accent);
    }
    .nd-vscode-action-btn svg {
      width: 12px;
      height: 12px;
      flex-shrink: 0;
    }

    .nd-states-seg {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
      padding: 3px;
      border-radius: 7px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
    }
    .nd-states-btn {
      flex: 1 1 auto;
      min-width: 52px;
      height: 24px;
      padding: 0 7px;
      border: 1px solid transparent;
      border-radius: 5px;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: var(--nd-sans);
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
    }
    .nd-states-btn:hover {
      color: var(--nd-text);
      background: var(--nd-bg-elev);
    }
    .nd-states-btn.active {
      background: var(--nd-bg-elev);
      color: var(--nd-accent);
      border-color: var(--nd-border-strong);
      font-weight: 600;
    }
    #nd-pill-states-btn,
    #nd-pill-states-btn.active,
    #nd-pill-states-btn.is-state-active {
      width: auto !important;
      min-width: 0;
      max-width: 112px;
      height: 28px;
      padding: 0 8px;
      gap: 4px;
      font-size: 12px;
      font-weight: 500;
      border-radius: 7px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      color: var(--nd-sb-text);
    }
    #nd-pill-states-btn:hover,
    #nd-pill-states-btn[aria-expanded="true"] {
      background: var(--nd-sb-field-hover);
      border-color: var(--nd-border-strong);
      color: var(--nd-sb-text);
    }
    #nd-pill-states-btn span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    #nd-pill-states-btn svg {
      width: 13px;
      height: 13px;
      opacity: 0.72;
      flex-shrink: 0;
    }

    .nd-verify-badge {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 1px 6px;
      border-radius: 999px;
      font-family: var(--nd-sans);
      font-size: 10px;
      font-weight: 600;
      line-height: 1.4;
      white-space: nowrap;
      flex-shrink: 0;
      border: 1px solid transparent;
    }
    .nd-verify-badge.is-pass {
      background: rgba(22, 163, 74, 0.14);
      color: #15803d;
      border-color: rgba(22, 163, 74, 0.28);
    }
    .nd-verify-badge.is-pending {
      background: rgba(217, 119, 6, 0.14);
      color: #b45309;
      border-color: rgba(217, 119, 6, 0.28);
    }
    .nd-verify-badge.is-missing {
      background: rgba(220, 38, 38, 0.14);
      color: #b91c1c;
      border-color: rgba(220, 38, 38, 0.28);
    }
    .nd-root[data-theme="dark"] .nd-verify-badge.is-pass {
      background: rgba(34, 197, 94, 0.18);
      color: #4ade80;
      border-color: rgba(34, 197, 94, 0.34);
    }
    .nd-root[data-theme="dark"] .nd-verify-badge.is-pending {
      background: rgba(245, 158, 11, 0.18);
      color: #fbbf24;
      border-color: rgba(245, 158, 11, 0.34);
    }
    .nd-root[data-theme="dark"] .nd-verify-badge.is-missing {
      background: rgba(248, 113, 113, 0.18);
      color: #f87171;
      border-color: rgba(248, 113, 113, 0.34);
    }

    .nd-contrast-badge {
      display: inline-flex;
      align-items: center;
      margin-left: auto;
      flex-shrink: 0;
      padding: 2px 5px;
      border-radius: 5px;
      font-family: var(--nd-mono);
      font-size: 10px;
      font-weight: 600;
      line-height: 1.25;
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.01em;
      border: 1px solid transparent;
      white-space: nowrap;
    }
    .nd-contrast-badge.is-aaa {
      background: rgba(22, 163, 74, 0.14);
      color: #15803d;
      border-color: rgba(22, 163, 74, 0.28);
    }
    .nd-contrast-badge.is-aa {
      background: rgba(22, 163, 74, 0.11);
      color: #166534;
      border-color: rgba(22, 163, 74, 0.24);
    }
    .nd-contrast-badge.is-aa-large {
      background: rgba(217, 119, 6, 0.14);
      color: #b45309;
      border-color: rgba(217, 119, 6, 0.28);
    }
    .nd-contrast-badge.is-fail {
      background: rgba(220, 38, 38, 0.14);
      color: #b91c1c;
      border-color: rgba(220, 38, 38, 0.28);
    }
    .nd-root[data-theme="dark"] .nd-contrast-badge.is-aaa {
      background: rgba(34, 197, 94, 0.16);
      color: #4ade80;
      border-color: rgba(34, 197, 94, 0.30);
    }
    .nd-root[data-theme="dark"] .nd-contrast-badge.is-aa {
      background: rgba(34, 197, 94, 0.13);
      color: #86efac;
      border-color: rgba(34, 197, 94, 0.25);
    }
    .nd-root[data-theme="dark"] .nd-contrast-badge.is-aa-large {
      background: rgba(245, 158, 11, 0.16);
      color: #fbbf24;
      border-color: rgba(245, 158, 11, 0.32);
    }
    .nd-root[data-theme="dark"] .nd-contrast-badge.is-fail {
      background: rgba(248, 113, 113, 0.16);
      color: #f87171;
      border-color: rgba(248, 113, 113, 0.32);
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }

    /* ---------------- v8.5 Craft Polish: Segmented Toggle, Full-Height Code, Color Picker v2 ---------------- */
    .nd-sb-tabs {
      padding: 2px;
      gap: 2px;
      border-radius: 10px;
      min-width: 176px;
    }

    .nd-sb-tab {
      padding: 7px 14px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1;
    }

    /* v11.6: 3-Zone Code Tab Hierarchy (better-ui + better-layout + ui-skills, zero CSS gradients) */
    #nd-sb-body-code {
      padding: 0;
      overflow: hidden;
      flex: 1;
      min-height: 0;
      gap: 0;
      background: var(--nd-sb-bg);
    }

    .nd-code-pane {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      width: 100%;
      overflow: hidden;
      background: var(--nd-sb-bg);
    }

    /* Zone 1: Identity & Calm Fidelity Status Row */
    .nd-code-id-row {
      padding: 10px 12px 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
    }

    .nd-code-selector {
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11.5px;
      line-height: 1.3;
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
      min-width: 0;
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .nd-fidelity-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-family: var(--nd-sans);
      font-size: 11px;
      font-weight: 500;
      line-height: 1.2;
      padding: 2px 7px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: var(--nd-sb-field);
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
      flex-shrink: 0;
      cursor: default;
      white-space: nowrap;
    }

    .nd-fidelity-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      flex-shrink: 0;
      background: #94A3B8;
    }

    .nd-fidelity-badge.is-fidelity {
      background: rgba(34, 197, 94, 0.09);
      border-color: transparent;
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
    }

    .nd-fidelity-badge.is-fidelity .nd-fidelity-dot {
      background: #22C55E;
    }

    .nd-fidelity-badge.is-approx {
      background: rgba(245, 158, 11, 0.10);
      border-color: transparent;
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
    }

    .nd-fidelity-badge.is-approx .nd-fidelity-dot {
      background: #F59E0B;
    }

    .nd-fidelity-badge.is-raster {
      background: rgba(148, 163, 184, 0.12);
      border-color: transparent;
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
    }

    .nd-fidelity-badge.is-raster .nd-fidelity-dot {
      background: #94A3B8;
    }

    /* Zone 2: Concentric Segmented File Switcher (9px outer = 6px inner + 3px padding) */
    .nd-code-file-tabs {
      display: flex;
      align-items: center;
      gap: 2px;
      margin: 0 12px 10px;
      padding: 3px;
      border-radius: 9px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      flex-shrink: 0;
    }

    .nd-code-file-tab,
    .nd-code-ftab {
      flex: 1 1 0;
      min-width: 0;
      height: 26px;
      padding: 0 6px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
      font-family: var(--nd-sans);
      font-size: 11.5px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      cursor: pointer;
      white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
      transition: background-color 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out, transform 150ms ease-out;
    }

    .nd-code-file-tab.active,
    .nd-code-ftab.active {
      background: var(--nd-sb-elevated, var(--nd-sb-bg));
      color: var(--nd-sb-text);
      border-color: var(--nd-sb-divider);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);
    }

    .nd-root[data-theme="light"] .nd-code-file-tab.active,
    .nd-root[data-theme="light"] .nd-code-ftab.active {
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    }

    .nd-code-ftab-count {
      font-size: 10px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      opacity: 0.65;
      line-height: 1;
    }

    /* Zone 3: Inset Code Card with Integrated Action Toolbar */
    #nd-sb-body-code .nd-code-card.nd-vscode {
      margin: 0 12px 12px;
      border-radius: 10px;
      border: 1px solid var(--nd-sb-divider);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      background: #161618;
      color: #D4D4D4;
    }

    .nd-root[data-theme="light"] #nd-sb-body-code .nd-code-card.nd-vscode {
      background: #FAFAFB;
      color: #24292F;
      border-color: var(--nd-sb-divider);
    }

    .nd-code-toolbar {
      height: 36px;
      padding: 0 8px 0 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border-bottom: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      flex-shrink: 0;
    }

    .nd-code-filename {
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11px;
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .nd-code-toolbar-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .nd-code-icon-btn {
      width: 26px;
      height: 26px;
      padding: 0;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-sb-text-muted, var(--nd-sb-muted));
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      -webkit-tap-highlight-color: transparent;
      transition: background-color 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out, transform 150ms ease-out;
    }

    .nd-code-icon-btn svg {
      width: 13px;
      height: 13px;
      flex-shrink: 0;
    }

    #nd-sb-body-code .nd-code-btn-secondary.nd-vscode-copy {
      height: 26px;
      padding: 0 8px 0 6px;
      border-radius: 6px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text);
      font-family: var(--nd-sans);
      font-size: 11.5px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
      transition: background-color 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out, transform 150ms ease-out;
    }

    #nd-sb-body-code .nd-code-btn-secondary.nd-vscode-copy svg {
      width: 12px;
      height: 12px;
      flex-shrink: 0;
    }

    .nd-code-btn-primary {
      height: 26px;
      padding: 0 9px 0 7px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: #F4F4F6;
      color: #111114;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      font-family: var(--nd-sans);
      font-size: 11.5px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
      transition: background-color 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out, transform 150ms ease-out;
    }

    .nd-code-btn-primary svg {
      width: 12px;
      height: 12px;
      flex-shrink: 0;
    }

    .nd-root[data-theme="light"] .nd-code-btn-primary {
      background: #18181B;
      color: #FFFFFF;
      border-color: #18181B;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.14);
    }

    @media (hover: hover) {
      .nd-code-file-tab:hover:not(.active),
      .nd-code-ftab:hover:not(.active) {
        color: var(--nd-sb-text);
      }

      .nd-code-icon-btn:hover {
        background: var(--nd-sb-field-hover);
        border-color: var(--nd-sb-divider);
        color: var(--nd-sb-text);
      }

      #nd-sb-body-code .nd-code-btn-secondary.nd-vscode-copy:hover {
        background: var(--nd-sb-field-hover);
        color: var(--nd-sb-text);
      }

      .nd-code-btn-primary:hover {
        background: #FFFFFF;
        color: #09090B;
      }

      .nd-root[data-theme="light"] .nd-code-btn-primary:hover {
        background: #27272A;
        color: #FFFFFF;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .nd-code-file-tab:not(:disabled):active,
      .nd-code-ftab:not(:disabled):active,
      .nd-code-icon-btn:not(:disabled):active,
      #nd-sb-body-code .nd-code-btn-secondary.nd-vscode-copy:not(:disabled):active,
      .nd-code-btn-primary:not(:disabled):active {
        transform: scale(0.96);
      }
    }

    #nd-sb-body-code .nd-vscode-lines.nd-code-pre {
      margin: 0;
      padding: 10px 12px;
      flex: 1;
      min-height: 0;
      max-height: none;
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior: contain;
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11.5px;
      line-height: 1.6;
    }

    #nd-sb-body-code .nd-vscode-lines.nd-code-pre .nd-vscode-line {
      padding: 0;
      border-radius: 4px;
    }

    /* Color Picker v2: Detachable Header, Mode Switcher, Alpha Bar, Gradient Builder */
    .nd-cp-pop {
      width: 252px;
      padding: 0 10px 10px;
      gap: 8px;
    }

    .nd-cp-pop.is-dragging {
      transition: none !important;
      user-select: none;
    }

    .nd-cp-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      margin: 0 -10px;
      padding: 7px 8px 7px 7px;
      border-bottom: 1px solid var(--nd-sb-divider);
      cursor: grab;
      user-select: none;
    }

    .nd-cp-header:active { cursor: grabbing; }

    .nd-cp-title-wrap {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11.5px;
      font-weight: 650;
      color: var(--nd-sb-text);
    }

    .nd-cp-grip {
      display: inline-flex;
      align-items: center;
      color: var(--nd-sb-muted);
    }

    .nd-cp-close {
      width: 22px;
      height: 22px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--nd-sb-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .nd-cp-close:hover { background: var(--nd-sb-field); color: var(--nd-sb-text); }

    .nd-cp-modes {
      display: grid;
      grid-template-columns: 1fr 1fr;
      padding: 2px;
      gap: 2px;
      border-radius: 8px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
    }

    .nd-cp-mode-btn {
      border: none;
      border-radius: 6px;
      padding: 5px 8px;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      color: var(--nd-sb-muted);
      background: transparent;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease;
    }

    .nd-cp-mode-btn.active {
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
    }

    .nd-cp-alpha-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .nd-cp-alpha-wrap {
      position: relative;
      flex: 1;
      height: 12px;
      border-radius: 9999px;
      overflow: hidden;
      cursor: ew-resize;
      border: 1px solid var(--nd-sb-divider);
    }

    .nd-cp-alpha-canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    .nd-cp-alpha-val {
      width: 34px;
      text-align: right;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 600;
      color: var(--nd-sb-muted);
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }

    /* ---------------- v10.6: Figma-Style Gradient Panel & On-Canvas Gradient Handles ---------------- */
    .nd-cp-grad-panel {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding-top: 2px;
    }

    .nd-cp-grad-panel.visible { display: flex; }

    .nd-cp-grad-toolbar {
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 26px;
    }

    .nd-cp-angle-input {
      width: 54px;
      height: 26px;
      padding: 0 6px;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      text-align: center;
      cursor: ew-resize;
      outline: none;
      box-sizing: border-box;
      transition: border-color 0.14s ease, background 0.14s ease;
    }

    .nd-cp-angle-input:hover { background: var(--nd-sb-field-hover); }
    .nd-cp-angle-input:focus { border-color: #2563EB; background: var(--nd-sb-field-hover); }

    .nd-cp-grad-actions {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .nd-cp-grad-btn {
      width: 26px;
      height: 26px;
      padding: 0;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
    }

    .nd-cp-grad-btn svg {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
    }

    .nd-cp-grad-btn:hover { background: var(--nd-sb-field-hover); color: var(--nd-sb-text); }
    .nd-cp-grad-btn:active { transform: scale(0.96); }

    .nd-cp-grad-bar-wrap {
      position: relative;
      width: 100%;
      height: 26px;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      cursor: crosshair;
      user-select: none;
      box-sizing: border-box;
    }

    .nd-cp-grad-canvas {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 6px;
    }

    .nd-cp-stop {
      position: absolute;
      top: 50%;
      width: 18px;
      height: 18px;
      margin-left: -9px;
      margin-top: -9px;
      border-radius: 5px;
      background: var(--nd-surface);
      border: 2px solid #FFFFFF;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 2px 5px rgba(0, 0, 0, 0.28);
      padding: 2px;
      box-sizing: border-box;
      cursor: ew-resize;
      z-index: 1;
      transition: transform 0.1s ease, border-color 0.12s ease;
    }

    .nd-cp-stop:hover { transform: scale(1.06); }

    .nd-cp-stop.active {
      border-color: #2563EB;
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.32), 0 2px 6px rgba(0, 0, 0, 0.32);
      z-index: 3;
    }

    .nd-cp-stop-fill {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 2.5px;
      pointer-events: none;
    }

    .nd-cp-stops-section {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .nd-cp-stops-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 1px;
    }

    .nd-cp-stops-title {
      font-size: 11px;
      font-weight: 600;
      color: var(--nd-sb-muted);
      letter-spacing: 0.01em;
    }

    .nd-cp-stops-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 132px;
      overflow-y: auto;
    }

    .nd-cp-stop-row {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 3px 4px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      cursor: pointer;
      transition: background 0.12s ease, border-color 0.12s ease;
    }

    .nd-cp-stop-row:hover {
      background: var(--nd-sb-field);
    }

    .nd-cp-stop-row.active {
      background: var(--nd-sb-field-hover);
      border-color: var(--nd-sb-divider);
    }

    .nd-cp-stop-pct {
      width: 44px;
      height: 24px;
      padding: 0 4px;
      border-radius: 6px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      text-align: center;
      outline: none;
      flex-shrink: 0;
      box-sizing: border-box;
    }

    .nd-cp-stop-pct:focus {
      border-color: #2563EB;
    }

    .nd-cp-stop-pill {
      flex: 1;
      min-width: 0;
      height: 24px;
      padding: 0 7px;
      border-radius: 6px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      display: flex;
      align-items: center;
      gap: 6px;
      box-sizing: border-box;
    }

    .nd-cp-stop-swatch {
      width: 13px;
      height: 13px;
      border-radius: 3.5px;
      border: 1px solid rgba(128, 128, 128, 0.35);
      flex-shrink: 0;
    }

    .nd-cp-stop-hex {
      flex: 1;
      min-width: 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 600;
      color: var(--nd-sb-text);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .nd-cp-stop-alpha {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--nd-sb-muted);
      flex-shrink: 0;
    }

    .nd-cp-stop-del {
      width: 24px;
      height: 24px;
      padding: 0;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-sb-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.12s ease, color 0.12s ease;
    }

    .nd-cp-stop-del svg {
      width: 13px;
      height: 13px;
      flex-shrink: 0;
    }

    .nd-cp-stop-del:hover:not(:disabled) {
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
    }

    .nd-cp-stop-del:disabled {
      opacity: 0.32;
      cursor: not-allowed;
    }

    .nd-grad-overlay {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 65;
      display: none;
    }

    .nd-grad-overlay.visible {
      display: block;
    }

    .nd-grad-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
    }

    .nd-grad-handle {
      position: fixed;
      width: 18px;
      height: 18px;
      margin-left: -9px;
      margin-top: -9px;
      border-radius: 5px;
      background: var(--nd-surface);
      border: 2px solid #FFFFFF;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.3);
      padding: 2px;
      pointer-events: auto;
      cursor: grab;
      box-sizing: border-box;
      z-index: 1;
      transition: transform 0.1s ease, border-color 0.12s ease;
    }

    .nd-grad-handle:hover {
      transform: scale(1.1);
    }

    .nd-grad-handle.active {
      border-color: #2563EB;
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.38), 0 2px 8px rgba(0, 0, 0, 0.35);
      z-index: 2;
    }

    .nd-grad-handle.is-dragging {
      cursor: grabbing;
      transform: scale(1.12);
    }

    .nd-grad-handle-fill {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 2px;
      pointer-events: none;
    }

    /* ---------------- v10.1: Upgraded 20px Dock/Dev Icons & 18px Sidebar/Pill Icons ---------------- */
    .nd-mode-btn svg,
    .nd-tool-btn svg,
    .nd-copy-btn svg,
    .nd-cap svg,
    .nd-stop-btn svg {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }

    .nd-tool-btn {
      width: 36px;
      height: 36px;
      min-width: 36px;
      padding: 0;
    }

    .nd-mode-btn {
      width: 38px;
      height: 34px;
    }

    .nd-icon-btn,
    .nd-cp-close,
    .dk-seg-btn,
    .nd-ctx-btn {
      min-width: 30px;
      min-height: 30px;
    }

    .nd-icon-btn svg,
    .nd-cp-close svg,
    .dk-seg-btn svg,
    .nd-ctx-btn svg,
    .nd-sb-footer svg,
    .nd-layer-row svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }

    .nd-tool-btn.has-tweaks {
      color: var(--nd-accent);
    }

    .nd-layer-row {
      position: relative;
      display: flex;
      align-items: center;
      gap: 4px;
      min-height: 26px;
      padding-right: 6px;
      border-radius: 6px;
      cursor: pointer;
    }

    .nd-layer-chev {
      width: 16px;
      height: 16px;
      padding: 0;
      border: none;
      border-radius: 4px;
      background: transparent;
      color: var(--nd-sb-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      cursor: pointer;
      transition: transform 140ms ease, color 120ms ease, background 120ms ease;
    }

    .nd-layer-chev:hover {
      background: var(--nd-sb-field-hover);
      color: var(--nd-sb-text);
    }

    .nd-layer-chev.expanded {
      transform: rotate(90deg);
    }

    .nd-layer-chev-spacer {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }

    .nd-layer-guide {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 1px;
      background: var(--nd-sb-divider);
      pointer-events: none;
      opacity: 0.7;
    }

    .nd-layer-children {
      display: flex;
      flex-direction: column;
    }

    .nd-sb-reset-all {
      height: 26px;
      padding: 0 8px;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      background: transparent;
      color: var(--nd-sb-muted);
      font-family: inherit;
      font-size: 11px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
    }

    .nd-sb-reset-all:hover:not(:disabled) {
      background: rgba(239, 68, 68, 0.12);
      border-color: rgba(239, 68, 68, 0.4);
      color: #EF4444;
    }

    .nd-sb-reset-all:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    /* ---------------- v9.0: Light Code Theme, Figma Font Picker, DialKit Alpha, Compare, Dots, Alt Rulers ---------------- */
    .nd-sb-reset-all {
      white-space: nowrap;
      flex-shrink: 0;
      height: 28px;
      padding: 0 10px;
    }

    /* VS Code Light+ Theme when Nudge is in Light Mode */
    .nd-root[data-theme="light"] .nd-vscode {
      background: #FAFAFB;
      color: #24292F;
      border-color: var(--nd-sb-divider);
    }

    .nd-root[data-theme="light"] .nd-vscode-bar {
      background: #F1F1F4;
      border-bottom-color: var(--nd-sb-divider);
      color: #0550AE;
    }

    .nd-root[data-theme="light"] .nd-vscode-copy {
      background: #FFFFFF;
      border-color: #D4D4D8;
      color: #24292F;
    }

    .nd-root[data-theme="light"] .nd-vscode-copy:hover {
      background: #F4F4F5;
      color: #09090B;
    }

    .nd-root[data-theme="light"] .nd-vscode-line:hover {
      background: rgba(0, 0, 0, 0.035);
    }

    .nd-root[data-theme="light"] .nd-vscode-ln { color: #8C959F; }
    .nd-root[data-theme="light"] .tok-comment { color: #116329; }
    .nd-root[data-theme="light"] .tok-tag { color: #800000; }
    .nd-root[data-theme="light"] .tok-attr { color: #C2410C; }
    .nd-root[data-theme="light"] .tok-str { color: #0550AE; }
    .nd-root[data-theme="light"] .tok-prop { color: #0550AE; }
    .nd-root[data-theme="light"] .tok-val { color: #9A3412; }
    .nd-root[data-theme="light"] .tok-punct { color: #57606A; }
    .nd-root[data-theme="light"] .tok-arrow { color: #8250DF; }

    /* DialKit-styled Thick-Pin Alpha Slider inside Color Picker */
    .nd-cp-alpha-row {
      display: block;
    }

    .nd-cp-alpha-wrap {
      position: relative;
      width: 100%;
      height: 28px;
      border-radius: 8px;
      overflow: hidden;
      cursor: ew-resize;
      border: 1px solid var(--nd-sb-divider);
      user-select: none;
    }

    .nd-cp-alpha-canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    .nd-cp-alpha-pin {
      position: absolute;
      top: 3px;
      bottom: 3px;
      width: 4px;
      margin-left: -2px;
      border-radius: 2px;
      background: #FFFFFF;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45), 0 1px 3px rgba(0, 0, 0, 0.35);
      pointer-events: none;
    }

    .nd-cp-alpha-label {
      position: absolute;
      left: 8px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 11px;
      font-weight: 600;
      color: #FFFFFF;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
      pointer-events: none;
    }

    .nd-cp-alpha-val {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      width: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 650;
      color: #FFFFFF;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
      font-variant-numeric: tabular-nums;
      pointer-events: none;
    }

    /* Figma-style Live Font Preview Dropdown */
    .nd-font-picker {
      position: relative;
      width: 178px;
    }

    .nd-font-trigger {
      width: 100%;
      height: 30px;
      padding: 0 8px 0 10px;
      border-radius: 8px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-size: 12.5px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      cursor: pointer;
      transition: background 120ms ease, border-color 120ms ease;
    }

    .nd-font-trigger:hover { background: var(--nd-sb-field-hover); }

    .nd-font-trigger-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .nd-font-menu {
      position: fixed;
      width: 214px;
      max-height: 260px;
      overflow-y: auto;
      padding: 4px;
      border-radius: 10px;
      background: var(--nd-sb-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 95;
      display: flex;
      flex-direction: column;
      gap: 1px;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-font-menu.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 180ms var(--nd-bezier-spring), transform 200ms var(--nd-bezier-spring), filter 180ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-font-opt {
      width: 100%;
      padding: 7px 10px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-sb-text);
      font-size: 13.5px;
      text-align: left;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: pointer;
    }

    .nd-font-opt:hover,
    .nd-font-opt.is-highlighted { background: var(--nd-sb-field-hover); }
    .nd-font-opt.active { background: var(--nd-sb-field); font-weight: 600; }
    .nd-font-opt.active.is-highlighted { background: var(--nd-sb-field-hover); }

    /* Per-Property Modified Dot + 1-Click Reset */
    .dk-prop-label-wrap {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
    }

    .nd-mod-dot {
      width: 6px;
      height: 6px;
      padding: 0;
      border: none;
      border-radius: 9999px;
      background: #2563EB;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 120ms ease, background 120ms ease;
    }

    .nd-mod-dot:hover {
      transform: scale(1.45);
      background: #EF4444;
    }

    /* Clickable Unit Switcher inside Steppers */
    .dk-step-unit.clickable {
      cursor: pointer;
      padding: 1px 4px;
      border-radius: 4px;
      transition: background 120ms ease, color 120ms ease;
    }

    .dk-step-unit.clickable:hover {
      background: var(--nd-sb-field-hover);
      color: var(--nd-sb-text);
    }

    /* Compact Elevation (Shadow) Segmented Chips */
    .nd-elev-seg {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2px;
      padding: 2px;
      border-radius: 8px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      width: 178px;
    }

    .nd-elev-btn {
      height: 24px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--nd-sb-muted);
      font-family: inherit;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease;
    }

    .nd-elev-btn:hover { color: var(--nd-sb-text); }
    .nd-elev-btn.active {
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
    }

    /* Hold-to-Compare Button Active State */
    .nd-btn.comparing {
      background: #2563EB !important;
      color: #FFFFFF !important;
      border-color: #2563EB !important;
    }

    /* Figma Alt-Hover Spacing Distance Guides */
    .nd-guides-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 60;
    }

    .nd-guide-line {
      position: fixed;
      background: #F43F5E;
      pointer-events: none;
    }

    .nd-guide-badge {
      position: fixed;
      padding: 1px 5px;
      border-radius: 4px;
      background: #F43F5E;
      color: #FFFFFF;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      font-weight: 700;
      line-height: 1.4;
      font-variant-numeric: tabular-nums;
      transform: translate(-50%, -50%);
      pointer-events: none;
      white-space: nowrap;
    }

    /* ---------------- v9.1: Scrollable Autocomplete Font Menu, Text Presets, Icon Copy, Welcome Guide ---------------- */
    .nd-font-menu {
      overscroll-behavior: contain;
      max-height: 292px;
      padding: 0;
      overflow: hidden;
    }

    .nd-font-search-wrap {
      padding: 6px 6px 5px;
      border-bottom: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-bg);
      flex-shrink: 0;
    }

    .nd-font-search {
      width: 100%;
      height: 28px;
      padding: 0 8px;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: inherit;
      font-size: 12px;
      outline: none;
    }

    .nd-font-search:focus {
      border-color: var(--nd-accent);
    }

    .nd-font-list {
      flex: 1;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .nd-font-empty {
      padding: 12px 8px;
      text-align: center;
      font-size: 11.5px;
      color: var(--nd-sb-muted);
    }

    .nd-ctx-presets {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4px;
      margin-bottom: 6px;
    }

    .nd-ctx-preset-btn {
      height: 26px;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: inherit;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: background 120ms ease, border-color 120ms ease;
    }

    .nd-ctx-preset-btn:hover {
      background: var(--nd-sb-field-hover);
      border-color: var(--nd-border-strong);
    }

    .nd-vscode-copy-icon {
      width: 26px;
      height: 26px;
      padding: 0;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .dk-prop-icon {
      display: inline-flex;
      align-items: center;
      color: var(--nd-sb-muted);
      flex-shrink: 0;
    }

    /* Non-Blocking First-Launch Hint Pill (#nd-first-hint) */
    .nd-first-hint {
      position: fixed;
      bottom: 78px;
      top: auto;
      left: 50%;
      transform: translateX(-50%) translateY(5px) scale(0.96);
      transform-origin: bottom center;
      z-index: 120;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 10px 7px 14px;
      border-radius: 999px;
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text);
      border: 1px solid var(--nd-border-strong);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22), 0 2px 6px rgba(0, 0, 0, 0.10);
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.3;
      white-space: nowrap;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 160ms var(--nd-ease-out), transform 160ms var(--nd-ease-out), visibility 0ms linear 160ms;
    }

    .nd-first-hint.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0) scale(1);
      transition: opacity 180ms var(--nd-ease-out), transform 180ms var(--nd-ease-out), visibility 0ms linear 0ms;
    }

    .nd-first-hint-text {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    .nd-first-hint-close {
      width: 20px;
      height: 20px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: var(--nd-sb-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      transition: background 120ms ease, color 120ms ease;
    }

    .nd-first-hint-close:hover {
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
    }

    .nd-first-hint-close svg {
      width: 12px;
      height: 12px;
    }


    /* ---------------- v10.0: Tactile Beveled Buttons (Pure Multi-Layer Box-Shadow, Zero Gradients) ---------------- */
    .nd-btn:not(.nd-btn-primary):not(.nd-btn-ghost):not(.nd-btn-danger) {
      background: #FAFAFB;
      border: 1px solid rgba(0, 0, 0, 0.10);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.95),
        inset 0 -1.5px 0 rgba(0, 0, 0, 0.06),
        0 1px 2px rgba(0, 0, 0, 0.06);
    }
    .nd-btn:not(.nd-btn-primary):not(.nd-btn-ghost):not(.nd-btn-danger):hover:not(:disabled) {
      background: #FFFFFF;
      border-color: rgba(0, 0, 0, 0.14);
    }
    .nd-btn:not(.nd-btn-primary):not(.nd-btn-ghost):not(.nd-btn-danger):active:not(:disabled) {
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08);
    }
    .nd-root[data-theme="dark"] .nd-btn:not(.nd-btn-primary):not(.nd-btn-ghost):not(.nd-btn-danger) {
      background: #27272A;
      border: 1px solid rgba(255, 255, 255, 0.10);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.12),
        inset 0 -1.5px 0 rgba(0, 0, 0, 0.45),
        0 1px 2px rgba(0, 0, 0, 0.35);
    }
    .nd-root[data-theme="dark"] .nd-btn:not(.nd-btn-primary):not(.nd-btn-ghost):not(.nd-btn-danger):hover:not(:disabled) {
      background: #303036;
      border-color: rgba(255, 255, 255, 0.16);
    }
    .nd-btn-primary,
    .nd-copy-btn {
      background: #2563EB;
      color: #FFFFFF;
      border: 1px solid #1D4ED8;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.34),
        inset 0 -2px 0 rgba(15, 43, 130, 0.38),
        0 2px 6px rgba(37, 99, 235, 0.28),
        0 1px 2px rgba(0, 0, 0, 0.12);
    }
    .nd-btn-primary:hover:not(:disabled),
    .nd-copy-btn:hover:not(:disabled) {
      background: #3B82F6;
      border-color: #1D4ED8;
      color: #FFFFFF;
    }
    .nd-btn-primary:active:not(:disabled),
    .nd-copy-btn:active:not(:disabled) {
      background: #1D4ED8;
      box-shadow:
        inset 0 1px 2px rgba(15, 43, 130, 0.42),
        0 0 0 1px #1D4ED8;
    }

    /* ---------------- v10.0: Site Tokens, Framer Sidebar Polish, Layout Badges & On-Canvas Drag ---------------- */
    .nd-cp-tokens-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 2px 0 4px;
      border-bottom: 1px solid var(--nd-sb-divider);
      margin-bottom: 4px;
    }
    .nd-cp-tokens-label {
      font-size: 10px;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--nd-sb-muted);
    }
    .nd-cp-tokens {
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      gap: 4px;
    }
    .nd-token-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 2px;
      padding-left: 2px;
    }
    .nd-token-chip {
      height: 20px;
      padding: 0 6px;
      border-radius: 5px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-surface);
      color: var(--nd-sb-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      cursor: pointer;
      max-width: 112px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .nd-token-chip:hover {
      border-color: #2563EB;
      color: var(--nd-sb-text);
    }

    .nd-layout-info-chip {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 7px 9px;
      border-radius: 8px;
      background: var(--nd-sb-surface);
      border: 1px solid var(--nd-sb-divider);
      font-size: 11.5px;
      color: var(--nd-sb-muted);
    }
    .nd-layout-badge {
      display: inline-flex;
      align-items: center;
      margin-left: 5px;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(37, 99, 235, 0.14);
      color: #2563EB;
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .nd-layout-warn {
      display: inline-flex;
      align-items: center;
      margin-left: 5px;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(239, 68, 68, 0.14);
      color: #EF4444;
      font-size: 9.5px;
      font-weight: 650;
    }
    .nd-pin.is-layout {
      background: #1D4ED8;
    }

    .nd-perside-grid,
    .nd-per-side-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      margin-top: 4px;
    }
    .nd-perside-cell,
    .nd-side-cell {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 30px;
      padding: 0 8px;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      box-sizing: border-box;
      transition: border-color 120ms ease, background 120ms ease;
    }
    .nd-perside-cell:focus-within,
    .nd-side-cell:focus-within {
      border-color: var(--nd-cobalt);
      background: var(--nd-sb-surface);
    }
    .nd-perside-ic {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      color: var(--nd-sb-muted);
      cursor: ew-resize;
      user-select: none;
    }
    .nd-perside-ic:hover {
      color: var(--nd-sb-text);
    }
    .nd-perside-ic svg {
      width: 16px;
      height: 16px;
      display: block;
    }
    .nd-side-in {
      width: 100%;
      min-width: 0;
      flex: 1;
      box-sizing: border-box;
      height: 100%;
      padding: 0;
      border: none;
      background: transparent;
      color: var(--nd-sb-text);
      font-size: 11.5px;
      font-weight: 500;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-variant-numeric: tabular-nums;
      text-align: left;
      outline: none;
    }

    .nd-border-summary {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 26px;
      padding: 0 8px;
      border-radius: 6px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-surface);
      color: var(--nd-sb-text);
      font-size: 11.5px;
      cursor: pointer;
      width: 178px;
      justify-content: flex-start;
    }
    .nd-border-summary:hover {
      border-color: #2563EB;
    }
    .nd-border-expanded {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 6px 8px;
      border-radius: 7px;
      background: var(--nd-sb-surface);
      border: 1px solid var(--nd-sb-divider);
      margin-top: 2px;
    }

    .nd-flex-children-list {
      display: flex;
      flex-direction: column;
      gap: 2px;
      position: relative;
      margin-top: 2px;
    }
    .nd-flex-child-row {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 26px;
      padding: 0 6px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: var(--nd-sb-surface);
      color: var(--nd-sb-text);
      font-size: 11px;
      cursor: pointer;
      user-select: none;
    }
    .nd-flex-child-row:hover {
      border-color: var(--nd-sb-divider);
    }
    .nd-flex-child-row.is-dragging {
      opacity: 0.45;
    }
    .nd-flex-child-grip {
      display: inline-flex;
      align-items: center;
      color: var(--nd-sb-muted);
      cursor: grab;
      padding: 2px;
    }
    .nd-flex-child-grip:active { cursor: grabbing; }
    .nd-flex-child-name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
    }
    .nd-flex-child-ord {
      font-size: 10px;
      color: var(--nd-sb-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .nd-flex-insert-bar {
      position: absolute;
      left: 2px;
      right: 2px;
      height: 2px;
      background: #2563EB;
      border-radius: 2px;
      pointer-events: none;
      display: none;
      z-index: 5;
    }

    /* On-Canvas Drag Grip & Overlays */
    .nd-canvas-grip {
      position: absolute;
      top: -11px;
      left: -11px;
      width: 22px;
      height: 22px;
      border-radius: 6px;
      border: 1px solid #1D4ED8;
      background: #2563EB;
      color: #FFFFFF;
      display: none;
      align-items: center;
      justify-content: center;
      pointer-events: auto;
      cursor: grab;
      padding: 0;
      box-shadow: 0 2px 6px rgba(37, 99, 235, 0.35);
      z-index: 10;
    }
    .nd-canvas-grip.visible {
      display: inline-flex;
    }
    .nd-canvas-grip:active {
      cursor: grabbing;
    }
    .nd-drag-ghost {
      position: fixed;
      pointer-events: none;
      border: 2px dashed #2563EB;
      background: rgba(37, 99, 235, 0.14);
      border-radius: 6px;
      display: none;
      z-index: 2147483645;
    }
    .nd-drag-dim {
      position: fixed;
      pointer-events: none;
      background: rgba(15, 23, 42, 0.18);
      border: 1px dashed rgba(37, 99, 235, 0.5);
      border-radius: 6px;
      display: none;
      z-index: 2147483644;
    }
    .nd-drag-line {
      position: fixed;
      pointer-events: none;
      background: #2563EB;
      border-radius: 2px;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.85);
      display: none;
      z-index: 2147483646;
    }
    .nd-inline-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    /* Accessibility: clear keyboard :focus-visible ring */
    .nd-root button:focus-visible,
    .nd-root input:focus-visible,
    .nd-root textarea:focus-visible,
    .nd-root select:focus-visible {
      outline: 2px solid #2563EB;
      outline-offset: 1px;
    }

    /* ---------------- Nudge v10.1: Framer Color Picker, Settings Popover & Spacious Dev Panel ---------------- */
    .nd-tool-btn:active,
    .nd-mode-btn:active,
    .nd-btn:active,
    .nd-dev-btn:active,
    .nd-set-seg-btn:active,
    .nd-set-action-btn:active,
    .nd-cp-mode-btn:active,
    .nd-cp-tok-item:active {
      transform: scale(0.97);
    }

    .nd-dev-dock-btn {
      position: relative;
    }

    .nd-dev-badge {
      position: absolute;
      top: 2px;
      right: 2px;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      border-radius: 9999px;
      background: #DC2626;
      color: #FFFFFF;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      display: none;
      align-items: center;
      justify-content: center;
      line-height: 1;
      pointer-events: none;
      box-shadow: 0 0 0 2px var(--nd-bg);
    }

    .nd-dev-badge.visible {
      display: inline-flex;
    }

    /* Framer-Style Color Picker v10.2 */
    .nd-cp-pop {
      width: 278px;
      padding: 0 12px 12px;
      border-radius: 16px;
      gap: 10px;
      max-height: 80vh;
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    .nd-cp-pop > * {
      flex-shrink: 0;
    }

    .nd-cp-sv-wrap {
      height: 152px;
      min-height: 152px;
      flex-shrink: 0;
    }

    .nd-cp-header {
      margin: 0 -12px;
      padding: 10px 10px 9px 12px;
    }

    .nd-cp-modes {
      grid-template-columns: repeat(3, 1fr);
      border-radius: 10px;
      padding: 3px;
      gap: 3px;
    }

    .nd-cp-mode-btn {
      border-radius: 7px;
      padding: 5px 6px;
      font-size: 11.5px;
      transition: background 140ms ease, color 140ms ease, transform 120ms var(--nd-spring);
    }

    .nd-cp-inputs-row {
      display: grid;
      grid-template-columns: 1fr;
      gap: 6px;
      align-items: center;
    }

    .nd-cp-meta-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .nd-cp-fmt-select {
      height: 30px;
      padding: 0 8px;
      border-radius: 8px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      outline: none;
      flex: 1;
    }

    .nd-cp-eye-btn {
      width: 30px;
      height: 30px;
      padding: 0;
      border-radius: 8px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 140ms ease, border-color 140ms ease, transform 120ms var(--nd-spring);
    }

    .nd-cp-eye-btn:hover {
      border-color: var(--nd-cobalt-border);
      color: var(--nd-cobalt);
    }

    .nd-cp-eye-btn svg {
      width: 18px;
      height: 18px;
    }

    .nd-cp-search-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }

    .nd-cp-search-icon {
      position: absolute;
      left: 9px;
      color: var(--nd-sb-muted);
      display: inline-flex;
      pointer-events: none;
    }

    .nd-cp-search-icon svg {
      width: 18px;
      height: 18px;
    }

    .nd-cp-search-input {
      width: 100%;
      height: 32px;
      padding: 0 10px 0 32px;
      border-radius: 8px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: inherit;
      font-size: 12px;
      outline: none;
    }

    .nd-cp-search-input:focus {
      border-color: var(--nd-cobalt);
    }

    .nd-cp-tokens-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-top: 1px solid var(--nd-sb-divider);
      padding-top: 8px;
    }

    .nd-cp-tree-root {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--nd-sb-muted);
      padding: 0 2px;
    }

    .nd-cp-tree {
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 184px;
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    .nd-cp-folder {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .nd-cp-folder-btn {
      width: 100%;
      height: 28px;
      padding: 0 6px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-sb-text);
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      text-align: left;
    }

    .nd-cp-folder-btn:hover {
      background: var(--nd-sb-field);
    }

    .nd-cp-folder-btn svg {
      width: 18px;
      height: 18px;
      color: var(--nd-sb-muted);
      flex-shrink: 0;
    }

    .nd-cp-folder-cnt {
      margin-left: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      color: var(--nd-sb-muted);
      font-variant-numeric: tabular-nums;
    }

    .nd-cp-folder-list {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding-left: 14px;
    }

    .nd-cp-tok-item {
      width: 100%;
      height: 28px;
      padding: 0 8px;
      border: 1px solid transparent;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-sb-text);
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-family: inherit;
      font-size: 11.5px;
      text-align: left;
      transition: background 120ms ease, border-color 120ms ease, transform 120ms var(--nd-spring);
    }

    .nd-cp-tok-item:hover {
      background: var(--nd-sb-field);
      border-color: var(--nd-sb-divider);
    }

    .nd-cp-tok-dot {
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      border: 1px solid rgba(128, 128, 128, 0.35);
      flex-shrink: 0;
    }

    .nd-cp-tok-name {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      color: var(--nd-sb-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
    }

    .nd-cp-tok-empty {
      font-size: 11.5px;
      color: var(--nd-sb-muted);
      padding: 6px 4px;
      text-align: center;
    }

    /* Floating Settings Popover (#nd-settings-pop) */
    .nd-settings-pop {
      position: fixed;
      width: 276px;
      padding: 12px;
      border-radius: 16px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 95;
      display: flex;
      flex-direction: column;
      gap: 8px;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-settings-pop.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 190ms var(--nd-bezier-spring), transform 210ms var(--nd-bezier-spring), filter 190ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-set-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2px 6px;
      border-bottom: 1px solid var(--nd-border);
    }

    .nd-set-title {
      font-size: 12.5px;
      font-weight: 650;
      color: var(--nd-text);
      letter-spacing: -0.01em;
    }

    .nd-set-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 4px 2px;
    }

    .nd-set-label {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .nd-set-name {
      font-size: 12.5px;
      font-weight: 550;
      color: var(--nd-text);
    }

    .nd-set-sub {
      font-size: 11px;
      color: var(--nd-text-muted);
    }

    .nd-set-seg {
      display: inline-grid;
      grid-template-columns: 1fr 1fr;
      padding: 2px;
      gap: 2px;
      border-radius: 9px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
    }

    .nd-set-seg-btn {
      min-width: 50px;
      height: 26px;
      padding: 0 9px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease, transform 120ms var(--nd-spring);
    }

    .nd-set-seg-btn.active {
      background: var(--nd-bg);
      color: var(--nd-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
    }

    .nd-set-vol-row {
      overflow: hidden;
      max-height: 36px;
      opacity: 1;
      padding: 0 2px 2px;
      margin-top: -2px;
      transition: max-height 180ms var(--nd-bezier-spring), opacity 140ms ease, margin-top 180ms var(--nd-bezier-spring), padding-bottom 180ms var(--nd-bezier-spring);
    }

    .nd-set-vol-row.is-hidden {
      max-height: 0;
      opacity: 0;
      padding-bottom: 0;
      margin-top: -8px;
      pointer-events: none;
    }

    .nd-set-vol-track {
      position: relative;
      width: 100%;
      height: 28px;
      border-radius: 7px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 9px;
      overflow: hidden;
      cursor: ew-resize;
      user-select: none;
      touch-action: none;
      outline: none;
      transition: border-color 140ms ease, background 140ms ease;
    }

    .nd-set-vol-track:hover,
    .nd-set-vol-track.dragging {
      border-color: var(--nd-border-strong);
    }

    .nd-set-vol-track:focus-visible {
      border-color: var(--nd-sb-focus);
      box-shadow: 0 0 0 2px var(--nd-sb-divider);
    }

    .nd-set-vol-fill {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 70%;
      background: var(--nd-sb-active);
      border-radius: 6px 0 0 6px;
      pointer-events: none;
      transition: width 60ms ease;
    }

    .nd-set-vol-track.dragging .nd-set-vol-fill {
      transition: none;
    }

    .nd-set-vol-label {
      position: relative;
      z-index: 1;
      font-size: 11.5px;
      font-weight: 500;
      color: var(--nd-text-muted);
      pointer-events: none;
    }

    .nd-set-vol-val {
      position: relative;
      z-index: 1;
      font-size: 11.5px;
      font-weight: 600;
      color: var(--nd-text);
      font-variant-numeric: tabular-nums;
      pointer-events: none;
    }

    .nd-set-switch {
      position: relative;
      width: 40px;
      height: 22px;
      border-radius: 9999px;
      border: 1px solid var(--nd-border-strong);
      background: var(--nd-surface);
      cursor: pointer;
      padding: 0;
      flex-shrink: 0;
      transition: background 160ms ease, border-color 160ms ease;
    }

    .nd-set-switch::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 16px;
      height: 16px;
      border-radius: 9999px;
      background: var(--nd-text-muted);
      transition: transform 180ms var(--nd-spring), background 160ms ease;
    }

    .nd-set-switch[aria-checked="true"] {
      background: var(--nd-cobalt);
      border-color: var(--nd-cobalt);
    }

    .nd-set-switch[aria-checked="true"]::after {
      transform: translateX(18px);
      background: #FFFFFF;
    }

    .nd-set-actions {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 6px;
      padding-top: 8px;
      border-top: 1px solid var(--nd-border);
    }

    .nd-set-action-btn {
      height: 32px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease, transform 120ms var(--nd-spring);
    }

    .nd-set-action-btn:hover {
      border-color: var(--nd-border-strong);
      background: var(--nd-bg);
    }

    /* Dedicated Spacious Floating Dev Panel (#nd-dev-panel) */
    .nd-dev-panel {
      position: fixed;
      width: 520px;
      max-width: calc(100vw - 24px);
      max-height: 72vh;
      border-radius: 16px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 92;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      opacity: 0;
      transform: translateY(8px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-dev-panel.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 200ms var(--nd-bezier-spring), transform 220ms var(--nd-bezier-spring), filter 200ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-dev-panel.is-dragging {
      transition: none !important;
      user-select: none;
    }

    .nd-dev-panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--nd-border);
      cursor: grab;
      user-select: none;
    }

    .nd-dev-panel-head:active {
      cursor: grabbing;
    }

    .nd-dev-head-left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .nd-dev-grip {
      color: var(--nd-text-muted);
      display: inline-flex;
      align-items: center;
    }

    .nd-dev-grip svg {
      width: 18px;
      height: 18px;
    }

    .nd-dev-seg-tabs {
      display: inline-flex;
      padding: 3px;
      gap: 3px;
      border-radius: 10px;
      background: var(--nd-surface);
      border: 1px solid var(--nd-border);
    }

    .nd-dev-seg-tab {
      height: 28px;
      padding: 0 11px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-text-muted);
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      transition: background 140ms ease, color 140ms ease;
    }

    .nd-dev-seg-tab.active {
      background: var(--nd-bg);
      color: var(--nd-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
    }

    .nd-dev-head-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .nd-dev-btn {
      height: 30px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease, transform 120ms var(--nd-spring);
    }

    .nd-dev-btn:hover {
      border-color: var(--nd-border-strong);
      background: var(--nd-bg);
    }

    .nd-dev-btn.primary {
      background: var(--nd-cobalt);
      border-color: var(--nd-cobalt);
      color: #FFFFFF;
    }

    .nd-dev-btn.primary:hover {
      opacity: 0.92;
    }

    .nd-dev-btn svg {
      width: 18px;
      height: 18px;
    }

    .nd-dev-search-bar {
      padding: 10px 14px;
      border-bottom: 1px solid var(--nd-border);
      background: var(--nd-bg);
    }

    .nd-dev-search-box {
      position: relative;
      display: flex;
      align-items: center;
    }

    .nd-dev-search-icon {
      position: absolute;
      left: 10px;
      color: var(--nd-text-muted);
      display: inline-flex;
      pointer-events: none;
    }

    .nd-dev-search-icon svg {
      width: 18px;
      height: 18px;
    }

    .nd-dev-search-input {
      width: 100%;
      height: 34px;
      padding: 0 12px 0 34px;
      border-radius: 9px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: inherit;
      font-size: 12.5px;
      outline: none;
    }

    .nd-dev-search-input:focus {
      border-color: var(--nd-cobalt);
    }

    .nd-dev-body,
    .nd-dev-panel-body {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 12px 14px 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .nd-dev-empty-state {
      padding: 36px 16px;
      text-align: center;
      font-size: 12.5px;
      color: var(--nd-text-muted);
    }

    .nd-dev-item,
    .nd-dev-item-card,
    .nd-dev-net-item,
    .nd-dev-detail,
    .nd-dev-detail-box,
    .nd-dev-net-detail {
      flex-shrink: 0;
    }

    .nd-dev-item-card {
      border-radius: 11px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      overflow: hidden;
      flex-shrink: 0;
    }

    .nd-dev-row,
    .nd-dev-err-row,
    .nd-dev-net-row {
      flex-shrink: 0;
      min-height: 38px;
      box-sizing: border-box;
    }

    .nd-dev-item-row {
      width: 100%;
      min-height: 38px;
      box-sizing: border-box;
      flex-shrink: 0;
      padding: 10px 12px;
      border: none;
      background: transparent;
      color: var(--nd-text);
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      text-align: left;
      font-family: inherit;
    }

    .nd-dev-item-row:hover {
      background: var(--nd-bg);
    }

    .nd-dev-pill-st {
      min-width: 40px;
      height: 22px;
      padding: 0 7px;
      border-radius: 6px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: rgba(220, 38, 38, 0.14);
      color: #DC2626;
    }

    .nd-dev-pill-st.is-ok {
      background: rgba(22, 163, 74, 0.14);
      color: #16A34A;
    }

    .nd-dev-pill-st.is-warn {
      background: rgba(217, 119, 6, 0.15);
      color: #D97706;
    }

    .nd-dev-item-main {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .nd-dev-item-line {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }

    .nd-dev-item-msg {
      font-size: 12.5px;
      font-weight: 550;
      color: var(--nd-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .nd-dev-item-sub {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      color: var(--nd-text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .nd-dev-item-time {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      color: var(--nd-text-muted);
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }

    .nd-dev-copy-icon {
      width: 30px;
      height: 30px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 120ms ease, color 120ms ease, transform 120ms var(--nd-spring);
    }

    .nd-dev-copy-icon:hover {
      background: var(--nd-surface);
      border-color: var(--nd-border);
      color: var(--nd-text);
    }

    .nd-dev-copy-icon svg {
      width: 18px;
      height: 18px;
    }

    .nd-dev-detail-box {
      padding: 12px;
      border-top: 1px solid var(--nd-border);
      background: var(--nd-bg);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .nd-dev-detail-sec {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .nd-dev-detail-lbl {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--nd-text-muted);
    }

    .nd-dev-pre {
      margin: 0;
      padding: 10px 11px;
      border-radius: 8px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      line-height: 1.5;
      white-space: pre-wrap;
      word-break: break-word;
      max-height: 190px;
      overflow-y: auto;
      user-select: text;
    }

    .nd-dev-textarea {
      width: 100%;
      min-height: 84px;
      max-height: 180px;
      padding: 10px 11px;
      border-radius: 8px;
      border: 1px solid var(--nd-border);
      background: var(--nd-surface);
      color: var(--nd-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      line-height: 1.5;
      resize: vertical;
      outline: none;
      box-sizing: border-box;
    }

    .nd-dev-textarea:focus {
      border-color: var(--nd-cobalt);
    }

    .nd-dev-detail-actions {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }


    /* ---------------- v10.2: Per-Side Toggle, Paper Font Tabs, Token Autofill & Tactile Bevels ---------------- */
    .nd-perside-toggle {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 9px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      flex: none;
      overflow: visible;
    }

    .nd-perside-btn {
      width: 28px;
      height: 28px;
      min-width: 28px;
      min-height: 28px;
      padding: 0;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-sb-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease, transform 110ms var(--nd-spring);
    }

    .nd-perside-btn svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }

    .nd-perside-btn:hover {
      color: var(--nd-sb-text);
    }

    .nd-perside-btn.active {
      background: var(--nd-sb-surface);
      color: var(--nd-sb-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
    }

    .nd-font-menu {
      width: 236px;
      max-height: 300px;
      padding: 0;
      overflow: hidden;
      overscroll-behavior: contain;
    }

    .nd-font-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 6px 6px 5px;
      border-bottom: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-bg);
      flex-shrink: 0;
    }

    .nd-font-tabs {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 8px;
      background: var(--nd-sb-field);
    }

    .nd-font-tab {
      height: 24px;
      padding: 0 10px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--nd-sb-muted);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease;
    }

    .nd-font-tab:hover {
      color: var(--nd-sb-text);
    }

    .nd-font-tab.active {
      background: var(--nd-sb-surface);
      color: var(--nd-sb-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
    }

    .nd-font-tok-val {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      color: var(--nd-sb-muted);
      max-width: 84px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .nd-token-menu {
      position: fixed;
      width: 224px;
      max-height: 220px;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 4px;
      border-radius: 10px;
      background: var(--nd-sb-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 96;
      display: flex;
      flex-direction: column;
      gap: 2px;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-token-menu.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 180ms var(--nd-bezier-spring), transform 200ms var(--nd-bezier-spring), filter 180ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-token-opt {
      width: 100%;
      padding: 6px 9px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-sb-text);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: pointer;
      text-align: left;
      transition: background 110ms ease;
    }

    .nd-token-opt:hover,
    .nd-token-opt.is-highlighted {
      background: var(--nd-sb-field-hover);
    }

    /* ---------------- v10.5: Edge/Chrome Polish, Custom Select, Calm Mini Buttons, Capture Menu & Scrollbars ---------------- */
    .nd-row-ctrl-pair {
      display: flex;
      align-items: center;
      gap: 6px;
      width: 178px;
      flex-shrink: 0;
    }

    .nd-row-ctrl-pair > .dk-stepper {
      flex: 1;
      min-width: 0;
      width: auto;
    }

    .nd-row-ctrl-pair .dk-step-btn {
      width: 24px;
    }

    .nd-row-ctrl-pair .dk-step-input {
      min-width: 26px;
    }

    .nd-row-ctrl-pair > .nd-perside-toggle {
      flex-shrink: 0;
    }

    .nd-row-ctrl-pair-hint {
      flex: 1;
      min-width: 0;
      font-size: 11px;
      color: var(--nd-sb-muted);
      text-align: right;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .nd-select-trigger {
      height: 36px;
      width: 178px;
      flex-shrink: 0;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: inherit;
      font-size: 13px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      cursor: pointer;
      outline: none;
      text-align: left;
      transition: background 120ms ease, border-color 120ms ease;
    }

    .nd-select-trigger:hover {
      background: var(--nd-sb-field-hover);
      border-color: var(--nd-border-strong);
    }

    .nd-select-trigger[aria-expanded="true"] {
      border-color: var(--nd-cobalt);
      background: var(--nd-sb-field-hover);
    }

    .nd-select-trigger.compact {
      height: 30px;
      width: auto;
      flex: 1;
      min-width: 0;
      padding: 0 8px;
      font-size: 11.5px;
      font-weight: 600;
    }

    .nd-select-trigger.full {
      width: 100%;
      flex: 1;
      min-width: 0;
    }

    .nd-select-label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
      min-width: 0;
    }

    .nd-select-trigger svg {
      width: 14px;
      height: 14px;
      color: var(--nd-sb-muted);
      flex-shrink: 0;
      transition: transform 160ms var(--nd-bezier-spring);
    }

    .nd-select-trigger[aria-expanded="true"] svg {
      transform: rotate(180deg);
    }

    .nd-select-menu {
      position: fixed;
      min-width: 130px;
      max-height: 240px;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 4px;
      border-radius: 10px;
      background: var(--nd-sb-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 98;
      display: flex;
      flex-direction: column;
      gap: 2px;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-select-menu.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 180ms var(--nd-bezier-spring), transform 200ms var(--nd-bezier-spring), filter 180ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-select-opt {
      width: 100%;
      padding: 6px 9px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-sb-text);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      text-align: left;
      transition: background 110ms ease, color 110ms ease;
    }

    .nd-select-opt:hover,
    .nd-select-opt.is-highlighted {
      background: var(--nd-sb-field-hover);
    }

    .nd-select-opt.is-selected {
      color: var(--nd-cobalt);
      font-weight: 600;
    }

    .nd-select-opt svg {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
      color: var(--nd-cobalt);
    }

    .nd-sb-mini-btn {
      width: 30px;
      height: 30px;
      padding: 0;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-muted);
      box-shadow: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 120ms ease, border-color 120ms ease, color 120ms ease, transform 110ms var(--nd-spring);
    }

    .nd-sb-mini-btn svg {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }

    .nd-sb-mini-btn:hover {
      background: var(--nd-sb-field-hover);
      border-color: var(--nd-border-strong);
      color: var(--nd-sb-text);
    }

    .nd-sb-mini-btn:active {
      transform: scale(0.95);
    }

    .nd-sb-mini-btn.is-active {
      background: rgba(37, 99, 235, 0.16);
      border-color: var(--nd-cobalt);
      color: var(--nd-cobalt);
    }

    .nd-capture-menu {
      position: fixed;
      min-width: 184px;
      padding: 4px;
      border-radius: 11px;
      background: var(--nd-bg);
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
      z-index: 95;
      display: flex;
      flex-direction: column;
      gap: 2px;
      opacity: 0;
      transform: translateY(6px) scale(0.96);
      filter: blur(3px);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms var(--nd-bezier-exit), transform 120ms var(--nd-bezier-exit), filter 120ms var(--nd-bezier-exit), visibility 0ms linear 120ms;
    }

    .nd-capture-menu.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      visibility: visible;
      pointer-events: auto;
      transition: opacity 180ms var(--nd-bezier-spring), transform 200ms var(--nd-bezier-spring), filter 180ms var(--nd-bezier-spring), visibility 0ms linear 0ms;
    }

    .nd-capture-opt {
      width: 100%;
      padding: 7px 10px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--nd-text);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 550;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      text-align: left;
      transition: background 110ms ease;
    }

    .nd-capture-opt:hover {
      background: var(--nd-surface-hover);
    }

    .nd-capture-opt svg {
      width: 15px;
      height: 15px;
      color: var(--nd-text-muted);
      flex-shrink: 0;
    }

    .nd-capture-opt-label {
      flex: 1;
      white-space: nowrap;
    }

    .nd-crop-overlay {
      position: fixed;
      inset: 0;
      z-index: 120;
      cursor: crosshair;
      background: rgba(10, 10, 13, 0.24);
      display: none;
      pointer-events: auto;
    }

    .nd-crop-overlay.open {
      display: block;
    }

    .nd-crop-rect {
      position: fixed;
      border: 2px solid var(--nd-cobalt);
      background: rgba(37, 99, 235, 0.08);
      box-shadow: 0 0 0 9999px rgba(10, 10, 13, 0.34);
      pointer-events: none;
      display: none;
    }

    .nd-crop-badge {
      position: absolute;
      bottom: -26px;
      right: 0;
      padding: 2px 7px;
      border-radius: 6px;
      background: var(--nd-primary-bg);
      color: var(--nd-primary-fg);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    /* Sleek thin custom scrollbars for Chrome & Edge */
    .nd-root *::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }

    .nd-root *::-webkit-scrollbar-track {
      background: transparent;
    }

    .nd-root *::-webkit-scrollbar-thumb {
      background: rgba(128, 128, 128, 0.28);
      border-radius: 9999px;
    }

    .nd-root *::-webkit-scrollbar-thumb:hover {
      background: rgba(128, 128, 128, 0.48);
    }

    .nd-root * {
      scrollbar-width: thin;
      scrollbar-color: rgba(128, 128, 128, 0.28) transparent;
    }

    .nd-token-opt-name {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      font-weight: 600;
      color: var(--nd-sb-text);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }

    .nd-token-opt-val {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      color: var(--nd-sb-muted);
      flex-shrink: 0;
    }

    /* Consistent Tactile Beveled Buttons (Zero CSS Gradients) */
    .nd-stop-btn,
    .nd-dev-btn:not(.primary),
    .nd-dev-copy-icon {
      background: #FAFAFB;
      border: 1px solid rgba(0, 0, 0, 0.11);
      color: var(--nd-text);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.95),
        inset 0 -1.5px 0 rgba(0, 0, 0, 0.06),
        0 1px 2px rgba(0, 0, 0, 0.06);
    }

    .nd-stop-btn:hover:not(:disabled),
    .nd-dev-btn:not(.primary):hover:not(:disabled),
    .nd-dev-copy-icon:hover:not(:disabled) {
      background: #FFFFFF;
      border-color: rgba(0, 0, 0, 0.16);
      color: var(--nd-text);
    }

    .nd-stop-btn:hover:not(:disabled) {
      border-color: rgba(239, 68, 68, 0.36);
      color: var(--nd-danger);
    }

    .nd-stop-btn:active:not(:disabled),
    .nd-dev-btn:not(.primary):active:not(:disabled),
    .nd-dev-copy-icon:active:not(:disabled) {
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.10);
    }

    .nd-root[data-theme="dark"] .nd-stop-btn,
    .nd-root[data-theme="dark"] .nd-dev-btn:not(.primary),
    .nd-root[data-theme="dark"] .nd-dev-copy-icon {
      background: #27272A;
      border: 1px solid rgba(255, 255, 255, 0.10);
      color: var(--nd-text);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.12),
        inset 0 -1.5px 0 rgba(0, 0, 0, 0.45),
        0 1px 2px rgba(0, 0, 0, 0.35);
    }

    .nd-root[data-theme="dark"] .nd-stop-btn:hover:not(:disabled),
    .nd-root[data-theme="dark"] .nd-dev-btn:not(.primary):hover:not(:disabled),
    .nd-root[data-theme="dark"] .nd-dev-copy-icon:hover:not(:disabled) {
      background: #303036;
      border-color: rgba(255, 255, 255, 0.16);
    }

    .nd-root[data-theme="dark"] .nd-stop-btn:hover:not(:disabled) {
      border-color: rgba(248, 113, 113, 0.42);
      color: var(--nd-danger);
    }

    .nd-cap.nd-copy-btn,
    .nd-dev-btn.primary {
      background: #2563EB;
      color: #FFFFFF;
      border: 1px solid #1D4ED8;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.34),
        inset 0 -2px 0 rgba(15, 43, 130, 0.38),
        0 2px 6px rgba(37, 99, 235, 0.28),
        0 1px 2px rgba(0, 0, 0, 0.12);
    }

    .nd-cap.nd-copy-btn:hover:not(:disabled),
    .nd-dev-btn.primary:hover:not(:disabled) {
      background: #3B82F6;
      border-color: #1D4ED8;
      color: #FFFFFF;
      opacity: 1;
    }

    .nd-cap.nd-copy-btn:active:not(:disabled),
    .nd-dev-btn.primary:active:not(:disabled) {
      background: #1D4ED8;
      box-shadow:
        inset 0 1px 2px rgba(15, 43, 130, 0.42),
        0 0 0 1px #1D4ED8;
    }

    .nd-cap.nd-copy-btn.copied {
      background: var(--nd-success);
      border-color: var(--nd-success);
      color: #FFFFFF;
    }

    /* =========================================================================
       Nudge v11.11.0 — Comments Drawer Redesign, OKLCH Palette & Whole-App Polish
       (Jakub Krehel better-ui/better-layout + Emil Kowalski micro-motion)
       ========================================================================= */

    /* 1. Comments Drawer Redesign (#nd-drawer) — v11.12 expanded 5-comment height */
    .nd-drawer {
      background: var(--nd-sb-bg);
      border-color: var(--nd-sb-divider);
      border-radius: 14px;
      display: flex;
      flex-direction: column;
      transition:
        opacity 180ms var(--nd-ease-drawer),
        transform 200ms var(--nd-ease-drawer),
        max-height 220ms var(--nd-ease-drawer),
        margin-bottom 220ms var(--nd-ease-drawer),
        visibility 0ms linear 200ms;
    }
    .nd-drawer.open,
    .nd-drawer.open.has-dev {
      max-height: min(640px, calc(100vh - 104px));
      transition:
        opacity 180ms var(--nd-ease-drawer),
        transform 200ms var(--nd-ease-drawer),
        max-height 220ms var(--nd-ease-drawer),
        margin-bottom 220ms var(--nd-ease-drawer),
        visibility 0ms linear 0ms;
    }
    .nd-drawer-header {
      padding: 12px 14px 10px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border-bottom: 1px solid var(--nd-sb-divider);
      color: var(--nd-sb-text);
    }
    .nd-drawer-title-wrap {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }
    .nd-drawer-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--nd-sb-text);
      letter-spacing: -0.01em;
    }
    .nd-drawer-count {
      font-size: 11px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--nd-sb-field);
      color: var(--nd-sb-text-muted);
      border: 1px solid var(--nd-sb-divider);
      line-height: 1.4;
    }
    .nd-drawer-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .nd-drawer-verify-btn {
      appearance: none;
      height: 26px;
      min-height: 26px;
      padding: 0 9px;
      border-radius: 7px;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      border: 1px solid var(--nd-sb-divider);
      cursor: pointer;
      transition: background-color 120ms ease-out, border-color 120ms ease-out, color 120ms ease-out, transform 120ms ease-out;
    }
    .nd-drawer-verify-btn svg {
      width: 13px;
      height: 13px;
      flex-shrink: 0;
      color: var(--nd-sb-text-muted);
    }
    .nd-drawer-icon-btn {
      appearance: none;
      width: 26px;
      height: 26px;
      min-width: 26px;
      min-height: 26px;
      padding: 0;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-sb-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out, transform 120ms ease-out;
    }
    .nd-drawer-icon-btn svg {
      width: 14px;
      height: 14px;
    }
    .nd-drawer-detail-row {
      padding: 8px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      border-bottom: 1px solid var(--nd-sb-divider);
      box-sizing: border-box;
    }
    .nd-drawer-detail-lbl {
      font-size: 11.5px;
      font-weight: 500;
      color: var(--nd-sb-text-muted);
      flex-shrink: 0;
    }
    .nd-detail-seg {
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: 9px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      gap: 2px;
    }
    .nd-detail-seg-btn {
      appearance: none;
      height: 24px;
      padding: 0 8px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-sb-text-muted);
      font-family: inherit;
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      line-height: 1;
      transition: background-color 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out, box-shadow 120ms ease-out, transform 120ms ease-out;
    }
    .nd-detail-seg-btn.is-active {
      background: var(--nd-sb-elevated, var(--nd-sb-bg));
      color: var(--nd-sb-text);
      font-weight: 500;
      border: 1px solid var(--nd-sb-divider);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
    }
    .nd-drawer-cmd-wrap {
      padding: 10px 14px 6px;
    }
    .nd-drawer-cmd-input {
      width: 100%;
      height: 32px;
      border-radius: 8px;
      padding: 0 10px;
      font-family: inherit;
      font-size: 12px;
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      border: 1px solid var(--nd-sb-divider);
      outline: none;
      box-sizing: border-box;
      transition: border-color 120ms ease-out, background-color 120ms ease-out;
    }
    .nd-drawer-cmd-input::placeholder {
      color: var(--nd-sb-text-muted);
      opacity: 0.9;
    }
    .nd-drawer-cmd-input:focus {
      border-color: var(--nd-cobalt);
      background: var(--nd-sb-bg);
    }
    .nd-drawer-list {
      max-height: min(440px, calc(100vh - 270px));
      overflow-y: auto;
      padding: 6px 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      overscroll-behavior: contain;
      flex: 1 1 auto;
      min-height: 0;
    }
    .nd-drawer-empty {
      padding: 20px 14px;
      text-align: center;
      color: var(--nd-sb-text-muted);
      font-size: 12.5px;
    }
    .nd-drawer-item {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      padding: 10px 11px;
      border-radius: 9px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      cursor: pointer;
      transition: background-color 120ms ease-out, border-color 120ms ease-out;
    }
    .nd-drawer-item-top {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .nd-drawer-pin-num {
      width: 20px;
      height: 20px;
      border-radius: 999px;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--nd-cobalt);
      color: #FFFFFF;
      font-size: 10.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      line-height: 1;
    }
    .nd-drawer-item-sel {
      flex: 1 1 0;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-family: inherit;
      font-size: 12px;
      font-weight: 500;
      color: var(--nd-sb-text);
    }
    .nd-verify-badge {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 7px;
      border-radius: 999px;
      font-family: var(--nd-sans);
      font-size: 10.5px;
      font-weight: 500;
      line-height: 1.3;
      white-space: nowrap;
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text-muted);
      border: 1px solid var(--nd-sb-divider);
    }
    .nd-verify-dot {
      width: 5.5px;
      height: 5.5px;
      border-radius: 999px;
      flex-shrink: 0;
      background: #94A3B8;
    }
    .nd-verify-badge.is-pass,
    .nd-root[data-theme="dark"] .nd-verify-badge.is-pass {
      background: rgba(34, 197, 94, 0.10);
      color: var(--nd-sb-text-muted);
      border-color: rgba(34, 197, 94, 0.22);
    }
    .nd-verify-badge.is-pass .nd-verify-dot { background: #22C55E; }
    .nd-verify-badge.is-pending,
    .nd-root[data-theme="dark"] .nd-verify-badge.is-pending {
      background: rgba(245, 158, 11, 0.10);
      color: var(--nd-sb-text-muted);
      border-color: rgba(245, 158, 11, 0.22);
    }
    .nd-verify-badge.is-pending .nd-verify-dot { background: #F59E0B; }
    .nd-verify-badge.is-missing,
    .nd-root[data-theme="dark"] .nd-verify-badge.is-missing {
      background: rgba(239, 68, 68, 0.10);
      color: var(--nd-sb-text-muted);
      border-color: rgba(239, 68, 68, 0.22);
    }
    .nd-verify-badge.is-missing .nd-verify-dot { background: #EF4444; }

    .nd-drawer-del-btn {
      appearance: none;
      width: 22px;
      height: 22px;
      border-radius: 6px;
      flex-shrink: 0;
      border: 0;
      background: transparent;
      color: var(--nd-sb-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      transition: background-color 120ms ease-out, color 120ms ease-out, transform 120ms ease-out;
    }
    .nd-drawer-del-btn svg {
      width: 13px;
      height: 13px;
    }
    .nd-drawer-item-body {
      margin-top: 6px;
      padding-left: 28px;
      min-width: 0;
    }
    .nd-drawer-item-note {
      font-size: 12.5px;
      line-height: 1.45;
      color: var(--nd-sb-text);
      margin-top: 0;
      word-break: break-word;
    }
    .nd-drawer-item-meta {
      margin-top: 5px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 10.5px;
      color: var(--nd-sb-text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .nd-drawer-meta-chip {
      display: inline-flex;
      align-items: center;
      padding: 1px 6px;
      border-radius: 5px;
      background: var(--nd-sb-bg);
      border: 1px solid var(--nd-sb-divider);
      color: var(--nd-sb-text-muted);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* 2. OKLCH Perceptual Palette Strip inside Color Picker */
    .nd-cp-oklch-wrap {
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding-top: 6px;
      border-top: 1px solid var(--nd-sb-divider);
    }
    .nd-cp-oklch-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .nd-cp-oklch-title {
      font-size: 10.5px;
      font-weight: 500;
      color: var(--nd-sb-text-muted);
      letter-spacing: 0.01em;
    }
    .nd-cp-oklch-palette {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 4px;
    }
    .nd-cp-oklch-swatch {
      border-radius: 6px;
      min-height: 18px;
    }

    /* 3. Whole-App Concentric Geometry, Scroll Containment & Readability Polish */
    .nd-sb-body,
    .nd-dev-panel-body,
    .nd-font-menu,
    .nd-token-menu,
    .nd-select-menu,
    .nd-cp-tree,
    .nd-capture-menu {
      overscroll-behavior: contain;
    }
    .nd-select-menu,
    .nd-capture-menu,
    .nd-token-menu,
    .nd-font-menu {
      padding: 4px;
      border-radius: 10px;
    }
    .nd-select-opt,
    .nd-capture-item,
    .nd-token-opt,
    .nd-font-opt {
      min-height: 28px;
      border-radius: 6px;
    }
    .nd-popover,
    .nd-settings-pop,
    .nd-shortcuts-card,
    .nd-ctx-pill {
      min-width: 0;
    }
    .nd-popover input::placeholder,
    .nd-popover textarea::placeholder,
    .nd-sidebar input::placeholder,
    .nd-cp-pop input::placeholder,
    .nd-dev-panel input::placeholder {
      color: var(--nd-sb-text-muted);
      opacity: 0.88;
    }

    /* 4. Purposeful GPU-Only Micro-Animations (opacity & transform only, never zero-scale) */
    .nd-popover,
    .nd-settings-pop,
    .nd-cp-pop,
    .nd-ctx-pill,
    .nd-select-menu,
    .nd-token-menu,
    .nd-font-menu,
    .nd-capture-menu {
      transition:
        opacity 180ms var(--nd-ease-out),
        transform 180ms var(--nd-ease-out),
        visibility 0ms linear 180ms;
    }
    .nd-popover.open,
    .nd-settings-pop.open,
    .nd-cp-pop.open,
    .nd-ctx-pill.open,
    .nd-select-menu.open,
    .nd-token-menu.open,
    .nd-font-menu.open,
    .nd-capture-menu.open {
      transition:
        opacity 180ms var(--nd-ease-out),
        transform 180ms var(--nd-ease-out),
        visibility 0ms linear 0ms;
    }
    .nd-toast {
      transform: translateX(-50%) translateY(5px) scale(0.96);
      transition: opacity 160ms var(--nd-ease-out), transform 160ms var(--nd-ease-out);
    }
    .nd-toast.visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0) scale(1);
    }
    .nd-tip {
      transform: translateY(4px) scale(0.96);
      transition: opacity 140ms var(--nd-ease-out), transform 140ms var(--nd-ease-out);
    }
    .nd-tip[data-show="true"] {
      opacity: 1;
      transform: translateY(0) scale(1);
    }


    /* =========================================================================
       Nudge v11.12.0 — One-Time First-Time Startup Guide Modal (#nd-welcome-modal)
       ========================================================================= */
    .nd-welcome-backdrop {
      position: fixed;
      inset: 0;
      z-index: 95;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(10, 10, 13, 0.42);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 180ms var(--nd-ease-out), visibility 0ms linear 180ms;
    }
    .nd-root[data-theme="dark"] .nd-welcome-backdrop {
      background: rgba(0, 0, 0, 0.62);
    }
    .nd-welcome-backdrop.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition: opacity 180ms var(--nd-ease-out), visibility 0ms linear 0ms;
    }
    .nd-welcome-modal {
      width: min(504px, calc(100vw - 32px));
      max-height: calc(100vh - 40px);
      overflow-y: auto;
      overscroll-behavior: contain;
      border-radius: 14px;
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text);
      border: 1px solid var(--nd-sb-divider);
      box-shadow: 0 24px 64px -16px rgba(10, 10, 13, 0.34), 0 4px 16px -4px rgba(10, 10, 13, 0.14);
      display: flex;
      flex-direction: column;
      opacity: 0;
      transform: scale(0.96) translateY(6px);
      transition: opacity 200ms var(--nd-ease-out), transform 200ms var(--nd-ease-out);
      will-change: transform, opacity;
    }
    .nd-welcome-backdrop.open .nd-welcome-modal {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
    .nd-welcome-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding: 18px 18px 14px;
      border-bottom: 1px solid var(--nd-sb-divider);
    }
    .nd-welcome-brand {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      min-width: 0;
    }
    .nd-welcome-logo-wrap {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }
    .nd-welcome-logo {
      width: 22px;
      height: 22px;
      display: block;
      border-radius: 5px;
      object-fit: contain;
    }
    .nd-welcome-head-copy {
      min-width: 0;
    }
    .nd-welcome-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--nd-sb-text);
      letter-spacing: -0.015em;
      line-height: 1.25;
    }
    .nd-welcome-sub {
      font-size: 12.5px;
      color: var(--nd-sb-text-muted);
      line-height: 1.45;
      margin-top: 3px;
    }
    .nd-welcome-close {
      appearance: none;
      width: 28px;
      height: 28px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--nd-sb-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color 120ms ease-out, color 120ms ease-out, transform 120ms ease-out;
    }
    .nd-welcome-close svg {
      width: 14px;
      height: 14px;
    }
    .nd-welcome-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      padding: 14px 18px;
    }
    .nd-welcome-card {
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding: 11px 12px;
      border-radius: 9px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      min-width: 0;
    }
    .nd-welcome-card-top {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }
    .nd-welcome-key {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 22px;
      height: 20px;
      padding: 0 6px;
      border-radius: 5px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 11px;
      font-weight: 600;
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text);
      border: 1px solid var(--nd-sb-divider);
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.08);
      line-height: 1;
      flex-shrink: 0;
    }
    .nd-welcome-card-title {
      font-size: 12.5px;
      font-weight: 600;
      color: var(--nd-sb-text);
      letter-spacing: -0.01em;
      line-height: 1.25;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nd-welcome-card-desc {
      font-size: 11.5px;
      color: var(--nd-sb-text-muted);
      line-height: 1.4;
    }
    .nd-welcome-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 18px 16px;
      border-top: 1px solid var(--nd-sb-divider);
    }
    .nd-welcome-foot-hint {
      font-size: 11.5px;
      color: var(--nd-sb-text-muted);
      line-height: 1.35;
    }
    .nd-welcome-start-btn {
      appearance: none;
      height: 34px;
      padding: 0 16px;
      border-radius: 9px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      cursor: pointer;
      flex-shrink: 0;
      background: #2563EB;
      color: #FFFFFF;
      border: 1px solid #1D4ED8;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.34),
        inset 0 -2px 0 rgba(15, 43, 130, 0.38),
        0 2px 6px rgba(37, 99, 235, 0.28),
        0 1px 2px rgba(0, 0, 0, 0.12);
      transition:
        background-color 120ms ease-out,
        border-color 120ms ease-out,
        box-shadow 120ms ease-out,
        transform 120ms ease-out;
    }

    /* Hover highlights gated for fine pointers */
    @media (hover: hover) and (pointer: fine) {
      .nd-drawer-verify-btn:hover {
        background: var(--nd-sb-field-hover);
        border-color: var(--nd-border-strong);
      }
      .nd-drawer-icon-btn:hover {
        background: var(--nd-sb-field);
        color: var(--nd-sb-text);
      }
      .nd-drawer-icon-btn.is-danger:hover {
        background: var(--nd-danger-soft);
        color: var(--nd-danger);
      }
      .nd-drawer-item:hover {
        background: var(--nd-sb-field-hover);
        border-color: var(--nd-border-strong);
      }
      .nd-drawer-del-btn:hover {
        background: var(--nd-danger-soft);
        color: var(--nd-danger);
      }
      .nd-detail-seg-btn:hover:not(.is-active) {
        color: var(--nd-sb-text);
      }
      .nd-cp-swatch:hover {
        transform: scale(1.12);
      }
      .nd-welcome-close:hover {
        background: var(--nd-sb-field);
        color: var(--nd-sb-text);
      }
      .nd-welcome-start-btn:hover:not(:disabled) {
        background: #3B82F6;
        border-color: #1D4ED8;
        color: #FFFFFF;
      }
    }

    /* Tactile press feedback under reduced-motion no-preference */
    @media (prefers-reduced-motion: no-preference) {
      .nd-btn:not(:disabled):active,
      .nd-drawer-verify-btn:not(:disabled):active,
      .nd-drawer-icon-btn:not(:disabled):active,
      .nd-drawer-del-btn:not(:disabled):active,
      .nd-detail-seg-btn:not(:disabled):active,
      .nd-cp-swatch:not(:disabled):active,
      .nd-tool-btn:not(:disabled):active,
      .nd-mode-btn:not(:disabled):active,
      .nd-set-seg-btn:not(:disabled):active,
      .nd-set-action-btn:not(:disabled):active,
      .nd-welcome-close:not(:disabled):active,
      .nd-welcome-start-btn:not(:disabled):active {
        transform: scale(0.96);
      }
      .nd-welcome-start-btn:not(:disabled):active {
        background: #1D4ED8;
        box-shadow:
          inset 0 1px 2px rgba(15, 43, 130, 0.42),
          0 0 0 1px #1D4ED8;
      }
    }


    /* ---------------- Nudge v11.13.0: Sidebar Color/Fill/Border Polish & Row Rhythm ---------------- */
    .nd-cp-trigger.dk-color-btn:not(.compact) {
      width: 178px;
      max-width: 178px;
      height: 36px;
      padding: 0 7px 0 8px;
      gap: 6px;
      flex-shrink: 0;
    }
    .nd-cp-trigger.dk-color-btn:not(.compact) .nd-cp-dot {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      flex-shrink: 0;
    }
    .nd-cp-trigger.dk-color-btn:not(.compact) .nd-cp-label {
      flex: 1 1 0;
      min-width: 0;
      overflow: hidden;
      white-space: nowrap;
      font-size: 12px;
    }
    .nd-sb-body {
      padding: 12px 16px 16px;
      gap: 12px;
    }
    .nd-sb-body .dk-folder {
      gap: 8px;
      padding-bottom: 12px;
    }
    .nd-sb-body .dk-folder:last-child {
      padding-bottom: 0;
    }
    .nd-sb-body .dk-folder-head {
      font-size: 12.5px;
      font-weight: 650;
      margin-bottom: 1px;
    }
    .nd-sb-body .dk-prop-row {
      min-height: 36px;
      gap: 10px;
    }
    .nd-sb-body .dk-prop-label-wrap {
      flex: 1 1 0;
      min-width: 0;
      overflow: hidden;
    }
    .nd-sb-body .dk-prop-label-wrap .dk-prop-label {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .nd-sb-body .nd-font-trigger {
      width: 178px;
      height: 36px;
      flex-shrink: 0;
      border-color: transparent;
    }
    .nd-sb-body .nd-border-summary {
      width: 178px;
      height: 36px;
      padding: 0 10px 0 8px;
      gap: 7px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: var(--nd-sb-field);
      font-size: 12.5px;
      flex-shrink: 0;
      transition: background 120ms ease, border-color 120ms ease;
    }
    .nd-sb-body .nd-border-summary:hover {
      background: var(--nd-sb-field-hover);
      border-color: transparent;
    }
    .nd-sb-body .nd-border-summary .nd-cp-dot {
      width: 16px;
      height: 16px;
      border-radius: 4px;
    }
    .nd-sb-body .nd-border-expanded {
      gap: 8px;
      padding: 8px 10px;
      border-radius: 9px;
      margin-top: 0;
    }
    .nd-sb-body .nd-border-expanded .dk-prop-label {
      min-width: 52px;
      flex-shrink: 0;
    }
    .nd-sb-body .nd-border-expanded .dk-stepper,
    .nd-sb-body .nd-border-expanded .nd-select-trigger,
    .nd-sb-body .nd-border-expanded .nd-cp-trigger.dk-color-btn:not(.compact) {
      flex: 1 1 0;
      width: auto;
      min-width: 0;
      max-width: none;
    }
    .nd-sb-body .nd-elev-seg {
      width: 178px;
      height: 36px;
      padding: 3px;
      border: 1px solid transparent;
      flex-shrink: 0;
    }
    .nd-sb-body .nd-elev-btn {
      height: 100%;
      font-size: 11.5px;
    }
    .nd-sb-body .nd-inline-actions {
      width: 178px;
      flex-shrink: 0;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4px;
    }
    .nd-sb-body .nd-inline-actions .nd-sb-mini-btn {
      width: 100%;
    }

    /* Gentle opacity-only fallback under prefers-reduced-motion: reduce (no movement) */
    @media (prefers-reduced-motion: reduce) {
      .nd-settings-pop,
      .nd-dev-panel,
      .nd-font-menu,
      .nd-token-menu,
      .nd-select-menu,
      .nd-capture-menu,
      .nd-cp-pop,
      .nd-ctx-sub,
      .nd-ctx-pill,
      .nd-first-hint,
      .nd-toast,
      .nd-tip,
      .nd-popover,
      .nd-lightbox,
      .nd-shortcuts-card,
      .nd-drawer,
      .nd-drawer-item,
      .nd-sidebar,
      .nd-selected-box.nd-landed,
      .nd-set-switch::after,
      .nd-tool-btn,
      .nd-mode-btn,
      .nd-btn,
      .nd-dev-btn,
      .nd-drawer-verify-btn,
      .nd-drawer-icon-btn,
      .nd-drawer-del-btn,
      .nd-detail-seg-btn,
      .nd-cp-swatch,
      .nd-set-seg-btn,
      .nd-set-action-btn,
      .nd-welcome-backdrop,
      .nd-welcome-modal,
      .nd-welcome-close,
      .nd-welcome-start-btn {
        animation: none !important;
        transition: opacity 120ms ease !important;
      }
      .nd-popover:not(.open),
      .nd-settings-pop:not(.open),
      .nd-cp-pop:not(.open),
      .nd-ctx-pill:not(.open),
      .nd-select-menu:not(.open),
      .nd-token-menu:not(.open),
      .nd-font-menu:not(.open),
      .nd-capture-menu:not(.open),
      .nd-tip:not([data-show="true"]),
      .nd-welcome-backdrop:not(.open) .nd-welcome-modal {
        transform: none !important;
      }
      .nd-first-hint:not(.open),
      .nd-toast:not(.visible) {
        transform: translateX(-50%) !important;
      }
    }
  `;

  const styleNode = document.createElement("style");
  styleNode.textContent = STYLES;
  shadow.appendChild(styleNode);

  const shortcutRows = [
    ["Toggle Nudge", ["Alt", "⇧", "A"]],
    ["Point & Comment mode", ["P"]],
    ["Browse Page mode", ["B"]],
    ["Open / Hide Comments", ["N"]],
    ["Snap Annotated Screenshot", ["S"]],
    ["Quick Comment Mode (Figma)", ["C"]],
    ["Copy Full Context", ["Ctrl", "⇧", "X"]],
    ["Reset All Page Tweaks", ["⇧", "R"]],
    ["Hold to Compare Original", ["\\"]],
    ["Spacing Distance Guides", ["Alt", "Hover"]],
    ["Mute / Unmute Sounds", ["M"]],
    ["Switch Light / Dark Theme", ["D"]],
    ["Collapse / Expand Dock", ["H"]],
    ["Interact / Open Menus", ["Alt", "Click"]],
    ["Freeze CSS Animations", ["⇧", "F"]],
    ["Reorder Flex Items", ["Drag"]],
    ["Region Box Select", ["Ctrl", "Drag"]],
    ["Move Flex Item Earlier / Later", ["[", "]"]],
    ["Duplicate Selected Element", ["⇧", "D"]],
    ["Inspect Raw Inner Node", ["⇧", "Click"]],
    ["Multi-Select Elements", ["⌘/Ctrl", "Click"]],
    ["Show This Cheatsheet", ["K"]],
    ["Close Panel / Popover", ["Esc"]],
  ];

  const rootDom = h("div", { class: "nd-root", id: "nd-root", "data-theme": "light" }, [
    h("div", { class: "nd-hover-box", id: "nd-hover-box" }),
    h("div", { class: "nd-selected-box", id: "nd-selected-box" }, [
      h("button", { type: "button", class: "nd-canvas-grip", id: "nd-canvas-grip", "data-tip": "Drag to reorder flex item" }, [iconEl("grip")]),
    ]),
    h("div", { class: "nd-drag-dim", id: "nd-drag-dim" }),
    h("div", { class: "nd-drag-ghost", id: "nd-drag-ghost" }),
    h("div", { class: "nd-drag-line", id: "nd-drag-line" }),
    h("div", { class: "nd-region-box", id: "nd-region-box" }),
    h("div", { class: "nd-hover-label", id: "nd-hover-label" }),
    h("div", { class: "nd-flash-ring", id: "nd-flash-ring" }),
    h("div", { class: "nd-multi-layer", id: "nd-multi-layer" }),
    h("div", { class: "nd-pins-layer", id: "nd-pins-layer" }),

    h("div", { class: "nd-popover", id: "nd-popover", role: "dialog", "aria-label": "Add comment or tweak CSS" }, [
      h("div", { class: "nd-pop-inner" }, [
        h("div", { class: "nd-pop-header" }, [
          h("div", { class: "nd-pop-target" }, [
            h("span", { class: "nd-pop-num", id: "nd-pop-num" }, "1"),
            h("span", { class: "nd-pop-selector", id: "nd-pop-selector" }),
          ]),
          h("span", { class: "nd-pop-dims", id: "nd-pop-dims" }),
        ]),

        /* Pane 1: Comment */
        h("div", { class: "nd-pane active", id: "nd-pane-comment" }, [
          h("div", { class: "nd-pop-comp", id: "nd-pop-comp", style: "display:none" }),
          h("div", { class: "nd-pop-code", id: "nd-pop-code", style: "display:none" }),
          h("div", { class: "nd-pop-quote", id: "nd-pop-quote", style: "display:none" }),
          h("div", { class: "nd-intents", id: "nd-intents" }, [
            h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Fix" }, "Fix"),
            h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Style" }, "Style"),
            h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Copy" }, "Copy"),
            h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Remove" }, "Remove"),
          ]),
          h("textarea", { class: "nd-pop-textarea", id: "nd-pop-textarea", placeholder: "Add a comment for your agent... (Enter to add)" }),
        ]),

        h("div", { class: "nd-pop-footer" }, [
          h("button", { class: "nd-btn nd-btn-danger", id: "nd-pop-delete", style: "display:none", "data-tip": "Delete" }, [
            iconEl("trash"),
            h("span", null, "Delete"),
          ]),
          h("div", { class: "nd-pop-actions" }, [
            h("button", { class: "nd-btn nd-btn-ghost", id: "nd-pop-cancel" }, "Cancel"),
            h("button", { class: "nd-btn nd-btn-primary", id: "nd-pop-save", style: "padding:5px 13px;font-size:12px;" }, "Add"),
          ]),
        ]),
      ]),
    ]),

    h("div", { class: state.collapsed ? "nd-shell is-collapsed" : "nd-shell", id: "nd-shell" }, [
      h("div", { class: "nd-drawer", id: "nd-drawer" }, [
        h("div", { class: "nd-drawer-header" }, [
          h("div", { class: "nd-drawer-title-wrap" }, [
            h("span", { class: "nd-drawer-title", id: "nd-drawer-title" }, "Comments"),
            h("span", { class: "nd-drawer-count", id: "nd-drawer-count" }, "0"),
          ]),
          h("div", { class: "nd-drawer-actions" }, [
            h("button", { type: "button", class: "nd-drawer-verify-btn", id: "nd-verify-btn", style: "display:none;", "data-tip": "Verify tweaks against live DOM" }, [iconEl("checkCircle"), h("span", null, "Verify")]),
            h("button", { type: "button", class: "nd-drawer-icon-btn is-danger", id: "nd-clear-item", style: "display:none;", "aria-label": "Clear all comments", "data-tip": "Clear all comments" }, [iconEl("trash")]),
            h("button", { type: "button", class: "nd-drawer-icon-btn", id: "nd-drawer-close", "aria-label": "Hide comments", "data-tip": "Hide comments (N)" }, [iconEl("x")]),
          ]),
        ]),
        h("div", { class: "nd-drawer-detail-row" }, [
          h("span", { class: "nd-drawer-detail-lbl" }, "Prompt"),
          h("div", { class: "nd-detail-seg", id: "nd-output-detail-seg", role: "group", "aria-label": "Output detail level" }, [
            h("button", { type: "button", class: "nd-detail-seg-btn", "data-detail": "compact", "data-tip": "Compact output (Selector + Comment + CSS diff)" }, "Compact"),
            h("button", { type: "button", class: "nd-detail-seg-btn is-active", "data-detail": "standard", "data-tip": "Standard output (+ Component & Key Attrs)" }, "Standard"),
            h("button", { type: "button", class: "nd-detail-seg-btn", "data-detail": "detailed", "data-tip": "Detailed forensic output (+ Bounds, HTML, Styles)" }, "Detailed"),
          ]),
        ]),
        h("div", { class: "nd-drawer-cmd-wrap" }, [
          h("input", { type: "text", class: "nd-drawer-cmd-input", id: "nd-cmd-input", placeholder: "Overall instruction for your AI agent...", autocomplete: "off" }),
        ]),
        h("div", { class: "nd-drawer-list", id: "nd-drawer-list" }),
      ]),

      h("div", { class: "nd-shot-card", id: "nd-shot-card" }, [
        h("div", { class: "nd-shot-left" }, [
          h("img", { class: "nd-shot-thumb", id: "nd-shot-thumb", alt: "Annotated screenshot", "data-tip": "Inspect PNG" }),
          h("div", { class: "nd-shot-meta" }, [
            h("span", { class: "nd-shot-title" }, "Annotated PNG"),
            h("span", { class: "nd-shot-sub", id: "nd-shot-dims" }, "0×0"),
          ]),
        ]),
        h("div", { class: "nd-shot-actions" }, [
          h("button", { class: "nd-btn", id: "nd-shot-copy-png" }, [iconEl("image"), h("span", null, "Copy PNG")]),
          h("button", { class: "nd-btn nd-icon-btn", id: "nd-shot-download", "data-tip": "Save PNG" }, [iconEl("download")]),
          h("button", { class: "nd-btn nd-btn-ghost nd-icon-btn", id: "nd-shot-remove", "data-tip": "Dismiss" }, [iconEl("x")]),
        ]),
      ]),

      h("div", { class: "nd-stage" }, [
        h("div", { class: "nd-orb-pill", id: "nd-orb-pill", "data-tip": "Expand Dock", "data-kbd": "H" }, [
          h("canvas", { class: "nd-orb-canvas", id: "nd-orb-collapsed", width: "68", height: "68" }),
          h("span", { class: "nd-orb-badge", id: "nd-orb-badge" }, "0"),
        ]),

        h("div", { class: "nd-compact-wrap", id: "nd-compact-wrap" }, [
          h("div", { class: "nd-bar", id: "nd-bar" }, [
            h("div", { class: "nd-drag-handle", id: "nd-drag-handle", "data-tip": "Drag bar" }, [iconEl("grip")]),
            h("div", { class: "nd-orb-slot", "data-tip": "Nudge active" }, [
              h("canvas", { class: "nd-orb-canvas", id: "nd-orb-dock", width: "44", height: "44", style: "width:24px;height:24px;" }),
            ]),
            h("span", { class: "t-tt-group", id: "nd-tt-group" }, [
              h("div", { class: "nd-modes", id: "nd-modes", role: "tablist", "aria-label": "Interaction mode" }, [
                h("span", { class: "t-tabs-pill", id: "nd-tabs-pill", "aria-hidden": "true" }),
                h("button", { class: "nd-mode-btn t-tt-trigger", id: "nd-mode-annotate", role: "tab", "aria-selected": "true", "aria-label": "Point & Comment", "data-tip": "Point & Comment", "data-kbd": "P" }, [iconEl("pointerClick")]),
                h("button", { class: "nd-mode-btn t-tt-trigger", id: "nd-mode-browse", role: "tab", "aria-selected": "false", "aria-label": "Browse Page", "data-tip": "Browse Page", "data-kbd": "B" }, [iconEl("hand")]),
              ]),
              h("span", { class: "nd-sep" }),
              h("button", { class: "nd-tool-btn t-tt-trigger", id: "nd-pins-toggle", type: "button", "aria-label": "Comments", "data-tip": "Comments", "data-kbd": "N" }, [
                iconEl("pin"),
                h("span", { class: "nd-mini-badge", id: "nd-pins-count", style: "display:none" }, "0"),
              ]),
              h("button", { class: "nd-tool-btn t-tt-trigger", id: "nd-shot-btn", type: "button", "aria-label": "Capture Visible Viewport", "data-tip": "Capture Visible Viewport", "data-kbd": "S" }, [iconEl("camera")]),
              h("button", { class: "nd-tool-btn t-tt-trigger", id: "nd-freeze-btn", type: "button", "aria-label": "Freeze Motion", "aria-pressed": "false", "data-tip": "Freeze Motion", "data-kbd": "⇧F" }, [iconEl("pause")]),
              h("button", { class: "nd-tool-btn nd-dev-dock-btn t-tt-trigger", id: "nd-dev-dock-btn", type: "button", style: "display:none", "aria-label": "Dev Panel (Errors & Network)", "data-tip": "Dev Panel" }, [
                iconEl("terminal"),
                h("span", { class: "nd-dev-badge", id: "nd-dev-badge" }, "0"),
              ]),
              h("button", { class: "nd-tool-btn t-tt-trigger", id: "nd-settings-btn", type: "button", "aria-label": "Settings", "data-tip": "Settings" }, [iconEl("slidersHorizontal")]),
            ]),
            h("span", { class: "nd-sep" }),
            h("button", { class: "nd-stop-btn", id: "nd-stop-btn", type: "button", "data-tip": "Stop Nudge", "data-kbd": "Alt⇧A" }, [
              iconEl("power"),
              h("span", null, "Stop"),
            ]),
            h("button", { class: "nd-cap nd-copy-btn", id: "nd-copy-btn", type: "button", disabled: "true", "data-tip": "Copy all tweaks & comments as AI prompt", "data-kbd": "Ctrl⇧X" }, [
              h("span", { class: "t-icon-swap", id: "nd-copy-swap", "data-state": "a", "aria-hidden": "true" }, [
                h("span", { class: "t-icon", "data-icon": "a" }, [iconEl("copy")]),
                h("span", { class: "t-icon", "data-icon": "b" }, [iconEl("check")]),
              ]),
              h("span", { class: "t-morph", id: "nd-copy-label", "aria-live": "polite" }, "Copy for AI"),
            ]),
          ]),
          h("button", { class: "nd-close-orb", id: "nd-collapse-btn", type: "button", "aria-label": "Collapse Dock", "data-tip": "Collapse Dock", "data-kbd": "H" }, [iconEl("x")]),
        ]),
      ]),
    ]),

    h("div", { class: "nd-lightbox", id: "nd-lightbox" }, [
      h("div", { class: "nd-lightbox-card" }, [
        h("div", { class: "nd-lightbox-head" }, [
          h("span", { class: "nd-lightbox-title" }, "Annotated Screenshot"),
          h("div", { style: "display:flex;gap:6px;align-items:center;" }, [
            h("button", { class: "nd-btn", id: "nd-lb-copy-png" }, [iconEl("image"), h("span", null, "Copy PNG")]),
            h("button", { class: "nd-btn", id: "nd-lb-download" }, [iconEl("download"), h("span", null, "Save PNG")]),
            h("button", { class: "nd-btn nd-btn-ghost nd-icon-btn", id: "nd-lb-close" }, [iconEl("x")]),
          ]),
        ]),
        h("div", { class: "nd-lightbox-body" }, [
          h("img", { class: "nd-lightbox-img", id: "nd-lb-img", alt: "Annotated screenshot" }),
        ]),
      ]),
    ]),

    h("div", { class: "nd-lightbox nd-shortcuts-modal", id: "nd-shortcuts-modal" }, [
      h("div", { class: "nd-shortcuts-card" }, [
        h("div", { class: "nd-lightbox-head" }, [
          h("span", { class: "nd-lightbox-title" }, "Keyboard Shortcuts"),
          h("button", { class: "nd-btn nd-btn-ghost nd-icon-btn", id: "nd-sc-close" }, [iconEl("x")]),
        ]),
        h("div", { class: "nd-sc-list" }, shortcutRows.map(([label, keys]) =>
          h("div", { class: "nd-sc-row" }, [
            h("span", null, label),
            h("span", { class: "nd-sc-keys" }, keys.map((k) => h("kbd", { class: "nd-kbd" }, k))),
          ])
        )),
      ]),
    ]),

    /* Tier 1: Contextual Floating Pill & Micro-Popover */
    h("div", { class: "nd-ctx-pill", id: "nd-ctx-pill" }),
    h("div", { class: "nd-ctx-sub", id: "nd-ctx-sub" }),

    /* Tier 2: DialKit Resizable Inspector Sidebar */
    h("aside", { class: state.sidebarSide === "left" ? "nd-sidebar is-left" : "nd-sidebar", id: "nd-sidebar", "aria-label": "Nudge Inspector Sidebar" }, [
      h("div", { class: "nd-sb-resize", id: "nd-sb-resize" }),
      h("div", { class: "nd-sb-header" }, [
        h("div", { class: "nd-sb-tabs" }, [
          h("button", { type: "button", class: "nd-sb-tab active", id: "nd-sb-tab-props" }, "Properties"),
          h("button", { type: "button", class: "nd-sb-tab", id: "nd-sb-tab-code" }, "Code"),
        ]),
        h("div", { style: "display:flex;align-items:center;gap:4px;" }, [
          h("button", { type: "button", class: "nd-btn nd-icon-btn", id: "nd-sb-compare", "data-tip": "Hold to Compare Original (\\)" }, [iconEl("compare")]),
          h("button", {
            type: "button",
            class: "nd-btn nd-btn-ghost nd-icon-btn",
            id: "nd-sb-side-btn",
            "aria-label": state.sidebarSide === "left" ? "Move sidebar to right" : "Move sidebar to left",
            "data-tip": state.sidebarSide === "left" ? "Move sidebar to right" : "Move sidebar to left",
          }, [iconEl(state.sidebarSide === "left" ? "panelRight" : "panelLeft")]),
          h("button", { type: "button", class: "nd-btn nd-btn-ghost nd-icon-btn", id: "nd-sb-close", "data-tip": "Close Sidebar" }, [iconEl("x")]),
        ]),
      ]),
      h("div", { class: "nd-layers-box", id: "nd-layers-box" }),
      h("div", { class: "nd-layers-resizer", id: "nd-layers-resizer", "data-tip": "Resize Layers" }),
      h("div", { class: "nd-sb-body", id: "nd-sb-body-props" }),
      h("div", { class: "nd-sb-body", id: "nd-sb-body-code", style: "display:none" }, [
        h("pre", { class: "nd-sb-code-pre", id: "nd-sb-code-pre" }, "// Select an element to inspect live HTML & CSS diff"),
      ]),
      h("div", { class: "nd-sb-footer" }, [
        h("button", { type: "button", class: "nd-sb-reset-all", id: "nd-sb-reset-all-btn", "data-tip": "Reset all CSS tweaks across entire page (⇧R)" }, [iconEl("reset"), h("span", null, "Reset All")]),
        h("div", { style: "display:flex;gap:6px;" }, [
          h("button", { type: "button", class: "nd-btn", id: "nd-sb-comment-btn" }, [iconEl("messageSquare"), h("span", null, "Comment")]),
          h("button", { type: "button", class: "nd-btn nd-btn-primary", id: "nd-sb-save-btn" }, "Pin Tweaks"),
        ]),
      ]),
    ]),

    /* Framer-Style Color Picker v10.1 (Solid/Linear/Radial, Formats, Eyedropper, Searchable Semantic Token Folders) */
    h("div", { class: "nd-cp-pop", id: "nd-cp-pop" }, [
      h("div", { class: "nd-cp-header", id: "nd-cp-header", "data-tip": "Drag to detach & move" }, [
        h("div", { class: "nd-cp-title-wrap" }, [
          h("span", { class: "nd-cp-grip" }, iconEl("grip")),
          h("span", { id: "nd-cp-title" }, "Fill"),
        ]),
        h("button", { type: "button", class: "nd-cp-close", id: "nd-cp-close", "aria-label": "Close", "data-tip": "Close" }, iconEl("x")),
      ]),
      h("div", { class: "nd-cp-modes", id: "nd-cp-modes" }, [
        h("button", { type: "button", class: "nd-cp-mode-btn active", id: "nd-cp-mode-solid" }, "Solid"),
        h("button", { type: "button", class: "nd-cp-mode-btn", id: "nd-cp-mode-linear" }, "Linear"),
        h("button", { type: "button", class: "nd-cp-mode-btn", id: "nd-cp-mode-radial" }, "Radial"),
      ]),
      h("div", { class: "nd-cp-grad-panel", id: "nd-cp-grad-panel" }, [
        h("div", { class: "nd-cp-grad-toolbar" }, [
          h("input", { type: "text", class: "nd-cp-angle-input", id: "nd-cp-angle-input", value: "135°", "aria-label": "Gradient angle", "data-tip": "Drag or type angle" }),
          h("div", { class: "nd-cp-grad-actions" }, [
            h("button", { type: "button", class: "nd-cp-grad-btn", id: "nd-cp-grad-flip", "aria-label": "Flip gradient", "data-tip": "Flip gradient" }, iconEl("arrowLeftRight")),
            h("button", { type: "button", class: "nd-cp-grad-btn", id: "nd-cp-grad-rot", "aria-label": "Rotate +45°", "data-tip": "Rotate +45°" }, iconEl("reset")),
          ]),
        ]),
        h("div", { class: "nd-cp-grad-bar-wrap", id: "nd-cp-grad-bar-wrap", "data-tip": "Click bar to add stop · Drag stops" }, [
          h("canvas", { class: "nd-cp-grad-canvas", id: "nd-cp-grad-canvas", width: "252", height: "26" }),
          h("div", { id: "nd-cp-grad-stops" }),
        ]),
        h("div", { class: "nd-cp-stops-section" }, [
          h("div", { class: "nd-cp-stops-head" }, [
            h("span", { class: "nd-cp-stops-title" }, "Stops"),
            h("button", { type: "button", class: "nd-cp-grad-btn", id: "nd-cp-stop-add", "aria-label": "Add stop", "data-tip": "Add stop" }, iconEl("plus")),
          ]),
          h("div", { class: "nd-cp-stops-list", id: "nd-cp-stops-list" }),
        ]),
      ]),
      h("div", { class: "nd-cp-sv-wrap", id: "nd-cp-sv-wrap" }, [
        h("canvas", { class: "nd-cp-sv-canvas", id: "nd-cp-sv-canvas", width: "252", height: "152" }),
        h("div", { class: "nd-cp-sv-thumb", id: "nd-cp-sv-thumb" }),
      ]),
      h("div", { class: "nd-cp-hue-wrap", id: "nd-cp-hue-wrap" }, [
        h("canvas", { class: "nd-cp-hue-canvas", id: "nd-cp-hue-canvas", width: "252", height: "12" }),
        h("div", { class: "nd-cp-hue-thumb", id: "nd-cp-hue-thumb" }),
      ]),
      h("div", { class: "nd-cp-alpha-row" }, [
        h("div", { class: "nd-cp-alpha-wrap", id: "nd-cp-alpha-wrap", "data-tip": "Drag to adjust color opacity" }, [
          h("canvas", { class: "nd-cp-alpha-canvas", id: "nd-cp-alpha-canvas", width: "252", height: "28" }),
          h("div", { class: "nd-cp-alpha-pin", id: "nd-cp-alpha-thumb" }),
          h("span", { class: "nd-cp-alpha-label", id: "nd-cp-alpha-label" }, "Opacity"),
          h("span", { class: "nd-cp-alpha-val", id: "nd-cp-alpha-val" }, "100%"),
        ]),
      ]),
      h("div", { class: "nd-cp-inputs-row" }, [
        h("input", { type: "text", class: "nd-mini-input", id: "nd-cp-hex-input", placeholder: "#111111", "aria-label": "Color value" }),
      ]),
      h("div", { class: "nd-cp-meta-row" }, [
        h("button", { type: "button", class: "nd-cp-fmt-select nd-select-trigger compact", id: "nd-cp-fmt-select", role: "combobox", "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": "Color format", "data-value": "HEX" }, [
          h("span", { class: "nd-select-label", id: "nd-cp-fmt-label" }, "HEX"),
          iconEl("chevronDown"),
        ]),
        h("button", { type: "button", class: "nd-cp-eye-btn", id: "nd-cp-eyedropper", "aria-label": "Pick color from screen", "data-tip": "Eyedropper", style: "display:none" }, [iconEl("pipette")]),
        h("button", { type: "button", class: "nd-btn", id: "nd-cp-none-btn", style: "height:30px;padding:0 10px;font-size:11.5px;" }, "None"),
      ]),
      h("div", { class: "nd-cp-presets", id: "nd-cp-presets" }),
      h("div", { class: "nd-cp-oklch-wrap" }, [
        h("div", { class: "nd-cp-oklch-head" }, [
          h("span", { class: "nd-cp-oklch-title" }, "OKLCH Palette"),
        ]),
        h("div", { class: "nd-cp-oklch-palette", id: "nd-cp-oklch-palette" }),
      ]),
      h("div", { class: "nd-cp-tokens-wrap", id: "nd-cp-tokens-wrap", style: "display:none" }, [
        h("div", { class: "nd-cp-search-wrap" }, [
          h("span", { class: "nd-cp-search-icon" }, [iconEl("search")]),
          h("input", { type: "text", class: "nd-cp-search-input", id: "nd-cp-token-search", placeholder: "Search…", autocomplete: "off" }),
        ]),
        h("div", { class: "nd-cp-tree-root" }, [
          h("span", null, "Colors"),
          h("span", { id: "nd-cp-token-count" }, "0"),
        ]),
        h("div", { class: "nd-cp-tree", id: "nd-cp-tokens" }),
      ]),
    ]),

    /* Settings Popover (#nd-settings-pop) */
    h("div", { class: "nd-settings-pop", id: "nd-settings-pop", role: "dialog", "aria-label": "Nudge Settings" }, [
      h("div", { class: "nd-set-head" }, [
        h("span", { class: "nd-set-title" }, "Settings"),
        h("button", { type: "button", class: "nd-cp-close", id: "nd-settings-close", "aria-label": "Close Settings", "data-tip": "Close" }, [iconEl("x")]),
      ]),
      h("div", { class: "nd-set-row" }, [
        h("div", { class: "nd-set-label" }, [
          h("span", { class: "nd-set-name" }, "Theme"),
          h("span", { class: "nd-set-sub" }, "Interface appearance (D)"),
        ]),
        h("div", { class: "nd-set-seg", role: "group", "aria-label": "Theme" }, [
          h("button", { type: "button", class: "nd-set-seg-btn", id: "nd-set-theme-light" }, "Light"),
          h("button", { type: "button", class: "nd-set-seg-btn", id: "nd-set-theme-dark" }, "Dark"),
        ]),
      ]),
      h("div", { class: "nd-set-row" }, [
        h("div", { class: "nd-set-label" }, [
          h("span", { class: "nd-set-name" }, "Sound"),
          h("span", { class: "nd-set-sub" }, "Tactile audio cues (M)"),
        ]),
        h("button", { type: "button", class: "nd-set-switch", id: "nd-set-sound-sw", role: "switch", "aria-checked": "true", "aria-label": "Toggle Sound" }),
      ]),
      h("div", { class: "nd-set-vol-row", id: "nd-setting-volume-row" }, [
        h("div", {
          class: "nd-set-vol-track",
          id: "nd-set-vol-slider",
          role: "slider",
          tabindex: "0",
          "aria-label": "Sound Volume",
          "aria-valuemin": "0",
          "aria-valuemax": "100",
          "aria-valuenow": "70",
          "aria-valuetext": "70%",
        }, [
          h("div", { class: "nd-set-vol-fill", id: "nd-set-vol-fill" }),
          h("span", { class: "nd-set-vol-label" }, "Volume"),
          h("span", { class: "nd-set-vol-val", id: "nd-set-vol-val" }, "70%"),
        ]),
      ]),
      h("div", { class: "nd-set-row" }, [
        h("div", { class: "nd-set-label" }, [
          h("span", { class: "nd-set-name" }, "Dev Mode"),
          h("span", { class: "nd-set-sub" }, "Errors, stack traces & API replay"),
        ]),
        h("button", { type: "button", class: "nd-set-switch", id: "nd-set-dev-sw", role: "switch", "aria-checked": "false", "aria-label": "Toggle Dev Mode" }),
      ]),
      h("div", { class: "nd-set-row", "data-tip": "Keep the Nudge orb static to save battery" }, [
        h("div", { class: "nd-set-label" }, [
          h("span", { class: "nd-set-name" }, "Pause Orb Motion"),
          h("span", { class: "nd-set-sub" }, "Keep orb static on hover"),
        ]),
        h("button", { type: "button", class: "nd-set-switch", id: "nd-set-pause-anim", role: "switch", "aria-checked": "false", "aria-label": "Toggle Pause Orb Motion" }),
      ]),
      h("div", { class: "nd-set-row", "data-tip": "Auto-load Nudge orb on this site" }, [
        h("div", { class: "nd-set-label" }, [
          h("span", { class: "nd-set-name" }, "Always On (This Site)"),
          h("span", { class: "nd-set-sub" }, "Auto-start on this site"),
        ]),
        h("button", { type: "button", class: "nd-set-switch", id: "nd-set-always-on", role: "switch", "aria-checked": "false", "aria-label": "Toggle Always On for This Site", "data-tip": "Auto-load Nudge orb on this site" }),
      ]),
      h("div", { class: "nd-set-actions" }, [
        h("button", { type: "button", class: "nd-set-action-btn", id: "nd-set-shortcuts", "data-tip": "Keyboard Shortcuts" }, "Shortcuts (K)"),
      ]),
    ]),

    /* Dedicated Spacious Floating Dev Mode Panel (#nd-dev-panel) */
    h("div", { class: "nd-dev-panel", id: "nd-dev-panel", role: "dialog", "aria-label": "Nudge Dev Panel" }, [
      h("div", { class: "nd-dev-panel-head", id: "nd-dev-panel-head", "data-tip": "Drag to move Dev Panel" }, [
        h("div", { class: "nd-dev-head-left" }, [
          h("span", { class: "nd-dev-grip" }, [iconEl("grip")]),
          h("div", { class: "nd-dev-seg-tabs", role: "tablist" }, [
            h("button", { type: "button", class: "nd-dev-seg-tab active", id: "nd-dev-tab-errors", role: "tab" }, "Errors (0)"),
            h("button", { type: "button", class: "nd-dev-seg-tab", id: "nd-dev-tab-network", role: "tab" }, "Network (0)"),
          ]),
        ]),
        h("div", { class: "nd-dev-head-actions" }, [
          h("button", { type: "button", class: "nd-dev-btn primary", id: "nd-dev-copy-all", "data-tip": "Copy captured console errors" }, [iconEl("copy"), h("span", null, "Copy Errors")]),
          h("button", { type: "button", class: "nd-dev-btn", id: "nd-dev-clear-btn", "data-tip": "Clear current list" }, "Clear"),
          h("button", { type: "button", class: "nd-cp-close", id: "nd-dev-panel-close", "aria-label": "Close Dev Panel", "data-tip": "Close" }, [iconEl("x")]),
        ]),
      ]),
      h("div", { class: "nd-dev-search-bar" }, [
        h("div", { class: "nd-dev-search-box" }, [
          h("span", { class: "nd-dev-search-icon" }, [iconEl("search")]),
          h("input", { type: "text", class: "nd-dev-search-input", id: "nd-dev-search-input", placeholder: "Filter path, error, or component…", autocomplete: "off" }),
        ]),
      ]),
      h("div", { class: "nd-dev-panel-body", id: "nd-dev-panel-body" }),
    ]),

    h("div", { class: "nd-font-menu", id: "nd-font-menu" }),
    h("div", { class: "nd-token-menu", id: "nd-token-menu" }),
    h("div", { class: "nd-select-menu", id: "nd-select-menu", role: "listbox" }),
    h("div", { class: "nd-capture-menu", id: "nd-capture-menu", role: "menu", "aria-label": "Capture options" }, [
      h("button", { type: "button", class: "nd-capture-opt", id: "nd-cap-visible", role: "menuitem" }, [
        iconEl("camera"),
        h("span", { class: "nd-capture-opt-label" }, "Visible Viewport"),
        h("kbd", { class: "nd-kbd" }, "S"),
      ]),
      h("button", { type: "button", class: "nd-capture-opt", id: "nd-cap-crop", role: "menuitem" }, [
        iconEl("crop"),
        h("span", { class: "nd-capture-opt-label" }, "Crop Area"),
      ]),
    ]),
    h("div", { class: "nd-crop-overlay", id: "nd-crop-overlay" }, [
      h("div", { class: "nd-crop-rect", id: "nd-crop-rect" }, [
        h("span", { class: "nd-crop-badge", id: "nd-crop-badge" }, "0 × 0"),
      ]),
    ]),
    h("div", { class: "nd-grad-overlay", id: "nd-grad-overlay" }),
    h("div", { class: "nd-guides-layer", id: "nd-guides-layer" }),
    h("div", { class: "nd-first-hint", id: "nd-first-hint", role: "status", "aria-live": "polite" }, [
      h("span", { class: "nd-first-hint-text" }, [
        "Click any element to tweak or comment · ",
        h("kbd", { class: "nd-kbd" }, "Cmd+Click"),
        " multi-select · ",
        h("kbd", { class: "nd-kbd" }, "B"),
        " Browse · ",
        h("kbd", { class: "nd-kbd" }, "K"),
        " Shortcuts",
      ]),
      h("button", { type: "button", class: "nd-first-hint-close", id: "nd-first-hint-close", "aria-label": "Dismiss hint", "data-tip": "Dismiss" }, [iconEl("x")]),
    ]),
    h("div", { class: "nd-welcome-backdrop", id: "nd-welcome-backdrop", role: "dialog", "aria-modal": "true", "aria-labelledby": "nd-welcome-title", "aria-hidden": "true" }, [
      h("div", { class: "nd-welcome-modal", id: "nd-welcome-modal" }, [
        h("div", { class: "nd-welcome-head" }, [
          h("div", { class: "nd-welcome-brand" }, [
            h("div", { class: "nd-welcome-logo-wrap" }, [
              h("img", { class: "nd-welcome-logo", src: ICON_URI, alt: "Nudge" }),
            ]),
            h("div", { class: "nd-welcome-head-copy" }, [
              h("h2", { class: "nd-welcome-title", id: "nd-welcome-title" }, "Welcome to Nudge"),
              h("p", { class: "nd-welcome-sub" }, "Click any element to tweak visually, copy full-state components, or send exact diffs to your AI coding agent."),
            ]),
          ]),
          h("button", { type: "button", class: "nd-welcome-close", id: "nd-welcome-close", "aria-label": "Close startup guide", "data-tip": "Close (Esc)" }, [iconEl("x")]),
        ]),
        h("div", { class: "nd-welcome-grid" }, [
          h("div", { class: "nd-welcome-card" }, [
            h("div", { class: "nd-welcome-card-top" }, [
              h("kbd", { class: "nd-welcome-key" }, "Click"),
              h("span", { class: "nd-welcome-card-title" }, "Inspect & Tweak"),
            ]),
            h("p", { class: "nd-welcome-card-desc" }, "Live edits auto-save for Copy for AI"),
          ]),
          h("div", { class: "nd-welcome-card" }, [
            h("div", { class: "nd-welcome-card-top" }, [
              h("kbd", { class: "nd-welcome-key" }, "C"),
              h("span", { class: "nd-welcome-card-title" }, "Pin Comment"),
            ]),
            h("p", { class: "nd-welcome-card-desc" }, "Drop numbered notes or Cmd+Click multi-select"),
          ]),
          h("div", { class: "nd-welcome-card" }, [
            h("div", { class: "nd-welcome-card-top" }, [
              h("kbd", { class: "nd-welcome-key" }, "</>"),
              h("span", { class: "nd-welcome-card-title" }, "Copy Component"),
            ]),
            h("p", { class: "nd-welcome-card-desc" }, "Full HTML + CSS + States + Tokens"),
          ]),
          h("div", { class: "nd-welcome-card" }, [
            h("div", { class: "nd-welcome-card-top" }, [
              h("kbd", { class: "nd-welcome-key" }, "B"),
              h("span", { class: "nd-welcome-card-title" }, "Browse Mode"),
            ]),
            h("p", { class: "nd-welcome-card-desc" }, "Normal clicks, single-key shortcuts paused"),
          ]),
          h("div", { class: "nd-welcome-card" }, [
            h("div", { class: "nd-welcome-card-top" }, [
              h("kbd", { class: "nd-welcome-key" }, "\\"),
              h("span", { class: "nd-welcome-card-title" }, "Hold to Compare"),
            ]),
            h("p", { class: "nd-welcome-card-desc" }, "Flash original vs. your live edits"),
          ]),
          h("div", { class: "nd-welcome-card" }, [
            h("div", { class: "nd-welcome-card-top" }, [
              h("kbd", { class: "nd-welcome-key" }, "H / K"),
              h("span", { class: "nd-welcome-card-title" }, "Dock & Shortcuts"),
            ]),
            h("p", { class: "nd-welcome-card-desc" }, "Collapse dock or view all keys"),
          ]),
        ]),
        h("div", { class: "nd-welcome-foot" }, [
          h("span", { class: "nd-welcome-foot-hint" }, "Shown once · press K anytime for all shortcuts"),
          h("button", { type: "button", class: "nd-welcome-start-btn", id: "nd-welcome-start-btn" }, "Start Nudging"),
        ]),
      ]),
    ]),
    h("div", { class: "nd-tip", id: "nd-tip", role: "tooltip", "data-show": "false" }),
    h("div", { class: "nd-toast", id: "nd-toast" }, [
      h("span", { id: "nd-toast-msg" }, "Copied"),
    ]),
  ]);

  shadow.appendChild(rootDom);

  // ---------------------------------------------------------------------------
  // Shadow Element Refs
  // ---------------------------------------------------------------------------
  const $ = (id) => shadow.getElementById(id);
  const elRoot = $("nd-root");
  const elHoverBox = $("nd-hover-box");
  const elSelectedBox = $("nd-selected-box");
  const elCanvasGrip = $("nd-canvas-grip");
  const elDragDim = $("nd-drag-dim");
  const elDragGhost = $("nd-drag-ghost");
  const elDragLine = $("nd-drag-line");
  const elRegionBox = $("nd-region-box");
  const elHoverLabel = $("nd-hover-label");
  const elMultiLayer = $("nd-multi-layer");
  const elOutputDetailSeg = $("nd-output-detail-seg");
  const elFlashRing = $("nd-flash-ring");
  const elPinsLayer = $("nd-pins-layer");
  const elPopover = $("nd-popover");
  const elPopNum = $("nd-pop-num");
  const elPopSelector = $("nd-pop-selector");
  const elPopDims = $("nd-pop-dims");
  const elPopComp = $("nd-pop-comp");
  const elPopCode = $("nd-pop-code");
  const elPopQuote = $("nd-pop-quote");
  const elIntents = $("nd-intents");
  const elPopTextarea = $("nd-pop-textarea");
  function syncTweakMetaUI() {
    const cnt = countActiveTweaks(currentTweaks());
    if (typeof elSbStatus !== "undefined" && elSbStatus) {
      elSbStatus.textContent = cnt === 1 ? "1 CSS tweak" : `${cnt} CSS tweaks`;
      if (elSbUndo) elSbUndo.disabled = tweakSession.index <= 0;
      if (elSbRedo) elSbRedo.disabled = tweakSession.index >= tweakSession.history.length - 1;
      if (elSbReset) elSbReset.disabled = cnt === 0;
      if (elSbResetAllBtn) elSbResetAllBtn.disabled = tweakedElementsSet.size === 0 && cnt === 0;
      if (state.sidebarOpen && state.sidebarTab === "code") renderSidebarCode();
    }
    if (typeof renderDockState === "function") renderDockState();
  }

  function syncTweakControlsUI() {
    syncTweakMetaUI();
  }

  // ---------------------------------------------------------------------------
  // Nudge v8.0: Contextual Floating Pill + DialKit Resizable Sidebar + Steppers
  // ---------------------------------------------------------------------------
  const elCtxPill = $("nd-ctx-pill");
  const elCtxSub = $("nd-ctx-sub");
  const elSidebar = $("nd-sidebar");
  const elSbResize = $("nd-sb-resize");
  const elSbTabProps = $("nd-sb-tab-props");
  const elSbTabCode = $("nd-sb-tab-code");
  const elSbUndo = $("nd-sb-undo");
  const elSbRedo = $("nd-sb-redo");

  // ---------------------------------------------------------------------------
  // v9.0: Hold-to-Compare Original (A/B Flash) & Figma Alt-Hover Distance Guides
  // ---------------------------------------------------------------------------
  const elSbCompare = $("nd-sb-compare");
  const elFontMenu = $("nd-font-menu");
  const elTokenMenu = $("nd-token-menu");
  const elSelectMenu = $("nd-select-menu");
  const elCaptureMenu = $("nd-capture-menu");
  const elCapVisible = $("nd-cap-visible");
  const elCapCrop = $("nd-cap-crop");
  const elCropOverlay = $("nd-crop-overlay");
  const elCropRect = $("nd-crop-rect");
  const elCropBadge = $("nd-crop-badge");
  const elGuidesLayer = $("nd-guides-layer");
  let isComparingOriginal = false;
  let compareSnapshots = new Map();

  function beginCompareOriginal() {
    if (isComparingOriginal) return;
    isComparingOriginal = true;
    compareSnapshots.clear();
    if (elSbCompare) elSbCompare.classList.add("comparing");
    tweakedElementsSet.forEach((el) => {
      if (!el || !document.contains(el)) return;
      const snap = elementOriginals.get(el);
      if (!snap || !snap.touchedProps) return;
      const savedCurrent = new Map();
      snap.touchedProps.forEach((_orig, prop) => {
        savedCurrent.set(prop, {
          value: el.style.getPropertyValue(prop),
          priority: el.style.getPropertyPriority(prop),
        });
      });
      compareSnapshots.set(el, savedCurrent);
      restoreElementTouchedProps(el);
    });
    elSelectedBox.classList.remove("visible");
  }

  function endCompareOriginal() {
    if (!isComparingOriginal) return;
    isComparingOriginal = false;
    if (elSbCompare) elSbCompare.classList.remove("comparing");
    compareSnapshots.forEach((savedMap, el) => {
      if (!el || !document.contains(el)) return;
      savedMap.forEach((cur, prop) => {
        if (cur.value) el.style.setProperty(prop, cur.value, cur.priority || "");
        else el.style.removeProperty(prop);
      });
    });
    compareSnapshots.clear();
    if (focusedTargetEl) {
      elSelectedBox.classList.add("visible");
      updateSelectedRing();
    }
  }

  if (elSbCompare) {
    elSbCompare.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      try { elSbCompare.setPointerCapture(e.pointerId); } catch (_) {}
      beginCompareOriginal();
    });
    elSbCompare.addEventListener("pointerup", endCompareOriginal);
    elSbCompare.addEventListener("pointercancel", endCompareOriginal);
  }

  // Figma Alt-Hover Spacing Distance Guides
  function clearDistanceGuides() {
    if (elGuidesLayer) elGuidesLayer.replaceChildren();
  }

  function renderDistanceGuides(selEl, hovEl) {
    clearDistanceGuides();
    if (!selEl || !hovEl || selEl === hovEl || !document.contains(selEl) || !document.contains(hovEl)) return;
    const a = selEl.getBoundingClientRect();
    const b = hovEl.getBoundingClientRect();
    const addH = (x1, x2, y) => {
      const dist = Math.round(Math.abs(x2 - x1));
      if (dist < 1) return;
      const left = Math.min(x1, x2);
      elGuidesLayer.appendChild(h("div", { class: "nd-guide-line", style: `left:${left}px;top:${y}px;width:${dist}px;height:1px` }));
      elGuidesLayer.appendChild(h("div", { class: "nd-guide-badge", style: `left:${left + dist / 2}px;top:${y - 9}px` }, `${dist}px`));
    };
    const addV = (x, y1, y2) => {
      const dist = Math.round(Math.abs(y2 - y1));
      if (dist < 1) return;
      const top = Math.min(y1, y2);
      elGuidesLayer.appendChild(h("div", { class: "nd-guide-line", style: `left:${x}px;top:${top}px;width:1px;height:${dist}px` }));
      elGuidesLayer.appendChild(h("div", { class: "nd-guide-badge", style: `left:${x + 18}px;top:${top + dist / 2}px` }, `${dist}px`));
    };

    const aMidX = a.left + a.width / 2;
    const aMidY = a.top + a.height / 2;
    const bContainsA = b.left <= a.left && b.right >= a.right && b.top <= a.top && b.bottom >= a.bottom;
    if (bContainsA) {
      addV(aMidX, b.top, a.top);
      addV(aMidX, a.bottom, b.bottom);
      addH(b.left, a.left, aMidY);
      addH(a.right, b.right, aMidY);
    } else {
      if (a.bottom < b.top) addV(aMidX, a.bottom, b.top);
      else if (b.bottom < a.top) addV(aMidX, b.bottom, a.top);
      if (a.right < b.left) addH(a.right, b.left, aMidY);
      else if (b.right < a.left) addH(b.right, a.left, aMidY);
    }
  }

  // Lazy Google Fonts loader so every font option renders in its authentic typeface
  function ensureAllPreviewFontsLoaded() { /* Zero-network: local/system font stacks */ }

  function computeTransformOrigin(triggerRect, popLeft, popTop, popW, popH) {
    if (!triggerRect) return "top right";
    const tx = triggerRect.left + (triggerRect.width || 0) / 2;
    const ty = triggerRect.top + (triggerRect.height || 0) / 2;
    const px = popLeft + (popW || 0) / 2;
    const py = popTop + (popH || 0) / 2;
    const vert = py < ty ? "bottom" : "top";
    const horiz = px < tx ? "right" : "left";
    return `${vert} ${horiz}`;
  }

  let landedPulseTimer = null;
  function triggerLandingPulse() {
    if (!elSelectedBox) return;
    if (landedPulseTimer) clearTimeout(landedPulseTimer);
    elSelectedBox.classList.remove("nd-landed");
    void elSelectedBox.offsetWidth;
    elSelectedBox.classList.add("nd-landed");
    landedPulseTimer = setTimeout(() => {
      elSelectedBox.classList.remove("nd-landed");
      landedPulseTimer = null;
    }, 240);
  }

  let _activeFontReposition = null;
  function closeFontMenu() {
    if (elFontMenu) elFontMenu.classList.remove("open");
    _activeFontReposition = null;
  }

  let _activeTokenSession = null;
  function closeTokenMenu() {
    if (elTokenMenu) elTokenMenu.classList.remove("open");
    _activeTokenSession = null;
  }

  function closeSettingsPop() {
    state.settingsOpen = false;
    const sp = $("nd-settings-pop");
    if (sp) sp.classList.remove("open");
    const sb1 = $("nd-settings-btn");
    if (sb1) sb1.classList.remove("is-active");
  }

  let _activeSelectSession = null;
  function closeSelectMenu() {
    if (elSelectMenu) elSelectMenu.classList.remove("open");
    if (_activeSelectSession && _activeSelectSession.trigger) {
      _activeSelectSession.trigger.setAttribute("aria-expanded", "false");
    }
    _activeSelectSession = null;
  }

  function openSelectMenu({ trigger, value, options, onSelect }) {
    if (!elSelectMenu || !trigger) return;
    if (_activeSelectSession && _activeSelectSession.trigger === trigger && elSelectMenu.classList.contains("open")) {
      closeSelectMenu();
      return;
    }
    closeFontMenu();
    closeTokenMenu();
    closeCaptureMenu();

    const normalized = options.map((opt) =>
      Array.isArray(opt) ? { value: String(opt[0]), label: String(opt[1]) } : { value: String(opt.value), label: String(opt.label) }
    );
    let activeIdx = Math.max(0, normalized.findIndex((o) => o.value === String(value)));

    elSelectMenu.replaceChildren();
    const optButtons = normalized.map((opt, idx) => {
      const isSelected = opt.value === String(value);
      const btn = h(
        "button",
        {
          type: "button",
          class: "nd-select-opt" + (isSelected ? " is-selected" : "") + (idx === activeIdx ? " is-highlighted" : ""),
          role: "option",
          "aria-selected": String(isSelected),
          "data-value": opt.value,
        },
        [h("span", null, opt.label), ...(isSelected ? [iconEl("check")] : [])]
      );
      btn.addEventListener("pointerenter", () => {
        activeIdx = idx;
        optButtons.forEach((b, i) => b.classList.toggle("is-highlighted", i === activeIdx));
      });
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        playSound("modeSwitch");
        closeSelectMenu();
        if (typeof onSelect === "function") onSelect(opt.value, opt.label);
      });
      elSelectMenu.appendChild(btn);
      return btn;
    });

    const initRect = trigger.getBoundingClientRect();
    const minW = Math.max(130, Math.round(initRect.width || 178));
    elSelectMenu.style.minWidth = `${minW}px`;
    const applyPos = () => {
      const r = trigger.getBoundingClientRect();
      const mw = elSelectMenu.offsetWidth || minW;
      const mh = elSelectMenu.offsetHeight || Math.min(240, normalized.length * 32 + 8);
      const openRight = state.sidebarSide === "left" || r.left < 300;
      const preferredLeft = openRight ? r.left : Math.min(r.left, r.right - mw);
      const left = Math.max(8, Math.min(window.innerWidth - mw - 8, preferredLeft));
      const top = r.bottom + mh + 10 < window.innerHeight ? r.bottom + 4 : Math.max(8, r.top - mh - 4);
      elSelectMenu.style.left = `${Math.round(left)}px`;
      elSelectMenu.style.top = `${Math.round(top)}px`;
      elSelectMenu.style.transformOrigin = computeTransformOrigin(r, left, top, mw, mh);
    };
    applyPos();
    trigger.setAttribute("aria-expanded", "true");
    elSelectMenu.classList.add("open");
    _activeSelectSession = {
      trigger,
      reposition: applyPos,
      move: (delta) => {
        if (!optButtons.length) return;
        activeIdx = (activeIdx + delta + optButtons.length) % optButtons.length;
        optButtons.forEach((b, i) => b.classList.toggle("is-highlighted", i === activeIdx));
        if (optButtons[activeIdx] && typeof optButtons[activeIdx].scrollIntoView === "function") {
          optButtons[activeIdx].scrollIntoView({ block: "nearest" });
        }
      },
      commit: () => {
        const target = optButtons[activeIdx] || optButtons[0];
        if (target) target.click();
      },
    };
    requestAnimationFrame(applyPos);
  }

  function createCustomSelect({ value, options, width, compact, ariaLabel, id, onChange }) {
    const normalized = options.map((opt) =>
      Array.isArray(opt) ? { value: String(opt[0]), label: String(opt[1]) } : { value: String(opt.value), label: String(opt.label) }
    );
    let curVal = String(value !== undefined && value !== null ? value : "");
    const found = normalized.find((o) => o.value === curVal) || normalized[0] || { value: "", label: "" };
    curVal = found.value;

    const labelSpan = h("span", { class: "nd-select-label" }, found.label);
    const cls = "nd-select-trigger" + (compact ? " compact" : "") + (width === "100%" ? " full" : "");
    const attrs = {
      type: "button",
      class: cls,
      role: "combobox",
      "aria-haspopup": "listbox",
      "aria-expanded": "false",
      "data-value": curVal,
    };
    if (ariaLabel) attrs["aria-label"] = ariaLabel;
    if (id) attrs.id = id;
    if (width && width !== "100%") attrs.style = `width:${width}`;

    const trigger = h("button", attrs, [labelSpan, iconEl("chevronDown")]);
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      openSelectMenu({
        trigger,
        value: curVal,
        options: normalized,
        onSelect: (nextVal, nextLabel) => {
          curVal = nextVal;
          trigger.setAttribute("data-value", nextVal);
          labelSpan.textContent = nextLabel;
          if (typeof onChange === "function") onChange(nextVal, nextLabel);
        },
      });
    });
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        if (!elSelectMenu.classList.contains("open")) {
          e.preventDefault();
          e.stopPropagation();
          trigger.click();
        }
      }
    });
    return trigger;
  }

  function closeCaptureMenu() {
    if (elCaptureMenu) elCaptureMenu.classList.remove("open");
  }

  let cropDragState = null;
  function cancelCropCapture() {
    cropDragState = null;
    if (elCropRect) elCropRect.style.display = "none";
    if (elCropOverlay) elCropOverlay.classList.remove("open");
  }

  async function captureCroppedScreenshot(cropRect) {
    state.orbState = "capturing";
    state.optionsOpen = false;
    hideHover();

    const prevVis = elRoot.style.visibility;
    elRoot.style.visibility = "hidden";
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    let rawDataUrl = null;
    try {
      if (api && api.runtime && api.runtime.sendMessage) {
        const res = await api.runtime.sendMessage({ type: "NUDGE_CAPTURE_SCREENSHOT" });
        if (res && res.ok && res.dataUrl) rawDataUrl = res.dataUrl;
      }
    } catch (_) {}

    elRoot.style.visibility = prevVis;
    if (!rawDataUrl) {
      state.orbState = "active";
      renderDockState();
      showToast("Crop capture unavailable on this page");
      return;
    }

    try {
      const cropped = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const dpr = window.devicePixelRatio || 1;
          const scaleX = window.innerWidth > 0 ? img.naturalWidth / window.innerWidth : dpr;
          const scaleY = window.innerHeight > 0 ? img.naturalHeight / window.innerHeight : dpr;
          const sx = Math.max(0, Math.round(cropRect.left * scaleX));
          const sy = Math.max(0, Math.round(cropRect.top * scaleY));
          const sw = Math.max(1, Math.min(img.naturalWidth - sx, Math.round(cropRect.width * scaleX)));
          const sh = Math.max(1, Math.min(img.naturalHeight - sy, Math.round(cropRect.height * scaleY)));
          const canvas = document.createElement("canvas");
          canvas.width = sw;
          canvas.height = sh;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
          resolve({
            dataUrl: canvas.toDataURL("image/png"),
            width: sw,
            height: sh,
            pinCount: 0,
          });
        };
        img.onerror = reject;
        img.src = rawDataUrl;
      });
      playSound("shutter");
      state.screenshot = cropped;
      state.orbState = "active";
      renderDockState();
      showToast(`Cropped PNG ready (${cropped.width}×${cropped.height}) — click Copy PNG or Save`);
    } catch (err) {
      state.orbState = "active";
      showToast("Could not crop screenshot");
      console.error("[Nudge] Crop screenshot error:", err);
    }
  }

  function startCropCapture() {
    closeCaptureMenu();
    closeAllFloatingPopups(false);
    hideHover();
    if (!elCropOverlay) return;
    cropDragState = { active: false, x0: 0, y0: 0, x1: 0, y1: 0 };
    if (elCropRect) elCropRect.style.display = "none";
    elCropOverlay.classList.add("open");
    showToast("Drag to select crop area (Esc to cancel)");
  }

  if (elSelectMenu) {
    elSelectMenu.addEventListener("wheel", (e) => { e.stopPropagation(); }, { passive: true });
    elSelectMenu.addEventListener("pointerdown", (e) => { e.stopPropagation(); });
  }
  if (elCaptureMenu) {
    elCaptureMenu.addEventListener("pointerdown", (e) => { e.stopPropagation(); });
  }
  if (elCapVisible) {
    elCapVisible.addEventListener("click", (e) => {
      e.stopPropagation();
      closeCaptureMenu();
      captureAnnotatedScreenshot();
    });
  }
  if (elCapCrop) {
    elCapCrop.addEventListener("click", (e) => {
      e.stopPropagation();
      startCropCapture();
    });
  }
  if (elCropOverlay) {
    elCropOverlay.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      cropDragState = { active: true, x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY };
      if (elCropRect) {
        elCropRect.style.display = "block";
        elCropRect.style.left = `${Math.round(e.clientX)}px`;
        elCropRect.style.top = `${Math.round(e.clientY)}px`;
        elCropRect.style.width = "0px";
        elCropRect.style.height = "0px";
      }
      if (elCropBadge) elCropBadge.textContent = "0 × 0";
      try { elCropOverlay.setPointerCapture(e.pointerId); } catch (_) {}
    });
    elCropOverlay.addEventListener("pointermove", (e) => {
      if (!cropDragState || !cropDragState.active) return;
      e.preventDefault();
      cropDragState.x1 = e.clientX;
      cropDragState.y1 = e.clientY;
      const left = Math.min(cropDragState.x0, cropDragState.x1);
      const top = Math.min(cropDragState.y0, cropDragState.y1);
      const width = Math.abs(cropDragState.x1 - cropDragState.x0);
      const height = Math.abs(cropDragState.y1 - cropDragState.y0);
      if (elCropRect) {
        elCropRect.style.left = `${Math.round(left)}px`;
        elCropRect.style.top = `${Math.round(top)}px`;
        elCropRect.style.width = `${Math.round(width)}px`;
        elCropRect.style.height = `${Math.round(height)}px`;
      }
      if (elCropBadge) elCropBadge.textContent = `${Math.round(width)} × ${Math.round(height)}`;
    });
    elCropOverlay.addEventListener("pointerup", (e) => {
      if (!cropDragState || !cropDragState.active) return;
      e.preventDefault();
      const left = Math.min(cropDragState.x0, e.clientX);
      const top = Math.min(cropDragState.y0, e.clientY);
      const width = Math.abs(e.clientX - cropDragState.x0);
      const height = Math.abs(e.clientY - cropDragState.y0);
      cancelCropCapture();
      if (width >= 8 && height >= 8) {
        captureCroppedScreenshot({ left, top, width, height });
      } else {
        showToast("Crop cancelled (area too small)");
      }
    });
    elCropOverlay.addEventListener("pointercancel", () => {
      if (cropDragState && cropDragState.active) cancelCropCapture();
    });
  }

  // Central cleanup so zero ghost menus/guides ever remain on Stop / Close / Esc / Switch
  function closeAllFloatingPopups(resetModes = false) {
    closeFontMenu();
    closeTokenMenu();
    closeSelectMenu();
    closeCaptureMenu();
    cancelCropCapture();
    closeCtxSub();
    closeSettingsPop();
    if (!cpState.detached || resetModes) closeColorPicker();
    else if (typeof hideGradOverlay === "function") hideGradOverlay();
    clearDistanceGuides();
    endCompareOriginal();
    if (resetModes) {
      state.commentMode = false;
      state.shortcutsOpen = false;
      const sm = $("nd-shortcuts-modal");
      if (sm) sm.classList.remove("open");
      state.devPanelOpen = false;
      const dp = $("nd-dev-panel");
      if (dp) dp.classList.remove("open");
      const fh = $("nd-first-hint");
      if (fh) fh.classList.remove("open");
      const wb = $("nd-welcome-backdrop");
      if (wb) {
        wb.classList.remove("open");
        wb.setAttribute("aria-hidden", "true");
      }
    }
  }

  // Stop wheel events on font & token dropdowns from scrolling the sidebar underneath
  if (elFontMenu) {
    elFontMenu.addEventListener("wheel", (e) => { e.stopPropagation(); }, { passive: true });
  }
  if (elTokenMenu) {
    elTokenMenu.addEventListener("wheel", (e) => { e.stopPropagation(); }, { passive: true });
    elTokenMenu.addEventListener("pointerdown", (e) => { e.stopPropagation(); });
  }

  function openTokenAutofillMenu({ anchorEl, tokens, query, onPick }) {
    if (!elTokenMenu || !anchorEl || !Array.isArray(tokens) || tokens.length === 0) {
      closeTokenMenu();
      return null;
    }
    closeFontMenu();
    const session = {
      anchorEl,
      tokens,
      activeIdx: 0,
      navActive: false,
      onPick,
      render: null,
      move: null,
      pickActive: null,
    };

    const getOptButtons = () => Array.from(elTokenMenu.querySelectorAll(".nd-token-opt"));
    const updateHighlight = (shouldScroll) => {
      const opts = getOptButtons();
      if (!opts.length) return;
      session.activeIdx = Math.max(0, Math.min(opts.length - 1, session.activeIdx));
      opts.forEach((btn, idx) => {
        const isHl = idx === session.activeIdx;
        btn.classList.toggle("is-highlighted", isHl);
        btn.setAttribute("aria-selected", String(isHl));
      });
      if (shouldScroll && opts[session.activeIdx] && typeof opts[session.activeIdx].scrollIntoView === "function") {
        opts[session.activeIdx].scrollIntoView({ block: "nearest" });
      }
    };

    session.render = (rawQ) => {
      elTokenMenu.replaceChildren();
      const q = String(rawQ || "").trim().toLowerCase();
      const isPlainNum = /^-?\d+(?:\.\d+)?$/.test(q);
      const matches = tokens.filter((tok) => {
        if (!q || isPlainNum) return true;
        return tok.name.toLowerCase().includes(q) || String(tok.value || "").toLowerCase().includes(q);
      });
      if (!matches.length) {
        elTokenMenu.classList.remove("open");
        return;
      }
      session.activeIdx = 0;
      matches.forEach((tok, idx) => {
        const btn = h("button", {
          type: "button",
          class: "nd-token-opt",
          "data-token": tok.name,
        }, [
          h("span", { class: "nd-token-opt-name" }, tok.name),
          h("span", { class: "nd-token-opt-val" }, String(tok.value || "")),
        ]);
        btn.addEventListener("pointerenter", () => {
          session.activeIdx = idx;
          session.navActive = true;
          updateHighlight(false);
        });
        btn.addEventListener("pointerdown", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
        });
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          closeTokenMenu();
          playSound("modeSwitch");
          onPick(tok);
        });
        elTokenMenu.appendChild(btn);
      });
      updateHighlight(false);

      const applyPos = () => {
        const r = anchorEl.getBoundingClientRect();
        const mw = elTokenMenu.offsetWidth || 224;
        const mh = elTokenMenu.offsetHeight || 180;
        const openRight = state.sidebarSide === "left" || r.left < 300;
        const preferredLeft = openRight ? r.left : r.right - mw;
        const left = Math.max(8, Math.min(window.innerWidth - mw - 8, preferredLeft));
        const top = r.bottom + mh + 10 < window.innerHeight ? r.bottom + 4 : Math.max(8, r.top - mh - 4);
        elTokenMenu.style.left = `${Math.round(left)}px`;
        elTokenMenu.style.top = `${Math.round(top)}px`;
        elTokenMenu.style.transformOrigin = computeTransformOrigin(r, left, top, mw, mh);
      };
      session.reposition = applyPos;
      applyPos();
      elTokenMenu.classList.add("open");
      requestAnimationFrame(applyPos);
    };

    session.move = (delta) => {
      const opts = getOptButtons();
      if (!opts.length) return false;
      if (!session.navActive) {
        session.navActive = true;
        session.activeIdx = delta > 0 ? 0 : opts.length - 1;
      } else {
        session.activeIdx = (session.activeIdx + delta + opts.length) % opts.length;
      }
      updateHighlight(true);
      return true;
    };

    session.pickActive = () => {
      const opts = getOptButtons();
      const target = opts[session.activeIdx] || opts[0];
      if (!target) return false;
      target.click();
      return true;
    };

    _activeTokenSession = session;
    session.render(query || "");
    return session;
  }

  function createFontPicker(currentFont, onSelect) {
    const isCurVar = typeof currentFont === "string" && currentFont.trim().startsWith("var(");
    const displayFontLabel = isCurVar
      ? currentFont.trim().replace(/^var\(([^,)]+).*\)$/, "$1")
      : (currentFont || "Original font");
    const labelSpan = h("span", {
      class: "nd-font-trigger-name",
      style: currentFont
        ? (isCurVar ? `font-family:${currentFont}` : `font-family:"${currentFont}", sans-serif`)
        : "",
    }, displayFontLabel);

    const trigger = h("button", { type: "button", class: "nd-font-trigger" }, [
      labelSpan,
      iconEl("chevDown"),
    ]);

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      if (elFontMenu.classList.contains("open")) {
        closeFontMenu();
        return;
      }
      closeTokenMenu();
      ensureAllPreviewFontsLoaded();
      elFontMenu.replaceChildren();

      const siteToks = extractSiteCssTokens();
      const fontTokens = (siteToks && Array.isArray(siteToks.fontFamilies)) ? siteToks.fontFamilies : [];
      const hasFontTokens = fontTokens.length > 0;
      let activeTab = hasFontTokens && isCurVar ? "tokens" : "fonts";

      const searchInput = h("input", {
        type: "text",
        class: "nd-font-search",
        placeholder: activeTab === "tokens" ? "Search font tokens…" : "Search fonts…",
        autocomplete: "off",
      });
      const listWrap = h("div", { class: "nd-font-list" });

      let activeIdx = 0;
      const getOptButtons = () => Array.from(listWrap.querySelectorAll(".nd-font-opt"));
      const updateHighlight = (shouldScroll) => {
        const opts = getOptButtons();
        if (!opts.length) return;
        activeIdx = Math.max(0, Math.min(opts.length - 1, activeIdx));
        opts.forEach((btn, idx) => {
          const isHl = idx === activeIdx;
          btn.classList.toggle("is-highlighted", isHl);
          btn.setAttribute("aria-selected", String(isHl));
        });
        if (shouldScroll && opts[activeIdx] && typeof opts[activeIdx].scrollIntoView === "function") {
          opts[activeIdx].scrollIntoView({ block: "nearest" });
        }
      };

      const renderList = (query) => {
        listWrap.replaceChildren();
        const q = (query || "").trim().toLowerCase();

        if (activeTab === "tokens") {
          const matches = fontTokens.filter((tok) => {
            return !q || tok.name.toLowerCase().includes(q) || String(tok.value || "").toLowerCase().includes(q);
          });
          if (!matches.length) {
            activeIdx = 0;
            listWrap.appendChild(h("div", { class: "nd-font-empty" }, "No matching font tokens"));
            return;
          }
          const curIdx = matches.findIndex((t) => `var(${t.name})` === currentFont);
          activeIdx = curIdx !== -1 ? curIdx : 0;
          matches.forEach((tok, idx) => {
            const varVal = `var(${tok.name})`;
            const isAct = varVal === currentFont;
            const opt = h("button", {
              type: "button",
              class: "nd-font-opt" + (isAct ? " active" : ""),
              "data-token": tok.name,
              style: `font-family:${tok.value}`,
            }, [
              h("span", null, tok.name),
              h("span", { class: "nd-font-tok-val" }, String(tok.value || "").replace(/["']/g, "").split(",")[0].trim()),
            ]);
            opt.addEventListener("pointerenter", () => {
              activeIdx = idx;
              updateHighlight(false);
            });
            opt.addEventListener("click", (ev) => {
              ev.stopPropagation();
              closeFontMenu();
              playSound("modeSwitch");
              onSelect(varVal);
            });
            listWrap.appendChild(opt);
          });
          updateHighlight(false);
          return;
        }

        const matches = GOOGLE_FONTS.filter((f) => {
          const name = (f || "Original font").toLowerCase();
          return !q || name.includes(q);
        });
        if (!matches.length) {
          activeIdx = 0;
          listWrap.appendChild(h("div", { class: "nd-font-empty" }, "No matching fonts"));
          return;
        }
        const curMatchIdx = matches.indexOf(currentFont);
        activeIdx = curMatchIdx !== -1 ? curMatchIdx : 0;
        matches.forEach((f, idx) => {
          const isAct = f === currentFont;
          const opt = h("button", {
            type: "button",
            class: "nd-font-opt" + (isAct ? " active" : ""),
            style: f ? `font-family:"${f}", sans-serif` : "",
          }, [
            h("span", null, f || "Original font"),
            isAct ? iconEl("check") : null,
          ]);
          opt.addEventListener("pointerenter", () => {
            activeIdx = idx;
            updateHighlight(false);
          });
          opt.addEventListener("click", (ev) => {
            ev.stopPropagation();
            closeFontMenu();
            playSound("modeSwitch");
            onSelect(f);
          });
          listWrap.appendChild(opt);
          if (f && f !== "system-ui" && typeof IntersectionObserver !== "undefined") { const io = new IntersectionObserver((entries) => { if (entries.some((en) => en.isIntersecting)) { io.disconnect(); ensureGoogleFont(f); } }, { root: listWrap, threshold: 0.1 }); io.observe(opt); }
        });
        updateHighlight(false);
      };

      let tabHeadEl = null;
      if (hasFontTokens) {
        const tabFontsBtn = h("button", {
          type: "button",
          class: "nd-font-tab" + (activeTab === "fonts" ? " active" : ""),
          id: "nd-font-tab-fonts",
        }, "Fonts");
        const tabTokensBtn = h("button", {
          type: "button",
          class: "nd-font-tab" + (activeTab === "tokens" ? " active" : ""),
          id: "nd-font-tab-tokens",
        }, "Tokens");
        const closeBtn = h("button", {
          type: "button",
          class: "nd-cp-close",
          id: "nd-font-close",
          "aria-label": "Close font picker",
          "data-tip": "Close",
        }, [iconEl("x")]);

        const switchTab = (nextTab) => {
          activeTab = nextTab;
          tabFontsBtn.classList.toggle("active", activeTab === "fonts");
          tabTokensBtn.classList.toggle("active", activeTab === "tokens");
          searchInput.placeholder = activeTab === "tokens" ? "Search font tokens…" : "Search fonts…";
          renderList(searchInput.value);
          searchInput.focus();
        };
        tabFontsBtn.addEventListener("click", (ev) => { ev.stopPropagation(); playSound("modeSwitch"); switchTab("fonts"); });
        tabTokensBtn.addEventListener("click", (ev) => { ev.stopPropagation(); playSound("modeSwitch"); switchTab("tokens"); });
        closeBtn.addEventListener("click", (ev) => { ev.stopPropagation(); closeFontMenu(); });

        tabHeadEl = h("div", { class: "nd-font-head" }, [
          h("div", { class: "nd-font-tabs", role: "tablist" }, [tabFontsBtn, tabTokensBtn]),
          closeBtn,
        ]);
      }

      searchInput.addEventListener("input", () => renderList(searchInput.value));
      searchInput.addEventListener("keydown", (ev) => {
        ev.stopPropagation();
        if (ev.key === "Escape") { ev.preventDefault(); closeFontMenu(); return; }
        const opts = getOptButtons();
        if (!opts.length) return;
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          activeIdx = (activeIdx + 1) % opts.length;
          updateHighlight(true);
          return;
        }
        if (ev.key === "ArrowUp") {
          ev.preventDefault();
          activeIdx = (activeIdx - 1 + opts.length) % opts.length;
          updateHighlight(true);
          return;
        }
        if (ev.key === "Enter") {
          ev.preventDefault();
          const targetBtn = opts[activeIdx] || opts[0];
          if (targetBtn) targetBtn.click();
        }
      });
      searchInput.addEventListener("click", (ev) => ev.stopPropagation());

      renderList("");
      if (tabHeadEl) elFontMenu.appendChild(tabHeadEl);
      elFontMenu.append(
        h("div", { class: "nd-font-search-wrap" }, [searchInput]),
        listWrap
      );

      const applyFontMenuPos = () => {
        const r = trigger.getBoundingClientRect();
        const mw = elFontMenu.offsetWidth || 236;
        const mh = elFontMenu.offsetHeight || 290;
        const openRight = state.sidebarSide === "left" || r.left < 300;
        const preferredLeft = openRight ? r.left : r.right - mw;
        const left = Math.max(8, Math.min(window.innerWidth - mw - 8, preferredLeft));
        const top = r.bottom + mh + 10 < window.innerHeight ? r.bottom + 4 : Math.max(8, r.top - mh - 4);
        elFontMenu.style.left = `${Math.round(left)}px`;
        elFontMenu.style.top = `${Math.round(top)}px`;
        elFontMenu.style.transformOrigin = computeTransformOrigin(r, left, top, mw, mh);
      };
      _activeFontReposition = applyFontMenuPos;
      applyFontMenuPos();
      elFontMenu.classList.add("open");
      searchInput.focus();
      requestAnimationFrame(() => {
        applyFontMenuPos();
        searchInput.focus();
      });
    });

    return h("div", { class: "nd-font-picker" }, [trigger]);
  }

  // Non-Blocking First-Launch Hint Pill & One-Time Startup Guide Modal (top frame only, non-conflicting)
  const elFirstHint = $("nd-first-hint");
  const elFirstHintClose = $("nd-first-hint-close");
  const elWelcomeBackdrop = $("nd-welcome-backdrop");
  const elWelcomeModal = $("nd-welcome-modal");
  const elWelcomeClose = $("nd-welcome-close");
  const elWelcomeStartBtn = $("nd-welcome-start-btn");
  const WELCOME_KEY = "nudge_first_hint_v11";
  const STARTUP_GUIDE_KEY = "nudge_startup_guide_v11";

  function dismissFirstHint() {
    if (elFirstHint) elFirstHint.classList.remove("open");
    try {
      if (api && api.storage && api.storage.local) api.storage.local.set({ [WELCOME_KEY]: true });
    } catch (_) {}
    window.__NUDGE_WELCOMED__ = true;
  }

  function dismissStartupGuide() {
    if (elWelcomeBackdrop) {
      elWelcomeBackdrop.classList.remove("open");
      elWelcomeBackdrop.setAttribute("aria-hidden", "true");
    }
    if (elFirstHint) elFirstHint.classList.remove("open");
    window.__NUDGE_STARTUP_GUIDED__ = true;
    window.__NUDGE_WELCOMED__ = true;
    let persistedToExt = false;
    try {
      if (api && api.storage && api.storage.local && api.storage.local.set) {
        api.storage.local.set({ [STARTUP_GUIDE_KEY]: true, [WELCOME_KEY]: true });
        persistedToExt = true;
      }
    } catch (_) {}
    if (!persistedToExt) {
      try {
        if (window.localStorage) window.localStorage.setItem(STARTUP_GUIDE_KEY, "1");
      } catch (_) {}
    }
  }

  if (elFirstHintClose) {
    elFirstHintClose.addEventListener("click", (e) => {
      e.stopPropagation();
      dismissFirstHint();
    });
  }

  if (elWelcomeModal) {
    elWelcomeModal.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  if (elWelcomeBackdrop) {
    elWelcomeBackdrop.addEventListener("click", (e) => {
      if (e.target === elWelcomeBackdrop) {
        e.stopPropagation();
        dismissStartupGuide();
      }
    });
  }

  if (elWelcomeClose) {
    elWelcomeClose.addEventListener("click", (e) => {
      e.stopPropagation();
      dismissStartupGuide();
    });
  }

  if (elWelcomeStartBtn) {
    elWelcomeStartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dismissStartupGuide();
    });
  }

  function maybeShowFirstLaunchHint() {
    if (IS_CHILD_FRAME || IS_AUTO_START || !elFirstHint) return;
    if (elWelcomeBackdrop && elWelcomeBackdrop.classList.contains("open")) return;
    const showHint = () => {
      if (window.__NUDGE_WELCOMED__ || !state.active) return;
      if (elWelcomeBackdrop && elWelcomeBackdrop.classList.contains("open")) return;
      elFirstHint.classList.add("open");
    };
    if (api && api.storage && api.storage.local && api.storage.local.get) {
      try {
        const ret = api.storage.local.get(WELCOME_KEY);
        if (ret && typeof ret.then === "function") {
          ret.then((res) => {
            if (!res || !res[WELCOME_KEY]) showHint();
          }).catch(showHint);
        } else {
          api.storage.local.get(WELCOME_KEY, (res) => {
            if (!res || !res[WELCOME_KEY]) showHint();
          });
        }
      } catch (_) {
        showHint();
      }
    } else {
      showHint();
    }
  }

  function maybeShowStartupGuide() {
    if (IS_CHILD_FRAME || IS_AUTO_START || !elWelcomeBackdrop) return;
    const openGuide = () => {
      if (window.__NUDGE_STARTUP_GUIDED__ || !state.active) return;
      if (elFirstHint) elFirstHint.classList.remove("open");
      elWelcomeBackdrop.classList.add("open");
      elWelcomeBackdrop.setAttribute("aria-hidden", "false");
    };
    const onSeen = () => {
      maybeShowFirstLaunchHint();
    };
    if (api && api.storage && api.storage.local && api.storage.local.get) {
      try {
        const ret = api.storage.local.get(STARTUP_GUIDE_KEY);
        if (ret && typeof ret.then === "function") {
          ret.then((res) => {
            if (!res || !res[STARTUP_GUIDE_KEY]) openGuide();
            else onSeen();
          }).catch(openGuide);
        } else {
          api.storage.local.get(STARTUP_GUIDE_KEY, (res) => {
            if (!res || !res[STARTUP_GUIDE_KEY]) openGuide();
            else onSeen();
          });
        }
      } catch (_) {
        openGuide();
      }
    } else {
      let seen = false;
      try {
        seen = !!(window.localStorage && window.localStorage.getItem(STARTUP_GUIDE_KEY));
      } catch (_) {}
      if (!seen) openGuide();
      else onSeen();
    }
  }
  requestAnimationFrame(() => setTimeout(maybeShowStartupGuide, 16));

  const elSbResetAllBtn = $("nd-sb-reset-all-btn");
  if (elSbResetAllBtn) elSbResetAllBtn.addEventListener("click", () => resetAllPageTweaks(false));
  const elSbReset = $("nd-sb-reset");
  const elSbSideBtn = $("nd-sb-side-btn");
  const elSbClose = $("nd-sb-close");
  const elLayersBox = $("nd-layers-box");
  const elSbBodyProps = $("nd-sb-body-props");
  const elSbBodyCode = $("nd-sb-body-code");
  const elSbCodePre = $("nd-sb-code-pre");
  const elSbStatus = $("nd-sb-status");
  const elSbCommentBtn = $("nd-sb-comment-btn");
  const elSbSaveBtn = $("nd-sb-save-btn");

  function createStepper({ value, unit = "px", units = null, step = 1, min = -999, max = 9999, allowAuto = false, tokens = null, onChange }) {
    let curUnit = unit;
    const isVarVal = typeof value === "string" && value.trim().startsWith("var(");
    let numVal = isVarVal ? NaN : parseFloat(value);
    const isAuto = !isVarVal && allowAuto && (value === "auto" || isNaN(numVal));
    const hasTokens = Array.isArray(tokens) && tokens.length > 0;
    const initStr = isVarVal
      ? value.trim().replace(/^var\(([^,)]+).*\)$/, "$1")
      : (isAuto ? "auto" : String(Math.round((isNaN(numVal) ? 0 : numVal) * 100) / 100));
    const input = h("input", {
      type: "text",
      class: "dk-step-input",
      value: initStr,
    });

    const emit = (raw) => {
      const str = String(raw ?? "").trim();
      if (str.startsWith("var(")) {
        input.value = str.replace(/^var\(([^,)]+).*\)$/, "$1");
        onChange(str);
        return;
      }
      if (str.startsWith("--")) {
        input.value = str;
        onChange(`var(${str})`);
        return;
      }
      if (allowAuto && (str === "" || str === "auto")) {
        input.value = "auto";
        onChange("auto");
        return;
      }
      const n = parseFloat(str);
      if (isNaN(n)) return;
      const clamped = Math.max(min, Math.min(max, Math.round(n * 100) / 100));
      input.value = String(clamped);
      onChange(curUnit && curUnit !== "auto" ? `${clamped}${curUnit}` : String(clamped));
    };

    const bump = (dir, mult = 1) => {
      const cur = parseFloat(input.value);
      const base = isNaN(cur) ? 0 : cur;
      playSound("modeSwitch");
      emit(base + dir * step * mult);
    };

    const btnDec = h("button", { type: "button", class: "dk-step-btn", "data-tip": `-${step}${unit}` }, [iconEl("minus")]);
    const btnInc = h("button", { type: "button", class: "dk-step-btn", "data-tip": `+${step}${unit}` }, [iconEl("plus")]);

    let stepperWrap = null;
    const openTokPop = () => {
      if (!hasTokens) return;
      openTokenAutofillMenu({
        anchorEl: stepperWrap || input,
        tokens,
        query: input.value,
        onPick: (tok) => {
          input.value = tok.name;
          onChange(`var(${tok.name})`);
        },
      });
    };

    btnDec.addEventListener("click", (e) => { closeTokenMenu(); bump(-1, e.shiftKey ? 10 : 1); });
    btnInc.addEventListener("click", (e) => { closeTokenMenu(); bump(1, e.shiftKey ? 10 : 1); });
    input.addEventListener("change", () => emit(input.value.trim()));
    if (hasTokens) {
      input.addEventListener("focus", openTokPop);
      input.addEventListener("click", (e) => { e.stopPropagation(); openTokPop(); });
      input.addEventListener("input", () => {
        if (_activeTokenSession && _activeTokenSession.anchorEl === (stepperWrap || input)) {
          _activeTokenSession.navActive = false;
          _activeTokenSession.render(input.value);
        } else {
          openTokPop();
        }
      });
      input.addEventListener("blur", () => {
        setTimeout(() => {
          if (_activeTokenSession && _activeTokenSession.anchorEl === (stepperWrap || input)) {
            closeTokenMenu();
          }
        }, 120);
      });
    }
    input.addEventListener("keydown", (e) => {
      const tokOpen = Boolean(
        hasTokens &&
        elTokenMenu &&
        elTokenMenu.classList.contains("open") &&
        _activeTokenSession &&
        _activeTokenSession.anchorEl === (stepperWrap || input)
      );
      if (tokOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          closeTokenMenu();
          return;
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          e.stopPropagation();
          _activeTokenSession.move(1);
          return;
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          e.stopPropagation();
          _activeTokenSession.move(-1);
          return;
        }
        if (e.key === "Enter") {
          const trimmed = input.value.trim();
          const isPlainNum = /^-?\d+(?:\.\d+)?$/.test(trimmed);
          if (_activeTokenSession.navActive || (!isPlainNum && trimmed.length > 0)) {
            e.preventDefault();
            e.stopPropagation();
            _activeTokenSession.pickActive();
            return;
          }
          closeTokenMenu();
          emit(trimmed);
          return;
        }
      }
      if (e.key === "ArrowUp") { e.preventDefault(); bump(1, e.shiftKey ? 10 : 1); }
      else if (e.key === "ArrowDown") { e.preventDefault(); bump(-1, e.shiftKey ? 10 : 1); }
    });

    // Figma-style horizontal drag-scrub on the input/unit area (click to type, drag left/right to scrub!)
    const unitSpan = unit ? h("span", { class: "dk-step-unit", style: "cursor:ew-resize" }, unit) : null;
    const attachScrub = (targetEl) => {
      if (!targetEl) return;
      targetEl.style.cursor = "ew-resize";
      let scrub = null;
      targetEl.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const startVal = parseFloat(input.value);
        scrub = { x0: e.clientX, startVal: isNaN(startVal) ? 0 : startVal, moved: false };
      });
      targetEl.addEventListener("pointermove", (e) => {
        if (!scrub) return;
        const dx = e.clientX - scrub.x0;
        if (!scrub.moved && Math.abs(dx) < 5) return;
        if (!scrub.moved) {
          scrub.moved = true;
          try { targetEl.setPointerCapture(e.pointerId); } catch (_) {}
          input.blur();
        }
        const mult = e.shiftKey ? 5 : 1;
        const delta = Math.round(dx / 3) * step * mult;
        emit(scrub.startVal + delta);
      });
      targetEl.addEventListener("pointerup", () => { scrub = null; });
      targetEl.addEventListener("pointercancel", () => { scrub = null; });
    };
    attachScrub(input);
    attachScrub(unitSpan);

    stepperWrap = h("div", { class: "dk-stepper" }, [
      btnDec,
      input,
      unitSpan,
      btnInc,
    ]);
    return stepperWrap;
  }

  function createDialKitOpacitySlider(initialPct, onChange) {
    let pct = Math.max(0, Math.min(100, Math.round(initialPct)));
    const fill = h("div", { class: "dk-slider-fill", style: `width:${pct}%` });
    const handle = h("div", { class: "dk-slider-handle", style: `left:${pct}%` });
    const hashmarks = h(
      "div",
      { class: "dk-slider-hashmarks" },
      [10, 20, 30, 40, 50, 60, 70, 80, 90].map((p) =>
        h("span", { class: "dk-slider-hashmark", style: `left:${p}%` })
      )
    );
    const valSpan = h("span", { class: "dk-slider-val" }, `${pct}%`);
    const row = h("div", { class: "dk-slider-row" }, [
      fill,
      hashmarks,
      handle,
      h("span", { class: "dk-slider-label" }, "Opacity"),
      valSpan,
    ]);

    const updateFromClientX = (clientX) => {
      const r = row.getBoundingClientRect();
      if (!r || r.width <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      pct = Math.round(ratio * 100);
      fill.style.width = `${pct}%`;
      handle.style.left = `${pct}%`;
      valSpan.textContent = `${pct}%`;
      onChange((pct / 100).toFixed(2));
    };

    let dragging = false;
    const stopOpacityDrag = () => {
      dragging = false;
      row.classList.remove("is-active");
    };
    row.addEventListener("pointerdown", (e) => {
      dragging = true;
      row.classList.add("is-active");
      try { row.setPointerCapture(e.pointerId); } catch (_) {}
      updateFromClientX(e.clientX);
    });
    row.addEventListener("pointermove", (e) => { if (dragging) updateFromClientX(e.clientX); });
    row.addEventListener("pointerup", stopOpacityDrag);
    row.addEventListener("pointercancel", stopOpacityDrag);
    return row;
  }


  // ---------------------------------------------------------------------------
  // Custom AntD-Inspired HSV Color Picker (Canvas-rendered, Zero Gradients, Pure DOM)
  // ---------------------------------------------------------------------------
  const elLayersResizer = $("nd-layers-resizer");
  const elCpPop = $("nd-cp-pop");
  const elCpHeader = $("nd-cp-header");
  const elCpTitle = $("nd-cp-title");
  const elCpClose = $("nd-cp-close");
  const elCpModes = $("nd-cp-modes");
  const elCpModeSolid = $("nd-cp-mode-solid");
  const elCpModeLinear = $("nd-cp-mode-linear");
  const elCpModeRadial = $("nd-cp-mode-radial");
  const elCpGradPanel = $("nd-cp-grad-panel");
  const elCpGradBarWrap = $("nd-cp-grad-bar-wrap");
  const elCpGradCanvas = $("nd-cp-grad-canvas");
  const elCpGradStops = $("nd-cp-grad-stops");
  const elCpAngleInput = $("nd-cp-angle-input");
  const elCpGradFlip = $("nd-cp-grad-flip");
  const elCpGradRot = $("nd-cp-grad-rot");
  const elCpStopAdd = $("nd-cp-stop-add");
  const elCpStopsList = $("nd-cp-stops-list");
  const elGradOverlay = $("nd-grad-overlay");
  const elCpSvWrap = $("nd-cp-sv-wrap");
  const elCpSvCanvas = $("nd-cp-sv-canvas");
  const elCpSvThumb = $("nd-cp-sv-thumb");
  const elCpHueWrap = $("nd-cp-hue-wrap");
  const elCpHueCanvas = $("nd-cp-hue-canvas");
  const elCpHueThumb = $("nd-cp-hue-thumb");
  const elCpAlphaWrap = $("nd-cp-alpha-wrap");
  const elCpAlphaCanvas = $("nd-cp-alpha-canvas");
  const elCpAlphaThumb = $("nd-cp-alpha-thumb");
  const elCpAlphaLabel = $("nd-cp-alpha-label");
  const elCpAlphaVal = $("nd-cp-alpha-val");
  const elCpTokensWrap = $("nd-cp-tokens-wrap");
  const elCpTokens = $("nd-cp-tokens");
  const elCpTokenSearch = $("nd-cp-token-search");
  const elCpTokenCount = $("nd-cp-token-count");
  const elCpPresets = $("nd-cp-presets");
  const elCpOklchPalette = $("nd-cp-oklch-palette");
  const elCpHexInput = $("nd-cp-hex-input");
  const elCpFmtSelect = $("nd-cp-fmt-select");
  const elCpEyedropper = $("nd-cp-eyedropper");
  const elCpNoneBtn = $("nd-cp-none-btn");
  if (elCpEyedropper && typeof window.EyeDropper === "function") {
    elCpEyedropper.style.display = "inline-flex";
  }

  const CP_PRESETS = [
    "#0A0A0D", "#27272A", "#52525B", "#A1A1AA", "#E4E4E7", "#F4F4F5", "#FFFFFF",
    "#2563EB", "#3B82F6", "#0EA5E9", "#10B981", "#F59E0B", "#FF5A1F", "#EF4444",
  ];

  const CP_OKLCH_PRESETS = [
    "oklch(0.18 0.01 260)",
    "oklch(0.42 0.02 260)",
    "oklch(0.74 0.01 260)",
    "oklch(0.96 0.005 260)",
    "oklch(0.62 0.21 259)",
    "oklch(0.65 0.22 25)",
    "oklch(0.72 0.19 145)",
    "oklch(0.78 0.17 85)",
    "oklch(0.60 0.24 305)",
    "oklch(0.68 0.16 205)",
  ];

  const cpState = {
    open: false,
    detached: false,
    allowGradient: false,
    mode: "solid", // "solid" | "gradient"
    h: 215,
    s: 0.85,
    v: 0.9,
    a: 1,
    gradType: "linear", // "linear" | "radial"
    gradAngle: 135,
    radialX: 50,
    radialY: 50,
    radialAngle: 0,
    stops: [
      { pos: 0, h: 221, s: 0.84, v: 0.92, a: 1 },
      { pos: 100, h: 270, s: 0.72, v: 0.92, a: 1 },
    ],
    activeStop: 0,
    format: "HEX", // "HEX" | "RGB" | "HSL" | "OKLCH"
    tokenSearch: "",
    openFolders: new Set(),
    cachedColorTokens: [],
    onPick: null,
    anchor: null,
  };

  function formatCpDisplayColor(h, s, v, a, fmt) {
    const alpha = Math.max(0, Math.min(1, Math.round((a ?? 1) * 100) / 100));
    const { r, g, b } = hsvToRgb(h, s, v);
    if (fmt === "OKLCH") {
      if (FC && typeof FC.rgbaToOklchString === "function") {
        return FC.rgbaToOklchString(r, g, b, alpha);
      }
      return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
    }
    if (fmt === "RGB") {
      return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
    }
    if (fmt === "HSL") {
      if (FC && typeof FC.rgbaToHslString === "function") {
        return FC.rgbaToHslString(r, g, b, alpha);
      }
      const rn = r / 255, gn = g / 255, bn = b / 255;
      const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
      const l = (max + min) / 2;
      let hs = 0, ss = 0;
      if (max !== min) {
        const d = max - min;
        ss = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === rn) hs = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
        else if (max === gn) hs = ((bn - rn) / d + 2) * 60;
        else hs = ((rn - gn) / d + 4) * 60;
      }
      const hDeg = Math.round(hs), sPct = Math.round(ss * 100), lPct = Math.round(l * 100);
      return alpha < 1 ? `hsla(${hDeg}, ${sPct}%, ${lPct}%, ${alpha})` : `hsl(${hDeg}, ${sPct}%, ${lPct}%)`;
    }
    return hsvToHex(h, s, v).toUpperCase();
  }

  function classifySemanticTokenFolder(name) {
    const n = String(name || "").toLowerCase();
    if (/accent|primary|brand|blue|indigo|violet|cobalt|link|cta|focus|ring|highlight|action/.test(n)) return "Accent";
    if (/text|fg|foreground|ink|muted|heading|title|label|caption|copy|font/.test(n)) return "Text";
    if (/bg|background|surface|card|panel|canvas|elevated|popover|modal|sheet|base|fill/.test(n)) return "Surface";
    if (/border|divider|stroke|outline|hairline|line|sep|rule/.test(n)) return "Border";
    return "Other";
  }

  function renderCpTokenTree() {
    if (!elCpTokensWrap || !elCpTokens) return;
    const allTokens = cpState.cachedColorTokens || [];
    if (allTokens.length === 0) {
      elCpTokensWrap.style.display = "none";
      return;
    }
    elCpTokensWrap.style.display = "flex";
    const q = (cpState.tokenSearch || "").trim().toLowerCase();
    const filtered = q
      ? allTokens.filter((t) => t.name.toLowerCase().includes(q) || String(t.value || "").toLowerCase().includes(q))
      : allTokens;
    if (elCpTokenCount) elCpTokenCount.textContent = String(filtered.length);
    elCpTokens.replaceChildren();

    if (filtered.length === 0) {
      elCpTokens.appendChild(h("div", { class: "nd-cp-tok-empty" }, "No matching color tokens"));
      return;
    }

    const order = ["Accent", "Text", "Surface", "Border", "Other"];
    const groups = { Accent: [], Text: [], Surface: [], Border: [], Other: [] };
    filtered.forEach((tok) => {
      const cat = classifySemanticTokenFolder(tok.name);
      groups[cat].push(tok);
    });

    const autoExpandAll = q.length > 0 || allTokens.length <= 12;
    order.forEach((folderName) => {
      const items = groups[folderName];
      if (!items.length) return;
      const isOpen = autoExpandAll || cpState.openFolders.has(folderName);
      const folderBtn = h("button", {
        type: "button",
        class: "nd-cp-folder-btn",
        "aria-expanded": String(isOpen),
      }, [
        iconEl(isOpen ? "chevronDown" : "chevRight"),
        iconEl("folder"),
        h("span", null, folderName),
        h("span", { class: "nd-cp-folder-cnt" }, String(items.length)),
      ]);
      folderBtn.addEventListener("click", () => {
        playSound("modeSwitch");
        if (cpState.openFolders.has(folderName)) cpState.openFolders.delete(folderName);
        else cpState.openFolders.add(folderName);
        renderCpTokenTree();
      });

      const listEl = isOpen
        ? h("div", { class: "nd-cp-folder-list" }, items.map((tok) => {
            const itemBtn = h("button", {
              type: "button",
              class: "nd-cp-tok-item",
              "data-tip": `${tok.name} (${tok.value})`,
            }, [
              h("span", { class: "nd-cp-tok-dot", style: `background:${tok.value}` }),
              h("span", { class: "nd-cp-tok-name" }, tok.name),
            ]);
            itemBtn.addEventListener("click", () => {
              const tokenExpr = `var(${tok.name})`;
              elCpHexInput.value = tokenExpr;
              const parsed = parseColorToHsva(tok.value);
              cpState.h = parsed.h; cpState.s = parsed.s; cpState.v = parsed.v; cpState.a = parsed.a;
              if (cpState.onPick) cpState.onPick(tokenExpr);
              playSound("modeSwitch");
            });
            return itemBtn;
          }))
        : null;

      elCpTokens.appendChild(h("div", { class: "nd-cp-folder" }, [folderBtn, listEl]));
    });
  }

  function hsvToRgb(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255),
    };
  }

  function hsvToHex(h, s, v) {
    const { r, g, b } = hsvToRgb(h, s, v);
    const toH = (n) => n.toString(16).padStart(2, "0");
    return "#" + toH(r) + toH(g) + toH(b);
  }

  function hsvaToCss(h, s, v, a) {
    const alpha = Math.max(0, Math.min(1, Math.round((a ?? 1) * 100) / 100));
    if (alpha >= 1) return hsvToHex(h, s, v);
    const { r, g, b } = hsvToRgb(h, s, v);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function hexToHsv(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
    if (!m) return { h: 215, s: 0.8, v: 0.9 };
    const r = parseInt(m[1].slice(0, 2), 16) / 255;
    const g = parseInt(m[1].slice(2, 4), 16) / 255;
    const b = parseInt(m[1].slice(4, 6), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === r) h = 60 * (((g - b) / d) % 6);
      else if (max === g) h = 60 * ((b - r) / d + 2);
      else h = 60 * ((r - g) / d + 4);
    }
    if (h < 0) h += 360;
    return { h, s: max === 0 ? 0 : d / max, v: max };
  }

  function parseColorToHsva(str) {
    if (!str || str === "transparent") return { h: 215, s: 0.8, v: 0.9, a: 1 };
    const s = str.trim();
    if (FC && typeof FC.parseColorRgba === "function") {
      const parsed = FC.parseColorRgba(s);
      if (parsed) {
        const toH = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
        const hex = "#" + toH(parsed.r) + toH(parsed.g) + toH(parsed.b);
        const hsv = hexToHsv(hex);
        const a = Math.max(0, Math.min(1, Number.isFinite(parsed.a) ? parsed.a : 1));
        return { ...hsv, a };
      }
    }
    if (s.startsWith("#")) {
      const hsv = hexToHsv(s.slice(0, 7));
      return { ...hsv, a: 1 };
    }
    const rm = s.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (rm) {
      const toH = (n) => Math.max(0, Math.min(255, Math.round(parseFloat(n)))).toString(16).padStart(2, "0");
      const hex = "#" + toH(rm[1]) + toH(rm[2]) + toH(rm[3]);
      const hsv = hexToHsv(hex);
      const a = rm[4] !== undefined ? Math.max(0, Math.min(1, parseFloat(rm[4]))) : 1;
      return { ...hsv, a };
    }
    const hsv = hexToHsv(rgbToHex(s));
    return { ...hsv, a: 1 };
  }

  function buildGradientCssString() {
    const sorted = cpState.stops.slice().sort((a, b) => a.pos - b.pos);
    const parts = sorted.map((st) => `${hsvaToCss(st.h, st.s, st.v, st.a)} ${Math.round(st.pos)}%`).join(", ");
    const fn = cpState.gradType + "-" + "gradient";
    return cpState.gradType === "radial"
      ? `${fn}(circle at ${Math.round(cpState.radialX)}% ${Math.round(cpState.radialY)}%, ${parts})`
      : `${fn}(${Math.round(cpState.gradAngle)}deg, ${parts})`;
  }

  function emitCpColor() {
    if (!cpState.onPick) return;
    if (cpState.mode === "gradient" && cpState.allowGradient) {
      cpState.onPick(buildGradientCssString());
    } else if (cpState.format === "OKLCH") {
      cpState.onPick(formatCpDisplayColor(cpState.h, cpState.s, cpState.v, cpState.a, "OKLCH"));
    } else {
      cpState.onPick(hsvaToCss(cpState.h, cpState.s, cpState.v, cpState.a));
    }
  }

  function syncActiveStopFromHsva() {
    if (cpState.mode !== "gradient") return;
    const st = cpState.stops[cpState.activeStop];
    if (st) {
      st.h = cpState.h;
      st.s = cpState.s;
      st.v = cpState.v;
      st.a = cpState.a;
    }
  }

  function sampleGradientAt(pct) {
    const sorted = cpState.stops.slice().sort((a, b) => a.pos - b.pos);
    if (!sorted.length) return { h: cpState.h, s: cpState.s, v: cpState.v, a: cpState.a };
    let left = sorted[0], right = sorted[sorted.length - 1];
    if (pct <= sorted[0].pos) {
      return { h: sorted[0].h, s: sorted[0].s, v: sorted[0].v, a: sorted[0].a };
    }
    if (pct >= right.pos) {
      return { h: right.h, s: right.s, v: right.v, a: right.a };
    }
    for (let i = 0; i < sorted.length - 1; i++) {
      if (pct >= sorted[i].pos && pct <= sorted[i + 1].pos) {
        left = sorted[i];
        right = sorted[i + 1];
        break;
      }
    }
    const span = Math.max(0.001, right.pos - left.pos);
    const t = Math.max(0, Math.min(1, (pct - left.pos) / span));
    const c1 = hsvToRgb(left.h, left.s, left.v);
    const c2 = hsvToRgb(right.h, right.s, right.v);
    const r = Math.round(c1.r + (c2.r - c1.r) * t);
    const g = Math.round(c1.g + (c2.g - c1.g) * t);
    const b = Math.round(c1.b + (c2.b - c1.b) * t);
    const a = Math.max(0, Math.min(1, Math.round((left.a + (right.a - left.a) * t) * 100) / 100));
    const toH = (n) => n.toString(16).padStart(2, "0");
    const hsv = hexToHsv("#" + toH(r) + toH(g) + toH(b));
    return { ...hsv, a };
  }

  function drawCpGradientCanvasOnly() {
    if (cpState.mode !== "gradient" || !elCpGradCanvas) return;
    const gCtx = elCpGradCanvas.getContext("2d");
    const gw = elCpGradCanvas.width, gh = elCpGradCanvas.height;
    for (let y = 0; y < gh; y += 6) {
      for (let x = 0; x < gw; x += 6) {
        gCtx.fillStyle = ((Math.floor(x / 6) + Math.floor(y / 6)) % 2 === 0) ? "#e4e4e7" : "#a1a1aa";
        gCtx.fillRect(x, y, 6, 6);
      }
    }
    const sorted = cpState.stops.slice().sort((a, b) => a.pos - b.pos);
    for (let x = 0; x < gw; x++) {
      const pct = (x / Math.max(1, gw - 1)) * 100;
      let left = sorted[0], right = sorted[sorted.length - 1];
      for (let i = 0; i < sorted.length - 1; i++) {
        if (pct >= sorted[i].pos && pct <= sorted[i + 1].pos) {
          left = sorted[i]; right = sorted[i + 1]; break;
        }
      }
      const span = Math.max(0.001, right.pos - left.pos);
      const t = Math.max(0, Math.min(1, (pct - left.pos) / span));
      const c1 = hsvToRgb(left.h, left.s, left.v);
      const c2 = hsvToRgb(right.h, right.s, right.v);
      const r = Math.round(c1.r + (c2.r - c1.r) * t);
      const g = Math.round(c1.g + (c2.g - c1.g) * t);
      const b = Math.round(c1.b + (c2.b - c1.b) * t);
      const a = left.a + (right.a - left.a) * t;
      gCtx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(2)})`;
      gCtx.fillRect(x, 0, 1, gh);
    }
  }

  function renderCpStopsList() {
    if (!elCpStopsList) return;
    elCpStopsList.replaceChildren();
    if (cpState.mode !== "gradient") return;
    const ordered = cpState.stops
      .map((st, idx) => ({ st, idx }))
      .sort((a, b) => a.st.pos - b.st.pos);
    const disableDel = cpState.stops.length <= 2;

    ordered.forEach(({ st, idx }) => {
      const isActive = idx === cpState.activeStop;
      const hexStr = hsvToHex(st.h, st.s, st.v).toUpperCase();
      const alphaPct = `${Math.round((st.a ?? 1) * 100)}%`;

      const pctInput = h("input", {
        type: "text",
        class: "nd-cp-stop-pct",
        value: `${Math.round(st.pos)}%`,
        "aria-label": `Stop ${idx + 1} position`,
        "data-stop-idx": String(idx),
        "data-tip": "Stop position %",
      });
      pctInput.addEventListener("click", (e) => {
        e.stopPropagation();
        if (cpState.activeStop !== idx) {
          cpState.activeStop = idx;
          cpState.h = st.h; cpState.s = st.s; cpState.v = st.v; cpState.a = st.a;
          drawCpCanvases();
        }
      });
      pctInput.addEventListener("change", () => {
        const n = parseFloat(String(pctInput.value || "").replace("%", ""));
        if (!isNaN(n)) {
          st.pos = Math.max(0, Math.min(100, Math.round(n)));
          drawCpCanvases();
          emitCpColor();
        } else {
          pctInput.value = `${Math.round(st.pos)}%`;
        }
      });

      const delBtn = h("button", {
        type: "button",
        class: "nd-cp-stop-del",
        "aria-label": "Remove stop",
        "data-tip": disableDel ? "At least 2 stops required" : "Remove stop",
        ...(disableDel ? { disabled: "disabled" } : {}),
      }, iconEl("minus"));
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (cpState.stops.length <= 2) return;
        cpState.stops.splice(idx, 1);
        if (cpState.activeStop >= cpState.stops.length) {
          cpState.activeStop = cpState.stops.length - 1;
        } else if (idx < cpState.activeStop) {
          cpState.activeStop -= 1;
        }
        const nextSt = cpState.stops[cpState.activeStop] || cpState.stops[0];
        cpState.h = nextSt.h; cpState.s = nextSt.s; cpState.v = nextSt.v; cpState.a = nextSt.a;
        drawCpCanvases();
        emitCpColor();
      });

      const row = h("div", {
        class: "nd-cp-stop-row" + (isActive ? " active" : ""),
        "data-stop-idx": String(idx),
      }, [
        pctInput,
        h("div", { class: "nd-cp-stop-pill" }, [
          h("span", { class: "nd-cp-stop-swatch", style: `background:${hsvaToCss(st.h, st.s, st.v, st.a)}` }),
          h("span", { class: "nd-cp-stop-hex" }, hexStr),
          h("span", { class: "nd-cp-stop-alpha" }, alphaPct),
        ]),
        delBtn,
      ]);

      row.addEventListener("click", () => {
        cpState.activeStop = idx;
        cpState.h = st.h; cpState.s = st.s; cpState.v = st.v; cpState.a = st.a;
        drawCpCanvases();
      });

      elCpStopsList.appendChild(row);
    });
  }

  function drawCpGradientBar() {
    if (cpState.mode !== "gradient") return;
    drawCpGradientCanvasOnly();

    // Render Figma-style square-frame stop handles
    elCpGradStops.replaceChildren();
    cpState.stops.forEach((st, idx) => {
      const handle = h("div", {
        class: "nd-cp-stop" + (idx === cpState.activeStop ? " active" : ""),
        style: `left:${st.pos}%`,
        "data-stop-idx": String(idx),
        "data-tip": `${Math.round(st.pos)}% · Drag to move stop`,
      }, [
        h("span", { class: "nd-cp-stop-fill", style: `background:${hsvaToCss(st.h, st.s, st.v, st.a)}` }),
      ]);
      handle.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        cpState.activeStop = idx;
        cpState.h = st.h; cpState.s = st.s; cpState.v = st.v; cpState.a = st.a;
        // Highlight active handle without tearing down pointer capture target
        Array.from(elCpGradStops.children).forEach((ch) => {
          ch.classList.toggle("active", ch === handle);
        });
        if (handle.setPointerCapture) {
          try { handle.setPointerCapture(e.pointerId); } catch (_) {}
        }
        const onMove = (ev) => {
          const r = elCpGradBarWrap.getBoundingClientRect();
          const w = Math.max(1, r.width);
          st.pos = Math.max(0, Math.min(100, Math.round(((ev.clientX - r.left) / w) * 100)));
          handle.style.left = `${st.pos}%`;
          drawCpGradientCanvasOnly();
          renderCpStopsList();
          emitCpColor();
          renderGradOverlay();
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          drawCpCanvases();
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
      elCpGradStops.appendChild(handle);
    });
  }

  let activeGradDrag = null;

  function cancelGradDrag() {
    if (!activeGradDrag) return false;
    const drag = activeGradDrag;
    activeGradDrag = null;
    drag.cleanup();
    if (drag.snapshot) {
      cpState.gradAngle = drag.snapshot.gradAngle;
      cpState.radialX = drag.snapshot.radialX;
      cpState.radialY = drag.snapshot.radialY;
      cpState.radialAngle = drag.snapshot.radialAngle;
      drag.snapshot.positions.forEach((p, i) => {
        if (cpState.stops[i]) cpState.stops[i].pos = p;
      });
      emitCpColor();
      drawCpCanvases();
    }
    return true;
  }

  function hideGradOverlay() {
    if (activeGradDrag) {
      const drag = activeGradDrag;
      activeGradDrag = null;
      drag.cleanup();
    }
    if (!elGradOverlay) return;
    elGradOverlay.classList.remove("visible");
    elGradOverlay.style.display = "none";
    elGradOverlay.replaceChildren();
  }

  function computeGradLineForRect(rect, gradType, gradAngle) {
    if (gradType === "radial") {
      const cx = rect.left + rect.width * ((cpState.radialX ?? 50) / 100);
      const cy = rect.top + rect.height * ((cpState.radialY ?? 50) / 100);
      const radLen = Math.max(16, Math.max(rect.width, rect.height) * 0.5);
      const rRad = ((cpState.radialAngle || 0) * Math.PI) / 180;
      const ux = Math.cos(rRad);
      const uy = Math.sin(rRad);
      return {
        x0: cx,
        y0: cy,
        x1: cx + ux * radLen,
        y1: cy + uy * radLen,
        cx,
        cy,
        radLen,
      };
    }
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rad = ((gradAngle || 0) * Math.PI) / 180;
    const ux = Math.sin(rad);
    const uy = -Math.cos(rad);
    const fullLen = Math.max(16, Math.abs(rect.width * Math.sin(rad)) + Math.abs(rect.height * Math.cos(rad)));
    const half = fullLen / 2;
    return {
      x0: cx - ux * half,
      y0: cy - uy * half,
      x1: cx + ux * half,
      y1: cy + uy * half,
      cx,
      cy,
      radLen: half,
    };
  }

  function renderGradOverlay() {
    if (!elGradOverlay) return;
    const shouldShow = Boolean(
      cpState.open &&
      cpState.allowGradient &&
      cpState.mode === "gradient" &&
      tweakSession.el &&
      document.contains(tweakSession.el)
    );
    if (!shouldShow) {
      hideGradOverlay();
      return;
    }
    const rect = tweakSession.el.getBoundingClientRect();
    if (!rect || rect.width < 2 || rect.height < 2) {
      hideGradOverlay();
      return;
    }

    const isRadial = cpState.gradType === "radial";
    const line = computeGradLineForRect(rect, cpState.gradType, cpState.gradAngle);
    const sortedMeta = cpState.stops
      .map((st, idx) => ({ st, idx }))
      .sort((a, b) => a.st.pos - b.st.pos);
    if (sortedMeta.length < 2) {
      hideGradOverlay();
      return;
    }

    const firstMeta = sortedMeta[0];
    const lastMeta = sortedMeta[sortedMeta.length - 1];
    const firstIdx = firstMeta.idx;
    const lastIdx = lastMeta.idx;
    const ptAt = (pos, idx) => {
      if (isRadial && idx === firstIdx) {
        return { x: line.cx, y: line.cy };
      }
      const t = isRadial && idx === lastIdx ? Math.max(0.08, pos / 100) : pos / 100;
      return {
        x: line.x0 + (line.x1 - line.x0) * t,
        y: line.y0 + (line.y1 - line.y0) * t,
      };
    };
    const pStart = ptAt(firstMeta.st.pos, firstIdx);
    const pEnd = ptAt(lastMeta.st.pos, lastIdx);

    elGradOverlay.replaceChildren();

    // Crisp SVG connecting line (dark outer contrast stroke + white inner stroke)
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "nd-grad-svg");
    const outerLine = document.createElementNS(SVG_NS, "line");
    outerLine.setAttribute("x1", String(Math.round(pStart.x)));
    outerLine.setAttribute("y1", String(Math.round(pStart.y)));
    outerLine.setAttribute("x2", String(Math.round(pEnd.x)));
    outerLine.setAttribute("y2", String(Math.round(pEnd.y)));
    outerLine.setAttribute("stroke", "rgba(0,0,0,0.45)");
    outerLine.setAttribute("stroke-width", "4");
    outerLine.setAttribute("stroke-linecap", "round");
    const innerLine = document.createElementNS(SVG_NS, "line");
    innerLine.setAttribute("x1", String(Math.round(pStart.x)));
    innerLine.setAttribute("y1", String(Math.round(pStart.y)));
    innerLine.setAttribute("x2", String(Math.round(pEnd.x)));
    innerLine.setAttribute("y2", String(Math.round(pEnd.y)));
    innerLine.setAttribute("stroke", "#FFFFFF");
    innerLine.setAttribute("stroke-width", "2");
    innerLine.setAttribute("stroke-linecap", "round");
    svg.appendChild(outerLine);
    svg.appendChild(innerLine);
    elGradOverlay.appendChild(svg);

    // Interactive square color-swatch handles along the gradient vector / radial arm
    cpState.stops.forEach((st, idx) => {
      const pt = ptAt(st.pos, idx);
      const isEndpoint = idx === firstIdx || idx === lastIdx;
      let role = "mid";
      let roleTip = `${Math.round(st.pos)}% · Drag along gradient line`;
      if (isRadial) {
        if (idx === firstIdx) {
          role = "center";
          roleTip = `Center (${Math.round(cpState.radialX)}%, ${Math.round(cpState.radialY)}%) · Drag to move radial center`;
        } else if (idx === lastIdx) {
          role = "outer";
          roleTip = `${Math.round(st.pos)}% · Drag to resize & rotate radial arm`;
        }
      } else {
        if (idx === firstIdx) {
          role = "start";
          roleTip = `${Math.round(st.pos)}% · Drag to rotate or resize gradient`;
        } else if (idx === lastIdx) {
          role = "end";
          roleTip = `${Math.round(st.pos)}% · Drag to rotate or resize gradient`;
        }
      }

      const handle = h("div", {
        class: "nd-grad-handle" + (idx === cpState.activeStop ? " active" : ""),
        style: `left:${Math.round(pt.x)}px;top:${Math.round(pt.y)}px`,
        "data-stop-idx": String(idx),
        "data-role": role,
        "data-tip": roleTip,
      }, [
        h("span", { class: "nd-grad-handle-fill", style: `background:${hsvaToCss(st.h, st.s, st.v, st.a)}` }),
      ]);

      handle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        cpState.activeStop = idx;
        cpState.h = st.h; cpState.s = st.s; cpState.v = st.v; cpState.a = st.a;
        const oppPt = idx === firstIdx ? pEnd : pStart;
        const initPositions = cpState.stops.map((s) => s.pos);
        const initFirstPos = initPositions[firstIdx];
        const initLastPos = initPositions[lastIdx];
        const initSpan = Math.max(1, initLastPos - initFirstPos);
        const snapshot = {
          gradAngle: cpState.gradAngle,
          radialX: cpState.radialX,
          radialY: cpState.radialY,
          radialAngle: cpState.radialAngle,
          positions: initPositions.slice(),
        };
        let moved = false;

        const onMove = (ev) => {
          moved = true;
          const liveRect = tweakSession.el ? tweakSession.el.getBoundingClientRect() : rect;
          if (!liveRect || liveRect.width < 2 || liveRect.height < 2) return;

          if (cpState.gradType === "radial") {
            if (idx === firstIdx) {
              // Center Handle: freely move radial center (radialX%, radialY%) across the element
              cpState.radialX = Math.max(0, Math.min(100, Math.round(((ev.clientX - liveRect.left) / liveRect.width) * 100)));
              cpState.radialY = Math.max(0, Math.min(100, Math.round(((ev.clientY - liveRect.top) / liveRect.height) * 100)));
            } else if (idx === lastIdx) {
              // Outer Radius Handle: rotate handle arm & smoothly scale/spread stop positions
              const rCx = liveRect.left + liveRect.width * ((cpState.radialX ?? 50) / 100);
              const rCy = liveRect.top + liveRect.height * ((cpState.radialY ?? 50) / 100);
              const radLen = Math.max(16, Math.max(liveRect.width, liveRect.height) * 0.5);
              const vx = ev.clientX - rCx;
              const vy = ev.clientY - rCy;
              const dist = Math.hypot(vx, vy);
              if (dist > 4) {
                const deg = Math.round((Math.atan2(vy, vx) * 180) / Math.PI);
                cpState.radialAngle = ((deg % 360) + 360) % 360;
              }
              const newEnd = Math.max(5, Math.min(100, Math.round((dist / radLen) * 100)));
              const newSpan = Math.max(0, newEnd - initFirstPos);
              cpState.stops.forEach((s, i) => {
                if (i === firstIdx) s.pos = initFirstPos;
                else if (i === lastIdx) s.pos = newEnd;
                else {
                  const rel = Math.max(0, Math.min(1, (initPositions[i] - initFirstPos) / initSpan));
                  s.pos = Math.max(0, Math.min(100, Math.round(initFirstPos + rel * newSpan)));
                }
              });
            } else {
              // Middle stop along radial arm
              const curLine = computeGradLineForRect(liveRect, "radial", cpState.gradAngle);
              const ldx = curLine.x1 - curLine.x0;
              const ldy = curLine.y1 - curLine.y0;
              const lenSq = Math.max(1, ldx * ldx + ldy * ldy);
              const t = ((ev.clientX - curLine.x0) * ldx + (ev.clientY - curLine.y0) * ldy) / lenSq;
              st.pos = Math.max(0, Math.min(100, Math.round(t * 100)));
            }
          } else if (isEndpoint) {
            const vx = idx === firstIdx ? (oppPt.x - ev.clientX) : (ev.clientX - oppPt.x);
            const vy = idx === firstIdx ? (oppPt.y - ev.clientY) : (ev.clientY - oppPt.y);
            if (Math.hypot(vx, vy) > 4) {
              const deg = Math.round((Math.atan2(vx, -vy) * 180) / Math.PI);
              cpState.gradAngle = ((deg % 360) + 360) % 360;
            }
            const nextLine = computeGradLineForRect(liveRect, "linear", cpState.gradAngle);
            const ldx = nextLine.x1 - nextLine.x0;
            const ldy = nextLine.y1 - nextLine.y0;
            const lenSq = Math.max(1, ldx * ldx + ldy * ldy);
            const proj = (px, py) => Math.max(0, Math.min(100, Math.round((((px - nextLine.x0) * ldx + (py - nextLine.y0) * ldy) / lenSq) * 100)));
            const draggedPos = proj(ev.clientX, ev.clientY);
            const oppPos = proj(oppPt.x, oppPt.y);
            const newStart = idx === firstIdx ? Math.min(draggedPos, oppPos) : oppPos;
            const newEnd = idx === lastIdx ? Math.max(draggedPos, oppPos) : oppPos;
            const newSpan = Math.max(0, newEnd - newStart);
            cpState.stops.forEach((s, i) => {
              if (i === firstIdx) s.pos = newStart;
              else if (i === lastIdx) s.pos = newEnd;
              else {
                const rel = Math.max(0, Math.min(1, (initPositions[i] - initFirstPos) / initSpan));
                s.pos = Math.max(0, Math.min(100, Math.round(newStart + rel * newSpan)));
              }
            });
          } else {
            const curLine = computeGradLineForRect(liveRect, cpState.gradType, cpState.gradAngle);
            const ldx = curLine.x1 - curLine.x0;
            const ldy = curLine.y1 - curLine.y0;
            const lenSq = Math.max(1, ldx * ldx + ldy * ldy);
            const t = ((ev.clientX - curLine.x0) * ldx + (ev.clientY - curLine.y0) * ldy) / lenSq;
            st.pos = Math.max(0, Math.min(100, Math.round(t * 100)));
          }

          emitCpColor();
          drawCpCanvases();
        };

        const cleanup = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };

        const onUp = () => {
          cleanup();
          if (activeGradDrag && activeGradDrag.cleanup === cleanup) activeGradDrag = null;
          drawCpCanvases();
        };

        activeGradDrag = { cleanup, snapshot };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        if (!moved) drawCpCanvases();
      });

      elGradOverlay.appendChild(handle);
    });

    elGradOverlay.style.display = "block";
    elGradOverlay.classList.add("visible");
  }

  function drawCpCanvases() {
    // 1. Hue bar (Canvas 2D)
    const hCtx = elCpHueCanvas.getContext("2d");
    const hw = elCpHueCanvas.width, hh = elCpHueCanvas.height;
    for (let x = 0; x < hw; x++) {
      hCtx.fillStyle = hsvToHex((x / hw) * 360, 1, 1);
      hCtx.fillRect(x, 0, 1, hh);
    }
    // 2. 2D SV square (Canvas 2D)
    const sCtx = elCpSvCanvas.getContext("2d");
    const sw = elCpSvCanvas.width, sh = elCpSvCanvas.height;
    const step = 4;
    for (let y = 0; y < sh; y += step) {
      const v = 1 - y / sh;
      for (let x = 0; x < sw; x += step) {
        const s = x / sw;
        sCtx.fillStyle = hsvToHex(cpState.h, s, v);
        sCtx.fillRect(x, y, step, step);
      }
    }
    // 3. Reactive DialKit Opacity Bar (left of pin fills with live color@alpha over checkerboard, right is neutral track)
    const aCtx = elCpAlphaCanvas.getContext("2d");
    const aw = elCpAlphaCanvas.width, ah = elCpAlphaCanvas.height;
    const isLight = state.theme === "light";
    aCtx.fillStyle = isLight ? "#ECECF0" : "#27272A";
    aCtx.fillRect(0, 0, aw, ah);
    const { r, g, b } = hsvToRgb(cpState.h, cpState.s, cpState.v);
    const fillW = Math.round(cpState.a * aw);
    if (fillW > 0) {
      for (let y = 0; y < ah; y += 7) {
        for (let x = 0; x < fillW; x += 7) {
          aCtx.fillStyle = ((Math.floor(x / 7) + Math.floor(y / 7)) % 2 === 0)
            ? (isLight ? "#E4E4E7" : "#3A3A40")
            : (isLight ? "#CFCFD6" : "#2D2D33");
          aCtx.fillRect(x, y, Math.min(7, fillW - x), 7);
        }
      }
      aCtx.fillStyle = `rgba(${r},${g},${b},${cpState.a.toFixed(3)})`;
      aCtx.fillRect(0, 0, fillW, ah);
    }

    // Dynamic contrast on Opacity bar text & pin handle across every color (#000..#FFF)
    const bgNeutral = isLight ? 215 : 52;
    const effR = r * cpState.a + bgNeutral * (1 - cpState.a);
    const effG = g * cpState.a + bgNeutral * (1 - cpState.a);
    const effB = b * cpState.a + bgNeutral * (1 - cpState.a);
    const effLum = (0.299 * effR + 0.587 * effG + 0.114 * effB) / 255;
    const isLightBar = effLum > 0.56;
    const alphaTxtColor = isLightBar ? "#0A0A0D" : "#FFFFFF";
    const alphaTxtShadow = isLightBar ? "none" : "0 1px 2px rgba(0,0,0,0.45)";
    if (elCpAlphaLabel) {
      elCpAlphaLabel.style.color = alphaTxtColor;
      elCpAlphaLabel.style.textShadow = alphaTxtShadow;
    }
    if (elCpAlphaVal) {
      elCpAlphaVal.style.color = alphaTxtColor;
      elCpAlphaVal.style.textShadow = alphaTxtShadow;
    }
    if (elCpAlphaThumb) {
      elCpAlphaThumb.style.background = isLightBar ? "#18181B" : "#FFFFFF";
      elCpAlphaThumb.style.boxShadow = isLightBar
        ? "0 0 0 1.5px #FFFFFF, 0 1px 3px rgba(0,0,0,0.35)"
        : "0 0 0 1px rgba(0,0,0,0.55), 0 1px 3px rgba(0,0,0,0.35)";
    }

    elCpSvThumb.style.left = `${Math.round(cpState.s * 100)}%`;
    elCpSvThumb.style.top = `${Math.round((1 - cpState.v) * 100)}%`;
    elCpHueThumb.style.left = `${Math.round((cpState.h / 360) * 100)}%`;
    elCpAlphaThumb.style.left = `${Math.round(cpState.a * 100)}%`;
    const pctStr = `${Math.round(cpState.a * 100)}%`;
    elCpAlphaVal.textContent = pctStr;
    if (elCpHexInput && document.activeElement !== elCpHexInput) {
      elCpHexInput.value = formatCpDisplayColor(cpState.h, cpState.s, cpState.v, cpState.a, cpState.format);
    }

    elCpModes.style.display = cpState.allowGradient ? "grid" : "none";
    elCpModeSolid.classList.toggle("active", cpState.mode === "solid");
    if (elCpModeLinear) elCpModeLinear.classList.toggle("active", cpState.mode === "gradient" && cpState.gradType === "linear");
    if (elCpModeRadial) elCpModeRadial.classList.toggle("active", cpState.mode === "gradient" && cpState.gradType === "radial");
    const isGradActive = cpState.allowGradient && cpState.mode === "gradient";
    elCpGradPanel.classList.toggle("visible", isGradActive);
    const isLinear = cpState.gradType === "linear";
    elCpAngleInput.style.display = isLinear ? "block" : "none";
    if (elCpGradRot) elCpGradRot.style.display = isLinear ? "inline-flex" : "none";
    if (document.activeElement !== elCpAngleInput) {
      elCpAngleInput.value = `${Math.round(cpState.gradAngle)}°`;
    }
    if (isGradActive) {
      drawCpGradientBar();
      renderCpStopsList();
      renderGradOverlay();
    } else {
      hideGradOverlay();
    }
  }

  function closeColorPicker() {
    cpState.open = false;
    cpState.detached = false;
    elCpPop.classList.remove("open");
    hideGradOverlay();
  }

  function repositionColorPicker() {
    if (!cpState.open || cpState.detached || !cpState.anchor) return;
    const r = cpState.anchor.getBoundingClientRect();
    const pw = elCpPop.offsetWidth || 252;
    const ph = elCpPop.offsetHeight || 350;
    const sbRect = elSidebar && state.sidebarOpen ? elSidebar.getBoundingClientRect() : null;
    const openRight = state.sidebarSide === "left" || r.left < 300;
    const desiredLeft = openRight
      ? (sbRect && sbRect.right > 0 ? sbRect.right + 12 : r.right + 12)
      : (r.left - pw - 12 > 12 ? r.left - pw - 12 : r.right + 12);
    const left = Math.max(12, Math.min(window.innerWidth - pw - 12, desiredLeft));
    const top = Math.max(12, Math.min(window.innerHeight - ph - 16, r.top));
    elCpPop.style.left = `${Math.round(left)}px`;
    elCpPop.style.top = `${Math.round(top)}px`;
    elCpPop.style.transformOrigin = computeTransformOrigin(r, left, top, pw, ph);
  }

  function openColorPicker(anchorEl, initialColor, onPick, opts) {
    if (cpState.open && cpState.anchor === anchorEl) {
      closeColorPicker();
      return;
    }
    const options = opts || {};
    cpState.anchor = anchorEl;
    cpState.onPick = onPick;
    cpState.open = true;
    cpState.allowGradient = Boolean(options.allowGradient);
    elCpTitle.textContent = options.label || "Color";

    if (cpState.allowGradient && typeof initialColor === "string" && initialColor.includes("gradient(")) {
      cpState.mode = "gradient";
      cpState.gradType = initialColor.includes("radial") ? "radial" : "linear";
      const degM = initialColor.match(/(-?\d+)deg/);
      if (degM) cpState.gradAngle = parseInt(degM[1], 10);
      const atM = initialColor.match(/at\s+(-?\d+(?:\.\d+)?)%\s+(-?\d+(?:\.\d+)?)%/i);
      if (atM) {
        cpState.radialX = Math.max(0, Math.min(100, Math.round(parseFloat(atM[1]))));
        cpState.radialY = Math.max(0, Math.min(100, Math.round(parseFloat(atM[2]))));
      } else if (cpState.gradType === "radial") {
        cpState.radialX = 50;
        cpState.radialY = 50;
      }
      const stopRe = /(rgba?\([^)]+\)|#[0-9a-f]{3,6})\s+(\d+(?:\.\d+)?)%/gi;
      const parsedStops = [];
      let sm;
      while ((sm = stopRe.exec(initialColor)) !== null) {
        const hsva = parseColorToHsva(sm[1]);
        parsedStops.push({ pos: Math.max(0, Math.min(100, Math.round(parseFloat(sm[2])))), ...hsva });
      }
      if (parsedStops.length >= 2) {
        cpState.stops = parsedStops;
        cpState.activeStop = 0;
      }
      const st = cpState.stops[cpState.activeStop] || cpState.stops[0];
      cpState.h = st.h; cpState.s = st.s; cpState.v = st.v; cpState.a = st.a;
    } else {
      cpState.mode = "solid";
      const hsva = parseColorToHsva(initialColor || "#111111");
      cpState.h = hsva.h; cpState.s = hsva.s; cpState.v = hsva.v; cpState.a = hsva.a;
    }
    // Populate live Site Color Tokens collapsible semantic tree
    cpState.tokenSearch = "";
    if (elCpTokenSearch) elCpTokenSearch.value = "";
    const siteTokens = extractSiteCssTokens();
    cpState.cachedColorTokens = (siteTokens && siteTokens.colors) ? siteTokens.colors.slice(0, 80) : [];
    renderCpTokenTree();

    drawCpCanvases();

    if (!cpState.detached) {
      repositionColorPicker();
      elCpPop.classList.add("open");
      requestAnimationFrame(() => repositionColorPicker());
    } else {
      elCpPop.classList.add("open");
    }
  }

  // Detachable & Free-Draggable Color Picker Header
  let cpDragging = false, cpDragOffX = 0, cpDragOffY = 0;
  elCpHeader.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#nd-cp-close")) return;
    cpDragging = true;
    cpState.detached = true;
    const r = elCpPop.getBoundingClientRect();
    cpDragOffX = e.clientX - r.left;
    cpDragOffY = e.clientY - r.top;
    elCpPop.classList.add("is-dragging");
    try { elCpHeader.setPointerCapture(e.pointerId); } catch (_) {}
  });
  elCpHeader.addEventListener("pointermove", (e) => {
    if (!cpDragging) return;
    const pw = elCpPop.offsetWidth || 252;
    const ph = elCpPop.offsetHeight || 340;
    const left = Math.max(8, Math.min(window.innerWidth - pw - 8, e.clientX - cpDragOffX));
    const top = Math.max(8, Math.min(window.innerHeight - ph - 8, e.clientY - cpDragOffY));
    elCpPop.style.left = `${Math.round(left)}px`;
    elCpPop.style.top = `${Math.round(top)}px`;
  });
  const stopCpHeaderDrag = () => {
    cpDragging = false;
    elCpPop.classList.remove("is-dragging");
  };
  elCpHeader.addEventListener("pointerup", stopCpHeaderDrag);
  elCpHeader.addEventListener("pointercancel", stopCpHeaderDrag);
  elCpClose.addEventListener("click", closeColorPicker);

  elCpModeSolid.addEventListener("click", () => {
    playSound("modeSwitch");
    cpState.mode = "solid";
    drawCpCanvases();
    emitCpColor();
  });
  if (elCpModeLinear) {
    elCpModeLinear.addEventListener("click", () => {
      playSound("modeSwitch");
      if (cpState.mode !== "gradient") {
        cpState.stops[0] = { pos: 0, h: cpState.h, s: cpState.s, v: cpState.v, a: cpState.a };
        cpState.activeStop = 0;
      }
      cpState.mode = "gradient";
      cpState.gradType = "linear";
      drawCpCanvases();
      emitCpColor();
    });
  }
  if (elCpModeRadial) {
    elCpModeRadial.addEventListener("click", () => {
      playSound("modeSwitch");
      if (cpState.mode !== "gradient") {
        cpState.stops[0] = { pos: 0, h: cpState.h, s: cpState.s, v: cpState.v, a: cpState.a };
        cpState.activeStop = 0;
      }
      cpState.mode = "gradient";
      cpState.gradType = "radial";
      drawCpCanvases();
      emitCpColor();
    });
  }
  if (elCpFmtSelect) {
    elCpFmtSelect.addEventListener("click", (e) => {
      e.stopPropagation();
      openSelectMenu({
        trigger: elCpFmtSelect,
        value: cpState.format || "HEX",
        options: [
          ["HEX", "HEX"],
          ["RGB", "RGB"],
          ["HSL", "HSL"],
          ["OKLCH", "OKLCH"],
        ],
        onSelect: (nextFmt) => {
          cpState.format = nextFmt || "HEX";
          elCpFmtSelect.setAttribute("data-value", cpState.format);
          const lbl = $("nd-cp-fmt-label");
          if (lbl) lbl.textContent = cpState.format;
          drawCpCanvases();
          if (cpState.format === "OKLCH" && cpState.mode === "solid") {
            emitCpColor();
          }
        },
      });
    });
  }
  if (elCpEyedropper) {
    elCpEyedropper.addEventListener("click", async () => {
      if (typeof window.EyeDropper !== "function") return;
      try {
        const dropper = new window.EyeDropper();
        const res = await dropper.open();
        if (res && res.sRGBHex) {
          const hsva = parseColorToHsva(res.sRGBHex);
          cpState.h = hsva.h; cpState.s = hsva.s; cpState.v = hsva.v; cpState.a = 1;
          syncActiveStopFromHsva();
          drawCpCanvases();
          emitCpColor();
          playSound("modeSwitch");
        }
      } catch (_) {}
    });
  }
  if (elCpTokenSearch) {
    elCpTokenSearch.addEventListener("input", () => {
      cpState.tokenSearch = elCpTokenSearch.value;
      renderCpTokenTree();
    });
  }

  // Click anywhere on the Gradient Bar to insert an interpolated stop at that %
  if (elCpGradBarWrap) {
    elCpGradBarWrap.addEventListener("pointerdown", (e) => {
      if (e.target && e.target.closest && e.target.closest(".nd-cp-stop")) return;
      if (cpState.stops.length >= 8) return;
      const r = elCpGradBarWrap.getBoundingClientRect();
      const w = Math.max(1, r.width);
      const pct = Math.max(0, Math.min(100, Math.round(((e.clientX - r.left) / w) * 100)));
      const sampled = sampleGradientAt(pct);
      cpState.stops.push({ pos: pct, ...sampled });
      cpState.activeStop = cpState.stops.length - 1;
      cpState.h = sampled.h; cpState.s = sampled.s; cpState.v = sampled.v; cpState.a = sampled.a;
      playSound("modeSwitch");
      drawCpCanvases();
      emitCpColor();
    });
  }

  // Flip Gradient: reverse all stop positions (100 - pos)
  if (elCpGradFlip) {
    elCpGradFlip.addEventListener("click", () => {
      cpState.stops.forEach((st) => {
        st.pos = Math.max(0, Math.min(100, 100 - Math.round(st.pos)));
      });
      playSound("modeSwitch");
      drawCpCanvases();
      emitCpColor();
    });
  }

  // Rotate +45° (Linear mode)
  if (elCpGradRot) {
    elCpGradRot.addEventListener("click", () => {
      if (cpState.gradType !== "linear") return;
      cpState.gradAngle = ((Math.round(cpState.gradAngle) + 45) % 360 + 360) % 360;
      playSound("modeSwitch");
      drawCpCanvases();
      emitCpColor();
    });
  }

  // Add Stop (+ button in Stops header): inserts interpolated stop at largest gap midpoint
  elCpStopAdd.addEventListener("click", () => {
    if (cpState.stops.length >= 8) return;
    const sorted = cpState.stops.slice().sort((a, b) => a.pos - b.pos);
    let bestPos = 50;
    let bestGap = -1;
    for (let i = 0; i < sorted.length - 1; i++) {
      const gap = sorted[i + 1].pos - sorted[i].pos;
      if (gap > bestGap) {
        bestGap = gap;
        bestPos = Math.round((sorted[i].pos + sorted[i + 1].pos) / 2);
      }
    }
    const sampled = sampleGradientAt(bestPos);
    cpState.stops.push({ pos: bestPos, ...sampled });
    cpState.activeStop = cpState.stops.length - 1;
    cpState.h = sampled.h; cpState.s = sampled.s; cpState.v = sampled.v; cpState.a = sampled.a;
    playSound("modeSwitch");
    drawCpCanvases();
    emitCpColor();
  });

  // Angle input: type OR drag-scrub left/right via pointer capture
  let angleScrub = false, angleStartX = 0, angleStartV = 135;
  elCpAngleInput.addEventListener("pointerdown", (e) => {
    angleScrub = true;
    angleStartX = e.clientX;
    angleStartV = cpState.gradAngle;
    if (elCpAngleInput.setPointerCapture) {
      try { elCpAngleInput.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });
  elCpAngleInput.addEventListener("pointermove", (e) => {
    if (!angleScrub) return;
    const dx = e.clientX - angleStartX;
    if (Math.abs(dx) > 3) {
      cpState.gradAngle = ((angleStartV + Math.round(dx)) % 360 + 360) % 360;
      elCpAngleInput.value = `${cpState.gradAngle}°`;
      emitCpColor();
      renderGradOverlay();
    }
  });
  elCpAngleInput.addEventListener("pointerup", () => { angleScrub = false; });
  elCpAngleInput.addEventListener("change", () => {
    const n = parseInt(elCpAngleInput.value, 10);
    if (!isNaN(n)) {
      cpState.gradAngle = ((n % 360) + 360) % 360;
      elCpAngleInput.value = `${cpState.gradAngle}°`;
      emitCpColor();
      renderGradOverlay();
    }
  });

  CP_PRESETS.forEach((hex) => {
    const sw = h("button", { type: "button", class: "nd-cp-swatch", style: `background:${hex}`, "data-tip": hex });
    sw.addEventListener("click", () => {
      const hsv = hexToHsv(hex);
      cpState.h = hsv.h; cpState.s = hsv.s; cpState.v = hsv.v;
      syncActiveStopFromHsva();
      drawCpCanvases();
      emitCpColor();
    });
    elCpPresets.appendChild(sw);
  });

  if (elCpOklchPalette) {
    CP_OKLCH_PRESETS.forEach((oklchStr) => {
      const parsed = FC && typeof FC.parseColorRgba === "function" ? FC.parseColorRgba(oklchStr) : null;
      const bgStyle = parsed ? `background-color:rgb(${parsed.r}, ${parsed.g}, ${parsed.b});background:${oklchStr}` : `background:${oklchStr}`;
      const sw = h("button", {
        type: "button",
        class: "nd-cp-swatch nd-cp-oklch-swatch",
        style: bgStyle,
        "data-oklch": oklchStr,
        "data-tip": oklchStr,
        "aria-label": oklchStr,
      });
      sw.addEventListener("click", () => {
        const hsva = parseColorToHsva(oklchStr);
        cpState.h = hsva.h; cpState.s = hsva.s; cpState.v = hsva.v; cpState.a = hsva.a;
        cpState.format = "OKLCH";
        if (elCpFmtSelect) elCpFmtSelect.setAttribute("data-value", "OKLCH");
        const lbl = $("nd-cp-fmt-label");
        if (lbl) lbl.textContent = "OKLCH";
        syncActiveStopFromHsva();
        drawCpCanvases();
        if (elCpHexInput) elCpHexInput.value = oklchStr;
        if (cpState.mode === "solid" && cpState.onPick) {
          cpState.onPick(oklchStr);
        } else {
          emitCpColor();
        }
        playSound("modeSwitch");
      });
      elCpOklchPalette.appendChild(sw);
    });
  }

  const handleSvDrag = (e) => {
    const r = elCpSvWrap.getBoundingClientRect();
    if (!r || r.width <= 0 || r.height <= 0) return;
    cpState.s = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    cpState.v = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
    syncActiveStopFromHsva();
    drawCpCanvases();
    emitCpColor();
  };
  let svDrag = false;
  elCpSvWrap.addEventListener("pointerdown", (e) => { svDrag = true; try { elCpSvWrap.setPointerCapture(e.pointerId); } catch (_) {} handleSvDrag(e); });
  elCpSvWrap.addEventListener("pointermove", (e) => { if (svDrag) handleSvDrag(e); });
  elCpSvWrap.addEventListener("pointerup", () => { svDrag = false; });
  elCpSvWrap.addEventListener("pointercancel", () => { svDrag = false; });

  const handleHueDrag = (e) => {
    const r = elCpHueWrap.getBoundingClientRect();
    if (!r || r.width <= 0) return;
    cpState.h = Math.max(0, Math.min(359.9, ((e.clientX - r.left) / r.width) * 360));
    syncActiveStopFromHsva();
    drawCpCanvases();
    emitCpColor();
  };
  let hueDrag = false;
  elCpHueWrap.addEventListener("pointerdown", (e) => { hueDrag = true; try { elCpHueWrap.setPointerCapture(e.pointerId); } catch (_) {} handleHueDrag(e); });
  elCpHueWrap.addEventListener("pointermove", (e) => { if (hueDrag) handleHueDrag(e); });
  elCpHueWrap.addEventListener("pointerup", () => { hueDrag = false; });
  elCpHueWrap.addEventListener("pointercancel", () => { hueDrag = false; });

  const handleAlphaDrag = (e) => {
    const r = elCpAlphaWrap.getBoundingClientRect();
    if (!r || r.width <= 0) return;
    cpState.a = Math.max(0, Math.min(1, Math.round(((e.clientX - r.left) / r.width) * 100) / 100));
    syncActiveStopFromHsva();
    drawCpCanvases();
    emitCpColor();
  };
  let alphaDrag = false;
  elCpAlphaWrap.addEventListener("pointerdown", (e) => { alphaDrag = true; try { elCpAlphaWrap.setPointerCapture(e.pointerId); } catch (_) {} handleAlphaDrag(e); });
  elCpAlphaWrap.addEventListener("pointermove", (e) => { if (alphaDrag) handleAlphaDrag(e); });
  elCpAlphaWrap.addEventListener("pointerup", () => { alphaDrag = false; });
  elCpAlphaWrap.addEventListener("pointercancel", () => { alphaDrag = false; });

  elCpHexInput.addEventListener("change", () => {
    const v = elCpHexInput.value.trim();
    if (/^var\(--/i.test(v)) {
      if (cpState.onPick) cpState.onPick(v);
      playSound("modeSwitch");
      return;
    }
    const isModernFn = /^(oklch|oklab|color-mix)\(/i.test(v);
    if (/^#[0-9a-f]{3,8}$/i.test(v) || /^(rgba?|hsla?)\(/i.test(v) || isModernFn) {
      const hsva = parseColorToHsva(v);
      cpState.h = hsva.h; cpState.s = hsva.s; cpState.v = hsva.v; cpState.a = hsva.a;
      if (/^oklch\(/i.test(v)) {
        cpState.format = "OKLCH";
        if (elCpFmtSelect) elCpFmtSelect.setAttribute("data-value", "OKLCH");
        const lbl = $("nd-cp-fmt-label");
        if (lbl) lbl.textContent = "OKLCH";
      }
      syncActiveStopFromHsva();
      drawCpCanvases();
      if (isModernFn && cpState.mode === "solid" && cpState.onPick) {
        if (elCpHexInput) elCpHexInput.value = v;
        cpState.onPick(v);
      } else {
        emitCpColor();
      }
    }
  });

  elCpNoneBtn.addEventListener("click", () => {
    if (cpState.onPick) cpState.onPick("transparent");
    closeColorPicker();
  });

  function createColorTrigger(initialVal, compact, tipLabel, onPick, allowGradient) {
    const isTrans = !initialVal || initialVal === "transparent" || initialVal === "rgba(0, 0, 0, 0)";
    const isGrad = typeof initialVal === "string" && initialVal.includes("gradient(");
    const isVar = typeof initialVal === "string" && initialVal.trim().startsWith("var(");
    const isModern = typeof initialVal === "string" && /^(oklch|oklab|hsla?|color-mix)\(/i.test(initialVal.trim());
    const disp = isTrans ? "None" : (isGrad ? "Gradient" : (isVar || isModern ? initialVal.trim() : (initialVal.startsWith("#") || initialVal.startsWith("rgba(") ? initialVal : rgbToHex(initialVal))));
    const dot = h("span", { class: "nd-cp-dot" + (isTrans ? " is-none" : ""), style: isTrans ? "" : `background:${isGrad || isVar ? initialVal : disp}` });
    const txt = compact ? null : h("span", { class: "nd-cp-label" }, disp);
    const btn = h("button", { type: "button", class: "nd-cp-trigger" + (compact ? " compact" : ""), "data-tip": tipLabel }, [dot, txt]);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openColorPicker(btn, isTrans ? "#2563EB" : (isGrad ? initialVal : disp), (picked) => {
        const none = picked === "transparent";
        const pGrad = typeof picked === "string" && picked.includes("gradient(");
        dot.classList.toggle("is-none", none);
        dot.style.background = none ? "" : picked;
        if (txt) txt.textContent = none ? "None" : (pGrad ? "Gradient" : picked);
        onPick(picked);
      }, { allowGradient: Boolean(allowGradient), label: tipLabel || "Color" });
    });
    return btn;
  }

  // Vertical Drag Resizer for Layers Panel (64px -> 360px)
  let layersResizing = false;
  let layersStartY = 0;
  let layersStartH = 148;
  elLayersResizer.addEventListener("pointerdown", (e) => {
    layersResizing = true;
    layersStartY = e.clientY;
    layersStartH = elLayersBox.offsetHeight || 148;
    try { elLayersResizer.setPointerCapture(e.pointerId); } catch (_) {}
  });
  elLayersResizer.addEventListener("pointermove", (e) => {
    if (!layersResizing) return;
    const nextH = Math.max(64, Math.min(360, layersStartH + (e.clientY - layersStartY)));
    elLayersBox.style.height = `${Math.round(nextH)}px`;
  });
  elLayersResizer.addEventListener("pointerup", () => { layersResizing = false; });
  elLayersResizer.addEventListener("pointercancel", () => { layersResizing = false; });

  function closeCtxSub() {
    state.ctxSubOpen = "";
    elCtxSub.classList.remove("open");
  }

  function closeContextualUI(keepTweaks = true) {
    closeCtxSub();
    elCtxPill.classList.remove("open");
    if (!state.sidebarOpen) {
      focusedTargetEl = null;
      elSelectedBox.classList.remove("visible");
      stopSelectionRectTracker();
    }
  }

  function positionCtxPillNear(rect) {
    const pillW = elCtxPill.offsetWidth || 240;
    let left = rect.left + rect.width / 2 - pillW / 2;
    left = Math.max(12, Math.min(window.innerWidth - pillW - 12, left));
    let top = rect.top - 48;
    if (top < 12) top = Math.min(window.innerHeight - 60, rect.bottom + 10);
    elCtxPill.style.left = `${Math.round(left)}px`;
    elCtxPill.style.top = `${Math.round(top)}px`;
  }

  function openCtxSub(kind, anchorBtn) {
    if (state.ctxSubOpen === kind) {
      closeCtxSub();
      return;
    }
    state.ctxSubOpen = kind;
    const el = tweakSession.el;
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const tw = currentTweaks();
    elCtxSub.replaceChildren();

    if (kind === "type") {
      const TEXT_PRESETS = [
        { label: "Heading", size: "32px", weight: "700", lh: "1.15" },
        { label: "Subhead", size: "20px", weight: "600", lh: "1.3" },
        { label: "Body", size: "15px", weight: "400", lh: "1.55" },
        { label: "Caption", size: "12px", weight: "500", lh: "1.4" },
      ];
      const presetRow = h("div", { class: "nd-ctx-presets" }, TEXT_PRESETS.map((pr) => {
        const b = h("button", { type: "button", class: "nd-ctx-preset-btn" }, pr.label);
        b.addEventListener("click", () => {
          playSound("modeSwitch");
          setTweakProp("font-size", pr.size, true);
          setTweakProp("font-weight", pr.weight, true);
          setTweakProp("line-height", pr.lh, true);
          renderContextualPill(el);
          if (state.sidebarOpen) renderSidebarProperties();
        });
        return b;
      }));
      elCtxSub.appendChild(presetRow);

      const famRaw = (tw["font-family"] || "").replace(/["']/g, "").split(",")[0].trim();
      const fontSel = createFontPicker(GOOGLE_FONTS.includes(famRaw) ? famRaw : "", (picked) => {
        setTweakProp("font-family", picked ? `"${picked}", sans-serif` : "", true);
        if (state.sidebarOpen) renderSidebarProperties();
      });

      const fsVal = parseFloat(tw["font-size"] || cs.fontSize) || 16;
      const lhVal = parseFloat(tw["line-height"]) || (cs.lineHeight && cs.fontSize ? parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) : 1.4) || 1.4;

      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [h("span", { class: "dk-prop-label" }, "Font"), fontSel]));
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "Size"),
        createStepper({ value: fsVal, unit: "px", units: ["px", "rem"], step: 1, min: 8, max: 180, onChange: (v) => setTweakProp("font-size", v, true) }),
      ]));
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "Line Ht"),
        createStepper({ value: lhVal, unit: "", step: 0.05, min: 0.8, max: 3, onChange: (v) => setTweakProp("line-height", v, true) }),
      ]));
    } else if (kind === "radius") {
      const rVal = parseFloat(tw["border-radius"] || cs.borderRadius) || 0;
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "Radius"),
        createStepper({ value: rVal, unit: "px", step: 2, min: 0, max: 200, onChange: (v) => setTweakProp("border-radius", v, true) }),
      ]));
    } else if (kind === "border") {
      const curBs = tw["border-style"] || (parseFloat(cs.borderTopWidth) > 0 ? cs.borderTopStyle : "none");
      const styles = [["none", "ban"], ["solid", "minus"], ["dashed", "borderIcon"]];
      const seg = h("div", { class: "dk-seg-group" }, styles.map(([st, ic]) => {
        const b = h("button", { type: "button", class: "dk-seg-btn" + (curBs === st ? " active" : ""), "data-tip": st }, [iconEl(ic)]);
        b.addEventListener("click", () => {
          playSound("modeSwitch");
          setTweakProp("border-style", st, true);
          if (st !== "none" && !(parseFloat(tw["border-width"] || cs.borderTopWidth) > 0)) setTweakProp("border-width", "1px", true);
          openCtxSub("border", anchorBtn);
          openCtxSub("border", anchorBtn);
        });
        return b;
      }));
      const bwVal = parseFloat(tw["border-width"] || cs.borderTopWidth) || 0;
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [h("span", { class: "dk-prop-label" }, "Style"), seg]));
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "Width"),
        createStepper({ value: bwVal, unit: "px", step: 1, min: 0, max: 24, onChange: (v) => setTweakProp("border-width", v, true) }),
      ]));
    } else if (kind === "spacing") {
      const ph = parseFloat(tw["padding-inline"] || cs.paddingLeft) || 0;
      const pv = parseFloat(tw["padding-block"] || cs.paddingTop) || 0;
      const mh = parseFloat(tw["margin-inline"] || cs.marginLeft) || 0;
      const mv = parseFloat(tw["margin-block"] || cs.marginTop) || 0;
      elCtxSub.appendChild(h("span", { class: "nd-style-group-title" }, "Padding"));
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "H"),
        createStepper({ value: ph, unit: "px", step: 2, min: 0, max: 200, onChange: (v) => setTweakProp("padding-inline", v, true) }),
      ]));
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "V"),
        createStepper({ value: pv, unit: "px", step: 2, min: 0, max: 200, onChange: (v) => setTweakProp("padding-block", v, true) }),
      ]));
      elCtxSub.appendChild(h("span", { class: "nd-style-group-title" }, "Margin"));
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "H"),
        createStepper({ value: mh, unit: "px", step: 2, min: -100, max: 200, onChange: (v) => setTweakProp("margin-inline", v, true) }),
      ]));
      elCtxSub.appendChild(h("div", { class: "dk-prop-row" }, [
        h("span", { class: "dk-prop-label" }, "V"),
        createStepper({ value: mv, unit: "px", step: 2, min: -100, max: 200, onChange: (v) => setTweakProp("margin-block", v, true) }),
      ]));
    }

    const ar = anchorBtn.getBoundingClientRect();
    const applyCtxSubPos = () => {
      const sw = elCtxSub.offsetWidth || 230;
      const sh = elCtxSub.offsetHeight || 120;
      const left = Math.max(12, Math.min(window.innerWidth - sw - 12, ar.left + ar.width / 2 - sw / 2));
      const top = ar.top - sh - 10 > 12 ? ar.top - sh - 10 : ar.bottom + 10;
      elCtxSub.style.left = `${Math.round(left)}px`;
      elCtxSub.style.top = `${Math.round(top)}px`;
      elCtxSub.style.transformOrigin = computeTransformOrigin(ar, left, top, sw, sh);
    };
    applyCtxSubPos();
    elCtxSub.classList.add("open");
    requestAnimationFrame(applyCtxSubPos);
  }

  function renderContextualPill(el) {
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const tw = currentTweaks();
    const tag = (el.tagName || "").toLowerCase();
    const role = (el.getAttribute && (el.getAttribute("role") || "").toLowerCase()) || "";
    const hasSvg = Boolean(findTargetSvg(el));
    const isSvgEl = tag === "svg" || Boolean(el.closest && el.closest("svg"));
    const pillStateInfo = scanElementPseudoStates(el);
    const isInteractiveTag =
      tag === "button" ||
      tag === "input" ||
      tag === "select" ||
      tag === "textarea" ||
      role === "switch" ||
      role === "checkbox" ||
      role === "button";
    const isInteractiveEl =
      !isSvgEl &&
      (isInteractiveTag || pillStateInfo.states.length > 0);
    const isTxt = !isSvgEl && !isInteractiveEl && isTextElement(el);

    elCtxPill.replaceChildren();

    const appendStatesDropdown = () => {
      if (pillStateInfo.states.length === 0) return;
      const PILL_STATE_LABELS = {
        default: "Default",
        hover: "Hover",
        focus: "Focus",
        "focus-visible": "Focus Ring",
        active: "Active",
        checked: "Checked",
        disabled: "Disabled",
      };
      const curPillState = statePreview.el === el ? statePreview.activeState : "default";
      const isNonDefaultState = curPillState !== "default";
      const btnStates = h("button", {
        type: "button",
        id: "nd-pill-states-btn",
        class: "nd-ctx-btn nd-select-trigger nd-pill-states-btn" + (isNonDefaultState ? " active is-state-active" : ""),
        "aria-haspopup": "listbox",
        "aria-expanded": "false",
        "data-tip": "Preview CSS State",
      }, [
        h("span", null, isNonDefaultState ? (PILL_STATE_LABELS[curPillState] || curPillState) : "States"),
        iconEl("chevronDown"),
      ]);
      btnStates.addEventListener("click", (ev) => {
        ev.stopPropagation();
        closeCtxSub();
        closeColorPicker();
        const latestInfo = scanElementPseudoStates(el);
        const curSt = statePreview.el === el ? statePreview.activeState : "default";
        const opts = ["default", ...latestInfo.states].map((st) => ({
          value: st,
          label: PILL_STATE_LABELS[st] || st,
        }));
        openSelectMenu({
          trigger: btnStates,
          value: curSt,
          options: opts,
          onSelect: (chosen) => {
            applyElementStatePreview(el, chosen, latestInfo.declarations);
            renderContextualPill(el);
            if (state.sidebarOpen && state.sidebarTab === "props") renderSidebarProperties();
          },
        });
      });
      elCtxPill.appendChild(btnStates);
    };

    const appendCopyStandalone = () => {
      const btnCopyStandalone = h("button", {
        type: "button",
        id: "nd-pill-copy-standalone",
        class: "nd-ctx-btn",
        "data-tip": "Copy Component (HTML + CSS + States)",
      }, [iconEl("codeXml")]);
      btnCopyStandalone.addEventListener("click", async () => {
        await ensureCrossOriginSheetsCached();
        const res = extractStandaloneComponent(el);
        if (!res.code) return;
        await copyTextOnly(res.code);
        playSound("copy");
        const extras = [];
        if (res.stateCount > 0) extras.push(`${res.stateCount} state${res.stateCount === 1 ? "" : "s"}`);
        if (res.keyframeCount > 0) extras.push(`${res.keyframeCount} keyframe${res.keyframeCount === 1 ? "" : "s"}`);
        if (res.hasToggleScript) extras.push("interactive toggle");
        if (res.capped) extras.push("capped at 500 nodes");
        const toastText = extras.length
          ? `Copied standalone HTML + CSS (${extras.join(", ")})`
          : "Copied standalone HTML + CSS";
        showToast(toastText);
        btnCopyStandalone.replaceChildren(iconEl("check"));
        setTimeout(() => { btnCopyStandalone.replaceChildren(iconEl("codeXml")); }, 1100);
      });
      elCtxPill.appendChild(btnCopyStandalone);
    };

    const appendCopySvg = () => {
      if (!hasSvg) return;
      const btnCopySvg = h("button", { type: "button", id: "nd-ctx-copy-svg", class: "nd-ctx-btn", "data-tip": "Copy SVG" }, [iconEl("vectorSvg")]);
      btnCopySvg.addEventListener("click", async () => {
        const svgStr = extractCleanSvg(el);
        if (!svgStr) return;
        await copyTextOnly(svgStr);
        playSound("copy");
        showToast("Copied clean SVG");
        btnCopySvg.replaceChildren(iconEl("check"));
        setTimeout(() => { btnCopySvg.replaceChildren(iconEl("vectorSvg")); }, 1100);
      });
      elCtxPill.appendChild(btnCopySvg);
    };

    const appendFlexArrowsIfChild = () => {
      const flexCtx = getLayoutContext(el);
      if ((flexCtx.kind === "flex-child" || flexCtx.kind === "both") && flexCtx.reasons.length === 0) {
        elCtxPill.appendChild(h("span", { class: "nd-sep" }));
        const btnEarlier = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Move Earlier ([)" }, [iconEl("moveLeft")]);
        btnEarlier.addEventListener("click", () => moveFlexChildByDelta(el, -1));
        const btnLater = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Move Later (])" }, [iconEl("moveRight")]);
        btnLater.addEventListener("click", () => moveFlexChildByDelta(el, 1));
        const btnDup = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Duplicate (⇧D)" }, [iconEl("duplicate")]);
        btnDup.addEventListener("click", () => duplicateElement(el, 1));
        elCtxPill.append(btnEarlier, btnLater, btnDup);
      }
    };

    if (isSvgEl) {
      // SVG / Icon Pill: Color/Fill, Copy SVG, Comment, •••
      elCtxPill.appendChild(
        createColorTrigger(tw.color || cs.color, true, "Icon Color", (c) => setTweakProp("color", c))
      );
      appendFlexArrowsIfChild();
      elCtxPill.appendChild(h("span", { class: "nd-sep" }));
      appendCopySvg();
    } else if (isInteractiveEl) {
      // Interactive Pill: Fill/Color, Radius, States dropdown, Copy Component, Comment, •••
      elCtxPill.appendChild(
        createColorTrigger(
          tw.background || tw["background-color"] || cs.backgroundColor,
          true,
          "Fill Color",
          (c) => {
            if (c.includes("gradient(")) {
              setTweakProp("background-color", "", true);
              setTweakProp("background", c, true);
            } else {
              setTweakProp("background", "", true);
              setTweakProp("background-color", c, true);
            }
          },
          true
        )
      );
      const btnRad = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Corner Radius" }, [iconEl("radiusIcon")]);
      btnRad.addEventListener("click", () => openCtxSub("radius", btnRad));
      elCtxPill.appendChild(btnRad);

      appendFlexArrowsIfChild();
      elCtxPill.appendChild(h("span", { class: "nd-sep" }));
      appendStatesDropdown();
      appendCopyStandalone();
      appendCopySvg();
    } else if (isTxt) {
      // Text Contextual Pill: Color, Font Size, Weight, Italic, Text Align, Comment, •••
      elCtxPill.appendChild(createColorTrigger(tw.color || cs.color, true, "Text Color", (c) => setTweakProp("color", c)));

      const btnType = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Font & Size" }, [
        iconEl("typeIcon"),
        h("span", null, `${Math.round(parseFloat(tw["font-size"] || cs.fontSize) || 14)}px`),
      ]);
      btnType.addEventListener("click", () => openCtxSub("type", btnType));
      elCtxPill.appendChild(btnType);

      const isBold = Number(tw["font-weight"] || cs.fontWeight) >= 600;
      const btnBold = h("button", { type: "button", class: "nd-ctx-btn" + (isBold ? " active" : ""), "data-tip": "Bold" }, [iconEl("bold")]);
      btnBold.addEventListener("click", () => {
        playSound("modeSwitch");
        setTweakProp("font-weight", isBold ? "400" : "700", true);
        renderContextualPill(el);
      });
      elCtxPill.appendChild(btnBold);

      const isItal = (tw["font-style"] || cs.fontStyle) === "italic";
      const btnItal = h("button", { type: "button", class: "nd-ctx-btn" + (isItal ? " active" : ""), "data-tip": "Italic" }, [iconEl("italic")]);
      btnItal.addEventListener("click", () => {
        playSound("modeSwitch");
        setTweakProp("font-style", isItal ? "normal" : "italic", true);
        renderContextualPill(el);
      });
      elCtxPill.appendChild(btnItal);

      const aligns = ["left", "center", "right"];
      const curAlign = tw["text-align"] || cs.textAlign || "left";
      const alignIc = curAlign === "center" ? "alignCenter" : curAlign === "right" ? "alignRight" : "alignLeft";
      const btnAlign = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": `Align: ${curAlign}` }, [iconEl(alignIc)]);
      btnAlign.addEventListener("click", () => {
        playSound("modeSwitch");
        const next = aligns[(aligns.indexOf(curAlign) + 1) % aligns.length];
        setTweakProp("text-align", next, true);
        renderContextualPill(el);
      });
      elCtxPill.appendChild(btnAlign);

      appendFlexArrowsIfChild();
      elCtxPill.appendChild(h("span", { class: "nd-sep" }));
    } else {
      // Box / Container Contextual Pill: Fill, Border, Radius, Spacing, Copy Component, Comment, •••
      elCtxPill.appendChild(
        createColorTrigger(
          tw.background || tw["background-color"] || cs.backgroundColor,
          true,
          "Fill Color",
          (c) => {
            if (c.includes("gradient(")) {
              setTweakProp("background-color", "", true);
              setTweakProp("background", c, true);
            } else {
              setTweakProp("background", "", true);
              setTweakProp("background-color", c, true);
            }
          },
          true
        )
      );

      const btnBorder = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Border" }, [iconEl("borderIcon")]);
      btnBorder.addEventListener("click", () => openCtxSub("border", btnBorder));
      elCtxPill.appendChild(btnBorder);

      const btnRad = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Corner Radius" }, [iconEl("radiusIcon")]);
      btnRad.addEventListener("click", () => openCtxSub("radius", btnRad));
      elCtxPill.appendChild(btnRad);

      const btnSpace = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Padding & Margin" }, [iconEl("spacingIcon")]);
      btnSpace.addEventListener("click", () => openCtxSub("spacing", btnSpace));
      elCtxPill.appendChild(btnSpace);

      appendFlexArrowsIfChild();
      elCtxPill.appendChild(h("span", { class: "nd-sep" }));
      appendCopyStandalone();
      appendCopySvg();
    }

    const btnComment = h("button", { type: "button", class: "nd-ctx-btn" + (elPopover.classList.contains("open") ? " active" : ""), "data-tip": "Comment" }, [iconEl("messageSquare")]);
    btnComment.addEventListener("click", () => {
      playSound("modeSwitch");
      closeCtxSub();
      closeColorPicker();
      if (elPopover.classList.contains("open")) {
        elPopover.classList.remove("open");
        btnComment.classList.remove("active");
      } else {
        openCommentBoxForFocused();
        btnComment.classList.add("active");
      }
    });
    elCtxPill.appendChild(btnComment);

    const btnMore = h("button", { type: "button", class: "nd-ctx-btn" + (state.sidebarOpen ? " active" : ""), "data-tip": "Inspector Sidebar" }, [iconEl("ellipsis")]);
    btnMore.addEventListener("click", () => {
      playSound("orbOpen");
      closeCtxSub();
      state.sidebarOpen = !state.sidebarOpen;
      renderSidebar();
      renderContextualPill(el);
    });
    elCtxPill.appendChild(btnMore);

    elCtxPill.classList.add("open");
    requestAnimationFrame(() => positionCtxPillNear(el.getBoundingClientRect()));
  }

  function renderLayersTree(el) {
    const savedLayersScroll = elLayersBox ? elLayersBox.scrollTop : 0;
    elLayersBox.replaceChildren();
    if (!el) return;

    // Collect up to 4 parent ancestors above selected element & auto-expand the path down to selection
    const ancestors = [];
    let p = el.parentElement;
    while (p && p !== document.body && p !== document.documentElement && ancestors.length < 4) {
      if (!isOwnElement(p)) {
        ancestors.unshift(p);
        expandedLayers.add(p);
      }
      p = p.parentElement;
    }

    const rootNode = ancestors.length ? ancestors[0] : el;
    const getChildEls = (node) =>
      Array.from(node.children || []).filter((c) => !isOwnElement(c) && c.tagName !== "SCRIPT" && c.tagName !== "STYLE");

    const buildTreeNode = (node, depth) => {
      const isSelected = node === el;
      const kids = getChildEls(node);
      const hasKids = kids.length > 0;
      const isExpanded = hasKids && expandedLayers.has(node);
      const txt = isTextElement(node);
      const preview = (node.innerText || "").replace(/\s+/g, " ").trim().slice(0, 22);
      const label = preview ? `${getShortLabel(node)} “${preview}”` : getShortLabel(node);
      const isHidden = hiddenPreviewEls.has(node);

      const chev = hasKids
        ? h("button", { type: "button", class: "nd-layer-chev" + (isExpanded ? " expanded" : ""), "data-tip": isExpanded ? "Collapse" : "Expand" }, [
            iconEl("chevRight"),
          ])
        : h("span", { class: "nd-layer-chev-spacer" });

      if (hasKids) {
        chev.addEventListener("click", (e) => {
          e.stopPropagation();
          if (expandedLayers.has(node)) expandedLayers.delete(node);
          else expandedLayers.add(node);
          renderLayersTree(el);
        });
      }

      const eyeBtn = h("button", {
        type: "button",
        class: "nd-layer-eye" + (isHidden ? " is-hidden" : ""),
        "data-tip": isHidden ? "Show element" : "Hide element (display: none)",
      }, [
        iconEl(isHidden ? "eyeOff" : "eye"),
      ]);
      eyeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleHideElementPreview(node);
      });

      const guides = [];
      for (let g = 1; g <= depth; g++) {
        guides.push(h("span", { class: "nd-layer-guide", style: `left:${11 + (g - 1) * 14}px` }));
      }

      const typeGlyph = node.tagName === "BUTTON" ? "squareBtn" : hasKids && !txt ? "layers" : txt ? "typeIcon" : "boxIcon";
      const row = h(
        "div",
        { class: "nd-layer-row" + (isSelected ? " selected" : ""), style: `padding-left:${4 + depth * 14}px` },
        [...guides, chev, iconEl(typeGlyph), h("span", { class: "nd-layer-name" }, label), eyeBtn]
      );

      row.addEventListener("mouseenter", () => { if (!isSelected) updateHoverVisual(node); });
      row.addEventListener("mouseleave", hideHover);
      row.addEventListener("click", () => {
        playSound("modeSwitch");
        selectElementForInspection(node, false);
      });

      const wrapper = document.createDocumentFragment();
      wrapper.appendChild(row);

      if (isExpanded && depth < 6) {
        const childWrap = h("div", { class: "nd-layer-children" });
        kids.slice(0, 14).forEach((kid) => {
          childWrap.appendChild(buildTreeNode(kid, depth + 1));
        });
        wrapper.appendChild(childWrap);
      }
      return wrapper;
    };

    elLayersBox.appendChild(buildTreeNode(rootNode, 0));
    elLayersBox.scrollTop = savedLayersScroll;
    requestAnimationFrame(() => { if (elLayersBox) elLayersBox.scrollTop = savedLayersScroll; });
  }

  const sbUiState = {
    padPerSide: false,
    radPerSide: false,
    borderExpanded: false,
    gapLinked: true,
  };

  function renderSidebarProperties() {
    const savedScroll = elSbBodyProps ? elSbBodyProps.scrollTop : 0;
    elSbBodyProps.replaceChildren();
    const el = tweakSession.el;
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const tw = currentTweaks();
    const isTxt = isTextElement(el);
    const layoutCtx = getLayoutContext(el);
    const siteTokens = extractSiteCssTokens();

    const propLabel = (label, keys) => {
      const keyList = Array.isArray(keys) ? keys : [keys];
      const modified = keyList.some((k) => tw[k] !== undefined && tw[k] !== "");
      const nodes = [h("span", { class: "dk-prop-label" }, label)];
      if (modified) {
        const dot = h("button", { type: "button", class: "nd-mod-dot", "data-tip": `Reset ${label}` });
        dot.addEventListener("click", (e) => {
          e.stopPropagation();
          playSound("modeSwitch");
          keyList.forEach((k) => setTweakProp(k, "", true));
          renderSidebarProperties();
        });
        nodes.push(dot);
      }
      return h("span", { class: "dk-prop-label-wrap" }, nodes);
    };

    const recordLayoutContextAnnotation = (type, axisNote) => {
      const sel = getUniqueSelector(el);
      const ex = state.annotations.find((a) => a.el === el || a.selector === sel);
      if (ex) {
        ex.layout = { ...(ex.layout || {}), type, axisNote };
      } else {
        state.annotations.push({
          id: "nd_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          number: state.nextNumber++,
          selector: sel,
          summary: getElementSummary(el),
          comment: `Flex ${type}: ${axisNote}`,
          intent: "Layout",
          tweaks: { ...currentTweaks() },
          beforeComputed: elementOriginals.get(el) ? { ...elementOriginals.get(el).computed } : null,
          region: null,
          selectedText: "",
          layout: { type, axisNote },
          pagePath: getCurrentPath(),
          pageUrl: redactSensitiveUrl(location.href),
          frameTag: FRAME_TAG,
          el,
        });
      }
      saveSession();
      renderPins();
      renderDrawer();
    };

    // 0. Framer-Style Layout Section (Grid info / Make Flex / Flex Container / Flex Child)
    const topLayoutBlocks = [];
    if (layoutCtx.kind === "grid") {
      topLayoutBlocks.push(
        h("div", { class: "nd-layout-info-chip" }, [
          iconEl("layers"),
          h("span", null, "Grid layout. Flex controls not available."),
        ])
      );
    } else if (layoutCtx.kind === "none" && cs.display === "block") {
      const inFlowKids = getOrderedInFlowChildren(el);
      if (inFlowKids.length >= 2) {
        const mkRow = h("button", { type: "button", class: "dk-seg-btn", "data-tip": "Convert to Flex Row" }, [iconEl("arrowLeftRight"), h("span", { style: "margin-left:4px;font-size:11px" }, "Row")]);
        const mkCol = h("button", { type: "button", class: "dk-seg-btn", "data-tip": "Convert to Flex Column" }, [iconEl("arrowUpDown"), h("span", { style: "margin-left:4px;font-size:11px" }, "Column")]);
        mkRow.addEventListener("click", () => {
          playSound("modeSwitch");
          setTweakProp("display", "flex", true);
          setTweakProp("flex-direction", "row", true);
          recordLayoutContextAnnotation("container", "Converted block to display: flex (row)");
          renderSidebarProperties();
        });
        mkCol.addEventListener("click", () => {
          playSound("modeSwitch");
          setTweakProp("display", "flex", true);
          setTweakProp("flex-direction", "column", true);
          recordLayoutContextAnnotation("container", "Converted block to display: flex (column)");
          renderSidebarProperties();
        });
        topLayoutBlocks.push(
          h("div", { class: "dk-folder" }, [
            h("div", { class: "dk-folder-head" }, "Layout"),
            h("div", { class: "dk-prop-row" }, [
              propLabel("Make Flex", ["display", "flex-direction"]),
              h("div", { class: "dk-seg-group" }, [mkRow, mkCol]),
            ]),
          ])
        );
      }
    }

    if (layoutCtx.kind === "flex-container" || layoutCtx.kind === "both") {
      const curDir = tw["flex-direction"] || cs.flexDirection || "row";
      const isCol = curDir.startsWith("column");
      const isRev = curDir.endsWith("reverse");
      const setDir = (col, rev) => {
        const val = (col ? "column" : "row") + (rev ? "-reverse" : "");
        setTweakProp("flex-direction", val, true);
        renderSidebarProperties();
      };

      const btnDirRow = h("button", { type: "button", class: "dk-seg-btn" + (!isCol ? " active" : ""), "data-tip": "Row" }, [iconEl("arrowLeftRight")]);
      const btnDirCol = h("button", { type: "button", class: "dk-seg-btn" + (isCol ? " active" : ""), "data-tip": "Column" }, [iconEl("arrowUpDown")]);
      const btnDirRev = h("button", { type: "button", class: "dk-seg-btn" + (isRev ? " active" : ""), "data-tip": "Reverse direction" }, "Rev");
      btnDirRow.addEventListener("click", () => { playSound("modeSwitch"); setDir(false, isRev); });
      btnDirCol.addEventListener("click", () => { playSound("modeSwitch"); setDir(true, isRev); });
      btnDirRev.addEventListener("click", () => { playSound("modeSwitch"); setDir(isCol, !isRev); });

      const curJustify = tw["justify-content"] || cs.justifyContent || "flex-start";
      const distOpts = [
        ["flex-start", "Start"],
        ["center", "Center"],
        ["flex-end", "End"],
        ["space-between", "Space Between"],
        ["space-around", "Space Around"],
        ["space-evenly", "Space Evenly"],
      ];
      const distSel = createCustomSelect({
        value: distOpts.some(([v]) => v === curJustify) ? curJustify : "flex-start",
        options: distOpts,
        width: "178px",
        ariaLabel: "Distribute",
        onChange: (val) => setTweakProp("justify-content", val, true),
      });

      const curAlign = tw["align-items"] || cs.alignItems || "stretch";
      const alignBar = h("div", { class: "dk-seg-group" }, [
        ["flex-start", "alignStart", "Start"],
        ["center", "alignMiddle", "Center"],
        ["flex-end", "alignEnd", "End"],
        ["stretch", null, "Stretch"],
      ].map(([v, ic, tip]) => {
        const b = h("button", { type: "button", class: "dk-seg-btn" + (curAlign === v ? " active" : ""), "data-tip": tip }, ic ? [iconEl(ic)] : "Stretch");
        b.addEventListener("click", () => { playSound("modeSwitch"); setTweakProp("align-items", v, true); renderSidebarProperties(); });
        return b;
      }));

      const curWrap = tw["flex-wrap"] || cs.flexWrap || "nowrap";
      const wrapSeg = h("div", { class: "dk-seg-group" }, [
        ["wrap", "Yes"],
        ["nowrap", "No"],
      ].map(([v, lbl]) => {
        const b = h("button", { type: "button", class: "dk-seg-btn" + ((v === "wrap" ? curWrap !== "nowrap" : curWrap === "nowrap") ? " active" : ""), "data-tip": `flex-wrap: ${v}` }, lbl);
        b.addEventListener("click", () => { playSound("modeSwitch"); setTweakProp("flex-wrap", v, true); renderSidebarProperties(); });
        return b;
      }));

      const btnGapLink = h("button", { type: "button", class: "dk-seg-btn" + (sbUiState.gapLinked ? " active" : ""), style: "width:24px;flex:none;", "data-tip": sbUiState.gapLinked ? "Unlink Row/Column Gap" : "Link Gap" }, sbUiState.gapLinked ? "∞" : "÷");
      btnGapLink.addEventListener("click", () => {
        sbUiState.gapLinked = !sbUiState.gapLinked;
        renderSidebarProperties();
      });

      const gapRows = [];
      const gapInitVal = (tw.gap && tw.gap.startsWith("var(")) ? tw.gap : (parseFloat(tw.gap || cs.gap) || 0);
      const rowGapInitVal = (tw["row-gap"] && tw["row-gap"].startsWith("var(")) ? tw["row-gap"] : (parseFloat(tw["row-gap"] || cs.rowGap) || 0);
      const colGapInitVal = (tw["column-gap"] && tw["column-gap"].startsWith("var(")) ? tw["column-gap"] : (parseFloat(tw["column-gap"] || cs.columnGap) || 0);
      if (sbUiState.gapLinked) {
        gapRows.push(
          h("div", { class: "dk-prop-row" }, [
            propLabel("Gap", "gap"),
            h("div", { class: "nd-row-ctrl-pair" }, [
              createStepper({ value: gapInitVal, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 160, tokens: siteTokens.spacing, onChange: (v) => setTweakProp("gap", v, true) }),
              btnGapLink,
            ]),
          ])
        );
      } else {
        gapRows.push(
          h("div", { class: "dk-prop-row" }, [
            propLabel("Row Gap", "row-gap"),
            h("div", { class: "nd-row-ctrl-pair" }, [
              createStepper({ value: rowGapInitVal, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 160, tokens: siteTokens.spacing, onChange: (v) => setTweakProp("row-gap", v, true) }),
              btnGapLink,
            ]),
          ]),
          h("div", { class: "dk-prop-row" }, [
            propLabel("Col Gap", "column-gap"),
            createStepper({ value: colGapInitVal, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 160, tokens: siteTokens.spacing, onChange: (v) => setTweakProp("column-gap", v, true) }),
          ])
        );
      }

      // Children Reorder List (pointer-event drag, NOT HTML5 DnD!)
      const kids = layoutCtx.children || [];
      let childrenSection = null;
      if (kids.length > 0) {
        const insertBar = h("div", { class: "nd-flex-insert-bar" });
        const listWrap = h("div", { class: "nd-flex-children-list" });
        listWrap.appendChild(insertBar);

        kids.forEach((childEl, idx) => {
          const grip = h("span", { class: "nd-flex-child-grip", "data-tip": "Drag to reorder" }, [iconEl("grip")]);
          const row = h("div", { class: "nd-flex-child-row" }, [
            grip,
            h("span", { class: "nd-flex-child-name" }, getFriendlyChildLabel(childEl)),
            h("span", { class: "nd-flex-child-ord" }, `#${idx + 1}`),
          ]);
          row.addEventListener("mouseenter", () => updateHoverVisual(childEl));
          row.addEventListener("mouseleave", hideHover);
          row.addEventListener("click", (e) => {
            if (e.target.closest(".nd-flex-child-grip")) return;
            playSound("modeSwitch");
            selectElementForInspection(childEl, false);
          });

          let listDrag = null;
          grip.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            e.stopPropagation();
            grip.setPointerCapture(e.pointerId);
            const rowEls = Array.from(listWrap.querySelectorAll(".nd-flex-child-row"));
            listDrag = {
              pointerId: e.pointerId,
              startY: e.clientY,
              moved: false,
              targetIdx: idx,
              rowEls,
              rects: rowEls.map((r) => r.getBoundingClientRect()),
            };
          });
          grip.addEventListener("pointermove", (e) => {
            if (!listDrag) return;
            if (!listDrag.moved && Math.abs(e.clientY - listDrag.startY) < 4) return;
            if (!listDrag.moved) {
              listDrag.moved = true;
              row.classList.add("is-dragging");
              insertBar.style.display = "block";
            }
            const listRect = listWrap.getBoundingClientRect();
            let ins = listDrag.rects.length;
            let barTop = listRect.height;
            for (let i = 0; i < listDrag.rects.length; i++) {
              const rr = listDrag.rects[i];
              if (e.clientY < rr.top + rr.height / 2) {
                ins = i;
                barTop = rr.top - listRect.top - 1;
                break;
              }
            }
            listDrag.targetIdx = ins > idx ? ins - 1 : ins;
            insertBar.style.top = `${Math.max(0, Math.round(barTop))}px`;
          });
          const finishListDrag = (commit) => {
            if (!listDrag) return;
            const d = listDrag;
            listDrag = null;
            row.classList.remove("is-dragging");
            insertBar.style.display = "none";
            if (commit && d.moved && d.targetIdx !== idx) {
              commitReorder(el, childEl, d.targetIdx);
            }
          };
          grip.addEventListener("pointerup", () => finishListDrag(true));
          grip.addEventListener("pointercancel", () => finishListDrag(false));

          listWrap.appendChild(row);
        });

        childrenSection = h("div", { class: "nd-field", style: "margin-top:4px" }, [
          h("span", { class: "dk-prop-label" }, `Children (${kids.length})`),
          listWrap,
        ]);
      }

      topLayoutBlocks.push(
        h("div", { class: "dk-folder" }, [
          h("div", { class: "dk-folder-head" }, "Layout (Flex Container)"),
          h("div", { class: "dk-prop-row" }, [propLabel("Direction", "flex-direction"), h("div", { class: "dk-seg-group" }, [btnDirRow, btnDirCol, btnDirRev])]),
          h("div", { class: "dk-prop-row" }, [propLabel("Distribute", "justify-content"), distSel]),
          h("div", { class: "dk-prop-row" }, [propLabel("Align", "align-items"), alignBar]),
          h("div", { class: "dk-prop-row" }, [propLabel("Wrap", "flex-wrap"), wrapSeg]),
          ...gapRows,
          childrenSection,
        ])
      );
    }

    if (layoutCtx.kind === "flex-child" || layoutCtx.kind === "both") {
      const mainProp = layoutCtx.axis && !layoutCtx.axis.mainIsX ? "height" : "width";
      const curFlex = tw.flex || cs.flex || "";
      const isFill = curFlex.startsWith("1 ");
      const isHug = (tw[mainProp] || cs[mainProp]) === "auto" && !isFill;
      const presetSeg = h("div", { class: "dk-seg-group" }, [
        ["fill", "Fill", isFill],
        ["hug", "Hug", isHug],
        ["fixed", "Fixed", !isFill && !isHug],
      ].map(([mode, lbl, active]) => {
        const b = h("button", { type: "button", class: "dk-seg-btn" + (active ? " active" : ""), "data-tip": `Flex item: ${lbl}` }, lbl);
        b.addEventListener("click", () => {
          playSound("modeSwitch");
          const px = mainProp === "width" ? el.getBoundingClientRect().width : el.getBoundingClientRect().height;
          const map = LC && LC.FLEX_PRESETS && LC.FLEX_PRESETS[mode]
            ? LC.FLEX_PRESETS[mode](mainProp, px)
            : (mode === "fill" ? { flex: "1 1 0%", [`min-${mainProp}`]: "0" } : mode === "hug" ? { flex: "0 0 auto", [mainProp]: "auto" } : { flex: "0 0 auto", [mainProp]: `${Math.round(px)}px` });
          Object.keys(map).forEach((k) => setTweakProp(k, map[k], true));
          renderSidebarProperties();
        });
        return b;
      }));

      const curAlignSelf = tw["align-self"] || cs.alignSelf || "auto";
      const alignSelfOpts = [
        ["auto", "Auto"],
        ["flex-start", "Start"],
        ["center", "Center"],
        ["flex-end", "End"],
        ["stretch", "Stretch"],
      ];
      const alignSelfSel = createCustomSelect({
        value: alignSelfOpts.some(([v]) => v === curAlignSelf) ? curAlignSelf : "auto",
        options: alignSelfOpts,
        width: "178px",
        ariaLabel: "Align Self",
        onChange: (val) => setTweakProp("align-self", val, true),
      });

      const sibIdx = layoutCtx.siblings.indexOf(el);
      const ordText = sibIdx !== -1 ? `#${sibIdx + 1} of ${layoutCtx.siblings.length}` : String(parseInt(cs.order, 10) || 0);
      const isHiddenPreview = hiddenPreviewEls.has(el);
      const btnMovePrev = h("button", { type: "button", class: "nd-sb-mini-btn", "data-tip": "Move Earlier ([)" }, [iconEl("moveLeft")]);
      const btnMoveNext = h("button", { type: "button", class: "nd-sb-mini-btn", "data-tip": "Move Later (])" }, [iconEl("moveRight")]);
      const btnDup = h("button", { type: "button", class: "nd-sb-mini-btn", "data-tip": "Duplicate (⇧D)" }, [iconEl("duplicate")]);
      const btnHide = h("button", { type: "button", class: "nd-sb-mini-btn" + (isHiddenPreview ? " is-active" : ""), "data-tip": isHiddenPreview ? "Show element" : "Hide element (display: none)" }, [iconEl(isHiddenPreview ? "eyeOff" : "eye")]);
      btnMovePrev.addEventListener("click", () => moveFlexChildByDelta(el, -1));
      btnMoveNext.addEventListener("click", () => moveFlexChildByDelta(el, 1));
      btnDup.addEventListener("click", () => duplicateElement(el, 1));
      btnHide.addEventListener("click", () => toggleHideElementPreview(el));

      topLayoutBlocks.push(
        h("div", { class: "dk-folder" }, [
          h("div", { class: "dk-folder-head" }, "Flex Child"),
          h("div", { class: "dk-prop-row" }, [propLabel("Size", ["flex", mainProp]), presetSeg]),
          h("div", { class: "dk-prop-row" }, [propLabel("Align Self", "align-self"), alignSelfSel]),
          h("div", { class: "dk-prop-row" }, [propLabel("Grow", "flex-grow"), createStepper({ value: parseFloat(tw["flex-grow"] || cs.flexGrow) || 0, unit: "", step: 1, min: 0, max: 12, onChange: (v) => setTweakProp("flex-grow", v, true) })]),
          h("div", { class: "dk-prop-row" }, [propLabel("Shrink", "flex-shrink"), createStepper({ value: parseFloat(tw["flex-shrink"] || cs.flexShrink) || 1, unit: "", step: 1, min: 0, max: 12, onChange: (v) => setTweakProp("flex-shrink", v, true) })]),
          h("div", { class: "dk-prop-row" }, [propLabel("Basis", "flex-basis"), createStepper({ value: tw["flex-basis"] || cs.flexBasis || "auto", unit: "px", units: ["px", "%", "auto"], step: 8, min: 0, max: 2000, allowAuto: true, onChange: (v) => setTweakProp("flex-basis", v, true) })]),
          h("div", { class: "dk-prop-row" }, [
            propLabel(`Order (${ordText})`, "order"),
            h("div", { class: "nd-inline-actions" }, [btnMovePrev, btnMoveNext, btnDup, btnHide]),
          ]),
        ])
      );
    }

    // 1. Typography Folder (shown first on text elements, or below on boxes)
    const buildTextFolder = () => {
      const twFontRaw = (tw["font-family"] || "").trim();
      const isTwFontVar = twFontRaw.startsWith("var(");
      const famRaw = twFontRaw.replace(/["']/g, "").split(",")[0].trim();
      const curFontVal = isTwFontVar ? twFontRaw : (GOOGLE_FONTS.includes(famRaw) ? famRaw : "");
      const fontSel = createFontPicker(curFontVal, (picked) => {
        const nextVal = !picked ? "" : (picked.startsWith("var(") ? picked : `"${picked}", sans-serif`);
        setTweakProp("font-family", nextVal, true);
        renderSidebarProperties();
      });

      const weightSel = createCustomSelect({
        value: tw["font-weight"] || "",
        options: ["", "300", "400", "500", "600", "700", "800", "900"].map((w) => [w, w || "Original"]),
        width: "178px",
        ariaLabel: "Font Weight",
        onChange: (val) => setTweakProp("font-weight", val, true),
      });

      const fsVal = (tw["font-size"] && tw["font-size"].startsWith("var(")) ? tw["font-size"] : (parseFloat(tw["font-size"] || cs.fontSize) || 16);
      const lhVal = parseFloat(tw["line-height"]) || (cs.lineHeight && cs.fontSize ? parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) : 1.4) || 1.4;
      const lsVal = parseFloat(tw["letter-spacing"] || cs.letterSpacing) || 0;

      const getColorTokenMatch = (rawVal, explicitVal) => {
        const exp = String(explicitVal || "").trim();
        if (exp.startsWith("var(") || exp.includes("gradient(")) return null;
        if (!FC || typeof FC.findClosestColorToken !== "function") return null;
        return FC.findClosestColorToken(rawVal, siteTokens.colors);
      };
      const formatColorTip = (baseLabel, match) => (match ? `${baseLabel} · Matches ${match.name}` : baseLabel);

      const textTokenMatch = getColorTokenMatch(tw.color || cs.color, tw.color);
      let contrastBadge = null;
      const syncContrastBadge = (fgColor) => {
        const effBg = getEffectiveBackgroundColor(el);
        const contrast = FC && typeof FC.contrastRatio === "function" ? FC.contrastRatio(fgColor, effBg) : null;
        if (!contrast) {
          if (contrastBadge && contrastBadge.parentNode) contrastBadge.remove();
          contrastBadge = null;
          return;
        }
        const levelCls = "is-" + contrast.level.toLowerCase();
        const tip = `WCAG Contrast ${contrast.label} (${fgColor} on ${effBg})`;
        if (!contrastBadge) {
          contrastBadge = h("span", {
            class: "nd-contrast-badge " + levelCls,
            "data-contrast-level": contrast.level,
            "data-tip": tip,
          }, contrast.label);
          colPicker.appendChild(contrastBadge);
        } else {
          contrastBadge.className = "nd-contrast-badge " + levelCls;
          contrastBadge.setAttribute("data-contrast-level", contrast.level);
          contrastBadge.setAttribute("data-tip", tip);
          contrastBadge.textContent = contrast.label;
        }
      };

      const colPicker = createColorTrigger(
        tw.color || cs.color,
        false,
        formatColorTip("Text Color", textTokenMatch),
        (c) => {
          setTweakProp("color", c);
          const liveCs = window.getComputedStyle(el);
          const liveFg = (liveCs && liveCs.color) || c;
          syncContrastBadge(liveFg);
          const liveMatch = getColorTokenMatch(c, c);
          colPicker.setAttribute("data-tip", formatColorTip("Text Color", liveMatch));
          if (liveMatch) colPicker.setAttribute("data-token-match", liveMatch.name);
          else colPicker.removeAttribute("data-token-match");
        }
      );
      colPicker.id = "nd-sb-color-btn";
      colPicker.classList.add("dk-color-btn");
      if (textTokenMatch) colPicker.setAttribute("data-token-match", textTokenMatch.name);
      syncContrastBadge(cs.color || tw.color);

      const curAlign = tw["text-align"] || cs.textAlign || "left";
      const alignSeg = h("div", { class: "dk-seg-group" }, [["left", "alignLeft"], ["center", "alignCenter"], ["right", "alignRight"], ["justify", "alignJustify"]].map(([a, ic]) => {
        const b = h("button", { type: "button", class: "dk-seg-btn" + (curAlign === a ? " active" : ""), "data-tip": a }, [iconEl(ic)]);
        b.addEventListener("click", () => { playSound("modeSwitch"); setTweakProp("text-align", a, true); renderSidebarProperties(); });
        return b;
      }));

      return h("div", { class: "dk-folder" }, [
        h("div", { class: "dk-folder-head" }, "Text"),
        h("div", { class: "dk-prop-row" }, [propLabel("Font", "font-family"), fontSel]),
        h("div", { class: "dk-prop-row" }, [propLabel("Weight", "font-weight"), weightSel]),
        h("div", { class: "dk-prop-row" }, [propLabel("Size", "font-size"), createStepper({ value: fsVal, unit: "px", step: 1, min: 8, max: 180, tokens: siteTokens.fontSizes, onChange: (v) => setTweakProp("font-size", v, true) })]),
        h("div", { class: "dk-prop-row" }, [propLabel("Line Height", "line-height"), createStepper({ value: lhVal, unit: "", step: 0.05, min: 0.8, max: 3, onChange: (v) => setTweakProp("line-height", v, true) })]),
        h("div", { class: "dk-prop-row" }, [propLabel("Tracking", "letter-spacing"), createStepper({ value: lsVal, unit: "px", step: 0.5, min: -10, max: 20, onChange: (v) => setTweakProp("letter-spacing", v, true) })]),
        h("div", { class: "dk-prop-row" }, [propLabel("Color", "color"), colPicker]),
        h("div", { class: "dk-prop-row" }, [propLabel("Align", "text-align"), alignSeg]),
      ]);
    };

    // 2. Size Folder (Steppers for Width & Height!)
    const rect = el.getBoundingClientRect();
    const wVal = tw.width ? tw.width : Math.round(rect.width);
    const hVal = tw.height ? tw.height : Math.round(rect.height);
    const sizeFolder = h("div", { class: "dk-folder" }, [
      h("div", { class: "dk-folder-head" }, "Size"),
      h("div", { class: "dk-prop-row" }, [propLabel("Width", "width"), createStepper({ value: wVal, unit: "px", units: ["px", "%", "rem", "auto"], step: 4, min: 0, max: 2400, allowAuto: true, onChange: (v) => setTweakProp("width", v, true) })]),
      h("div", { class: "dk-prop-row" }, [propLabel("Height", "height"), createStepper({ value: hVal, unit: "px", units: ["px", "%", "rem", "auto"], step: 4, min: 0, max: 2400, allowAuto: true, onChange: (v) => setTweakProp("height", v, true) })]),
    ]);

    // 3. Spacing Folder (Framer-style Padding [All | Per-Side] + Margin + Token Autofill)
    const padModeToggle = h("div", { class: "nd-perside-toggle" }, [
      (() => {
        const b = h("button", { type: "button", class: "nd-perside-btn" + (!sbUiState.padPerSide ? " active" : ""), "data-tip": "Uniform Padding" }, [iconEl("squareAll")]);
        b.addEventListener("click", () => { playSound("modeSwitch"); sbUiState.padPerSide = false; renderSidebarProperties(); });
        return b;
      })(),
      (() => {
        const b = h("button", { type: "button", class: "nd-perside-btn" + (sbUiState.padPerSide ? " active" : ""), "data-tip": "Per-Side Padding (T/R/B/L)" }, [iconEl("squarePerSide")]);
        b.addEventListener("click", () => { playSound("modeSwitch"); sbUiState.padPerSide = true; renderSidebarProperties(); });
        return b;
      })(),
    ]);

    const buildPerSideCell = (iconName, tipLabel, prop, fallback) => {
      const initNum = Math.round(parseFloat(tw[prop] || fallback) || 0);
      const inp = h("input", {
        type: "text",
        class: "nd-side-in",
        value: String(initNum),
        "aria-label": tipLabel,
        "data-tip": tipLabel,
      });
      const applyVal = (raw) => {
        const v = String(raw).trim();
        setTweakProp(prop, /^-?\d+(\.\d+)?$/.test(v) ? `${v}px` : v, true);
      };
      inp.addEventListener("change", () => applyVal(inp.value));
      inp.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          const step = e.shiftKey ? 8 : 1;
          const cur = parseFloat(inp.value) || 0;
          const next = Math.max(0, Math.round(cur + (e.key === "ArrowUp" ? step : -step)));
          inp.value = String(next);
          applyVal(next);
        }
      });
      const icSpan = h("span", { class: "nd-perside-ic", "data-tip": `${tipLabel} · Drag to scrub` }, [iconEl(iconName)]);
      icSpan.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        const startVal = parseFloat(inp.value) || 0;
        const onMove = (ev) => {
          const step = ev.shiftKey ? 4 : 1;
          const delta = Math.round((ev.clientX - startX) / 3) * step;
          const next = Math.max(0, Math.round(startVal + delta));
          inp.value = String(next);
          applyVal(next);
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
      return h("div", { class: "nd-perside-cell nd-side-cell" }, [icSpan, inp]);
    };

    const padSideGrid = sbUiState.padPerSide
      ? h("div", { class: "nd-perside-grid" }, [
          buildPerSideCell("sideLeft", "Padding Left", "padding-left", cs.paddingLeft),
          buildPerSideCell("sideTop", "Padding Top", "padding-top", cs.paddingTop),
          buildPerSideCell("sideRight", "Padding Right", "padding-right", cs.paddingRight),
          buildPerSideCell("sideBottom", "Padding Bottom", "padding-bottom", cs.paddingBottom),
        ])
      : null;

    const padInitVal = (tw.padding && tw.padding.startsWith("var(")) ? tw.padding : (parseFloat(tw.padding || cs.paddingTop) || 0);
    const nonFlexGapInitVal = (tw.gap && tw.gap.startsWith("var(")) ? tw.gap : (parseFloat(tw.gap || cs.gap) || 0);

    const layoutFolder = h("div", { class: "dk-folder" }, [
      h("div", { class: "dk-folder-head" }, "Spacing"),
      h("div", { class: "dk-prop-row" }, [
        propLabel("Padding", ["padding", "padding-top", "padding-right", "padding-bottom", "padding-left"]),
        h("div", { class: "nd-row-ctrl-pair" }, [
          sbUiState.padPerSide
            ? h("span", { class: "nd-row-ctrl-pair-hint" }, "L · T · R · B")
            : createStepper({ value: padInitVal, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 200, tokens: siteTokens.spacing, onChange: (v) => setTweakProp("padding", v, true) }),
          padModeToggle,
        ]),
      ]),
      padSideGrid,
      h("div", { class: "dk-prop-row" }, [propLabel("Margin H", "margin-inline"), createStepper({ value: parseFloat(tw["margin-inline"] || cs.marginLeft) || 0, unit: "px", units: ["px", "rem"], step: 2, min: -100, max: 200, onChange: (v) => setTweakProp("margin-inline", v, true) })]),
      h("div", { class: "dk-prop-row" }, [propLabel("Margin V", "margin-block"), createStepper({ value: parseFloat(tw["margin-block"] || cs.marginTop) || 0, unit: "px", units: ["px", "rem"], step: 2, min: -100, max: 200, onChange: (v) => setTweakProp("margin-block", v, true) })]),
      layoutCtx.kind !== "flex-container" && layoutCtx.kind !== "both"
        ? h("div", { class: "dk-prop-row" }, [propLabel("Gap", "gap"), createStepper({ value: nonFlexGapInitVal, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 120, tokens: siteTokens.spacing, onChange: (v) => setTweakProp("gap", v, true) })])
        : null,
    ]);

    // 4. Appearance Folder (Framer-style Radius [All | Per-Side], Unified Border Row, Fill, Elevation, Opacity)
    const radModeToggle = h("div", { class: "nd-perside-toggle" }, [
      (() => {
        const b = h("button", { type: "button", class: "nd-perside-btn" + (!sbUiState.radPerSide ? " active" : ""), "data-tip": "Uniform Radius" }, [iconEl("squareAll")]);
        b.addEventListener("click", () => { playSound("modeSwitch"); sbUiState.radPerSide = false; renderSidebarProperties(); });
        return b;
      })(),
      (() => {
        const b = h("button", { type: "button", class: "nd-perside-btn" + (sbUiState.radPerSide ? " active" : ""), "data-tip": "Per-Corner Radius (TL/TR/BR/BL)" }, [iconEl("squarePerSide")]);
        b.addEventListener("click", () => { playSound("modeSwitch"); sbUiState.radPerSide = true; renderSidebarProperties(); });
        return b;
      })(),
    ]);

    const radSideGrid = sbUiState.radPerSide
      ? h("div", { class: "nd-perside-grid" }, [
          buildPerSideCell("cornerTL", "Top-Left Radius", "border-top-left-radius", cs.borderTopLeftRadius),
          buildPerSideCell("cornerTR", "Top-Right Radius", "border-top-right-radius", cs.borderTopRightRadius),
          buildPerSideCell("cornerBL", "Bottom-Left Radius", "border-bottom-left-radius", cs.borderBottomLeftRadius),
          buildPerSideCell("cornerBR", "Bottom-Right Radius", "border-bottom-right-radius", cs.borderBottomRightRadius),
        ])
      : null;

    const curBw = parseFloat(tw["border-width"] || cs.borderTopWidth) || 0;
    const curBs = tw["border-style"] || cs.borderTopStyle || "none";
    const curBc = tw["border-color"] || cs.borderTopColor || "#E4E4E7";
    const borderActive = curBw > 0 && curBs !== "none";

    const borderSummaryBtn = h("button", { type: "button", class: "nd-border-summary", "data-tip": borderActive ? "Edit Border" : "Add Border" }, [
      h("span", { class: "nd-cp-dot" + (!borderActive ? " is-none" : ""), style: borderActive ? `background:${curBc}` : "" }),
      h("span", null, borderActive ? `${Math.round(curBw)}px ${curBs.charAt(0).toUpperCase() + curBs.slice(1)}` : "Add…"),
    ]);
    borderSummaryBtn.addEventListener("click", () => {
      playSound("modeSwitch");
      if (!borderActive && !sbUiState.borderExpanded) {
        setTweakProp("border-width", "1px", true);
        setTweakProp("border-style", "solid", true);
        if (!tw["border-color"]) setTweakProp("border-color", "#D4D4D8", true);
        sbUiState.borderExpanded = true;
      } else {
        sbUiState.borderExpanded = !sbUiState.borderExpanded;
      }
      renderSidebarProperties();
    });

    const getAppearTokenMatch = (rawVal, explicitVal) => {
      const exp = String(explicitVal || "").trim();
      if (exp.startsWith("var(") || exp.includes("gradient(")) return null;
      if (!FC || typeof FC.findClosestColorToken !== "function") return null;
      return FC.findClosestColorToken(rawVal, siteTokens.colors);
    };
    const formatAppearColorTip = (baseLabel, match) => (match ? `${baseLabel} · Matches ${match.name}` : baseLabel);

    const borderTokenMatch = getAppearTokenMatch(curBc, tw["border-color"]);
    const borderColPicker = createColorTrigger(curBc, false, formatAppearColorTip("Border Color", borderTokenMatch), (c) => {
      if ((tw["border-style"] || cs.borderTopStyle) === "none") setTweakProp("border-style", "solid", true);
      setTweakProp("border-color", c, true);
      const liveMatch = getAppearTokenMatch(c, c);
      borderColPicker.setAttribute("data-tip", formatAppearColorTip("Border Color", liveMatch));
      if (liveMatch) borderColPicker.setAttribute("data-token-match", liveMatch.name);
      else borderColPicker.removeAttribute("data-token-match");
    }, false);
    borderColPicker.id = "nd-sb-border-btn";
    borderColPicker.classList.add("dk-color-btn");
    if (borderTokenMatch) borderColPicker.setAttribute("data-token-match", borderTokenMatch.name);

    const borderStyleSel = createCustomSelect({
      value: ["solid", "dashed", "dotted", "none"].includes(curBs) ? curBs : "solid",
      options: ["solid", "dashed", "dotted", "none"].map((st) => [st, st.charAt(0).toUpperCase() + st.slice(1)]),
      width: "100%",
      ariaLabel: "Border Style",
      onChange: (val) => {
        setTweakProp("border-style", val, true);
        renderSidebarProperties();
      },
    });

    const borderExpandedPanel = sbUiState.borderExpanded
      ? h("div", { class: "nd-border-expanded" }, [
          h("div", { class: "dk-prop-row" }, [
            h("span", { class: "dk-prop-label" }, "Width"),
            createStepper({
              value: curBw,
              unit: "px",
              step: 1,
              min: 0,
              max: 24,
              onChange: (v) => {
                if (parseFloat(v) > 0 && (tw["border-style"] || cs.borderTopStyle) === "none") setTweakProp("border-style", "solid", true);
                setTweakProp("border-width", v, true);
              },
            }),
          ]),
          h("div", { class: "dk-prop-row" }, [h("span", { class: "dk-prop-label" }, "Style"), borderStyleSel]),
          h("div", { class: "dk-prop-row" }, [h("span", { class: "dk-prop-label" }, "Color"), borderColPicker]),
        ])
      : null;

    const rawFillColor = tw["background-color"] || cs.backgroundColor;
    const fillTokenMatch = getAppearTokenMatch(rawFillColor, tw.background || tw["background-color"]);
    const bgPicker = createColorTrigger(tw.background || tw["background-color"] || cs.backgroundColor, false, formatAppearColorTip("Fill Color", fillTokenMatch), (c) => {
      if (c.includes("gradient(")) {
        setTweakProp("background-color", "", true);
        setTweakProp("background", c, true);
      } else {
        setTweakProp("background", "", true);
        setTweakProp("background-color", c, true);
      }
      const liveMatch = getAppearTokenMatch(c, c);
      bgPicker.setAttribute("data-tip", formatAppearColorTip("Fill Color", liveMatch));
      if (liveMatch) bgPicker.setAttribute("data-token-match", liveMatch.name);
      else bgPicker.removeAttribute("data-token-match");
    }, true);
    bgPicker.id = "nd-sb-bg-btn";
    bgPicker.classList.add("dk-color-btn");
    if (fillTokenMatch) bgPicker.setAttribute("data-token-match", fillTokenMatch.name);

    const ELEV_PRESETS = [
      { label: "None", val: "none" },
      { label: "Sm", val: "0 1px 2px rgba(0,0,0,0.08), 0 1px 1px rgba(0,0,0,0.04)" },
      { label: "Md", val: "0 4px 12px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.06)" },
      { label: "Lg", val: "0 14px 32px rgba(0,0,0,0.20), 0 4px 10px rgba(0,0,0,0.08)" },
    ];
    const curShadow = tw["box-shadow"] || "";
    const elevSeg = h("div", { class: "nd-elev-seg" }, ELEV_PRESETS.map((ep) => {
      const b = h("button", { type: "button", class: "nd-elev-btn" + (curShadow === ep.val ? " active" : "") }, ep.label);
      b.addEventListener("click", () => {
        playSound("modeSwitch");
        setTweakProp("box-shadow", ep.val, true);
        renderSidebarProperties();
      });
      return b;
    }));

    const opPct = Math.round(parseFloat(tw.opacity || cs.opacity || 1) * 100);
    const customIn = h("input", { type: "text", class: "nd-mini-input", value: tw.__custom__ || "", placeholder: "e.g. backdrop-filter: blur(8px)" });
    customIn.addEventListener("change", () => setTweakProp("__custom__", customIn.value.trim(), true));

    const appearFolder = h("div", { class: "dk-folder" }, [
      h("div", { class: "dk-folder-head" }, "Appearance"),
      h("div", { class: "dk-prop-row" }, [
        propLabel("Radius", ["border-radius", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"]),
        h("div", { class: "nd-row-ctrl-pair" }, [
          sbUiState.radPerSide
            ? h("span", { class: "nd-row-ctrl-pair-hint" }, "TL · TR · BL · BR")
            : createStepper({ value: (tw["border-radius"] && tw["border-radius"].startsWith("var(")) ? tw["border-radius"] : (parseFloat(tw["border-radius"] || cs.borderRadius) || 0), unit: "px", units: ["px", "%", "rem"], step: 2, min: 0, max: 200, tokens: siteTokens.radius, onChange: (v) => setTweakProp("border-radius", v, true) }),
          radModeToggle,
        ]),
      ]),
      radSideGrid,
      h("div", { class: "dk-prop-row" }, [propLabel("Border", ["border-width", "border-style", "border-color"]), borderSummaryBtn]),
      borderExpandedPanel,
      h("div", { class: "dk-prop-row" }, [propLabel("Fill", ["background", "background-color"]), bgPicker]),
      h("div", { class: "dk-prop-row" }, [propLabel("Elevation", "box-shadow"), elevSeg]),
      createDialKitOpacitySlider(opPct, (v) => setTweakProp("opacity", v)),
      h("div", { class: "nd-field", style: "margin-top:4px" }, [
        propLabel("Custom CSS", "__custom__"),
        customIn,
      ]),
    ]);

    const stateInfo = scanElementPseudoStates(el);
    const activePreviewState = statePreview.el === el ? statePreview.activeState : "default";
    const STATE_LABELS = {
      default: "Default",
      hover: "Hover",
      focus: "Focus",
      "focus-visible": "Focus Ring",
      active: "Active",
      checked: "Checked",
      disabled: "Disabled",
    };
    const statesFolder =
      stateInfo.states.length > 0
        ? h("div", { class: "dk-folder", id: "nd-states-folder" }, [
            h("div", { class: "dk-folder-head" }, "States"),
            h("div", { class: "nd-states-seg", id: "nd-states-seg" }, ["default", ...stateInfo.states].map((st) => {
              const btn = h("button", {
                type: "button",
                class: "nd-states-btn" + (activePreviewState === st ? " active" : ""),
                "data-state": st,
              }, STATE_LABELS[st] || st);
              btn.addEventListener("click", () => {
                playSound("modeSwitch");
                applyElementStatePreview(el, st, stateInfo.declarations);
                renderSidebarProperties();
                if (focusedTargetEl === el && elCtxPill.classList.contains("open")) renderContextualPill(el);
              });
              return btn;
            })),
          ])
        : null;

    const blocks = isTxt
      ? [...topLayoutBlocks, buildTextFolder(), sizeFolder, layoutFolder, appearFolder]
      : [...topLayoutBlocks, sizeFolder, layoutFolder, appearFolder];
    if (statesFolder) blocks.push(statesFolder);
    elSbBodyProps.append(...blocks);
    elSbBodyProps.scrollTop = savedScroll;
    requestAnimationFrame(() => { if (elSbBodyProps) elSbBodyProps.scrollTop = savedScroll; });
  }

  function formatHtmlLines(rawHtml) {
    // Pretty-print HTML cleanly across indented lines
    const tokens = rawHtml.replace(/></g, ">\n<").split("\n");
    const out = [];
    let indent = 0;
    tokens.forEach((line) => {
      const t = line.trim();
      if (!t) return;
      if (/^<\//.test(t)) indent = Math.max(0, indent - 1);
      out.push("  ".repeat(indent) + t);
      if (/^<[a-z][^>]*[^\/]>$/i.test(t) && !/^<(img|input|br|hr|meta|link|path|circle|rect|line)/i.test(t) && !t.includes("</")) {
        indent = Math.min(6, indent + 1);
      }
    });
    return out;
  }

  function tokenizeHtmlLine(line) {
    const nodes = [];
    const re = /(<\/?[a-z0-9-]+)|(\s+[a-z0-9:-]+)(=)("[^"]*")|(\/?>)/gi;
    let last = 0;
    let m;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) nodes.push(document.createTextNode(line.slice(last, m.index)));
      if (m[1]) {
        nodes.push(h("span", { class: "tok-punct" }, m[1].startsWith("</") ? "</" : "<"));
        nodes.push(h("span", { class: "tok-tag" }, m[1].replace(/^<\/?/, "")));
      } else if (m[2]) {
        nodes.push(h("span", { class: "tok-attr" }, m[2]));
        nodes.push(h("span", { class: "tok-punct" }, m[3]));
        nodes.push(h("span", { class: "tok-str" }, m[4]));
      } else if (m[5]) {
        nodes.push(h("span", { class: "tok-punct" }, m[5]));
      }
      last = re.lastIndex;
    }
    if (last < line.length) nodes.push(document.createTextNode(line.slice(last)));
    return nodes;
  }

  function tokenizeCssLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return [document.createTextNode(" ")];
    if (trimmed.startsWith("/*") || trimmed.startsWith("//") || trimmed.startsWith("*")) {
      return [h("span", { class: "tok-comment" }, line)];
    }
    if (trimmed.startsWith("@")) {
      return [h("span", { class: "tok-attr" }, line)];
    }
    if (trimmed === "}" || trimmed === "{") {
      return [h("span", { class: "tok-punct" }, line)];
    }
    if (trimmed.endsWith("{")) {
      const idx = line.lastIndexOf("{");
      return [
        h("span", { class: "tok-tag" }, line.slice(0, idx)),
        h("span", { class: "tok-punct" }, "{"),
      ];
    }
    const colonIdx = line.indexOf(":");
    if (colonIdx !== -1 && !trimmed.startsWith(".") && !trimmed.startsWith("#") && !trimmed.startsWith("[")) {
      const propPart = line.slice(0, colonIdx);
      const valPart = line.slice(colonIdx + 1);
      const hasSemi = valPart.trimEnd().endsWith(";");
      const cleanVal = hasSemi ? valPart.trimEnd().slice(0, -1) : valPart;
      const nodes = [
        h("span", { class: "tok-prop" }, propPart),
        h("span", { class: "tok-punct" }, ":"),
        h("span", { class: "tok-val" }, cleanVal),
      ];
      if (hasSemi) nodes.push(h("span", { class: "tok-punct" }, ";"));
      return nodes;
    }
    return [h("span", { class: "tok-tag" }, line)];
  }

  function renderSidebarCode() {
    elSbBodyCode.replaceChildren();
    const el = tweakSession.el;
    if (!el) {
      elSbBodyCode.appendChild(h("div", { class: "nd-drawer-empty" }, "Select an element to inspect syntax-highlighted HTML & CSS."));
      return;
    }

    const bundle = extractStandaloneBundle(el);
    const meta = bundle.meta || {};
    const hasJs = Boolean(meta.hasInteractiveScript && bundle.script);
    if (state.codeFileTab === "js" && !hasJs) {
      state.codeFileTab = "html";
    }
    const activeFileTab = state.codeFileTab || "html";

    const comp = probeComponentInfo(el);
    const diff = buildCssDiffLines(el, currentTweaks(), null);

    // Build per-tab content
    const htmlHeaderLines = [];
    if (comp && comp.chain && comp.chain.length) htmlHeaderLines.push(`<!-- ${comp.framework}: ${comp.chain.join(" > ")} -->`);
    if (comp && comp.source) htmlHeaderLines.push(`<!-- Source: ${comp.source} -->`);
    htmlHeaderLines.push(`<!-- Element HTML (${getUniqueSelector(el)}) -->`);
    const htmlTabText = [htmlHeaderLines.join("\n"), bundle.html || getCleanOuterHtml(el)].filter(Boolean).join("\n");

    const cssHeaderParts = [];
    if (diff.length) {
      cssHeaderParts.push("/* Live CSS Tweaks */\n" + diff.join("\n"));
    }
    cssHeaderParts.push("/* Component CSS */\n" + (bundle.css || "/* No base styles extracted */"));
    const cssTabText = cssHeaderParts.join("\n\n");

    const statesTabText = bundle.statesCss
      ? bundle.statesCss
      : "/* No interactive pseudo-states, @starting-style, @container, or @keyframes matched this element. */";

    const tokensTabText = bundle.tokensCss
      ? bundle.tokensCss
      : "/* No CSS custom properties, @property, or @font-face rules referenced by this element. */";

    const jsTabText = bundle.script || "";

    const tabContents = {
      html: htmlTabText,
      css: cssTabText,
      states: statesTabText,
      tokens: tokensTabText,
      js: jsTabText,
    };

    const activeText = tabContents[activeFileTab] || "";
    const activeLines = activeText.split("\n");
    const codeRows = [];
    for (let i = 0; i < activeLines.length; i++) {
      const line = activeLines[i];
      let nodes;
      if (activeFileTab === "html") {
        nodes = line.trim().startsWith("<!--")
          ? [h("span", { class: "tok-comment" }, line)]
          : tokenizeHtmlLine(line);
      } else if (activeFileTab === "js") {
        nodes = [h("span", { class: "tok-val" }, line || " ")];
      } else {
        nodes = tokenizeCssLine(line);
      }
      codeRows.push(
        h("div", { class: "nd-vscode-line" }, [
          h("span", { class: "nd-vscode-ln" }, String(i + 1)),
          h("span", { class: "nd-vscode-code" }, nodes),
        ])
      );
    }

    // Zone 1: Identity & Calm Fidelity Status Row (#nd-code-fidelity-badge)
    const fidMode = meta.fidelityMode || "fidelity";
    const fidReasons = Array.isArray(meta.fidelityReasons) ? meta.fidelityReasons : [];
    const fidLabel = fidMode === "raster" ? "Raster" : fidMode === "approx" ? "Approx" : "Fidelity";
    const fidTip =
      fidMode === "raster"
        ? (fidReasons.length ? fidReasons.join("; ") : "Raster surface detected — use Capture for pixel-exact output")
        : fidMode === "approx"
        ? `Approx: ${fidReasons.join("; ")}`
        : "Fidelity: clean DOM + CSSOM standalone copy";
    const fidelityBadge = h(
      "span",
      {
        id: "nd-code-fidelity-badge",
        class: `nd-fidelity-badge is-${fidMode}`,
        "data-fidelity": fidMode,
        "data-tip": fidTip,
      },
      [
        h("span", { class: "nd-fidelity-dot", "aria-hidden": "true" }),
        h("span", null, fidLabel),
      ]
    );

    const shortSelector = getShortLabel(el);
    const identityRow = h("div", { class: "nd-code-id-row" }, [
      h("span", { class: "nd-code-selector", "data-tip": shortSelector }, shortSelector),
      fidelityBadge,
    ]);

    // Zone 2: Concentric Segmented File Switcher (#nd-code-file-tabs)
    const stateTotal = (meta.stateCount || 0) + (meta.keyframeCount || 0);
    const tabDefs = [
      { id: "html", label: "HTML", file: "component.html", count: 0 },
      { id: "css", label: "CSS", file: "styles.css", count: 0 },
      { id: "states", label: "States", file: "states.css", count: stateTotal },
      { id: "tokens", label: "Tokens", file: "tokens.css", count: (meta.missingVars && meta.missingVars.length) || 0 },
    ];
    if (hasJs) {
      tabDefs.push({ id: "js", label: "JS", file: "toggle.js", count: 0 });
    }

    const activeTabDef = tabDefs.find((t) => t.id === activeFileTab) || tabDefs[0];
    const activeFileName = activeTabDef ? activeTabDef.file : "component.html";

    const fileTabsStrip = h(
      "div",
      { class: "nd-code-file-tabs", id: "nd-code-file-tabs", role: "tablist" },
      tabDefs.map((t) => {
        const children = [h("span", null, t.label)];
        if (t.count > 0) {
          children.push(h("span", { class: "nd-code-ftab-count" }, String(t.count)));
        }
        const btn = h(
          "button",
          {
            type: "button",
            role: "tab",
            class: `nd-code-file-tab nd-code-ftab${activeFileTab === t.id ? " active" : ""}`,
            "aria-selected": activeFileTab === t.id ? "true" : "false",
            "data-file-tab": t.id,
            "data-tip": t.file,
          },
          children
        );
        btn.addEventListener("click", () => {
          if (state.codeFileTab === t.id) return;
          state.codeFileTab = t.id;
          renderSidebarCode();
        });
        return btn;
      })
    );

    // Zone 3: Inset Code Card with Integrated Action Toolbar
    const toolbarActions = [];
    if (findTargetSvg(el)) {
      const copySvgBtn = h(
        "button",
        {
          type: "button",
          id: "nd-copy-svg-btn",
          class: "nd-code-icon-btn",
          "aria-label": "Copy SVG",
          "data-tip": "Copy SVG",
        },
        [iconEl("vectorSvg")]
      );
      copySvgBtn.addEventListener("click", async () => {
        const svgStr = extractCleanSvg(el);
        if (!svgStr) return;
        await copyTextOnly(svgStr);
        playSound("copy");
        showToast("Copied clean SVG");
        copySvgBtn.replaceChildren(iconEl("check"));
        setTimeout(() => { copySvgBtn.replaceChildren(iconEl("vectorSvg")); }, 1200);
      });
      toolbarActions.push(copySvgBtn);
    }

    // Secondary action: Copy active file (retains .nd-vscode-copy class)
    const copyTabBtn = h(
      "button",
      {
        type: "button",
        id: "nd-code-copy-tab-btn",
        class: "nd-vscode-copy nd-code-btn-secondary",
        "data-tip": "Copy active file tab",
      },
      [iconEl("copy"), h("span", null, "Copy File")]
    );
    copyTabBtn.addEventListener("click", async () => {
      await copyTextOnly(activeText);
      playSound("copy");
      showToast(`Copied ${activeFileName}`);
      copyTabBtn.replaceChildren(iconEl("check"), h("span", null, "Copied"));
      setTimeout(() => { copyTabBtn.replaceChildren(iconEl("copy"), h("span", null, "Copy File")); }, 1200);
    });

    // Primary action: Copy full standalone component
    const copyAllBtn = h(
      "button",
      {
        type: "button",
        id: "nd-code-copy-all-btn",
        class: "nd-code-btn-primary",
        "data-tip": "Copy full standalone component",
      },
      [iconEl("layers"), h("span", null, "Copy Component")]
    );
    copyAllBtn.addEventListener("click", async () => {
      await copyTextOnly(bundle.combined || activeText);
      playSound("copy");
      showToast("Copied standalone component");
      copyAllBtn.replaceChildren(iconEl("check"), h("span", null, "Copied"));
      setTimeout(() => { copyAllBtn.replaceChildren(iconEl("layers"), h("span", null, "Copy Component")); }, 1200);
    });

    toolbarActions.push(copyTabBtn, copyAllBtn);

    const codeCard = h("div", { class: "nd-code-card nd-vscode" }, [
      h("div", { class: "nd-code-toolbar" }, [
        h("span", { class: "nd-code-filename", "data-tip": activeFileName }, activeFileName),
        h("div", { class: "nd-code-toolbar-actions" }, toolbarActions),
      ]),
      h("pre", { class: "nd-vscode-lines nd-code-pre" }, codeRows),
    ]);

    const viewer = h("div", { class: "nd-code-pane" }, [
      identityRow,
      fileTabsStrip,
      codeCard,
    ]);

    elSbBodyCode.appendChild(viewer);
  }

  function syncSidebarSideUi() {
    const isLeft = state.sidebarSide === "left";
    if (elSidebar) {
      elSidebar.classList.toggle("is-left", isLeft);
    }
    if (elSbSideBtn) {
      const label = isLeft ? "Move sidebar to right" : "Move sidebar to left";
      elSbSideBtn.setAttribute("data-tip", label);
      elSbSideBtn.setAttribute("aria-label", label);
      elSbSideBtn.replaceChildren(iconEl(isLeft ? "panelRight" : "panelLeft"));
    }
  }

  function repositionOpenSidebarPopups() {
    if (typeof repositionColorPicker === "function") repositionColorPicker();
    if (_activeSelectSession && typeof _activeSelectSession.reposition === "function" && elSelectMenu && elSelectMenu.classList.contains("open")) {
      _activeSelectSession.reposition();
    }
    if (_activeTokenSession && typeof _activeTokenSession.reposition === "function" && elTokenMenu && elTokenMenu.classList.contains("open")) {
      _activeTokenSession.reposition();
    }
    if (typeof _activeFontReposition === "function" && elFontMenu && elFontMenu.classList.contains("open")) {
      _activeFontReposition();
    }
  }

  function renderSidebar() {
    elSidebar.style.width = `${state.sidebarWidth}px`;
    elSidebar.classList.toggle("open", state.sidebarOpen);
    syncSidebarSideUi();
    elSbTabProps.classList.toggle("active", state.sidebarTab === "props");
    elSbTabCode.classList.toggle("active", state.sidebarTab === "code");
    elSbBodyProps.style.display = state.sidebarTab === "props" ? "flex" : "none";
    elSbBodyCode.style.display = state.sidebarTab === "code" ? "flex" : "none";

    const cnt = countActiveTweaks(currentTweaks());
    if (elSbStatus) elSbStatus.textContent = cnt === 1 ? "1 CSS tweak" : `${cnt} CSS tweaks`;
    if (elSbUndo) elSbUndo.disabled = tweakSession.index <= 0;
    if (elSbRedo) elSbRedo.disabled = tweakSession.index >= tweakSession.history.length - 1;
    if (elSbReset) elSbReset.disabled = cnt === 0;
    if (elSbResetAllBtn) elSbResetAllBtn.disabled = tweakedElementsSet.size === 0 && cnt === 0;

    if (state.sidebarOpen && tweakSession.el) {
      renderLayersTree(tweakSession.el);
      if (state.sidebarTab === "props") renderSidebarProperties();
      else renderSidebarCode();
    }
  }

  // Left-edge drag resize for DialKit Sidebar (260px - 440px)
  let sbResizing = false;
  elSbResize.addEventListener("pointerdown", (e) => {
    sbResizing = true;
    try { elSbResize.setPointerCapture(e.pointerId); } catch (_) {}
  });
  elSbResize.addEventListener("pointermove", (e) => {
    if (!sbResizing) return;
    const rawW = state.sidebarSide === "left" ? e.clientX - 16 : window.innerWidth - e.clientX - 12;
    const w = Math.max(260, Math.min(440, rawW));
    state.sidebarWidth = Math.round(w);
    elSidebar.style.width = `${state.sidebarWidth}px`;
  });
  elSbResize.addEventListener("pointerup", () => { sbResizing = false; });
  elSbResize.addEventListener("pointercancel", () => { sbResizing = false; });

  elSbTabProps.addEventListener("click", () => { state.sidebarTab = "props"; renderSidebar(); });
  elSbTabCode.addEventListener("click", () => { state.sidebarTab = "code"; renderSidebar(); });
  if (elSbUndo) elSbUndo.addEventListener("click", () => { undoTweak(); renderSidebar(); if (tweakSession.el) renderContextualPill(tweakSession.el); });
  if (elSbRedo) elSbRedo.addEventListener("click", () => { redoTweak(); renderSidebar(); if (tweakSession.el) renderContextualPill(tweakSession.el); });
  if (elSbReset) elSbReset.addEventListener("click", () => { resetTweaks(); renderSidebar(); if (tweakSession.el) renderContextualPill(tweakSession.el); });
  if (elSbSideBtn) {
    elSbSideBtn.addEventListener("click", () => {
      state.sidebarSide = state.sidebarSide === "left" ? "right" : "left";
      playSound("modeSwitch");
      syncSidebarSideUi();
      saveSession();
      broadcastToChildren();
      repositionOpenSidebarPopups();
      requestAnimationFrame(() => repositionOpenSidebarPopups());
    });
  }
  elSbClose.addEventListener("click", () => {
    playSound("orbClose");
    state.sidebarOpen = false;
    renderSidebar();
    if (tweakSession.el) renderContextualPill(tweakSession.el);
  });
  elSbCommentBtn.addEventListener("click", () => {
    playSound("modeSwitch");
    closeColorPicker();
    if (elPopover.classList.contains("open")) {
      elPopover.classList.remove("open");
    } else {
      openCommentBoxForFocused();
    }
  });
  elSbSaveBtn.addEventListener("click", () => {
    if (!tweakSession.el) return;
    if (!state.pendingTarget && !state.editingId) {
      state.pendingTarget = {
        el: tweakSession.el,
        selector: getUniqueSelector(tweakSession.el),
        summary: getElementSummary(tweakSession.el),
        selectedText: "",
      };
    }
    savePopover({ fromSidebarPin: true });
    renderSidebar();
  });

  function selectElementForInspection(el, openCommentDirectly = false) {
    if (!el || isOwnElement(el)) return;
    if (statePreview.el && statePreview.el !== el) clearStatePreview();
    closeAllFloatingPopups(false);
    const existingAnn = state.annotations.find((a) => a.el === el);
    focusedTargetEl = el;
    state.editingId = existingAnn ? existingAnn.id : null;
    state.pendingTarget = existingAnn
      ? null
      : {
          el,
          selector: getUniqueSelector(el),
          summary: getElementSummary(el),
          selectedText: "",
        };
    state.pendingIntent = existingAnn ? (existingAnn.intent || "") : "";
    elPopTextarea.value = existingAnn ? (existingAnn.comment || "") : "";
    syncIntentChips();
    startTweakSession(el, existingAnn && existingAnn.tweaks ? existingAnn.tweaks : (liveTweaksMap.get(el) || null));
    hideHover();

    if (openCommentDirectly) {
      openCommentBoxForFocused();
    } else {
      elPopover.classList.remove("open");
      renderContextualPill(el);
      if (state.sidebarOpen) renderSidebar();
    }
    elSelectedBox.classList.add("visible");
    updateSelectedRing();
    startSelectionRectTracker(el);
  }

  function syncOutputDetailSeg() {
    if (!elOutputDetailSeg) return;
    const cur = normalizeOutputDetail(state.outputDetail);
    elOutputDetailSeg.querySelectorAll("[data-detail]").forEach((btn) => {
      const active = btn.dataset.detail === cur;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  if (elOutputDetailSeg) {
    elOutputDetailSeg.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-detail]");
      if (!btn) return;
      const next = normalizeOutputDetail(btn.dataset.detail);
      if (state.outputDetail === next) return;
      state.outputDetail = next;
      playSound("modeSwitch");
      syncOutputDetailSeg();
      saveSession();
      showToast(`Output detail: ${next.charAt(0).toUpperCase() + next.slice(1)}`);
    });
    syncOutputDetailSeg();
  }

  function renderMultiSelectBoxes() {
    if (!elMultiLayer) return;
    state.multiSelectEls = (state.multiSelectEls || []).filter((el) => el && document.contains(el) && !isOwnElement(el));
    elMultiLayer.replaceChildren();
    state.multiSelectEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      const box = document.createElement("div");
      box.className = "nd-multi-box";
      box.style.left = `${Math.round(r.left)}px`;
      box.style.top = `${Math.round(r.top)}px`;
      box.style.width = `${Math.round(r.width)}px`;
      box.style.height = `${Math.round(r.height)}px`;
      elMultiLayer.appendChild(box);
    });
  }

  function clearMultiSelect() {
    state.multiSelectEls = [];
    renderMultiSelectBoxes();
  }

  function toggleMultiSelectElement(el) {
    if (!el || isOwnElement(el) || el === document.documentElement || el === document.body) return;
    const list = state.multiSelectEls || (state.multiSelectEls = []);
    const idx = list.indexOf(el);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(el);
    }
    renderMultiSelectBoxes();
    focusedTargetEl = list.length ? list[list.length - 1] : null;
    if (list.length >= 2) {
      showToast(`${list.length} elements selected — press C or click Comment to annotate together`);
    } else if (list.length === 1) {
      showToast("1 element selected — Cmd/Ctrl+Click more to group");
    } else {
      showToast("Multi-selection cleared");
    }
  }

  function openPopoverForMultiSelect() {
    state.multiSelectEls = (state.multiSelectEls || []).filter((el) => el && document.contains(el) && !isOwnElement(el));
    if (state.multiSelectEls.length < 2) return;
    const anchorEl = state.multiSelectEls[0];
    const anchorRect = anchorEl.getBoundingClientRect();
    const multiTargets = state.multiSelectEls.map((el) => {
      const sum = getElementSummary(el);
      const srcLoc = sum.sourceLocation || (sum.component && (sum.component.sourceLocation || sum.component.source)) || "";
      const compStr = sum.component && sum.component.chain && sum.component.chain.length
        ? `${sum.component.framework}: ${sum.component.chain.join(" > ")}`
        : "";
      return {
        humanLabel: sum.humanLabel || sum.shortLabel || getShortLabel(el),
        selector: getUniqueSelector(el),
        sourceLocation: srcLoc,
        component: compStr,
      };
    });
    const labelList = multiTargets.map((t) => t.humanLabel).join(" + ");
    const summary = {
      tag: "multi",
      shortLabel: `${multiTargets.length} elements`,
      humanLabel: labelList.length > 64 ? `${multiTargets.length} elements` : labelList,
      sourceLocation: "",
      keyAttrs: [],
      classes: [],
      text: multiTargets.map((t) => t.humanLabel).join(", "),
      htmlSnippet: "",
      jsSignals: [],
      rect: {
        x: Math.round(anchorRect.left + window.scrollX),
        y: Math.round(anchorRect.top + window.scrollY),
        width: Math.round(anchorRect.width),
        height: Math.round(anchorRect.height),
      },
      styles: null,
    };

    state.editingId = null;
    state.pendingIntent = "";
    syncIntentChips();
    state.optionsOpen = false;
    state.pendingTarget = {
      el: anchorEl,
      selector: multiTargets.map((t) => t.selector).join(", "),
      summary,
      multiTargets,
      selectedText: "",
    };

    elPopNum.textContent = String(state.nextNumber);
    elPopSelector.textContent = `${multiTargets.length} elements selected`;
    elPopDims.textContent = `${multiTargets.length} targets`;
    elPopComp.textContent = multiTargets.map((t) => t.humanLabel).join(" · ");
    elPopComp.style.display = "block";
    elPopCode.style.display = "none";
    elPopQuote.style.display = "none";

    elPopTextarea.value = "";
    elPopDelete.style.display = "none";
    elPopSave.textContent = "Add";

    focusedTargetEl = anchorEl;
    positionPopoverNear(anchorRect);
    elPopover.classList.add("open");
    hideHover();
    renderDockState();
    setTimeout(() => elPopTextarea.focus(), 10);
  }

  function openCommentBoxForFocused() {
    if (state.multiSelectEls && state.multiSelectEls.length >= 2) {
      openPopoverForMultiSelect();
      return;
    }
    const el = focusedTargetEl || tweakSession.el;
    if (!el) return;
    const existing = state.editingId ? state.annotations.find((a) => a.id === state.editingId) : null;
    const summary = existing ? existing.summary : (state.pendingTarget && state.pendingTarget.summary) || getElementSummary(el);
    const rect = el.getBoundingClientRect();

    elPopNum.textContent = String(existing ? existing.number : state.nextNumber);
    elPopSelector.textContent = summary.humanLabel || summary.shortLabel;
    elPopDims.textContent = `${summary.rect.width}×${summary.rect.height}`;

    const compStr = formatComponentBadge(summary.component);
    if (compStr) { elPopComp.textContent = compStr; elPopComp.style.display = "block"; } else { elPopComp.style.display = "none"; }
    if (summary.htmlSnippet) { elPopCode.textContent = summary.htmlSnippet; elPopCode.style.display = "block"; } else { elPopCode.style.display = "none"; }
    elPopQuote.style.display = "none";

    state.pendingIntent = existing ? (existing.intent || "") : "";
    syncIntentChips();
    elPopTextarea.value = existing ? existing.comment : "";
    elPopDelete.style.display = existing ? "inline-flex" : "none";
    elPopSave.textContent = existing ? "Update" : "Add";

    syncTweakMetaUI();
    positionPopoverNear(rect);
    elPopover.classList.add("open");
    setTimeout(() => elPopTextarea.focus(), 10);
  }


  const elPopDelete = $("nd-pop-delete");
  const elPopCancel = $("nd-pop-cancel");
  const elPopSave = $("nd-pop-save");
  const elShell = $("nd-shell");
  const elOrbPill = $("nd-orb-pill");
  const elOrbBadge = $("nd-orb-badge");
  const elOrbCollapsedCanvas = $("nd-orb-collapsed");
  const elOrbDockCanvas = $("nd-orb-dock");
  const elDrawer = $("nd-drawer");
  const elDrawerTitle = $("nd-drawer-title");
  const elDrawerCount = $("nd-drawer-count");
  const elDrawerClose = $("nd-drawer-close");
  const elVerifyBtn = $("nd-verify-btn");
  const elDrawerList = $("nd-drawer-list");
  const elDevDockBtn = $("nd-dev-dock-btn");
  const elDevBadge = $("nd-dev-badge");
  const elBar = $("nd-bar");
  const elSettingsBtn = $("nd-settings-btn");
  const elSettingsPop = $("nd-settings-pop");
  const elSettingsClose = $("nd-settings-close");
  const elSetThemeLight = $("nd-set-theme-light");
  const elSetThemeDark = $("nd-set-theme-dark");
  const elSetSoundSw = $("nd-set-sound-sw");
  const elSetVolRow = $("nd-setting-volume-row");
  const elSetVolSlider = $("nd-set-vol-slider");
  const elSetVolFill = $("nd-set-vol-fill");
  const elSetVolVal = $("nd-set-vol-val");
  const elSetDevSw = $("nd-set-dev-sw");
  const elSetPauseAnim = $("nd-set-pause-anim");
  const elSetAlwaysOn = $("nd-set-always-on");
  const elSetShortcuts = $("nd-set-shortcuts");
  const elDevPanel = $("nd-dev-panel");
  const elDevPanelHead = $("nd-dev-panel-head");
  const elDevTabErrors = $("nd-dev-tab-errors");
  const elDevTabNetwork = $("nd-dev-tab-network");
  const elDevCopyAll = $("nd-dev-copy-all");
  const elDevClearBtn = $("nd-dev-clear-btn");
  const elDevPanelClose = $("nd-dev-panel-close");
  const elDevSearchInput = $("nd-dev-search-input");
  const elDevPanelBody = $("nd-dev-panel-body");
  const elShotCard = $("nd-shot-card");
  const elShotThumb = $("nd-shot-thumb");
  const elShotDims = $("nd-shot-dims");
  const elShotCopyPng = $("nd-shot-copy-png");
  const elShotDownload = $("nd-shot-download");
  const elShotRemove = $("nd-shot-remove");
  const elDragHandle = $("nd-drag-handle");
  const elTabsPill = $("nd-tabs-pill");
  const elModeAnnotate = $("nd-mode-annotate");
  const elModeBrowse = $("nd-mode-browse");
  const elPinsToggle = $("nd-pins-toggle");
  const elPinsCount = $("nd-pins-count");
  const elShotBtn = $("nd-shot-btn");
  const elFreezeBtn = $("nd-freeze-btn");
  const elTip = $("nd-tip");
  const elCmdInput = $("nd-cmd-input");

  const elCollapseBtn = $("nd-collapse-btn");
  const elClearItem = $("nd-clear-item");
  const elCopyBtn = $("nd-copy-btn");
  const elCopySwap = $("nd-copy-swap");
  const elCopyLabel = $("nd-copy-label");
  const elStopBtn = $("nd-stop-btn");
  const elLightbox = $("nd-lightbox");
  const elLbImg = $("nd-lb-img");
  const elLbCopyPng = $("nd-lb-copy-png");
  const elLbDownload = $("nd-lb-download");
  const elLbClose = $("nd-lb-close");
  const elShortcutsModal = $("nd-shortcuts-modal");
  const elScOpen = $("nd-sc-open");
  const elScClose = $("nd-sc-close");
  const elToast = $("nd-toast");
  if (IS_CHILD_FRAME) elRoot.classList.add("is-child-frame");
  const elToastMsg = $("nd-toast-msg");

  // ---------------------------------------------------------------------------
  // Dotted Thinking Orb Engine (libraries.dev/orbs — pure Canvas 2D)
  // ---------------------------------------------------------------------------
  const ORB_POINTS = [];
  const GRID = 7;
  const HALF = (GRID - 1) / 2;
  for (let gx = 0; gx < GRID; gx++) {
    for (let gy = 0; gy < GRID; gy++) {
      const dx = (gx - HALF) / HALF;
      const dy = (gy - HALF) / HALF;
      const dist = Math.hypot(dx, dy);
      if (dist <= 1.04) {
        ORB_POINTS.push({ gx, gy, dist, angle: Math.atan2(dy, dx) });
      }
    }
  }

  let orbStart = performance.now();
  function drawDottedOrb(canvas, t) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const step = w / (GRID + 0.55);
    const isDark = state.theme === "dark";
    const baseColor =
      state.orbState === "copied"
        ? "#16A34A"
        : state.orbState === "capturing"
        ? "#FF5A1F"
        : isDark
        ? "#3B82F6"
        : "#2563EB";

    const speed =
      state.orbState === "copied" || state.orbState === "capturing"
        ? 5.4
        : state.mode === "annotate"
        ? 2.8
        : 1.35;

    for (let i = 0; i < ORB_POINTS.length; i++) {
      const p = ORB_POINTS[i];
      const wave = Math.sin(t * speed - p.dist * 3.4 + p.angle * 0.7);
      const norm = (wave + 1) * 0.5;
      const scale = 0.48 + 0.52 * norm;
      const alpha =
        state.mode === "annotate" || state.orbState !== "active"
          ? 0.42 + 0.58 * norm
          : 0.34 + 0.56 * norm;
      const px = cx + (p.gx - HALF) * step;
      const py = cy + (p.gy - HALF) * step;
      const sz = Math.max(2.2, step * 0.72 * scale);

      const isFocal =
        p.gx === 5 &&
        p.gy === 1 &&
        state.mode === "annotate" &&
        state.orbState === "active";
      ctx.fillStyle = isFocal ? "#FF5A1F" : baseColor;
      ctx.globalAlpha = isFocal ? 1 : alpha;
      ctx.fillRect(Math.round(px - sz / 2), Math.round(py - sz / 2), Math.round(sz), Math.round(sz));
    }
    ctx.globalAlpha = 1;
  }

  let orbRaf = null;
  let isOrbHoveredOrActive = false;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function drawStaticOrbs() {
    if (!state.active) return;
    if (state.collapsed) drawDottedOrb(elOrbCollapsedCanvas, 0.6);
    else drawDottedOrb(elOrbDockCanvas, 0.6);
  }

  function shouldAnimateOrb() {
    if (!state.active || state.pauseAnimations || prefersReducedMotion) return false;
    return isOrbHoveredOrActive || state.orbState === "copied" || state.orbState === "capturing";
  }

  function tickOrbs(now) {
    if (!state.active) {
      orbRaf = null;
      return;
    }
    if (!shouldAnimateOrb()) {
      drawStaticOrbs();
      orbRaf = null;
      return;
    }
    const t = (now - orbStart) / 1000;
    if (state.collapsed) drawDottedOrb(elOrbCollapsedCanvas, t);
    else drawDottedOrb(elOrbDockCanvas, t);
    orbRaf = requestAnimationFrame(tickOrbs);
  }

  function startOrbs() {
    if (!state.active) {
      if (orbRaf) {
        cancelAnimationFrame(orbRaf);
        orbRaf = null;
      }
      return;
    }
    if (!shouldAnimateOrb()) {
      if (orbRaf) {
        cancelAnimationFrame(orbRaf);
        orbRaf = null;
      }
      drawStaticOrbs();
      return;
    }
    if (!orbRaf) orbRaf = requestAnimationFrame(tickOrbs);
  }

  if (elOrbPill) {
    elOrbPill.addEventListener("pointerenter", () => {
      isOrbHoveredOrActive = true;
      startOrbs();
    });
    elOrbPill.addEventListener("pointerleave", () => {
      isOrbHoveredOrActive = false;
    });
  }
  if (elBar) {
    elBar.addEventListener("pointerenter", () => {
      isOrbHoveredOrActive = true;
      startOrbs();
    });
    elBar.addEventListener("pointerleave", () => {
      isOrbHoveredOrActive = false;
    });
  }

  // ---------------------------------------------------------------------------
  // transitions.dev Sliding Tab Pill + Shared Tooltip
  // ---------------------------------------------------------------------------
  function syncTabsPill() {
    const activeTab = state.mode === "annotate" ? elModeAnnotate : elModeBrowse;
    if (!activeTab || state.collapsed) return;
    elTabsPill.style.width = `${activeTab.offsetWidth}px`;
    elTabsPill.style.transform = `translateX(${activeTab.offsetLeft - 2}px)`;
  }

  // Linear-style Smart Tooltip Delay: 480ms initial hover, 0ms instant glide to sibling buttons, 260ms cooldown
  let activeTipTarget = null;
  let tipWarm = false;
  let tipShowTimer = null;
  let tipCoolTimer = null;

  function renderTipNow(trigger) {
    const label = trigger.getAttribute("data-tip");
    if (!label) return;
    const kbd = trigger.getAttribute("data-kbd");
    elTip.replaceChildren(
      h("span", null, label),
      ...(kbd ? [h("kbd", { class: "nd-kbd" }, kbd)] : [])
    );
    const r = trigger.getBoundingClientRect();
    const tipW = elTip.offsetWidth || Math.max(84, label.length * 6.8 + 24);
    const triggerCenter = r.left + r.width / 2;
    const left = Math.max(8, Math.min(window.innerWidth - tipW - 8, triggerCenter - tipW / 2));
    const arrowX = Math.max(12, Math.min(tipW - 12, triggerCenter - left));
    const top = Math.max(42, r.top - 10);
    elTip.style.left = `${Math.round(left)}px`;
    elTip.style.top = `${Math.round(top)}px`;
    elTip.style.setProperty("--nd-tip-arrow-x", `${Math.round(arrowX)}px`);
    elTip.dataset.show = "true";
    tipWarm = true;
  }

  function scheduleCustomTip(trigger) {
    clearTimeout(tipShowTimer);
    clearTimeout(tipCoolTimer);
    activeTipTarget = trigger;
    if (tipWarm) {
      renderTipNow(trigger);
    } else {
      tipShowTimer = setTimeout(() => {
        if (activeTipTarget === trigger) renderTipNow(trigger);
      }, 480);
    }
  }

  function hideCustomTip(immediateCool = false) {
    clearTimeout(tipShowTimer);
    activeTipTarget = null;
    elTip.dataset.show = "false";
    clearTimeout(tipCoolTimer);
    if (immediateCool) {
      tipWarm = false;
    } else {
      tipCoolTimer = setTimeout(() => { tipWarm = false; }, 260);
    }
  }

  elRoot.addEventListener("pointerover", (e) => {
    const trigger = e.target && e.target.closest ? e.target.closest("[data-tip]") : null;
    if (trigger) {
      if (trigger !== activeTipTarget) scheduleCustomTip(trigger);
    } else if (activeTipTarget) {
      hideCustomTip(false);
    }
  });

  elRoot.addEventListener("pointerout", (e) => {
    if (!activeTipTarget) return;
    const related = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-tip]") : null;
    if (related !== activeTipTarget) hideCustomTip(false);
  });

  elRoot.addEventListener("pointerdown", (e) => {
    hideCustomTip(true);
    const inSelectMenu = elSelectMenu && elSelectMenu.contains(e.target);
    if (elSelectMenu && elSelectMenu.classList.contains("open") && !inSelectMenu && !(e.target.closest && e.target.closest(".nd-select-trigger"))) {
      closeSelectMenu();
    }
    if (elCaptureMenu && elCaptureMenu.classList.contains("open") && !elCaptureMenu.contains(e.target) && !(e.target.closest && e.target.closest("#nd-shot-btn"))) {
      closeCaptureMenu();
    }
    if (cpState.open && !elCpPop.contains(e.target) && !inSelectMenu && !(e.target.closest && e.target.closest(".nd-cp-trigger"))) {
      closeColorPicker();
    }
  });


  function relayToTop(payload) {
    if (!IS_CHILD_FRAME) return;
    if (api && api.runtime && api.runtime.sendMessage) {
      try {
        const p = api.runtime.sendMessage({ type: "NUDGE_RELAY_TO_TOP", payload });
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }
  }

  function broadcastToChildren() {
    if (IS_CHILD_FRAME) return;
    if (api && api.runtime && api.runtime.sendMessage) {
      const pinMap = {};
      state.annotations.forEach((a) => {
        pinMap[a.id] = a.number;
      });
      try {
        const p = api.runtime.sendMessage({
          type: "NUDGE_RELAY_TO_CHILDREN",
          payload: {
            action: "SYNC_STATE",
            active: state.active,
            mode: state.mode,
            theme: state.theme,
            soundEnabled: state.soundEnabled,
            soundVolume: state.soundVolume,
            sidebarSide: state.sidebarSide,
            frozen: state.frozen,
            commentMode: state.commentMode,
            devMode: state.devMode,
            pinMap,
          },
        });
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }
  }

  // ---------------------------------------------------------------------------
  // Helpers & UI Rendering
  // ---------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    elToastMsg.textContent = message;
    elToast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.remove("visible"), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getShellClampSize() {
    if (state.collapsed && elOrbPill) {
      const orbRect = elOrbPill.getBoundingClientRect();
      return {
        width: elOrbPill.offsetWidth || (orbRect && orbRect.width) || 46,
        height: elOrbPill.offsetHeight || (orbRect && orbRect.height) || 46,
      };
    }
    const shellRect = elShell.getBoundingClientRect();
    return {
      width: elShell.offsetWidth || (shellRect && shellRect.width) || 46,
      height: elShell.offsetHeight || (shellRect && shellRect.height) || 46,
    };
  }

  function clampShellPosition() {
    if (!elShell.classList.contains("is-dragged")) return;
    const { width, height } = getShellClampSize();
    const fallbackRect =
      state.collapsed && elOrbPill
        ? elOrbPill.getBoundingClientRect()
        : elShell.getBoundingClientRect();
    const curLeft = parseFloat(elShell.style.left);
    const curTop = parseFloat(elShell.style.top);
    const left = Number.isFinite(curLeft) ? curLeft : fallbackRect.left;
    const top = Number.isFinite(curTop) ? curTop : fallbackRect.top;
    const maxX = Math.max(8, window.innerWidth - width - 8);
    const maxY = Math.max(8, window.innerHeight - height - 8);
    elShell.style.left = `${Math.round(Math.max(8, Math.min(maxX, left)))}px`;
    elShell.style.top = `${Math.round(Math.max(8, Math.min(maxY, top)))}px`;
  }


  function parseRgb(str) {
    if (!str) return null;
    const m = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    const a = m[4] !== undefined ? parseFloat(m[4]) : 1;
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a };
  }

  function getEffectiveBgRgb(el) {
    let curr = el;
    let steps = 0;
    while (curr && curr.nodeType === 1 && steps < 8) {
      const cs = window.getComputedStyle(curr);
      const rgb = cs ? parseRgb(cs.backgroundColor) : null;
      if (rgb && rgb.a > 0.25) return rgb;
      curr = curr.parentElement;
      steps++;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  }

  function getAdaptiveHighlight(el) {
    const bg = getEffectiveBgRgb(el);
    // Distance from our Cobalt Blue #2563EB (37, 99, 235)
    const distBlue = Math.hypot(bg.r - 37, bg.g - 99, bg.b - 235);
    // If element or its background is already blue-ish, flip to crisp pure white + dark hairline!
    if (distBlue < 125) {
      return {
        border: "#FFFFFF",
        fill: "rgba(255, 255, 255, 0.14)",
        halo: "0 0 0 1.5px rgba(10, 10, 13, 0.55)",
      };
    }
    return {
      border: "#2563EB",
      fill: "rgba(37, 99, 235, 0.08)",
      halo: "0 0 0 1px rgba(255, 255, 255, 0.55)",
    };
  }

  let focusedTargetEl = null;
  function updateSelectedRing() {
    if (!focusedTargetEl || !document.contains(focusedTargetEl) || (!elPopover.classList.contains("open") && !elCtxPill.classList.contains("open") && !state.sidebarOpen)) {
      elSelectedBox.classList.remove("visible");
      return;
    }
    const rect = focusedTargetEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      elSelectedBox.classList.remove("visible");
      return;
    }
    const palette = getAdaptiveHighlight(focusedTargetEl);
    elSelectedBox.style.transform = `translate3d(${rect.left - 2}px, ${rect.top - 2}px, 0)`;
    elSelectedBox.style.width = `${rect.width + 4}px`;
    elSelectedBox.style.height = `${rect.height + 4}px`;
    elSelectedBox.style.borderColor = palette.border;
    elSelectedBox.style.backgroundColor = palette.fill;
    elSelectedBox.style.boxShadow = palette.halo;
    elSelectedBox.classList.add("visible");
    if (elCanvasGrip) {
      const ctx = getLayoutContext(focusedTargetEl);
      const showGrip =
        (ctx.kind === "flex-child" || ctx.kind === "both") &&
        ctx.siblings.length > 1 &&
        ctx.reasons.length === 0;
      elCanvasGrip.classList.toggle("visible", showGrip);
    }
  }

  // v11.9: Battery-friendly layout-shift rect tracker (ResizeObserver + scroll + 120ms lightweight check)
  let _rectTrackerTimer = 0;
  let _rectResizeObs = null;
  let _lastTrackedRect = null;

  function stopSelectionRectTracker() {
    if (_rectTrackerTimer) {
      clearInterval(_rectTrackerTimer);
      _rectTrackerTimer = 0;
    }
    _lastTrackedRect = null;
    if (_rectResizeObs) {
      try { _rectResizeObs.disconnect(); } catch (_) {}
      _rectResizeObs = null;
    }
  }

  function syncFocusedElementRect(force = false) {
    if (
      !state.active ||
      !focusedTargetEl ||
      !focusedTargetEl.isConnected ||
      (!elSelectedBox.classList.contains("visible") && !elCtxPill.classList.contains("open") && !state.sidebarOpen)
    ) {
      stopSelectionRectTracker();
      return false;
    }
    const r = focusedTargetEl.getBoundingClientRect();
    const prev = _lastTrackedRect;
    const changed =
      force ||
      !prev ||
      Math.abs(r.left - prev.left) >= 0.5 ||
      Math.abs(r.top - prev.top) >= 0.5 ||
      Math.abs(r.width - prev.width) >= 0.5 ||
      Math.abs(r.height - prev.height) >= 0.5;
    if (changed) {
      _lastTrackedRect = { left: r.left, top: r.top, width: r.width, height: r.height };
      updateSelectedRing();
      if (elCtxPill.classList.contains("open")) {
        positionCtxPillNear(r);
      }
      if (elPopover.classList.contains("open")) {
        positionPopoverNear(r);
      }
      if (state.annotations.length > 0) {
        renderPins();
      }
    }
    return true;
  }

  function startSelectionRectTracker(el) {
    stopSelectionRectTracker();
    if (!el || !state.active || !el.isConnected) return;
    try {
      const r = el.getBoundingClientRect();
      _lastTrackedRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    } catch (_) {
      _lastTrackedRect = null;
    }
    if (typeof ResizeObserver !== "undefined") {
      try {
        _rectResizeObs = new ResizeObserver(() => {
          syncFocusedElementRect(false);
        });
        _rectResizeObs.observe(el);
        if (document.body && document.body !== el) {
          _rectResizeObs.observe(document.body);
        }
      } catch (_) {}
    }
    _rectTrackerTimer = setInterval(() => {
      if (document.hidden) return;
      syncFocusedElementRect(false);
    }, 120);
  }

  // ---------------------------------------------------------------------------
  // v10.0: On-Canvas Flex Drag Grip Controller (Pointer Capture + rAF + Auto-Scroll)
  // ---------------------------------------------------------------------------
  const canvasDragState = {
    active: false,
    pending: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    offX: 0,
    offY: 0,
    el: null,
    container: null,
    axis: null,
    remainingRects: [],
    insertIndex: 0,
    rafId: 0,
    lastX: 0,
    lastY: 0,
  };

  function cancelCanvasDrag() {
    if (canvasDragState.rafId) cancelAnimationFrame(canvasDragState.rafId);
    canvasDragState.active = false;
    canvasDragState.pending = false;
    canvasDragState.pointerId = null;
    canvasDragState.el = null;
    canvasDragState.container = null;
    canvasDragState.rafId = 0;
    if (elDragGhost) elDragGhost.style.display = "none";
    if (elDragDim) elDragDim.style.display = "none";
    if (elDragLine) elDragLine.style.display = "none";
  }

  function positionCanvasInsertLine(rects, index, axis) {
    if (!elDragLine || !rects || rects.length === 0) return;
    const mainIsX = axis ? Boolean(axis.mainIsX) : true;
    const mainSign = axis && axis.mainSign === -1 ? -1 : 1;
    const clamped = Math.max(0, Math.min(rects.length, index));
    let x = 0, y = 0, w = 2, hgt = 2;

    if (mainIsX) {
      const ref = clamped < rects.length ? rects[clamped] : rects[rects.length - 1];
      const before = clamped < rects.length;
      if (mainSign === 1) {
        x = before ? ref.left - 2 : ref.left + ref.width + 1;
      } else {
        x = before ? ref.left + ref.width + 1 : ref.left - 2;
      }
      y = ref.top;
      w = 2;
      hgt = Math.max(16, ref.height);
    } else {
      const ref = clamped < rects.length ? rects[clamped] : rects[rects.length - 1];
      const before = clamped < rects.length;
      if (mainSign === 1) {
        y = before ? ref.top - 2 : ref.top + ref.height + 1;
      } else {
        y = before ? ref.top + ref.height + 1 : ref.top - 2;
      }
      x = ref.left;
      w = Math.max(16, ref.width);
      hgt = 2;
    }

    elDragLine.style.left = `${Math.round(x)}px`;
    elDragLine.style.top = `${Math.round(y)}px`;
    elDragLine.style.width = `${Math.round(w)}px`;
    elDragLine.style.height = `${Math.round(hgt)}px`;
    elDragLine.style.display = "block";
  }

  function updateCanvasDragFrame() {
    canvasDragState.rafId = 0;
    if (!canvasDragState.active || !canvasDragState.el) return;
    const { lastX, lastY, offX, offY, el, remainingRects, axis } = canvasDragState;
    const origRect = el.getBoundingClientRect();

    // Auto-scroll near viewport edges (40px margin)
    const edge = 40;
    if (lastY < edge) window.scrollBy(0, -10);
    else if (lastY > window.innerHeight - edge) window.scrollBy(0, 10);
    if (lastX < edge) window.scrollBy(-10, 0);
    else if (lastX > window.innerWidth - edge) window.scrollBy(10, 0);

    elDragGhost.style.left = `${Math.round(lastX - offX)}px`;
    elDragGhost.style.top = `${Math.round(lastY - offY)}px`;
    elDragGhost.style.width = `${Math.round(origRect.width)}px`;
    elDragGhost.style.height = `${Math.round(origRect.height)}px`;
    elDragGhost.style.display = "block";

    elDragDim.style.left = `${Math.round(origRect.left)}px`;
    elDragDim.style.top = `${Math.round(origRect.top)}px`;
    elDragDim.style.width = `${Math.round(origRect.width)}px`;
    elDragDim.style.height = `${Math.round(origRect.height)}px`;
    elDragDim.style.display = "block";

    const res = LC && typeof LC.computeInsertIndex === "function"
      ? LC.computeInsertIndex({ rects: remainingRects, pointer: { x: lastX, y: lastY }, axis })
      : { index: 0, lineIndex: 0 };
    canvasDragState.insertIndex = res.index;
    positionCanvasInsertLine(remainingRects, res.index, axis);
  }

  if (elCanvasGrip) {
    elCanvasGrip.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !focusedTargetEl) return;
      const ctx = getLayoutContext(focusedTargetEl);
      if ((ctx.kind !== "flex-child" && ctx.kind !== "both") || ctx.siblings.length < 2 || ctx.reasons.length > 0) return;
      e.preventDefault();
      e.stopPropagation();
      elCanvasGrip.setPointerCapture(e.pointerId);
      const r = focusedTargetEl.getBoundingClientRect();
      const rem = ctx.siblings
        .filter((s) => s !== focusedTargetEl)
        .map((s, idx) => {
          const sr = s.getBoundingClientRect();
          return { id: String(idx), left: sr.left, top: sr.top, width: sr.width, height: sr.height };
        });
      canvasDragState.pending = true;
      canvasDragState.active = false;
      canvasDragState.pointerId = e.pointerId;
      canvasDragState.startX = e.clientX;
      canvasDragState.startY = e.clientY;
      canvasDragState.lastX = e.clientX;
      canvasDragState.lastY = e.clientY;
      canvasDragState.offX = e.clientX - r.left;
      canvasDragState.offY = e.clientY - r.top;
      canvasDragState.el = focusedTargetEl;
      canvasDragState.container = ctx.parentContainer;
      canvasDragState.axis = ctx.axis;
      canvasDragState.remainingRects = rem;
      canvasDragState.insertIndex = ctx.siblings.indexOf(focusedTargetEl);
    });

    elCanvasGrip.addEventListener("pointermove", (e) => {
      if (!canvasDragState.pending && !canvasDragState.active) return;
      canvasDragState.lastX = e.clientX;
      canvasDragState.lastY = e.clientY;
      if (canvasDragState.pending) {
        const dist = Math.hypot(e.clientX - canvasDragState.startX, e.clientY - canvasDragState.startY);
        if (dist < 4) return;
        canvasDragState.pending = false;
        canvasDragState.active = true;
        hideHover();
      }
      if (!canvasDragState.rafId) {
        canvasDragState.rafId = requestAnimationFrame(updateCanvasDragFrame);
      }
    });

    elCanvasGrip.addEventListener("pointerup", () => {
      if (!canvasDragState.pending && !canvasDragState.active) return;
      const wasActive = canvasDragState.active;
      const { container, el: movedEl, insertIndex } = canvasDragState;
      cancelCanvasDrag();
      if (wasActive && container && movedEl) {
        commitReorder(container, movedEl, insertIndex);
      }
    });

    elCanvasGrip.addEventListener("pointercancel", () => cancelCanvasDrag());
  }
  window.addEventListener("blur", () => {
    if (canvasDragState.active || canvasDragState.pending) cancelCanvasDrag();
  });

  function hideHover() {
    state.hoveredEl = null;
    elHoverBox.classList.remove("visible");
    elHoverLabel.classList.remove("visible");
  }

  function updateHoverVisual(target) {
    if (!target || isOwnElement(target) || target === document.documentElement || target === document.body) {
      hideHover();
      return;
    }
    const rect = target.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      hideHover();
      return;
    }

    const hPal = getAdaptiveHighlight(target);
    elHoverBox.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
    elHoverBox.style.width = `${rect.width}px`;
    elHoverBox.style.height = `${rect.height}px`;
    elHoverBox.style.borderColor = hPal.border;
    elHoverBox.style.boxShadow = hPal.halo;
    elHoverBox.classList.add("visible");

    const label = getHumanElementLabel(target) || getShortLabel(target);
    const hoverComp = probeComponentInfo(target);
    const hoverSrc = getElementSourceLocation(target, hoverComp);
    const badgeNodes = [h("span", null, label)];
    if (hoverSrc) {
      badgeNodes.push(h("span", { class: "nd-hover-source" }, `Source: ${hoverSrc}`));
    }
    badgeNodes.push(h("span", { class: "nd-hover-dims" }, `${Math.round(rect.width)}×${Math.round(rect.height)}`));
    elHoverLabel.replaceChildren(...badgeNodes);

    const labelTop = rect.top > 36 ? rect.top - 32 : Math.min(window.innerHeight - 34, rect.bottom + 6);
    const labelLeft = Math.max(8, Math.min(rect.left, window.innerWidth - 280));
    elHoverLabel.style.left = `${labelLeft}px`;
    elHoverLabel.style.top = `${labelTop}px`;
    elHoverLabel.classList.add("visible");
  }

  function positionPopoverNear(rect) {
    const popW = 356;
    const popH = 264;
    const pad = 12;

    let left = rect.right + 12;
    if (left + popW > window.innerWidth - pad) left = rect.left - popW - 12;
    if (left < pad) left = Math.max(pad, Math.min(rect.left, window.innerWidth - popW - pad));

    let top = rect.top;
    if (top + popH > window.innerHeight - 100) top = Math.max(pad, window.innerHeight - popH - 100);
    if (top < pad) top = pad;

    elPopover.style.left = `${Math.round(left)}px`;
    elPopover.style.top = `${Math.round(top)}px`;
  }


  function syncIntentChips() {
    elIntents.querySelectorAll(".nd-intent-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.intent === state.pendingIntent);
    });
    if (state.pendingIntent === "Remove") {
      elPopTextarea.placeholder = "Optional: specify what to remove, or click Add directly";
    } else {
      elPopTextarea.placeholder = "Add a comment for your agent... (Enter to add)";
    }
  }

  elIntents.addEventListener("click", (e) => {
    const chip = e.target.closest(".nd-intent-chip");
    if (!chip) return;
    const val = chip.dataset.intent;
    state.pendingIntent = state.pendingIntent === val ? "" : val;
    playSound("modeSwitch");
    syncIntentChips();
  });


  function formatComponentBadge(comp) {
    if (!comp) return "";
    const chain = comp.chain && comp.chain.length ? comp.chain.join(" › ") : "";
    const parts = [comp.framework, chain, comp.sourceLocation || comp.source].filter(Boolean);
    return parts.join(" · ");
  }

  function openPopoverForRegion(rect) {
    // Find up to 5 meaningful elements intersecting the dragged region
    const insideLabels = [];
    const seen = new Set();
    const candidates = document.querySelectorAll("button, a, h1, h2, h3, p, input, img, article, section, div");
    for (let i = 0; i < candidates.length && insideLabels.length < 6; i++) {
      const el = candidates[i];
      if (isOwnElement(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 12 || r.height < 12 || r.width > rect.width * 1.4) continue;
      const overlap =
        r.left < rect.right && r.right > rect.left && r.top < rect.bottom && r.bottom > rect.top;
      if (overlap) {
        const lbl = getShortLabel(el);
        if (!seen.has(lbl)) {
          seen.add(lbl);
          insideLabels.push(lbl);
        }
      }
    }

    const docRect = {
      x: Math.round(rect.left + window.scrollX),
      y: Math.round(rect.top + window.scrollY),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    };

    state.editingId = null;
    state.pendingIntent = "";
    syncIntentChips();
    startTweakSession(null, null);
    focusedTargetEl = null;
    elSelectedBox.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
    elSelectedBox.style.width = `${rect.width}px`;
    elSelectedBox.style.height = `${rect.height}px`;
    elSelectedBox.style.borderColor = "#2563EB";
    elSelectedBox.style.backgroundColor = "rgba(37, 99, 235, 0.08)";
    elSelectedBox.classList.add("visible");

    const summary = {
      tag: "region",
      shortLabel: `Region (${docRect.width}×${docRect.height})`,
      classes: [],
      text: insideLabels.length ? `Elements inside: ${insideLabels.join(", ")}` : "Empty / layout area",
      htmlSnippet: "",
      jsSignals: [],
      rect: docRect,
      styles: null,
    };

    state.pendingTarget = {
      el: null,
      selector: `region(${docRect.x},${docRect.y},${docRect.width}x${docRect.height})`,
      summary,
      region: docRect,
      selectedText: "",
    };

    elPopNum.textContent = String(state.nextNumber);
    elPopSelector.textContent = summary.shortLabel;
    elPopDims.textContent = `${docRect.width}×${docRect.height}`;
    elPopComp.style.display = "none";
    elPopCode.style.display = "none";
    if (insideLabels.length) {
      elPopQuote.textContent = `Inside: ${insideLabels.join(", ")}`;
      elPopQuote.style.display = "block";
    } else {
      elPopQuote.style.display = "none";
    }

    elPopTextarea.value = "";
    elPopDelete.style.display = "none";
    elPopSave.textContent = "Add";

    positionPopoverNear(rect);
    elPopover.classList.add("open");
    hideHover();
    setTimeout(() => elPopTextarea.focus(), 10);
  }

  function openPopoverForNew(el, selectedText) {
    const summary = getElementSummary(el);
    const rect = el.getBoundingClientRect();
    state.editingId = null;
    state.pendingIntent = "";
    syncIntentChips();
    state.optionsOpen = false;
    state.pendingTarget = {
      el,
      selector: getUniqueSelector(el),
      summary,
      selectedText: selectedText || "",
    };

    elPopNum.textContent = String(state.nextNumber);
    elPopSelector.textContent = summary.humanLabel || summary.shortLabel;
    elPopDims.textContent = `${summary.rect.width}×${summary.rect.height}`;

    const compStr = formatComponentBadge(summary.component);
    if (compStr) { elPopComp.textContent = compStr; elPopComp.style.display = "block"; } else { elPopComp.style.display = "none"; }
    if (summary.htmlSnippet) {
      elPopCode.textContent = summary.htmlSnippet;
      elPopCode.style.display = "block";
    } else {
      elPopCode.style.display = "none";
    }

    if (selectedText) {
      elPopQuote.textContent = `“${selectedText}”`;
      elPopQuote.style.display = "block";
    } else {
      elPopQuote.style.display = "none";
    }

    elPopTextarea.value = "";
    elPopDelete.style.display = "none";
    elPopSave.textContent = "Add";

    focusedTargetEl = el;
    startTweakSession(el, liveTweaksMap.get(el) || null);
    syncTweakControlsUI();
    positionPopoverNear(rect);
    elPopover.classList.add("open");
    updateSelectedRing();
    hideHover();
    renderDockState();
    setTimeout(() => elPopTextarea.focus(), 10);
  }

  function openPopoverForEdit(ann) {
    const el = resolveAnnotationElement(ann);
    const rect = el
      ? el.getBoundingClientRect()
      : { left: window.innerWidth / 2 - 178, right: window.innerWidth / 2 + 178, top: 140 };

    state.editingId = ann.id;
    state.pendingIntent = ann.intent || "";
    syncIntentChips();
    state.pendingTarget = null;
    state.optionsOpen = false;

    elPopNum.textContent = String(ann.number);
    elPopSelector.textContent = (ann.summary && (ann.summary.humanLabel || ann.summary.shortLabel)) || ann.selector;
    elPopDims.textContent =
      ann.summary && ann.summary.rect ? `${ann.summary.rect.width}×${ann.summary.rect.height}` : "";

    const compStrEdit = formatComponentBadge(ann.summary && ann.summary.component);
    if (compStrEdit) { elPopComp.textContent = compStrEdit; elPopComp.style.display = "block"; } else { elPopComp.style.display = "none"; }
    if (ann.summary && ann.summary.htmlSnippet) {
      elPopCode.textContent = ann.summary.htmlSnippet;
      elPopCode.style.display = "block";
    } else {
      elPopCode.style.display = "none";
    }

    if (ann.selectedText) {
      elPopQuote.textContent = `“${ann.selectedText}”`;
      elPopQuote.style.display = "block";
    } else {
      elPopQuote.style.display = "none";
    }

    elPopTextarea.value = ann.comment;
    elPopDelete.style.display = "inline-flex";
    elPopSave.textContent = "Update";

    focusedTargetEl = el;
    startTweakSession(el, ann.tweaks || (el ? liveTweaksMap.get(el) : null) || null);
    syncTweakControlsUI();
    positionPopoverNear(rect);
    elPopover.classList.add("open");
    updateSelectedRing();
    renderAll();
    setTimeout(() => {
      elPopTextarea.focus();
      elPopTextarea.setSelectionRange(elPopTextarea.value.length, elPopTextarea.value.length);
    }, 10);
  }

  function closePopover(keepTweaks = true) {
    elPopover.classList.remove("open");
    focusedTargetEl = null;
    elSelectedBox.classList.remove("visible");
    stopSelectionRectTracker();
    state.editingId = null;
    state.pendingTarget = null;
    state.pendingIntent = "";
    elPopTextarea.value = "";
    syncIntentChips();
    renderPins();
  }

  function savePopover(opts = {}) {
    const existing = state.editingId ? state.annotations.find((a) => a.id === state.editingId) : null;
    const isRegion = Boolean(!state.editingId && state.pendingTarget && state.pendingTarget.region);
    const targetEl = state.editingId
      ? (existing && existing.el)
      : (state.pendingTarget && state.pendingTarget.el);
    const tweaksBelongToTarget = Boolean(!isRegion && tweakSession.el && targetEl && tweakSession.el === targetEl);
    const activeTweaks = tweaksBelongToTarget ? { ...currentTweaks() } : {};
    const hasTweaks = countActiveTweaks(activeTweaks) > 0;

    const fromSidebarPin = Boolean(opts && opts.fromSidebarPin && !elPopover.classList.contains("open"));
    let comment = "";
    let effectiveIntent = "";

    if (fromSidebarPin) {
      if (existing) {
        comment = existing.comment || "Apply the live CSS style tweaks below.";
        effectiveIntent = existing.intent || "";
      } else {
        comment = "Apply the live CSS style tweaks below.";
        effectiveIntent = "";
      }
    } else {
      effectiveIntent = state.pendingIntent || "";
      comment = elPopTextarea.value.trim();
      if (!comment && effectiveIntent === "Remove") {
        comment = isRegion ? "Remove this region." : "Remove this element.";
      } else if (!comment && hasTweaks) {
        comment = "Apply the live CSS style tweaks below.";
      }
    }

    if (!comment) {
      elPopTextarea.focus();
      return;
    }
    const beforeSnap = tweaksBelongToTarget && tweakSession.el && elementOriginals.get(tweakSession.el)
      ? { ...elementOriginals.get(tweakSession.el).computed }
      : null;

    if (state.editingId) {
      if (existing) {
        existing.comment = comment;
        existing.intent = effectiveIntent;
        existing.tweaks = hasTweaks ? activeTweaks : null;
        if (beforeSnap && !existing.beforeComputed) existing.beforeComputed = beforeSnap;
        if (IS_CHILD_FRAME) {
          relayToTop({
            action: "UPDATE_ANNOTATION",
            id: existing.id,
            comment: existing.comment,
            intent: existing.intent,
            tweaks: existing.tweaks,
            beforeComputed: existing.beforeComputed || null,
          });
        }
      }
    } else if (state.pendingTarget) {
      const { el, selector, summary, selectedText, region, multiTargets } = state.pendingTarget;
      const item = {
        id: "nd_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        number: state.nextNumber++,
        selector,
        summary,
        comment,
        intent: effectiveIntent,
        tweaks: hasTweaks ? activeTweaks : null,
        beforeComputed: beforeSnap,
        region: region || null,
        multiTargets: Array.isArray(multiTargets) && multiTargets.length >= 2 ? multiTargets : null,
        selectedText,
        pagePath: getCurrentPath(),
        pageUrl: redactSensitiveUrl(location.href),
        frameTag: FRAME_TAG,
        el,
      };
      state.annotations.push(item);
      if (item.multiTargets) {
        clearMultiSelect();
      }
      if (IS_CHILD_FRAME) {
        relayToTop({
          action: "ADD_ANNOTATION",
          annotation: {
            id: item.id,
            selector: item.selector,
            summary: item.summary,
            comment: item.comment,
            intent: item.intent,
            tweaks: item.tweaks,
            beforeComputed: item.beforeComputed,
            region: item.region || null,
            multiTargets: item.multiTargets || null,
            selectedText: item.selectedText,
            frameTag: item.frameTag,
          },
        });
      }
    }

    playSound("pinAdd");
    saveSession();
    if (fromSidebarPin) {
      const savedAnn = state.editingId
        ? state.annotations.find((a) => a.id === state.editingId)
        : state.annotations[state.annotations.length - 1];
      if (savedAnn) {
        state.editingId = savedAnn.id;
        state.pendingTarget = null;
      }
      tweakSession.initialSaved = { ...currentTweaks() };
      showToast("Pinned tweaks to comments");
    } else {
      elCtxPill.classList.remove("open");
      closeCtxSub();
      closePopover(true);
    }
    renderAll();
    broadcastToChildren();
  }

  function deleteAnnotation(id) {
    playSound("delete");
    const doomed = state.annotations.find((a) => a.id === id);
    if (doomed && doomed.el) {
      if (statePreview.el === doomed.el) clearStatePreview();
      applyTweaksToElement(doomed.el, {});
      if (tweakSession.el === doomed.el) {
        tweakSession.initialSaved = {};
        tweakSession.history = [{}];
        tweakSession.index = 0;
        tweakSession.tweaks = {};
        if (state.sidebarOpen) renderSidebar();
      }
    }
    state.annotations = state.annotations.filter((a) => a.id !== id);
    state.annotations.forEach((a, idx) => (a.number = idx + 1));
    state.nextNumber = state.annotations.length + 1;
    if (IS_CHILD_FRAME) relayToTop({ action: "DELETE_ANNOTATION", id });
    saveSession();
    if (state.editingId === id) closePopover();
    renderAll();
    broadcastToChildren();
  }

  function flashElement(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    elFlashRing.style.left = `${rect.left - 3}px`;
    elFlashRing.style.top = `${rect.top - 3}px`;
    elFlashRing.style.width = `${rect.width + 6}px`;
    elFlashRing.style.height = `${rect.height + 6}px`;
    elFlashRing.classList.add("active");
    setTimeout(() => elFlashRing.classList.remove("active"), 700);
  }

  function renderPins() {
    elPinsLayer.replaceChildren();
    const curPath = getCurrentPath();
    state.annotations.forEach((ann) => {
      if ((ann.pagePath || curPath) !== curPath) return;
      const btn = document.createElement("button");
      btn.className = "nd-pin" + (state.editingId === ann.id ? " is-editing" : "") + (ann.layout ? " is-layout" : "");
      btn.textContent = String(ann.number);
      btn.dataset.tip = `#${ann.number}${ann.layout ? " [layout]" : ""}: ${ann.comment.slice(0, 42)}`;
      btn.setAttribute("aria-label", `Pin ${ann.number}: ${ann.selector || "element"}`);
      btn.dataset.id = ann.id;
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openPopoverForEdit(ann);
      });
      elPinsLayer.appendChild(btn);
    });
    repositionPins();
  }

  function repositionPins() {
    const pinEls = elPinsLayer.children;
    for (let i = 0; i < pinEls.length; i++) {
      const pinEl = pinEls[i];
      const ann = state.annotations.find((a) => a.id === pinEl.dataset.id);
      if (!ann) continue;
      let rect = null;
      if (ann.region) {
        rect = {
          left: ann.region.x - window.scrollX,
          top: ann.region.y - window.scrollY,
          right: ann.region.x - window.scrollX + ann.region.width,
          bottom: ann.region.y - window.scrollY + ann.region.height,
          width: ann.region.width,
          height: ann.region.height,
        };
      } else {
        const target = resolveAnnotationElement(ann);
        if (!target) {
          pinEl.classList.add("is-offscreen");
          continue;
        }
        rect = target.getBoundingClientRect();
      }
      const visible =
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom > 0 &&
        rect.top < window.innerHeight &&
        rect.right > 0 &&
        rect.left < window.innerWidth;

      if (!visible) {
        pinEl.classList.add("is-offscreen");
        continue;
      }
      pinEl.classList.remove("is-offscreen");
      const px = Math.min(window.innerWidth - 16, Math.max(16, rect.right - 2));
      const py = Math.min(window.innerHeight - 16, Math.max(16, rect.top + 2));
      pinEl.style.left = `${Math.round(px)}px`;
      pinEl.style.top = `${Math.round(py)}px`;
    }
  }

  function formatDevTimestamp(ts) {
    try {
      const d = new Date(Number(ts) || Date.now());
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      const ss = String(d.getSeconds()).padStart(2, "0");
      return `${hh}:${mm}:${ss}`;
    } catch (_) {
      return "";
    }
  }

  function prettyJsonOrRaw(str) {
    const raw = String(str || "").trim();
    if (!raw) return "(empty response)";
    if ((raw.startsWith("{") && raw.endsWith("}")) || (raw.startsWith("[") && raw.endsWith("]"))) {
      try {
        return JSON.stringify(JSON.parse(raw), null, 2);
      } catch (_) {}
    }
    return raw;
  }

  function formatSingleErrorForAgent(err) {
    const st = String(err.status || "ERR");
    const loc = err.method && err.path ? `${err.method} ${err.path}` : (err.path || err.kind || "runtime");
    const lines = [
      `[${st}] ${loc} (${formatDevTimestamp(err.timestamp || err.ts)})`,
      `Message: ${err.message || "(no message)"}`,
    ];
    if (err.stack) {
      lines.push("Stack:");
      lines.push(err.stack);
    }
    return lines.join("\n");
  }

  function formatAllErrorsForAgent() {
    if (!state.devErrors.length) return "";
    const header = `## Captured Runtime & API Errors (${state.devErrors.length})\nPage: ${redactSensitiveUrl(location.href)}\n`;
    const body = state.devErrors.map((err, i) => `### ${i + 1}. ${formatSingleErrorForAgent(err)}`).join("\n\n");
    return `${header}\n${body}`;
  }

  function formatNetworkForAgent(req) {
    const lines = [
      `## Network Request (${req.method || "GET"} ${req.path || "/"})`,
      `Status: ${req.status} · Duration: ${req.durationMs || 0}ms`,
    ];
    if (req.component || req.source) {
      lines.push(`Attribution: ${[req.component, req.source].filter(Boolean).join(" · ")}`);
    }
    if (req.reqBody) {
      lines.push("Request Payload:");
      lines.push("```json\n" + prettyJsonOrRaw(req.reqBody) + "\n```");
    }
    lines.push("Response:");
    lines.push("```json\n" + prettyJsonOrRaw(req.resPreview) + "\n```");
    return lines.join("\n");
  }

  function renderSettingsPop() {
    if (!elSettingsPop) return;
    elSettingsPop.classList.toggle("open", Boolean(state.settingsOpen && state.active));
    if (elSettingsBtn) elSettingsBtn.classList.toggle("is-active", Boolean(state.settingsOpen));
    if (elSetThemeLight) elSetThemeLight.classList.toggle("active", state.theme === "light");
    if (elSetThemeDark) elSetThemeDark.classList.toggle("active", state.theme === "dark");
    if (elSetSoundSw) elSetSoundSw.setAttribute("aria-checked", String(Boolean(state.soundEnabled)));
    const volPct = Math.round(clampSoundVolume(state.soundVolume) * 100);
    if (elSetVolRow) {
      elSetVolRow.classList.toggle("is-hidden", !state.soundEnabled);
      elSetVolRow.setAttribute("aria-hidden", String(!state.soundEnabled));
    }
    if (elSetVolSlider) {
      elSetVolSlider.setAttribute("aria-valuenow", String(volPct));
      elSetVolSlider.setAttribute("aria-valuetext", `${volPct}%`);
      elSetVolSlider.tabIndex = state.soundEnabled ? 0 : -1;
    }
    if (elSetVolFill) elSetVolFill.style.width = `${volPct}%`;
    if (elSetVolVal) elSetVolVal.textContent = `${volPct}%`;
    if (elSetDevSw) elSetDevSw.setAttribute("aria-checked", String(Boolean(state.devMode)));
    if (elSetPauseAnim) elSetPauseAnim.setAttribute("aria-checked", String(Boolean(state.pauseAnimations)));
    if (elSetAlwaysOn) elSetAlwaysOn.setAttribute("aria-checked", String(Boolean(state.alwaysOn)));
  }

  function positionSettingsPopNear(anchorEl) {
    if (!elSettingsPop || !anchorEl) return;
    const r = anchorEl.getBoundingClientRect();
    const applySettingsPos = () => {
      const pw = elSettingsPop.offsetWidth || 276;
      const ph = elSettingsPop.offsetHeight || 270;
      const left = Math.max(12, Math.min(window.innerWidth - pw - 12, r.right - pw));
      const aboveTop = r.top - ph - 10;
      const top = Math.max(12, aboveTop >= 12 ? aboveTop : Math.min(window.innerHeight - ph - 12, r.bottom + 10));
      elSettingsPop.style.left = `${Math.round(left)}px`;
      elSettingsPop.style.top = `${Math.round(top)}px`;
      elSettingsPop.style.transformOrigin = computeTransformOrigin(r, left, top, pw, ph);
    };
    applySettingsPos();
    requestAnimationFrame(applySettingsPos);
  }

  let devPanelDetached = false;
  function positionDevPanelDefault() {
    if (!elDevPanel || devPanelDetached) return;
    const pw = elDevPanel.offsetWidth || 520;
    const ph = Math.min(window.innerHeight * 0.72, 520);
    const left = Math.max(12, Math.round((window.innerWidth - pw) / 2));
    const top = Math.max(16, Math.round(window.innerHeight - ph - 86));
    elDevPanel.style.left = `${left}px`;
    elDevPanel.style.top = `${top}px`;
  }

  function renderDevPanel() {
    if (!elDevPanel || !elDevPanelBody) return;
    const enabled = Boolean(state.devMode);
    const isOpen = enabled && Boolean(state.devPanelOpen) && Boolean(state.active);
    elDevPanel.classList.toggle("open", isOpen);

    const errCount = state.devErrors.length;
    const netCount = state.devNetwork.length;

    if (elDevTabErrors) {
      elDevTabErrors.textContent = `Errors (${errCount})`;
      elDevTabErrors.classList.toggle("active", state.devTab === "errors");
    }
    if (elDevTabNetwork) {
      elDevTabNetwork.textContent = `Network (${netCount})`;
      elDevTabNetwork.classList.toggle("active", state.devTab === "network");
    }
    if (elDevCopyAll) {
      elDevCopyAll.style.display = state.devTab === "errors" ? "inline-flex" : "none";
      elDevCopyAll.disabled = errCount === 0;
    }

    if (!isOpen) return;

    const savedDevScroll = elDevPanelBody ? elDevPanelBody.scrollTop : 0;
    const q = (state.devSearch || "").trim().toLowerCase();
    elDevPanelBody.replaceChildren();

    if (state.devTab === "errors") {
      const list = state.devErrors.slice().reverse().filter((err) => {
        if (!q) return true;
        return (
          String(err.path || "").toLowerCase().includes(q) ||
          String(err.message || "").toLowerCase().includes(q) ||
          String(err.stack || "").toLowerCase().includes(q) ||
          String(err.status || "").toLowerCase().includes(q)
        );
      });

      if (list.length === 0) {
        elDevPanelBody.appendChild(
          h("div", { class: "nd-dev-empty-state" }, q ? "No errors match your filter." : "No runtime or API errors captured yet.")
        );
        return;
      }

      list.forEach((err, idx) => {
        const key = `${err.timestamp || err.ts}_${idx}_${err.path}`;
        const isExpanded = state.devExpandedErrKey === key;
        const stStr = String(err.status || "ERR");
        const is4xx = typeof err.status === "number" && err.status >= 400 && err.status < 500;
        const loc = err.method && err.path ? `${err.method} ${err.path}` : (err.path || err.kind || "runtime");
        const timeStr = formatDevTimestamp(err.timestamp || err.ts);

        const copyBtn = h("button", {
          type: "button",
          class: "nd-dev-copy-icon",
          "aria-label": "Copy Error",
          "data-tip": "Copy Error",
        }, [iconEl("copy")]);
        copyBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          await copyTextOnly(formatSingleErrorForAgent(err));
          playSound("copy");
          showToast("Copied error details");
        });

        const rowBtn = h("button", {
          type: "button",
          class: "nd-dev-item-row",
          "aria-expanded": String(isExpanded),
        }, [
          h("span", { class: "nd-dev-pill-st" + (is4xx ? " is-warn" : "") }, stStr),
          h("div", { class: "nd-dev-item-main" }, [
            h("div", { class: "nd-dev-item-msg" }, err.message || loc),
            h("div", { class: "nd-dev-item-sub" }, loc),
          ]),
          h("span", { class: "nd-dev-item-time" }, timeStr),
          copyBtn,
        ]);

        rowBtn.addEventListener("click", () => {
          state.devExpandedErrKey = isExpanded ? null : key;
          playSound("modeSwitch");
          renderDevPanel();
        });

        const cardChildren = [rowBtn];
        if (isExpanded) {
          cardChildren.push(
            h("div", { class: "nd-dev-detail-box" }, [
              h("div", { class: "nd-dev-detail-sec" }, [
                h("div", { class: "nd-dev-detail-lbl" }, [
                  h("span", null, "Full Message"),
                  h("span", null, `${loc} · ${timeStr}`),
                ]),
                h("pre", { class: "nd-dev-pre" }, err.message || "(no message)"),
              ]),
              err.stack
                ? h("div", { class: "nd-dev-detail-sec" }, [
                    h("div", { class: "nd-dev-detail-lbl" }, [h("span", null, "Stack Trace")]),
                    h("pre", { class: "nd-dev-pre" }, err.stack),
                  ])
                : null,
            ])
          );
        }

        elDevPanelBody.appendChild(h("div", { class: "nd-dev-item-card" }, cardChildren));
      });
    } else {
      const list = state.devNetwork.slice().reverse().filter((req) => {
        if (!q) return true;
        return (
          String(req.path || "").toLowerCase().includes(q) ||
          String(req.method || "").toLowerCase().includes(q) ||
          String(req.component || "").toLowerCase().includes(q) ||
          String(req.source || "").toLowerCase().includes(q) ||
          String(req.status || "").toLowerCase().includes(q)
        );
      });

      if (list.length === 0) {
        elDevPanelBody.appendChild(
          h("div", { class: "nd-dev-empty-state" }, q ? "No network calls match your filter." : "No network requests captured yet.")
        );
        return;
      }

      list.forEach((req) => {
        const stNum = typeof req.status === "number" ? req.status : 0;
        const stClass = stNum >= 200 && stNum < 300
          ? "nd-dev-pill-st is-ok"
          : stNum >= 400 && stNum < 500
          ? "nd-dev-pill-st is-warn"
          : "nd-dev-pill-st";
        const stText = String(req.status !== undefined && req.status !== null ? req.status : "NET");
        const attrText = [req.component, req.source].filter(Boolean).join(" · ") || "Page";
        const isExpanded = state.devExpandedNetId === req.id;

        const rowBtn = h("button", {
          type: "button",
          class: "nd-dev-item-row",
          "data-net-id": req.id,
          "aria-expanded": String(isExpanded),
        }, [
          h("span", { class: stClass }, stText),
          h("div", { class: "nd-dev-item-main" }, [
            h("div", { class: "nd-dev-item-line" }, [
              h("span", { class: "nd-dev-method" }, req.method || "GET"),
              h("span", { class: "nd-dev-item-msg" }, req.path || "/"),
            ]),
            h("div", { class: "nd-dev-item-sub" }, attrText),
          ]),
          h("span", { class: "nd-dev-item-time" }, `${req.durationMs || 0}ms`),
        ]);

        rowBtn.addEventListener("click", () => {
          state.devExpandedNetId = isExpanded ? null : req.id;
          playSound("modeSwitch");
          renderDevPanel();
        });

        const cardChildren = [rowBtn];
        if (isExpanded) {
          const payloadTa = h("textarea", {
            class: "nd-dev-textarea",
            id: "nd-dev-payload-input",
            placeholder: "Request payload (JSON or text)...",
          });
          payloadTa.value = req.reqBody || "";
          payloadTa.addEventListener("click", (e) => e.stopPropagation());
          payloadTa.addEventListener("input", () => {
            req.reqBody = payloadTa.value;
          });

          const isReplaying = state.devReplayingId === req.id;
          const replayBtn = h("button", {
            type: "button",
            class: "nd-dev-btn primary",
            id: "nd-dev-replay-btn",
            disabled: isReplaying ? "true" : null,
            "data-tip": "Replay request live in page session",
          }, isReplaying ? "Replaying…" : "Replay");
          replayBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            state.devReplayingId = req.id;
            playSound("modeSwitch");
            renderDevPanel();
            try {
              window.postMessage({
                __nudgeReplayRequest: true,
                id: req.id,
                url: req.url || req.path,
                method: req.method || "GET",
                body: req.reqBody || "",
              }, "*");
            } catch (_) {
              state.devReplayingId = null;
              playSound("stop");
              renderDevPanel();
            }
          });

          const copyReqBtn = h("button", {
            type: "button",
            class: "nd-dev-btn",
            "data-tip": "Copy request method, path & payload",
          }, [iconEl("copy"), h("span", null, "Copy Request")]);
          copyReqBtn.addEventListener("click", async (e) => {
            e.stopPropagation();
            const txt = `${req.method || "GET"} ${req.path || "/"}${req.reqBody ? "\n" + req.reqBody : ""}`;
            await copyTextOnly(txt);
            playSound("copy");
            showToast("Copied request");
          });

          const copyAgentBtn = h("button", {
            type: "button",
            class: "nd-dev-btn",
            "data-tip": "Copy request + response formatted for AI agent",
          }, [iconEl("copy"), h("span", null, "Copy for Agent")]);
          copyAgentBtn.addEventListener("click", async (e) => {
            e.stopPropagation();
            await copyTextOnly(formatNetworkForAgent(req));
            playSound("copy");
            showToast("Copied network entry for agent");
          });

          cardChildren.push(
            h("div", { class: "nd-dev-detail-box" }, [
              h("div", { class: "nd-dev-detail-sec" }, [
                h("div", { class: "nd-dev-detail-lbl" }, [h("span", null, "Request Payload")]),
                payloadTa,
              ]),
              h("div", { class: "nd-dev-detail-actions" }, [replayBtn, copyReqBtn, copyAgentBtn]),
              h("div", { class: "nd-dev-detail-sec" }, [
                h("div", { class: "nd-dev-detail-lbl" }, [h("span", null, "Response Body")]),
                h("pre", { class: "nd-dev-pre" }, prettyJsonOrRaw(req.resPreview)),
              ]),
            ])
          );
        }

        elDevPanelBody.appendChild(h("div", { class: "nd-dev-item-card" }, cardChildren));
      });
    }
    elDevPanelBody.scrollTop = savedDevScroll;
    requestAnimationFrame(() => { if (elDevPanelBody) elDevPanelBody.scrollTop = savedDevScroll; });
  }

  function renderDrawer() {
    elDrawer.classList.toggle("open", state.drawerOpen && !state.collapsed);
    if (elDrawerTitle) elDrawerTitle.textContent = "Comments";
    if (elDrawerCount) elDrawerCount.textContent = String(state.annotations.length);
    syncOutputDetailSeg();
    if (elVerifyBtn) elVerifyBtn.style.display = state.annotations.length > 0 ? "inline-flex" : "none";
    elDrawerList.replaceChildren();

    if (state.annotations.length === 0) {
      elDrawerList.appendChild(h("div", { class: "nd-drawer-empty" }, "Click any element on the page to add your first comment."));
      return;
    }

    state.annotations.forEach((ann, idx) => {
      const row = document.createElement("div");
      row.className = "nd-drawer-item";
      row.style.animationDelay = `${Math.min(idx * 28, 180)}ms`;

      const targetLabel = (ann.summary && (ann.summary.humanLabel || ann.summary.shortLabel)) || ann.selector || "element";

      let verifyBadgeEl = null;
      const isCurPage = !ann.pagePath || ann.pagePath === getCurrentPath();
      if (isCurPage) {
        let ver = verificationResults.get(ann.id);
        if (!ver && state.drawerOpen) {
          ver = evaluateSingleAnnotation(ann);
          verificationResults.set(ann.id, ver);
        }
        if (ver) {
          const badgeLabel = ver.status === "pass" ? "Applied" : ver.status === "missing" ? "Missing" : "Pending";
          verifyBadgeEl = h("span", {
            class: "nd-verify-badge is-" + ver.status,
            "data-verify-status": ver.status,
            "data-tip": ver.detail || badgeLabel,
          }, [
            h("span", { class: "nd-verify-dot", "aria-hidden": "true" }),
            badgeLabel,
          ]);
        }
      }

      const metaItems = [];
      const srcLoc = ann.sourceLocation || (ann.summary && ann.summary.sourceLocation);
      if (srcLoc) {
        metaItems.push(h("span", { class: "nd-drawer-meta-chip" }, srcLoc));
      }
      const tweakCount = ann.tweaks && typeof ann.tweaks === "object" ? Object.keys(ann.tweaks).length : 0;
      if (tweakCount > 0) {
        metaItems.push(h("span", { class: "nd-drawer-meta-chip" }, `${tweakCount} ${tweakCount === 1 ? "tweak" : "tweaks"}`));
      }
      if (Array.isArray(ann.multiTargets) && ann.multiTargets.length > 1) {
        metaItems.push(h("span", { class: "nd-drawer-meta-chip" }, `${ann.multiTargets.length} elements`));
      }
      if (ann.layout) {
        metaItems.push(h("span", { class: "nd-layout-badge" }, "layout"));
      }
      if (ann.layout && ann.layout.lostByRerender) {
        metaItems.push(h("span", { class: "nd-layout-warn" }, "lost by page re-render"));
      }
      if (ann.pagePath && ann.pagePath !== getCurrentPath()) {
        metaItems.push(h("span", { class: "nd-route-pill" }, ann.pagePath));
      }

      row.replaceChildren(
        h("div", { class: "nd-drawer-item-top" }, [
          h("span", { class: "nd-drawer-pin-num" }, String(ann.number)),
          h("span", { class: "nd-drawer-item-sel", "data-tip": targetLabel }, targetLabel),
          verifyBadgeEl,
          h("button", { type: "button", class: "nd-drawer-del-btn", "aria-label": "Remove comment", "data-tip": "Remove", "data-del": ann.id }, [iconEl("x")]),
        ]),
        h("div", { class: "nd-drawer-item-body" }, [
          ann.comment ? h("div", { class: "nd-drawer-item-note" }, ann.comment) : null,
          metaItems.length > 0 ? h("div", { class: "nd-drawer-item-meta" }, metaItems) : null,
        ])
      );

      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-del]")) {
          e.stopPropagation();
          deleteAnnotation(ann.id);
          return;
        }
        const el = resolveAnnotationElement(ann);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => {
            repositionPins();
            flashElement(el);
            openPopoverForEdit(ann);
          }, 260);
        } else {
          openPopoverForEdit(ann);
        }
      });

      elDrawerList.appendChild(row);
    });
  }

  function renderDockState() {
    elRoot.dataset.theme = state.theme;
    elRoot.classList.toggle("is-hidden", !state.active);
    elShell.classList.toggle("is-collapsed", state.collapsed);

    elModeAnnotate.setAttribute("aria-selected", String(state.mode === "annotate"));
    elModeBrowse.setAttribute("aria-selected", String(state.mode === "browse"));

    const count = state.annotations.length;
    const hasShot = Boolean(state.screenshot);

    elPinsCount.textContent = String(count);
    elPinsCount.style.display = count > 0 ? "inline-flex" : "none";
    elPinsToggle.classList.toggle("is-active", state.drawerOpen);

    // Dev Mode dock button + red badge
    if (elDevDockBtn) {
      elDevDockBtn.style.display = state.devMode ? "inline-flex" : "none";
      elDevDockBtn.classList.toggle("is-active", Boolean(state.devMode && state.devPanelOpen));
    }
    if (elDevBadge) {
      const errCnt = state.devErrors.length;
      elDevBadge.textContent = String(errCnt > 99 ? "99+" : errCnt);
      elDevBadge.classList.toggle("visible", Boolean(state.devMode && errCnt > 0));
    }

    const liveTweakedCount = typeof getLiveTweakedElements === "function" ? getLiveTweakedElements().length : 0;
    elCopyBtn.disabled = count === 0 && liveTweakedCount === 0 && !(state.devErrorsEnabled && state.devErrors.length > 0);
    elClearItem.style.display = count > 0 || hasShot ? "inline-flex" : "none";

    elShotBtn.classList.toggle("is-active", hasShot);
    if (elFreezeBtn) {
      elFreezeBtn.classList.toggle("is-active", Boolean(state.frozen));
      elFreezeBtn.setAttribute("aria-pressed", String(Boolean(state.frozen)));
      elFreezeBtn.setAttribute("data-tip", state.frozen ? "Resume Motion" : "Freeze Motion");
      elFreezeBtn.replaceChildren(iconEl(state.frozen ? "play" : "pause"));
    }
    elShotCard.classList.toggle("visible", hasShot && !state.collapsed);
    if (hasShot) {
      elShotThumb.src = state.screenshot.dataUrl;
      elLbImg.src = state.screenshot.dataUrl;
      elShotDims.textContent = `${state.screenshot.width}×${state.screenshot.height}`;
    }

    elLightbox.classList.toggle("open", state.lightboxOpen && hasShot);
    elShortcutsModal.classList.toggle("open", state.shortcutsOpen);

    elOrbBadge.textContent = String(count);
    elOrbBadge.classList.toggle("visible", count > 0);

    if (elCmdInput.value !== state.command) elCmdInput.value = state.command;

    document.documentElement.style.cursor =
      state.active && state.mode === "annotate" && !state.lightboxOpen && !state.shortcutsOpen
        ? (state.commentMode ? COMMENT_CURSOR_URI : "crosshair")
        : "";

    renderSettingsPop();
    renderDevPanel();

    requestAnimationFrame(() => {
      syncTabsPill();
      clampShellPosition();
    });
    startOrbs();
  }

  function renderAll() {
    renderDockState();
    renderPins();
    renderDrawer();
    if (typeof syncSidebarSideUi === "function") syncSidebarSideUi();
  }

  // ---------------------------------------------------------------------------
  // Page Interaction Listeners
  // ---------------------------------------------------------------------------
  let hoverRafId = 0;
  let lastMouseEvent = null;

  function onMouseMove(e) {
    if (
      !state.active ||
      state.mode !== "annotate" ||
      state.lightboxOpen ||
      elPopover.classList.contains("open")
    ) {
      return;
    }
    lastMouseEvent = e;
    if (hoverRafId) return;
    hoverRafId = requestAnimationFrame(() => {
      hoverRafId = 0;
      const ev = lastMouseEvent;
      if (!ev) return;
      processMouseMove(ev);
    });
  }

  function processMouseMove(e) {
    const path = e.composedPath ? e.composedPath() : [e.target];
    if (path.some((n) => isOwnElement(n))) {
      hideHover();
      clearDistanceGuides();
      return;
    }
    const target = promoteHit(deepElementFromPoint(e.clientX, e.clientY), e.shiftKey);
    if (target !== state.hoveredEl) {
      state.hoveredEl = target;
      updateHoverVisual(target);
    if (e.altKey && focusedTargetEl && target && target !== focusedTargetEl) renderDistanceGuides(focusedTargetEl, target);
    else clearDistanceGuides();
    }
  }


  let regionDrag = null;
  let justFinishedRegion = false;
  let directFlexDrag = false;

  document.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (typeof elFirstHint !== "undefined" && elFirstHint && elFirstHint.classList.contains("open")) {
      dismissFirstHint();
    }
    const _ownPath = e.composedPath ? e.composedPath() : [e.target];
    if (!_ownPath.some((n) => isOwnElement(n))) {
      if (elSelectMenu && elSelectMenu.classList.contains("open")) closeSelectMenu();
      if (elCaptureMenu && elCaptureMenu.classList.contains("open")) closeCaptureMenu();
    }
    if (!state.active || state.mode !== "annotate" || e.altKey || e.shiftKey || state.lightboxOpen || state.shortcutsOpen || elPopover.classList.contains("open")) return;
    const path = _ownPath;
    if (path.some((n) => isOwnElement(n))) return;

    // v10.2: Region Box Select ONLY when Ctrl (or Cmd) is held
    if (e.ctrlKey || e.metaKey) {
      regionDrag = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY, active: false };
      return;
    }

    // v10.2: Plain click-and-drag directly reorders ANY flex child (already selected OR newly hit via promoteHit)
    let dragCandidate = null;
    if (focusedTargetEl && focusedTargetEl.isConnected) {
      const fr = focusedTargetEl.getBoundingClientRect();
      if (e.clientX >= fr.left && e.clientX <= fr.right && e.clientY >= fr.top && e.clientY <= fr.bottom) {
        const ctx = getLayoutContext(focusedTargetEl);
        if (ctx && (ctx.kind === "flex-child" || ctx.kind === "both") && ctx.siblings.length >= 2 && ctx.reasons.length === 0) {
          dragCandidate = { el: focusedTargetEl, ctx, rect: fr };
        }
      }
    }
    if (!dragCandidate) {
      const rawHit = deepElementFromPoint(e.clientX, e.clientY) || e.target;
      const promoted = promoteHit(rawHit, false);
      if (promoted && !isOwnElement(promoted)) {
        const ctx = getLayoutContext(promoted);
        if (ctx && (ctx.kind === "flex-child" || ctx.kind === "both") && ctx.siblings.length >= 2 && ctx.reasons.length === 0) {
          dragCandidate = { el: promoted, ctx, rect: promoted.getBoundingClientRect() };
        }
      }
    }

    if (dragCandidate) {
      const { el: candEl, ctx, rect: fr } = dragCandidate;
      const rem = ctx.siblings
        .filter((s) => s !== candEl)
        .map((s, idx) => {
          const sr = s.getBoundingClientRect();
          return { id: String(idx), left: sr.left, top: sr.top, width: sr.width, height: sr.height };
        });
      directFlexDrag = true;
      canvasDragState.pending = true;
      canvasDragState.active = false;
      canvasDragState.pointerId = e.pointerId;
      canvasDragState.startX = e.clientX;
      canvasDragState.startY = e.clientY;
      canvasDragState.lastX = e.clientX;
      canvasDragState.lastY = e.clientY;
      canvasDragState.offX = e.clientX - fr.left;
      canvasDragState.offY = e.clientY - fr.top;
      canvasDragState.el = candEl;
      canvasDragState.container = ctx.parentContainer;
      canvasDragState.axis = ctx.axis;
      canvasDragState.remainingRects = rem;
      canvasDragState.insertIndex = ctx.siblings.indexOf(candEl);
    }
  }, true);

  document.addEventListener("pointermove", (e) => {
    if (directFlexDrag && (canvasDragState.pending || canvasDragState.active)) {
      canvasDragState.lastX = e.clientX;
      canvasDragState.lastY = e.clientY;
      if (canvasDragState.pending) {
        const dist = Math.hypot(e.clientX - canvasDragState.startX, e.clientY - canvasDragState.startY);
        if (dist < 5) return;
        canvasDragState.pending = false;
        canvasDragState.active = true;
        try { window.getSelection() && window.getSelection().removeAllRanges(); } catch (_) {}
        hideHover();
      }
      if (!canvasDragState.rafId) {
        canvasDragState.rafId = requestAnimationFrame(updateCanvasDragFrame);
      }
      return;
    }
    if (!regionDrag) return;
    regionDrag.x1 = e.clientX;
    regionDrag.y1 = e.clientY;
    const w = Math.abs(regionDrag.x1 - regionDrag.x0);
    const h = Math.abs(regionDrag.y1 - regionDrag.y0);
    if (w > 14 || h > 14) {
      regionDrag.active = true;
      try { window.getSelection() && window.getSelection().removeAllRanges(); } catch (_) {}
      hideHover();
      const left = Math.min(regionDrag.x0, regionDrag.x1);
      const top = Math.min(regionDrag.y0, regionDrag.y1);
      elRegionBox.style.left = `${left}px`;
      elRegionBox.style.top = `${top}px`;
      elRegionBox.style.width = `${w}px`;
      elRegionBox.style.height = `${h}px`;
      elRegionBox.classList.add("visible");
    }
  }, true);

  document.addEventListener("pointerup", () => {
    if (directFlexDrag) {
      directFlexDrag = false;
      const wasActive = canvasDragState.active;
      const { container, el: movedEl, insertIndex } = canvasDragState;
      cancelCanvasDrag();
      if (wasActive && container && movedEl) {
        justFinishedRegion = true;
        setTimeout(() => { justFinishedRegion = false; }, 120);
        commitReorder(container, movedEl, insertIndex);
      }
      return;
    }
    if (!regionDrag) return;
    const rd = regionDrag;
    regionDrag = null;
    elRegionBox.classList.remove("visible");
    if (rd.active) {
      justFinishedRegion = true;
      setTimeout(() => { justFinishedRegion = false; }, 120);
      const left = Math.min(rd.x0, rd.x1);
      const top = Math.min(rd.y0, rd.y1);
      const width = Math.abs(rd.x1 - rd.x0);
      const height = Math.abs(rd.y1 - rd.y0);
      openPopoverForRegion({ left, top, right: left + width, bottom: top + height, width, height });
    }
  }, true);

  function cancelRegionDrag() {
    if (!regionDrag) return false;
    const wasActive = Boolean(regionDrag.active);
    regionDrag = null;
    if (elRegionBox) elRegionBox.classList.remove("visible");
    return wasActive;
  }

  document.addEventListener("pointercancel", () => {
    if (directFlexDrag) {
      directFlexDrag = false;
      cancelCanvasDrag();
    }
    cancelRegionDrag();
  }, true);

  function onClickCapture(e) {
    if (!state.active || state.lightboxOpen) return;
    const path = e.composedPath ? e.composedPath() : [e.target];

    if (state.mode !== "annotate") return;
    if (path.some((n) => isOwnElement(n))) return;

    // Alt+Click passes through to the real page (e.g. open a dropdown menu before pinning its items)
    if (justFinishedRegion) { e.preventDefault(); e.stopPropagation(); return; }
    if (e.altKey) return;

    const sel = window.getSelection();
    if (sel && sel.toString().trim().length > 0) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    const target = promoteHit(deepElementFromPoint(e.clientX, e.clientY), e.shiftKey);
    if (!target || isOwnElement(target)) return;
    if (typeof elFirstHint !== "undefined" && elFirstHint && elFirstHint.classList.contains("open")) {
      dismissFirstHint();
    }
    if (e.metaKey || e.ctrlKey) {
      toggleMultiSelectElement(target);
      if (state.multiSelectEls.length > 0) {
        renderContextualPill(target);
      } else {
        closeContextualUI(false);
      }
      return;
    }
    if (state.multiSelectEls && state.multiSelectEls.length > 0) {
      clearMultiSelect();
    }
    selectElementForInspection(target, state.commentMode);
  }

  function onMouseUp(e) {
    if (!state.active || state.mode !== "annotate" || state.lightboxOpen) return;
    const path = e.composedPath ? e.composedPath() : [e.target];
    if (path.some((n) => isOwnElement(n))) return;

    const sel = window.getSelection();
    const text = sel ? sel.toString().trim() : "";
    if (text.length >= 2) {
      const anchorNode = sel.anchorNode;
      const el =
        anchorNode && anchorNode.nodeType === 1
          ? anchorNode
          : anchorNode && anchorNode.parentElement;
      if (el && !isOwnElement(el)) {
        const cleanText = text.length > 220 ? text.slice(0, 220) + "…" : text;
        openPopoverForNew(el, cleanText);
      }
    }
  }

  let rafPending = false;
  function scheduleReposition() {
    if (rafPending || !state.active) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      repositionPins();
      updateSelectedRing();
      if (state.multiSelectEls && state.multiSelectEls.length > 0) renderMultiSelectBoxes();
      if (cpState.open && cpState.allowGradient && cpState.mode === "gradient") renderGradOverlay();
      if (focusedTargetEl && elCtxPill.classList.contains("open")) positionCtxPillNear(focusedTargetEl.getBoundingClientRect());
      clampShellPosition();
    });
  }

  async function handleCopyText() {
    const liveTweaksCount = getLiveTweakedElements().length;
    if (state.annotations.length === 0 && liveTweaksCount === 0 && !(state.devErrorsEnabled && state.devErrors.length > 0)) return;
    const md = buildMarkdownPrompt();
    const ok = await copyTextOnly(md);

    if (!ok) {
      showToast("Could not access clipboard — check browser permissions");
      return;
    }

    playSound("copy");
    state.orbState = "copied";
    startOrbs();
    elCopyBtn.classList.add("copied");
    elCopySwap.dataset.state = "b";
    elCopyLabel.textContent = "Copied";
    const annCount = state.annotations.length;
    if (annCount > 0 && liveTweaksCount > 0) {
      showToast(`Copied ${annCount} comment${annCount === 1 ? "" : "s"} & live tweaks for AI`);
    } else if (annCount > 0) {
      showToast(`Copied ${annCount} comment${annCount === 1 ? "" : "s"} for AI`);
    } else if (liveTweaksCount > 0) {
      showToast(`Copied ${liveTweaksCount} live CSS tweak${liveTweaksCount === 1 ? "" : "s"} for AI`);
    } else {
      showToast("Copied captured errors for AI");
    }

    setTimeout(() => {
      state.orbState = "active";
      elCopyBtn.classList.remove("copied");
      elCopySwap.dataset.state = "a";
      elCopyLabel.textContent = "Copy for AI";
      startOrbs();
    }, 1500);
  }

  async function handleCopyPngOnly() {
    if (!state.screenshot) return;
    const ok = await copyImageOnly(state.screenshot.dataUrl);
    showToast(ok ? "Copied annotated PNG to clipboard" : "Clipboard image blocked — click Save");
  }

  function handleDownloadPng() {
    if (!state.screenshot) return;
    const a = document.createElement("a");
    a.href = state.screenshot.dataUrl;
    a.download = `nudge-shot-${Date.now()}.png`;
    a.click();
    showToast("Saved annotated PNG");
  }

  function isTypingTarget(e) {
    const path = e.composedPath ? e.composedPath() : [e.target];
    return path.some((el) => {
      if (!el || !el.tagName) return false;
      const t = el.tagName.toLowerCase();
      return t === "input" || t === "textarea" || t === "select" || el.isContentEditable;
    });
  }

  function trapDialogFocus(e, container) {
    if (e.key !== "Tab" || !container) return false;
    const focusables = Array.from(
      container.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return false;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = shadow.activeElement || document.activeElement;
    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
      return true;
    }
    if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
      return true;
    }
    return false;
  }

  function onKeyDown(e) {
    if (!state.active) return;
    const k = (e.key || "").toLowerCase();
    const code = e.code || "";

    // Focus trap inside active modals/popovers
    if (state.shortcutsOpen && trapDialogFocus(e, elShortcutsModal)) return;
    if (elPopover.classList.contains("open") && trapDialogFocus(e, elPopover)) return;

    if (elSelectMenu && elSelectMenu.classList.contains("open") && _activeSelectSession) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        _activeSelectSession.move(1);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        _activeSelectSession.move(-1);
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        _activeSelectSession.commit();
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeSelectMenu();
        return;
      }
    }

    if (e.key === "Escape") {
      // 1. Active Crop Area overlay -> cancel crop
      if (elCropOverlay && elCropOverlay.classList.contains("open")) {
        e.preventDefault();
        cancelCropCapture();
        showToast("Crop cancelled");
        return;
      }
      // 2. Active Region Drag, Flex Drag, or Gradient Handle Drag -> cancel drag
      if (regionDrag) {
        e.preventDefault();
        cancelRegionDrag();
        return;
      }
      if (canvasDragState.active || canvasDragState.pending) {
        e.preventDefault();
        directFlexDrag = false;
        cancelCanvasDrag();
        return;
      }
      if (typeof cancelGradDrag === "function" && cancelGradDrag()) {
        e.preventDefault();
        return;
      }
      // 3. Startup guide modal / First-launch hint / Shortcuts modal / Lightbox -> close
      if (typeof elWelcomeBackdrop !== "undefined" && elWelcomeBackdrop && elWelcomeBackdrop.classList.contains("open")) {
        e.preventDefault();
        dismissStartupGuide();
        return;
      }
      if (typeof elFirstHint !== "undefined" && elFirstHint && elFirstHint.classList.contains("open")) {
        e.preventDefault();
        dismissFirstHint();
        return;
      }
      if (state.shortcutsOpen) {
        e.preventDefault();
        state.shortcutsOpen = false;
        renderDockState();
        return;
      }
      if (state.lightboxOpen) {
        e.preventDefault();
        state.lightboxOpen = false;
        renderDockState();
        return;
      }
      // 4. Topmost open popover (#nd-select-menu, #nd-token-menu, #nd-font-menu, #nd-capture-menu, #nd-settings-pop, #nd-cp-pop, #nd-ctx-sub)
      if (elSelectMenu && elSelectMenu.classList.contains("open")) {
        e.preventDefault();
        closeSelectMenu();
        return;
      }
      if (elTokenMenu && elTokenMenu.classList.contains("open")) {
        e.preventDefault();
        closeTokenMenu();
        return;
      }
      if (elFontMenu && elFontMenu.classList.contains("open")) {
        e.preventDefault();
        closeFontMenu();
        return;
      }
      if (elCaptureMenu && elCaptureMenu.classList.contains("open")) {
        e.preventDefault();
        closeCaptureMenu();
        return;
      }
      if (state.settingsOpen) {
        e.preventDefault();
        state.settingsOpen = false;
        renderSettingsPop();
        return;
      }
      if (cpState.open) {
        e.preventDefault();
        closeColorPicker();
        return;
      }
      if (state.ctxSubOpen) {
        e.preventDefault();
        closeCtxSub();
        return;
      }
      // 5. Open Comment Composer (#nd-popover) -> close composer
      if (elPopover.classList.contains("open")) {
        e.preventDefault();
        closePopover();
        return;
      }
      // 5b. Active Multi-Element Select -> clear multi-selection
      if (state.multiSelectEls && state.multiSelectEls.length > 0) {
        e.preventDefault();
        clearMultiSelect();
        showToast("Multi-selection cleared");
        return;
      }
      // 6. Active Comment Mode -> exit to Inspect mode
      if (state.commentMode) {
        e.preventDefault();
        state.commentMode = false;
        playSound("modeSwitch");
        renderDockState();
        broadcastToChildren();
        showToast("Inspect mode");
        return;
      }
      // 7. Open Dev Panel (#nd-dev-panel) -> close Dev Panel
      if (state.devPanelOpen) {
        e.preventDefault();
        state.devPanelOpen = false;
        renderDockState();
        return;
      }
      // 8. Open Sidebar (#nd-sidebar) -> close Sidebar
      if (state.sidebarOpen) {
        e.preventDefault();
        closeAllFloatingPopups(false);
        state.sidebarOpen = false;
        elSidebar.classList.remove("open");
        renderDockState();
        return;
      }
      // 9. Open Quick Pill (#nd-ctx-pill) -> close pill & deselect
      if (elCtxPill.classList.contains("open")) {
        e.preventDefault();
        closeContextualUI(false);
        return;
      }
      // 10. Open Comments Drawer (#nd-drawer) -> close Drawer
      if (state.drawerOpen) {
        e.preventDefault();
        state.drawerOpen = false;
        renderAll();
        return;
      }
      // 11. Expanded Dock -> collapse back to Floating Orb
      if (!state.collapsed) {
        e.preventDefault();
        playSound("orbClose");
        state.collapsed = true;
        saveSession();
        renderAll();
        return;
      }
      return;
    }

    // Quiet Browse Mode: NEVER hijack single-letter or page shortcuts while browsing!
    if (state.mode === "browse") return;

    // Copy Full Context: Ctrl/Cmd + Shift + X (avoids Firefox DevTools Ctrl+Shift+C collision)
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && (code === "KeyX" || k === "x")) {
      if (!IS_CHILD_FRAME && (state.annotations.length > 0 || getLiveTweakedElements().length > 0 || (state.devErrorsEnabled && state.devErrors.length > 0))) {
        e.preventDefault();
        handleCopyText();
      }
      return;
    }

    // Unified Undo / Redo: Ctrl/Cmd + Z, Ctrl/Cmd + Shift + Z, Ctrl/Cmd + Y
    if ((e.metaKey || e.ctrlKey) && !isTypingTarget(e) && (code === "KeyZ" || k === "z") && (tweakSession.el || layoutHistory.stack.length > 0)) {
      e.preventDefault();
      if (e.shiftKey) performUnifiedRedo();
      else performUnifiedUndo();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && !isTypingTarget(e) && (code === "KeyY" || k === "y") && (tweakSession.el || layoutHistory.stack.length > 0)) {
      e.preventDefault();
      performUnifiedRedo();
      return;
    }

    if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e)) return;

    if (e.shiftKey && code === "KeyD" && focusedTargetEl) {
      e.preventDefault();
      duplicateElement(focusedTargetEl, 1);
      return;
    }

    if (!e.shiftKey && code === "BracketLeft" && focusedTargetEl) {
      e.preventDefault();
      moveFlexChildByDelta(focusedTargetEl, -1);
      return;
    }
    if (!e.shiftKey && code === "BracketRight" && focusedTargetEl) {
      e.preventDefault();
      moveFlexChildByDelta(focusedTargetEl, 1);
      return;
    }
    if (!e.shiftKey && focusedTargetEl && (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown")) {
      const ctx = getLayoutContext(focusedTargetEl);
      if (ctx && (ctx.kind === "flex-child" || ctx.kind === "both") && ctx.siblings.length >= 2 && ctx.reasons.length === 0 && ctx.axis) {
        const sign = ctx.axis.mainSign || 1;
        if (ctx.axis.mainIsX && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          moveFlexChildByDelta(focusedTargetEl, dir * sign);
          return;
        }
        if (!ctx.axis.mainIsX && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
          e.preventDefault();
          const dir = e.key === "ArrowDown" ? 1 : -1;
          moveFlexChildByDelta(focusedTargetEl, dir * sign);
          return;
        }
      }
    }

    if (e.shiftKey && (code === "KeyR" || k === "r")) {
      e.preventDefault();
      resetAllPageTweaks(false);
      return;
    }

    if (IS_CHILD_FRAME) return;

    if (code === "Backslash" || e.key === "\\") {
      if (!e.repeat) {
        e.preventDefault();
        beginCompareOriginal();
      }
      return;
    }

    if (e.shiftKey && (code === "KeyF" || k === "f")) {
      e.preventDefault();
      state.frozen = !state.frozen;
      applyFreezeState(state.frozen);
      playSound("modeSwitch");
      renderDockState();
      broadcastToChildren();
      showToast(state.frozen ? "Animations frozen (⇧F to resume)" : "Animations resumed");
      return;
    }

    if (e.shiftKey) return;

    if (code === "KeyK") {
      e.preventDefault();
      state.shortcutsOpen = !state.shortcutsOpen;
      renderDockState();
    } else if (code === "KeyP") {
      e.preventDefault();
      if (state.mode !== "annotate") playSound("modeSwitch");
      state.mode = "annotate";
      state.commentMode = false;
      renderDockState();
      broadcastToChildren();
    } else if (code === "KeyB") {
      e.preventDefault();
      if (state.mode !== "browse") playSound("modeSwitch");
      state.mode = "browse";
      state.commentMode = false;
      hideHover();
      renderDockState();
      broadcastToChildren();
    } else if (code === "KeyN") {
      e.preventDefault();
      if (state.collapsed) {
        playSound("orbOpen");
        state.collapsed = false;
      }
      state.drawerOpen = !state.drawerOpen;
      renderAll();
    } else if (code === "KeyS") {
      e.preventDefault();
      if (state.collapsed) state.collapsed = false;
      captureAnnotatedScreenshot();
    } else if (code === "KeyC") {
      e.preventDefault();
      if (state.multiSelectEls && state.multiSelectEls.length >= 2) {
        openPopoverForMultiSelect();
        return;
      }
      state.mode = "annotate";
      state.commentMode = !state.commentMode;
      playSound("modeSwitch");
      if (state.commentMode) {
        closeContextualUI(true);
      }
      renderDockState();
      broadcastToChildren();
      showToast(state.commentMode ? "Comment mode — click any element to pin a note (C to exit)" : "Inspect mode");
    } else if (code === "KeyM") {
      e.preventDefault();
      state.soundEnabled = !state.soundEnabled;
      if (state.soundEnabled) playSound("modeSwitch");
      saveSession();
      renderDockState();
      broadcastToChildren();
    } else if (code === "KeyD") {
      e.preventDefault();
      state.themeManual = true;
      state.theme = state.theme === "dark" ? "light" : "dark";
      playSound("theme");
      saveSession();
      renderDockState();
      broadcastToChildren();
    } else if (code === "KeyH") {
      e.preventDefault();
      state.collapsed = !state.collapsed;
      playSound(state.collapsed ? "orbClose" : "orbOpen");
      saveSession();
      renderAll();
    }
  }

  // ---------------------------------------------------------------------------
  // Universal Drag-and-Drop
  // ---------------------------------------------------------------------------
  function attachDrag(handleEl, options = {}) {
    let drag = null;

    handleEl.addEventListener("pointerdown", (e) => {
      if (options.ignoreSelector && e.target.closest(options.ignoreSelector)) return;
      const rect =
        state.collapsed && elOrbPill
          ? elOrbPill.getBoundingClientRect()
          : elShell.getBoundingClientRect();
      drag = {
        startX: e.clientX,
        startY: e.clientY,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        initLeft: rect.left,
        initTop: rect.top,
        moved: false,
      };
      try { handleEl.setPointerCapture(e.pointerId); } catch (_) {}
    });

    handleEl.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = Math.abs(e.clientX - drag.startX);
      const dy = Math.abs(e.clientY - drag.startY);
      if (!drag.moved && dx < 5 && dy < 5) return;

      if (!drag.moved) {
        drag.moved = true;
        elShell.classList.add("is-dragged");
        elShell.style.left = `${Math.round(drag.initLeft)}px`;
        elShell.style.top = `${Math.round(drag.initTop)}px`;
      }

      const { width, height } = getShellClampSize();
      const maxX = Math.max(8, window.innerWidth - width - 8);
      const maxY = Math.max(8, window.innerHeight - height - 8);
      elShell.style.left = `${Math.round(Math.max(8, Math.min(maxX, e.clientX - drag.offsetX)))}px`;
      elShell.style.top = `${Math.round(Math.max(8, Math.min(maxY, e.clientY - drag.offsetY)))}px`;
    });

    handleEl.addEventListener("pointerup", () => {
      if (!drag) return;
      const wasClick = !drag.moved;
      drag = null;
      if (wasClick && options.onClick) options.onClick();
    });
    handleEl.addEventListener("pointercancel", () => {
      drag = null;
    });
  }

  attachDrag(elDragHandle);
  attachDrag(elOrbPill, {
    onClick: () => {
      playSound("orbOpen");
      state.collapsed = false;
      saveSession();
      renderAll();
    },
  });

  // ---------------------------------------------------------------------------
  // UI Event Bindings
  // ---------------------------------------------------------------------------
  elCollapseBtn.addEventListener("click", () => {
    playSound("orbClose");
    state.collapsed = true;
    state.drawerOpen = false;
    saveSession();
    renderAll();
  });

  function toggleFreeze() {
    state.frozen = !state.frozen;
    applyFreezeState(state.frozen);
    playSound("modeSwitch");
    renderDockState();
    broadcastToChildren();
    showToast(state.frozen ? "Animations frozen — pin any state" : "Animations resumed");
  }

  function notifyPageBridgeDevMode(enabled) {
    try {
      const targetOrigin = window.location.origin && window.location.origin !== "null" ? window.location.origin : "*";
      window.postMessage(
        { source: "nudge-content", type: "NUDGE_SET_DEV_MODE", enabled: Boolean(enabled) },
        targetOrigin
      );
    } catch (_) {}
  }

  function setDevMode(on) {
    state.devMode = Boolean(on);
    state.devErrorsEnabled = state.devMode;
    notifyPageBridgeDevMode(state.devMode);
    if (!state.devMode) {
      state.devPanelOpen = false;
    } else {
      try { document.dispatchEvent(new CustomEvent("nudge:request-dev-errors")); } catch (_) {}
    }
    renderAll();
    broadcastToChildren();
  }

  function toggleSettingsFrom(anchorEl) {
    state.settingsOpen = !state.settingsOpen;
    playSound("modeSwitch");
    renderSettingsPop();
    if (state.settingsOpen) positionSettingsPopNear(anchorEl);
  }

  if (elSettingsBtn) {
    elSettingsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleSettingsFrom(elSettingsBtn);
    });
  }
  if (elSettingsClose) {
    elSettingsClose.addEventListener("click", () => {
      state.settingsOpen = false;
      renderSettingsPop();
    });
  }
  if (elSetThemeLight) {
    elSetThemeLight.addEventListener("click", () => {
      state.theme = "light";
      state.themeManual = true;
      playSound("modeSwitch");
      saveSession();
      renderDockState();
      broadcastToChildren();
    });
  }
  if (elSetThemeDark) {
    elSetThemeDark.addEventListener("click", () => {
      state.theme = "dark";
      state.themeManual = true;
      playSound("modeSwitch");
      saveSession();
      renderDockState();
      broadcastToChildren();
    });
  }
  if (elSetSoundSw) {
    elSetSoundSw.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      if (state.soundEnabled) playSound("modeSwitch");
      saveSession();
      renderDockState();
      broadcastToChildren();
    });
  }
  if (elSetVolSlider) {
    let volDragging = false;
    const applyVolume = (nextVol, shouldSave, shouldTick) => {
      const clamped = clampSoundVolume(nextVol);
      state.soundVolume = clamped;
      renderSettingsPop();
      if (shouldSave) {
        saveSession();
        broadcastToChildren();
      }
      if (shouldTick && state.soundEnabled && clamped > 0) {
        playSound("volumeTick");
      }
    };
    const ratioFromEvent = (ev) => {
      const rect = elSetVolSlider.getBoundingClientRect();
      if (!rect || rect.width <= 0) return state.soundVolume;
      return Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
    };
    elSetVolSlider.addEventListener("pointerdown", (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      volDragging = true;
      elSetVolSlider.classList.add("dragging");
      try {
        if (typeof elSetVolSlider.setPointerCapture === "function" && ev.pointerId !== undefined) {
          elSetVolSlider.setPointerCapture(ev.pointerId);
        }
      } catch (_) {}
      applyVolume(ratioFromEvent(ev), false, false);
    });
    elSetVolSlider.addEventListener("pointermove", (ev) => {
      if (!volDragging) return;
      ev.preventDefault();
      applyVolume(ratioFromEvent(ev), false, false);
    });
    const finishVolDrag = (ev) => {
      if (!volDragging) return;
      volDragging = false;
      elSetVolSlider.classList.remove("dragging");
      try {
        if (typeof elSetVolSlider.releasePointerCapture === "function" && ev.pointerId !== undefined) {
          elSetVolSlider.releasePointerCapture(ev.pointerId);
        }
      } catch (_) {}
      applyVolume(ratioFromEvent(ev), true, true);
    };
    elSetVolSlider.addEventListener("pointerup", finishVolDrag);
    elSetVolSlider.addEventListener("pointercancel", finishVolDrag);
    elSetVolSlider.addEventListener("keydown", (ev) => {
      const step = ev.shiftKey ? 0.1 : 0.05;
      let next = null;
      if (ev.key === "ArrowRight" || ev.key === "ArrowUp") next = state.soundVolume + step;
      else if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") next = state.soundVolume - step;
      else if (ev.key === "Home") next = 0;
      else if (ev.key === "End") next = 1;
      if (next === null) return;
      ev.preventDefault();
      ev.stopPropagation();
      applyVolume(next, true, true);
    });
  }
  if (elFreezeBtn) {
    elFreezeBtn.addEventListener("click", toggleFreeze);
  }
  if (elSetDevSw) {
    elSetDevSw.addEventListener("click", () => {
      playSound("modeSwitch");
      setDevMode(!state.devMode);
    });
  }
  if (elSetPauseAnim) {
    elSetPauseAnim.addEventListener("click", () => {
      playSound("modeSwitch");
      state.pauseAnimations = !state.pauseAnimations;
      saveSession();
      renderDockState();
      drawStaticOrbs();
      showToast(state.pauseAnimations ? "Orb motion paused" : "Orb motion enabled on hover");
    });
  }
  try {
    if (api && api.runtime && typeof api.runtime.sendMessage === "function") {
      const p = api.runtime.sendMessage({ type: "NUDGE_GET_ALWAYS_ON", origin: location.origin });
      if (p && typeof p.then === "function") {
        p.then((res) => {
          if (res && typeof res.enabled === "boolean") {
            state.alwaysOn = res.enabled;
            renderSettingsPop();
          } else if (api.storage && api.storage.local) {
            try {
              const sp = api.storage.local.get("nudge_always_on");
              if (sp && typeof sp.then === "function") {
                sp.then((s) => {
                  state.alwaysOn = Boolean(s && s.nudge_always_on);
                  renderSettingsPop();
                }).catch(() => {});
              }
            } catch (_) {}
          }
        }).catch(() => {});
      }
    }
  } catch (_) {}
  if (elSetAlwaysOn) {
    elSetAlwaysOn.addEventListener("click", () => {
      playSound("modeSwitch");
      const nextVal = !state.alwaysOn;
      state.alwaysOn = nextVal;
      renderSettingsPop();
      try {
        if (api && api.runtime && api.runtime.sendMessage) {
          const p = api.runtime.sendMessage({ type: "NUDGE_SET_ALWAYS_ON", enabled: nextVal, origin: location.origin });
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      } catch (_) {}
      showToast(
        nextVal
          ? "Always On enabled for this site"
          : "Always On disabled for this site"
      );
    });
  }
  if (elSetShortcuts) {
    elSetShortcuts.addEventListener("click", () => {
      playSound("modeSwitch");
      state.settingsOpen = false;
      state.shortcutsOpen = true;
      renderDockState();
    });
  }

  if (elDevDockBtn) {
    elDevDockBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.devPanelOpen = !state.devPanelOpen;
      playSound("modeSwitch");
      if (state.devPanelOpen) {
        try { document.dispatchEvent(new CustomEvent("nudge:request-dev-errors")); } catch (_) {}
        positionDevPanelDefault();
      }
      renderDockState();
    });
  }
  if (elDevPanelClose) {
    elDevPanelClose.addEventListener("click", () => {
      state.devPanelOpen = false;
      renderDockState();
    });
  }
  if (elDevTabErrors) {
    elDevTabErrors.addEventListener("click", () => {
      state.devTab = "errors";
      playSound("modeSwitch");
      renderDevPanel();
    });
  }
  if (elDevTabNetwork) {
    elDevTabNetwork.addEventListener("click", () => {
      state.devTab = "network";
      playSound("modeSwitch");
      renderDevPanel();
    });
  }
  if (elDevSearchInput) {
    elDevSearchInput.addEventListener("input", () => {
      state.devSearch = elDevSearchInput.value;
      renderDevPanel();
    });
  }
  if (elDevCopyAll) {
    elDevCopyAll.addEventListener("click", async () => {
      if (!state.devErrors.length) return;
      await copyTextOnly(formatAllErrorsForAgent());
      playSound("copy");
      showToast(`Copied all ${state.devErrors.length} error${state.devErrors.length === 1 ? "" : "s"} for agent`);
    });
  }
  if (elDevClearBtn) {
    elDevClearBtn.addEventListener("click", () => {
      if (state.devTab === "network") {
        state.devNetwork = [];
        state.devExpandedNetId = null;
      } else {
        state.devErrors = [];
        state.devExpandedErrKey = null;
      }
      playSound("modeSwitch");
      renderAll();
    });
  }

  // Draggable Dev Panel header
  if (elDevPanelHead && elDevPanel) {
    let devDragging = false, devOffX = 0, devOffY = 0;
    elDevPanelHead.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      devDragging = true;
      devPanelDetached = true;
      const r = elDevPanel.getBoundingClientRect();
      devOffX = e.clientX - r.left;
      devOffY = e.clientY - r.top;
      elDevPanel.classList.add("is-dragging");
      try { elDevPanelHead.setPointerCapture(e.pointerId); } catch (_) {}
    });
    elDevPanelHead.addEventListener("pointermove", (e) => {
      if (!devDragging) return;
      const pw = elDevPanel.offsetWidth || 520;
      const ph = elDevPanel.offsetHeight || 360;
      const left = Math.max(8, Math.min(window.innerWidth - pw - 8, e.clientX - devOffX));
      const top = Math.max(8, Math.min(window.innerHeight - ph - 8, e.clientY - devOffY));
      elDevPanel.style.left = `${Math.round(left)}px`;
      elDevPanel.style.top = `${Math.round(top)}px`;
    });
    const stopDevDrag = () => {
      devDragging = false;
      elDevPanel.classList.remove("is-dragging");
    };
    elDevPanelHead.addEventListener("pointerup", stopDevDrag);
    elDevPanelHead.addEventListener("pointercancel", stopDevDrag);
  }

  if (systemDarkMq && systemDarkMq.addEventListener) {
    systemDarkMq.addEventListener("change", (e) => {
      if (!state.themeManual) {
        state.theme = e.matches ? "dark" : "light";
        renderDockState();
      }
    });
  }

  elClearItem.addEventListener("click", () => {
    state.annotations = [];
    state.nextNumber = 1;
    state.screenshot = null;
    state.lightboxOpen = false;
    state.optionsOpen = false;
    closePopover();
    saveSession();
    renderAll();
    broadcastToChildren();
    showToast("Cleared all comments & shot");
  });

  elShotBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!elCaptureMenu) {
      captureAnnotatedScreenshot();
      return;
    }
    if (elCaptureMenu.classList.contains("open")) {
      closeCaptureMenu();
      return;
    }
    closeFontMenu();
    closeTokenMenu();
    closeSelectMenu();
    closeSettingsPop();
    const r = elShotBtn.getBoundingClientRect();
    const applyCapPos = () => {
      const mw = elCaptureMenu.offsetWidth || 184;
      const mh = elCaptureMenu.offsetHeight || 76;
      const left = Math.max(8, Math.min(window.innerWidth - mw - 8, r.left + r.width / 2 - mw / 2));
      const openAbove = r.top - mh - 10 >= 8;
      const top = openAbove ? r.top - mh - 8 : Math.min(window.innerHeight - mh - 8, r.bottom + 8);
      elCaptureMenu.style.left = `${Math.round(left)}px`;
      elCaptureMenu.style.top = `${Math.round(top)}px`;
      elCaptureMenu.style.transformOrigin = openAbove ? "bottom center" : "top center";
    };
    applyCapPos();
    elCaptureMenu.classList.add("open");
    requestAnimationFrame(applyCapPos);
  });
  elShotThumb.addEventListener("click", () => {
    state.lightboxOpen = true;
    renderDockState();
  });
  elShotCopyPng.addEventListener("click", handleCopyPngOnly);
  elShotDownload.addEventListener("click", handleDownloadPng);
  elShotRemove.addEventListener("click", () => {
    state.screenshot = null;
    state.lightboxOpen = false;
    renderDockState();
  });

  elLbCopyPng.addEventListener("click", handleCopyPngOnly);
  elLbDownload.addEventListener("click", handleDownloadPng);
  elLbClose.addEventListener("click", () => {
    state.lightboxOpen = false;
    renderDockState();
  });
  elLightbox.addEventListener("click", (e) => {
    if (e.target === elLightbox) {
      state.lightboxOpen = false;
      renderDockState();
    }
  });

  elPopTextarea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      savePopover();
    } else if (e.key === "Escape") {
      e.preventDefault();
      closePopover();
    }
  });

  elPopSave.addEventListener("click", savePopover);
  elPopCancel.addEventListener("click", closePopover);
  elPopDelete.addEventListener("click", () => {
    if (state.editingId) deleteAnnotation(state.editingId);
  });

  elCmdInput.addEventListener("input", () => {
    state.command = elCmdInput.value;
    saveSession();
  });

  elCopyBtn.addEventListener("click", handleCopyText);

  elModeAnnotate.addEventListener("click", () => {
    if (state.mode !== "annotate") playSound("modeSwitch");
    state.mode = "annotate";
    renderDockState();
    broadcastToChildren();
  });

  elModeBrowse.addEventListener("click", () => {
    if (state.mode !== "browse") playSound("modeSwitch");
    state.mode = "browse";
    hideHover();
    renderDockState();
    broadcastToChildren();
  });

  elPinsToggle.addEventListener("click", () => {
    state.drawerOpen = !state.drawerOpen;
    state.optionsOpen = false;
    if (state.drawerOpen) runVerifyAnnotations(false);
    renderAll();
  });

  if (elVerifyBtn) {
    elVerifyBtn.addEventListener("click", () => {
      runVerifyAnnotations(true);
    });
  }

  elDrawerClose.addEventListener("click", () => {
    state.drawerOpen = false;
    renderAll();
  });

  function pushCapturedDevError(raw) {
    if (!raw || typeof raw !== "object") return;
    const now = Number(raw.timestamp) || Number(raw.ts) || Date.now();
    const entry = {
      kind: String(raw.kind || "runtime"),
      status: raw.status !== undefined && raw.status !== null ? raw.status : "ERR",
      method: raw.method ? String(raw.method).toUpperCase().slice(0, 12) : "",
      path: raw.path ? String(raw.path).slice(0, 160) : "",
      message: String(raw.message || "").replace(/\s+/g, " ").trim().slice(0, 480),
      stack: String(raw.stack || "").slice(0, 800),
      timestamp: now,
      ts: now,
    };
    const isDup = state.devErrors.some(
      (e) => e.ts === entry.ts && e.status === entry.status && e.path === entry.path && e.message === entry.message
    );
    if (isDup) return;
    state.devErrors.push(entry);
    if (state.devErrors.length > 15) {
      state.devErrors.splice(0, state.devErrors.length - 15);
    }
    if (IS_CHILD_FRAME) {
      relayToTop({ action: "DEV_ERROR", entry });
    } else if (state.devMode) {
      renderDockState();
    }
  }

  function pushCapturedDevNetwork(raw) {
    if (!raw || typeof raw !== "object") return;
    const entry = {
      id: String(raw.id || ("net_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6))),
      kind: String(raw.kind || "fetch"),
      method: String(raw.method || "GET").toUpperCase().slice(0, 12),
      path: String(raw.path || "/").slice(0, 160),
      url: String(raw.url || ""),
      status: raw.status !== undefined && raw.status !== null ? raw.status : "NET",
      durationMs: Math.max(0, Math.round(Number(raw.durationMs) || 0)),
      reqBody: String(raw.reqBody || "").slice(0, 1200),
      resPreview: String(raw.resPreview || "").slice(0, 600),
      component: String(raw.component || "").slice(0, 80),
      source: String(raw.source || "").slice(0, 80),
      ts: Number(raw.ts) || Date.now(),
    };
    const existingIdx = state.devNetwork.findIndex((r) => r.id === entry.id);
    if (existingIdx !== -1) {
      state.devNetwork[existingIdx] = entry;
    } else {
      state.devNetwork.push(entry);
      if (state.devNetwork.length > 30) {
        state.devNetwork.splice(0, state.devNetwork.length - 30);
      }
    }
    if (IS_CHILD_FRAME) {
      relayToTop({ action: "DEV_NETWORK", entry });
    } else if (state.devMode) {
      renderDevPanel();
    }
  }

  window.addEventListener("message", (ev) => {
    try {
      const d = ev && ev.data;
      if (!d) return;
      if (d.__nudgeDevError && d.entry) {
        pushCapturedDevError(d.entry);
      } else if (d.__nudgeDevNetwork && d.entry) {
        pushCapturedDevNetwork(d.entry);
      } else if (d.__nudgeReplayResult && d.id) {
        const req = state.devNetwork.find((r) => r.id === d.id);
        if (req) {
          req.status = d.status !== undefined && d.status !== null ? d.status : "NET";
          req.durationMs = Math.max(0, Math.round(Number(d.durationMs) || 0));
          req.resPreview = String(d.resPreview || "").slice(0, 600);
        }
        if (state.devReplayingId === d.id) state.devReplayingId = null;
        if (!IS_CHILD_FRAME && state.devMode) {
          const stNum = typeof d.status === "number" ? d.status : Number(d.status);
          playSound(stNum >= 200 && stNum < 300 ? "copy" : "stop");
          renderDevPanel();
          if (req) showToast(`Replayed ${req.method} ${req.path} → ${req.status}`);
        }
      }
    } catch (_) {}
  });

  function setActive(active) {
    state.active = active;
    if (!active) {
      directFlexDrag = false;
      cancelCanvasDrag();
      cancelRegionDrag();
      stopSelectionRectTracker();
      clearMultiSelect();
      clearAllTracked();
      if (state.frozen) { state.frozen = false; applyFreezeState(false); }
      hideHover();
      closePopover();
      state.sidebarOpen = false;
      elSidebar.classList.remove("open");
      closeAllFloatingPopups(true);
      closeContextualUI(false);
      state.optionsOpen = false;
      state.lightboxOpen = false;
    }
    renderAll();
    broadcastToChildren();
  }

  [elModeAnnotate, elModeBrowse].forEach((btn, idx, arr) => {
    if (!btn) return;
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const other = arr[(idx + 1) % arr.length];
        if (other) { other.focus(); other.click(); }
      }
    });
  });

  elStopBtn.addEventListener("click", () => { playSound("stop"); setActive(false); });
  if (elScOpen) {
    elScOpen.addEventListener("click", () => {
      state.shortcutsOpen = true;
      renderDockState();
    });
  }
  elScClose.addEventListener("click", () => {
    state.shortcutsOpen = false;
    renderDockState();
  });
  elShortcutsModal.addEventListener("click", (e) => {
    if (e.target === elShortcutsModal) {
      state.shortcutsOpen = false;
      renderDockState();
    }
  });

  function onMouseDownIntercept(e) {
    if (!state.active || state.mode !== "annotate" || state.lightboxOpen || e.altKey) return;
    const path = e.composedPath ? e.composedPath() : [e.target];
    if (path.some((n) => isOwnElement(n))) return;
    if (elPopover.classList.contains("open")) return;
    // Stop host page mousedown dropdowns without calling preventDefault so native click always reaches onClickCapture
    if (!e.shiftKey) {
      e.stopPropagation();
    }
  }
  document.addEventListener("mousedown", onMouseDownIntercept, true);
  document.addEventListener("mousemove", onMouseMove, true);
  document.addEventListener("click", onClickCapture, true);
  document.addEventListener("mouseup", onMouseUp, true);
  function onKeyUp(e) {
    if (!isComparingOriginal) return;
    if (e.code === "Backslash" || e.key === "\\") {
      endCompareOriginal();
    }
  }
  document.addEventListener("keydown", onKeyDown, true);
  document.addEventListener("keyup", onKeyUp, true);
  window.addEventListener("blur", () => {
    if (isComparingOriginal) endCompareOriginal();
    if (directFlexDrag) {
      directFlexDrag = false;
      cancelCanvasDrag();
    }
    cancelRegionDrag();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isComparingOriginal) endCompareOriginal();
  });
  window.addEventListener("scroll", scheduleReposition, true);
  window.addEventListener("resize", () => {
    scheduleReposition();
    drawStaticOrbs();
  }, true);

  if (api && api.runtime && api.runtime.onMessage) {
    api.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (!msg || !msg.type) return;

      if (msg.type === "NUDGE_TOGGLE" && !IS_CHILD_FRAME) {
        setActive(!state.active);
        if (sendResponse) sendResponse({ ok: true, active: state.active });
        return true;
      }

      // Top frame receives comments & updates from child iframes
      if (msg.type === "NUDGE_FROM_CHILD" && !IS_CHILD_FRAME && msg.payload) {
        const p = msg.payload;
        if (p.action === "CHILD_HELLO") {
          broadcastToChildren();
        } else if (p.action === "ADD_ANNOTATION" && p.annotation) {
          state.annotations.push({
            ...p.annotation,
            layout: p.annotation.layout || null,
            number: state.nextNumber++,
            el: null,
          });
          playSound("pinAdd");
          saveSession();
          renderAll();
          broadcastToChildren();
          showToast(`Added comment #${state.annotations.length} from iframe`);
        } else if (p.action === "UPDATE_ANNOTATION") {
          const ex = state.annotations.find((a) => a.id === p.id);
          if (ex) {
            if ("comment" in p) ex.comment = p.comment;
            if ("intent" in p) ex.intent = p.intent;
            if ("tweaks" in p) ex.tweaks = p.tweaks;
            if (p.beforeComputed) ex.beforeComputed = p.beforeComputed;
            saveSession();
            renderAll();
          }
        } else if (p.action === "DEV_ERROR" && p.entry) {
          pushCapturedDevError(p.entry);
        } else if (p.action === "DEV_NETWORK" && p.entry) {
          pushCapturedDevNetwork(p.entry);
        } else if (p.action === "DELETE_ANNOTATION") {
          state.annotations = state.annotations.filter((a) => a.id !== p.id);
          state.annotations.forEach((a, idx) => (a.number = idx + 1));
          state.nextNumber = state.annotations.length + 1;
          saveSession();
          renderAll();
          broadcastToChildren();
        }
        return;
      }

      // Child iframe receives synced state, reset commands & renumbered pin map from top frame
      if (msg.type === "NUDGE_FROM_TOP" && IS_CHILD_FRAME && msg.payload) {
        const p = msg.payload;
        if (p.action === "RESET_ALL_TWEAKS" || (p.resetAllTweaks && p.action !== "SYNC_STATE")) {
          resetAllPageTweaks(true);
          return;
        }
        if (p.action === "SYNC_STATE") {
          state.active = Boolean(p.active);
          state.mode = p.mode || "annotate";
          state.theme = p.theme || state.theme;
          state.soundEnabled = Boolean(p.soundEnabled);
          if (typeof p.soundVolume === "number" && Number.isFinite(p.soundVolume)) {
            state.soundVolume = clampSoundVolume(p.soundVolume);
          }
          if (p.sidebarSide === "left" || p.sidebarSide === "right") {
            state.sidebarSide = p.sidebarSide;
          }
          if (typeof p.commentMode === "boolean") state.commentMode = p.commentMode;
          if (typeof p.devMode === "boolean" && p.devMode !== state.devMode) {
            state.devMode = p.devMode;
            state.devErrorsEnabled = state.devMode;
            notifyPageBridgeDevMode(state.devMode);
          }
          if (p.resetAllTweaks) resetAllPageTweaks(true);
          if (typeof p.frozen === "boolean" && p.frozen !== state.frozen) {
            state.frozen = p.frozen;
            applyFreezeState(state.frozen);
          }
          if (p.pinMap) {
            state.annotations = state.annotations
              .filter((a) => p.pinMap[a.id] !== undefined)
              .map((a) => ({ ...a, number: p.pinMap[a.id] }));
            const maxNum = Object.values(p.pinMap).reduce((m, n) => Math.max(m, n), 0);
            state.nextNumber = maxNum + 1;
          }
          if (!state.active) {
            directFlexDrag = false;
            cancelCanvasDrag();
            cancelRegionDrag();
            stopSelectionRectTracker();
            clearMultiSelect();
            clearAllTracked();
            if (state.frozen) { state.frozen = false; applyFreezeState(false); }
            hideHover();
            closePopover();
            state.sidebarOpen = false;
            elSidebar.classList.remove("open");
            closeAllFloatingPopups(true);
            closeContextualUI(false);
          }
          renderAll();
        }
      }
    });
  }

  window.__NUDGE_ANNOTATOR__ = {
    toggle: () => setActive(!state.active),
    buildMarkdown: () => buildMarkdownPrompt(),
    capture: () => captureAnnotatedScreenshot(),
    playSound: (k) => playSound(k),
    getSoundVolume: () => state.soundVolume,
  };

  if (!IS_CHILD_FRAME) {
    let iframeReinjectTimer = null;
    const scheduleIframeReinject = () => {
      if (!state.active) return;
      if (!api || !api.runtime || typeof api.runtime.sendMessage !== "function") return;
      if (iframeReinjectTimer) clearTimeout(iframeReinjectTimer);
      iframeReinjectTimer = setTimeout(() => {
        iframeReinjectTimer = null;
        if (!state.active) return;
        try {
          const p = api.runtime.sendMessage({ type: "NUDGE_REINJECT_FRAMES" });
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch (_) {}
      }, 300);
    };

    const watchedIframes = typeof WeakSet === "function" ? new WeakSet() : null;
    const attachIframeLoadWatcher = (iframe) => {
      if (!iframe) return;
      if (watchedIframes) {
        if (watchedIframes.has(iframe)) return;
        watchedIframes.add(iframe);
      }
      try {
        if (typeof iframe.addEventListener === "function") {
          iframe.addEventListener("load", () => {
            scheduleIframeReinject();
          });
        }
      } catch (_) {}
    };

    try {
      const existingFrames = document.querySelectorAll ? document.querySelectorAll("iframe") : [];
      for (let i = 0; i < existingFrames.length; i++) {
        attachIframeLoadWatcher(existingFrames[i]);
      }
    } catch (_) {}

    if (typeof MutationObserver === "function" && document.documentElement) {
      try {
        const iframeObserver = new MutationObserver((mutations) => {
          if (!state.active) return;
          let foundNewIframe = false;
          for (let i = 0; i < mutations.length; i++) {
            const added = mutations[i] && mutations[i].addedNodes;
            if (!added || !added.length) continue;
            for (let j = 0; j < added.length; j++) {
              const node = added[j];
              if (!node || node.nodeType !== 1 || isOwnElement(node)) continue;
              const tag = (node.tagName || "").toUpperCase();
              if (tag === "IFRAME") {
                attachIframeLoadWatcher(node);
                foundNewIframe = true;
              } else if (typeof node.querySelectorAll === "function") {
                const nested = node.querySelectorAll("iframe");
                if (nested && nested.length) {
                  for (let k = 0; k < nested.length; k++) {
                    attachIframeLoadWatcher(nested[k]);
                  }
                  foundNewIframe = true;
                }
              }
            }
          }
          if (foundNewIframe) {
            scheduleIframeReinject();
          }
        });
        iframeObserver.observe(document.documentElement, { childList: true, subtree: true });
      } catch (_) {}
    }
  }

  ensureGoogleFont("DM Sans");
  if (!IS_CHILD_FRAME) {
    loadSession();
    if (state.devMode) notifyPageBridgeDevMode(true);
    renderAll();
    broadcastToChildren();
    showToast(IS_AUTO_START ? "Nudge ready (Browse) — click dock to inspect" : "Nudge ready — press K for shortcuts");
  } else {
    renderAll();
    relayToTop({ action: "CHILD_HELLO" });
  }
})();
