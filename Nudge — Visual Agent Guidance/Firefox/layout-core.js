/**
 * Nudge v10.0 — Phase 1 Pure Layout Logic Module (DOM-free)
 *
 * Exposes pure layout math, flex axis resolution, reorder sequence helpers,
 * flex sizing presets, and CSS custom property categorization.
 *
 * Guarded against double-injection, attached to globalThis.__NUDGE_LAYOUT_CORE__,
 * and exported via CommonJS when `module` is available.
 */
(function initNudgeLayoutCore(globalScope) {
  "use strict";

  if (globalScope && globalScope.__NUDGE_LAYOUT_CORE__) {
    if (typeof module !== "undefined" && module.exports) {
      module.exports = globalScope.__NUDGE_LAYOUT_CORE__;
    }
    return;
  }

  /**
   * Resolve main/cross axis orientation and wrap behavior for a flex container.
   *
   * @param {object} [opts]
   * @param {string} [opts.flexDirection="row"]
   * @param {string} [opts.direction="ltr"]
   * @param {string} [opts.writingMode="horizontal-tb"]
   * @param {string} [opts.flexWrap="nowrap"]
   * @returns {{ mainIsX: boolean, mainSign: 1|-1, crossSign: 1|-1, wrap: boolean, unsupported: boolean } | { unsupported: true }}
   */
  function getAxisConfig(opts) {
    const config = opts || {};
    const writingMode = config.writingMode;

    if (
      writingMode !== undefined &&
      writingMode !== null &&
      String(writingMode).trim() !== "" &&
      String(writingMode).trim().toLowerCase() !== "horizontal-tb"
    ) {
      return { unsupported: true };
    }

    const flexDirection = String(config.flexDirection || "row").trim().toLowerCase();
    const direction = String(config.direction || "ltr").trim().toLowerCase();
    const flexWrap = String(config.flexWrap || "nowrap").trim().toLowerCase();

    const isRtl = direction === "rtl";
    let mainIsX = true;
    let mainSign = 1;

    switch (flexDirection) {
      case "row":
        mainIsX = true;
        mainSign = isRtl ? -1 : 1;
        break;
      case "row-reverse":
        mainIsX = true;
        mainSign = isRtl ? 1 : -1;
        break;
      case "column":
        mainIsX = false;
        mainSign = 1;
        break;
      case "column-reverse":
        mainIsX = false;
        mainSign = -1;
        break;
      default:
        mainIsX = true;
        mainSign = isRtl ? -1 : 1;
        break;
    }

    const wrap = flexWrap === "wrap" || flexWrap === "wrap-reverse";
    const crossSign = flexWrap === "wrap-reverse" ? -1 : 1;

    return {
      mainIsX,
      mainSign,
      crossSign,
      wrap,
      unsupported: false,
    };
  }

  /**
   * Build the ordered sequence of in-flow child IDs sorted by (order, domIndex).
   *
   * @param {Array<{ id: string, order?: number|string, domIndex: number, inFlow: boolean }>} children
   * @returns {string[]}
   */
  function buildSequence(children) {
    if (!Array.isArray(children) || children.length === 0) {
      return [];
    }

    return children
      .filter((child) => child && child.inFlow === true)
      .slice()
      .sort((a, b) => {
        const orderA = Number(a.order) || 0;
        const orderB = Number(b.order) || 0;
        if (orderA !== orderB) {
          return orderA - orderB;
        }
        return (Number(a.domIndex) || 0) - (Number(b.domIndex) || 0);
      })
      .map((child) => child.id);
  }

  /**
   * Compute the insertion index and line index for a dragged item given the
   * bounding rects of remaining siblings, pointer coordinates, and axis config.
   *
   * @param {object} params
   * @param {Array<{ id: string, left: number, top: number, width: number, height: number }>} params.rects
   * @param {{ x: number, y: number }} params.pointer
   * @param {{ mainIsX: boolean, mainSign: 1|-1, crossSign: 1|-1, wrap: boolean }} params.axis
   * @returns {{ index: number, lineIndex: number }}
   */
  function computeInsertIndex(params) {
    const { rects, pointer, axis } = params || {};

    if (!Array.isArray(rects) || rects.length === 0) {
      return { index: 0, lineIndex: 0 };
    }

    const mainIsX = axis ? Boolean(axis.mainIsX) : true;
    const mainSign = axis && axis.mainSign === -1 ? -1 : 1;
    const crossSign = axis && axis.crossSign === -1 ? -1 : 1;
    const wrap = Boolean(axis && axis.wrap);

    const pointerMain = mainIsX ? pointer.x : pointer.y;
    const pointerCross = mainIsX ? pointer.y : pointer.x;

    const items = rects.map((r) => {
      const mainStart = mainIsX ? r.left : r.top;
      const mainSize = mainIsX ? r.width : r.height;
      const mainEnd = mainStart + mainSize;
      const mainMid = mainStart + mainSize / 2;

      const crossStart = mainIsX ? r.top : r.left;
      const crossSize = mainIsX ? r.height : r.width;
      const crossEnd = crossStart + crossSize;

      return {
        id: r.id,
        mainStart,
        mainEnd,
        mainMid,
        crossStart,
        crossEnd,
        crossSize,
      };
    });

    /** @type {Array<{ items: typeof items, crossStart: number, crossEnd: number }>} */
    let lines;

    if (wrap) {
      // Deterministic grouping: sort along cross axis ascending first.
      const byCross = items.slice().sort((a, b) => {
        if (a.crossStart !== b.crossStart) {
          return a.crossStart - b.crossStart;
        }
        return a.mainStart - b.mainStart;
      });

      lines = [];
      for (const item of byCross) {
        let bestLine = null;
        let bestOverlapRatio = 0;

        for (const line of lines) {
          const lineCrossSize = line.crossEnd - line.crossStart;
          const smallerSize = Math.min(item.crossSize, lineCrossSize);
          if (smallerSize <= 0) {
            if (Math.abs(item.crossStart - line.crossStart) < 1) {
              bestLine = line;
              bestOverlapRatio = 1;
              break;
            }
            continue;
          }

          const overlap =
            Math.min(item.crossEnd, line.crossEnd) -
            Math.max(item.crossStart, line.crossStart);
          const ratio = overlap / smallerSize;

          if (overlap > smallerSize * 0.5 && ratio > bestOverlapRatio) {
            bestOverlapRatio = ratio;
            bestLine = line;
          }
        }

        if (bestLine) {
          bestLine.items.push(item);
          bestLine.crossStart = Math.min(bestLine.crossStart, item.crossStart);
          bestLine.crossEnd = Math.max(bestLine.crossEnd, item.crossEnd);
        } else {
          lines.push({
            items: [item],
            crossStart: item.crossStart,
            crossEnd: item.crossEnd,
          });
        }
      }

      // Sort lines along cross axis respecting crossSign.
      lines.sort((a, b) => {
        const midA = (a.crossStart + a.crossEnd) / 2;
        const midB = (b.crossStart + b.crossEnd) / 2;
        return crossSign === 1 ? midA - midB : midB - midA;
      });
    } else {
      let crossStart = Infinity;
      let crossEnd = -Infinity;
      for (const item of items) {
        if (item.crossStart < crossStart) crossStart = item.crossStart;
        if (item.crossEnd > crossEnd) crossEnd = item.crossEnd;
      }
      lines = [{ items: items.slice(), crossStart, crossEnd }];
    }

    // Sort items within each line along main axis respecting mainSign.
    for (const line of lines) {
      line.items.sort((a, b) =>
        mainSign === 1 ? a.mainStart - b.mainStart : b.mainEnd - a.mainEnd
      );
    }

    // Pick target line: prefer line whose cross range contains pointer; else nearest.
    let chosenLineIndex = 0;
    if (lines.length > 1) {
      let bestContainingIdx = -1;
      let bestContainingMidDist = Infinity;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (pointerCross >= line.crossStart && pointerCross <= line.crossEnd) {
          const midDist = Math.abs(
            pointerCross - (line.crossStart + line.crossEnd) / 2
          );
          if (midDist < bestContainingMidDist) {
            bestContainingMidDist = midDist;
            bestContainingIdx = i;
          }
        }
      }

      if (bestContainingIdx !== -1) {
        chosenLineIndex = bestContainingIdx;
      } else {
        let bestDist = Infinity;
        let bestMidDist = Infinity;

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          const dist =
            pointerCross < line.crossStart
              ? line.crossStart - pointerCross
              : pointerCross > line.crossEnd
              ? pointerCross - line.crossEnd
              : 0;
          const midDist = Math.abs(
            pointerCross - (line.crossStart + line.crossEnd) / 2
          );

          if (
            dist < bestDist ||
            (dist === bestDist && midDist < bestMidDist)
          ) {
            bestDist = dist;
            bestMidDist = midDist;
            chosenLineIndex = i;
          }
        }
      }
    }

    const chosenLine = lines[chosenLineIndex];
    let localIndex = chosenLine.items.length;

    for (let i = 0; i < chosenLine.items.length; i++) {
      const mid = chosenLine.items[i].mainMid;
      const isPast = mainSign === 1 ? pointerMain < mid : pointerMain > mid;
      if (isPast) {
        localIndex = i;
        break;
      }
    }

    let offset = 0;
    for (let i = 0; i < chosenLineIndex; i++) {
      offset += lines[i].items.length;
    }

    return {
      index: offset + localIndex,
      lineIndex: chosenLineIndex,
    };
  }

  /**
   * Return a new sequence with `movedId` removed and re-inserted at `insertIndex`
   * (clamped to 0..rest.length).
   *
   * @param {string[]} sequence
   * @param {string} movedId
   * @param {number} insertIndex
   * @returns {string[]}
   */
  function applyMove(sequence, movedId, insertIndex) {
    const rest = Array.isArray(sequence)
      ? sequence.filter((id) => id !== movedId)
      : [];
    const numericIndex = Number.isFinite(insertIndex)
      ? Math.trunc(insertIndex)
      : 0;
    const clamped = Math.max(0, Math.min(rest.length, numericIndex));
    const next = rest.slice();
    next.splice(clamped, 0, movedId);
    return next;
  }

  /**
   * Assign sequential CSS flex `order` integers 0..n-1 for a sequence of IDs.
   *
   * @param {string[]} sequence
   * @returns {Record<string, number>}
   */
  function assignOrders(sequence) {
    const orders = {};
    if (!Array.isArray(sequence)) {
      return orders;
    }
    for (let i = 0; i < sequence.length; i++) {
      orders[sequence[i]] = i;
    }
    return orders;
  }

  /**
   * Produce a concise human-readable description of a reorder operation.
   *
   * @param {object} params
   * @param {string} [params.containerLabel]
   * @param {Record<string, string>} [params.labels]
   * @param {string[]} [params.before]
   * @param {string[]} params.after
   * @param {string} params.movedId
   * @returns {string}
   */
  function describeReorder(params) {
    const { containerLabel, labels, after, movedId } = params || {};
    const labelMap = labels || {};
    const movedLabel = labelMap[movedId] || String(movedId);
    const container = containerLabel || "container";
    const list = Array.isArray(after) ? after : [];
    const newIndex = list.indexOf(movedId);

    if (newIndex === -1) {
      return `Reorder: move ${movedLabel} in ${container}`;
    }

    if (newIndex < list.length - 1) {
      const nextId = list[newIndex + 1];
      const nextLabel = labelMap[nextId] || String(nextId);
      return `Reorder: move ${movedLabel} before ${nextLabel}`;
    }

    return `Reorder: move ${movedLabel} to end of ${container}`;
  }

  /**
   * Flex item sizing presets for the main axis ("width" for row, "height" for column).
   */
  const FLEX_PRESETS = Object.freeze({
    fill(mainProp) {
      const prop = mainProp || "width";
      return {
        flex: "1 1 0%",
        ["min-" + prop]: "0",
      };
    },
    hug(mainProp) {
      const prop = mainProp || "width";
      return {
        flex: "0 0 auto",
        [prop]: "auto",
      };
    },
    fixed(mainProp, px) {
      const prop = mainProp || "width";
      return {
        flex: "0 0 auto",
        [prop]: Math.round(Number(px) || 0) + "px",
      };
    },
  });

  const HEX_COLOR_RE = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
  const FUNC_COLOR_RE =
    /^(?:rgba?|hsla?|oklch|oklab|lch|lab|hwb|color|color-mix|light-dark)\s*\(/i;
  const NAMED_COLORS = new Set([
    "transparent",
    "currentcolor",
    "black",
    "white",
    "red",
    "green",
    "blue",
    "yellow",
    "orange",
    "purple",
    "pink",
    "cyan",
    "magenta",
    "gray",
    "grey",
    "silver",
    "gold",
    "navy",
    "teal",
    "aqua",
    "lime",
    "maroon",
    "olive",
    "fuchsia",
    "indigo",
    "violet",
    "coral",
    "crimson",
    "salmon",
    "tomato",
    "turquoise",
    "rebeccapurple",
  ]);

  const RADIUS_NAME_RE = /(?:^|[-_])(?:radius|radii|round(?:ed|ing)?|corner)(?:$|[-_])/i;
  const FONT_SIZE_NAME_RE =
    /(?:font[-_]?size|text[-_]?size|type[-_]?size|(?:^|[-_])fs(?:[-_]|$)|^--(?:text|font)-(?:xs|sm|md|base|lg|xl|\d+xl|\d+)$)/i;
  const FONT_FAMILY_NAME_RE = /(?:^|[-_])font(?:$|[-_])/i;
  const FONT_NON_FAMILY_NAME_RE =
    /(?:font[-_]?(?:size|weight|style|stretch|variant|kerning|feature)|line[-_]?height|letter[-_]?spacing|tracking)/i;
  const CSS_LENGTH_OR_NUM_RE =
    /^-?\d+(?:\.\d+)?(?:px|rem|em|%|vw|vh|ch|ex|vmin|vmax|pt|pc|cm|mm|in)?$/i;
  const SPACING_NAME_RE =
    /(?:^|[-_])(?:space|spacing|gap|pad(?:ding)?|margin|gutter|inset|indent|offset)(?:$|[-_])/i;
  const COLOR_NAME_RE =
    /(?:^|[-_])(?:color|bg|background|surface|ink|fg|foreground|accent|brand|primary|secondary|danger|success|warning|error|muted|fill|stroke)(?:$|[-_])/i;

  function isColorValue(value) {
    const v = value.trim().toLowerCase();
    return HEX_COLOR_RE.test(v) || FUNC_COLOR_RE.test(v) || NAMED_COLORS.has(v);
  }

  /**
   * Classify CSS custom properties into deduplicated, sorted token buckets.
   *
   * @param {Array<{ name: string, value: string }>} rawVars
   * @returns {{
   *   colors: Array<{ name: string, value: string }>,
   *   spacing: Array<{ name: string, value: string }>,
   *   radius: Array<{ name: string, value: string }>,
   *   fontSizes: Array<{ name: string, value: string }>,
   *   fontFamilies: Array<{ name: string, value: string }>
   * }}
   */
  function categorizeCssTokens(rawVars) {
    const result = {
      colors: [],
      spacing: [],
      radius: [],
      fontSizes: [],
      fontFamilies: [],
    };

    if (!Array.isArray(rawVars) || rawVars.length === 0) {
      return result;
    }

    const seen = new Set();

    for (const entry of rawVars) {
      if (!entry || typeof entry.name !== "string") {
        continue;
      }
      const name = entry.name.trim();
      const value =
        entry.value !== undefined && entry.value !== null
          ? String(entry.value).trim()
          : "";

      if (!name || !value || seen.has(name)) {
        continue;
      }
      seen.add(name);

      const token = { name, value };

      if (isColorValue(value)) {
        result.colors.push(token);
      } else if (RADIUS_NAME_RE.test(name)) {
        result.radius.push(token);
      } else if (FONT_SIZE_NAME_RE.test(name)) {
        result.fontSizes.push(token);
      } else if (
        FONT_FAMILY_NAME_RE.test(name) &&
        !FONT_NON_FAMILY_NAME_RE.test(name) &&
        !CSS_LENGTH_OR_NUM_RE.test(value)
      ) {
        result.fontFamilies.push(token);
      } else if (SPACING_NAME_RE.test(name)) {
        result.spacing.push(token);
      } else if (COLOR_NAME_RE.test(name)) {
        result.colors.push(token);
      }
    }

    const sortByName = (a, b) =>
      a.name.localeCompare(b.name, "en", { numeric: true });

    result.colors.sort(sortByName);
    result.spacing.sort(sortByName);
    result.radius.sort(sortByName);
    result.fontSizes.sort(sortByName);
    result.fontFamilies.sort(sortByName);

    return result;
  }

  const api = Object.freeze({
    getAxisConfig,
    buildSequence,
    computeInsertIndex,
    applyMove,
    assignOrders,
    describeReorder,
    FLEX_PRESETS,
    categorizeCssTokens,
  });

  if (globalScope) {
    globalScope.__NUDGE_LAYOUT_CORE__ = api;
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
