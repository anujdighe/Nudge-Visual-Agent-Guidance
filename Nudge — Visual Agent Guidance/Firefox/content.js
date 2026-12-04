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
    window.__NUDGE_ANNOTATOR__.toggle();
    return;
  }

  // ---------------------------------------------------------------------------
  // State (Collapsed by default, follows OS theme automatically)
  // ---------------------------------------------------------------------------
  const systemDarkMq =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  const state = {
    active: true,
    collapsed: true,
    mode: "annotate", // "annotate" | "browse"
    theme: systemDarkMq && systemDarkMq.matches ? "dark" : "light",
    themeManual: false,
    soundEnabled: false,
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
    sidebarTab: "props", // "props" | "code"
    sidebarWidth: 338,
    ctxSubOpen: "",
    commentMode: false, // Figma-style C key quick comment mode!
  };

  // ---------------------------------------------------------------------------
  // Full-Context DOM, CSS, HTML & JS-Signal Extractor
  // ---------------------------------------------------------------------------
  const NOISE_CLASS_RE =
    /^(ng-tns-|ng-star-inserted|ng-trigger-|ng-animating|_ngcontent-|_nghost-|svelte-[a-z0-9]+|css-[a-z0-9]{5,}|sc-[a-z0-9]{5,}|jsx-[0-9]+|emotion-[a-z0-9]+|nudge-)/i;

  const NOISE_ATTR_RE = /^(_ngcontent|_nghost|ng-reflect-|data-v-|data-svelte)/i;

  function isOwnElement(node) {
    if (!node) return false;
    if (node.id === HOST_ID) return true;
    const root = node.getRootNode && node.getRootNode();
    if (root && root.host && root.host.id === HOST_ID) return true;
    return false;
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
        /^(hx-|x-on:|x-model|x-data|@|v-on:|data-action|data-controller|data-state|data-target|aria-expanded|aria-selected|aria-checked|aria-controls|href|action|method|type|name|disabled|role)$/i.test(
          name
        )
      ) {
        signals.push(
          value ? `${name}="${value.slice(0, 90)}"` : name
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
      signals.push(`form.action="${el.form.getAttribute("action")}"`);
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

  function getElementSummary(el) {
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el);
    const rawText = (el.innerText || el.textContent || "")
      .replace(/\s+/g, " ")
      .trim();

    return {
      tag: el.tagName.toLowerCase(),
      shortLabel: getShortLabel(el),
      id: el.id || "",
      classes: getSemanticClasses(el).slice(0, 10),
      ariaLabel:
        el.getAttribute("aria-label") ||
        el.getAttribute("placeholder") ||
        el.getAttribute("alt") ||
        "",
      text: rawText.length > 180 ? rawText.slice(0, 180) + "…" : rawText,
      component: probeComponentInfo(el),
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
      document.querySelectorAll("video").forEach((v) => {
        try { if (!v.paused) { v.dataset.nudgeWasPlaying = "1"; v.pause(); } } catch (_) {}
      });
    } else {
      if (styleEl) styleEl.remove();
      document.querySelectorAll("video[data-nudge-was-playing='1']").forEach((v) => {
        try { delete v.dataset.nudgeWasPlaying; v.play().catch(() => {}); } catch (_) {}
      });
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
  const expandedLayers = new WeakSet();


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

  function restoreElementTouchedProps(el) {
    const snap = elementOriginals.get(el);
    if (!snap || !snap.touchedProps) return;
    snap.touchedProps.forEach((orig, prop) => {
      if (orig.value) el.style.setProperty(prop, orig.value, orig.priority || "");
      else el.style.removeProperty(prop);
    });
  }

  function applyTweaksToElement(el, tweaks) {
    if (!el || !document.contains(el)) return;
    ensureElementSnapshot(el);
    if (tweaks && Object.keys(tweaks).length > 0) tweakedElementsSet.add(el);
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
              recordPropOriginal(el, p);
              el.style.setProperty(p, v, "important");
            }
          }
        });
      } else {
        if (prop === "font-family") ensureGoogleFont(val.replace(/["']/g, "").split(",")[0].trim());
        recordPropOriginal(el, prop);
        el.style.setProperty(prop, val, "important");
      }
    }
  }

  
  // Active popover tweak session with Undo / Redo history
  const tweakSession = {
    el: null,
    history: [{}],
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
    let revertedCount = 0;
    tweakedElementsSet.forEach((el) => {
      if (!el || !document.contains(el)) return;
      restoreElementTouchedProps(el);
      const snap = elementOriginals.get(el);
      if (snap && snap.touchedProps) snap.touchedProps.clear();
      revertedCount++;
    });
    tweakedElementsSet.clear();

    let hadPinnedTweaks = false;
    state.annotations = state.annotations.filter((ann) => {
      if (ann.tweaks && Object.keys(ann.tweaks).length > 0) {
        hadPinnedTweaks = true;
        if (!ann.comment || !ann.comment.trim()) return false;
        ann.tweaks = null;
        ann.cssDiff = [];
      }
      return true;
    });

    if (tweakSession.el) {
      tweakSession.initialSaved = {};
      tweakSession.history = [{}];
      tweakSession.index = 0;
    }

    saveSession();
    if (state.sidebarOpen) renderSidebar();
    if (focusedTargetEl && elCtxPill.classList.contains("open")) renderContextualPill(focusedTargetEl);
    updateSelectedRing();
    renderAll();

    if (!fromBroadcast) {
      if (!IS_CHILD_FRAME && api && api.runtime && api.runtime.sendMessage) {
        api.runtime.sendMessage({ type: "NUDGE_RELAY_TO_CHILDREN", payload: { resetAllTweaks: true } }).catch(() => {});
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

    const pushState = () => {
      tweakSession.history = tweakSession.history.slice(0, tweakSession.index + 1);
      tweakSession.history.push(next);
      if (tweakSession.history.length > 40) tweakSession.history.shift();
      tweakSession.index = tweakSession.history.length - 1;
      syncTweakControlsUI();
    };

    clearTimeout(tweakSession.commitTimer);
    if (immediate) {
      pushState();
    } else {
      // Update tip immediately while scrubbing, commit cleanly to history after 180ms pause
      tweakSession.history[tweakSession.index] = next;
      syncTweakMetaUI();
      tweakSession.commitTimer = setTimeout(() => {
        tweakSession.history = tweakSession.history.slice(0, tweakSession.index + 1);
        tweakSession.history.push({ ...next });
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
  }

  function redoTweak() {
    if (tweakSession.index >= tweakSession.history.length - 1) return;
    tweakSession.index++;
    playSound("modeSwitch");
    applyTweaksToElement(tweakSession.el, currentTweaks());
    syncTweakControlsUI();
  }

  function resetTweaks() {
    if (!tweakSession.el) return;
    playSound("delete");
    tweakSession.history = tweakSession.history.slice(0, tweakSession.index + 1);
    tweakSession.history.push({});
    tweakSession.index = tweakSession.history.length - 1;
    applyTweaksToElement(tweakSession.el, {});
    syncTweakControlsUI();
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
    if (typeof parsed.collapsed === "boolean") state.collapsed = parsed.collapsed;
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
      })),
    };
    try {
      if (api && api.storage && api.storage.local) {
        api.storage.local.set({ [STORAGE_KEY]: payload }).catch(() => {});
      }
    } catch (_) {}
  }

  function loadSession() {
    try {
      if (api && api.storage && api.storage.local) {
        api.storage.local
          .get(STORAGE_KEY)
          .then((res) => {
            const p = res && res[STORAGE_KEY];
            if (!p) return;
            if (p.savedAt && Date.now() - p.savedAt > SESSION_TTL_MS) {
              api.storage.local.remove(STORAGE_KEY).catch(() => {});
              return;
            }
            applyLoadedPayload(p);
            renderAll();
            broadcastToChildren();
          })
          .catch(() => {});
      }
    } catch (_) {}
  }

  // ---------------------------------------------------------------------------
  // Single Full-Context Markdown Builder (Always Includes Full CSS + HTML + JS)
  // ---------------------------------------------------------------------------
  function buildMarkdownPrompt() {
    const lines = [];
    const cmd = state.command.trim();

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

    let lastRoute = null;
    state.annotations.forEach((ann) => {
      const s = ann.summary || {};
      const route = ann.pagePath || getCurrentPath();
      if (isMultiPage && route !== lastRoute) {
        lines.push(`### Page: \`${route}\``);
        lines.push("");
        lastRoute = route;
      }
      lines.push(`${isMultiPage ? "####" : "###"} ${ann.number}. \`${s.shortLabel || ann.selector}\``);
      if (ann.intent) lines.push(`- **Intent:** \`${ann.intent}\``);
      lines.push(`- **Comment:** ${ann.comment}`);
      if (s.component && (s.component.chain && s.component.chain.length)) {
        lines.push(`- **Component:** \`${s.component.framework}: ${s.component.chain.join(" > ")}\``);
      }
      if (s.component && s.component.source) {
        lines.push(`- **Source:** \`${s.component.source}\``);
      }
      lines.push(`- **Selector:** \`${ann.selector}\``);
      if (ann.frameTag) {
        lines.push(`- **Iframe:** \`${ann.frameTag}\``);
      }

      if (ann.selectedText) {
        lines.push(`- **Selected Text:** "${ann.selectedText}"`);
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
          `- **Bounds:** \`x:${s.rect.x}, y:${s.rect.y}, width:${s.rect.width}px, height:${s.rect.height}px\``
        );
      }

      if (s.styles) {
        const st = s.styles;
        const styleParts = [
          `display: ${st.display}`,
          st.position && st.position !== "static" ? `position: ${st.position}` : null,
          st.flexDirection ? `flex-direction: ${st.flexDirection}` : null,
          st.justifyContent && st.justifyContent !== "normal"
            ? `justify-content: ${st.justifyContent}`
            : null,
          st.alignItems && st.alignItems !== "normal"
            ? `align-items: ${st.alignItems}`
            : null,
          st.gap && st.gap !== "normal" ? `gap: ${st.gap}` : null,
          `width: ${st.width}`,
          `height: ${st.height}`,
          `font: ${st.fontWeight} ${st.fontSize}/${st.lineHeight} ${st.fontFamily}`,
          `color: ${st.color}`,
          st.backgroundColor && st.backgroundColor !== "rgba(0, 0, 0, 0)"
            ? `background: ${st.backgroundColor}`
            : null,
          st.padding && st.padding !== "0px" ? `padding: ${st.padding}` : null,
          st.margin && st.margin !== "0px" ? `margin: ${st.margin}` : null,
          st.border ? `border: ${st.border}` : null,
          st.borderRadius && st.borderRadius !== "0px"
            ? `border-radius: ${st.borderRadius}`
            : null,
          st.boxShadow ? `box-shadow: ${st.boxShadow}` : null,
          st.opacity ? `opacity: ${st.opacity}` : null,
          st.zIndex ? `z-index: ${st.zIndex}` : null,
        ].filter(Boolean);
        lines.push(`- **Styles:** \`${styleParts.join("; ")}\``);
      }

      if (s.jsSignals && s.jsSignals.length) {
        lines.push(`- **JS / Interactive:** \`${s.jsSignals.join(" | ")}\``);
      }

      if (s.htmlSnippet) {
        lines.push("```html");
        lines.push(s.htmlSnippet);
        lines.push("```");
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
            ctx.font = `500 ${Math.round(12 * scale)}px -apple-system, Inter, sans-serif
    .nd-cp-stop.active {
      box-shadow: 0 0 0 2px #2563EB, 0 2px 5px rgba(0, 0, 0, 0.35);
      z-index: 2;
    }

    .nd-cp-grad-controls {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .nd-cp-grad-btn {
      height: 24px;
      padding: 0 7px;
      border-radius: 6px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-muted);
      font-family: inherit;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }

    .nd-cp-grad-btn:hover { background: var(--nd-sb-field-hover); color: var(--nd-sb-text); }
    .nd-cp-grad-btn.active { background: var(--nd-sb-field-hover); color: var(--nd-sb-text); border-color: var(--nd-border-strong); }

    .nd-cp-angle-input {
      width: 46px;
      height: 24px;
      border-radius: 6px;
      border: 1px solid var(--nd-sb-divider);
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      text-align: center;
      cursor: ew-resize;
    }
`;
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
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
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
    g.connect(ctx.destination);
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
    g.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  function playSound(kind) {
    if (!state.soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const t = ctx.currentTime;

      if (kind === "orbOpen") {
        playNoiseClick(ctx, t, 0.014, 2400, 1.8, 0.10);
        playTone(ctx, t, 0.048, 520, 760, "sine", 0.095);
      } else if (kind === "orbClose") {
        playNoiseClick(ctx, t, 0.012, 1800, 1.5, 0.085);
        playTone(ctx, t, 0.045, 620, 380, "sine", 0.085);
      } else if (kind === "modeSwitch") {
        playNoiseClick(ctx, t, 0.011, 2800, 2.2, 0.095);
        playTone(ctx, t, 0.028, 880, 680, "triangle", 0.07);
      } else if (kind === "pinAdd") {
        // Warm matte woody pop
        playTone(ctx, t, 0.058, 340, 580, "sine", 0.135);
        playNoiseClick(ctx, t, 0.012, 1600, 1.4, 0.075);
      } else if (kind === "copy") {
        // Crisp two-note harmonic confirmation chime (E5 -> B5)
        playTone(ctx, t, 0.08, 659.25, 659.25, "sine", 0.11);
        playTone(ctx, t + 0.048, 0.12, 987.77, 987.77, "sine", 0.13);
      } else if (kind === "shutter") {
        // Minimalist macOS-style double shutter click
        playNoiseClick(ctx, t, 0.018, 1900, 1.2, 0.145);
        playNoiseClick(ctx, t + 0.052, 0.02, 2900, 1.4, 0.14);
      } else if (kind === "delete") {
        playTone(ctx, t, 0.052, 280, 150, "sine", 0.095);
      } else if (kind === "stop") {
        // Gentle descending power-down click
        playTone(ctx, t, 0.085, 500, 220, "sine", 0.11);
        playNoiseClick(ctx, t, 0.012, 1400, 1.4, 0.075);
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
    pointerClick: { s: 15, sw: 1.9, els: [
      ["path", { d: "M14 4.1 12 6" }],
      ["path", { d: "m5.1 8-2.9-.8" }],
      ["path", { d: "m6 12-1.9 2" }],
      ["path", { d: "M7.2 2.2 8 5.1" }],
      ["path", { d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" }],
    ]},
    hand: { s: 15, sw: 1.9, els: [
      ["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }],
      ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }],
      ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }],
      ["path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" }],
    ]},
    pin: { s: 14, sw: 1.9, els: [
      ["path", { d: "M12 17v5" }],
      ["path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" }],
    ]},
    camera: { s: 14, sw: 1.9, els: [
      ["path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }],
      ["circle", { cx: "12", cy: "13", r: "3" }],
    ]},
    image: { s: 14, sw: 1.9, els: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }],
      ["circle", { cx: "9", cy: "9", r: "2" }],
      ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }],
    ]},
    download: { s: 13, sw: 1.9, els: [
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
      ["polyline", { points: "7 10 12 15 17 10" }],
      ["line", { x1: "12", x2: "12", y1: "15", y2: "3" }],
    ]},
    copy: { s: 14, sw: 1.9, els: [
      ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }],
      ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }],
    ]},
    check: { s: 14, sw: 2.1, els: [
      ["path", { d: "M20 6 9 17l-5-5" }],
    ]},
    grip: { s: 13, sw: 1.9, els: [
      ["circle", { cx: "9", cy: "12", r: "1" }],
      ["circle", { cx: "9", cy: "5", r: "1" }],
      ["circle", { cx: "9", cy: "19", r: "1" }],
      ["circle", { cx: "15", cy: "12", r: "1" }],
      ["circle", { cx: "15", cy: "5", r: "1" }],
      ["circle", { cx: "15", cy: "19", r: "1" }],
    ]},
    sun: { s: 14, sw: 1.9, els: [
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
    moon: { s: 14, sw: 1.9, els: [
      ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }],
    ]},
    trash: { s: 13, sw: 1.9, els: [
      ["path", { d: "M3 6h18" }],
      ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }],
      ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }],
      ["line", { x1: "10", x2: "10", y1: "11", y2: "17" }],
      ["line", { x1: "14", x2: "14", y1: "11", y2: "17" }],
    ]},
    pause: { s: 14, sw: 1.9, els: [
      ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }],
      ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }],
    ]},
    play: { s: 14, sw: 1.9, els: [
      ["polygon", { points: "6 3 20 12 6 21 6 3" }],
    ]},
    volumeOn: { s: 14, sw: 1.9, els: [
      ["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }],
      ["path", { d: "M16 9a5 5 0 0 1 0 6" }],
      ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }],
    ]},
    volumeOff: { s: 14, sw: 1.9, els: [
      ["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }],
      ["line", { x1: "22", x2: "16", y1: "9", y2: "15" }],
      ["line", { x1: "16", x2: "22", y1: "9", y2: "15" }],
    ]},
    bold: { s: 14, sw: 2.1, els: [
      ["path", { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" }],
    ]},
    italic: { s: 14, sw: 1.9, els: [
      ["line", { x1: "19", x2: "10", y1: "4", y2: "4" }],
      ["line", { x1: "14", x2: "5", y1: "20", y2: "20" }],
      ["line", { x1: "15", x2: "9", y1: "4", y2: "20" }],
    ]},
    alignLeft: { s: 14, sw: 1.9, els: [
      ["path", { d: "M15 12H3" }],
      ["path", { d: "M17 18H3" }],
      ["path", { d: "M21 6H3" }],
    ]},
    alignCenter: { s: 14, sw: 1.9, els: [
      ["path", { d: "M17 12H7" }],
      ["path", { d: "M19 18H5" }],
      ["path", { d: "M21 6H3" }],
    ]},
    alignRight: { s: 14, sw: 1.9, els: [
      ["path", { d: "M21 12H9" }],
      ["path", { d: "M21 18H7" }],
      ["path", { d: "M21 6H3" }],
    ]},
    alignJustify: { s: 14, sw: 1.9, els: [
      ["path", { d: "M3 12h18" }],
      ["path", { d: "M3 18h18" }],
      ["path", { d: "M3 6h18" }],
    ]},
    typeIcon: { s: 14, sw: 1.9, els: [
      ["polyline", { points: "4 7 4 4 20 4 20 7" }],
      ["line", { x1: "9", x2: "15", y1: "20", y2: "20" }],
      ["line", { x1: "12", x2: "12", y1: "4", y2: "20" }],
    ]},
    radiusIcon: { s: 14, sw: 2, els: [
      ["path", { d: "M6 18V12a6 6 0 0 1 6-6h6" }],
    ]},
    spacingIcon: { s: 14, sw: 2, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M14 17h-4" }],
      ["path", { d: "M14 7h-4" }],
      ["path", { d: "M17 14v-4" }],
      ["path", { d: "M7 14v-4" }],
    ]},
    padH: { s: 13, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M7 15V9" }],
      ["path", { d: "M17 15V9" }],
    ]},
    padV: { s: 13, sw: 1.9, els: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }],
      ["path", { d: "M9 7h6" }],
      ["path", { d: "M9 17h6" }],
    ]},
    borderIcon: { s: 14, sw: 1.9, els: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
      ["path", { d: "M3 9h18" }],
      ["path", { d: "M9 21V9" }],
    ]},
    messageSquare: { s: 14, sw: 1.9, els: [
      ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }],
    ]},
    ellipsis: { s: 14, sw: 1.9, els: [
      ["circle", { cx: "12", cy: "12", r: "1" }],
      ["circle", { cx: "19", cy: "12", r: "1" }],
      ["circle", { cx: "5", cy: "12", r: "1" }],
    ]},
    minus: { s: 13, sw: 2, els: [
      ["path", { d: "M5 12h14" }],
    ]},
    plus: { s: 13, sw: 2, els: [
      ["path", { d: "M5 12h14" }],
      ["path", { d: "M12 5v14" }],
    ]},
    eye: { s: 13, sw: 1.9, els: [
      ["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }],
      ["circle", { cx: "12", cy: "12", r: "3" }],
    ]},
    eyeOff: { s: 13, sw: 1.9, els: [
      ["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
      ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
      ["path", { d: "m2 2 20 20" }],
    ]},
    layers: { s: 13, sw: 1.9, els: [
      ["path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }],
      ["path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }],
      ["path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" }],
    ]},
    chevRight: { s: 12, sw: 2, els: [
      ["path", { d: "m9 18 6-6-6-6" }],
    ]},
    chevDown: { s: 13, sw: 2, els: [
      ["path", { d: "m6 9 6 6 6-6" }],
    ]},
    ban: { s: 13, sw: 1.9, els: [
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["path", { d: "m4.9 4.9 14.2 14.2" }],
    ]},
    boxIcon: { s: 13, sw: 1.9, els: [
      ["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }],
      ["path", { d: "m3.3 7 8.7 5 8.7-5" }],
      ["path", { d: "M12 22V12" }],
    ]},
    squareBtn: { s: 13, sw: 1.9, els: [
      ["rect", { width: "18", height: "12", x: "3", y: "6", rx: "2" }],
      ["path", { d: "M9 12h6" }],
    ]},
    undo: { s: 13, sw: 1.9, els: [
      ["path", { d: "M9 14 4 9l5-5" }],
      ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" }],
    ]},
    redo: { s: 13, sw: 1.9, els: [
      ["path", { d: "m15 14 5-5-5-5" }],
      ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" }],
    ]},
    reset: { s: 13, sw: 1.9, els: [
      ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
      ["path", { d: "M3 3v5h5" }],
    ]},
    compare: { s: 13, sw: 1.9, els: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
      ["path", { d: "M12 3v18" }],
    ]},
    power: { s: 14, sw: 1.9, els: [
      ["path", { d: "M12 2v10" }],
      ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04" }],
    ]},
    x: { s: 14, sw: 1.9, els: [
      ["path", { d: "M18 6 6 18" }],
      ["path", { d: "m6 6 12 12" }],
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
      --nd-text-muted: #525868;
      --nd-text-dim: #8B91A2;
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
      --nd-spring: cubic-bezier(0.32, 0.72, 0, 1);
      --nd-ease: cubic-bezier(0.22, 1, 0.36, 1);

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
      --nd-text-muted: #A1A6B5;
      --nd-text-dim: #6C7182;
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

    .nd-dither-strip {
      height: 8px;
      width: 100%;
      background-image: url("${DITHER_STRIP_SVG}");
      background-repeat: repeat-x;
      background-position: top left;
      image-rendering: pixelated;
      pointer-events: none;
      flex-shrink: 0;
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

    .nd-pixel-sq {
      width: 6px;
      height: 6px;
      border-radius: 1px;
      background: var(--nd-orange);
      flex-shrink: 0;
    }

    .nd-hover-dims {
      color: var(--nd-text-dim);
      font-variant-numeric: tabular-nums;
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
      transform: translateY(6px) scale(0.92);
      filter: blur(4px);
      pointer-events: none;
      transition: opacity 180ms var(--nd-spring), transform 240ms var(--nd-spring), filter 180ms var(--nd-spring);
    }

    .nd-ctx-pill.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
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
      transform: translateY(6px) scale(0.94);
      filter: blur(4px);
      pointer-events: none;
      transition: opacity 160ms var(--nd-spring), transform 200ms var(--nd-spring), filter 160ms var(--nd-spring);
    }

    .nd-ctx-sub.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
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
      transform: translateX(28px) scale(0.98);
      filter: blur(5px);
      pointer-events: none;
      transition: opacity 220ms var(--nd-spring), transform 280ms var(--nd-spring), filter 220ms var(--nd-spring);
    }

    .nd-sidebar.open {
      opacity: 1;
      transform: translateX(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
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
      border: 1px solid var(--nd-border-strong);
      box-shadow: var(--nd-shadow);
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
        border-color 160ms ease;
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
      width: 38px;
      height: 38px;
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

    .nd-close-orb:hover { color: var(--nd-text); background: var(--nd-surface); transform: scale(1.05); }
    .nd-close-orb:active { transform: scale(0.94); }

    .nd-bar {
      position: relative;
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
      transform: translate(-50%, -100%) scale(0.55);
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
      left: 50%;
      transform: translateX(-50%);
      width: 11px;
      height: 5px;
      background: var(--nd-primary-bg);
      clip-path: polygon(50% 100%, 0 0, 100% 0);
    }

    .nd-tip[data-show="true"] {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, -100%) scale(1);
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
      transform: translateY(12px) scale(0.96);
      filter: blur(5px);
      pointer-events: none;
      transition:
        opacity 210ms var(--nd-spring),
        transform 280ms var(--nd-spring),
        filter 210ms var(--nd-spring),
        max-height 280ms var(--nd-spring),
        margin-bottom 280ms var(--nd-spring);
    }
    .nd-drawer.open {
      max-height: 280px;
      margin-bottom: 0;
      border-width: 1px;
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
    }
    .nd-drawer-item {
      animation: t-item-in 220ms var(--nd-spring) both;
    }
    .nd-drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 13px;
      border-bottom: 1px solid var(--nd-border);
      font-size: 12px;
      font-weight: 650;
      color: var(--nd-text-muted);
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
      pointer-events: none;
      transition: opacity 180ms var(--nd-spring);
      z-index: 50;
    }
    .nd-lightbox.open { opacity: 1; pointer-events: auto; }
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
    .nd-root.is-child-frame .nd-shortcuts-modal {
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
      transform: scale(0.94);
      transition: transform 220ms var(--nd-spring);
    }

    .nd-lightbox.open .nd-shortcuts-card {
      transform: scale(1);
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
      --nd-sb-field: #F3F3F5;
      --nd-sb-field-hover: #EAEAEF;
      --nd-sb-active: #E4E4E8;
      --nd-sb-divider: #E6E6EA;
      --nd-sb-text: #111114;
      --nd-sb-muted: #6C6C74;
      --nd-sb-dim: #9A9AA4;
      --nd-sb-focus: #64748B;
      --nd-accent-muted: #5B76A8;
    }

    .nd-root[data-theme="dark"] {
      --nd-sb-bg: #1C1C1E;
      --nd-sb-field: #27272A;
      --nd-sb-field-hover: #303034;
      --nd-sb-active: #3A3A3F;
      --nd-sb-divider: #2C2C30;
      --nd-sb-text: #F4F4F6;
      --nd-sb-muted: #9898A0;
      --nd-sb-dim: #686870;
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
      padding: 0 9px 0 6px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: var(--nd-sb-field);
      color: var(--nd-sb-text);
      cursor: pointer;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      transition: background 120ms ease, border-color 120ms ease;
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
      transform: translateY(6px) scale(0.95);
      filter: blur(4px);
      pointer-events: none;
      transition: opacity 160ms var(--nd-spring), transform 200ms var(--nd-spring), filter 160ms var(--nd-spring);
    }

    .nd-cp-pop.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
      pointer-events: auto;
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
      padding: 0 10px 0 8px;
      font-size: 13px;
      border-radius: 8px;
      justify-content: flex-start;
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

    /* Full-width, full-height Code pane */
    #nd-sb-body-code {
      padding: 0;
      overflow: hidden;
      flex: 1;
      min-height: 0;
      gap: 0;
    }

    #nd-sb-body-code .nd-vscode {
      flex: 1;
      min-height: 0;
      height: 100%;
      width: 100%;
      border-radius: 0;
      border-left: none;
      border-right: none;
      border-bottom: none;
    }

    #nd-sb-body-code .nd-vscode-lines {
      flex: 1;
      min-height: 0;
      max-height: none;
      overflow-y: auto;
      overflow-x: hidden;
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

    .nd-cp-grad-panel {
      display: none;
      flex-direction: column;
      gap: 7px;
      padding-top: 2px;
    }

    .nd-cp-grad-panel.visible { display: flex; }

    .nd-cp-grad-bar-wrap {
      position: relative;
      width: 100%;
      height: 18px;
      border-radius: 7px;
      border: 1px solid var(--nd-sb-divider);
      cursor: pointer;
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
      width: 14px;
      height: 14px;
      margin-left: -7px;
      margin-top: -7px;
      border-radius: 9999px;
      border: 2px solid #FFFFFF;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.55);
      cursor: ew-resize;
    }

    /* ---------------- v8.6: Larger Dock Icons, Figma Nested Layers Accordion, Reset All ---------------- */
    .nd-mode-btn svg,
    .nd-tool-btn svg,
    .nd-copy-btn svg,
    .nd-stop-btn svg {
      width: 17px;
      height: 17px;
    }

    .nd-tool-btn {
      width: 32px;
      height: 32px;
    }

    .nd-mode-btn {
      width: 34px;
      height: 30px;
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
      display: none;
      flex-direction: column;
      gap: 1px;
    }

    .nd-font-menu.open { display: flex; }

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

    .nd-font-opt:hover { background: var(--nd-sb-field-hover); }
    .nd-font-opt.active { background: var(--nd-sb-field); font-weight: 600; }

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
      pointer-events: auto;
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

    /* One-Time First-Launch Welcome Guide Modal */
    .nd-welcome-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(9, 9, 11, 0.56);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 120;
      pointer-events: auto;
      padding: 16px;
    }

    .nd-welcome-backdrop.open { display: flex; }

    .nd-welcome-card {
      width: 100%;
      max-width: 440px;
      border-radius: 16px;
      background: var(--nd-sb-bg);
      color: var(--nd-sb-text);
      border: 1px solid var(--nd-border-strong);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .nd-welcome-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .nd-welcome-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .nd-welcome-logo {
      width: 30px;
      height: 30px;
      border-radius: 8px;
    }

    .nd-welcome-title {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0;
    }

    .nd-welcome-sub {
      font-size: 12px;
      color: var(--nd-sb-muted);
      margin: 2px 0 0;
    }

    .nd-welcome-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .nd-welcome-item {
      padding: 9px 10px;
      border-radius: 10px;
      background: var(--nd-sb-field);
      border: 1px solid var(--nd-sb-divider);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .nd-welcome-item-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 12px;
      font-weight: 650;
      color: var(--nd-sb-text);
    }

    .nd-welcome-item-desc {
      font-size: 11px;
      color: var(--nd-sb-muted);
      line-height: 1.4;
    }

    .nd-welcome-kbd {
      padding: 1px 6px;
      border-radius: 5px;
      background: var(--nd-sb-bg);
      border: 1px solid var(--nd-sb-divider);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 600;
      color: var(--nd-sb-text);
      white-space: nowrap;
    }

    .nd-welcome-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding-top: 4px;
    }

    .nd-welcome-hint {
      font-size: 11.5px;
      color: var(--nd-sb-muted);
    }

    /* Accessibility: clear keyboard :focus-visible ring */
    .nd-root button:focus-visible,
    .nd-root input:focus-visible,
    .nd-root textarea:focus-visible,
    .nd-root select:focus-visible {
      outline: 2px solid #2563EB;
      outline-offset: 1px;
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
    ["Collapse / Expand Orb", ["\\"]],
    ["Interact / Open Menus", ["Alt", "Click"]],
    ["Freeze CSS Animations", ["Space"]],
    ["Select Region / Area", ["Drag"]],
    ["Inspect Raw Inner Node", ["⇧", "Click"]],
    ["Show This Cheatsheet", ["K"]],
    ["Close Panel / Popover", ["Esc"]],
  ];

  const rootDom = h("div", { class: "nd-root", id: "nd-root", "data-theme": "light" }, [
    h("div", { class: "nd-hover-box", id: "nd-hover-box" }),
    h("div", { class: "nd-selected-box", id: "nd-selected-box" }),
    h("div", { class: "nd-region-box", id: "nd-region-box" }),
    h("div", { class: "nd-hover-label", id: "nd-hover-label" }),
    h("div", { class: "nd-flash-ring", id: "nd-flash-ring" }),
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

        h("div", { style: "display:none" }, [
          h("button", { type: "button", id: "nd-tab-comment" }),
          h("button", { type: "button", id: "nd-tab-style" }, [h("span", { id: "nd-style-count" }, "0")]),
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

        /* Pane 2: Live CSS Controller */
        h("div", { class: "nd-pane", id: "nd-pane-style" }, [
          h("div", { class: "nd-style-toolbar" }, [
            h("span", { class: "nd-style-status", id: "nd-style-status" }, "0 tweaks"),
            h("div", { style: "display:flex;gap:4px;" }, [
              h("button", { type: "button", class: "nd-btn nd-icon-btn", id: "nd-tweak-undo", disabled: "true", "data-tip": "Undo" }, [iconEl("undo")]),
              h("button", { type: "button", class: "nd-btn nd-icon-btn", id: "nd-tweak-redo", disabled: "true", "data-tip": "Redo" }, [iconEl("redo")]),
              h("button", { type: "button", class: "nd-btn nd-icon-btn", id: "nd-tweak-reset", disabled: "true", "data-tip": "Reset CSS" }, [iconEl("reset")]),
            ]),
          ]),
          h("div", { class: "nd-style-scroll" }, [
            h("div", { class: "nd-style-group" }, [
              h("span", { class: "nd-style-group-title" }, "Shape & Spacing"),
              h("div", { class: "nd-ctrl-row" }, [
                h("span", { class: "nd-ctrl-label" }, "Radius"),
                h("input", { type: "range", class: "nd-range", id: "nd-css-radius", min: "0", max: "64", step: "1", value: "0" }),
                h("span", { class: "nd-ctrl-val", id: "nd-val-radius" }, "0px"),
              ]),
              h("div", { class: "nd-ctrl-row" }, [
                h("span", { class: "nd-ctrl-label" }, "Padding"),
                h("input", { type: "range", class: "nd-range", id: "nd-css-padding", min: "0", max: "64", step: "1", value: "0" }),
                h("span", { class: "nd-ctrl-val", id: "nd-val-padding" }, "0px"),
              ]),
              h("div", { class: "nd-ctrl-row" }, [
                h("span", { class: "nd-ctrl-label" }, "Gap"),
                h("input", { type: "range", class: "nd-range", id: "nd-css-gap", min: "0", max: "48", step: "1", value: "0" }),
                h("span", { class: "nd-ctrl-val", id: "nd-val-gap" }, "0px"),
              ]),
              h("div", { class: "nd-ctrl-row" }, [
                h("span", { class: "nd-ctrl-label" }, "Opacity"),
                h("input", { type: "range", class: "nd-range", id: "nd-css-opacity", min: "0", max: "100", step: "5", value: "100" }),
                h("span", { class: "nd-ctrl-val", id: "nd-val-opacity" }, "100%"),
              ]),
              h("div", { class: "nd-ctrl-2col" }, [
                h("div", { class: "nd-field" }, [
                  h("span", { class: "nd-ctrl-label" }, "Width"),
                  h("input", { type: "text", class: "nd-mini-input", id: "nd-css-width", placeholder: "e.g. 240px" }),
                ]),
                h("div", { class: "nd-field" }, [
                  h("span", { class: "nd-ctrl-label" }, "Height"),
                  h("input", { type: "text", class: "nd-mini-input", id: "nd-css-height", placeholder: "e.g. 44px" }),
                ]),
              ]),
            ]),

            h("div", { class: "nd-style-group" }, [
              h("span", { class: "nd-style-group-title" }, "Typography (Google Fonts)"),
              h("div", { class: "nd-ctrl-2col" }, [
                h("div", { class: "nd-field" }, [
                  h("span", { class: "nd-ctrl-label" }, "Font Family"),
                  h(
                    "select",
                    { class: "nd-mini-select", id: "nd-css-font" },
                    GOOGLE_FONTS.map((f) => h("option", { value: f }, f || "Original font"))
                  ),
                ]),
                h("div", { class: "nd-field" }, [
                  h("span", { class: "nd-ctrl-label" }, "Weight"),
                  h(
                    "select",
                    { class: "nd-mini-select", id: "nd-css-weight" },
                    ["", "300", "400", "500", "600", "700", "800", "900"].map((w) =>
                      h("option", { value: w }, w || "Original")
                    )
                  ),
                ]),
              ]),
              h("div", { class: "nd-ctrl-row" }, [
                h("span", { class: "nd-ctrl-label" }, "Font Size"),
                h("input", { type: "range", class: "nd-range", id: "nd-css-fsize", min: "10", max: "72", step: "1", value: "14" }),
                h("span", { class: "nd-ctrl-val", id: "nd-val-fsize" }, "14px"),
              ]),
              h("div", { class: "nd-ctrl-row" }, [
                h("span", { class: "nd-ctrl-label" }, "Line Ht"),
                h("input", { type: "range", class: "nd-range", id: "nd-css-lh", min: "0.9", max: "2.2", step: "0.05", value: "1.4" }),
                h("span", { class: "nd-ctrl-val", id: "nd-val-lh" }, "1.4"),
              ]),
            ]),

            h("div", { class: "nd-style-group" }, [
              h("span", { class: "nd-style-group-title" }, "Colors & Border"),
              h("div", { class: "nd-ctrl-2col" }, [
                h("div", { class: "nd-field" }, [
                  h("span", { class: "nd-ctrl-label" }, "Text Color"),
                  h("div", { class: "nd-color-row" }, [
                    h("input", { type: "color", class: "nd-color-swatch", id: "nd-css-color", value: "#0a0a0d" }),
                    h("span", { class: "nd-color-hex", id: "nd-val-color" }, "#0a0a0d"),
                  ]),
                ]),
                h("div", { class: "nd-field" }, [
                  h("span", { class: "nd-ctrl-label" }, "Background"),
                  h("div", { class: "nd-color-row" }, [
                    h("input", { type: "color", class: "nd-color-swatch", id: "nd-css-bg", value: "#ffffff" }),
                    h("span", { class: "nd-color-hex", id: "nd-val-bg" }, "#ffffff"),
                  ]),
                ]),
              ]),
              h("div", { class: "nd-ctrl-row" }, [
                h("span", { class: "nd-ctrl-label" }, "Border"),
                h("input", { type: "range", class: "nd-range", id: "nd-css-bw", min: "0", max: "8", step: "1", value: "0" }),
                h("span", { class: "nd-ctrl-val", id: "nd-val-bw" }, "0px"),
              ]),
            ]),

            h("div", { class: "nd-style-group" }, [
              h("span", { class: "nd-style-group-title" }, "Custom CSS (Any Property)"),
              h("input", { type: "text", class: "nd-mini-input", id: "nd-css-custom", placeholder: "e.g. letter-spacing: 0.04em; text-transform: uppercase" }),
            ]),
          ]),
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

    h("div", { class: "nd-shell is-collapsed", id: "nd-shell" }, [
      h("div", { class: "nd-drawer", id: "nd-drawer" }, [
        h("div", { class: "nd-dither-strip" }),
        h("div", { class: "nd-drawer-header" }, [
          h("span", { id: "nd-drawer-title" }, "Comments (0)"),
          h("div", { style: "display:flex;align-items:center;gap:4px;" }, [
            h("button", { class: "nd-btn nd-btn-danger", id: "nd-clear-item", style: "padding:2px 7px;font-size:11.5px;display:none;" }, "Clear"),
            h("button", { class: "nd-btn nd-btn-ghost", id: "nd-sc-open", style: "padding:2px 7px;font-size:11.5px;", "data-tip": "Shortcuts", "data-kbd": "K" }, "K"),
            h("button", { class: "nd-btn nd-btn-ghost", id: "nd-drawer-close", style: "padding:2px 6px;font-size:11.5px;" }, "Hide"),
          ]),
        ]),
        h("div", { class: "nd-drawer-cmd-wrap" }, [
          h("input", { type: "text", class: "nd-dd-input", id: "nd-cmd-input", placeholder: "Optional overall command for your agent...", autocomplete: "off" }),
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
        h("div", { class: "nd-orb-pill", id: "nd-orb-pill", "data-tip": "Open Nudge", "data-kbd": "\\" }, [
          h("canvas", { class: "nd-orb-canvas", id: "nd-orb-collapsed", width: "68", height: "68" }),
          h("span", { class: "nd-orb-badge", id: "nd-orb-badge" }, "0"),
        ]),

        h("div", { class: "nd-compact-wrap", id: "nd-compact-wrap" }, [
          h("button", { class: "nd-close-orb", id: "nd-collapse-btn", type: "button", "aria-label": "Collapse to orb", "data-tip": "Collapse", "data-kbd": "\\" }, [iconEl("x")]),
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
              h("button", { class: "nd-tool-btn t-tt-trigger", id: "nd-reset-all-dock-btn", type: "button", "aria-label": "Reset All Page Tweaks", "data-tip": "Reset All Tweaks", "data-kbd": "⇧R" }, [iconEl("reset")]),
              h("button", { class: "nd-tool-btn nd-theme-mini t-tt-trigger", id: "nd-freeze-btn", type: "button", "aria-label": "Freeze Animations", "data-tip": "Freeze Motion", "data-kbd": "⇧F" }, [
                h("span", { class: "t-icon-swap", id: "nd-freeze-swap", "data-state": "a", "aria-hidden": "true" }, [
                  h("span", { class: "t-icon", "data-icon": "a" }, [iconEl("pause")]),
                  h("span", { class: "t-icon", "data-icon": "b" }, [iconEl("play")]),
                ]),
              ]),
              h("button", { class: "nd-tool-btn nd-theme-mini t-tt-trigger", id: "nd-sound-btn", type: "button", "aria-label": "Toggle Sound", "data-tip": "Sound On", "data-kbd": "M" }, [
                h("span", { class: "t-icon-swap", id: "nd-sound-swap", "data-state": "a", "aria-hidden": "true" }, [
                  h("span", { class: "t-icon", "data-icon": "a" }, [iconEl("volumeOn")]),
                  h("span", { class: "t-icon", "data-icon": "b" }, [iconEl("volumeOff")]),
                ]),
              ]),
              h("button", { class: "nd-tool-btn nd-theme-mini t-tt-trigger", id: "nd-theme-btn", type: "button", "aria-label": "Switch Theme", "data-tip": "Switch Theme", "data-kbd": "D" }, [
                h("span", { class: "t-icon-swap", id: "nd-theme-swap", "data-state": "a", "aria-hidden": "true" }, [
                  h("span", { class: "t-icon", "data-icon": "a" }, [iconEl("moon")]),
                  h("span", { class: "t-icon", "data-icon": "b" }, [iconEl("sun")]),
                ]),
              ]),
            ]),
            h("span", { class: "nd-sep" }),
            h("button", { class: "nd-stop-btn", id: "nd-stop-btn", type: "button", "data-tip": "Stop Nudge", "data-kbd": "Alt⇧A" }, [
              iconEl("power"),
              h("span", null, "Stop"),
            ]),
            h("button", { class: "nd-cap", id: "nd-copy-btn", type: "button", disabled: "true", "data-tip": "Copy Context", "data-kbd": "Ctrl⇧X" }, [
              h("span", { class: "t-icon-swap", id: "nd-copy-swap", "data-state": "a", "aria-hidden": "true" }, [
                h("span", { class: "t-icon", "data-icon": "a" }, [iconEl("copy")]),
                h("span", { class: "t-icon", "data-icon": "b" }, [iconEl("check")]),
              ]),
              h("span", { class: "t-morph", id: "nd-copy-label", "aria-live": "polite" }, "Copy"),
            ]),
          ]),
        ]),
      ]),
    ]),

    h("div", { class: "nd-lightbox", id: "nd-lightbox" }, [
      h("div", { class: "nd-lightbox-card" }, [
        h("div", { class: "nd-dither-strip" }),
        h("div", { class: "nd-lightbox-head" }, [
          h("span", { class: "nd-lightbox-title" }, [h("span", { class: "nd-pixel-sq" }), "Annotated Screenshot"]),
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
        h("div", { class: "nd-dither-strip" }),
        h("div", { class: "nd-lightbox-head" }, [
          h("span", { class: "nd-lightbox-title" }, [h("span", { class: "nd-pixel-sq" }), "Keyboard Shortcuts"]),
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

    /* Tier 2: DialKit Resizable Right Inspector Sidebar */
    h("aside", { class: "nd-sidebar", id: "nd-sidebar", "aria-label": "Nudge Inspector Sidebar" }, [
      h("div", { class: "nd-sb-resize", id: "nd-sb-resize" }),
      h("div", { class: "nd-sb-header" }, [
        h("div", { class: "nd-sb-tabs" }, [
          h("button", { type: "button", class: "nd-sb-tab active", id: "nd-sb-tab-props" }, "Properties"),
          h("button", { type: "button", class: "nd-sb-tab", id: "nd-sb-tab-code" }, "Code"),
        ]),
        h("div", { style: "display:flex;align-items:center;gap:3px;" }, [
          h("button", { type: "button", class: "nd-btn nd-icon-btn", id: "nd-sb-compare", "data-tip": "Hold to Compare Original (\\)" }, [iconEl("compare")]),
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

    /* Detachable Color Picker v2 (Solid + Opacity + Gradient, Canvas 2D) */
    h("div", { class: "nd-cp-pop", id: "nd-cp-pop" }, [
      h("div", { class: "nd-cp-header", id: "nd-cp-header", "data-tip": "Drag to detach & move" }, [
        h("div", { class: "nd-cp-title-wrap" }, [
          h("span", { class: "nd-cp-grip" }, iconEl("grip")),
          h("span", { id: "nd-cp-title" }, "Color"),
        ]),
        h("button", { type: "button", class: "nd-cp-close", id: "nd-cp-close", "data-tip": "Close" }, iconEl("x")),
      ]),
      h("div", { class: "nd-cp-modes", id: "nd-cp-modes" }, [
        h("button", { type: "button", class: "nd-cp-mode-btn active", id: "nd-cp-mode-solid" }, "Solid"),
        h("button", { type: "button", class: "nd-cp-mode-btn", id: "nd-cp-mode-grad" }, "Gradient"),
      ]),
      h("div", { class: "nd-cp-grad-panel", id: "nd-cp-grad-panel" }, [
        h("div", { class: "nd-cp-grad-bar-wrap", id: "nd-cp-grad-bar-wrap", "data-tip": "Click to add stop · Drag stops" }, [
          h("canvas", { class: "nd-cp-grad-canvas", id: "nd-cp-grad-canvas", width: "230", height: "18" }),
          h("div", { id: "nd-cp-grad-stops" }),
        ]),
        h("div", { class: "nd-cp-grad-controls" }, [
          h("button", { type: "button", class: "nd-cp-grad-btn active", id: "nd-cp-grad-linear" }, "Linear"),
          h("button", { type: "button", class: "nd-cp-grad-btn", id: "nd-cp-grad-radial" }, "Radial"),
          h("input", { type: "text", class: "nd-cp-angle-input", id: "nd-cp-angle-input", value: "135°", "data-tip": "Drag or type angle" }),
          h("button", { type: "button", class: "nd-cp-grad-btn", id: "nd-cp-stop-add", "data-tip": "Add stop" }, "+"),
          h("button", { type: "button", class: "nd-cp-grad-btn", id: "nd-cp-stop-del", "data-tip": "Remove stop" }, "−"),
        ]),
      ]),
      h("div", { class: "nd-cp-sv-wrap", id: "nd-cp-sv-wrap" }, [
        h("canvas", { class: "nd-cp-sv-canvas", id: "nd-cp-sv-canvas", width: "230", height: "124" }),
        h("div", { class: "nd-cp-sv-thumb", id: "nd-cp-sv-thumb" }),
      ]),
      h("div", { class: "nd-cp-hue-wrap", id: "nd-cp-hue-wrap" }, [
        h("canvas", { class: "nd-cp-hue-canvas", id: "nd-cp-hue-canvas", width: "230", height: "12" }),
        h("div", { class: "nd-cp-hue-thumb", id: "nd-cp-hue-thumb" }),
      ]),
      h("div", { class: "nd-cp-alpha-row" }, [
        h("div", { class: "nd-cp-alpha-wrap", id: "nd-cp-alpha-wrap", "data-tip": "Drag to adjust color opacity" }, [
          h("canvas", { class: "nd-cp-alpha-canvas", id: "nd-cp-alpha-canvas", width: "230", height: "28" }),
          h("div", { class: "nd-cp-alpha-pin", id: "nd-cp-alpha-thumb" }),
          h("span", { class: "nd-cp-alpha-label" }, "Opacity"),
          h("span", { class: "nd-cp-alpha-val", id: "nd-cp-alpha-val" }, "100%"),
        ]),
      ]),
      h("div", { class: "nd-cp-presets", id: "nd-cp-presets" }),
      h("div", { class: "nd-cp-hex-row" }, [
        h("input", { type: "text", class: "nd-mini-input", id: "nd-cp-hex-input", placeholder: "#111111" }),
        h("button", { type: "button", class: "nd-btn", id: "nd-cp-none-btn", style: "height:30px;padding:0 9px;font-size:11px;" }, "None"),
      ]),
    ]),

    h("div", { class: "nd-font-menu", id: "nd-font-menu" }),
    h("div", { class: "nd-guides-layer", id: "nd-guides-layer" }),
    h("div", { class: "nd-welcome-backdrop", id: "nd-welcome-backdrop" }, [
      h("div", { class: "nd-welcome-card" }, [
        h("div", { class: "nd-welcome-top" }, [
          h("div", { class: "nd-welcome-brand" }, [
            h("img", { class: "nd-welcome-logo", src: ICON_URI, alt: "Nudge" }),
            h("div", null, [
              h("h3", { class: "nd-welcome-title" }, "Quick Controls Guide"),
              h("p", { class: "nd-welcome-sub" }, "Inspect, tweak live CSS, pin notes & copy clean context for your AI agent."),
            ]),
          ]),
          h("button", { type: "button", class: "nd-cp-close", id: "nd-welcome-close", "data-tip": "Close" }, [iconEl("x")]),
        ]),
        h("div", { class: "nd-welcome-grid" }, [
          h("div", { class: "nd-welcome-item" }, [
            h("div", { class: "nd-welcome-item-head" }, [h("span", null, "Quick Comment"), h("span", { class: "nd-welcome-kbd" }, "C")]),
            h("div", { class: "nd-welcome-item-desc" }, "Toggle Figma-style comment cursor to click & pin notes directly."),
          ]),
          h("div", { class: "nd-welcome-item" }, [
            h("div", { class: "nd-welcome-item-head" }, [h("span", null, "Drag-Scrub Numbers"), h("span", { class: "nd-welcome-kbd" }, "Drag ↔")]),
            h("div", { class: "nd-welcome-item-desc" }, "Drag left/right on any size or spacing input (Shift for 5×)."),
          ]),
          h("div", { class: "nd-welcome-item" }, [
            h("div", { class: "nd-welcome-item-head" }, [h("span", null, "Hold to Compare"), h("span", { class: "nd-welcome-kbd" }, "\\")]),
            h("div", { class: "nd-welcome-item-desc" }, "Hold backslash or the split icon to flash original vs tweaked."),
          ]),
          h("div", { class: "nd-welcome-item" }, [
            h("div", { class: "nd-welcome-item-head" }, [h("span", null, "Spacing Guides"), h("span", { class: "nd-welcome-kbd" }, "Alt + Hover")]),
            h("div", { class: "nd-welcome-item-desc" }, "Measure live pixel distances from the selected element."),
          ]),
          h("div", { class: "nd-welcome-item" }, [
            h("div", { class: "nd-welcome-item-head" }, [h("span", null, "Undo / Redo"), h("span", { class: "nd-welcome-kbd" }, "Ctrl Z / Y")]),
            h("div", { class: "nd-welcome-item-desc" }, "Step back/forward or click any blue dot to reset one property."),
          ]),
          h("div", { class: "nd-welcome-item" }, [
            h("div", { class: "nd-welcome-item-head" }, [h("span", null, "Reset Page Tweaks"), h("span", { class: "nd-welcome-kbd" }, "⇧ R")]),
            h("div", { class: "nd-welcome-item-desc" }, "Revert every live CSS tweak on the screen in one click."),
          ]),
        ]),
        h("div", { class: "nd-welcome-footer" }, [
          h("span", { class: "nd-welcome-hint" }, "Press K anytime to view all shortcuts."),
          h("button", { type: "button", class: "nd-btn nd-btn-primary", id: "nd-welcome-start" }, "Start Nudging"),
        ]),
      ]),
    ]),
    h("div", { class: "nd-tip", id: "nd-tip", role: "tooltip", "data-show": "false" }),
    h("div", { class: "nd-toast", id: "nd-toast" }, [
      h("span", { class: "nd-pixel-sq" }),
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
  const elRegionBox = $("nd-region-box");
  const elHoverLabel = $("nd-hover-label");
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
  const elTabComment = $("nd-tab-comment");
  const elTabStyle = $("nd-tab-style");
  const elPaneComment = $("nd-pane-comment");
  const elPaneStyle = $("nd-pane-style");
  const elStyleCount = $("nd-style-count");
  const elStyleStatus = $("nd-style-status");
  const elTweakUndo = $("nd-tweak-undo");
  const elTweakRedo = $("nd-tweak-redo");
  const elTweakReset = $("nd-tweak-reset");

  const elCssRadius = $("nd-css-radius");
  const elValRadius = $("nd-val-radius");
  const elCssPadding = $("nd-css-padding");
  const elValPadding = $("nd-val-padding");
  const elCssGap = $("nd-css-gap");
  const elValGap = $("nd-val-gap");
  const elCssOpacity = $("nd-css-opacity");
  const elValOpacity = $("nd-val-opacity");
  const elCssWidth = $("nd-css-width");
  const elCssHeight = $("nd-css-height");
  const elCssFont = $("nd-css-font");
  const elCssWeight = $("nd-css-weight");
  const elCssFsize = $("nd-css-fsize");
  const elValFsize = $("nd-val-fsize");
  const elCssLh = $("nd-css-lh");
  const elValLh = $("nd-val-lh");
  const elCssColor = $("nd-css-color");
  const elValColor = $("nd-val-color");
  const elCssBg = $("nd-css-bg");
  const elValBg = $("nd-val-bg");
  const elCssBw = $("nd-css-bw");
  const elValBw = $("nd-val-bw");
  const elCssCustom = $("nd-css-custom");

  function setPopTab(tab) {
    state.popTab = tab;
    elTabComment.classList.toggle("active", tab === "comment");
    elTabStyle.classList.toggle("active", tab === "style");
    elPaneComment.classList.toggle("active", tab === "comment");
    elPaneStyle.classList.toggle("active", tab === "style");
  }

  function syncTweakMetaUI() {
    const cnt = countActiveTweaks(currentTweaks());
    elStyleCount.textContent = String(cnt);
    elStyleCount.classList.toggle("visible", cnt > 0);
    elStyleStatus.textContent = cnt === 1 ? "1 CSS tweak" : `${cnt} CSS tweaks`;
    elTweakUndo.disabled = tweakSession.index <= 0;
    elTweakRedo.disabled = tweakSession.index >= tweakSession.history.length - 1;
    elTweakReset.disabled = cnt === 0;
    if (typeof elSbStatus !== "undefined" && elSbStatus) {
      if (elSbStatus) elSbStatus.textContent = cnt === 1 ? "1 CSS tweak" : `${cnt} CSS tweaks`;
      if (elSbUndo) elSbUndo.disabled = tweakSession.index <= 0;
      if (elSbRedo) elSbRedo.disabled = tweakSession.index >= tweakSession.history.length - 1;
      if (elSbReset) elSbReset.disabled = cnt === 0;
    if (elSbResetAllBtn) elSbResetAllBtn.disabled = tweakedElementsSet.size === 0 && cnt === 0;
      if (state.sidebarOpen && state.sidebarTab === "code") renderSidebarCode();
    }
  }

  function syncTweakControlsUI() {
    const el = tweakSession.el;
    const tw = currentTweaks();
    const cs = el && document.contains(el) ? window.getComputedStyle(el) : null;

    const rNum = Math.round(parseFloat(tw["border-radius"] || (cs && cs.borderRadius) || 0)) || 0;
    elCssRadius.value = String(Math.min(64, rNum));
    elValRadius.textContent = `${rNum}px`;

    const pNum = Math.round(parseFloat(tw.padding || (cs && cs.paddingTop) || 0)) || 0;
    elCssPadding.value = String(Math.min(64, pNum));
    elValPadding.textContent = `${pNum}px`;

    const gNum = Math.round(parseFloat(tw.gap || (cs && cs.gap) || 0)) || 0;
    elCssGap.value = String(Math.min(48, gNum));
    elValGap.textContent = `${gNum}px`;

    const opPct = Math.round(parseFloat(tw.opacity || (cs && cs.opacity) || 1) * 100);
    elCssOpacity.value = String(Math.max(0, Math.min(100, opPct)));
    elValOpacity.textContent = `${opPct}%`;

    elCssWidth.value = tw.width || "";
    elCssHeight.value = tw.height || "";

    const famRaw = (tw["font-family"] || "").replace(/["']/g, "").split(",")[0].trim();
    elCssFont.value = GOOGLE_FONTS.includes(famRaw) ? famRaw : "";
    elCssWeight.value = tw["font-weight"] || "";

    const fsNum = Math.round(parseFloat(tw["font-size"] || (cs && cs.fontSize) || 14)) || 14;
    elCssFsize.value = String(Math.max(10, Math.min(72, fsNum)));
    elValFsize.textContent = `${fsNum}px`;

    const lhRaw = tw["line-height"] || (cs && cs.lineHeight && cs.fontSize ? (parseFloat(cs.lineHeight) / parseFloat(cs.fontSize)).toFixed(2) : "1.4");
    const lhNum = isNaN(parseFloat(lhRaw)) ? 1.4 : parseFloat(lhRaw);
    elCssLh.value = String(Math.max(0.9, Math.min(2.2, lhNum)));
    elValLh.textContent = lhNum.toFixed(2);

    const colHex = tw.color && tw.color.startsWith("#") ? tw.color : rgbToHex((cs && cs.color) || "#0a0a0d");
    elCssColor.value = colHex;
    elValColor.textContent = colHex;

    const bgHex = tw["background-color"] && tw["background-color"].startsWith("#") ? tw["background-color"] : rgbToHex((cs && cs.backgroundColor) || "#ffffff");
    elCssBg.value = bgHex;
    elValBg.textContent = bgHex;

    const bwNum = Math.round(parseFloat(tw["border-width"] || (cs && cs.borderTopWidth) || 0)) || 0;
    elCssBw.value = String(Math.min(8, bwNum));
    elValBw.textContent = `${bwNum}px`;

    elCssCustom.value = tw.__custom__ || "";
    syncTweakMetaUI();
  }

  elTabComment.addEventListener("click", () => { playSound("modeSwitch"); setPopTab("comment"); });
  elTabStyle.addEventListener("click", () => { playSound("modeSwitch"); setPopTab("style"); syncTweakControlsUI(); });

  elTweakUndo.addEventListener("click", undoTweak);
  elTweakRedo.addEventListener("click", redoTweak);
  elTweakReset.addEventListener("click", resetTweaks);

  elCssRadius.addEventListener("input", () => { elValRadius.textContent = `${elCssRadius.value}px`; setTweakProp("border-radius", `${elCssRadius.value}px`); });
  elCssPadding.addEventListener("input", () => { elValPadding.textContent = `${elCssPadding.value}px`; setTweakProp("padding", `${elCssPadding.value}px`); });
  elCssGap.addEventListener("input", () => { elValGap.textContent = `${elCssGap.value}px`; setTweakProp("gap", `${elCssGap.value}px`); });
  elCssOpacity.addEventListener("input", () => { elValOpacity.textContent = `${elCssOpacity.value}%`; setTweakProp("opacity", (Number(elCssOpacity.value) / 100).toFixed(2)); });
  elCssWidth.addEventListener("change", () => setTweakProp("width", elCssWidth.value.trim(), true));
  elCssHeight.addEventListener("change", () => setTweakProp("height", elCssHeight.value.trim(), true));
  elCssFont.addEventListener("change", () => setTweakProp("font-family", elCssFont.value ? `"${elCssFont.value}", sans-serif` : "", true));
  elCssWeight.addEventListener("change", () => setTweakProp("font-weight", elCssWeight.value, true));
  elCssFsize.addEventListener("input", () => { elValFsize.textContent = `${elCssFsize.value}px`; setTweakProp("font-size", `${elCssFsize.value}px`); });
  elCssLh.addEventListener("input", () => { elValLh.textContent = Number(elCssLh.value).toFixed(2); setTweakProp("line-height", elCssLh.value); });
  elCssColor.addEventListener("input", () => { elValColor.textContent = elCssColor.value; setTweakProp("color", elCssColor.value); });
  elCssBg.addEventListener("input", () => { elValBg.textContent = elCssBg.value; setTweakProp("background-color", elCssBg.value); });
  elCssBw.addEventListener("input", () => { elValBw.textContent = `${elCssBw.value}px`; setTweakProp("border-width", `${elCssBw.value}px`); });
  elCssCustom.addEventListener("change", () => setTweakProp("__custom__", elCssCustom.value.trim(), true));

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
  const elResetAllDockBtn = $("nd-reset-all-dock-btn");

  // ---------------------------------------------------------------------------
  // v9.0: Hold-to-Compare Original (A/B Flash) & Figma Alt-Hover Distance Guides
  // ---------------------------------------------------------------------------
  const elSbCompare = $("nd-sb-compare");
  const elFontMenu = $("nd-font-menu");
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
      elSbCompare.setPointerCapture(e.pointerId);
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

  function closeFontMenu() {
    if (elFontMenu) elFontMenu.classList.remove("open");
  }

  // Central cleanup so zero ghost menus/guides ever remain on Stop / Close / Esc / Switch
  function closeAllFloatingPopups(resetModes = false) {
    closeFontMenu();
    closeColorPicker();
    closeCtxSub();
    clearDistanceGuides();
    endCompareOriginal();
    if (resetModes) {
      state.commentMode = false;
      state.shortcutsOpen = false;
      const wb = $("nd-welcome-backdrop");
      if (wb) wb.classList.remove("open");
    }
  }

  // Stop wheel events on the font dropdown from scrolling the sidebar underneath
  if (elFontMenu) {
    elFontMenu.addEventListener("wheel", (e) => { e.stopPropagation(); }, { passive: true });
  }

  function createFontPicker(currentFont, onSelect) {
    const labelSpan = h("span", {
      class: "nd-font-trigger-name",
      style: currentFont ? `font-family:"${currentFont}", sans-serif` : "",
    }, currentFont || "Original font");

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
      ensureAllPreviewFontsLoaded();
      elFontMenu.replaceChildren();

      const searchInput = h("input", {
        type: "text",
        class: "nd-font-search",
        placeholder: "Search fonts…",
        autocomplete: "off",
      });
      const listWrap = h("div", { class: "nd-font-list" });

      const renderFontOptions = (query) => {
        listWrap.replaceChildren();
        const q = (query || "").trim().toLowerCase();
        const matches = GOOGLE_FONTS.filter((f) => {
          const name = (f || "Original font").toLowerCase();
          return !q || name.includes(q);
        });
        if (!matches.length) {
          listWrap.appendChild(h("div", { class: "nd-font-empty" }, "No matching fonts"));
          return;
        }
        matches.forEach((f) => {
          const isAct = f === currentFont;
          const opt = h("button", {
            type: "button",
            class: "nd-font-opt" + (isAct ? " active" : ""),
            style: f ? `font-family:"${f}", sans-serif` : "",
          }, [
            h("span", null, f || "Original font"),
            isAct ? iconEl("check") : null,
          ]);
          opt.addEventListener("click", (ev) => {
            ev.stopPropagation();
            closeFontMenu();
            playSound("modeSwitch");
            onSelect(f);
          });
          listWrap.appendChild(opt);
          if (f && f !== "system-ui" && typeof IntersectionObserver !== "undefined") { const io = new IntersectionObserver((entries) => { if (entries.some((en) => en.isIntersecting)) { io.disconnect(); ensureGoogleFont(f); } }, { root: listWrap, threshold: 0.1 }); io.observe(opt); }
        });
      };

      searchInput.addEventListener("input", () => renderFontOptions(searchInput.value));
      searchInput.addEventListener("keydown", (ev) => {
        ev.stopPropagation();
        if (ev.key === "Escape") { closeFontMenu(); return; }
        if (ev.key === "Enter") {
          const firstBtn = listWrap.querySelector(".nd-font-opt");
          if (firstBtn) firstBtn.click();
        }
      });
      searchInput.addEventListener("click", (ev) => ev.stopPropagation());

      renderFontOptions("");
      elFontMenu.append(
        h("div", { class: "nd-font-search-wrap" }, [searchInput]),
        listWrap
      );

      const r = trigger.getBoundingClientRect();
      elFontMenu.classList.add("open");
      requestAnimationFrame(() => {
        const mw = elFontMenu.offsetWidth || 214;
        const mh = elFontMenu.offsetHeight || 280;
        const left = Math.max(8, Math.min(window.innerWidth - mw - 8, r.right - mw));
        const top = r.bottom + mh + 10 < window.innerHeight ? r.bottom + 4 : Math.max(8, r.top - mh - 4);
        elFontMenu.style.left = `${Math.round(left)}px`;
        elFontMenu.style.top = `${Math.round(top)}px`;
        searchInput.focus();
      });
    });

    return h("div", { class: "nd-font-picker" }, [trigger]);
  }

  // One-Time First-Launch Welcome Guide (top frame only, stored once per install)
  const elWelcomeBackdrop = $("nd-welcome-backdrop");
  const elWelcomeClose = $("nd-welcome-close");
  const elWelcomeStart = $("nd-welcome-start");
  const WELCOME_KEY = "nudge_onboarded_v9";

  function dismissWelcomeGuide() {
    if (elWelcomeBackdrop) elWelcomeBackdrop.classList.remove("open");
    try {
      if (api && api.storage && api.storage.local) api.storage.local.set({ [WELCOME_KEY]: true });
    } catch (_) {}
    window.__NUDGE_WELCOMED__ = true;
  }

  if (elWelcomeClose) elWelcomeClose.addEventListener("click", dismissWelcomeGuide);
  if (elWelcomeStart) elWelcomeStart.addEventListener("click", dismissWelcomeGuide);
  if (elWelcomeBackdrop) {
    elWelcomeBackdrop.addEventListener("click", (e) => {
      if (e.target === elWelcomeBackdrop) dismissWelcomeGuide();
    });
  }

  function maybeShowFirstLaunchGuide() {
    if (IS_CHILD_FRAME || !elWelcomeBackdrop) return;
    const checkLocal = () => {
      if (window.__NUDGE_WELCOMED__) return;
      elWelcomeBackdrop.classList.add("open");
    };
    if (api && api.storage && api.storage.local && api.storage.local.get) {
      api.storage.local.get(WELCOME_KEY).then((res) => {
        if (!res || !res[WELCOME_KEY]) checkLocal();
      }).catch(checkLocal);
    } else {
      checkLocal();
    }
  }
  setTimeout(maybeShowFirstLaunchGuide, 450);

  const elSbResetAllBtn = $("nd-sb-reset-all-btn");
  if (elResetAllDockBtn) elResetAllDockBtn.addEventListener("click", () => resetAllPageTweaks(false));
  if (elSbResetAllBtn) elSbResetAllBtn.addEventListener("click", () => resetAllPageTweaks(false));
  const elSbReset = $("nd-sb-reset");
  const elSbClose = $("nd-sb-close");
  const elLayersBox = $("nd-layers-box");
  const elSbBodyProps = $("nd-sb-body-props");
  const elSbBodyCode = $("nd-sb-body-code");
  const elSbCodePre = $("nd-sb-code-pre");
  const elSbStatus = $("nd-sb-status");
  const elSbCommentBtn = $("nd-sb-comment-btn");
  const elSbSaveBtn = $("nd-sb-save-btn");

  function createStepper({ value, unit = "px", units = null, step = 1, min = -999, max = 9999, allowAuto = false, onChange }) {
    let curUnit = unit;
    let numVal = parseFloat(value);
    const isAuto = allowAuto && (value === "auto" || isNaN(numVal));
    const input = h("input", {
      type: "text",
      class: "dk-step-input",
      value: isAuto ? "auto" : String(Math.round(numVal * 100) / 100),
    });

    const emit = (raw) => {
      if (allowAuto && (raw === "" || raw === "auto")) {
        input.value = "auto";
        onChange("auto");
        return;
      }
      const n = parseFloat(raw);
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

    btnDec.addEventListener("click", (e) => bump(-1, e.shiftKey ? 10 : 1));
    btnInc.addEventListener("click", (e) => bump(1, e.shiftKey ? 10 : 1));
    input.addEventListener("change", () => emit(input.value.trim()));
    input.addEventListener("keydown", (e) => {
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
    };
    attachScrub(input);
    attachScrub(unitSpan);

    return h("div", { class: "dk-stepper" }, [
      btnDec,
      input,
      unitSpan,
      btnInc,
    ]);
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
      const ratio = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      pct = Math.round(ratio * 100);
      fill.style.width = `${pct}%`;
      handle.style.left = `${pct}%`;
      valSpan.textContent = `${pct}%`;
      onChange((pct / 100).toFixed(2));
    };

    let dragging = false;
    row.addEventListener("pointerdown", (e) => {
      dragging = true;
      row.classList.add("is-active");
      row.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    row.addEventListener("pointermove", (e) => { if (dragging) updateFromClientX(e.clientX); });
    row.addEventListener("pointerup", () => {
      dragging = false;
      row.classList.remove("is-active");
    });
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
  const elCpModeGrad = $("nd-cp-mode-grad");
  const elCpGradPanel = $("nd-cp-grad-panel");
  const elCpGradBarWrap = $("nd-cp-grad-bar-wrap");
  const elCpGradCanvas = $("nd-cp-grad-canvas");
  const elCpGradStops = $("nd-cp-grad-stops");
  const elCpGradLinear = $("nd-cp-grad-linear");
  const elCpGradRadial = $("nd-cp-grad-radial");
  const elCpAngleInput = $("nd-cp-angle-input");
  const elCpStopAdd = $("nd-cp-stop-add");
  const elCpStopDel = $("nd-cp-stop-del");
  const elCpSvWrap = $("nd-cp-sv-wrap");
  const elCpSvCanvas = $("nd-cp-sv-canvas");
  const elCpSvThumb = $("nd-cp-sv-thumb");
  const elCpHueWrap = $("nd-cp-hue-wrap");
  const elCpHueCanvas = $("nd-cp-hue-canvas");
  const elCpHueThumb = $("nd-cp-hue-thumb");
  const elCpAlphaWrap = $("nd-cp-alpha-wrap");
  const elCpAlphaCanvas = $("nd-cp-alpha-canvas");
  const elCpAlphaThumb = $("nd-cp-alpha-thumb");
  const elCpAlphaVal = $("nd-cp-alpha-val");
  const elCpPresets = $("nd-cp-presets");
  const elCpHexInput = $("nd-cp-hex-input");
  const elCpNoneBtn = $("nd-cp-none-btn");

  const CP_PRESETS = [
    "#0A0A0D", "#27272A", "#52525B", "#A1A1AA", "#E4E4E7", "#F4F4F5", "#FFFFFF",
    "#2563EB", "#3B82F6", "#0EA5E9", "#10B981", "#F59E0B", "#FF5A1F", "#EF4444",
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
    stops: [
      { pos: 0, h: 221, s: 0.84, v: 0.92, a: 1 },
      { pos: 100, h: 270, s: 0.72, v: 0.92, a: 1 },
    ],
    activeStop: 0,
    onPick: null,
    anchor: null,
  };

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
      ? `${fn}(circle, ${parts})`
      : `${fn}(${Math.round(cpState.gradAngle)}deg, ${parts})`;
  }

  function emitCpColor() {
    if (!cpState.onPick) return;
    if (cpState.mode === "gradient" && cpState.allowGradient) {
      cpState.onPick(buildGradientCssString());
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

  function drawCpGradientBar() {
    if (cpState.mode !== "gradient") return;
    const gCtx = elCpGradCanvas.getContext("2d");
    const gw = elCpGradCanvas.width, gh = elCpGradCanvas.height;
    // Draw checkerboard base
    for (let y = 0; y < gh; y += 6) {
      for (let x = 0; x < gw; x += 6) {
        gCtx.fillStyle = ((x / 6 + y / 6) % 2 === 0) ? "#e4e4e7" : "#a1a1aa";
        gCtx.fillRect(x, y, 6, 6);
      }
    }
    // Interpolate stops pixel-by-pixel on Canvas 2D
    const sorted = cpState.stops.slice().sort((a, b) => a.pos - b.pos);
    for (let x = 0; x < gw; x++) {
      const pct = (x / (gw - 1)) * 100;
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

    // Render draggable stop handles
    elCpGradStops.replaceChildren();
    cpState.stops.forEach((st, idx) => {
      const handle = h("div", {
        class: "nd-cp-stop" + (idx === cpState.activeStop ? " active" : ""),
        style: `left:${st.pos}%;background:${hsvToHex(st.h, st.s, st.v)}`,
      });
      handle.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        cpState.activeStop = idx;
        cpState.h = st.h; cpState.s = st.s; cpState.v = st.v; cpState.a = st.a;
        drawCpCanvases();
        handle.setPointerCapture(e.pointerId);
        const onMove = (ev) => {
          const r = elCpGradBarWrap.getBoundingClientRect();
          st.pos = Math.max(0, Math.min(100, Math.round(((ev.clientX - r.left) / r.width) * 100)));
          handle.style.left = `${st.pos}%`;
          drawCpGradientBar();
          emitCpColor();
        };
        const onUp = () => {
          handle.removeEventListener("pointermove", onMove);
          handle.removeEventListener("pointerup", onUp);
        };
        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
      });
      elCpGradStops.appendChild(handle);
    });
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
      const { r, g, b } = hsvToRgb(cpState.h, cpState.s, cpState.v);
      aCtx.fillStyle = `rgba(${r},${g},${b},${cpState.a.toFixed(3)})`;
      aCtx.fillRect(0, 0, fillW, ah);
    }

    elCpSvThumb.style.left = `${Math.round(cpState.s * 100)}%`;
    elCpSvThumb.style.top = `${Math.round((1 - cpState.v) * 100)}%`;
    elCpHueThumb.style.left = `${Math.round((cpState.h / 360) * 100)}%`;
    elCpAlphaThumb.style.left = `${Math.round(cpState.a * 100)}%`;
    elCpAlphaVal.textContent = `${Math.round(cpState.a * 100)}%`;
    elCpHexInput.value = hsvaToCss(cpState.h, cpState.s, cpState.v, cpState.a);

    elCpModes.style.display = cpState.allowGradient ? "grid" : "none";
    elCpModeSolid.classList.toggle("active", cpState.mode === "solid");
    elCpModeGrad.classList.toggle("active", cpState.mode === "gradient");
    elCpGradPanel.classList.toggle("visible", cpState.allowGradient && cpState.mode === "gradient");
    elCpGradLinear.classList.toggle("active", cpState.gradType === "linear");
    elCpGradRadial.classList.toggle("active", cpState.gradType === "radial");
    elCpAngleInput.style.display = cpState.gradType === "linear" ? "block" : "none";
    elCpAngleInput.value = `${Math.round(cpState.gradAngle)}°`;
    if (cpState.allowGradient && cpState.mode === "gradient") drawCpGradientBar();
  }

  function closeColorPicker() {
    cpState.open = false;
    cpState.detached = false;
    elCpPop.classList.remove("open");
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
    drawCpCanvases();

    elCpPop.classList.add("open");
    if (!cpState.detached) {
      const r = anchorEl.getBoundingClientRect();
      requestAnimationFrame(() => {
        const pw = elCpPop.offsetWidth || 252;
        const ph = elCpPop.offsetHeight || 350;
        const left = Math.max(12, Math.min(window.innerWidth - pw - 12, r.left - pw - 12 > 12 ? r.left - pw - 12 : r.left));
        const top = Math.max(12, Math.min(window.innerHeight - ph - 16, r.top));
        elCpPop.style.left = `${Math.round(left)}px`;
        elCpPop.style.top = `${Math.round(top)}px`;
      });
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
    elCpHeader.setPointerCapture(e.pointerId);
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
  elCpHeader.addEventListener("pointerup", () => {
    cpDragging = false;
    elCpPop.classList.remove("is-dragging");
  });
  elCpClose.addEventListener("click", closeColorPicker);

  elCpModeSolid.addEventListener("click", () => {
    cpState.mode = "solid";
    drawCpCanvases();
    emitCpColor();
  });
  elCpModeGrad.addEventListener("click", () => {
    cpState.mode = "gradient";
    cpState.stops[0] = { pos: 0, h: cpState.h, s: cpState.s, v: cpState.v, a: cpState.a };
    cpState.activeStop = 0;
    drawCpCanvases();
    emitCpColor();
  });
  elCpGradLinear.addEventListener("click", () => { cpState.gradType = "linear"; drawCpCanvases(); emitCpColor(); });
  elCpGradRadial.addEventListener("click", () => { cpState.gradType = "radial"; drawCpCanvases(); emitCpColor(); });

  elCpStopAdd.addEventListener("click", () => {
    if (cpState.stops.length >= 5) return;
    cpState.stops.push({ pos: 50, h: (cpState.h + 40) % 360, s: cpState.s, v: cpState.v, a: cpState.a });
    cpState.activeStop = cpState.stops.length - 1;
    drawCpCanvases();
    emitCpColor();
  });
  elCpStopDel.addEventListener("click", () => {
    if (cpState.stops.length <= 2) return;
    cpState.stops.splice(cpState.activeStop, 1);
    cpState.activeStop = Math.max(0, cpState.activeStop - 1);
    const st = cpState.stops[cpState.activeStop];
    cpState.h = st.h; cpState.s = st.s; cpState.v = st.v; cpState.a = st.a;
    drawCpCanvases();
    emitCpColor();
  });

  // Angle input: type OR drag-scrub left/right via pointer capture
  let angleScrub = false, angleStartX = 0, angleStartV = 135;
  elCpAngleInput.addEventListener("pointerdown", (e) => {
    angleScrub = true;
    angleStartX = e.clientX;
    angleStartV = cpState.gradAngle;
    elCpAngleInput.setPointerCapture(e.pointerId);
  });
  elCpAngleInput.addEventListener("pointermove", (e) => {
    if (!angleScrub) return;
    const dx = e.clientX - angleStartX;
    if (Math.abs(dx) > 3) {
      cpState.gradAngle = ((angleStartV + Math.round(dx)) % 360 + 360) % 360;
      elCpAngleInput.value = `${cpState.gradAngle}°`;
      emitCpColor();
    }
  });
  elCpAngleInput.addEventListener("pointerup", () => { angleScrub = false; });
  elCpAngleInput.addEventListener("change", () => {
    const n = parseInt(elCpAngleInput.value, 10);
    if (!isNaN(n)) {
      cpState.gradAngle = ((n % 360) + 360) % 360;
      elCpAngleInput.value = `${cpState.gradAngle}°`;
      emitCpColor();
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

  const handleSvDrag = (e) => {
    const r = elCpSvWrap.getBoundingClientRect();
    cpState.s = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    cpState.v = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
    syncActiveStopFromHsva();
    drawCpCanvases();
    emitCpColor();
  };
  let svDrag = false;
  elCpSvWrap.addEventListener("pointerdown", (e) => { svDrag = true; elCpSvWrap.setPointerCapture(e.pointerId); handleSvDrag(e); });
  elCpSvWrap.addEventListener("pointermove", (e) => { if (svDrag) handleSvDrag(e); });
  elCpSvWrap.addEventListener("pointerup", () => { svDrag = false; });

  const handleHueDrag = (e) => {
    const r = elCpHueWrap.getBoundingClientRect();
    cpState.h = Math.max(0, Math.min(359.9, ((e.clientX - r.left) / r.width) * 360));
    syncActiveStopFromHsva();
    drawCpCanvases();
    emitCpColor();
  };
  let hueDrag = false;
  elCpHueWrap.addEventListener("pointerdown", (e) => { hueDrag = true; elCpHueWrap.setPointerCapture(e.pointerId); handleHueDrag(e); });
  elCpHueWrap.addEventListener("pointermove", (e) => { if (hueDrag) handleHueDrag(e); });
  elCpHueWrap.addEventListener("pointerup", () => { hueDrag = false; });

  const handleAlphaDrag = (e) => {
    const r = elCpAlphaWrap.getBoundingClientRect();
    cpState.a = Math.max(0, Math.min(1, Math.round(((e.clientX - r.left) / r.width) * 100) / 100));
    syncActiveStopFromHsva();
    drawCpCanvases();
    emitCpColor();
  };
  let alphaDrag = false;
  elCpAlphaWrap.addEventListener("pointerdown", (e) => { alphaDrag = true; elCpAlphaWrap.setPointerCapture(e.pointerId); handleAlphaDrag(e); });
  elCpAlphaWrap.addEventListener("pointermove", (e) => { if (alphaDrag) handleAlphaDrag(e); });
  elCpAlphaWrap.addEventListener("pointerup", () => { alphaDrag = false; });

  elCpHexInput.addEventListener("change", () => {
    const v = elCpHexInput.value.trim();
    if (/^#[0-9a-f]{6}$/i.test(v) || /^rgba?\(/i.test(v)) {
      const hsva = parseColorToHsva(v);
      cpState.h = hsva.h; cpState.s = hsva.s; cpState.v = hsva.v; cpState.a = hsva.a;
      syncActiveStopFromHsva();
      drawCpCanvases();
      emitCpColor();
    }
  });

  elCpNoneBtn.addEventListener("click", () => {
    if (cpState.onPick) cpState.onPick("transparent");
    closeColorPicker();
  });

  function createColorTrigger(initialVal, compact, tipLabel, onPick, allowGradient) {
    const isTrans = !initialVal || initialVal === "transparent" || initialVal === "rgba(0, 0, 0, 0)";
    const isGrad = typeof initialVal === "string" && initialVal.includes("gradient(");
    const disp = isTrans ? "None" : (isGrad ? "Gradient" : (initialVal.startsWith("#") || initialVal.startsWith("rgba(") ? initialVal : rgbToHex(initialVal)));
    const dot = h("span", { class: "nd-cp-dot" + (isTrans ? " is-none" : ""), style: isTrans ? "" : `background:${isGrad ? initialVal : disp}` });
    const txt = compact ? null : h("span", null, disp);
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
    elLayersResizer.setPointerCapture(e.pointerId);
  });
  elLayersResizer.addEventListener("pointermove", (e) => {
    if (!layersResizing) return;
    const nextH = Math.max(64, Math.min(360, layersStartH + (e.clientY - layersStartY)));
    elLayersBox.style.height = `${Math.round(nextH)}px`;
  });
  elLayersResizer.addEventListener("pointerup", () => { layersResizing = false; });

  function closeCtxSub() {
    state.ctxSubOpen = "";
    elCtxSub.classList.remove("open");
  }

  function closeContextualUI(keepTweaks = false) {
    closeCtxSub();
    elCtxPill.classList.remove("open");
    if (!keepTweaks && !state.sidebarOpen) {
      revertUnsavedTweaks();
      focusedTargetEl = null;
      elSelectedBox.classList.remove("visible");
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
    elCtxSub.classList.add("open");
    requestAnimationFrame(() => {
      const sw = elCtxSub.offsetWidth || 230;
      const sh = elCtxSub.offsetHeight || 120;
      const left = Math.max(12, Math.min(window.innerWidth - sw - 12, ar.left + ar.width / 2 - sw / 2));
      const top = ar.top - sh - 10 > 12 ? ar.top - sh - 10 : ar.bottom + 10;
      elCtxSub.style.left = `${Math.round(left)}px`;
      elCtxSub.style.top = `${Math.round(top)}px`;
    });
  }

  function renderContextualPill(el) {
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const tw = currentTweaks();
    const isTxt = isTextElement(el);
    elCtxPill.replaceChildren();

    if (isTxt) {
      // Text Contextual Pill: Color, Type/Size, Bold, Italic, Align, Comment, ••• Sidebar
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
    } else {
      // Box / Container Contextual Pill: Fill, Border, Radius, Spacing (H/V), Comment, ••• Sidebar
      elCtxPill.appendChild(createColorTrigger(tw.background || tw["background-color"] || cs.backgroundColor, true, "Fill Color", (c) => { if (c.includes("gradient(")) { setTweakProp("background-color", "", true); setTweakProp("background", c, true); } else { setTweakProp("background", "", true); setTweakProp("background-color", c, true); } }, true));

      const btnBorder = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Border" }, [iconEl("borderIcon")]);
      btnBorder.addEventListener("click", () => openCtxSub("border", btnBorder));
      elCtxPill.appendChild(btnBorder);

      const btnRad = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Corner Radius" }, [iconEl("radiusIcon")]);
      btnRad.addEventListener("click", () => openCtxSub("radius", btnRad));
      elCtxPill.appendChild(btnRad);

      const btnSpace = h("button", { type: "button", class: "nd-ctx-btn", "data-tip": "Padding & Margin" }, [iconEl("spacingIcon")]);
      btnSpace.addEventListener("click", () => openCtxSub("spacing", btnSpace));
      elCtxPill.appendChild(btnSpace);
    }

    elCtxPill.appendChild(h("span", { class: "nd-sep" }));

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
      const isHidden = node.style.visibility === "hidden";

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

      const eyeBtn = h("button", { type: "button", class: "nd-layer-eye", "data-tip": isHidden ? "Show" : "Hide" }, [
        iconEl(isHidden ? "eyeOff" : "eye"),
      ]);
      eyeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        playSound("modeSwitch");
        recordPropOriginal(node, "visibility");
        tweakedElementsSet.add(node);
        node.style.visibility = node.style.visibility === "hidden" ? "" : "hidden";
        renderLayersTree(el);
        renderDockState();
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
  }

  function renderSidebarProperties() {
    elSbBodyProps.replaceChildren();
    const el = tweakSession.el;
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const tw = currentTweaks();
    const isTxt = isTextElement(el);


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

    // 1. Typography Folder (shown first on text elements, or below on boxes)
    const buildTextFolder = () => {
      const famRaw = (tw["font-family"] || "").replace(/["']/g, "").split(",")[0].trim();
      const fontSel = createFontPicker(GOOGLE_FONTS.includes(famRaw) ? famRaw : "", (picked) => {
        setTweakProp("font-family", picked ? `"${picked}", sans-serif` : "", true);
        renderSidebarProperties();
      });

      const weightSel = h("select", { class: "nd-mini-select", style: "width:178px" }, ["", "300", "400", "500", "600", "700", "800", "900"].map((w) => h("option", { value: w }, w || "Original")));
      weightSel.value = tw["font-weight"] || "";
      weightSel.addEventListener("change", () => setTweakProp("font-weight", weightSel.value, true));

      const fsVal = parseFloat(tw["font-size"] || cs.fontSize) || 16;
      const lhVal = parseFloat(tw["line-height"]) || (cs.lineHeight && cs.fontSize ? parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) : 1.4) || 1.4;
      const lsVal = parseFloat(tw["letter-spacing"] || cs.letterSpacing) || 0;

      const colPicker = createColorTrigger(tw.color || cs.color, false, "Text Color", (c) => setTweakProp("color", c));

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
        h("div", { class: "dk-prop-row" }, [propLabel("Size", "font-size"), createStepper({ value: fsVal, unit: "px", step: 1, min: 8, max: 180, onChange: (v) => setTweakProp("font-size", v, true) })]),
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

    // 3. Layout & Spacing Folder (Steppers with clickable units + per-property reset dots)
    const layoutFolder = h("div", { class: "dk-folder" }, [
      h("div", { class: "dk-folder-head" }, "Layout & Spacing"),
      h("div", { class: "dk-prop-row" }, [h("span", { class: "dk-prop-label-wrap" }, [h("span", { class: "dk-prop-icon" }, [iconEl("padH")]), propLabel("Padding H", "padding-inline")]), createStepper({ value: parseFloat(tw["padding-inline"] || cs.paddingLeft) || 0, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 200, onChange: (v) => setTweakProp("padding-inline", v, true) })]),
      h("div", { class: "dk-prop-row" }, [h("span", { class: "dk-prop-label-wrap" }, [h("span", { class: "dk-prop-icon" }, [iconEl("padV")]), propLabel("Padding V", "padding-block")]), createStepper({ value: parseFloat(tw["padding-block"] || cs.paddingTop) || 0, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 200, onChange: (v) => setTweakProp("padding-block", v, true) })]),
      h("div", { class: "dk-prop-row" }, [propLabel("Margin H", "margin-inline"), createStepper({ value: parseFloat(tw["margin-inline"] || cs.marginLeft) || 0, unit: "px", units: ["px", "rem"], step: 2, min: -100, max: 200, onChange: (v) => setTweakProp("margin-inline", v, true) })]),
      h("div", { class: "dk-prop-row" }, [propLabel("Margin V", "margin-block"), createStepper({ value: parseFloat(tw["margin-block"] || cs.marginTop) || 0, unit: "px", units: ["px", "rem"], step: 2, min: -100, max: 200, onChange: (v) => setTweakProp("margin-block", v, true) })]),
      h("div", { class: "dk-prop-row" }, [propLabel("Gap", "gap"), createStepper({ value: parseFloat(tw.gap || cs.gap) || 0, unit: "px", units: ["px", "rem"], step: 2, min: 0, max: 120, onChange: (v) => setTweakProp("gap", v, true) })]),
    ]);

    // 4. Appearance Folder (Radius, Border Width + auto-solid, Border Color, Fill Solid/Gradient, Elevation Presets, DialKit Opacity)
    const bgPicker = createColorTrigger(tw.background || tw["background-color"] || cs.backgroundColor, false, "Fill Color", (c) => { if (c.includes("gradient(")) { setTweakProp("background-color", "", true); setTweakProp("background", c, true); } else { setTweakProp("background", "", true); setTweakProp("background-color", c, true); } }, true);
    const borderColPicker = createColorTrigger(tw["border-color"] || cs.borderTopColor, false, "Border Color", (c) => {
      if ((tw["border-style"] || cs.borderTopStyle) === "none") setTweakProp("border-style", "solid", true);
      setTweakProp("border-color", c, true);
    }, false);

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
      h("div", { class: "dk-prop-row" }, [propLabel("Radius", "border-radius"), createStepper({ value: parseFloat(tw["border-radius"] || cs.borderRadius) || 0, unit: "px", units: ["px", "%", "rem"], step: 2, min: 0, max: 200, onChange: (v) => setTweakProp("border-radius", v, true) })]),
      h("div", { class: "dk-prop-row" }, [propLabel("Border", ["border-width", "border-style"]), createStepper({ value: parseFloat(tw["border-width"] || cs.borderTopWidth) || 0, unit: "px", step: 1, min: 0, max: 24, onChange: (v) => {
        if (parseFloat(v) > 0 && (tw["border-style"] || cs.borderTopStyle) === "none") setTweakProp("border-style", "solid", true);
        else if (parseFloat(v) === 0 && tw["border-style"] === "solid") setTweakProp("border-style", "", true);
        setTweakProp("border-width", v, true);
      } })]),
      h("div", { class: "dk-prop-row" }, [propLabel("Border Color", "border-color"), borderColPicker]),
      h("div", { class: "dk-prop-row" }, [propLabel("Fill", ["background", "background-color"]), bgPicker]),
      h("div", { class: "dk-prop-row" }, [propLabel("Elevation", "box-shadow"), elevSeg]),
      createDialKitOpacitySlider(opPct, (v) => setTweakProp("opacity", v)),
      h("div", { class: "nd-field", style: "margin-top:4px" }, [
        propLabel("Custom CSS", "__custom__"),
        customIn,
      ]),
    ]);

    if (isTxt) {
      elSbBodyProps.append(buildTextFolder(), sizeFolder, layoutFolder, appearFolder);
    } else {
      elSbBodyProps.append(sizeFolder, layoutFolder, appearFolder);
    }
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

  function renderSidebarCode() {
    elSbBodyCode.replaceChildren();
    const el = tweakSession.el;
    if (!el) {
      elSbBodyCode.appendChild(h("div", { class: "nd-drawer-empty" }, "Select an element to inspect syntax-highlighted HTML & CSS."));
      return;
    }

    const plainLines = [];
    const codeRows = [];
    const pushRow = (nodes, plain) => {
      plainLines.push(plain);
      codeRows.push(
        h("div", { class: "nd-vscode-line" }, [
          h("span", { class: "nd-vscode-ln" }, String(codeRows.length + 1)),
          h("span", { class: "nd-vscode-code" }, nodes),
        ])
      );
    };

    const comp = probeComponentInfo(el);
    if (comp && comp.chain && comp.chain.length) {
      const s = `// ${comp.framework}: ${comp.chain.join(" > ")}`;
      pushRow([h("span", { class: "tok-comment" }, s)], s);
    }
    if (comp && comp.source) {
      const s = `// Source: ${comp.source}`;
      pushRow([h("span", { class: "tok-comment" }, s)], s);
    }
    const selLine = `// Selector: ${getUniqueSelector(el)}`;
    pushRow([h("span", { class: "tok-comment" }, selLine)], selLine);

    const diff = buildCssDiffLines(el, currentTweaks(), null);
    if (diff.length) {
      pushRow([document.createTextNode(" ")], "");
      pushRow([h("span", { class: "tok-comment" }, "/* Live CSS Tweaks */")], "/* Live CSS Tweaks */");
      diff.forEach((d) => {
        const idx = d.indexOf(":");
        if (idx !== -1) {
          const prop = d.slice(0, idx);
          const rest = d.slice(idx + 1).trim();
          const parts = rest.split("->");
          if (parts.length === 2) {
            pushRow([
              h("span", { class: "tok-prop" }, prop),
              h("span", { class: "tok-punct" }, ": "),
              h("span", { class: "tok-comment" }, parts[0].trim()),
              h("span", { class: "tok-arrow" }, " -> "),
              h("span", { class: "tok-val" }, parts[1].trim()),
            ], d);
          } else {
            pushRow([h("span", { class: "tok-prop" }, prop), h("span", { class: "tok-punct" }, ": "), h("span", { class: "tok-val" }, rest)], d);
          }
        } else {
          pushRow([h("span", { class: "tok-val" }, d)], d);
        }
      });
    }

    pushRow([document.createTextNode(" ")], "");
    pushRow([h("span", { class: "tok-comment" }, "<!-- Element HTML -->")], "<!-- Element HTML -->");
    formatHtmlLines(getCleanOuterHtml(el)).forEach((hl) => {
      pushRow(tokenizeHtmlLine(hl), hl);
    });

    const copyBtn = h("button", { type: "button", class: "nd-vscode-copy nd-vscode-copy-icon", "data-tip": "Copy Code" }, [iconEl("copy")]);
    copyBtn.addEventListener("click", async () => {
      await copyTextOnly(plainLines.join("\n"));
      playSound("copy");
      copyBtn.replaceChildren(iconEl("check"));
      setTimeout(() => { copyBtn.replaceChildren(iconEl("copy")); }, 1200);
    });

    const viewer = h("div", { class: "nd-vscode" }, [
      h("div", { class: "nd-vscode-bar" }, [
        h("span", null, getShortLabel(el)),
        copyBtn,
      ]),
      h("div", { class: "nd-vscode-lines" }, codeRows),
    ]);

    elSbBodyCode.appendChild(viewer);
  }

  function renderSidebar() {
    elSidebar.style.width = `${state.sidebarWidth}px`;
    elSidebar.classList.toggle("open", state.sidebarOpen);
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
    elSbResize.setPointerCapture(e.pointerId);
  });
  elSbResize.addEventListener("pointermove", (e) => {
    if (!sbResizing) return;
    const w = Math.max(260, Math.min(440, window.innerWidth - e.clientX - 12));
    state.sidebarWidth = Math.round(w);
    elSidebar.style.width = `${state.sidebarWidth}px`;
  });
  elSbResize.addEventListener("pointerup", () => { sbResizing = false; });

  elSbTabProps.addEventListener("click", () => { state.sidebarTab = "props"; renderSidebar(); });
  elSbTabCode.addEventListener("click", () => { state.sidebarTab = "code"; renderSidebar(); });
  if (elSbUndo) elSbUndo.addEventListener("click", () => { undoTweak(); renderSidebar(); if (tweakSession.el) renderContextualPill(tweakSession.el); });
  if (elSbRedo) elSbRedo.addEventListener("click", () => { redoTweak(); renderSidebar(); if (tweakSession.el) renderContextualPill(tweakSession.el); });
  if (elSbReset) elSbReset.addEventListener("click", () => { resetTweaks(); renderSidebar(); if (tweakSession.el) renderContextualPill(tweakSession.el); });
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
    savePopover();
    state.sidebarOpen = false;
    elCtxPill.classList.remove("open");
    renderSidebar();
  });

  function selectElementForInspection(el, openCommentDirectly = false) {
    if (!el || isOwnElement(el)) return;
    closeFontMenu();
    if (!cpState.detached) closeColorPicker();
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
    startTweakSession(el, existingAnn ? existingAnn.tweaks : null);
    elSelectedBox.classList.add("visible");
    updateSelectedRing();
    hideHover();

    if (openCommentDirectly) {
      openCommentBoxForFocused();
    } else {
      elPopover.classList.remove("open");
      renderContextualPill(el);
      if (state.sidebarOpen) renderSidebar();
    }
  }

  function openCommentBoxForFocused() {
    const el = focusedTargetEl || tweakSession.el;
    if (!el) return;
    const existing = state.editingId ? state.annotations.find((a) => a.id === state.editingId) : null;
    const summary = existing ? existing.summary : (state.pendingTarget && state.pendingTarget.summary) || getElementSummary(el);
    const rect = el.getBoundingClientRect();

    elPopNum.textContent = String(existing ? existing.number : state.nextNumber);
    elPopSelector.textContent = summary.shortLabel;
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

    setPopTab("comment");
    elTabStyle.style.display = "none"; // Style lives cleanly in Contextual Pill + DialKit Sidebar!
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
  const elDrawerClose = $("nd-drawer-close");
  const elDrawerList = $("nd-drawer-list");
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
  const elTip = $("nd-tip");
  const elCmdInput = $("nd-cmd-input");
  const elFreezeBtn = $("nd-freeze-btn");
  const elFreezeSwap = $("nd-freeze-swap");
  const elSoundBtn = $("nd-sound-btn");
  const elSoundSwap = $("nd-sound-swap");
  const elThemeBtn = $("nd-theme-btn");
  const elThemeSwap = $("nd-theme-swap");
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
        : state.mode === "annotate"
        ? isDark
          ? "#3B82F6"
          : "#2563EB"
        : isDark
        ? "#6C7182"
        : "#8B90A0";

    const speed =
      state.orbState === "copied" || state.orbState === "capturing"
        ? 5.4
        : state.mode === "annotate"
        ? 2.8
        : 1.1;

    for (let i = 0; i < ORB_POINTS.length; i++) {
      const p = ORB_POINTS[i];
      const wave = Math.sin(t * speed - p.dist * 3.4 + p.angle * 0.7);
      const scale = 0.45 + 0.55 * ((wave + 1) * 0.5);
      const alpha = 0.28 + 0.72 * ((wave + 1) * 0.5);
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
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tickOrbs(now) {
    if (!state.active) {
      orbRaf = null;
      return;
    }
    const t = prefersReducedMotion ? 0.6 : (now - orbStart) / 1000;
    if (state.collapsed) drawDottedOrb(elOrbCollapsedCanvas, t);
    else drawDottedOrb(elOrbDockCanvas, t);
    if (!prefersReducedMotion) orbRaf = requestAnimationFrame(tickOrbs);
  }

  function startOrbs() {
    if (!orbRaf && state.active) orbRaf = requestAnimationFrame(tickOrbs);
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
    const cx = Math.max(54, Math.min(window.innerWidth - 54, r.left + r.width / 2));
    const top = Math.max(42, r.top - 10);
    elTip.style.left = `${Math.round(cx)}px`;
    elTip.style.top = `${Math.round(top)}px`;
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
    if (cpState.open && !elCpPop.contains(e.target) && !(e.target.closest && e.target.closest(".nd-cp-trigger"))) {
      closeColorPicker();
    }
  });


  function relayToTop(payload) {
    if (!IS_CHILD_FRAME) return;
    if (api && api.runtime && api.runtime.sendMessage) {
      api.runtime.sendMessage({ type: "NUDGE_RELAY_TO_TOP", payload }).catch(() => {});
    }
  }

  function broadcastToChildren() {
    if (IS_CHILD_FRAME) return;
    if (api && api.runtime && api.runtime.sendMessage) {
      const pinMap = {};
      state.annotations.forEach((a) => {
        pinMap[a.id] = a.number;
      });
      api.runtime
        .sendMessage({
          type: "NUDGE_RELAY_TO_CHILDREN",
          payload: {
            action: "SYNC_STATE",
            active: state.active,
            mode: state.mode,
            theme: state.theme,
            soundEnabled: state.soundEnabled,
            frozen: state.frozen,
            commentMode: state.commentMode,
            pinMap,
          },
        })
        .catch(() => {});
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

  function clampShellPosition() {
    if (!elShell.classList.contains("is-dragged")) return;
    const rect = elShell.getBoundingClientRect();
    const maxX = Math.max(8, window.innerWidth - rect.width - 8);
    const maxY = Math.max(8, window.innerHeight - rect.height - 8);
    elShell.style.left = `${Math.round(Math.max(8, Math.min(maxX, rect.left)))}px`;
    elShell.style.top = `${Math.round(Math.max(8, Math.min(maxY, rect.top)))}px`;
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
      const rgb = parseRgb(window.getComputedStyle(curr).backgroundColor);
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
  }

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

    const label = getShortLabel(target);
    elHoverLabel.replaceChildren(
      h("span", { class: "nd-pixel-sq" }),
      h("span", null, label),
      h("span", { class: "nd-hover-dims" }, `${Math.round(rect.width)}×${Math.round(rect.height)}`)
    );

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
    const parts = [comp.framework, chain, comp.source].filter(Boolean);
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
    setPopTab("comment");
    elTabStyle.style.display = "none";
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
    elPopSelector.textContent = summary.shortLabel;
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
    setPopTab("comment");
    elTabStyle.style.display = "inline-flex";
    startTweakSession(el, null);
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
    elPopSelector.textContent = (ann.summary && ann.summary.shortLabel) || ann.selector;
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
    setPopTab("comment");
    elTabStyle.style.display = el ? "inline-flex" : "none";
    startTweakSession(el, ann.tweaks || null);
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

  function closePopover(keepTweaks = false) {
    if (!keepTweaks) revertUnsavedTweaks();
    elPopover.classList.remove("open");
    focusedTargetEl = null;
    elSelectedBox.classList.remove("visible");
    state.editingId = null;
    state.pendingTarget = null;
    renderPins();
  }

  function savePopover() {
    const activeTweaks = { ...currentTweaks() };
    const hasTweaks = countActiveTweaks(activeTweaks) > 0;
    let comment = elPopTextarea.value.trim();
    if (!comment && state.pendingIntent === "Remove") {
      const isRegion = state.pendingTarget && state.pendingTarget.region;
      comment = isRegion ? "Remove this region." : "Remove this element.";
    } else if (!comment && hasTweaks) {
      comment = "Apply the live CSS style tweaks below.";
    }
    if (!comment) {
      setPopTab("comment");
      elPopTextarea.focus();
      return;
    }
    const beforeSnap = tweakSession.el && elementOriginals.get(tweakSession.el)
      ? { ...elementOriginals.get(tweakSession.el).computed }
      : null;

    if (state.editingId) {
      const existing = state.annotations.find((a) => a.id === state.editingId);
      if (existing) {
        existing.comment = comment;
        existing.intent = state.pendingIntent;
        existing.tweaks = hasTweaks ? activeTweaks : null;
        if (beforeSnap && !existing.beforeComputed) existing.beforeComputed = beforeSnap;
        if (IS_CHILD_FRAME) {
          relayToTop({ action: "UPDATE_ANNOTATION", id: existing.id, comment });
        }
      }
    } else if (state.pendingTarget) {
      const { el, selector, summary, selectedText, region } = state.pendingTarget;
      const item = {
        id: "nd_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        number: state.nextNumber++,
        selector,
        summary,
        comment,
        intent: state.pendingIntent,
        tweaks: hasTweaks ? activeTweaks : null,
        beforeComputed: beforeSnap,
        region: region || null,
        selectedText,
        pagePath: getCurrentPath(),
        pageUrl: redactSensitiveUrl(location.href),
        frameTag: FRAME_TAG,
        el,
      };
      state.annotations.push(item);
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
            frameTag: item.frameTag,
          },
        });
      }
    }

    playSound("pinAdd");
    saveSession();
    elCtxPill.classList.remove("open");
    closeCtxSub();
    closePopover(true);
    renderAll();
    broadcastToChildren();
  }

  function deleteAnnotation(id) {
    playSound("delete");
    const doomed = state.annotations.find((a) => a.id === id);
    if (doomed && doomed.el) applyTweaksToElement(doomed.el, {});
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
      btn.className = "nd-pin" + (state.editingId === ann.id ? " is-editing" : "");
      btn.textContent = String(ann.number);
      btn.dataset.tip = `#${ann.number}: ${ann.comment.slice(0, 42)}`;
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

  function renderDrawer() {
    elDrawer.classList.toggle("open", state.drawerOpen && !state.collapsed);
    elDrawerTitle.textContent = `Comments (${state.annotations.length})`;
    elDrawerList.replaceChildren();

    if (state.annotations.length === 0) {
      elDrawerList.appendChild(h("div", { class: "nd-drawer-empty" }, "Click any element on the page to add your first comment."));
      return;
    }

    state.annotations.forEach((ann, idx) => {
      const row = document.createElement("div");
      row.className = "nd-drawer-item";
      row.style.animationDelay = `${Math.min(idx * 28, 180)}ms`;
      row.replaceChildren(
        h("span", { class: "nd-pop-num" }, String(ann.number)),
        h("div", { class: "nd-drawer-item-body" }, [
          h("div", { class: "nd-drawer-item-sel" }, [
            (ann.summary && ann.summary.shortLabel) || ann.selector,
            (ann.pagePath && ann.pagePath !== getCurrentPath()) ? h("span", { class: "nd-route-pill" }, ann.pagePath) : null,
          ]),
          h("div", { class: "nd-drawer-item-note" }, ann.comment),
        ]),
        h("button", { class: "nd-btn nd-btn-danger nd-icon-btn", "data-tip": "Remove", "data-del": ann.id }, [iconEl("x")])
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

    elCopyBtn.disabled = count === 0;
    elClearItem.style.display = count > 0 || hasShot ? "inline-flex" : "none";

    elShotBtn.classList.toggle("is-active", hasShot);
    elShotCard.classList.toggle("visible", hasShot && !state.collapsed);
    if (hasShot) {
      elShotThumb.src = state.screenshot.dataUrl;
      elLbImg.src = state.screenshot.dataUrl;
      elShotDims.textContent = `${state.screenshot.width}×${state.screenshot.height}`;
    }

    const isDark = state.theme === "dark";
    elThemeSwap.dataset.state = isDark ? "b" : "a";
    elSoundSwap.dataset.state = state.soundEnabled ? "a" : "b";
    elSoundBtn.setAttribute("data-tip", state.soundEnabled ? "Sound On" : "Muted");
    elFreezeBtn.classList.toggle("is-active", state.frozen);
    elFreezeSwap.dataset.state = state.frozen ? "b" : "a";
    elFreezeBtn.setAttribute("data-tip", state.frozen ? "Resume Motion" : "Freeze Motion");

    elLightbox.classList.toggle("open", state.lightboxOpen && hasShot);
    elShortcutsModal.classList.toggle("open", state.shortcutsOpen);

    elOrbBadge.textContent = String(count);
    elOrbBadge.classList.toggle("visible", count > 0);

    if (elCmdInput.value !== state.command) elCmdInput.value = state.command;

    document.documentElement.style.cursor =
      state.active && state.mode === "annotate" && !state.lightboxOpen && !state.shortcutsOpen
        ? (state.commentMode ? COMMENT_CURSOR_URI : "crosshair")
        : "";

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
    const target = promoteHit(document.elementFromPoint(e.clientX, e.clientY), e.shiftKey);
    if (target !== state.hoveredEl) {
      state.hoveredEl = target;
      updateHoverVisual(target);
    if (e.altKey && focusedTargetEl && target && target !== focusedTargetEl) renderDistanceGuides(focusedTargetEl, target);
    else clearDistanceGuides();
    }
  }


  let regionDrag = null;
  let justFinishedRegion = false;

  document.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (!state.active || state.mode !== "annotate" || e.altKey || e.shiftKey || state.lightboxOpen || state.shortcutsOpen || elPopover.classList.contains("open")) return;
    const path = e.composedPath ? e.composedPath() : [e.target];
    if (path.some((n) => isOwnElement(n))) return;
    regionDrag = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY, active: false };
  }, true);

  document.addEventListener("pointermove", (e) => {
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

    const target = promoteHit(document.elementFromPoint(e.clientX, e.clientY), e.shiftKey);
    if (!target || isOwnElement(target)) return;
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
      if (focusedTargetEl && elCtxPill.classList.contains("open")) positionCtxPillNear(focusedTargetEl.getBoundingClientRect());
      clampShellPosition();
    });
  }

  async function handleCopyText() {
    if (state.annotations.length === 0) return;
    const md = buildMarkdownPrompt();
    const ok = await copyTextOnly(md);

    if (!ok) {
      showToast("Could not access clipboard — check browser permissions");
      return;
    }

    playSound("copy");
    state.orbState = "copied";
    elCopyBtn.classList.add("copied");
    elCopySwap.dataset.state = "b";
    elCopyLabel.textContent = "Copied";
    showToast(`Copied ${state.annotations.length} comment${state.annotations.length === 1 ? "" : "s"} (HTML + CSS + JS)`);

    setTimeout(() => {
      state.orbState = "active";
      elCopyBtn.classList.remove("copied");
      elCopySwap.dataset.state = "a";
      elCopyLabel.textContent = "Copy";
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
    if (elWelcomeBackdrop && elWelcomeBackdrop.classList.contains("open") && trapDialogFocus(e, elWelcomeBackdrop)) return;
    if (state.shortcutsOpen && trapDialogFocus(e, elShortcutsModal)) return;
    if (elPopover.classList.contains("open") && trapDialogFocus(e, elPopover)) return;

    if (e.key === "Escape") {
      if (elWelcomeBackdrop && elWelcomeBackdrop.classList.contains("open")) {
        e.preventDefault();
        dismissWelcomeGuide();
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
      if (elFontMenu && elFontMenu.classList.contains("open")) {
        e.preventDefault();
        closeFontMenu();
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
      if (elPopover.classList.contains("open")) {
        e.preventDefault();
        closePopover();
        return;
      }
      if (state.sidebarOpen) {
        e.preventDefault();
        closeAllFloatingPopups(false);
        state.sidebarOpen = false;
        elSidebar.classList.remove("open");
        renderDockState();
        return;
      }
      if (elCtxPill.classList.contains("open")) {
        e.preventDefault();
        closeContextualUI(false);
        return;
      }
      if (state.drawerOpen) {
        e.preventDefault();
        state.drawerOpen = false;
        renderAll();
        return;
      }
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

    // Copy Full Context: Ctrl/Cmd + Shift + X (avoids Firefox DevTools Ctrl+Shift+C collision)
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && (code === "KeyX" || k === "x")) {
      if (!IS_CHILD_FRAME && state.annotations.length > 0) {
        e.preventDefault();
        handleCopyText();
      }
      return;
    }

    // Undo / Redo: Ctrl/Cmd + Z, Ctrl/Cmd + Shift + Z, Ctrl/Cmd + Y
    if ((e.metaKey || e.ctrlKey) && !isTypingTarget(e) && (code === "KeyZ" || k === "z") && tweakSession.el) {
      e.preventDefault();
      if (e.shiftKey) { redoTweak(); renderSidebar(); }
      else { undoTweak(); renderSidebar(); }
      return;
    }
    if ((e.metaKey || e.ctrlKey) && !isTypingTarget(e) && (code === "KeyY" || k === "y") && tweakSession.el) {
      e.preventDefault();
      redoTweak();
      renderSidebar();
      return;
    }

    if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e)) return;
    if (IS_CHILD_FRAME) return;

    if (code === "Backslash" || e.key === "\\") {
      if (!e.repeat) {
        e.preventDefault();
        beginCompareOriginal();
      }
      return;
    }

    if (e.shiftKey && (code === "KeyR" || k === "r")) {
      e.preventDefault();
      resetAllPageTweaks(false);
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
      const rect = elShell.getBoundingClientRect();
      drag = {
        startX: e.clientX,
        startY: e.clientY,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        moved: false,
      };
      handleEl.setPointerCapture(e.pointerId);
    });

    handleEl.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = Math.abs(e.clientX - drag.startX);
      const dy = Math.abs(e.clientY - drag.startY);
      if (!drag.moved && dx < 5 && dy < 5) return;

      if (!drag.moved) {
        drag.moved = true;
        const rect = elShell.getBoundingClientRect();
        elShell.classList.add("is-dragged");
        elShell.style.left = `${rect.left}px`;
        elShell.style.top = `${rect.top}px`;
      }

      const maxX = Math.max(8, window.innerWidth - elShell.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - elShell.offsetHeight - 8);
      elShell.style.left = `${Math.round(Math.max(8, Math.min(maxX, e.clientX - drag.offsetX)))}px`;
      elShell.style.top = `${Math.round(Math.max(8, Math.min(maxY, e.clientY - drag.offsetY)))}px`;
    });

    handleEl.addEventListener("pointerup", () => {
      if (!drag) return;
      const wasClick = !drag.moved;
      drag = null;
      if (wasClick && options.onClick) options.onClick();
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

  elFreezeBtn.addEventListener("click", toggleFreeze);

  elSoundBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    if (state.soundEnabled) playSound("modeSwitch");
    saveSession();
    renderDockState();
  });

  elThemeBtn.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    state.themeManual = true;
    saveSession();
    renderDockState();
  });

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

  elShotBtn.addEventListener("click", captureAnnotatedScreenshot);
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
    renderAll();
  });

  elDrawerClose.addEventListener("click", () => {
    state.drawerOpen = false;
    renderAll();
  });

  function setActive(active) {
    state.active = active;
    if (!active) {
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
  elScOpen.addEventListener("click", () => {
    state.shortcutsOpen = true;
    renderDockState();
  });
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
  document.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("scroll", scheduleReposition, true);
  window.addEventListener("resize", scheduleReposition, true);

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
            ex.comment = p.comment;
            saveSession();
            renderAll();
          }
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

      // Child iframe receives synced state & renumbered pin map from top frame
      if (msg.type === "NUDGE_FROM_TOP" && IS_CHILD_FRAME && msg.payload) {
        const p = msg.payload;
        if (p.action === "SYNC_STATE") {
          state.active = Boolean(p.active);
          state.mode = p.mode || "annotate";
          state.theme = p.theme || state.theme;
          state.soundEnabled = Boolean(p.soundEnabled);
          if (typeof p.commentMode === "boolean") state.commentMode = p.commentMode;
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
            hideHover();
            closePopover();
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
  };

  ensureGoogleFont("DM Sans");
  if (!IS_CHILD_FRAME) {
    loadSession();
    renderAll();
    broadcastToChildren();
    showToast("Nudge ready — press K for shortcuts");
  } else {
    renderAll();
    relayToTop({ action: "CHILD_HELLO" });
  }
})();
