/**
 * Nudge v11.10.0 — Standalone Pure-Logic Feature Module (DOM-free)
 *
 * Exposes:
 *   A. WCAG Contrast & Token Conformance
 *   B. Standalone Component Copy Helpers
 *   C. CSS State Rule Matcher Helpers
 *   D. Verify Loop Evaluator
 *
 * Guarded against double-injection, attached to globalThis.__NUDGE_FEATURE_CORE__,
 * and exported via CommonJS when `module` is available.
 */
(function initNudgeFeatureCore(globalScope) {
  "use strict";

  if (globalScope && globalScope.__NUDGE_FEATURE_CORE__) {
    if (typeof module !== "undefined" && module.exports) {
      module.exports = globalScope.__NUDGE_FEATURE_CORE__;
    }
    return;
  }

  // ---------------------------------------------------------------------------
  // A. WCAG Contrast & Token Conformance
  // ---------------------------------------------------------------------------

  function clampByte(n) {
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(255, Math.round(n)));
  }

  function clampAlpha(n) {
    if (!Number.isFinite(n)) return 1;
    return Math.max(0, Math.min(1, n));
  }

  function parseRgbChannel(token) {
    const raw = String(token || "").trim();
    if (!raw) return NaN;
    if (raw.endsWith("%")) {
      const pct = parseFloat(raw.slice(0, -1));
      return Number.isFinite(pct) ? clampByte((pct / 100) * 255) : NaN;
    }
    const num = parseFloat(raw);
    return Number.isFinite(num) ? clampByte(num) : NaN;
  }

  function parseAlphaChannel(token) {
    const raw = String(token || "").trim();
    if (!raw) return NaN;
    if (raw.endsWith("%")) {
      const pct = parseFloat(raw.slice(0, -1));
      return Number.isFinite(pct) ? clampAlpha(pct / 100) : NaN;
    }
    const num = parseFloat(raw);
    return Number.isFinite(num) ? clampAlpha(num) : NaN;
  }

  function parseAngleDeg(token) {
    const raw = String(token || "").trim().toLowerCase();
    if (!raw) return NaN;
    if (raw === "none") return 0;
    const m = raw.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?$/i);
    if (!m) return NaN;
    const num = parseFloat(m[1]);
    if (!Number.isFinite(num)) return NaN;
    const unit = (m[2] || "deg").toLowerCase();
    if (unit === "rad") return num * (180 / Math.PI);
    if (unit === "grad") return num * 0.9;
    if (unit === "turn") return num * 360;
    return num;
  }

  function parseUnitIntervalOrPercent(token, maxForPercent, clampMin, clampMax) {
    const raw = String(token || "").trim().toLowerCase();
    if (!raw) return NaN;
    if (raw === "none") return 0;
    const isPct = raw.endsWith("%");
    const numStr = isPct ? raw.slice(0, -1) : raw;
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(numStr)) return NaN;
    const num = parseFloat(numStr);
    if (!Number.isFinite(num)) return NaN;
    let val = isPct ? (num / 100) * maxForPercent : num;
    if (typeof clampMin === "number") val = Math.max(clampMin, val);
    if (typeof clampMax === "number") val = Math.min(clampMax, val);
    return val;
  }

  function hslToRgb(hDeg, sPct, lPct) {
    const h = ((hDeg % 360) + 360) % 360;
    const s = Math.max(0, Math.min(100, sPct)) / 100;
    const l = Math.max(0, Math.min(100, lPct)) / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r1 = 0;
    let g1 = 0;
    let b1 = 0;
    if (h < 60) {
      r1 = c;
      g1 = x;
    } else if (h < 120) {
      r1 = x;
      g1 = c;
    } else if (h < 180) {
      g1 = c;
      b1 = x;
    } else if (h < 240) {
      g1 = x;
      b1 = c;
    } else if (h < 300) {
      r1 = x;
      b1 = c;
    } else {
      r1 = c;
      b1 = x;
    }
    return {
      r: clampByte((r1 + m) * 255),
      g: clampByte((g1 + m) * 255),
      b: clampByte((b1 + m) * 255),
    };
  }

  function linearToSrgbChannel(c) {
    const clamped = Math.max(0, Math.min(1, c));
    return clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  }

  function srgbChannelToLinear(c255) {
    const c = clampByte(c255) / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }

  function oklabToSrgb(L, a, b) {
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s = s_ * s_ * s_;

    const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const lb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

    return {
      r: clampByte(linearToSrgbChannel(lr) * 255),
      g: clampByte(linearToSrgbChannel(lg) * 255),
      b: clampByte(linearToSrgbChannel(lb) * 255),
    };
  }

  function srgbToOklab(r, g, b) {
    const lr = srgbChannelToLinear(r);
    const lg = srgbChannelToLinear(g);
    const lb = srgbChannelToLinear(b);

    const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
    const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
    const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

    return {
      L: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
    };
  }

  function srgbToOklch(r, g, b) {
    const lab = srgbToOklab(r, g, b);
    const C = Math.hypot(lab.a, lab.b);
    const achromatic = C < 1e-4;
    let H = achromatic ? 0 : Math.atan2(lab.b, lab.a) * (180 / Math.PI);
    if (H < 0) H += 360;
    return { L: lab.L, C, H, achromatic };
  }

  /**
   * Convert sRGB (0..255) + optional alpha (0..1) into a CSS Color 4 oklch() string.
   * Example: oklch(0.62 0.21 259) or oklch(0.62 0.21 259 / 0.8)
   */
  function rgbaToOklchString(r, g, b, a) {
    const cr = clampByte(r);
    const cg = clampByte(g);
    const cb = clampByte(b);
    const alpha = a === undefined || a === null ? 1 : clampAlpha(a);
    const lch = srgbToOklch(cr, cg, cb);
    const L = Number(Math.max(0, Math.min(1, lch.L)).toFixed(3));
    const C = lch.achromatic ? 0 : Number(Math.max(0, lch.C).toFixed(3));
    const H = lch.achromatic ? 0 : Number((((lch.H % 360) + 360) % 360).toFixed(1));
    const alphaRounded = Math.round(alpha * 100) / 100;
    if (alphaRounded < 1) {
      return `oklch(${L} ${C} ${H} / ${alphaRounded})`;
    }
    return `oklch(${L} ${C} ${H})`;
  }

  /**
   * Convert sRGB (0..255) + optional alpha (0..1) into an hsl()/hsla() string.
   */
  function rgbaToHslString(r, g, b, a) {
    const rn = clampByte(r) / 255;
    const gn = clampByte(g) / 255;
    const bn = clampByte(b) / 255;
    const alpha = a === undefined || a === null ? 1 : clampAlpha(a);
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let hs = 0;
    let ss = 0;
    if (max !== min) {
      const d = max - min;
      ss = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) hs = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
      else if (max === gn) hs = ((bn - rn) / d + 2) * 60;
      else hs = ((rn - gn) / d + 4) * 60;
    }
    const hDeg = Math.round(((hs % 360) + 360) % 360);
    const sPct = Math.round(ss * 100);
    const lPct = Math.round(l * 100);
    const alphaRounded = Math.round(alpha * 100) / 100;
    return alphaRounded < 1
      ? `hsla(${hDeg}, ${sPct}%, ${lPct}%, ${alphaRounded})`
      : `hsl(${hDeg}, ${sPct}%, ${lPct}%)`;
  }

  function splitTopLevelCommas(str) {
    const out = [];
    let cur = "";
    let depth = 0;
    for (let i = 0; i < str.length; i += 1) {
      const ch = str[i];
      if (ch === "(") depth += 1;
      else if (ch === ")") depth = Math.max(0, depth - 1);
      else if (ch === "," && depth === 0) {
        out.push(cur.trim());
        cur = "";
        continue;
      }
      cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function splitTopLevelSpaces(str) {
    const out = [];
    let cur = "";
    let depth = 0;
    for (let i = 0; i < str.length; i += 1) {
      const ch = str[i];
      if (ch === "(") {
        depth += 1;
        cur += ch;
      } else if (ch === ")") {
        depth = Math.max(0, depth - 1);
        cur += ch;
      } else if (/\s/.test(ch) && depth === 0) {
        if (cur) {
          out.push(cur);
          cur = "";
        }
      } else {
        cur += ch;
      }
    }
    if (cur) out.push(cur);
    return out;
  }

  function parseColorMixStop(rawStop) {
    const tokens = splitTopLevelSpaces(String(rawStop || "").trim());
    if (tokens.length === 1) {
      return { colorStr: tokens[0], pct: null };
    }
    if (tokens.length === 2) {
      const pctRe = /^([+-]?(?:\d+\.?\d*|\.\d+))%$/;
      const m0 = tokens[0].match(pctRe);
      const m1 = tokens[1].match(pctRe);
      if (m1 && !m0) {
        const pct = parseFloat(m1[1]);
        return Number.isFinite(pct) && pct >= 0 && pct <= 100
          ? { colorStr: tokens[0], pct }
          : null;
      }
      if (m0 && !m1) {
        const pct = parseFloat(m0[1]);
        return Number.isFinite(pct) && pct >= 0 && pct <= 100
          ? { colorStr: tokens[1], pct }
          : null;
      }
    }
    return null;
  }

  function interpolateHue(h1Raw, h2Raw, w1, w2, method) {
    let h1 = ((h1Raw % 360) + 360) % 360;
    let h2 = ((h2Raw % 360) + 360) % 360;
    const diff = h2 - h1;
    if (method === "longer") {
      if (diff > 0 && diff < 180) h1 += 360;
      else if (diff > -180 && diff <= 0) h2 += 360;
    } else if (method === "increasing") {
      if (h2 < h1) h2 += 360;
    } else if (method === "decreasing") {
      if (h1 < h2) h1 += 360;
    } else {
      // shorter (CSS default)
      if (diff > 180) h1 += 360;
      else if (diff < -180) h2 += 360;
    }
    return (((h1 * w1 + h2 * w2) % 360) + 360) % 360;
  }

  /**
   * Parse CSS color string (#rgb, #rgba, #rrggbb, #rrggbbaa, rgb(), rgba(),
   * hsl(), hsla(), oklch(), oklab(), color-mix(), transparent)
   * into { r, g, b, a }. Returns null if invalid.
   *
   * @param {string} str
   * @param {number} [_depth]
   * @returns {{ r: number, g: number, b: number, a: number } | null}
   */
  function parseColorRgba(str, _depth) {
    if (typeof str !== "string") return null;
    const depth = _depth || 0;
    if (depth > 6) return null;
    const s = str.trim().toLowerCase();
    if (!s) return null;

    if (s === "transparent") {
      return { r: 0, g: 0, b: 0, a: 0 };
    }

    if (s.startsWith("#")) {
      const hex = s.slice(1);
      if (!/^[0-9a-f]+$/.test(hex)) return null;

      if (hex.length === 3 || hex.length === 4) {
        const r = parseInt(hex[0] + hex[0], 16);
        const g = parseInt(hex[1] + hex[1], 16);
        const b = parseInt(hex[2] + hex[2], 16);
        const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1;
        return { r, g, b, a };
      }

      if (hex.length === 6 || hex.length === 8) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
        return { r, g, b, a };
      }

      return null;
    }

    // color-mix(in srgb|oklch|oklab [hue-method], color1 [p1%], color2 [p2%])
    if (s.startsWith("color-mix(") && s.endsWith(")")) {
      const inner = s.slice("color-mix(".length, -1).trim();
      const args = splitTopLevelCommas(inner);
      if (args.length !== 3) return null;

      const spaceMatch = args[0].match(
        /^in\s+(srgb|oklch|oklab)(?:\s+(shorter|longer|increasing|decreasing)\s+hue)?$/i
      );
      if (!spaceMatch) return null;
      const space = spaceMatch[1].toLowerCase();
      const hueMethod = (spaceMatch[2] || "shorter").toLowerCase();

      const stop1 = parseColorMixStop(args[1]);
      const stop2 = parseColorMixStop(args[2]);
      if (!stop1 || !stop2) return null;

      const c1 = parseColorRgba(stop1.colorStr, depth + 1);
      const c2 = parseColorRgba(stop2.colorStr, depth + 1);
      if (!c1 || !c2) return null;

      let p1 = stop1.pct;
      let p2 = stop2.pct;
      if (p1 === null && p2 === null) {
        p1 = 50;
        p2 = 50;
      } else if (p1 === null) {
        p1 = 100 - p2;
      } else if (p2 === null) {
        p2 = 100 - p1;
      }

      const sum = p1 + p2;
      if (!Number.isFinite(sum) || sum <= 0) return null;
      const alphaMult = sum < 100 ? sum / 100 : 1;
      const w1 = p1 / sum;
      const w2 = p2 / sum;
      const pmAlpha = c1.a * w1 + c2.a * w2;
      const outAlpha = clampAlpha(pmAlpha * alphaMult);
      if (pmAlpha <= 0) {
        return { r: 0, g: 0, b: 0, a: 0 };
      }

      const ew1 = (c1.a * w1) / pmAlpha;
      const ew2 = (c2.a * w2) / pmAlpha;

      if (space === "srgb") {
        return {
          r: clampByte(c1.r * ew1 + c2.r * ew2),
          g: clampByte(c1.g * ew1 + c2.g * ew2),
          b: clampByte(c1.b * ew1 + c2.b * ew2),
          a: outAlpha,
        };
      }

      if (space === "oklab") {
        const lab1 = srgbToOklab(c1.r, c1.g, c1.b);
        const lab2 = srgbToOklab(c2.r, c2.g, c2.b);
        const rgb = oklabToSrgb(
          lab1.L * ew1 + lab2.L * ew2,
          lab1.a * ew1 + lab2.a * ew2,
          lab1.b * ew1 + lab2.b * ew2
        );
        return { r: rgb.r, g: rgb.g, b: rgb.b, a: outAlpha };
      }

      // space === "oklch"
      const lch1 = srgbToOklch(c1.r, c1.g, c1.b);
      const lch2 = srgbToOklch(c2.r, c2.g, c2.b);
      const L = lch1.L * ew1 + lch2.L * ew2;
      const C = lch1.C * ew1 + lch2.C * ew2;
      let H = 0;
      if (lch1.achromatic && lch2.achromatic) {
        H = 0;
      } else if (lch1.achromatic) {
        H = lch2.H;
      } else if (lch2.achromatic) {
        H = lch1.H;
      } else {
        H = interpolateHue(lch1.H, lch2.H, ew1, ew2, hueMethod);
      }
      const rad = H * (Math.PI / 180);
      const rgb = oklabToSrgb(L, C * Math.cos(rad), C * Math.sin(rad));
      return { r: rgb.r, g: rgb.g, b: rgb.b, a: outAlpha };
    }

    // hsl() / hsla()
    const hslMatch = s.match(/^hsla?\(([^)]+)\)$/);
    if (hslMatch) {
      const inner = hslMatch[1].trim();
      let hslParts;
      let alphaPart = null;

      if (inner.includes(",")) {
        const parts = inner.split(",").map((p) => p.trim());
        if (parts.length !== 3 && parts.length !== 4) return null;
        hslParts = parts.slice(0, 3);
        if (parts.length === 4) alphaPart = parts[3];
      } else {
        const slashSplit = inner.split("/");
        if (slashSplit.length > 2) return null;
        hslParts = slashSplit[0].trim().split(/\s+/);
        if (hslParts.length !== 3) return null;
        if (slashSplit.length === 2) alphaPart = slashSplit[1].trim();
      }

      const h = parseAngleDeg(hslParts[0]);
      const sat = parseUnitIntervalOrPercent(hslParts[1], 100, 0, 100);
      const lig = parseUnitIntervalOrPercent(hslParts[2], 100, 0, 100);
      if (Number.isNaN(h) || Number.isNaN(sat) || Number.isNaN(lig)) return null;

      let a = 1;
      if (alphaPart !== null) {
        a = parseAlphaChannel(alphaPart);
        if (Number.isNaN(a)) return null;
      }

      const rgb = hslToRgb(h, sat, lig);
      return { r: rgb.r, g: rgb.g, b: rgb.b, a };
    }

    // oklch(L C H [/ A])
    const oklchMatch = s.match(/^oklch\(([^)]+)\)$/);
    if (oklchMatch) {
      const inner = oklchMatch[1].trim();
      const slashSplit = inner.split("/");
      if (slashSplit.length > 2) return null;
      const parts = slashSplit[0].trim().split(/\s+/);
      if (parts.length !== 3) return null;

      const L = parseUnitIntervalOrPercent(parts[0], 1, 0, 1);
      const C = parseUnitIntervalOrPercent(parts[1], 0.4, 0, undefined);
      const H = parseAngleDeg(parts[2]);
      if (Number.isNaN(L) || Number.isNaN(C) || Number.isNaN(H)) return null;

      let alpha = 1;
      if (slashSplit.length === 2) {
        alpha = parseAlphaChannel(slashSplit[1].trim());
        if (Number.isNaN(alpha)) return null;
      }

      const rad = H * (Math.PI / 180);
      const rgb = oklabToSrgb(L, C * Math.cos(rad), C * Math.sin(rad));
      return { r: rgb.r, g: rgb.g, b: rgb.b, a: alpha };
    }

    // oklab(L a b [/ A])
    const oklabMatch = s.match(/^oklab\(([^)]+)\)$/);
    if (oklabMatch) {
      const inner = oklabMatch[1].trim();
      const slashSplit = inner.split("/");
      if (slashSplit.length > 2) return null;
      const parts = slashSplit[0].trim().split(/\s+/);
      if (parts.length !== 3) return null;

      const L = parseUnitIntervalOrPercent(parts[0], 1, 0, 1);
      const aChan = parseUnitIntervalOrPercent(parts[1], 0.4, undefined, undefined);
      const bChan = parseUnitIntervalOrPercent(parts[2], 0.4, undefined, undefined);
      if (Number.isNaN(L) || Number.isNaN(aChan) || Number.isNaN(bChan)) return null;

      let alpha = 1;
      if (slashSplit.length === 2) {
        alpha = parseAlphaChannel(slashSplit[1].trim());
        if (Number.isNaN(alpha)) return null;
      }

      const rgb = oklabToSrgb(L, aChan, bChan);
      return { r: rgb.r, g: rgb.g, b: rgb.b, a: alpha };
    }

    const fnMatch = s.match(/^rgba?\(([^)]+)\)$/);
    if (!fnMatch) return null;

    const inner = fnMatch[1].trim();
    let rgbParts;
    let alphaPart = null;

    if (inner.includes(",")) {
      const parts = inner.split(",").map((p) => p.trim());
      if (parts.length !== 3 && parts.length !== 4) return null;
      rgbParts = parts.slice(0, 3);
      if (parts.length === 4) alphaPart = parts[3];
    } else {
      const slashSplit = inner.split("/");
      if (slashSplit.length > 2) return null;
      rgbParts = slashSplit[0].trim().split(/\s+/);
      if (rgbParts.length !== 3) return null;
      if (slashSplit.length === 2) alphaPart = slashSplit[1].trim();
    }

    const r = parseRgbChannel(rgbParts[0]);
    const g = parseRgbChannel(rgbParts[1]);
    const b = parseRgbChannel(rgbParts[2]);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;

    let a = 1;
    if (alphaPart !== null) {
      a = parseAlphaChannel(alphaPart);
      if (Number.isNaN(a)) return null;
    }

    return { r, g, b, a };
  }

  /**
   * Compute WCAG 2.x relative luminance for { r, g, b } in 0..255.
   *
   * @param {{ r: number, g: number, b: number }} rgb
   * @returns {number}
   */
  function relativeLuminance(rgb) {
    if (!rgb || typeof rgb !== "object") return 0;
    const toLinear = (c) => {
      const srgb = clampByte(c) / 255;
      return srgb <= 0.03928
        ? srgb / 12.92
        : Math.pow((srgb + 0.055) / 1.055, 2.4);
    };
    const R = toLinear(rgb.r);
    const G = toLinear(rgb.g);
    const B = toLinear(rgb.b);
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  }

  /**
   * Composite foreground RGBA over background RGB when fg has alpha < 1.
   */
  function compositeOver(fg, bg) {
    if (fg.a >= 1) return fg;
    const a = clampAlpha(fg.a);
    return {
      r: Math.round(fg.r * a + bg.r * (1 - a)),
      g: Math.round(fg.g * a + bg.g * (1 - a)),
      b: Math.round(fg.b * a + bg.b * (1 - a)),
      a: 1,
    };
  }

  /**
   * Compute WCAG contrast ratio between foreground and background colors.
   *
   * @param {string} fgStr
   * @param {string} bgStr
   * @returns {{ ratio: number, label: string, level: "AAA" | "AA" | "Fail" } | null}
   */
  function contrastRatio(fgStr, bgStr) {
    const fg = parseColorRgba(fgStr);
    const bg = parseColorRgba(bgStr);
    if (!fg || !bg) return null;

    const effectiveFg = compositeOver(fg, bg);
    const l1 = relativeLuminance(effectiveFg);
    const l2 = relativeLuminance(bg);

    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    const rawRatio = (lighter + 0.05) / (darker + 0.05);
    const ratio = Number(rawRatio.toFixed(2));

    let level = "Fail";
    if (rawRatio >= 7) {
      level = "AAA";
    } else if (rawRatio >= 4.5) {
      level = "AA";
    }

    const label = `${rawRatio.toFixed(1)}:1 ${level}`;
    return { ratio, label, level };
  }

  /**
   * Scaled redmean perceptual color distance (0..441.67 scale).
   */
  function colorDistance(c1, c2) {
    const rMean = (c1.r + c2.r) / 2;
    const dr = c1.r - c2.r;
    const dg = c1.g - c2.g;
    const db = c1.b - c2.b;
    const redWeight = 2 + rMean / 256;
    const greenWeight = 4;
    const blueWeight = 2 + (255 - rMean) / 256;
    return Math.sqrt(
      (redWeight * dr * dr + greenWeight * dg * dg + blueWeight * db * db) / 3
    );
  }

  /**
   * Find exact or closest color token within perceptual distance <= 18.
   *
   * @param {string} colorStr
   * @param {Array<{ name: string, value: string }>} colorTokens
   * @returns {{ name: string, value: string, exact: boolean, distance: number } | null}
   */
  function findClosestColorToken(colorStr, colorTokens) {
    const target = parseColorRgba(colorStr);
    if (!target || !Array.isArray(colorTokens) || colorTokens.length === 0) {
      return null;
    }

    let best = null;
    let bestDist = Infinity;

    for (let i = 0; i < colorTokens.length; i += 1) {
      const token = colorTokens[i];
      if (!token || !token.name || !token.value) continue;

      const parsed = parseColorRgba(token.value);
      if (!parsed) continue;

      // Avoid matching opaque tokens to transparent colors or vice versa
      if (Math.abs(target.a - parsed.a) > 0.1) continue;

      const exact =
        target.r === parsed.r &&
        target.g === parsed.g &&
        target.b === parsed.b &&
        Math.abs(target.a - parsed.a) < 0.01;

      if (exact) {
        return {
          name: token.name,
          value: token.value,
          exact: true,
          distance: 0,
        };
      }

      const dist = colorDistance(target, parsed);
      if (dist <= 18 && dist < bestDist) {
        bestDist = dist;
        best = {
          name: token.name,
          value: token.value,
          exact: false,
          distance: Number(dist.toFixed(2)),
        };
      }
    }

    return best;
  }

  // ---------------------------------------------------------------------------
  // B. Standalone Component Copy Helpers
  // ---------------------------------------------------------------------------

  const STRIP_ATTR_PATTERNS = [
    /^data-v-/i,
    /^_ngcontent/i,
    /^_nghost/i,
    /^data-nudge/i,
    /^on[a-z]/i,
    /^autofocus$/i,
    /^jslog$/i,
    /^cdk-/i,
    /^cdkoverlayorigin$/i,
    /^mat-/i,
    /^matbadgeposition$/i,
    /^maticonbutton$/i,
    /^gemmenutrigger$/i,
    /^periodictabletrigger$/i,
    /^gemtooltipposition$/i,
    /^xapfileselectordropzone$/i,
    /^tooltipanchorposition$/i,
    /^trace$/i,
    /^atmentions$/i,
    /^glassmenutheme$/i,
    /^data-mat-/i,
    /^data-test-id$/i,
    /^data-gramm$/i,
    /^data-node-type$/i,
  ];

  function shouldStripAttribute(attrName) {
    for (let i = 0; i < STRIP_ATTR_PATTERNS.length; i += 1) {
      if (STRIP_ATTR_PATTERNS[i].test(attrName)) {
        return true;
      }
    }
    return false;
  }

  function normalizeUrlAttribute(value, baseUrl) {
    const raw = String(value);
    if (!baseUrl) return raw;
    const trimmed = raw.trim();
    if (
      !trimmed ||
      trimmed.startsWith("#") ||
      /^(mailto:|tel:|sms:|data:|blob:|javascript:)/i.test(trimmed)
    ) {
      return raw;
    }
    try {
      return new URL(trimmed, baseUrl).href;
    } catch (_err) {
      return raw;
    }
  }

  /**
   * Strip framework-internal / event / autofocus attributes and normalize href/src URLs.
   *
   * @param {Record<string, string> | Array<{ name: string, value: string }>} attrs
   * @param {string} [baseUrl]
   * @returns {Record<string, string>}
   */
  function cleanComponentAttributes(attrs, baseUrl) {
    const cleaned = {};
    if (!attrs) return cleaned;

    const entries = Array.isArray(attrs)
      ? attrs.map((item) => [item && item.name, item && item.value])
      : Object.entries(attrs);

    for (let i = 0; i < entries.length; i += 1) {
      const [rawName, rawValue] = entries[i];
      if (!rawName || rawValue === undefined || rawValue === null) continue;

      const name = String(rawName).trim();
      if (!name || shouldStripAttribute(name)) continue;

      const lower = name.toLowerCase();
      let val = String(rawValue);
      if (lower === "href" || lower === "src") {
        val = normalizeUrlAttribute(val, baseUrl);
      }

      cleaned[name] = val;
    }

    return cleaned;
  }

  function normalizeCssDecls(decls) {
    if (typeof decls !== "string") return "";
    const parts = decls
      .split(";")
      .map((part) => part.trim().replace(/\s+/g, " "))
      .filter(Boolean);
    if (parts.length === 0) return "";
    return parts.join("; ") + ";";
  }

  /**
   * Deduplicate identical CSS declaration blocks into compact .nd-c0, .nd-c1, ... classes.
   *
   * @param {Array<{ decls: string, pseudo?: "::before" | "::after" }>} entries
   * @returns {{ classMap: string[], cssText: string }}
   */
  function dedupeCssRules(entries) {
    if (!Array.isArray(entries) || entries.length === 0) {
      return { classMap: [], cssText: "" };
    }

    const keyToClass = new Map();
    const rules = [];
    const classMap = new Array(entries.length);
    let counter = 0;

    for (let i = 0; i < entries.length; i += 1) {
      const entry = entries[i];
      const normalized = entry ? normalizeCssDecls(entry.decls) : "";
      if (!normalized) {
        classMap[i] = "";
        continue;
      }

      const pseudo =
        entry && (entry.pseudo === "::before" || entry.pseudo === "::after")
          ? entry.pseudo
          : "";
      const key = `${pseudo}|${normalized}`;

      let cls = keyToClass.get(key);
      if (!cls) {
        cls = `nd-c${counter}`;
        counter += 1;
        keyToClass.set(key, cls);
        rules.push(`.${cls}${pseudo} { ${normalized} }`);
      }
      classMap[i] = cls;
    }

    return {
      classMap,
      cssText: rules.join("\n"),
    };
  }

  /**
   * Format a clean self-contained HTML+CSS snippet ready to paste or share.
   *
   * @param {{ html?: string, cssText?: string, title?: string, fontFamilies?: string[] }} opts
   * @returns {string}
   */
  function formatStandaloneHtml(opts) {
    const config = opts || {};
    const chunks = [];

    if (config.title && String(config.title).trim()) {
      chunks.push(`<!-- ${String(config.title).trim()} -->`);
    }

    if (Array.isArray(config.fontFamilies) && config.fontFamilies.length > 0) {
      const fonts = config.fontFamilies
        .map((f) => String(f || "").trim())
        .filter(Boolean);
      if (fonts.length > 0) {
        chunks.push(`<!-- Fonts: ${fonts.join(", ")} -->`);
      }
    }

    const css = config.cssText ? String(config.cssText).trim() : "";
    if (css) {
      chunks.push(`<style>\n${css}\n</style>`);
    }

    const html = config.html ? String(config.html).trim() : "";
    if (html) {
      chunks.push(html);
    }

    const script = config.scriptText ? String(config.scriptText).trim() : "";
    if (script) {
      chunks.push(`<script>\n${script}\n<\/script>`);
    }

    return chunks.join("\n");
  }

  function escapeXmlAttr(val) {
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function resolveCurrentColor(value, resolvedColor) {
    if (typeof value !== "string") return value;
    const replacement = resolvedColor || "#000000";
    return value.replace(/currentColor/gi, replacement);
  }

  /**
   * Build a clean standalone <svg xmlns="http://www.w3.org/2000/svg" ...> string
   * with `currentColor` resolved to an explicit color.
   *
   * @param {object} svgMeta
   * @returns {string}
   */
  function serializeCleanSvg(svgMeta) {
    const meta = svgMeta || {};
    const resolvedColor =
      meta.resolvedColor && String(meta.resolvedColor).trim()
        ? String(meta.resolvedColor).trim()
        : meta.color && String(meta.color).trim()
        ? String(meta.color).trim()
        : "#000000";

    const attrPairs = [["xmlns", "http://www.w3.org/2000/svg"]];
    const seen = new Set(["xmlns"]);

    const pushAttr = (name, val) => {
      if (val === undefined || val === null || val === "") return;
      if (seen.has(name)) return;
      seen.add(name);
      attrPairs.push([name, resolveCurrentColor(String(val), resolvedColor)]);
    };

    pushAttr("viewBox", meta.viewBox);
    pushAttr("width", meta.width);
    pushAttr("height", meta.height);
    pushAttr("fill", meta.fill);
    pushAttr("stroke", meta.stroke);
    pushAttr("stroke-width", meta.strokeWidth ?? meta["stroke-width"]);
    pushAttr("stroke-linecap", meta.strokeLinecap ?? meta["stroke-linecap"]);
    pushAttr("stroke-linejoin", meta.strokeLinejoin ?? meta["stroke-linejoin"]);

    if (meta.attrs && typeof meta.attrs === "object") {
      const cleaned = cleanComponentAttributes(meta.attrs);
      for (const [k, v] of Object.entries(cleaned)) {
        pushAttr(k, v);
      }
    }

    const attrString = attrPairs
      .map(([k, v]) => `${k}="${escapeXmlAttr(v)}"`)
      .join(" ");

    let inner = "";
    if (typeof meta.innerHtml === "string") {
      inner = resolveCurrentColor(meta.innerHtml.trim(), resolvedColor);
    } else if (typeof meta.content === "string") {
      inner = resolveCurrentColor(meta.content.trim(), resolvedColor);
    } else if (Array.isArray(meta.paths)) {
      inner = meta.paths
        .map((p) => {
          if (typeof p === "string") {
            return `<path d="${escapeXmlAttr(p)}" />`;
          }
          if (p && typeof p === "object") {
            const pAttrs = Object.entries(p)
              .filter(([, v]) => v !== undefined && v !== null && v !== "")
              .map(
                ([k, v]) =>
                  `${k}="${escapeXmlAttr(resolveCurrentColor(String(v), resolvedColor))}"`
              )
              .join(" ");
            return `<path ${pAttrs} />`;
          }
          return "";
        })
        .filter(Boolean)
        .join("");
    }

    return `<svg ${attrString}>${inner}</svg>`;
  }

  // ---------------------------------------------------------------------------
  // C. CSS State Rule Matcher Helpers
  // ---------------------------------------------------------------------------

  const PSEUDO_STATE_SPECS = [
    { name: "hover", regex: /(?:^|[^:]):hover(?![a-zA-Z0-9_-])/i },
    { name: "focus", regex: /(?:^|[^:]):focus(?![a-zA-Z0-9_-])/i },
    {
      name: "focus-visible",
      regex: /(?:^|[^:]):focus-visible(?![a-zA-Z0-9_-])/i,
    },
    { name: "active", regex: /(?:^|[^:]):active(?![a-zA-Z0-9_-])/i },
    {
      name: "checked",
      regex: /(?:(?:^|[^:]):checked(?![a-zA-Z0-9_-])|\[\s*aria-checked\s*=\s*["']?true["']?\s*\]|\[\s*data-state\s*=\s*["']?(?:checked|on)["']?\s*\])/i,
    },
    {
      name: "disabled",
      regex: /(?:^|[^:]):disabled(?![a-zA-Z0-9_-])/i,
    },
  ];

  /**
   * Detect which pseudo-states exist in a list of CSS rule selectors,
   * returning unique ordered state names.
   *
   * @param {string[] | string} selectorTexts
   * @returns {string[]}
   */
  function extractPseudoStatesFromSelectors(selectorTexts) {
    const list = Array.isArray(selectorTexts)
      ? selectorTexts
      : typeof selectorTexts === "string"
      ? [selectorTexts]
      : [];

    if (list.length === 0) return [];

    const combined = list.filter((s) => typeof s === "string").join("\n");
    const found = [];

    for (let i = 0; i < PSEUDO_STATE_SPECS.length; i += 1) {
      const spec = PSEUDO_STATE_SPECS[i];
      if (spec.regex.test(combined)) {
        found.push(spec.name);
      }
    }

    return found;
  }

  // ---------------------------------------------------------------------------
  // D. Verify Loop Evaluator
  // ---------------------------------------------------------------------------

  function toKebabCase(prop) {
    return String(prop)
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .toLowerCase();
  }

  function toCamelCase(prop) {
    return String(prop).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
  }

  function getComputedProp(computed, prop) {
    if (!computed || typeof computed !== "object") return undefined;
    if (prop in computed) return computed[prop];
    const kebab = toKebabCase(prop);
    if (kebab in computed) return computed[kebab];
    const camel = toCamelCase(prop);
    if (camel in computed) return computed[camel];
    return undefined;
  }

  const FONT_WEIGHT_ALIASES = {
    normal: "400",
    bold: "700",
  };

  function normalizeCssValue(prop, val) {
    const s = String(val ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
    const kebab = toKebabCase(prop);

    if (kebab === "font-weight" && FONT_WEIGHT_ALIASES[s]) {
      return FONT_WEIGHT_ALIASES[s];
    }

    if (s === "0px" || s === "0em" || s === "0rem" || s === "0%") {
      return "0";
    }

    return s;
  }

  function cssValuesMatch(prop, expected, actual) {
    if (actual === undefined || actual === null) return false;

    const expColor = parseColorRgba(String(expected));
    const actColor = parseColorRgba(String(actual));
    if (expColor && actColor) {
      return (
        expColor.r === actColor.r &&
        expColor.g === actColor.g &&
        expColor.b === actColor.b &&
        Math.abs(expColor.a - actColor.a) <= 0.02
      );
    }

    return normalizeCssValue(prop, expected) === normalizeCssValue(prop, actual);
  }

  /**
   * Evaluate whether a pinned annotation's requested tweaks/layout changes
   * are reflected in the live DOM computed styles.
   *
   * @param {object} ann
   * @param {{ found: boolean, computed?: Record<string, string> }} liveCheck
   * @returns {{ status: "pass" | "pending" | "missing", detail: string }}
   */
  function evaluateAnnotationVerification(ann, liveCheck) {
    if (!liveCheck || !liveCheck.found) {
      return {
        status: "missing",
        detail: "Pinned element not found in live DOM",
      };
    }

    const computed = liveCheck.computed || {};
    const annotation = ann || {};
    const targets = [];

    if (annotation.tweaks && typeof annotation.tweaks === "object") {
      for (const [k, v] of Object.entries(annotation.tweaks)) {
        if (v !== undefined && v !== null && String(v).trim() !== "") {
          targets.push([k, v]);
        }
      }
    }

    if (annotation.layout && typeof annotation.layout === "object") {
      for (const [k, v] of Object.entries(annotation.layout)) {
        if (v !== undefined && v !== null && String(v).trim() !== "") {
          targets.push([k, v]);
        }
      }
    }

    if (targets.length === 0) {
      return {
        status: "pending",
        detail: "Element found; no tweak or layout targets to verify",
      };
    }

    const mismatches = [];
    for (let i = 0; i < targets.length; i += 1) {
      const [prop, expected] = targets[i];
      const actual = getComputedProp(computed, prop);
      if (!cssValuesMatch(prop, expected, actual)) {
        mismatches.push(
          `${prop}: expected ${expected}, got ${actual === undefined ? "unset" : actual}`
        );
      }
    }

    if (mismatches.length === 0) {
      return {
        status: "pass",
        detail: `All ${targets.length} target(s) verified`,
      };
    }

    return {
      status: "pending",
      detail: mismatches.join("; "),
    };
  }

  // ---------------------------------------------------------------------------
  // E. Full-Fidelity Component State, @keyframes & CSS Variable Extractor (v11.4)
  // ---------------------------------------------------------------------------

  const STATE_PSEUDO_CLASSES = new Set([
    "hover",
    "active",
    "focus",
    "focus-visible",
    "focus-within",
    "disabled",
    "enabled",
    "checked",
    "indeterminate",
    "placeholder-shown",
    "invalid",
    "valid",
    "read-only",
  ]);

  const STATE_ATTR_NAMES = new Set([
    "aria-checked",
    "aria-pressed",
    "aria-expanded",
    "aria-selected",
    "aria-disabled",
    "aria-busy",
    "aria-current",
    "data-state",
    "data-active",
    "data-selected",
    "data-disabled",
    "data-loading",
    "data-pending",
    "data-focus-visible",
    "data-hovered",
    "data-pressed",
    "data-expanded",
    "data-open",
    "data-closed",
    "data-checked",
    "data-unchecked",
    "disabled",
    "open",
  ]);

  const STATE_CLASS_NAMES = new Set([
    "is-loading",
    "loading",
    "is-active",
    "active",
    "is-open",
    "open",
    "is-checked",
    "checked",
    "is-selected",
    "selected",
    "is-disabled",
    "disabled",
    "is-pressed",
    "is-focused",
  ]);

  const INTERACTIVE_TAGS = new Set([
    "button",
    "input",
    "select",
    "textarea",
    "a",
    "summary",
  ]);

  const INTERACTIVE_ROLES = new Set([
    "button",
    "switch",
    "checkbox",
    "radio",
    "tab",
    "menuitem",
    "option",
    "combobox",
    "slider",
    "link",
  ]);

  const SPECIAL_PSEUDO_ELEMENTS = new Set([
    "::placeholder",
    "::marker",
    "::selection",
    "::-webkit-slider-thumb",
    "::-moz-range-thumb",
  ]);

  const ALL_PSEUDO_ELEMENTS = new Set([
    "::before",
    "::after",
    "::placeholder",
    "::marker",
    "::selection",
    "::-webkit-slider-thumb",
    "::-moz-range-thumb",
  ]);

  const ANIMATION_KEYWORDS = new Set([
    "none",
    "infinite",
    "normal",
    "reverse",
    "alternate",
    "alternate-reverse",
    "forwards",
    "backwards",
    "both",
    "running",
    "paused",
    "ease",
    "ease-in",
    "ease-out",
    "ease-in-out",
    "linear",
    "step-start",
    "step-end",
    "initial",
    "inherit",
    "unset",
    "revert",
    "revert-layer",
    "auto",
  ]);

  function stripCssComments(cssText) {
    if (typeof cssText !== "string") return "";
    let out = "";
    let i = 0;
    const len = cssText.length;
    let inStr = null;
    while (i < len) {
      const ch = cssText[i];
      if (inStr) {
        out += ch;
        if (ch === "\\" && i + 1 < len) {
          out += cssText[i + 1];
          i += 2;
          continue;
        }
        if (ch === inStr) inStr = null;
        i += 1;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        out += ch;
        i += 1;
        continue;
      }
      if (ch === "/" && cssText[i + 1] === "*") {
        const end = cssText.indexOf("*/", i + 2);
        if (end === -1) break;
        i = end + 2;
        continue;
      }
      out += ch;
      i += 1;
    }
    return out;
  }

  function readCssIdentEnd(str, startIdx) {
    let j = startIdx;
    const len = str.length;
    while (j < len) {
      const ch = str[j];
      if (ch === "\\" && j + 1 < len) {
        const next = str[j + 1];
        if (/[0-9a-fA-F]/.test(next)) {
          let h = j + 1;
          let count = 0;
          while (h < len && count < 6 && /[0-9a-fA-F]/.test(str[h])) {
            h += 1;
            count += 1;
          }
          if (h < len && /\s/.test(str[h])) h += 1;
          j = h;
        } else {
          j += 2;
        }
        continue;
      }
      const code = ch.charCodeAt(0);
      if (/[a-zA-Z0-9_-]/.test(ch) || code >= 0x80) {
        j += 1;
        continue;
      }
      break;
    }
    return j;
  }

  function unescapeCssIdent(escaped) {
    if (typeof escaped !== "string" || !escaped.includes("\\")) return String(escaped || "");
    let out = "";
    let i = 0;
    const len = escaped.length;
    while (i < len) {
      const ch = escaped[i];
      if (ch === "\\" && i + 1 < len) {
        const next = escaped[i + 1];
        if (/[0-9a-fA-F]/.test(next)) {
          let h = i + 1;
          let hex = "";
          while (h < len && hex.length < 6 && /[0-9a-fA-F]/.test(escaped[h])) {
            hex += escaped[h];
            h += 1;
          }
          if (h < len && /\s/.test(escaped[h])) h += 1;
          const cp = parseInt(hex, 16);
          if (Number.isFinite(cp) && cp > 0) {
            try {
              out += String.fromCodePoint(cp);
            } catch (_err) {
              out += next;
            }
          }
          i = h;
        } else {
          out += next;
          i += 2;
        }
        continue;
      }
      out += ch;
      i += 1;
    }
    return out;
  }

  function replaceAmpOutsideStrings(childSel, parentSel) {
    let out = "";
    let inStr = null;
    for (let i = 0; i < childSel.length; i += 1) {
      const ch = childSel[i];
      if (inStr) {
        out += ch;
        if (ch === "\\" && i + 1 < childSel.length) {
          out += childSel[i + 1];
          i += 1;
          continue;
        }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        out += ch;
        continue;
      }
      if (ch === "&") {
        out += parentSel;
      } else {
        out += ch;
      }
    }
    return out;
  }

  function resolveNestedSelector(parentSelector, childSelector) {
    const child = String(childSelector || "").trim();
    const parent = String(parentSelector || "").trim();
    if (!parent) return child;
    if (!child) return parent;
    const parents = splitSelectorList(parent);
    const children = splitSelectorList(child);
    const combined = [];
    for (let pi = 0; pi < parents.length; pi += 1) {
      const p = parents[pi];
      for (let ci = 0; ci < children.length; ci += 1) {
        const c = children[ci];
        if (c.includes("&")) {
          combined.push(replaceAmpOutsideStrings(c, p).trim());
        } else {
          combined.push(`${p} ${c}`.trim());
        }
      }
    }
    return combined.join(", ");
  }

  function hasUnquotedOpenBrace(str) {
    let inStr = null;
    for (let i = 0; i < str.length; i += 1) {
      const ch = str[i];
      if (inStr) {
        if (ch === "\\" && i + 1 < str.length) {
          i += 1;
          continue;
        }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        continue;
      }
      if (ch === "{") return true;
    }
    return false;
  }

  /**
   * Convert relative url(...) references in CSS text to absolute URLs using baseUrl.
   * Leaves data:, blob:, http:, https:, //, and #fragment URLs untouched.
   *
   * @param {string} cssText
   * @param {string} baseUrl
   * @returns {string}
   */
  function absolutizeCssUrls(cssText, baseUrl) {
    if (typeof cssText !== "string" || !cssText || !cssText.includes("url(")) {
      return typeof cssText === "string" ? cssText : "";
    }
    if (typeof baseUrl !== "string" || !baseUrl.trim()) {
      return cssText;
    }
    return cssText.replace(/url\(\s*(['"]?)([^'"\)]+)\1\s*\)/gi, (full, quote, rawUrl) => {
      const trimmed = String(rawUrl || "").trim();
      if (
        !trimmed ||
        trimmed.startsWith("#") ||
        trimmed.startsWith("//") ||
        /^(?:https?:|data:|blob:|about:|javascript:)/i.test(trimmed)
      ) {
        return full;
      }
      try {
        const abs = new URL(trimmed, baseUrl).href;
        const q = quote || '"';
        return `url(${q}${abs}${q})`;
      } catch (_err) {
        return full;
      }
    });
  }

  /**
   * Classify standalone component extraction fidelity into:
   * - "raster": contains <canvas>, <video>, <object>, <embed> (suggest Capture)
   * - "approx": fixed/sticky positioning, unstyled native form controls (appearance !== "none"),
   *             unresolved missing CSS variables, or viewport units (vw/vh/dvh) in authored CSS
   * - "fidelity": clean DOM + CSSOM copy
   *
   * @param {{
   *   tags?: string[],
   *   hasCanvasLike?: boolean,
   *   hasFixedOrSticky?: boolean,
   *   hasUnstyledNativeFormControl?: boolean,
   *   nativeControls?: Array<{ tag: string, type?: string, appearance?: string }>,
   *   missingVars?: string[],
   *   hasViewportUnits?: boolean
   * }} info
   * @returns {{ mode: "fidelity" | "approx" | "raster", reasons: string[] }}
   */
  function classifyComponentFidelity(info) {
    const data = info && typeof info === "object" ? info : {};
    const tags = Array.isArray(data.tags)
      ? data.tags.map((t) => String(t || "").toLowerCase())
      : [];

    const rasterTags = tags.filter(
      (t) => t === "canvas" || t === "video" || t === "object" || t === "embed"
    );
    if (data.hasCanvasLike || rasterTags.length > 0) {
      const uniqueRaster = Array.from(new Set(rasterTags));
      const label = uniqueRaster.length > 0
        ? uniqueRaster.map((t) => `<${t}>`).join(", ")
        : "raster surface";
      return {
        mode: "raster",
        reasons: [`Contains ${label} — use Capture for pixel-exact output`],
      };
    }

    const reasons = [];
    if (data.hasFixedOrSticky) {
      reasons.push("position: fixed/sticky normalized to relative");
    }

    let hasUnstyledNative = Boolean(data.hasUnstyledNativeFormControl);
    if (!hasUnstyledNative && Array.isArray(data.nativeControls)) {
      const NATIVE_TYPES = new Set(["date", "time", "range", "color", "file"]);
      for (let i = 0; i < data.nativeControls.length; i += 1) {
        const ctrl = data.nativeControls[i];
        if (!ctrl) continue;
        const tag = String(ctrl.tag || "").toLowerCase();
        const type = String(ctrl.type || "").toLowerCase();
        const app = String(ctrl.appearance || "").trim().toLowerCase();
        if (app === "none") continue;
        if (tag === "select" || (tag === "input" && NATIVE_TYPES.has(type))) {
          hasUnstyledNative = true;
          break;
        }
      }
    }
    if (hasUnstyledNative) {
      reasons.push("Contains OS-styled native form control");
    }

    const missingVars = Array.isArray(data.missingVars)
      ? data.missingVars.filter(Boolean)
      : [];
    if (missingVars.length > 0) {
      const sample = missingVars.slice(0, 3).join(", ");
      const more = missingVars.length > 3 ? ` (+${missingVars.length - 3})` : "";
      reasons.push(`Unresolved CSS vars: ${sample}${more}`);
    }

    if (data.hasViewportUnits) {
      reasons.push("Uses viewport units (vw/vh/dvh) in authored CSS");
    }

    if (reasons.length > 0) {
      return { mode: "approx", reasons };
    }
    return { mode: "fidelity", reasons: [] };
  }

  /**
   * Parse raw CSS text into style rules (with optional @media / @starting-style / @container wrapper),
   * @keyframes blocks, @property declarations, and @font-face declarations.
   *
   * @param {string} cssText
   * @param {{ baseUrl?: string }} [options]
   */
  function parseCssBlocks(cssText, options) {
    const baseUrl = options && typeof options.baseUrl === "string" ? options.baseUrl : "";
    const rules = [];
    const keyframes = [];
    const properties = [];
    const fontFaces = [];
    if (typeof cssText !== "string" || !cssText.trim()) {
      return { rules, keyframes, properties, fontFaces };
    }

    const cleaned = stripCssComments(cssText);
    const len = cleaned.length;

    function findMatchingBrace(openIdx, limit) {
      let depth = 1;
      let i = openIdx + 1;
      let inStr = null;
      while (i < limit && depth > 0) {
        const ch = cleaned[i];
        if (inStr) {
          if (ch === "\\" && i + 1 < limit) {
            i += 2;
            continue;
          }
          if (ch === inStr) inStr = null;
        } else if (ch === '"' || ch === "'") {
          inStr = ch;
        } else if (ch === "{") {
          depth += 1;
        } else if (ch === "}") {
          depth -= 1;
        }
        i += 1;
      }
      return i - 1;
    }

    function scanStyleBody(bodyStart, bodyEnd, fullSelector, activeMedia) {
      let pos = bodyStart;
      const directDeclChunks = [];

      while (pos < bodyEnd) {
        while (pos < bodyEnd && /\s/.test(cleaned[pos])) pos += 1;
        if (pos >= bodyEnd) break;

        let braceIdx = -1;
        let semiIdx = -1;
        let inStr = null;
        let parenDepth = 0;
        let bracketDepth = 0;

        for (let k = pos; k < bodyEnd; k += 1) {
          const ch = cleaned[k];
          if (inStr) {
            if (ch === "\\" && k + 1 < bodyEnd) {
              k += 1;
              continue;
            }
            if (ch === inStr) inStr = null;
            continue;
          }
          if (ch === '"' || ch === "'") {
            inStr = ch;
            continue;
          }
          if (ch === "\\" && k + 1 < bodyEnd) {
            k += 1;
            continue;
          }
          if (ch === "(") parenDepth += 1;
          else if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);
          else if (ch === "[") bracketDepth += 1;
          else if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);
          else if (parenDepth === 0 && bracketDepth === 0) {
            if (ch === ";" && semiIdx === -1) {
              semiIdx = k;
            }
            if (ch === "{") {
              braceIdx = k;
              break;
            }
          }
        }

        if (semiIdx !== -1 && (braceIdx === -1 || semiIdx < braceIdx)) {
          const declChunk = cleaned.slice(pos, semiIdx).trim();
          if (declChunk && !declChunk.startsWith("@")) {
            directDeclChunks.push(declChunk);
          }
          pos = semiIdx + 1;
          continue;
        }

        if (braceIdx === -1) {
          const tailChunk = cleaned.slice(pos, bodyEnd).trim();
          if (tailChunk && !tailChunk.startsWith("@")) {
            directDeclChunks.push(tailChunk);
          }
          break;
        }

        const nestedHeader = cleaned.slice(pos, braceIdx).trim();
        const nestedClose = findMatchingBrace(braceIdx, bodyEnd);

        if (nestedHeader.startsWith("@")) {
          handleAtBlock(nestedHeader, braceIdx, nestedClose, activeMedia, fullSelector);
        } else if (nestedHeader) {
          const resolvedChild = resolveNestedSelector(fullSelector, nestedHeader);
          const nestedBody = cleaned.slice(braceIdx + 1, nestedClose);
          if (hasUnquotedOpenBrace(nestedBody)) {
            scanStyleBody(braceIdx + 1, nestedClose, resolvedChild, activeMedia);
          } else {
            const normalizedDecls = normalizeCssDecls(baseUrl ? absolutizeCssUrls(nestedBody, baseUrl) : nestedBody);
            if (normalizedDecls) {
              rules.push({
                type: "style",
                selectorText: resolvedChild,
                decls: normalizedDecls,
                media: activeMedia || "",
              });
            }
          }
        }

        pos = nestedClose + 1;
      }

      if (directDeclChunks.length > 0) {
        const rawJoined = directDeclChunks.join("; ");
        const normalizedDecls = normalizeCssDecls(baseUrl ? absolutizeCssUrls(rawJoined, baseUrl) : rawJoined);
        if (normalizedDecls) {
          rules.push({
            type: "style",
            selectorText: fullSelector,
            decls: normalizedDecls,
            media: activeMedia || "",
          });
        }
      }
    }

    function handleAtBlock(header, braceIdx, closeIdx, activeMedia, parentSelector) {
      const body = cleaned.slice(braceIdx + 1, closeIdx).trim();
      const kfMatch = header.match(/^@(?:-[a-z]+-)?keyframes\s+([a-zA-Z0-9_-]+|"[^"]+"|'[^']+')/i);
      if (kfMatch) {
        const rawName = kfMatch[1].replace(/^["']|["']$/g, "");
        if (rawName && body) {
          keyframes.push({
            type: "keyframes",
            name: rawName,
            cssText: `@keyframes ${rawName} { ${body.replace(/\s+/g, " ")} }`,
          });
        }
        return;
      }

      const propMatch = header.match(/^@property\s+(--[a-zA-Z0-9_-]+)/i);
      if (propMatch) {
        const propName = propMatch[1];
        if (propName && body) {
          properties.push({
            type: "property",
            name: propName,
            cssText: `@property ${propName} { ${body.replace(/\s+/g, " ")} }`,
          });
        }
        return;
      }

      if (/^@font-face\b/i.test(header)) {
        if (body) {
          const absBody = baseUrl ? absolutizeCssUrls(body, baseUrl) : body;
          const famMatch = absBody.match(/font-family\s*:\s*([^;]+)/i);
          const fam = famMatch
            ? famMatch[1].split(",")[0].replace(/^["']|["']$/g, "").trim()
            : "";
          fontFaces.push({
            type: "font-face",
            family: fam,
            cssText: `@font-face { ${absBody.replace(/\s+/g, " ")} }`,
          });
        }
        return;
      }

      if (/^@starting-style\b/i.test(header)) {
        const nextWrap = "@starting-style";
        if (parentSelector) {
          scanStyleBody(braceIdx + 1, closeIdx, parentSelector, nextWrap);
        } else {
          scan(braceIdx + 1, closeIdx, nextWrap, "");
        }
        return;
      }

      if (/^@container\b/i.test(header)) {
        const nextWrap = header.replace(/\s+/g, " ").trim();
        if (parentSelector) {
          scanStyleBody(braceIdx + 1, closeIdx, parentSelector, nextWrap);
        } else {
          scan(braceIdx + 1, closeIdx, nextWrap, "");
        }
        return;
      }

      if (/^@media\b/i.test(header)) {
        // Skip print-only stylesheets
        if (/\bprint\b/i.test(header) && !/\bscreen\b/i.test(header)) {
          return;
        }
        const keepMedia = /prefers-(?:reduced-motion|color-scheme)/i.test(header)
          ? header.replace(/\s+/g, " ")
          : activeMedia;
        if (parentSelector) {
          scanStyleBody(braceIdx + 1, closeIdx, parentSelector, keepMedia);
        } else {
          scan(braceIdx + 1, closeIdx, keepMedia, "");
        }
        return;
      }

      if (/^@(?:supports|layer|document|scope)\b/i.test(header)) {
        if (parentSelector) {
          scanStyleBody(braceIdx + 1, closeIdx, parentSelector, activeMedia);
        } else {
          scan(braceIdx + 1, closeIdx, activeMedia, "");
        }
      }
    }

    function scan(start, end, activeMedia, parentSelector) {
      let pos = start;
      while (pos < end) {
        while (pos < end && /\s/.test(cleaned[pos])) pos += 1;
        if (pos >= end) break;

        let braceIdx = -1;
        let semiIdx = -1;
        let inStr = null;
        for (let k = pos; k < end; k += 1) {
          const ch = cleaned[k];
          if (inStr) {
            if (ch === "\\" && k + 1 < end) {
              k += 1;
              continue;
            }
            if (ch === inStr) inStr = null;
            continue;
          }
          if (ch === '"' || ch === "'") {
            inStr = ch;
            continue;
          }
          if (ch === "\\" && k + 1 < end) {
            k += 1;
            continue;
          }
          if (ch === ";" && semiIdx === -1) {
            semiIdx = k;
          }
          if (ch === "{") {
            braceIdx = k;
            break;
          }
        }

        if (braceIdx === -1) break;
        if (semiIdx !== -1 && semiIdx < braceIdx) {
          pos = semiIdx + 1;
          continue;
        }

        const header = cleaned.slice(pos, braceIdx).trim();
        const closeIdx = findMatchingBrace(braceIdx, end);
        const body = cleaned.slice(braceIdx + 1, closeIdx);

        if (header.startsWith("@")) {
          handleAtBlock(header, braceIdx, closeIdx, activeMedia, parentSelector);
        } else if (header && body.trim()) {
          const fullSelector = parentSelector
            ? resolveNestedSelector(parentSelector, header)
            : header;
          if (hasUnquotedOpenBrace(body)) {
            scanStyleBody(braceIdx + 1, closeIdx, fullSelector, activeMedia);
          } else {
            const normalizedDecls = normalizeCssDecls(baseUrl ? absolutizeCssUrls(body, baseUrl) : body);
            if (normalizedDecls) {
              rules.push({
                type: "style",
                selectorText: fullSelector,
                decls: normalizedDecls,
                media: activeMedia || "",
              });
            }
          }
        }

        pos = closeIdx + 1;
      }
    }

    scan(0, len, "", "");
    return { rules, keyframes, properties, fontFaces };
  }

  /**
   * Parenthesis-depth-aware top-level CSS selector splitter so :is(.a, .b):hover
   * and :where(button, a):focus-visible are never mangled.
   *
   * @param {string} selText
   * @returns {string[]}
   */
  function splitTopLevelSelectors(selectorText) {
    if (typeof selectorText !== "string") return [];
    const out = [];
    let cur = "";
    let bracketDepth = 0;
    let parenDepth = 0;
    let inStr = null;

    for (let i = 0; i < selectorText.length; i += 1) {
      const ch = selectorText[i];
      if (inStr) {
        cur += ch;
        if (ch === "\\" && i + 1 < selectorText.length) {
          cur += selectorText[i + 1];
          i += 1;
          continue;
        }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        cur += ch;
        continue;
      }
      if (ch === "\\" && i + 1 < selectorText.length) {
        cur += ch + selectorText[i + 1];
        i += 1;
        continue;
      }
      if (ch === "[") bracketDepth += 1;
      else if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);
      else if (ch === "(") parenDepth += 1;
      else if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);
      else if (ch === "," && bracketDepth === 0 && parenDepth === 0) {
        if (cur.trim()) out.push(cur.trim());
        cur = "";
        continue;
      }
      cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  const splitSelectorList = splitTopLevelSelectors;

  /**
   * Expand :is(...) and :where(...) wrappers into concrete selector branches
   * so state matching and compound parsing see every branch directly.
   */
  function expandFunctionalPseudoSelectors(selector, depth) {
    const curDepth = depth || 0;
    const s = String(selector || "").trim();
    if (!s || curDepth > 3) return s ? [s] : [];
    if (!/:(?:is|where)\(/i.test(s)) return [s];

    let inStr = null;
    let bracketDepth = 0;
    let matchStart = -1;
    let openParen = -1;
    let closeParen = -1;

    for (let i = 0; i < s.length; i += 1) {
      const ch = s[i];
      if (inStr) {
        if (ch === "\\" && i + 1 < s.length) {
          i += 1;
          continue;
        }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        continue;
      }
      if (ch === "\\" && i + 1 < s.length) {
        i += 1;
        continue;
      }
      if (ch === "[") {
        bracketDepth += 1;
        continue;
      }
      if (ch === "]") {
        bracketDepth = Math.max(0, bracketDepth - 1);
        continue;
      }
      if (bracketDepth === 0 && ch === ":") {
        const rest = s.slice(i);
        const m = rest.match(/^:(?:is|where)\(/i);
        if (m) {
          matchStart = i;
          openParen = i + m[0].length - 1;
          let pDepth = 1;
          let k = openParen + 1;
          let innerStr = null;
          while (k < s.length && pDepth > 0) {
            const c = s[k];
            if (innerStr) {
              if (c === "\\" && k + 1 < s.length) {
                k += 2;
                continue;
              }
              if (c === innerStr) innerStr = null;
            } else if (c === '"' || c === "'") {
              innerStr = c;
            } else if (c === "\\" && k + 1 < s.length) {
              k += 2;
              continue;
            } else if (c === "(") {
              pDepth += 1;
            } else if (c === ")") {
              pDepth -= 1;
            }
            k += 1;
          }
          closeParen = k - 1;
          break;
        }
      }
    }

    if (matchStart === -1 || closeParen <= openParen) return [s];

    const prefix = s.slice(0, matchStart);
    const inner = s.slice(openParen + 1, closeParen).trim();
    const suffix = s.slice(closeParen + 1);
    const branches = splitSelectorList(inner);
    if (branches.length === 0) return [s];

    const out = [];
    for (let b = 0; b < branches.length; b += 1) {
      const candidate = `${prefix}${branches[b]}${suffix}`.trim();
      const sub = expandFunctionalPseudoSelectors(candidate, curDepth + 1);
      for (let j = 0; j < sub.length; j += 1) {
        if (out.length < 24) out.push(sub[j]);
      }
    }
    return out;
  }

  function tokenizeComplexSelector(selector) {
    const compounds = [];
    const combinators = [];
    let cur = "";
    let pendingComb = "";
    let bracketDepth = 0;
    let parenDepth = 0;
    let inStr = null;
    const s = String(selector || "").trim();

    for (let i = 0; i < s.length; i += 1) {
      const ch = s[i];
      if (inStr) {
        cur += ch;
        if (ch === "\\" && i + 1 < s.length) {
          cur += s[i + 1];
          i += 1;
          continue;
        }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        cur += ch;
        continue;
      }
      if (ch === "\\" && i + 1 < s.length) {
        if (pendingComb && compounds.length > 0 && !cur) {
          combinators.push(pendingComb);
          pendingComb = "";
        }
        cur += ch + s[i + 1];
        i += 1;
        continue;
      }
      if (ch === "[") {
        if (pendingComb && compounds.length > 0 && !cur) {
          combinators.push(pendingComb);
          pendingComb = "";
        }
        bracketDepth += 1;
        cur += ch;
        continue;
      }
      if (ch === "]") {
        bracketDepth = Math.max(0, bracketDepth - 1);
        cur += ch;
        continue;
      }
      if (ch === "(") {
        parenDepth += 1;
        cur += ch;
        continue;
      }
      if (ch === ")") {
        parenDepth = Math.max(0, parenDepth - 1);
        cur += ch;
        continue;
      }

      if (bracketDepth === 0 && parenDepth === 0) {
        if (ch === ">" || ch === "+" || ch === "~") {
          if (cur.trim()) {
            compounds.push(cur.trim());
            cur = "";
          }
          pendingComb = ch;
          continue;
        }
        if (/\s/.test(ch)) {
          if (cur.trim()) {
            compounds.push(cur.trim());
            cur = "";
            if (!pendingComb) pendingComb = " ";
          }
          continue;
        }
      }

      if (pendingComb && compounds.length > 0 && !cur) {
        combinators.push(pendingComb);
        pendingComb = "";
      }
      cur += ch;
    }

    if (cur.trim()) {
      if (pendingComb && compounds.length > 0) {
        combinators.push(pendingComb);
      }
      compounds.push(cur.trim());
    }

    return { compounds, combinators };
  }

  function hasStateInsideSelectorFragment(frag) {
    if (!frag) return false;
    const branches = expandFunctionalPseudoSelectors(frag);
    for (let b = 0; b < branches.length; b += 1) {
      const { compounds } = tokenizeComplexSelector(branches[b]);
      for (let c = 0; c < compounds.length; c += 1) {
        const parsed = parseCompoundSelector(compounds[c]);
        if (parsed.hasState || parsed.hasSpecialPseudo) return true;
      }
    }
    return false;
  }

  function parseCompoundSelector(compound) {
    const raw = String(compound || "").trim();
    const baseParts = [];
    const stateQualifiers = [];
    let pseudoElement = "";
    let fallbackAttrName = "";
    let i = 0;
    const len = raw.length;

    while (i < len) {
      const ch = raw[i];

      // Attribute selector [...]
      if (ch === "[") {
        let j = i + 1;
        let inStr = null;
        while (j < len) {
          const c = raw[j];
          if (inStr) {
            if (c === "\\" && j + 1 < len) {
              j += 2;
              continue;
            }
            if (c === inStr) inStr = null;
          } else if (c === '"' || c === "'") {
            inStr = c;
          } else if (c === "]") {
            break;
          }
          j += 1;
        }
        const token = raw.slice(i, j + 1);
        const attrMatch = token.match(/^\[\s*([a-zA-Z0-9_-]+)/);
        const attrName = attrMatch ? attrMatch[1].toLowerCase() : "";
        if (attrName && STATE_ATTR_NAMES.has(attrName)) {
          stateQualifiers.push(token);
          if (!fallbackAttrName && (attrName.startsWith("aria-") || attrName.startsWith("data-"))) {
            fallbackAttrName = attrName;
          }
        } else {
          baseParts.push(token);
        }
        i = j + 1;
        continue;
      }

      // Pseudo-element ::... or pseudo-class :...
      if (ch === ":") {
        const isDouble = raw[i + 1] === ":";
        let j = i + (isDouble ? 2 : 1);
        while (j < len && /[a-zA-Z0-9_-]/.test(raw[j])) j += 1;
        const name = raw.slice(i + (isDouble ? 2 : 1), j).toLowerCase();

        // Functional pseudo-class like :not(...), :is(...), :where(...), :has(...), :nth-child(...)
        if (j < len && raw[j] === "(") {
          let depth = 1;
          let k = j + 1;
          let inStr = null;
          while (k < len && depth > 0) {
            const c = raw[k];
            if (inStr) {
              if (c === "\\" && k + 1 < len) {
                k += 2;
                continue;
              }
              if (c === inStr) inStr = null;
            } else if (c === '"' || c === "'") {
              inStr = c;
            } else if (c === "\\" && k + 1 < len) {
              k += 2;
              continue;
            } else if (c === "(") {
              depth += 1;
            } else if (c === ")") {
              depth -= 1;
            }
            k += 1;
          }
          const fnToken = raw.slice(i, k);
          const innerArg = raw.slice(j + 1, k - 1).trim();
          if (name === "has" && hasStateInsideSelectorFragment(innerArg)) {
            stateQualifiers.push(fnToken);
          } else {
            baseParts.push(fnToken);
          }
          i = k;
          continue;
        }

        const fullToken = raw.slice(i, j);
        const normalizedPseudoEl =
          name === "before" || name === "after"
            ? "::" + name
            : isDouble
            ? "::" + name
            : "";

        if (normalizedPseudoEl && ALL_PSEUDO_ELEMENTS.has(normalizedPseudoEl)) {
          pseudoElement = normalizedPseudoEl;
        } else if (!isDouble && STATE_PSEUDO_CLASSES.has(name)) {
          stateQualifiers.push(":" + name);
        } else if (isDouble) {
          // Unknown double-colon pseudo-element: preserve as pseudoElement
          pseudoElement = fullToken;
        } else {
          baseParts.push(fullToken);
        }
        i = j;
        continue;
      }

      // Class selector .foo (supports CSS escapes like .group\/button, .data-\[loading\]\:opacity-0)
      if (ch === ".") {
        const j = readCssIdentEnd(raw, i + 1);
        const clsName = unescapeCssIdent(raw.slice(i + 1, j));
        const token = raw.slice(i, j);
        if (STATE_CLASS_NAMES.has(clsName.toLowerCase())) {
          stateQualifiers.push(token);
        } else {
          baseParts.push(token);
        }
        i = j;
        continue;
      }

      // ID selector #foo (supports CSS escapes)
      if (ch === "#") {
        const j = readCssIdentEnd(raw, i + 1);
        baseParts.push(raw.slice(i, j));
        i = j;
        continue;
      }

      // Tag name or universal *
      let j = i + 1;
      while (j < len && !/[.:#[\s>+~]/.test(raw[j])) {
        if (raw[j] === "\\" && j + 1 < len) {
          j += 2;
          continue;
        }
        j += 1;
      }
      baseParts.push(raw.slice(i, j));
      i = j;
    }

    let baseSelector = baseParts.join("").trim();
    const isWildcard = baseSelector === "*" || (!baseSelector && stateQualifiers.length > 0 && !fallbackAttrName);
    if (!baseSelector && fallbackAttrName) {
      baseSelector = `[${fallbackAttrName}]`;
    }

    return {
      raw,
      baseSelector,
      stateQualifiers,
      pseudoElement,
      hasState: stateQualifiers.length > 0,
      hasSpecialPseudo: SPECIAL_PSEUDO_ELEMENTS.has(pseudoElement),
      isWildcard,
    };
  }

  /**
   * Lightweight pure-JS matcher for DOM-free tests when a nodeEntry
   * doesn't supply a native el.matches() function.
   */
  function matchSimpleCompound(entry, baseSel) {
    if (!entry || !baseSel) return false;
    const s = baseSel.trim();
    if (!s || s === "*") return true;

    let i = 0;
    const len = s.length;
    const entryTag = String(entry.tag || "").toLowerCase();
    const entryId = String(entry.id || "");
    const entryClasses = new Set(
      Array.isArray(entry.classes)
        ? entry.classes.map((c) => String(c))
        : typeof entry.classList === "string"
        ? entry.classList.split(/\s+/).filter(Boolean)
        : []
    );
    const entryAttrs = entry.attrs && typeof entry.attrs === "object" ? entry.attrs : {};

    while (i < len) {
      const ch = s[i];
      if (ch === ".") {
        const j = readCssIdentEnd(s, i + 1);
        const cls = unescapeCssIdent(s.slice(i + 1, j));
        if (!entryClasses.has(cls)) return false;
        i = j;
      } else if (ch === "#") {
        const j = readCssIdentEnd(s, i + 1);
        const id = unescapeCssIdent(s.slice(i + 1, j));
        if (entryId !== id) return false;
        i = j;
      } else if (ch === "[") {
        let end = i + 1;
        let inStr = null;
        while (end < len) {
          const c = s[end];
          if (inStr) {
            if (c === "\\" && end + 1 < len) {
              end += 2;
              continue;
            }
            if (c === inStr) inStr = null;
          } else if (c === '"' || c === "'") {
            inStr = c;
          } else if (c === "]") {
            break;
          }
          end += 1;
        }
        if (end >= len) return false;
        const inside = s.slice(i + 1, end).trim();
        const eqIdx = inside.indexOf("=");
        if (eqIdx === -1) {
          if (!(inside in entryAttrs) && !(inside.toLowerCase() in entryAttrs)) return false;
        } else {
          const k = inside.slice(0, eqIdx).trim();
          const expected = inside.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
          const actual = entryAttrs[k] !== undefined ? entryAttrs[k] : entryAttrs[k.toLowerCase()];
          if (actual === undefined || String(actual) !== expected) return false;
        }
        i = end + 1;
      } else if (ch === ":") {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_-]/.test(s[j])) j += 1;
        const pName = s.slice(i + 1, j).toLowerCase();
        if (s[j] === "(") {
          let depth = 1;
          let k = j + 1;
          while (k < len && depth > 0) {
            if (s[k] === "(") depth += 1;
            else if (s[k] === ")") depth -= 1;
            k += 1;
          }
          const inner = s.slice(j + 1, k - 1).trim();
          if (pName === "not" && inner) {
            const negBranches = splitSelectorList(inner);
            for (let b = 0; b < negBranches.length; b += 1) {
              if (matchSimpleCompound(entry, negBranches[b])) return false;
            }
          }
          j = k;
        }
        i = j;
      } else {
        let j = i + 1;
        while (j < len && !/[.:#[]/.test(s[j])) j += 1;
        const tag = s.slice(i, j).toLowerCase();
        if (tag && tag !== "*" && entryTag !== tag) return false;
        i = j;
      }
    }
    return true;
  }

  function entryMatchesSelector(entry, selector) {
    if (!entry || !selector) return false;
    if (typeof entry.matches === "function") {
      try {
        return Boolean(entry.matches(selector));
      } catch (_err) {
        return false;
      }
    }
    return matchSimpleCompound(entry, selector);
  }

  function isInteractiveOrRootNode(node, nodeIdx) {
    if (nodeIdx === 0) return true;
    if (!node) return false;
    const tag = String(node.tag || "").toLowerCase();
    if (INTERACTIVE_TAGS.has(tag)) return true;
    const attrs = node.attrs && typeof node.attrs === "object" ? node.attrs : null;
    if (attrs) {
      const role = String(attrs.role || "").toLowerCase();
      if (INTERACTIVE_ROLES.has(role)) return true;
      if ("tabindex" in attrs || "disabled" in attrs || "data-disabled" in attrs || "aria-disabled" in attrs) {
        return true;
      }
    }
    if (typeof node.matches === "function") {
      try {
        if (node.matches("button,input,select,textarea,a,summary,[role='button'],[role='switch'],[tabindex],[disabled],[data-disabled],[aria-disabled]")) {
          return true;
        }
      } catch (_err) {}
    }
    return false;
  }

  /**
   * Extract animation keyframe names referenced by animation / animation-name declarations.
   *
   * @param {string} cssText
   * @returns {string[]}
   */
  function extractAnimationNamesFromCss(cssText) {
    if (typeof cssText !== "string" || !cssText) return [];
    const names = [];
    const seen = new Set();

    const declRegex = /(?:^|[;{\s])animation(?:-name)?\s*:\s*([^;!}]+)/gi;
    let m;
    while ((m = declRegex.exec(cssText)) !== null) {
      const val = m[1].trim();
      if (!val || val.toLowerCase() === "none") continue;
      const segments = splitSelectorList(val);
      for (let s = 0; s < segments.length; s += 1) {
        const stripped = segments[s].replace(/[a-zA-Z_-]+\([^)]*\)/g, " ");
        const tokens = stripped.split(/\s+/).filter(Boolean);
        for (let t = 0; t < tokens.length; t += 1) {
          const tok = tokens[t].replace(/^["']|["']$/g, "");
          const low = tok.toLowerCase();
          if (!tok) continue;
          if (ANIMATION_KEYWORDS.has(low)) continue;
          if (/^-?(?:\d+\.?\d*|\.\d+)(?:m?s|%)?$/i.test(tok)) continue;
          if (!/^[a-zA-Z_-][a-zA-Z0-9_-]*$/.test(tok)) continue;
          if (!seen.has(tok)) {
            seen.add(tok);
            names.push(tok);
          }
        }
      }
    }

    return names;
  }

  /**
   * Extract all unique CSS custom property names referenced via var(--token),
   * including nested fallback expressions like var(--raise-lifted, var(--raise-shadow)).
   *
   * @param {string} cssText
   * @returns {string[]}
   */
  function extractCssVarRefs(cssText) {
    if (typeof cssText !== "string" || !cssText) return [];
    const cleaned = stripCssComments(cssText);
    const vars = [];
    const seen = new Set();
    const re = /var\(\s*(--[a-zA-Z0-9_-]+)/g;
    let m;
    while ((m = re.exec(cleaned)) !== null) {
      const name = m[1];
      if (!seen.has(name)) {
        seen.add(name);
        vars.push(name);
      }
    }
    return vars;
  }

  function extractCustomPropertyMap(allRules, nodes) {
    // Map varName -> { value, priority }
    const varMap = new Map();
    const rootGlobalRe = /^(?::root|html|body|:host|\*)$/i;

    for (let r = 0; r < allRules.length; r += 1) {
      const rule = allRules[r];
      if (!rule || !rule.decls || !rule.decls.includes("--")) continue;

      // Parse custom property declarations from rule.decls
      const declPairs = [];
      const parts = rule.decls.split(";");
      for (let i = 0; i < parts.length; i += 1) {
        const part = parts[i].trim();
        if (!part || !part.startsWith("--")) continue;
        const colon = part.indexOf(":");
        if (colon === -1) continue;
        const prop = part.slice(0, colon).trim();
        const val = part.slice(colon + 1).trim();
        if (prop.startsWith("--") && val) {
          declPairs.push([prop, val]);
        }
      }
      if (declPairs.length === 0) continue;

      const rawSelectors = splitSelectorList(rule.selectorText);
      let bestPriority = 0;

      for (let s = 0; s < rawSelectors.length; s += 1) {
        const expanded = expandFunctionalPseudoSelectors(rawSelectors[s]);
        for (let e = 0; e < expanded.length; e += 1) {
          const sel = expanded[e].trim();
          if (!sel) continue;

          if (rootGlobalRe.test(sel)) {
            if (bestPriority < 2) bestPriority = 2;
            continue;
          }

          // Strip pseudo-elements and state qualifiers to check if this rule targets root or any subtree node
          const { compounds } = tokenizeComplexSelector(sel);
          if (compounds.length === 0) continue;
          const lastComp = parseCompoundSelector(compounds[compounds.length - 1]);
          const testSel = lastComp.baseSelector;
          if (!testSel) continue;

          for (let n = 0; n < nodes.length; n += 1) {
            if (testSel === "*" || entryMatchesSelector(nodes[n], testSel)) {
              const prio = n === 0 ? 4 : 3;
              if (prio > bestPriority) bestPriority = prio;
              break;
            }
          }
        }
      }

      if (bestPriority > 0) {
        for (let d = 0; d < declPairs.length; d += 1) {
          const [prop, val] = declPairs[d];
          const existing = varMap.get(prop);
          if (!existing || bestPriority >= existing.priority) {
            varMap.set(prop, { value: val, priority: bestPriority });
          }
        }
      }
    }

    const out = new Map();
    varMap.forEach((entry, key) => out.set(key, entry.value));
    return out;
  }

  /**
   * Extract all matching interactive/component state rules, pseudo-elements,
   * ancestor/sibling combinator rules, referenced @keyframes, and var(--token)
   * references for a component's node tree.
   *
   * @param {Array<string | { type: "style", selectorText: string, decls: string, media?: string } | { type: "keyframes", name: string, cssText: string }>} cssSources
   * @param {Array<{ className: string, parentIndex?: number, prevSiblingIndex?: number, matches?: (sel: string) => boolean, tag?: string, id?: string, classes?: string[], attrs?: Record<string, string> }>} nodeEntries
   * @param {{ baseCssText?: string, extraAnimationNames?: string[], resolveVar?: (name: string) => string }} [options]
   */
  function extractComponentStateCss(cssSources, nodeEntries, options) {
    const opts = options || {};
    const nodes = Array.isArray(nodeEntries) ? nodeEntries : [];
    const allRules = [];
    const keyframesMap = new Map();
    const propertiesMap = new Map();
    const fontFacesList = [];
    const fontFacesSeen = new Set();

    const addProperty = (name, cssText) => {
      if (name && cssText && !propertiesMap.has(name)) {
        propertiesMap.set(name, cssText);
      }
    };
    const addFontFace = (family, cssText) => {
      if (!cssText || fontFacesSeen.has(cssText)) return;
      fontFacesSeen.add(cssText);
      fontFacesList.push({ family: String(family || "").trim(), cssText });
    };

    const sources = Array.isArray(cssSources)
      ? cssSources
      : typeof cssSources === "string"
      ? [cssSources]
      : [];

    for (let i = 0; i < sources.length; i += 1) {
      const srcItem = sources[i];
      if (!srcItem) continue;
      if (typeof srcItem === "string") {
        const parsed = parseCssBlocks(srcItem, { baseUrl: opts.baseUrl || "" });
        for (let r = 0; r < parsed.rules.length; r += 1) allRules.push(parsed.rules[r]);
        for (let k = 0; k < parsed.keyframes.length; k += 1) {
          const kf = parsed.keyframes[k];
          if (kf && kf.name && !keyframesMap.has(kf.name)) keyframesMap.set(kf.name, kf.cssText);
        }
        for (let p = 0; p < parsed.properties.length; p += 1) {
          addProperty(parsed.properties[p].name, parsed.properties[p].cssText);
        }
        for (let f = 0; f < parsed.fontFaces.length; f += 1) {
          addFontFace(parsed.fontFaces[f].family, parsed.fontFaces[f].cssText);
        }
      } else if (typeof srcItem === "object") {
        if (srcItem.type === "raw" && typeof srcItem.cssText === "string") {
          const parsed = parseCssBlocks(srcItem.cssText, { baseUrl: srcItem.baseUrl || opts.baseUrl || "" });
          for (let r = 0; r < parsed.rules.length; r += 1) allRules.push(parsed.rules[r]);
          for (let k = 0; k < parsed.keyframes.length; k += 1) {
            const kf = parsed.keyframes[k];
            if (kf && kf.name && !keyframesMap.has(kf.name)) keyframesMap.set(kf.name, kf.cssText);
          }
          for (let p = 0; p < parsed.properties.length; p += 1) {
            addProperty(parsed.properties[p].name, parsed.properties[p].cssText);
          }
          for (let f = 0; f < parsed.fontFaces.length; f += 1) {
            addFontFace(parsed.fontFaces[f].family, parsed.fontFaces[f].cssText);
          }
        } else if (srcItem.type === "keyframes" && srcItem.name && srcItem.cssText) {
          if (!keyframesMap.has(srcItem.name)) {
            keyframesMap.set(srcItem.name, srcItem.cssText);
          }
        } else if (srcItem.type === "property" && srcItem.name && srcItem.cssText) {
          addProperty(srcItem.name, srcItem.cssText);
        } else if (srcItem.type === "font-face" && srcItem.cssText) {
          const absFf = srcItem.baseUrl ? absolutizeCssUrls(srcItem.cssText, srcItem.baseUrl) : srcItem.cssText;
          addFontFace(srcItem.family || "", absFf);
        } else if (srcItem.selectorText && srcItem.decls) {
          const rawDecls = srcItem.baseUrl ? absolutizeCssUrls(srcItem.decls, srcItem.baseUrl) : srcItem.decls;
          const norm = normalizeCssDecls(rawDecls);
          if (norm) {
            allRules.push({
              type: "style",
              selectorText: srcItem.selectorText,
              decls: norm,
              media: srcItem.media || "",
            });
          }
        }
      }
    }

    if (Array.isArray(opts.runtimeProperties)) {
      for (let i = 0; i < opts.runtimeProperties.length; i += 1) {
        const rp = opts.runtimeProperties[i];
        if (!rp || !rp.name || !String(rp.name).startsWith("--")) continue;
        const parts = [];
        if (rp.syntax) parts.push(`syntax: "${String(rp.syntax).replace(/"/g, '\"')}"`);
        if (typeof rp.inherits === "boolean") parts.push(`inherits: ${rp.inherits}`);
        if (rp.initialValue !== undefined && rp.initialValue !== null && String(rp.initialValue) !== "") {
          parts.push(`initial-value: ${String(rp.initialValue)}`);
        }
        if (parts.length > 0) {
          addProperty(rp.name, `@property ${rp.name} { ${parts.join("; ")}; }`);
        }
      }
    }

    // Map key: media + "|" + remappedSelector -> { selector, media, declMap: Map<prop, val> }
    const emittedMap = new Map();
    const usedClassesSet = new Set();

    function recordEmittedRule(media, remappedSelector, decls, matchedClassNames) {
      const key = `${media || ""}|${remappedSelector}`;
      let bucket = emittedMap.get(key);
      if (!bucket) {
        bucket = { selector: remappedSelector, media: media || "", declMap: new Map() };
        emittedMap.set(key, bucket);
      }
      const parts = decls.split(";").map((p) => p.trim()).filter(Boolean);
      for (let i = 0; i < parts.length; i += 1) {
        const colon = parts[i].indexOf(":");
        if (colon === -1) continue;
        const prop = parts[i].slice(0, colon).trim();
        const val = parts[i].slice(colon + 1).trim();
        if (prop && val) bucket.declMap.set(prop, val);
      }
      for (let i = 0; i < matchedClassNames.length; i += 1) {
        if (matchedClassNames[i]) usedClassesSet.add(matchedClassNames[i]);
      }
    }

    function matchChain(parsedCompounds, combinators, compIdx, nodeIdx) {
      const comp = parsedCompounds[compIdx];
      const node = nodes[nodeIdx];
      if (!comp || !node || !node.className) return [];
      if (!comp.baseSelector) {
        if (!entryMatchesSelector(node, comp.raw)) return [];
      } else if (comp.baseSelector !== "*" && !entryMatchesSelector(node, comp.baseSelector)) {
        return [];
      }

      const selfRemapped = `.${node.className}${comp.stateQualifiers.join("")}${comp.pseudoElement}`;

      if (compIdx === 0) {
        return [{ selector: selfRemapped, classes: [node.className] }];
      }

      const comb = combinators[compIdx - 1];
      const candidatePrevIndices = [];

      if (comb === ">") {
        if (typeof node.parentIndex === "number" && node.parentIndex >= 0) {
          candidatePrevIndices.push(node.parentIndex);
        }
      } else if (comb === " ") {
        let p = typeof node.parentIndex === "number" ? node.parentIndex : -1;
        while (p >= 0) {
          candidatePrevIndices.push(p);
          p = typeof nodes[p].parentIndex === "number" ? nodes[p].parentIndex : -1;
        }
      } else if (comb === "+") {
        if (typeof node.prevSiblingIndex === "number" && node.prevSiblingIndex >= 0) {
          candidatePrevIndices.push(node.prevSiblingIndex);
        }
      } else if (comb === "~") {
        let s = typeof node.prevSiblingIndex === "number" ? node.prevSiblingIndex : -1;
        while (s >= 0) {
          candidatePrevIndices.push(s);
          s = typeof nodes[s].prevSiblingIndex === "number" ? nodes[s].prevSiblingIndex : -1;
        }
      }

      const results = [];
      const combStr = comb === " " ? " " : ` ${comb} `;
      for (let c = 0; c < candidatePrevIndices.length; c += 1) {
        const leftMatches = matchChain(parsedCompounds, combinators, compIdx - 1, candidatePrevIndices[c]);
        for (let m = 0; m < leftMatches.length; m += 1) {
          results.push({
            selector: `${leftMatches[m].selector}${combStr}${selfRemapped}`,
            classes: leftMatches[m].classes.concat(node.className),
          });
        }
      }
      return results;
    }

    for (let r = 0; r < allRules.length; r += 1) {
      const rule = allRules[r];
      const rawSelectors = splitSelectorList(rule.selectorText);

      for (let s = 0; s < rawSelectors.length; s += 1) {
        const expandedSelectors = expandFunctionalPseudoSelectors(rawSelectors[s]);
        for (let e = 0; e < expandedSelectors.length; e += 1) {
          const sel = expandedSelectors[e];
          const { compounds, combinators } = tokenizeComplexSelector(sel);
          if (compounds.length === 0) continue;

          const parsed = compounds.map(parseCompoundSelector);
          const hasAnyQualifier = parsed.some((c) => c.hasState || c.hasSpecialPseudo);
          const isSpecialAtWrapper = Boolean(
            rule.media &&
            /^@(?:starting-style|container|media\s+\(?prefers-(?:color-scheme|reduced-motion))/i.test(rule.media)
          );
          const themePrefixMatch = sel.match(/^(\[data-theme[^\]]*\])\s+(.+)$/i);
          if (!hasAnyQualifier && !isSpecialAtWrapper && !themePrefixMatch) continue;

          const lastIdx = parsed.length - 1;
          const lastComp = parsed[lastIdx];
          const anyLeftHasState = parsed.slice(0, lastIdx).some((c) => c.hasState);
          const isSingleWildcardState = parsed.length === 1 && lastComp.isWildcard && lastComp.hasState;

          for (let n = 0; n < nodes.length; n += 1) {
            const node = nodes[n];
            if (!node || !node.className) continue;

            // Scope generic wildcard state rules (e.g. *[data-disabled], *:disabled)
            // to the root or interactive descendants to prevent 20x noise spam.
            if (isSingleWildcardState && !isInteractiveOrRootNode(node, n)) {
              continue;
            }

            const chainMatches = matchChain(parsed, combinators, lastIdx, n);
            if (chainMatches.length > 0) {
              for (let m = 0; m < chainMatches.length; m += 1) {
                recordEmittedRule(rule.media, chainMatches[m].selector, rule.decls, chainMatches[m].classes);
              }
            } else if (themePrefixMatch && parsed.length === 2 && lastComp.baseSelector && entryMatchesSelector(node, lastComp.baseSelector)) {
              const remapped = `${themePrefixMatch[1]} .${node.className}${lastComp.stateQualifiers.join("")}${lastComp.pseudoElement}`;
              recordEmittedRule(rule.media, remapped, rule.decls, [node.className]);
            } else if (
              parsed.length > 1 &&
              !anyLeftHasState &&
              (lastComp.hasState || lastComp.hasSpecialPseudo || isSpecialAtWrapper) &&
              typeof node.matches === "function"
            ) {
              // Ancestor context outside copied subtree (e.g. ".theme-dark .btn:hover")
              const strippedParts = [];
              let validStripped = true;
              for (let k = 0; k < parsed.length; k += 1) {
                if (!parsed[k].baseSelector) {
                  validStripped = false;
                  break;
                }
                if (k > 0) strippedParts.push(combinators[k - 1] === " " ? " " : ` ${combinators[k - 1]} `);
                strippedParts.push(parsed[k].baseSelector);
              }
              if (validStripped && entryMatchesSelector(node, strippedParts.join(""))) {
                const remapped = `.${node.className}${lastComp.stateQualifiers.join("")}${lastComp.pseudoElement}`;
                recordEmittedRule(rule.media, remapped, rule.decls, [node.className]);
              }
            }
          }
        }
      }
    }

    // Group identical (media + declStr) entries cleanly into comma-separated selector lists
    const groupedBuckets = new Map();
    emittedMap.forEach((bucket) => {
      const declStr = Array.from(bucket.declMap.entries())
        .map(([p, v]) => `${p}: ${v}`)
        .join("; ") + ";";
      const groupKey = `${bucket.media || ""}|${declStr}`;
      let grp = groupedBuckets.get(groupKey);
      if (!grp) {
        grp = { selectors: [], decls: declStr, media: bucket.media || "" };
        groupedBuckets.set(groupKey, grp);
      }
      if (!grp.selectors.includes(bucket.selector)) {
        grp.selectors.push(bucket.selector);
      }
    });

    const stateRules = [];
    const plainLines = [];
    const mediaGroups = new Map();

    groupedBuckets.forEach((grp) => {
      const joinedSel = grp.selectors.join(", ");
      stateRules.push({
        selector: joinedSel,
        decls: grp.decls,
        media: grp.media,
      });
      const ruleLine = `${joinedSel} { ${grp.decls} }`;
      if (grp.media) {
        if (!mediaGroups.has(grp.media)) mediaGroups.set(grp.media, []);
        mediaGroups.get(grp.media).push(`  ${ruleLine}`);
      } else {
        plainLines.push(ruleLine);
      }
    });

    mediaGroups.forEach((lines, mediaHeader) => {
      plainLines.push(`${mediaHeader} {\n${lines.join("\n")}\n}`);
    });

    const stateCssText = plainLines.join("\n");

    // Extract referenced @keyframes from baseCssText + stateCssText + extraAnimationNames
    const animNames = [];
    const animSeen = new Set();
    const addAnimNames = (list) => {
      if (!Array.isArray(list)) return;
      for (let i = 0; i < list.length; i += 1) {
        const n = String(list[i] || "").trim();
        if (n && !animSeen.has(n)) {
          animSeen.add(n);
          animNames.push(n);
        }
      }
    };
    addAnimNames(extractAnimationNamesFromCss(opts.baseCssText || ""));
    addAnimNames(extractAnimationNamesFromCss(stateCssText));
    addAnimNames(opts.extraAnimationNames || []);

    const keyframes = [];
    for (let i = 0; i < animNames.length; i += 1) {
      const name = animNames[i];
      if (keyframesMap.has(name)) {
        keyframes.push({ name, cssText: keyframesMap.get(name) });
      }
    }
    const keyframesCssText = keyframes.map((k) => k.cssText).join("\n");

    // Extract referenced CSS variables and recursively resolve up to 4 hops (cycle-safe)
    const initialRefs = extractCssVarRefs(
      [opts.baseCssText || "", stateCssText, keyframesCssText].filter(Boolean).join("\n")
    );
    const sheetVarMap = initialRefs.length > 0 ? extractCustomPropertyMap(allRules, nodes) : new Map();

    const referencedVars = [];
    const refSeen = new Set();
    const visited = new Set();
    const varDecls = [];
    const missingVars = [];
    const queue = [];

    for (let i = 0; i < initialRefs.length; i += 1) {
      const name = initialRefs[i];
      if (!refSeen.has(name)) {
        refSeen.add(name);
        referencedVars.push(name);
        queue.push({ name, depth: 0 });
      }
    }

    const MAX_VAR_HOPS = 4;
    while (queue.length > 0) {
      const { name, depth } = queue.shift();
      if (visited.has(name)) continue;
      visited.add(name);

      let val = "";
      if (typeof opts.resolveVar === "function") {
        try {
          val = String(opts.resolveVar(name) || "").trim();
        } catch (_err) {
          val = "";
        }
      }
      if (!val && sheetVarMap.has(name)) {
        val = String(sheetVarMap.get(name) || "").trim();
      }
      if (!val) {
        missingVars.push(name);
        varDecls.push(`  /* MISSING: ${name} */`);
        continue;
      }

      varDecls.push(`  ${name}: ${val};`);

      if (depth < MAX_VAR_HOPS) {
        const nestedRefs = extractCssVarRefs(val);
        for (let k = 0; k < nestedRefs.length; k += 1) {
          const nextVar = nestedRefs[k];
          if (!refSeen.has(nextVar)) {
            refSeen.add(nextVar);
            referencedVars.push(nextVar);
          }
          if (!visited.has(nextVar)) {
            queue.push({ name: nextVar, depth: depth + 1 });
          }
        }
      }
    }

    const rootVarsCssText =
      varDecls.length > 0 ? `:root {\n${varDecls.join("\n")}\n}` : "";

    // Collect referenced @property blocks
    const matchedPropBlocks = [];
    for (let i = 0; i < referencedVars.length; i += 1) {
      const vn = referencedVars[i];
      if (propertiesMap.has(vn)) {
        matchedPropBlocks.push(propertiesMap.get(vn));
      }
    }
    const propertiesCssText = matchedPropBlocks.join("\n");

    // Collect matching @font-face blocks for component font families
    const wantedFonts = new Set(
      (Array.isArray(opts.fontFamilies) ? opts.fontFamilies : [])
        .map((f) => String(f || "").replace(/^["']|["']$/g, "").trim().toLowerCase())
        .filter(Boolean)
    );
    const matchedFontBlocks = [];
    if (wantedFonts.size > 0) {
      for (let i = 0; i < fontFacesList.length; i += 1) {
        const ff = fontFacesList[i];
        const normFam = String(ff.family || "").replace(/^["']|["']$/g, "").trim().toLowerCase();
        if (normFam && wantedFonts.has(normFam)) {
          matchedFontBlocks.push(ff.cssText);
        }
      }
    }
    const fontFacesCssText = matchedFontBlocks.join("\n");

    // Collect [data-theme="..."] and @media (prefers-color-scheme: ...) variable override blocks for referencedVars
    const themeVarBuckets = new Map();
    if (referencedVars.length > 0) {
      for (let r = 0; r < allRules.length; r += 1) {
        const rule = allRules[r];
        if (!rule || !rule.decls || !rule.decls.includes("--")) continue;
        const isThemeSel = /\[data-theme[^\]]*\]/i.test(rule.selectorText || "");
        const isColorSchemeMedia = /^@media\s+\(?prefers-color-scheme/i.test(rule.media || "");
        if (!isThemeSel && !isColorSchemeMedia) continue;

        const matchedDecls = [];
        const parts = rule.decls.split(";");
        for (let p = 0; p < parts.length; p += 1) {
          const item = parts[p].trim();
          if (!item.startsWith("--")) continue;
          const col = item.indexOf(":");
          if (col === -1) continue;
          const prop = item.slice(0, col).trim();
          const val = item.slice(col + 1).trim();
          if (refSeen.has(prop) && val) {
            matchedDecls.push(`  ${prop}: ${val};`);
          }
        }
        if (matchedDecls.length === 0) continue;
        const key = `${rule.media || ""}|${rule.selectorText}`;
        if (!themeVarBuckets.has(key)) {
          themeVarBuckets.set(key, { media: rule.media || "", selector: rule.selectorText, decls: [] });
        }
        const b = themeVarBuckets.get(key);
        matchedDecls.forEach((d) => { if (!b.decls.includes(d)) b.decls.push(d); });
      }
    }
    const themeVarLines = [];
    themeVarBuckets.forEach((b) => {
      const inner = `${b.selector} {\n${b.decls.join("\n")}\n}`;
      if (b.media) {
        themeVarLines.push(`${b.media} {\n${inner}\n}`);
      } else {
        themeVarLines.push(inner);
      }
    });
    const themeVarsCssText = themeVarLines.join("\n\n");

    const tokensCssText = [
      propertiesCssText,
      fontFacesCssText,
      rootVarsCssText,
      themeVarsCssText,
    ]
      .filter(Boolean)
      .join("\n\n");

    return {
      stateRules,
      stateCssText,
      keyframes,
      keyframesCssText,
      referencedVars,
      missingVars,
      rootVarsCssText,
      propertiesCssText,
      fontFacesCssText,
      themeVarsCssText,
      tokensCssText,
      usedClasses: Array.from(usedClassesSet),
      stateCount: stateRules.length,
      keyframeCount: keyframes.length,
    };
  }


  // ---------------------------------------------------------------------------
  // 14. v11.10.0 Source Path Normalizer (React / Next.js / Vite / Turbopack)
  // ---------------------------------------------------------------------------
  function normalizeSourcePath(rawPath) {
    if (!rawPath || typeof rawPath !== "string") return "";
    let s = rawPath.trim();
    if (!s) return "";
    if ((s.startsWith("(") && s.endsWith(")")) || (s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      s = s.slice(1, -1).trim();
    }
    if (!s || /^<anonymous>$/i.test(s) || /^(chrome-extension|moz-extension|safari-extension|about|blob|data|node):/i.test(s)) {
      return "";
    }

    // Extract optional trailing :line or :line:col before stripping query params
    let lineSuffix = "";
    const locMatch = s.match(/:(\d+)(?::\d+)?$/);
    if (locMatch) {
      lineSuffix = ":" + locMatch[1];
      s = s.slice(0, locMatch.index);
    }

    // Strip query string and hash
    s = s.replace(/[?#].*$/, "");
    // Normalize Windows slashes
    s = s.replace(/\\/g, "/");

    // Strip bundler & origin prefixes iteratively
    let prev = "";
    let guard = 0;
    while (s !== prev && guard < 8) {
      prev = s;
      guard++;
      s = s
        .replace(/^turbopack:\/\/\/\[project\]\//i, "")
        .replace(/^turbopack:\/\/\//i, "")
        .replace(/^webpack-internal:\/\/\/\.\//i, "")
        .replace(/^webpack-internal:\/\/\//i, "")
        .replace(/^webpack:\/\/\/\.\//i, "")
        .replace(/^webpack:\/\/\//i, "")
        .replace(/^file:\/\/\/?/i, "")
        .replace(/^https?:\/\/[^/]+\//i, "")
        .replace(/^\/?@fs\//i, "")
        .replace(/^\.\//, "");
    }

    // Filter out dependency, Vite prebundle, and bundler internal paths
    if (
      !s ||
      /(?:^|\/)node_modules\//i.test(s) ||
      /(?:^|\/)\.vite\/deps\//i.test(s) ||
      /^webpack\//i.test(s) ||
      /^internal\//i.test(s) ||
      /^react-dom/i.test(s)
    ) {
      return "";
    }

    // Trim absolute filesystem prefix to project-relative root when recognizable
    const projMatch = s.match(/(?:^|\/)(src\/|app\/|pages\/|components\/|lib\/|routes\/|packages\/|features\/|modules\/|views\/)/);
    if (projMatch) {
      s = s.slice(projMatch.index + (projMatch[0].startsWith("/") ? 1 : 0));
    } else {
      s = s.replace(/^\/+/, "");
    }

    if (!s) return "";
    return s + lineSuffix;
  }

  // ---------------------------------------------------------------------------
  // 15. v11.10.0 Human-Readable Element Label Formatter
  // ---------------------------------------------------------------------------
  const HUMAN_NOISE_CLASS_RE =
    /^(?:_[a-z0-9]{5,}|css-[a-z0-9_-]{4,}|sc-[a-z0-9_-]{4,}|emotion-[a-z0-9_-]+|styled-[a-z0-9_-]+|jsx-[0-9]+|svelte-[a-z0-9]+|ng-tns-|ng-star-inserted|ng-trigger-|ng-animating|_ngcontent-|_nghost-|nudge-|[a-f0-9]{7,}|[a-z]{1,2}[0-9]{4,})$/i;

  function cleanHumanText(val, maxLen = 32) {
    if (!val || typeof val !== "string") return "";
    const compact = val.replace(/\s+/g, " ").replace(/"/g, "'").trim();
    if (!compact) return "";
    return compact.length > maxLen ? compact.slice(0, maxLen - 1).trimEnd() + "…" : compact;
  }

  function pickCleanSemanticClass(classes) {
    const list = Array.isArray(classes)
      ? classes
      : typeof classes === "string"
      ? classes.split(/\s+/)
      : [];
    for (let i = 0; i < list.length; i++) {
      let c = String(list[i] || "").trim().replace(/^\./, "");
      if (!c || c.length > 42) continue;
      if (HUMAN_NOISE_CLASS_RE.test(c)) continue;
      // Strip CSS Modules hash suffix like Button_root__871cbca
      if (/__[a-z0-9]{5,}$/i.test(c)) {
        c = c.replace(/__[a-z0-9]{5,}$/i, "");
      }
      if (!c || HUMAN_NOISE_CLASS_RE.test(c)) continue;
      return c;
    }
    return "";
  }

  function formatHumanElementLabel(info) {
    const d = info && typeof info === "object" ? info : {};
    const tag = String(d.tag || "element").toLowerCase();
    const role = String(d.role || "").toLowerCase();
    const inputType = String(d.type || "").toLowerCase();

    const aria = cleanHumanText(d.ariaLabel, 32);
    const placeholder = cleanHumanText(d.placeholder, 32);
    const alt = cleanHumanText(d.alt, 32);
    const nameAttr = cleanHumanText(d.name, 28);
    const text = cleanHumanText(d.text, 32);

    // Special SVG icon case
    if (tag === "svg") {
      if (aria) return `icon "${aria}" (svg)`;
      return "icon (svg)";
    }

    let noun = tag;
    if (role === "switch") noun = "switch";
    else if (role === "checkbox" || (tag === "input" && inputType === "checkbox")) noun = "checkbox";
    else if (role === "radio" || (tag === "input" && inputType === "radio")) noun = "radio";
    else if (role === "tab") noun = "tab";
    else if (role === "dialog" || tag === "dialog") noun = "dialog";
    else if (role === "button" || tag === "button" || (tag === "input" && (inputType === "submit" || inputType === "button" || inputType === "reset"))) noun = "button";
    else if (role === "link" || tag === "a") noun = "link";
    else if (role === "heading" || /^h[1-6]$/.test(tag)) noun = "heading";
    else if (tag === "img") noun = "image";
    else if (tag === "input") noun = "input";
    else if (tag === "textarea") noun = "textarea";
    else if (tag === "select") noun = "select";
    else if (tag === "nav" || role === "navigation") noun = "nav";
    else if (tag === "header") noun = "header";
    else if (tag === "footer") noun = "footer";
    else if (tag === "main") noun = "main";
    else if (tag === "aside") noun = "sidebar";
    else if (tag === "form") noun = "form";
    else if (tag === "section") noun = "section";
    else if (tag === "article") noun = "article";
    else if (tag === "ul" || tag === "ol") noun = "list";
    else if (tag === "li") noun = "list item";
    else if (tag === "p") noun = "paragraph";
    else if (tag === "label") noun = "label";
    else if (tag === "video") noun = "video";
    else if (tag === "canvas") noun = "canvas";

    let descriptor = "";
    if (noun === "image") {
      descriptor = alt || aria;
    } else if (noun === "input" || noun === "textarea" || noun === "select") {
      descriptor = aria || placeholder || nameAttr;
    } else if (noun === "switch" || noun === "checkbox" || noun === "radio") {
      descriptor = aria || text || nameAttr;
    } else if (noun === "button" || noun === "link" || noun === "heading" || noun === "tab" || noun === "label") {
      descriptor = text || aria;
    } else if (noun === "section" || noun === "article" || noun === "nav" || noun === "dialog" || noun === "form" || noun === "header" || noun === "footer" || noun === "main" || noun === "sidebar") {
      descriptor = aria || (text && text.length <= 28 ? text : "");
    } else {
      descriptor = aria || (text && text.length <= 28 ? text : "");
    }

    if (descriptor) {
      return `${noun} "${descriptor}"`;
    }

    const rawId = typeof d.id === "string" ? d.id.trim() : "";
    if (rawId && !HUMAN_NOISE_CLASS_RE.test(rawId) && rawId.length <= 32) {
      return `${noun}#${rawId}`;
    }

    const cleanCls = pickCleanSemanticClass(d.classes);
    if (cleanCls) {
      return `${noun}.${cleanCls}`;
    }

    return noun;
  }

  const api = Object.freeze({
    parseColorRgba,
    rgbaToOklchString,
    rgbaToHslString,
    relativeLuminance,
    contrastRatio,
    findClosestColorToken,
    cleanComponentAttributes,
    dedupeCssRules,
    formatStandaloneHtml,
    serializeCleanSvg,
    extractPseudoStatesFromSelectors,
    evaluateAnnotationVerification,
    parseCssBlocks,
    extractAnimationNamesFromCss,
    extractCssVarRefs,
    extractComponentStateCss,
    absolutizeCssUrls,
    classifyComponentFidelity,
    splitTopLevelSelectors,
    normalizeSourcePath,
    formatHumanElementLabel,
  });

  if (globalScope) {
    globalScope.__NUDGE_FEATURE_CORE__ = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(
  typeof globalThis !== "undefined"
    ? globalThis
    : typeof self !== "undefined"
    ? self
    : this
);
