// Nudge v10.1 — Main-World Universal Framework Component, Source & Passive Dev Error/Network Bridge
// Runs in page MAIN world (100% local, zero network, CSP-safe)
(() => {
  if (window.__NUDGE_PAGE_BRIDGE__) return;
  window.__NUDGE_PAGE_BRIDGE__ = true;

  function detectReact(el) {
    try {
      const keys = Object.keys(el);
      const fiberKey = keys.find(
        (k) => k.startsWith("__reactFiber$") || k.startsWith("__reactInternalInstance$")
      );
      if (!fiberKey) return null;

      let fiber = el[fiberKey];
      const names = [];
      let source = "";
      let steps = 0;

      while (fiber && steps < 28) {
        const type = fiber.type || fiber.elementType;
        if (type && typeof type !== "string") {
          const name =
            type.displayName ||
            type.name ||
            (type.render && (type.render.displayName || type.render.name)) ||
            (type.type && (type.type.displayName || type.type.name));
          if (
            name &&
            name.length > 1 &&
            !/^(Anonymous|Fragment|Suspense|Provider|Consumer|Context|ForwardRef|Memo)$/i.test(name) &&
            !names.includes(name)
          ) {
            names.unshift(name);
          }
        }
        if (!source && fiber._debugSource && fiber._debugSource.fileName) {
          const fn = String(fiber._debugSource.fileName).replace(/^.*?(src\/|app\/|pages\/|components\/)/, "$1");
          source = fiber._debugSource.lineNumber
            ? `${fn}:${fiber._debugSource.lineNumber}`
            : fn;
        }
        fiber = fiber.return;
        steps++;
      }

      if (names.length || source) {
        return {
          framework: "React",
          chain: names.slice(-4),
          source,
        };
      }
    } catch (_) {}
    return null;
  }

  function detectVue(el) {
    try {
      // Vue 3
      let curr = el;
      let steps = 0;
      while (curr && steps < 10) {
        const inst = curr.__vueParentComponent || curr.__vue__;
        if (inst) {
          const names = [];
          let source = "";
          let c = inst;
          let depth = 0;
          while (c && depth < 12) {
            const type = c.type || c.$options || {};
            const name = type.name || type.__name;
            if (name && !names.includes(name)) names.unshift(name);
            if (!source && type.__file) {
              source = String(type.__file).replace(/^.*?(src\/|components\/|pages\/)/, "$1");
            }
            c = c.parent || c.$parent;
            depth++;
          }
          if (names.length || source) {
            return { framework: "Vue", chain: names.slice(-4), source };
          }
        }
        curr = curr.parentElement;
        steps++;
      }
    } catch (_) {}
    return null;
  }

  function detectSvelte(el) {
    try {
      let curr = el;
      let steps = 0;
      while (curr && steps < 10) {
        const meta = curr.__svelte_meta;
        if (meta && meta.loc && meta.loc.file) {
          const file = String(meta.loc.file).replace(/^.*?(src\/|lib\/|routes\/)/, "$1");
          const source = meta.loc.line ? `${file}:${meta.loc.line}` : file;
          const comp = file.split("/").pop().replace(/\.svelte$/i, "");
          return { framework: "Svelte", chain: comp ? [comp] : [], source };
        }
        curr = curr.parentElement;
        steps++;
      }
    } catch (_) {}
    return null;
  }

  function detectAngular(el) {
    try {
      if (window.ng && typeof window.ng.getOwningComponent === "function") {
        const comp = window.ng.getComponent(el) || window.ng.getOwningComponent(el);
        if (comp && comp.constructor && comp.constructor.name) {
          return {
            framework: "Angular",
            chain: [comp.constructor.name],
            source: "",
          };
        }
      }
    } catch (_) {}
    return null;
  }

  function detectAstroOrWebComponent(el) {
    try {
      const island = el.closest && el.closest("astro-island");
      if (island) {
        const url = island.getAttribute("component-url") || "";
        const comp = island.getAttribute("component-export") || url.split("/").pop() || "AstroIsland";
        return { framework: "Astro", chain: [comp], source: url };
      }
      let curr = el;
      let steps = 0;
      while (curr && steps < 8) {
        const tag = curr.tagName ? curr.tagName.toLowerCase() : "";
        if (tag.includes("-")) {
          return { framework: "WebComponent", chain: [`<${tag}>`], source: "" };
        }
        const dataComp = curr.getAttribute && (curr.getAttribute("data-component") || curr.getAttribute("data-slot"));
        if (dataComp) {
          return { framework: "HTML", chain: [dataComp], source: "" };
        }
        curr = curr.parentElement;
        steps++;
      }
    } catch (_) {}
    return null;
  }

  function detectAnyComponent(el) {
    if (!el || el.nodeType !== 1) return null;
    return (
      detectReact(el) ||
      detectVue(el) ||
      detectSvelte(el) ||
      detectAngular(el) ||
      detectAstroOrWebComponent(el) ||
      null
    );
  }

  document.addEventListener("nudge:probe-component", () => {
    const el = document.querySelector("[data-nudge-probe='1']");
    if (!el) return;
    const result = detectAnyComponent(el);
    if (result) {
      document.documentElement.dataset.nudgeProbeResult = JSON.stringify(result);
    } else {
      delete document.documentElement.dataset.nudgeProbeResult;
    }
  });

  // ---------------------------------------------------------------------------
  // Passive Console, Runtime & All-API Network Capture (Rolling Buffers, Redacted)
  // ---------------------------------------------------------------------------
  const MAX_DEV_ERRORS = 15;
  const MAX_NET_REQUESTS = 30;
  const devErrorBuffer = [];
  const devNetworkBuffer = [];
  const replayUrlMap = new Map();
  let netSeq = 0;
  let lastInteraction = { component: "", selector: "", at: 0 };

  function isNudgeNode(node) {
    try {
      if (!node) return false;
      if (node.id === "nudge-shadow-host") return true;
      const root = node.getRootNode && node.getRootNode();
      return Boolean(root && root.host && root.host.id === "nudge-shadow-host");
    } catch (_) {
      return false;
    }
  }

  function shortSelector(el) {
    if (!el || el.nodeType !== 1) return "";
    const tag = el.tagName.toLowerCase();
    if (el.id) return `${tag}#${el.id}`;
    const cls = el.classList && el.classList.length ? Array.from(el.classList).slice(0, 1).join(".") : "";
    return cls ? `${tag}.${cls}` : tag;
  }

  function recordInteraction(ev) {
    try {
      const target = ev && ev.target;
      if (!target || target.nodeType !== 1 || isNudgeNode(target)) return;
      const detected = detectAnyComponent(target);
      let compLabel = "";
      if (detected && detected.chain && detected.chain.length) {
        const leaf = String(detected.chain[detected.chain.length - 1]);
        compLabel = leaf.startsWith("<") ? leaf : `<${leaf}>`;
      }
      const sel = shortSelector(target);
      lastInteraction = {
        component: compLabel || sel,
        selector: sel,
        at: Date.now(),
      };
    } catch (_) {}
  }

  try {
    document.addEventListener("click", recordInteraction, true);
    document.addEventListener("submit", recordInteraction, true);
  } catch (_) {}

  function extractStackSource(stackStr) {
    if (!stackStr || typeof stackStr !== "string") return "";
    const lines = stackStr.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line || line === "Error") continue;
      if (/page-bridge|content\.js|layout-core|nudge|moz-extension:|chrome-extension:/i.test(line)) continue;
      const m = line.match(/([^/\s():]+\.(?:tsx?|jsx?|vue|svelte|mjs|cjs|js)):(\d+)/i);
      if (m) return `${m[1]}:${m[2]}`;
    }
    return "";
  }

  function getAttribution(stackStr) {
    const src = extractStackSource(stackStr);
    if (lastInteraction.component && Date.now() - lastInteraction.at <= 450) {
      return { component: lastInteraction.component, source: src };
    }
    if (src) {
      return { component: "", source: src };
    }
    return { component: "Page / Background", source: "" };
  }

  function truncateStr(val, maxLen) {
    const clean = String(val == null ? "" : val).replace(/\s+/g, " ").trim();
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, Math.max(0, maxLen - 1)) + "…";
  }

  function truncatePreserve(val, maxLen) {
    const str = String(val == null ? "" : val);
    if (str.length <= maxLen) return str;
    return str.slice(0, Math.max(0, maxLen - 1)) + "…";
  }

  function safePathname(rawUrl) {
    if (!rawUrl) return "/";
    try {
      const u = new URL(String(rawUrl), window.location.href);
      return u.pathname || "/";
    } catch (_) {
      return String(rawUrl).split("?")[0].split("#")[0].slice(0, 140) || "/";
    }
  }

  function safeStringifyArg(arg) {
    if (arg == null) return String(arg);
    if (typeof arg === "string") return arg;
    if (arg instanceof Error || (typeof arg === "object" && typeof arg.message === "string" && typeof arg.stack === "string")) {
      return arg.message || arg.name || String(arg);
    }
    if (typeof arg === "object") {
      try {
        return JSON.stringify(arg);
      } catch (_) {
        return Object.prototype.toString.call(arg);
      }
    }
    return String(arg);
  }

  function extractBodyText(body) {
    if (body == null) return "";
    try {
      if (typeof body === "string") return truncatePreserve(body, 1200);
      if (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams) {
        return truncatePreserve(body.toString(), 1200);
      }
      if (typeof FormData !== "undefined" && body instanceof FormData) {
        const keys = [];
        body.forEach((_v, k) => keys.push(String(k)));
        return truncatePreserve(`[FormData keys: ${keys.join(", ")}]`, 1200);
      }
      return "";
    } catch (_) {
      return "";
    }
  }

  function pushDevError(raw) {
    try {
      const now = Number(raw.timestamp) || Date.now();
      const entry = {
        kind: String(raw.kind || "runtime"),
        status: raw.status !== undefined && raw.status !== null ? raw.status : "ERR",
        method: raw.method ? String(raw.method).toUpperCase().slice(0, 12) : "",
        path: raw.path ? String(raw.path).slice(0, 160) : "",
        message: truncateStr(raw.message || "", raw.kind === "fetch" || raw.kind === "xhr" ? 400 : 480),
        stack: truncatePreserve(raw.stack || "", 800),
        timestamp: now,
        ts: now,
      };
      devErrorBuffer.push(entry);
      if (devErrorBuffer.length > MAX_DEV_ERRORS) {
        devErrorBuffer.splice(0, devErrorBuffer.length - MAX_DEV_ERRORS);
      }
      window.postMessage({ __nudgeDevError: true, entry }, "*");
    } catch (_) {}
  }

  function pushDevNetwork(raw) {
    try {
      const id = raw.id || `net_${Date.now()}_${++netSeq}`;
      const fullUrl = String(raw.url || "");
      if (fullUrl) replayUrlMap.set(id, fullUrl);

      const entry = {
        id,
        kind: String(raw.kind || "fetch"),
        method: String(raw.method || "GET").toUpperCase().slice(0, 12),
        path: String(raw.path || "/").slice(0, 160),
        url: fullUrl, // kept in-memory only for local replay; never exported to Markdown
        status: raw.status !== undefined && raw.status !== null ? raw.status : "NET",
        durationMs: Math.max(0, Math.round(Number(raw.durationMs) || 0)),
        reqBody: truncatePreserve(raw.reqBody || "", 1200),
        resPreview: truncatePreserve(raw.resPreview || "", 600),
        component: String(raw.component || "").slice(0, 80),
        source: String(raw.source || "").slice(0, 80),
        ts: Date.now(),
      };
      devNetworkBuffer.push(entry);
      if (devNetworkBuffer.length > MAX_NET_REQUESTS) {
        const removed = devNetworkBuffer.splice(0, devNetworkBuffer.length - MAX_NET_REQUESTS);
        removed.forEach((r) => replayUrlMap.delete(r.id));
      }
      window.postMessage({ __nudgeDevNetwork: true, entry }, "*");
    } catch (_) {}
  }

  // 1. Passive console.error capture
  try {
    if (typeof console !== "undefined" && typeof console.error === "function") {
      const origConsoleError = console.error;
      console.error = function (...args) {
        try {
          const msg = args.map(safeStringifyArg).join(" ");
          if (msg && !msg.startsWith("[Nudge]")) {
            let stackStr = "";
            for (let i = 0; i < args.length; i++) {
              if (args[i] && (args[i] instanceof Error || (typeof args[i] === "object" && typeof args[i].stack === "string")) && args[i].stack) {
                stackStr = String(args[i].stack);
                break;
              }
            }
            if (!stackStr) {
              try {
                const rawStack = String(new Error().stack || "");
                const lines = rawStack.split("\n").filter((ln) => !/page-bridge|console\.error/i.test(ln));
                stackStr = lines.slice(0, 10).join("\n");
              } catch (_) {}
            }
            pushDevError({
              kind: "console",
              status: "ERR",
              method: "",
              path: "console.error",
              message: msg,
              stack: stackStr,
              timestamp: Date.now(),
            });
          }
        } catch (_) {}
        return origConsoleError.apply(this, args);
      };
    }
  } catch (_) {}

  // 2. Passive window error & unhandledrejection capture
  try {
    window.addEventListener("error", (ev) => {
      try {
        if (!ev) return;
        const msg = (ev.error && ev.error.message) || ev.message || "Uncaught runtime error";
        const file = ev.filename ? safePathname(ev.filename) : "window.error";
        const loc = ev.lineno ? `${file}:${ev.lineno}` : file;
        const stackStr = (ev.error && ev.error.stack) ? String(ev.error.stack) : (loc ? `at ${loc}` : "");
        pushDevError({
          kind: "runtime",
          status: "ERR",
          method: "",
          path: loc,
          message: msg,
          stack: stackStr,
          timestamp: Date.now(),
        });
      } catch (_) {}
    });

    window.addEventListener("unhandledrejection", (ev) => {
      try {
        const reason = ev && ev.reason;
        const isErrReason = reason && (reason instanceof Error || (typeof reason === "object" && typeof reason.message === "string" && typeof reason.stack === "string"));
        const msg = isErrReason
            ? reason.message || reason.name
            : safeStringifyArg(reason || "Unhandled promise rejection");
        const stackStr = (isErrReason && reason.stack) ? String(reason.stack) : "";
        pushDevError({
          kind: "promise",
          status: "ERR",
          method: "",
          path: "unhandledrejection",
          message: msg,
          stack: stackStr,
          timestamp: Date.now(),
        });
      } catch (_) {}
    });
  } catch (_) {}

  // 3. Passive ALL window.fetch capture (2xx + 4xx/5xx + network rejection)
  let origFetchRef = null;
  try {
    if (typeof window.fetch === "function") {
      const origFetch = window.fetch;
      origFetchRef = origFetch;
      window.fetch = function (input, init) {
        let method = "GET";
        let rawUrl = "";
        let reqBody = "";
        const startTime = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
        const attr = getAttribution(new Error().stack || "");

        try {
          if (init && init.method) method = String(init.method).toUpperCase();
          else if (input && typeof input === "object" && input.method) method = String(input.method).toUpperCase();
          rawUrl = typeof input === "string" ? input : (input && input.url) || "";
          if (init && init.body !== undefined) reqBody = extractBodyText(init.body);
        } catch (_) {}
        const pathOnly = safePathname(rawUrl);

        let p;
        try {
          p = origFetch.apply(this, arguments);
        } catch (syncErr) {
          const durationMs = (typeof performance !== "undefined" && performance.now ? performance.now() : Date.now()) - startTime;
          const errMsg = safeStringifyArg(syncErr);
          pushDevNetwork({
            kind: "fetch",
            method,
            path: pathOnly,
            url: rawUrl,
            status: "NET",
            durationMs,
            reqBody,
            resPreview: errMsg,
            component: attr.component,
            source: attr.source,
          });
          pushDevError({
            kind: "fetch",
            status: "NET",
            method,
            path: pathOnly,
            message: errMsg,
          });
          throw syncErr;
        }

        if (p && typeof p.then === "function") {
          p.then(
            (res) => {
              try {
                const durationMs = (typeof performance !== "undefined" && performance.now ? performance.now() : Date.now()) - startTime;
                const status = res && typeof res.status === "number" ? res.status : 0;
                const fallbackMsg = (res && res.statusText) || (status ? `HTTP ${status}` : "");
                const finalize = (txt) => {
                  const preview = (txt && txt.trim()) ? txt : fallbackMsg;
                  pushDevNetwork({
                    kind: "fetch",
                    method,
                    path: pathOnly,
                    url: rawUrl,
                    status,
                    durationMs,
                    reqBody,
                    resPreview: preview,
                    component: attr.component,
                    source: attr.source,
                  });
                  if (status >= 400) {
                    pushDevError({
                      kind: "fetch",
                      status,
                      method,
                      path: pathOnly,
                      message: preview,
                    });
                  }
                };
                if (res && typeof res.clone === "function") {
                  res.clone().text().then(finalize).catch(() => finalize(""));
                } else {
                  finalize("");
                }
              } catch (_) {}
            },
            (err) => {
              try {
                const durationMs = (typeof performance !== "undefined" && performance.now ? performance.now() : Date.now()) - startTime;
                const errMsg = safeStringifyArg(err || "Network request failed");
                pushDevNetwork({
                  kind: "fetch",
                  method,
                  path: pathOnly,
                  url: rawUrl,
                  status: "NET",
                  durationMs,
                  reqBody,
                  resPreview: errMsg,
                  component: attr.component,
                  source: attr.source,
                });
                pushDevError({
                  kind: "fetch",
                  status: "NET",
                  method,
                  path: pathOnly,
                  message: errMsg,
                });
              } catch (_) {}
            }
          );
        }
        return p;
      };
    }
  } catch (_) {}

  // 4. Passive ALL XMLHttpRequest capture (2xx + 4xx/5xx + network error)
  try {
    if (typeof window.XMLHttpRequest === "function" && window.XMLHttpRequest.prototype) {
      const origOpen = window.XMLHttpRequest.prototype.open;
      const origSend = window.XMLHttpRequest.prototype.send;

      window.XMLHttpRequest.prototype.open = function (method, url) {
        try {
          this.__nudgeMethod = String(method || "GET").toUpperCase();
          this.__nudgeUrl = String(url || "");
          this.__nudgePath = safePathname(url);
        } catch (_) {}
        return origOpen.apply(this, arguments);
      };

      window.XMLHttpRequest.prototype.send = function (body) {
        try {
          const xhr = this;
          const reqBody = extractBodyText(body);
          const startTime = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
          const attr = getAttribution(new Error().stack || "");

          const onLoad = () => {
            try {
              const durationMs = (typeof performance !== "undefined" && performance.now ? performance.now() : Date.now()) - startTime;
              let snippet = "";
              try {
                if (!xhr.responseType || xhr.responseType === "text") {
                  snippet = xhr.responseText || "";
                }
              } catch (_) {}
              const preview = snippet.trim() || xhr.statusText || (xhr.status ? `HTTP ${xhr.status}` : "");
              pushDevNetwork({
                kind: "xhr",
                method: xhr.__nudgeMethod || "GET",
                path: xhr.__nudgePath || "/",
                url: xhr.__nudgeUrl || "",
                status: xhr.status,
                durationMs,
                reqBody,
                resPreview: preview,
                component: attr.component,
                source: attr.source,
              });
              if (xhr.status >= 400) {
                pushDevError({
                  kind: "xhr",
                  status: xhr.status,
                  method: xhr.__nudgeMethod || "GET",
                  path: xhr.__nudgePath || "/",
                  message: preview,
                });
              }
            } catch (_) {}
          };
          const onError = () => {
            try {
              const durationMs = (typeof performance !== "undefined" && performance.now ? performance.now() : Date.now()) - startTime;
              pushDevNetwork({
                kind: "xhr",
                method: xhr.__nudgeMethod || "GET",
                path: xhr.__nudgePath || "/",
                url: xhr.__nudgeUrl || "",
                status: "NET",
                durationMs,
                reqBody,
                resPreview: "Network request failed",
                component: attr.component,
                source: attr.source,
              });
              pushDevError({
                kind: "xhr",
                status: "NET",
                method: xhr.__nudgeMethod || "GET",
                path: xhr.__nudgePath || "/",
                message: "Network request failed",
              });
            } catch (_) {}
          };
          xhr.addEventListener("load", onLoad, { once: true });
          xhr.addEventListener("error", onError, { once: true });
        } catch (_) {}
        return origSend.apply(this, arguments);
      };
    }
  } catch (_) {}

  // 5. Editable Payload Replay inside the page's own session
  window.addEventListener("message", (ev) => {
    try {
      const d = ev && ev.data;
      if (!d || !d.__nudgeReplayRequest) return;
      const id = String(d.id || "");
      const targetUrl = String(d.url || replayUrlMap.get(id) || "");
      const method = String(d.method || "GET").toUpperCase();
      const body = d.body;
      const fetchFn = origFetchRef || window.fetch;
      if (!targetUrl || typeof fetchFn !== "function") {
        window.postMessage({
          __nudgeReplayResult: true,
          id,
          status: "NET",
          durationMs: 0,
          resPreview: "Replay unavailable: missing URL or fetch API",
        }, "*");
        return;
      }

      const init = { method };
      if (body !== undefined && body !== null && String(body).length > 0 && method !== "GET" && method !== "HEAD") {
        init.headers = { "Content-Type": "application/json" };
        init.body = String(body);
      }

      const t0 = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
      Promise.resolve(fetchFn.call(window, targetUrl, init))
        .then((res) => {
          const durationMs = Math.max(0, Math.round((typeof performance !== "undefined" && performance.now ? performance.now() : Date.now()) - t0));
          const status = res && typeof res.status === "number" ? res.status : 0;
          const finish = (txt) => {
            const preview = truncatePreserve((txt && txt.trim()) ? txt : ((res && res.statusText) || `HTTP ${status}`), 600);
            const existing = devNetworkBuffer.find((r) => r.id === id);
            if (existing) {
              existing.status = status;
              existing.durationMs = durationMs;
              existing.resPreview = preview;
              if (body !== undefined && body !== null) existing.reqBody = truncatePreserve(String(body), 1200);
            }
            window.postMessage({ __nudgeReplayResult: true, id, status, durationMs, resPreview: preview }, "*");
          };
          if (res && typeof res.text === "function") {
            res.text().then(finish).catch(() => finish(""));
          } else if (res && typeof res.clone === "function") {
            res.clone().text().then(finish).catch(() => finish(""));
          } else {
            finish("");
          }
        })
        .catch((err) => {
          const durationMs = Math.max(0, Math.round((typeof performance !== "undefined" && performance.now ? performance.now() : Date.now()) - t0));
          const preview = truncatePreserve(safeStringifyArg(err || "Network request failed"), 600);
          window.postMessage({ __nudgeReplayResult: true, id, status: "NET", durationMs, resPreview: preview }, "*");
        });
    } catch (_) {}
  });

  // 6. v11.5 Runtime CSS.registerProperty & FontFace inspection bridge
  const MAX_RUNTIME_CSS_PROPS = 120;
  const runtimeRegisteredProps = [];
  const runtimePropIndex = new Map();

  function collectRuntimeFonts() {
    const out = [];
    try {
      if (document.fonts && typeof document.fonts.forEach === "function") {
        const seen = new Set();
        document.fonts.forEach((f) => {
          if (!f || out.length >= 50) return;
          const family = String(f.family || "").replace(/^["']|["']$/g, "").trim();
          if (!family) return;
          const weight = String(f.weight || "400");
          const style = String(f.style || "normal");
          const status = String(f.status || "");
          const key = `${family}|${weight}|${style}`;
          if (seen.has(key)) return;
          seen.add(key);
          out.push({ family, weight, style, status });
        });
      }
    } catch (_) {}
    return out;
  }

  function postRuntimeCssUpdate() {
    try {
      window.postMessage(
        {
          source: "nudge-page-bridge",
          type: "NUDGE_RUNTIME_CSS_UPDATE",
          properties: runtimeRegisteredProps.slice(),
          fonts: collectRuntimeFonts(),
        },
        "*"
      );
    } catch (_) {}
  }

  try {
    if (typeof window.CSS !== "undefined" && typeof window.CSS.registerProperty === "function") {
      const origRegisterProperty = window.CSS.registerProperty.bind(window.CSS);
      window.CSS.registerProperty = function nudgeRegisterProperty(def) {
        const res = origRegisterProperty(def);
        try {
          if (def && typeof def === "object" && typeof def.name === "string" && def.name.startsWith("--")) {
            const entry = {
              name: def.name,
              syntax: def.syntax !== undefined ? String(def.syntax) : "*",
              inherits: Boolean(def.inherits),
              initialValue: def.initialValue !== undefined ? String(def.initialValue) : "",
            };
            if (runtimePropIndex.has(entry.name)) {
              const idx = runtimePropIndex.get(entry.name);
              runtimeRegisteredProps[idx] = entry;
            } else {
              if (runtimeRegisteredProps.length >= MAX_RUNTIME_CSS_PROPS) {
                const evicted = runtimeRegisteredProps.shift();
                if (evicted) runtimePropIndex.delete(evicted.name);
                runtimeRegisteredProps.forEach((p, i) => runtimePropIndex.set(p.name, i));
              }
              runtimePropIndex.set(entry.name, runtimeRegisteredProps.length);
              runtimeRegisteredProps.push(entry);
            }
            postRuntimeCssUpdate();
          }
        } catch (_) {}
        return res;
      };
    }
  } catch (_) {}

  window.addEventListener("message", (ev) => {
    try {
      const d = ev && ev.data;
      if (d && d.type === "NUDGE_GET_RUNTIME_CSS") {
        postRuntimeCssUpdate();
      }
    } catch (_) {}
  });

  // Replay buffered errors & network requests on demand when content.js enables Dev Mode
  document.addEventListener("nudge:request-dev-errors", () => {
    try {
      devErrorBuffer.forEach((entry) => {
        window.postMessage({ __nudgeDevError: true, entry }, "*");
      });
      devNetworkBuffer.forEach((entry) => {
        window.postMessage({ __nudgeDevNetwork: true, entry }, "*");
      });
    } catch (_) {}
  });
})();
