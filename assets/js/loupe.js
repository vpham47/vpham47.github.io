/* ==========================================================
   Hero figure: transformer architecture + magnifying loupe.
   Hover to inspect, click to pin, click the label to open
   the paper that studies that component.
   ========================================================== */
(function () {
  const svg = document.getElementById("loupe");
  if (!svg) return;

  const NS = "http://www.w3.org/2000/svg";
  const INT = "#2F54EB", ALI = "#10A37F", TS = "#C24B7A";
  const C = { navy: "#1A1A1A", gold: "#2F54EB", goldDark: "#2F54EB", cream: "#F5F5F5", grey: "#666666", faint: "#D4D4D4", line: "#E4E4E4" };
  const MONO = "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Which paper each component links to (edit freely)
  const PAPERS = {
    toa:        { href: "publications/temporal-operator-attention.html", short: "TOA", color: "#C24B7A" },
    bottleneck: { href: "publications/narrow-residual-bottleneck.html", short: "Residual Bottleneck", color: "#2F54EB" },
    goals:      { href: "publications/interventional-stance.html", short: "Interventional Stance", color: "#10A37F" },
    stretch:    { href: "publications/stretchtime.html", short: "StretchTime", color: "#C24B7A" }
  };

  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const txt = (parent, x, y, s, attrs = {}) => {
    const t = el("text", Object.assign({ x, y, "font-size": 11, fill: C.navy }, attrs), parent);
    t.textContent = s;
    return t;
  };
  let seed = 11;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);

  // ---------- defs ----------
  const defs = el("defs", {}, svg);
  const pat = el("pattern", { id: "lp-dots", width: 16, height: 16, patternUnits: "userSpaceOnUse" }, defs);
  el("circle", { cx: 2, cy: 2, r: 0.9, fill: "#EAEAEA" }, pat);
  [["lp-mn", C.navy], ["lp-mg", C.gold], ["lp-mts", TS], ["lp-mali", ALI]].forEach(([id, col]) => {
    const m = el("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" }, defs);
    el("path", { d: "M0 0L10 5L0 10z", fill: col }, m);
  });
  const clip = el("clipPath", { id: "lp-clip" }, defs);
  const lc = el("circle", { cx: 310, cy: 98, r: 72 }, clip);

  // ---------- base scene ----------
  const scene = el("g", { id: "lp-scene", "font-family": MONO }, svg);
  el("rect", { width: 680, height: 310, fill: "#fff" }, scene);
  el("rect", { width: 680, height: 310, fill: "url(#lp-dots)" }, scene);

  const lg = el("g", { "font-size": 11, fill: C.grey }, scene);
  el("line", { x1: 14, y1: 20, x2: 34, y2: 20, stroke: C.gold, "stroke-width": 4, "stroke-linecap": "round" }, lg);
  txt(lg, 40, 24, "residual stream", { fill: C.grey });
  el("line", { x1: 150, y1: 20, x2: 170, y2: 20, stroke: C.navy, "stroke-width": 1.5 }, lg);
  txt(lg, 176, 24, "read", { fill: C.grey });
  el("line", { x1: 214, y1: 20, x2: 224, y2: 20, stroke: TS, "stroke-width": 2 }, lg);
  el("line", { x1: 224, y1: 20, x2: 234, y2: 20, stroke: ALI, "stroke-width": 2 }, lg);
  txt(lg, 240, 24, "write", { fill: C.grey });
  txt(lg, 666, 24, "hover to look inside", { fill: C.grey, "text-anchor": "end" });

  el("line", { x1: 70, y1: 170, x2: 578, y2: 170, stroke: C.gold, "stroke-width": 5, "stroke-linecap": "round" }, scene);

  el("rect", { x: 14, y: 146, width: 56, height: 48, rx: 10, fill: "#fff", stroke: C.navy, "stroke-width": 1.2 }, scene);
  txt(scene, 42, 174, "tokens", { "text-anchor": "middle" });
  el("rect", { x: 88, y: 120, width: 52, height: 100, rx: 10, fill: C.cream, stroke: C.navy, "stroke-width": 1.2 }, scene);
  txt(scene, 114, 174, "embed", { "text-anchor": "middle" });
  el("rect", { x: 578, y: 120, width: 50, height: 100, rx: 10, fill: C.cream, stroke: C.navy, "stroke-width": 1.2 }, scene);
  txt(scene, 603, 174, "logits", { "text-anchor": "middle" });
  el("rect", { x: 636, y: 154, width: 40, height: 32, rx: 16, fill: C.gold }, scene);
  txt(scene, 656, 174, "Paris", { "text-anchor": "middle", fill: "#fff" });

  const micro = el("g", { "font-family": MONO });   // detail layer, only visible inside the loupe
  const regions = [];

  const HEADS = [["prev-token", 1], ["induction", 2], ["name mover", 0], ["copy", 3]];
  const FEATS = [["Eiffel", [2, 0]], ["landmark", [5, 1]], ["France", [3, 2]], ["Paris", [6, 0]]];

  for (let i = 0; i < 4; i++) {
    const x = 165 + 105 * i;
    el("rect", { x: x - 8, y: 36, width: 96, height: 254, rx: 14, fill: "none", stroke: C.line, "stroke-dasharray": "4 4" }, scene);
    txt(scene, x + 40, 52, "layer " + (i + 1), { "text-anchor": "middle", fill: C.grey });
    el("rect", { x, y: 60, width: 80, height: 64, rx: 12, fill: "#fff", stroke: C.navy, "stroke-width": 1.2 }, scene);
    txt(scene, x + 40, 80, "attention", { "text-anchor": "middle" });
    el("rect", { x, y: 216, width: 80, height: 64, rx: 12, fill: "#fff", stroke: C.navy, "stroke-width": 1.2 }, scene);
    txt(scene, x + 40, 236, "mlp", { "text-anchor": "middle" });
    for (let j = 0; j < 4; j++) el("rect", { x: x + 8 + j * 17, y: 94, width: 14, height: 14, rx: 2, fill: "none", stroke: C.faint }, scene);
    for (let c = 0; c < 8; c++) el("circle", { cx: x + 12 + c * 8, cy: 258, r: 1.6, fill: C.faint }, scene);
    el("line", { x1: x + 25, y1: 167, x2: x + 25, y2: 127, stroke: C.navy, "stroke-width": 1.2, "marker-end": "url(#lp-mn)" }, scene);
    el("line", { x1: x + 55, y1: 124, x2: x + 55, y2: 165, stroke: TS, "stroke-width": 1.5, "marker-end": "url(#lp-mts)" }, scene);
    el("line", { x1: x + 25, y1: 173, x2: x + 25, y2: 213, stroke: C.navy, "stroke-width": 1.2, "marker-end": "url(#lp-mn)" }, scene);
    el("line", { x1: x + 55, y1: 216, x2: x + 55, y2: 175, stroke: ALI, "stroke-width": 1.5, "marker-end": "url(#lp-mali)" }, scene);

    regions.push(
      { name: `layer ${i + 1} · attention`, x, y: 60, w: 80, h: 64, paper: "toa" },
      { name: `layer ${i + 1} · mlp · internal goals`, x, y: 216, w: 80, h: 64, paper: "goals" }
    );

    // micro: attention patterns (causal 4x4) per head
    const [hlName, hlIdx] = HEADS[i];
    for (let j = 0; j < 4; j++) {
      const hx = x + 8 + j * 17, hy = 94, on = j === hlIdx;
      for (let r = 0; r < 4; r++) for (let c = 0; c <= r; c++) {
        let o = 0.12 + rnd() * 0.5;
        if (r === 0) o = 0.9;
        if (on && i === 0 && c === r - 1) o = 0.95;
        if (on && i === 1 && c === r - 2) o = 0.95;
        if (on && i > 1 && c === 0) o = 0.9;
        el("rect", { x: hx + c * 3.5, y: hy + r * 3.5, width: 3.2, height: 3.2, rx: 0.5, fill: on ? TS : "#A0A0A0", "fill-opacity": o.toFixed(2) }, micro);
      }
      if (on) {
        el("rect", { x: hx - 1, y: hy - 1, width: 16, height: 16, rx: 2.5, fill: "none", stroke: TS, "stroke-width": 0.8 }, micro);
        txt(micro, hx + 7, 117, hlName, { "font-size": 3.6, "text-anchor": "middle", fill: "#A3355F" });
      }
    }
    // micro: MLP feature grid with one firing feature
    const [fName, [fc, fr]] = FEATS[i];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
      const on = c === fc && r === fr, cx = x + 12 + c * 8, cy = 250 + r * 8;
      el("circle", { cx, cy, r: on ? 2.4 : 1.5, fill: on ? ALI : C.navy, "fill-opacity": on ? 1 : (0.1 + rnd() * 0.35).toFixed(2), stroke: on ? C.navy : "none", "stroke-width": 0.5 }, micro);
      if (on) txt(micro, cx, 276, fName, { "font-size": 3.6, "text-anchor": "middle", fill: "#0A7A5E" });
    }
  }

  // micro: residual vectors between blocks
  [146, 250, 355, 460, 563].forEach((vx) => {
    for (let c = 0; c < 6; c++) el("rect", { x: vx + c * 2.8, y: 175, width: 2.4, height: 4, rx: 0.4, fill: c % 3 === 1 ? C.gold : C.navy, "fill-opacity": (0.2 + rnd() * 0.8).toFixed(2) }, micro);
  });
  // micro: token embeddings
  ["The", "Eiffel", "Tower", "is"].forEach((t, k) => {
    const y = 190 + k * 7;
    txt(micro, 91, y, t, { "font-size": 3.4 });
    for (let c = 0; c < 6; c++) el("rect", { x: 107 + c * 5, y: y - 3.4, width: 4.2, height: 4, rx: 0.5, fill: C.navy, "fill-opacity": (0.15 + rnd() * 0.8).toFixed(2) }, micro);
  });
  // micro: logits
  [["Paris", 1], ["Lyon", 0.35], ["Rome", 0.2], ["London", 0.14]].forEach(([w, v], k) => {
    const y = 190 + k * 7;
    txt(micro, 580, y, w, { "font-size": 3.4 });
    el("rect", { x: 597, y: y - 3.2, width: 28 * v, height: 3.6, rx: 1, fill: k ? C.navy : C.gold, "fill-opacity": k ? 0.45 : 1 }, micro);
  });

  regions.push(
    { name: "embedding · positions", x: 88, y: 120, w: 52, h: 100, paper: "stretch" },
    { name: "logits · evidence → answer", x: 578, y: 120, w: 50, h: 100, paper: "bottleneck" },
    { name: "input tokens", x: 14, y: 146, w: 56, h: 48 },
    { name: "output", x: 636, y: 154, w: 40, h: 32, paper: "bottleneck" }
  );

  // flowing token
  const dot = el("circle", { r: 5, cx: reduce ? 330 : 0, cy: reduce ? 170 : 0, fill: C.navy, stroke: C.gold, "stroke-width": 2 }, scene);
  if (!reduce) el("animateMotion", { path: "M70 170L578 170", dur: "4s", repeatCount: "indefinite" }, dot);

  // ---------- loupe ----------
  const lens = el("g", { "clip-path": "url(#lp-clip)" }, svg);
  const zoom = el("g", {}, lens);
  const copy = scene.cloneNode(true);               // a real copy, so dark-mode colors reach it too
  copy.removeAttribute("id");
  zoom.appendChild(copy);
  zoom.appendChild(micro);
  const R = 72;
  const ring2 = el("circle", { r: R + 4, fill: "none", stroke: C.navy, "stroke-width": 1, "stroke-opacity": 0.35 }, svg);
  const ring = el("circle", { r: R, fill: "none", stroke: C.navy, "stroke-width": 2.5 }, svg);
  const chip = el("a", { class: "lp-chip" }, svg);
  const chr = el("rect", { rx: 11, height: 22, fill: C.navy }, chip);
  const cht = txt(chip, 0, 0, "", { fill: "#fff", "font-family": MONO });

  let k = 3, px = 310, py = 98, pinned = false, manual = false, leaveT = 0;

  const regionAt = (x, y) => {
    for (const g of regions) if (x >= g.x && x <= g.x + g.w && y >= g.y && y <= g.y + g.h) return g;
    if (Math.abs(y - 170) < 14 && x > 70 && x < 578) return { name: "residual stream", paper: "bottleneck" };
    return null;
  };

  function place(x, y) {
    px = x; py = y;
    zoom.setAttribute("transform", `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`);
    [lc, ring, ring2].forEach((c) => { c.setAttribute("cx", x); c.setAttribute("cy", y); });
    const g = regionAt(x, y);
    const paper = g && g.paper ? PAPERS[g.paper] : null;
    const label = g ? (paper && pinned ? `${g.name}  →  ${paper.short}` : g.name) : "";
    cht.textContent = label;
    const w = label.length * 6.7 + 20;
    let cy = y + R + 10;
    if (cy + 22 > 306) cy = y - R - 32;
    const cx = Math.min(Math.max(x - w / 2, 4), 676 - w);
    chr.setAttribute("x", cx); chr.setAttribute("y", cy); chr.setAttribute("width", w);
    chr.setAttribute("fill", paper && pinned ? paper.color : "#1A1A1A");
    cht.setAttribute("fill", "#fff");
    cht.setAttribute("x", cx + 10); cht.setAttribute("y", cy + 15);
    chip.style.opacity = label ? 1 : 0;
    if (paper && pinned) { chip.setAttribute("href", paper.href); chip.style.pointerEvents = "auto"; chip.style.cursor = "pointer"; }
    else { chip.removeAttribute("href"); chip.style.pointerEvents = "none"; }
  }

  const toSvg = (e) => {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    return [Math.max(0, Math.min(680, q.x)), Math.max(0, Math.min(310, q.y))];
  };

  svg.addEventListener("pointermove", (e) => {
    manual = true; clearTimeout(leaveT);
    if (!pinned) place(...toSvg(e));
  });
  const unpin = () => { pinned = false; svg.classList.remove("pinned"); };
  svg.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") unpin(); });
  svg.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    unpin(); place(px, py);
    if (reduce) return;
    leaveT = setTimeout(() => { manual = false; from = [px, py]; t0 = performance.now(); }, 1800);
  });
  svg.addEventListener("click", (e) => {
    if (chip.contains(e.target)) return;          // let the label link navigate
    manual = true; pinned = true;                 // each click pins the loupe at that spot
    svg.classList.add("pinned");
    place(...toSvg(e));
  });

  // Caption links: hovering them moves the loupe to that component
  const MAP = [
    ["Time series and structured attention", [
      ["positional embedding", "stretch", 114, 196], ["attention", "toa", 205, 100]]],
    ["Interpretability and alignment", [
      ["residual stream", "bottleneck", 300, 172], ["internal goals", "goals", 310, 250]]]
  ];
  const mapEl = document.getElementById("loupe-map");
  if (mapEl) MAP.forEach(([group, items]) => {
    const row = document.createElement("span");
    row.className = "map";
    const lab = document.createElement("span");
    lab.className = "map-label"; lab.textContent = group;
    row.appendChild(lab);
    items.forEach(([label, key, x, y]) => {
      const a = document.createElement("a");
      a.href = PAPERS[key].href;
      a.textContent = `${label} → ${PAPERS[key].short}`;
      a.addEventListener("mouseenter", () => { manual = true; pinned = true; svg.classList.add("pinned"); place(x, y); });
      a.addEventListener("focus", () => { manual = true; pinned = true; place(x, y); });
      row.appendChild(a);
    });
    mapEl.appendChild(row);
  });

  // Idle tour
  const WP = [[205, 100], [310, 250], [300, 176], [520, 102], [600, 196], [112, 198], [415, 250]];
  let wi = 0, from = [px, py], t0 = performance.now();
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  function tick(now) {
    if (!manual && !pinned) {
      const e = (now - t0) / 1000, to = WP[wi];
      if (e < 1.3) { const s = ease(e / 1.3); place(from[0] + (to[0] - from[0]) * s, from[1] + (to[1] - from[1]) * s); }
      else if (e > 3) { from = [...to]; wi = (wi + 1) % WP.length; t0 = now; }
    }
    requestAnimationFrame(tick);
  }
  place(px, py);
  if (!reduce) requestAnimationFrame(tick);
})();
