(() => {
  const api =
    typeof browser !== "undefined"
      ? browser
      : typeof chrome !== "undefined"
      ? chrome
      : null;
  const HOST_ID = "nudge-shadow-host";
  const IS_CHILD_FRAME = (() => { try { return window.self !== window.top; } catch (_) { return true; } })();
  const FRAME_TAG = IS_CHILD_FRAME ? (location.host || location.href.slice(0, 60) || "sandboxed-iframe") : "";
  const STORAGE_KEY = "nudge_session_v51_" + location.origin + location.pathname;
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
    soundEnabled: true,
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

  function getCleanOuterHtml(el) {
    if (!el || el.nodeType !== 1) return "";
    try {
      const clone = el.cloneNode(true);
      const cleanNode = (node) => {
        if (!node || node.nodeType !== 1) return;
        if (node.attributes) {
          const toRemove = [];
          for (let i = 0; i < node.attributes.length; i++) {
            const name = node.attributes[i].name;
            if (NOISE_ATTR_RE.test(name)) toRemove.push(name);
          }
          toRemove.forEach((n) => node.removeAttribute(n));
          if (node.classList && node.classList.length) {
            const kept = getSemanticClasses(node);
            if (kept.length) node.setAttribute("class", kept.join(" "));
            else node.removeAttribute("class");
          }
        }
        Array.from(node.children || []).forEach(cleanNode);
      };
      cleanNode(clone);
      let html = clone.outerHTML.replace(/\s+/g, " ").trim();
      if (html.length > 720) {
        html = html.slice(0, 720) + " …";
      }
      return html;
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
  // Session Persistence
  // ---------------------------------------------------------------------------
  function saveSession() {
    try {
      const payload = {
        theme: state.theme,
        themeManual: state.themeManual,
        soundEnabled: state.soundEnabled,
        collapsed: state.collapsed,
        command: state.command,
        nextNumber: state.nextNumber,
        annotations: state.annotations.map((a) => ({
          id: a.id,
          number: a.number,
          selector: a.selector,
          summary: a.summary,
          comment: a.comment,
          intent: a.intent || "",
          region: a.region || null,
          selectedText: a.selectedText || "",
        })),
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function loadSession() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.themeManual && (parsed.theme === "light" || parsed.theme === "dark")) {
        state.theme = parsed.theme;
        state.themeManual = true;
      }
      if (typeof parsed.soundEnabled === "boolean") state.soundEnabled = parsed.soundEnabled;
      if (typeof parsed.collapsed === "boolean") state.collapsed = parsed.collapsed;
      if (typeof parsed.command === "string") state.command = parsed.command;
      if (Array.isArray(parsed.annotations)) {
        state.annotations = parsed.annotations.map((a) => {
          let el = null;
          try {
            el = document.querySelector(a.selector);
          } catch (_) {}
          return { ...a, el };
        });
        state.nextNumber =
          parsed.nextNumber ||
          state.annotations.reduce((m, a) => Math.max(m, a.number), 0) + 1;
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
    lines.push(`- **URL:** ${location.href}`);
    if (document.title) lines.push(`- **Title:** ${document.title}`);
    lines.push(`- **Viewport:** ${window.innerWidth}×${window.innerHeight}`);
    lines.push("");
    lines.push(`## Nudge Notes (${state.annotations.length})`);
    lines.push("");

    state.annotations.forEach((ann) => {
      const s = ann.summary || {};
      lines.push(`### ${ann.number}. \`${s.shortLabel || ann.selector}\``);
      if (ann.intent) lines.push(`- **Intent:** \`${ann.intent}\``);
      lines.push(`- **Comment:** ${ann.comment}`);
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
    if (!rawDataUrl) rawDataUrl = renderFallbackPreviewCanvas();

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
    pointerClick: { s: 16, sw: 1.9, els: [["path", { d: "M14 4.1 12 6" }], ["path", { d: "m5.1 8-2.9-.8" }], ["path", { d: "m6 12-1.9 2" }], ["path", { d: "M7.2 2.2 8 5.1" }], ["path", { d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" }]] },
    hand: { s: 16, sw: 1.9, els: [["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }], ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }], ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }], ["path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" }]] },
    pin: { s: 15, sw: 1.9, els: [["path", { d: "M12 17v5" }], ["path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" }]] },
    camera: { s: 15.5, sw: 1.9, els: [["path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }], ["circle", { cx: "12", cy: "13", r: "3" }]] },
    image: { s: 13, sw: 2, els: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["circle", { cx: "9", cy: "9", r: "2" }], ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }]] },
    download: { s: 13, sw: 2, els: [["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }], ["polyline", { points: "7 10 12 15 17 10" }], ["line", { x1: "12", x2: "12", y1: "15", y2: "3" }]] },
    copy: { s: 15, sw: 2, els: [["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]] },
    check: { s: 15, sw: 2.4, els: [["path", { d: "M20 6 9 17l-5-5" }]] },
    grip: { s: 14, sw: 2, els: [["circle", { cx: "9", cy: "12", r: "1" }], ["circle", { cx: "9", cy: "5", r: "1" }], ["circle", { cx: "9", cy: "19", r: "1" }], ["circle", { cx: "15", cy: "12", r: "1" }], ["circle", { cx: "15", cy: "5", r: "1" }], ["circle", { cx: "15", cy: "19", r: "1" }]] },
    sun: { s: 15, sw: 2, els: [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M12 2v2" }], ["path", { d: "M12 20v2" }], ["path", { d: "m4.93 4.93 1.41 1.41" }], ["path", { d: "m17.66 17.66 1.41 1.41" }], ["path", { d: "M2 12h2" }], ["path", { d: "M20 12h2" }], ["path", { d: "m6.34 17.66-1.41 1.41" }], ["path", { d: "m19.07 4.93-1.41 1.41" }]] },
    moon: { s: 15, sw: 2, els: [["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }]] },
    trash: { s: 15, sw: 2, els: [["path", { d: "M3 6h18" }], ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }], ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }], ["line", { x1: "10", x2: "10", y1: "11", y2: "17" }], ["line", { x1: "14", x2: "14", y1: "11", y2: "17" }]] },
    pause: { s: 14.5, sw: 2, els: [["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }], ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }]] },
    play: { s: 14.5, sw: 2, els: [["polygon", { points: "6 3 20 12 6 21 6 3" }]] },
    volumeOn: { s: 14.5, sw: 2, els: [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["path", { d: "M16 9a5 5 0 0 1 0 6" }], ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }]] },
    volumeOff: { s: 14.5, sw: 2, els: [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["line", { x1: "22", x2: "16", y1: "9", y2: "15" }], ["line", { x1: "16", x2: "22", y1: "9", y2: "15" }]] },
    power: { s: 13.5, sw: 2, els: [["path", { d: "M12 2v10" }], ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04" }]] },
    x: { s: 16, sw: 2, els: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]] },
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
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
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

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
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
    ["Copy Full Context", ["C"]],
    ["Mute / Unmute Sounds", ["M"]],
    ["Switch Light / Dark Theme", ["D"]],
    ["Collapse / Expand Orb", ["\\"]],
    ["Interact / Open Menus", ["Alt", "Click"]],
    ["Freeze CSS Animations", ["Space"]],
    ["Select Region / Area", ["⇧", "Drag"]],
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

    h("div", { class: "nd-popover", id: "nd-popover", role: "dialog", "aria-label": "Add comment" }, [
      h("div", { class: "nd-pop-inner" }, [
        h("div", { class: "nd-pop-header" }, [
          h("div", { class: "nd-pop-target" }, [
            h("span", { class: "nd-pop-num", id: "nd-pop-num" }, "1"),
            h("span", { class: "nd-pop-selector", id: "nd-pop-selector" }),
          ]),
          h("span", { class: "nd-pop-dims", id: "nd-pop-dims" }),
        ]),
        h("div", { class: "nd-pop-code", id: "nd-pop-code", style: "display:none" }),
        h("div", { class: "nd-pop-quote", id: "nd-pop-quote", style: "display:none" }),
        h("div", { class: "nd-intents", id: "nd-intents" }, [
          h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Fix" }, "Fix"),
          h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Style" }, "Style"),
          h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Copy" }, "Copy"),
          h("button", { type: "button", class: "nd-intent-chip", "data-intent": "Remove" }, "Remove"),
        ]),
        h("textarea", { class: "nd-pop-textarea", id: "nd-pop-textarea", placeholder: "Add a comment for your agent... (Enter to add)" }),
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
              h("button", { class: "nd-tool-btn t-tt-trigger", id: "nd-shot-btn", type: "button", "aria-label": "Snap Screenshot", "data-tip": "Snap Shot", "data-kbd": "S" }, [iconEl("camera")]),
              h("button", { class: "nd-tool-btn nd-theme-mini t-tt-trigger", id: "nd-freeze-btn", type: "button", "aria-label": "Freeze Animations", "data-tip": "Freeze Motion", "data-kbd": "Space" }, [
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
            h("button", { class: "nd-cap", id: "nd-copy-btn", type: "button", disabled: "true", "data-tip": "Copy Context", "data-kbd": "C" }, [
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
  const elPopCode = $("nd-pop-code");
  const elPopQuote = $("nd-pop-quote");
  const elIntents = $("nd-intents");
  const elPopTextarea = $("nd-pop-textarea");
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

  let activeTipTarget = null;
  function showCustomTip(trigger) {
    const label = trigger.getAttribute("data-tip");
    if (!label) return;
    activeTipTarget = trigger;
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
  }

  function hideCustomTip() {
    activeTipTarget = null;
    elTip.dataset.show = "false";
  }

  elRoot.addEventListener("pointerover", (e) => {
    const trigger = e.target && e.target.closest ? e.target.closest("[data-tip]") : null;
    if (trigger) {
      if (trigger !== activeTipTarget) showCustomTip(trigger);
    } else if (activeTipTarget) {
      hideCustomTip();
    }
  });

  elRoot.addEventListener("pointerout", (e) => {
    if (!activeTipTarget) return;
    const related = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-tip]") : null;
    if (related !== activeTipTarget) hideCustomTip();
  });

  elRoot.addEventListener("pointerdown", hideCustomTip);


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
    if (!focusedTargetEl || !document.contains(focusedTargetEl) || !elPopover.classList.contains("open")) {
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
    positionPopoverNear(rect);
    elPopover.classList.add("open");
    updateSelectedRing();
    renderAll();
    setTimeout(() => {
      elPopTextarea.focus();
      elPopTextarea.setSelectionRange(elPopTextarea.value.length, elPopTextarea.value.length);
    }, 10);
  }

  function closePopover() {
    elPopover.classList.remove("open");
    focusedTargetEl = null;
    elSelectedBox.classList.remove("visible");
    state.editingId = null;
    state.pendingTarget = null;
    renderPins();
  }

  function savePopover() {
    let comment = elPopTextarea.value.trim();
    if (!comment && state.pendingIntent === "Remove") {
      const isRegion = state.pendingTarget && state.pendingTarget.region;
      comment = isRegion ? "Remove this region." : "Remove this element.";
    }
    if (!comment) {
      elPopTextarea.focus();
      return;
    }

    if (state.editingId) {
      const existing = state.annotations.find((a) => a.id === state.editingId);
      if (existing) {
        existing.comment = comment;
        existing.intent = state.pendingIntent;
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
        region: region || null,
        selectedText,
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
            selectedText: item.selectedText,
            frameTag: item.frameTag,
          },
        });
      }
    }

    playSound("pinAdd");
    saveSession();
    closePopover();
    renderAll();
    broadcastToChildren();
  }

  function deleteAnnotation(id) {
    playSound("delete");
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
    state.annotations.forEach((ann) => {
      const btn = document.createElement("button");
      btn.className = "nd-pin" + (state.editingId === ann.id ? " is-editing" : "");
      btn.textContent = String(ann.number);
      btn.dataset.tip = `#${ann.number}: ${ann.comment.slice(0, 42)}`;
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
          h("div", { class: "nd-drawer-item-sel" }, (ann.summary && ann.summary.shortLabel) || ann.selector),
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
      state.active && state.mode === "annotate" && !state.lightboxOpen && !state.shortcutsOpen ? "crosshair" : "";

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
  function onMouseMove(e) {
    if (
      !state.active ||
      state.mode !== "annotate" ||
      state.lightboxOpen ||
      elPopover.classList.contains("open")
    ) {
      return;
    }
    const path = e.composedPath ? e.composedPath() : [e.target];
    if (path.some((n) => isOwnElement(n))) {
      hideHover();
      return;
    }
    const target = promoteHit(document.elementFromPoint(e.clientX, e.clientY), e.shiftKey);
    if (target !== state.hoveredEl) {
      state.hoveredEl = target;
      updateHoverVisual(target);
    }
  }


  let regionDrag = null;
  let justFinishedRegion = false;

  document.addEventListener("pointerdown", (e) => {
    if (!state.active || state.mode !== "annotate" || !e.shiftKey || state.lightboxOpen || state.shortcutsOpen) return;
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
    openPopoverForNew(target, "");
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
      clampShellPosition();
    });
  }

  async function handleCopyText() {
    if (state.annotations.length === 0) return;
    const md = buildMarkdownPrompt();
    const ok = await copyTextOnly(md);
    window.dispatchEvent(new CustomEvent("nudge:copied", { detail: { markdown: md } }));

    playSound("copy");
    state.orbState = "copied";
    elCopyBtn.classList.add("copied");
    elCopySwap.dataset.state = "b";
    elCopyLabel.textContent = "Copied";

    showToast(
      ok
        ? `Copied ${state.annotations.length} comment${state.annotations.length === 1 ? "" : "s"} (HTML + CSS + JS)`
        : "Could not access clipboard"
    );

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

  function onKeyDown(e) {
    if (!state.active) return;

    if (e.key === "Escape") {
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
      if (elPopover.classList.contains("open")) {
        e.preventDefault();
        closePopover();
        return;
      }
      if (state.drawerOpen) {
        e.preventDefault();
        state.drawerOpen = false;
        renderAll();
        return;
      }
      if (!IS_CHILD_FRAME && !state.collapsed) {
        e.preventDefault();
        playSound("orbClose");
        state.collapsed = true;
        saveSession();
        renderAll();
        return;
      }
    }

    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "c") {
      if (!IS_CHILD_FRAME && state.annotations.length > 0) {
        e.preventDefault();
        handleCopyText();
      }
      return;
    }

    if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e)) return;
    if (IS_CHILD_FRAME) return;

    const k = e.key.toLowerCase();
    if (k === "k") {
      e.preventDefault();
      state.shortcutsOpen = !state.shortcutsOpen;
      renderDockState();
    } else if (k === "p") {
      e.preventDefault();
      if (state.mode !== "annotate") playSound("modeSwitch");
      state.mode = "annotate";
      renderDockState();
      broadcastToChildren();
    } else if (k === "b") {
      e.preventDefault();
      if (state.mode !== "browse") playSound("modeSwitch");
      state.mode = "browse";
      hideHover();
      renderDockState();
      broadcastToChildren();
    } else if (k === "n") {
      e.preventDefault();
      if (state.collapsed) {
        playSound("orbOpen");
        state.collapsed = false;
      }
      state.drawerOpen = !state.drawerOpen;
      renderAll();
    } else if (k === "s") {
      e.preventDefault();
      if (state.collapsed) state.collapsed = false;
      captureAnnotatedScreenshot();
    } else if (k === "c") {
      if (state.annotations.length > 0) {
        e.preventDefault();
        handleCopyText();
      }
    } else if (k === "m") {
      e.preventDefault();
      state.soundEnabled = !state.soundEnabled;
      if (state.soundEnabled) playSound("modeSwitch");
      saveSession();
      renderDockState();
      broadcastToChildren();
    } else if (k === "d") {
      e.preventDefault();
      state.theme = state.theme === "light" ? "dark" : "light";
      state.themeManual = true;
      saveSession();
      renderDockState();
      broadcastToChildren();
    } else if (e.code === "Space") {
      e.preventDefault();
      toggleFreeze();
    } else if (e.key === "\\") {
      e.preventDefault();
      state.collapsed = !state.collapsed;
      playSound(state.collapsed ? "orbClose" : "orbOpen");
      if (state.collapsed) state.drawerOpen = false;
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
      state.optionsOpen = false;
      state.lightboxOpen = false;
    }
    renderAll();
    broadcastToChildren();
  }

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
