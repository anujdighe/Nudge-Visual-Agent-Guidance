// Nudge v6.0 — Main-World Universal Framework Component & Source Detector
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

  document.addEventListener("nudge:probe-component", () => {
    const el = document.querySelector("[data-nudge-probe='1']");
    if (!el) return;
    const result =
      detectReact(el) ||
      detectVue(el) ||
      detectSvelte(el) ||
      detectAngular(el) ||
      detectAstroOrWebComponent(el) ||
      null;
    if (result) {
      document.documentElement.dataset.nudgeProbeResult = JSON.stringify(result);
    } else {
      delete document.documentElement.dataset.nudgeProbeResult;
    }
  });
})();
