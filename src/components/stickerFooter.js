import { SITE_INFO } from "../data/megaryseData.js";

export const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const round = (v) => Math.round(v * 100) / 100;

export const clamp = (v, lo, hi) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo);

export const SCRIPT = {
  a: [10.2, "M0 -1C1.4 -1.4 1.4 -9.6 4.3 -10C2.5 -10 1 -7.8 1 -5C1 -2.2 2.5 0 4.3 0C6.1 0 7.6 -2.2 7.6 -5L7.8 -10L7.8 -3C7.8 -0.8 8.8 -1 10.2 -1"],
  b: [9.4, "M0 -1C2.8 -3 6.2 -12 6 -16.4C5.8 -19.8 1.8 -20 1.8 -16.4L1.8 -1L1.8 -6C2.4 -9 3.4 -10 4.8 -10C6.8 -10 8.2 -8 8.2 -5C8.2 -2 6.6 0 4.8 0C3.4 0 2.4 -0.6 1.8 -1.6C2.4 -0.6 3.4 0 4.8 0C6.6 0 7.8 -0.8 9.4 -1"],
  c: [8.8, "M0 -1C1.4 -1.4 1.4 -9.6 4.3 -10C5.6 -10 6.6 -9.6 7 -8.6C6.6 -9.6 5.6 -10 4.3 -10C2.5 -10 1 -7.8 1 -5C1 -2.2 2.5 0 4.3 0C6 0 7 -1 8.8 -1"],
  d: [10.2, "M0 -1C1.4 -1.4 1.4 -9.6 4.3 -10C2.5 -10 1 -7.8 1 -5C1 -2.2 2.5 0 4.3 0C6.1 0 7.6 -2.2 7.6 -5L7.8 -19L7.8 -3C7.8 -0.8 8.8 -1 10.2 -1"],
  e: [9.4, "M0 -1C3.4 -2.4 8 -4.4 8 -7.6C8 -9.4 6.6 -10.4 4.8 -10.4C2.2 -10.4 0.8 -7.8 0.8 -5C0.8 -1.8 2.6 0 5 0C6.8 0 8 -1 9.4 -1"],
  f: [7, "M0 -1C2.8 -3 6.2 -12 6 -16.4C5.8 -19.8 1.8 -20 1.8 -16.4L1.8 7.2C1.8 9.6 3.2 9.6 3.8 7.6C4.4 5 4.8 -1 7 -1", "M-0.4 -9.4L5.4 -9.4"],
  g: [9.6, "M0 -1C1.4 -1.4 1.4 -9.6 4.3 -10C2.5 -10 1 -7.8 1 -5C1 -2.2 2.5 0 4.3 0C6.1 0 7.6 -2.2 7.6 -5L7.8 -10L7.8 4C7.8 8.6 5.8 9.6 4.2 9.6C2 9.6 1.4 7.6 2.8 6C4.6 4 7.4 1.4 9.6 -1"],
  h: [10, "M0 -1C2.8 -3 6.2 -12 6 -16.4C5.8 -19.8 1.8 -20 1.8 -16.4L1.8 -1L1.8 -5.6C2.6 -8.6 4 -10 5.6 -10C7.2 -10 7.8 -8.8 7.8 -7L7.8 -3C7.8 -0.8 8.8 -1 10 -1"],
  i: [5, "M0 -1C1.2 -1.4 2 -6 2.2 -10L2.2 -3C2.2 -0.8 3.4 -1 5 -1", "M2.4 -15.2L2.5 -15.3"],
  j: [5.4, "M0 -1C1.2 -1.4 2 -6 2.2 -10L2.2 4.6C2.2 9.6 -0.6 9.8 -0.2 7.4C0.2 5 3.4 1.4 5.4 -1", "M2.4 -15.2L2.5 -15.3"],
  k: [9.6, "M0 -1C2.8 -3 6.2 -12 6 -16.4C5.8 -19.8 1.8 -20 1.8 -16.4L1.8 -1L1.8 -4.6C3 -8 5.6 -10.4 7 -9.6C8.4 -8.6 7 -5.6 3.6 -5C5.6 -4.6 6.6 -1 9.6 -1"],
  l: [6.4, "M0 -1C2.8 -3 6.2 -12 6 -16.4C5.8 -19.8 1.8 -20 1.8 -16.4L1.8 -3.2C1.8 -0.6 4 -1 6.4 -1"],
  m: [14.6, "M0 -1C1.2 -1.6 1.6 -6 1.8 -9.6L1.8 -1L1.8 -5.6C2.4 -8.6 3.4 -10 4.8 -10C6.2 -10 7 -9 7 -7L7 -1L7 -5.6C7.6 -8.6 8.6 -10 10 -10C11.4 -10 12.2 -9 12.2 -7L12.2 -3C12.2 -0.8 13.2 -1 14.6 -1"],
  n: [9.6, "M0 -1C1.2 -1.6 1.6 -6 1.8 -9.6L1.8 -1L1.8 -5.6C2.4 -8.6 3.4 -10 4.8 -10C6.4 -10 7.2 -9 7.2 -7L7.2 -3C7.2 -0.8 8.2 -1 9.6 -1"],
  o: [9, "M0 -1C1.4 -1.4 1.4 -9.6 4.3 -10C2.5 -10 1 -7.8 1 -5C1 -2.2 2.5 0 4.3 0C6.1 0 7.6 -2.2 7.6 -5C7.6 -7.8 6.1 -10 4.3 -10C6 -10 7.4 -9.2 9 -9", "", 1],
  p: [9.6, "M0 -1C1.2 -1.6 1.6 -6 1.8 -9.6L1.8 9L1.8 -5.6C2.4 -8.6 3.4 -10 5 -10C7 -10 8.2 -8 8.2 -5C8.2 -2 6.6 0 4.8 0C3.4 0 2.4 -0.6 1.8 -1.6C2.4 -0.6 3.4 0 4.8 0C6.6 0 7.8 -0.8 9.6 -1"],
  q: [10.4, "M0 -1C1.4 -1.4 1.4 -9.6 4.3 -10C2.5 -10 1 -7.8 1 -5C1 -2.2 2.5 0 4.3 0C6.1 0 7.6 -2.2 7.6 -5L7.8 -10L7.8 9C8.8 6 9 0 10.4 -1"],
  r: [8.6, "M0 -1C1.2 -1.6 1.6 -6 1.8 -9.6L1.8 -1L1.8 -5.6C2.6 -8.6 4.2 -10 5.8 -10C6.8 -10 7.6 -9.6 8.2 -8.8", "", 1],
  s: [8.4, "M0 -1C1.6 -2 3 -7 4.4 -10.2C5.6 -8 7.4 -6 7.4 -3.6C7.4 -1.2 5.6 0 3.6 0C2 0 1 -0.6 0.6 -1.6C1 -0.6 2 0 3.6 0C5.6 0 6.8 -0.8 8.4 -1"],
  t: [6.6, "M0 -1C1 -1.4 2.2 -8 2.4 -15L2.4 -3.2C2.4 -0.8 4 -1 6.6 -1", "M-0.8 -9.6L6.2 -9.6"],
  u: [10, "M0 -1C1.2 -1.6 1.6 -6 1.8 -9.6L1.8 -3.6C1.8 -1 3 0 4.6 0C6.2 0 7.4 -1.4 7.6 -4L7.6 -9.8L7.6 -3C7.6 -0.8 8.6 -1 10 -1"],
  v: [9, "M0 -1C1.2 -1.6 1.6 -6 1.6 -9.6C1.6 -6 2.6 0 4.4 0C6.4 0 7.6 -6 7.6 -9.6C8 -9 8.4 -8.8 9 -8.8", "", 1],
  w: [12.6, "M0 -1C1.2 -1.6 1.6 -6 1.6 -9.6L1.6 -3.6C1.6 -1 2.6 0 4 0C5.4 0 6.2 -1 6.2 -3.6L6.2 -8L6.2 -3.6C6.2 -1 7 0 8.4 0C9.8 0 10.8 -1 10.8 -3.6L10.8 -9.6C11.2 -9 11.8 -8.8 12.6 -8.8", "", 1],
  x: [9, "M0 -1C1.6 -2 2 -8.6 3 -9.6L7 -1C7.6 -0.4 8.4 -1 9 -1", "M7.4 -9.6L2.4 -0.4"],
  y: [9.6, "M0 -1C1.2 -1.6 1.6 -6 1.8 -9.6L1.8 -3.6C1.8 -1 3 0 4.6 0C6.2 0 7.4 -1.4 7.6 -4L7.6 -9.8L7.6 4.4C7.6 9 5.6 9.6 4.2 9.6C2 9.6 1.4 7.6 2.8 6C4.6 4 7.4 1.6 9.6 -1"],
  z: [8.8, "M0 -1C1 -2 1.4 -9.6 2.6 -9.6L7.4 -9.6L1.6 -0.2L6 -0.2C7 -0.2 7.8 -1 8.8 -1"],
  "!": [4, "M2 -16L2 -4.4", "M2 -0.6L2.1 -0.7", 1],
  ".": [3.6, "M1.8 -0.6L1.9 -0.7", "", 1]
};

export const SX = 1.22;
export const TRACK = 1;
export const WORD_GAP = 6;
const CUT = -1.2;
const STROKE = 3.3;
const SLANT = 0.1584;
const SQUIGGLE = "M1 5C7 1 11 1 15 4S24 8 29 4S38 0 43 4S52 8 57 4S66 1 71 4S80 7 87 3";

export const place = (d, dx, sx = SX) => {
  let k = 0;
  return d.replace(/-?\d*\.?\d+/g, (n) => (k++ % 2 === 0 ? String(round(+n * sx + dx)) : n));
};

const extent = (d) => {
  const n = d.match(/-?\d*\.?\d+/g) ?? [];
  return n.map(Number).filter((_, i) => i % 2 === 1);
};

export const layoutScript = (text) => {
  const clean = String(text ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  let x = 0;
  let main = "";
  const extra = [];
  const boxes = [];
  let lift = true;
  let top = 0;
  let bottom = 0;
  for (const ch of clean) {
    const g = SCRIPT[ch];
    if (!g) {
      if (main) x += WORD_GAP;
      lift = true;
      continue;
    }
    const d = place(g[1], x);
    main += lift ? d : "L" + d.slice(1);
    if (g[2]) extra.push(place(g[2], x));
    const ys = extent(g[1] + (g[2] ?? ""));
    const t = Math.min(...ys);
    top = Math.min(top, t);
    bottom = Math.max(bottom, ...ys);
    boxes.push({ x0: round(x), x1: round(x + g[0] * SX), top: t });
    lift = !!g[3];
    x += g[0] * SX + TRACK;
  }
  return { main, extra, width: boxes.length ? round(x - TRACK) : 0, top, bottom, boxes };
};

export const starPath = (points, outer, inner, cx = 0, cy = 0, wobble = 0, seed = 0) => {
  const n = Math.max(3, Math.floor(points) || 3);
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? inner : outer * (1 + (hash(i * 9.7 + seed) - 0.5) * wobble);
    pts.push(round(cx + Math.cos(a) * r) + " " + round(cy + Math.sin(a) * r));
  }
  return "M" + pts.join("L") + "Z";
};

export const stickerSpots = (word, n, seed = 0) => {
  const count = Math.max(0, Math.floor(n) || 0);
  if (!count || !word.width) return [];
  return Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.5) / count) * word.width;
    const box = word.boxes.find((b) => x >= b.x0 && x <= b.x1 + TRACK) ?? word.boxes[word.boxes.length - 1];
    const lift = [1.5, -5, -1, -7, 0.5, -4, -2][i % 7];
    return {
      x: round(x + (hash(i * 4.1 + seed) - 0.5) * 3),
      y: round(clamp(box.top + 2.5 + lift, word.top - 4, -4)),
      size: round(6.4 + hash(i * 2.3 + seed + 1) * 2.4),
      rotate: round((hash(i * 7.7 + seed + 2) - 0.5) * 34),
      depth: round(0.4 + hash(i * 5.5 + seed + 3) * 0.8)
    };
  });
};

const sparkle = (cx, cy, r) =>
  `M${cx} ${cy - r}Q${cx} ${cy} ${cx + r} ${cy}Q${cx} ${cy} ${cx} ${cy + r}Q${cx} ${cy} ${cx - r} ${cy}Q${cx} ${cy} ${cx} ${cy - r}Z`;

const BURST = starPath(13, 54, 39, 60, 60, 0.2, 4);
const BOLT = "M70 8L26 66H55L44 112L94 48H64Z";
const HEART = "M60 100C22 76 10 56 18 38C26 20 50 18 60 38C70 18 94 20 102 38C110 56 98 76 60 100Z";
const BUBBLE = "M24 22H96A14 14 0 0 1 110 36V70A14 14 0 0 1 96 84H56L34 102L38 84H24A14 14 0 0 1 10 70V36A14 14 0 0 1 24 22Z";

function renderScriptText(text, cx, cy, w, color, stroke = STROKE) {
  const { main, extra, width, top } = layoutScript(text);
  if (!width) return "";
  const s = w / (width + stroke);
  const h = (-top + 1) * s;
  return `<g transform="translate(${round(cx - (width * s) / 2)} ${round(cy + h / 2 - s)}) scale(${round(s)})"><path d="${main + extra.join("")}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" /></g>`;
}

function renderStickerSvg(kind, text, uid) {
  let shape = "";
  let art = "";

  if (kind === "books") {
    shape = [
      `<rect x="14" y="72" width="90" height="24" rx="6" />`,
      `<rect x="20" y="46" width="84" height="24" rx="6" />`,
      `<rect x="12" y="20" width="88" height="24" rx="6" />`,
      `<path d="M74 44V58L80 53L86 58V44Z" />`
    ].join("");
    art = [
      `<rect x="14" y="72" width="90" height="24" rx="6" fill="#38bdf8" />`,
      `<rect x="26" y="77" width="73" height="14" rx="3" fill="#ffffff" />`,
      `<path d="M32 82H88M32 86H80" stroke="#0f172a" stroke-width="2" stroke-linecap="round" opacity=".25" />`,
      `<rect x="20" y="46" width="84" height="24" rx="6" fill="#818cf8" />`,
      `<rect x="25" y="51" width="68" height="14" rx="3" fill="#ffffff" />`,
      `<path d="M31 56H82M31 60H74" stroke="#0f172a" stroke-width="2" stroke-linecap="round" opacity=".25" />`,
      `<rect x="12" y="20" width="88" height="24" rx="6" fill="#1d4ed8" />`,
      `<rect x="24" y="25" width="71" height="14" rx="3" fill="#ffffff" />`,
      `<path d="M30 30H84M30 34H76" stroke="#0f172a" stroke-width="2" stroke-linecap="round" opacity=".25" />`,
      `<path d="M74 44V58L80 53L86 58V44Z" fill="#facc15" />`
    ].join("");
  } else if (kind === "pencil") {
    const rot = `transform="rotate(-38 60 60)"`;
    shape = [
      `<rect x="12" y="47" width="74" height="26" rx="8" ${rot} />`,
      `<path d="M84 47L110 60L84 73Z" ${rot} />`
    ].join("");
    art = [
      `<g ${rot}>`,
      `<rect x="12" y="47" width="16" height="26" rx="7" fill="#a5b4fc" />`,
      `<rect x="24" y="47" width="11" height="26" fill="#e2e8f0" />`,
      `<path d="M29 49V71" stroke="#94a3b8" stroke-width="2" />`,
      `<rect x="35" y="47" width="50" height="26" fill="#fde047" />`,
      `<rect x="35" y="54" width="50" height="12" fill="#eab308" />`,
      `<path d="M85 47L110 60L85 73Z" fill="#fef08a" />`,
      `<path d="M99 54.3L110 60L99 65.7Z" fill="#0f172a" />`,
      `</g>`
    ].join("");
  } else if (kind === "gradcap") {
    shape = [
      `<polygon points="60,18 110,44 60,70 10,44" />`,
      `<path d="M30 55V78C30 88 90 88 90 78V55Z" />`,
      `<path d="M97 50V82" stroke="#fff" stroke-width="8" stroke-linecap="round" />`,
      `<circle cx="97" cy="84" r="6" />`
    ].join("");
    art = [
      `<path d="M30 55V78C30 88 90 88 90 78V55Z" fill="#1e293b" />`,
      `<polygon points="60,18 110,44 60,70 10,44" fill="#0f172a" />`,
      `<polygon points="60,23 98,44 60,64 22,44" fill="#334155" />`,
      `<path d="M60 44L97 50V79" fill="none" stroke="#facc15" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />`,
      `<circle cx="60" cy="44" r="5" fill="#facc15" />`,
      `<path d="M92 78H102L104 90H90Z" fill="#eab308" />`
    ].join("");
  } else if (kind === "bulb") {
    shape = [
      `<circle cx="60" cy="52" r="30" />`,
      `<rect x="44" y="75" width="32" height="28" rx="9" />`,
      `<path d="M60 10V18M24 26L30 32M96 26L90 32" stroke="#fff" stroke-width="8" stroke-linecap="round" />`
    ].join("");
    art = [
      `<path d="M60 10V18M24 26L30 32M96 26L90 32" stroke="#facc15" stroke-width="5" stroke-linecap="round" />`,
      `<circle cx="60" cy="52" r="30" fill="#fde047" />`,
      `<path d="M44 43A19 19 0 0 1 60 32" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" />`,
      `<path d="M51 64C51 56 55 52 60 52C65 52 69 56 69 64V76H51Z" fill="none" stroke="#a16207" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />`,
      `<rect x="44" y="76" width="32" height="18" rx="6" fill="#2563eb" />`,
      `<rect x="48" y="92" width="24" height="10" rx="5" fill="#0f172a" />`,
      `<path d="M46 82H74M46 88H74" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".8" />`
    ].join("");
  } else if (kind === "diploma") {
    const rot = `transform="rotate(-24 60 60)"`;
    shape = [
      `<rect x="14" y="42" width="92" height="32" rx="14" ${rot} />`,
      `<path d="M52 70L44 100L56 91L63 102L68 72Z" ${rot} />`,
      `<path d="M63 72L72 100L79 90L90 98L76 68Z" ${rot} />`
    ].join("");
    art = [
      `<g ${rot}>`,
      `<path d="M52 70L44 100L56 91L63 102L68 72Z" fill="#1d4ed8" />`,
      `<path d="M63 72L72 100L79 90L90 98L76 68Z" fill="#3b82f6" />`,
      `<rect x="14" y="42" width="92" height="32" rx="14" fill="#ffffff" />`,
      `<ellipse cx="96" cy="58" rx="8" ry="16" fill="#fef08a" />`,
      `<ellipse cx="96" cy="58" rx="4" ry="8" fill="#eab308" />`,
      `<rect x="53" y="40" width="16" height="36" rx="4" fill="#2563eb" />`,
      `<path d="M26 53H45M26 61H42" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" opacity=".25" />`,
      `</g>`
    ].join("");
  } else if (kind === "openbook") {
    shape = [
      `<rect x="10" y="28" width="100" height="66" rx="10" />`,
      `<path d="M60 28Q85 20 104 30V88Q85 78 60 88Q35 78 16 88V30Q35 20 60 28Z" />`
    ].join("");
    art = [
      `<rect x="10" y="30" width="100" height="64" rx="10" fill="#2563eb" />`,
      `<path d="M60 28Q84 20 103 30V86Q84 76 60 86Q36 76 17 86V30Q36 20 60 28Z" fill="#ffffff" />`,
      `<path d="M60 28V86" stroke="#cbd5e1" stroke-width="3" />`,
      `<path d="M26 42Q39 38 51 42M26 52Q39 48 51 52M26 62Q39 58 51 62M69 42Q81 38 94 42M69 52Q81 48 94 52M69 62Q81 58 94 62" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" opacity=".32" />`,
      `<path d="M74 26V52L80 47L86 52V25Z" fill="#facc15" />`
    ].join("");
  } else {
    shape = `<path d="${BURST}" />`;
    art = `<path d="${BURST}" fill="#eab308" /><path d="${starPath(13, 44, 33, 60, 60, 0.2, 4)}" fill="#fde047" />${renderScriptText(text ?? "rise!", 60, 58, 62, "#0f172a", 3.4)}`;
  }

  return `
    <svg viewBox="-6 -6 132 132" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="${uid}c">${shape}</clipPath>
        <linearGradient id="${uid}g" x1="0" x2="1" y1="0" y2="0">
          <stop offset=".35" stop-color="#fff" stop-opacity="0" />
          <stop offset=".5" stop-color="#fff" stop-opacity=".55" />
          <stop offset=".65" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g fill="#fff" stroke="#fff" stroke-width="11" stroke-linejoin="round">${shape}</g>
      ${art}
      <g clip-path="url(#${uid}c)">
        <g transform="rotate(20 60 60)">
          <rect class="ssf-sheen" x="-30" y="-30" width="180" height="180" fill="url(#${uid}g)" />
        </g>
      </g>
    </svg>
  `;
}

const SOCIAL_ICONS = {
  linkedin: `<rect x="3.5" y="3.5" width="17" height="17" rx="3.5" /><path d="M8 10.5V16.5M12 16.5V10.5M12 13.2C12 11.6 13.1 10.4 14.6 10.4C16.1 10.4 17 11.4 17 13.1V16.5" /><path class="ssf-dot" d="M8 7.4L8 7.5" />`,
  instagram: `<rect x="3.5" y="3.5" width="17" height="17" rx="5.2" /><circle cx="12" cy="12" r="3.8" /><path class="ssf-dot" d="M16.9 7.1L16.9 7.2" />`,
  whatsapp: `<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" /><path d="M9.2 8.7c.4-.3.8-.2 1 .2l.6 1.4c.1.4-.1.7-.4 1 .6 1.1 1.4 1.9 2.5 2.5.3-.3.6-.5 1-.4l1.4.6c.4.2.5.6.2 1-.5.8-1.4 1.1-2.3.7-2.2-.9-3.6-2.3-4.5-4.5-.4-.9-.1-1.8.7-2.3Z" />`
};

const LABELS = {
  books: "Stack of books sticker",
  pencil: "Pencil sticker",
  gradcap: "Graduation cap sticker",
  bulb: "Idea lightbulb sticker",
  diploma: "Degree diploma sticker",
  openbook: "Open textbook sticker",
  burst: "Rise burst sticker"
};

const STICKER_CSS = `
.ssf{position:relative;isolation:isolate;overflow:hidden;overflow:clip;container-type:inline-size;display:flex;flex-direction:column;width:100%;box-sizing:border-box;padding:0 clamp(6px,.9cqw,12px) clamp(6px,.9cqw,12px);background:var(--ssf-paper);color:var(--ssf-ink);font-family:var(--ssf-sans);font-weight:500;-webkit-font-smoothing:antialiased}
:where(.ssf) *,:where(.ssf) *::before,:where(.ssf) *::after{box-sizing:border-box}
:where(.ssf) button{appearance:none;background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer}
:where(.ssf) a{color:inherit;text-decoration:none}
:where(.ssf) ul,:where(.ssf) p,:where(.ssf) h3{margin:0;padding:0;list-style:none;font:inherit}
.ssf svg{display:block;max-width:none;overflow:visible}
.ssf :focus-visible{outline:2.5px solid var(--ssf-accent);outline-offset:3px;border-radius:6px}
.ssf-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.ssf-top{position:relative;z-index:2;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:clamp(14px,2cqw,26px) clamp(10px,1.6cqw,22px) clamp(24px,4cqw,60px)}
.ssf-nav{justify-self:start;display:inline-flex;align-items:center;transition:transform .35s cubic-bezier(.2,1.5,.3,1)}
.ssf-nav img{height:clamp(38px,4cqw,52px);width:auto;object-fit:contain;display:block}
.ssf-nav:hover{transform:scale(1.06) rotate(-2deg)}
.ssf-logo{display:block;color:var(--ssf-ink)}
.ssf-logo svg{height:clamp(24px,2.5cqw,34px);width:auto}
.ssf-logo path{fill:none;stroke:currentColor;stroke-width:3.3;stroke-linecap:round;stroke-linejoin:round}
.ssf-chat{justify-self:end;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;color:var(--ssf-ink);transition:transform .45s cubic-bezier(.2,1.6,.3,1)}
.ssf-chat svg{width:24px;height:24px}
.ssf-chat:hover{transform:rotate(-14deg) scale(1.12)}
.ssf-panel{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;overflow:hidden;overflow:clip;border-radius:clamp(14px,1.8cqw,24px);background:var(--ssf-panel);color:var(--ssf-cream);transform-origin:50% 100%}
.ssf-cols{position:relative;z-index:2;display:grid;grid-template-columns:repeat(var(--ssf-n,3),minmax(0,1fr));gap:clamp(22px,3cqw,44px) clamp(16px,2.4cqw,36px);padding:clamp(26px,5.2cqw,68px) clamp(18px,2.4cqw,36px) clamp(20px,3cqw,40px)}
.ssf-col{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
.ssf-tag{display:inline-block;margin-bottom:clamp(14px,1.6cqw,22px);padding:.28em .72em .32em;border-radius:999px;background:var(--ssf-cream);color:var(--ssf-ink);font-size:clamp(12px,1.05cqw,14px);font-weight:700;line-height:1.2;letter-spacing:-.005em}
.ssf-big{font-size:clamp(19px,2cqw,28px);font-weight:800;line-height:1.22;letter-spacing:-.022em}
.ssf-line{display:block;overflow:hidden;overflow:clip;padding:0 .08em .06em;margin:0 -.08em -.06em}
.ssf-line>*{display:inline-block}
.ssf-big a,.ssf-big button{position:relative;text-align:left;transition:color .2s}
.ssf-big a::after,.ssf-big button::after{content:'';position:absolute;left:0;right:0;bottom:-.02em;height:.09em;border-radius:1em;background:currentColor;transform:scaleX(0);transform-origin:100% 50%;transition:transform .45s cubic-bezier(.6,0,.2,1)}
.ssf-big a:hover::after,.ssf-big button:hover::after,.ssf-big a:focus-visible::after,.ssf-big button:focus-visible::after{transform:scaleX(1);transform-origin:0 50%}
.ssf-copy{display:inline-grid !important}
.ssf-copy>span{grid-area:1/1;transition:transform .5s cubic-bezier(.2,1.2,.3,1),opacity .3s}
.ssf-copy .ssf-done{transform:translateY(105%);opacity:0}
.ssf-copy.is-copied .ssf-addr{transform:translateY(-105%);opacity:0}
.ssf-copy.is-copied .ssf-done{transform:none;opacity:1}
.ssf-ast{display:inline-block;margin-left:.04em;transition:transform .6s cubic-bezier(.2,1.6,.3,1)}
.ssf-big a:hover .ssf-ast{transform:rotate(180deg) scale(1.2)}
.ssf-map{position:relative;display:inline-block;margin-top:clamp(16px,1.8cqw,24px);font-size:clamp(14px,1.25cqw,17px);font-weight:700;letter-spacing:-.01em;padding-bottom:.55em}
.ssf-map svg{position:absolute;left:-2%;bottom:0;width:104%;height:.5em}
.ssf-map path{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:var(--l,120px) var(--l,120px);stroke-dashoffset:0}
.ssf-map:hover path,.ssf-map:focus-visible path{animation:ssf-rewrite .7s cubic-bezier(.6,0,.3,1)}
.ssf-note{margin-top:clamp(12px,1.3cqw,18px);max-width:34ch;font-size:clamp(11px,.92cqw,13px);line-height:1.45;opacity:.85}
.ssf-socials{display:flex;gap:clamp(8px,.9cqw,12px);margin-top:clamp(16px,2cqw,26px)}
.ssf-soc{display:grid;place-items:center;width:clamp(36px,2.9cqw,42px);height:clamp(36px,2.9cqw,42px);border-radius:12px;color:var(--ssf-cream);box-shadow:inset 0 0 0 1.5px color-mix(in oklab,var(--ssf-cream) 45%,transparent);transition:background .25s,color .25s,box-shadow .25s,transform .45s cubic-bezier(.2,1.6,.3,1)}
.ssf-soc svg{width:58%;height:58%}
.ssf-soc svg *{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.ssf-soc .ssf-dot{stroke-width:2.8}
.ssf-soc:hover,.ssf-soc:focus-visible{background:var(--ssf-cream);color:var(--ssf-panel);box-shadow:inset 0 0 0 1.5px var(--ssf-cream);transform:translateY(-3px) rotate(-8deg)}
.ssf-stage{position:relative;z-index:1;margin-top:auto;width:min(100%,calc(var(--ssf-wmh) * var(--ssf-ar)));align-self:center;padding:0 clamp(6px,.8cqw,12px)}
.ssf-stage-in{position:relative;container-type:inline-size}
.ssf-wm-btn{display:block;width:100%;border-radius:0 !important;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ssf-wm{width:100%;height:auto;color:var(--ssf-cream)}
.ssf-wm path{fill:none;stroke:currentColor;stroke-width:${STROKE};stroke-linecap:round;stroke-linejoin:round}
.ssf-st{position:absolute;z-index:3;translate:-50% -50%;touch-action:none;user-select:none;-webkit-user-select:none}
.ssf-st-btn{display:block;width:100%;cursor:grab;rotate:calc(var(--r) + var(--tilt,0deg));transition:rotate .5s cubic-bezier(.2,1.4,.3,1)}
.ssf-st.is-drag{z-index:9}
.ssf-st.is-drag .ssf-st-btn{cursor:grabbing;transition:rotate .12s linear}
.ssf-st-lift{display:block;transition:transform .35s cubic-bezier(.2,1.5,.3,1),filter .35s;filter:drop-shadow(0 1px .5px rgba(10,16,60,.28)) drop-shadow(0 4px 6px rgba(10,16,60,.18))}
.ssf-st-btn:hover .ssf-st-lift,.ssf-st-btn:focus-visible .ssf-st-lift{transform:translateY(-4%) scale(1.06);filter:drop-shadow(0 2px 1px rgba(10,16,60,.2)) drop-shadow(0 14px 16px rgba(10,16,60,.3))}
.ssf-st.is-drag .ssf-st-lift{transform:translateY(-7%) scale(1.12);filter:drop-shadow(0 2px 1px rgba(10,16,60,.16)) drop-shadow(0 22px 22px rgba(10,16,60,.34))}
.ssf-st-slap{display:block}
.ssf-st svg{width:100%;height:auto}
.ssf-sheen{transform:translateX(-130%);transition:transform 0s}
.ssf-st-btn:hover .ssf-sheen{transform:translateX(130%);transition:transform .9s cubic-bezier(.4,0,.2,1)}
.ssf-ring{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:2px solid var(--ssf-cream);opacity:0;pointer-events:none}
.ssf-credits{position:absolute;z-index:6;right:clamp(10px,1.2cqw,16px);bottom:clamp(10px,1.2cqw,16px)}
.ssf-pill{display:block;padding:.3em .8em .34em;border-radius:999px;background:var(--ssf-ink);color:var(--ssf-paper);font-size:clamp(12px,1cqw,14px);font-weight:700;transition:transform .4s cubic-bezier(.2,1.6,.3,1),background .2s}
.ssf-pill:hover{transform:rotate(-5deg) scale(1.06)}
.ssf-pop{position:absolute;right:0;bottom:calc(100% + 10px);width:max-content;max-width:min(300px,80cqw);padding:14px 16px;border-radius:16px;background:var(--ssf-paper);color:var(--ssf-ink);box-shadow:0 0 0 4px #fff,0 18px 40px rgba(10,16,60,.35);transform-origin:90% 100%;animation:ssf-popin .45s cubic-bezier(.2,1.5,.3,1)}
.ssf-pop li{display:flex;flex-direction:column;padding:6px 0;font-size:13px;line-height:1.3}
.ssf-pop li+li{border-top:1.5px dashed color-mix(in oklab,var(--ssf-ink) 22%,transparent)}
.ssf-pop b{font-size:11px;font-weight:600;opacity:.6;text-transform:lowercase}
.ssf-pop strong{font-weight:800;letter-spacing:-.01em}
@container (max-width: 760px){.ssf-cols{grid-template-columns:minmax(0,1fr);gap:20px;padding:24px 18px 16px}.ssf-big{font-size:18px}.ssf-tag{margin-bottom:10px}.ssf-top{padding-bottom:18px}.ssf-stage{width:100%;max-width:100%;margin-left:0;padding:18px 12px 34px}.ssf-st{width:clamp(32px,11.5cqw,50px) !important}}
@media (max-width: 680px){.ssf{min-height:auto !important}}
@keyframes ssf-rewrite{0%{stroke-dashoffset:var(--l,120px)}100%{stroke-dashoffset:0}}
@keyframes ssf-popin{from{opacity:0;transform:translateY(10px) scale(.7) rotate(4deg)}}
@media (prefers-reduced-motion: no-preference){
.ssf-panel{scale:calc(.9 + .1 * var(--ssf-sp,1));border-radius:calc(clamp(14px,1.8cqw,24px) + (1 - var(--ssf-sp,1)) * 60px)}
.ssf-stage-in{transform:translateY(calc((1 - var(--ssf-sp,1)) * 18%))}
.ssf-st{transform:translate(calc(var(--ssf-px,0) * var(--d) * 9px),calc(var(--ssf-py,0) * var(--d) * 6px));transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.ssf-st.is-drag{transition:none}
.ssf:not(.is-in) .ssf-top>*,.ssf:not(.is-in) .ssf-tag,.ssf:not(.is-in) .ssf-line>*,.ssf:not(.is-in) .ssf-map,.ssf:not(.is-in) .ssf-note,.ssf:not(.is-in) .ssf-soc,.ssf:not(.is-in) .ssf-pill{opacity:0}
.ssf.is-in .ssf-top>*{animation:ssf-fall .8s cubic-bezier(.2,1.3,.3,1) both}
.ssf.is-in .ssf-top>:nth-child(2){animation-delay:.08s}.ssf.is-in .ssf-top>:nth-child(3){animation-delay:.16s}
.ssf.is-in .ssf-panel{animation:ssf-grow 1.1s cubic-bezier(.7,0,.2,1) both}
.ssf.is-in .ssf-tag{animation:ssf-pop .7s cubic-bezier(.2,1.7,.3,1) both;animation-delay:calc(.45s + var(--c) * .1s)}
.ssf.is-in .ssf-line>*{animation:ssf-rise .8s cubic-bezier(.2,.9,.2,1) both;animation-delay:calc(.55s + var(--c) * .1s + var(--i) * .07s)}
.ssf.is-in .ssf-map,.ssf.is-in .ssf-note{animation:ssf-fade .7s ease both;animation-delay:calc(.85s + var(--c) * .1s)}
.ssf.is-in .ssf-soc{animation:ssf-pop .6s cubic-bezier(.2,1.7,.3,1) both;animation-delay:calc(1s + var(--i) * .08s)}
.ssf.is-in .ssf-pill{animation:ssf-pop .6s cubic-bezier(.2,1.7,.3,1) both;animation-delay:var(--end)}
.ssf .ssf-wm path{stroke-dasharray:var(--l,3000px) calc(var(--l,3000px) + 8px);stroke-dashoffset:calc(var(--l,3000px) + 4px)}
.ssf:not(.is-in) .ssf-wm path{visibility:hidden}
.ssf.is-in .ssf-wm path{animation:ssf-write var(--dur) var(--at) cubic-bezier(.55,.1,.35,1) both}
.ssf:not(.is-in) .ssf-st-slap{opacity:0}
.ssf.is-in .ssf-st-slap{animation:ssf-slap .62s var(--at) cubic-bezier(.3,1.5,.4,1) both}
.ssf.is-in .ssf-ring{animation:ssf-ring .7s var(--at) cubic-bezier(.2,.8,.2,1) both}
.ssf-logo:hover path{animation:ssf-rewrite 1.1s cubic-bezier(.55,.1,.35,1)}
.ssf-logo path{stroke-dasharray:var(--l,3000px) calc(var(--l,3000px) + 8px)}
.ssf-st-btn:active .ssf-st-lift{transform:translateY(-6%) scale(1.1)}
}
@keyframes ssf-write{0%{stroke-dashoffset:calc(var(--l,3000px) + 4px);visibility:visible}100%{stroke-dashoffset:0;visibility:visible}}
@keyframes ssf-fall{from{opacity:0;transform:translateY(-14px) rotate(-6deg)}}
@keyframes ssf-grow{0%{clip-path:inset(30% 12% 0 12% round 80px);transform:translateY(40px)}100%{clip-path:inset(0 0 0 0 round 0);transform:none}}
@keyframes ssf-pop{0%{opacity:0;transform:scale(.4) rotate(-12deg)}100%{opacity:1;transform:none}}
@keyframes ssf-rise{from{opacity:1;transform:translateY(110%)}to{opacity:1;transform:none}}
@keyframes ssf-fade{from{opacity:0;transform:translateY(8px)}}
@keyframes ssf-slap{0%{opacity:0;transform:scale(2.1) rotate(24deg) translateY(-30%);filter:blur(1.5px)}55%{opacity:1;transform:scale(.9) rotate(-3deg);filter:none}78%{transform:scale(1.05) rotate(1deg)}100%{opacity:1;transform:none}}
@keyframes ssf-ring{0%{opacity:0;transform:scale(.3)}40%{opacity:.75}100%{opacity:0;transform:scale(1)}}
`;

const DEFAULT_CONFIG = {
  wordmark: "mega",
  smallWordmark: "mega ryse",
  homeHref: "/",
  navLabel: "courses",
  navHref: "/courses",
  chatHref: SITE_INFO.whatsappHref,
  chatLabel: "chat on whatsapp",
  quickLabel: "explore",
  quickLinks: [
    { title: "about us", href: "/about" },
    { title: "universities", href: "/universities" },
    { title: "courses", href: "/courses" },
    { title: "careers", href: "/careers" }
  ],
  officeLabel: "office",
  address: ["megaryse educntr", "bangalore, india"],
  mapLabel: "Book free counselling",
  mapHref: "/contact",
  contactLabel: "contact",
  email: SITE_INFO.email,
  copiedLabel: "copied, talk soon!",
  note: `*call us at ${SITE_INFO.phone} — or tap whatsapp for instant counselling.`,
  socials: [
    { kind: "linkedin", href: "https://www.linkedin.com/company/megaryse-educntr", label: "LinkedIn" },
    { kind: "instagram", href: "https://www.instagram.com/megaryse_edcntr/", label: "Instagram" },
    { kind: "whatsapp", href: SITE_INFO.whatsappHref, label: "WhatsApp" }
  ],
  stickers: [
    { kind: "books" },
    { kind: "pencil" },
    { kind: "gradcap" },
    { kind: "bulb" },
    { kind: "diploma" },
    { kind: "openbook" }
  ],
  credits: [
    { role: "brand", name: "MegaRyse EduCntr" },
    { role: "location", name: "Bangalore, India" },
    { role: "copyright", name: "© 2026 MegaRyse EduCntr" }
  ],
  height: "clamp(580px, 88svh, 860px)",
  wordmarkMaxHeight: "42svh",
  paper: "#f6f8fc",
  panel: "#2563eb",
  ink: "#0f172a",
  cream: "#ffffff",
  accent: "#facc15"
};

export function createStickerFooterMarkup() {
  const cfg = DEFAULT_CONFIG;
  const word = layoutScript(cfg.wordmark);
  const small = layoutScript(cfg.smallWordmark);
  const pad = STROKE / 2 + 0.8;
  const vbX = -2.4 - pad;
  const vbY = word.top - pad;
  const vbW = Math.max(word.width, 1) + 4.8 + pad * 2 - word.top * SLANT;
  const vbH = word.bottom + pad - vbY;
  const cutH = CUT - vbY;
  const smallVb = [-pad - 1, small.top - pad, Math.max(small.width, 1) + pad * 2 + 2 - small.top * SLANT, -small.top + pad * 2 + 1].map(round).join(" ");

  const spots = stickerSpots(word, cfg.stickers.length, 3);
  const drawDur = clamp(0.7 + word.width / 45, 1.1, 2.6);
  const writeAt = 1.05;
  const toPct = (s) => ({ x: clamp(((s.x - s.y * SLANT - vbX) / vbW) * 100, 10, 90), y: ((s.y - vbY) / vbH) * 100 });

  const items = cfg.stickers.map((spec, i) => {
    const o = typeof spec === "string" ? { kind: spec } : spec;
    const spot = spots[i] ?? { x: 0, y: 0, size: 11, rotate: 0, depth: 1 };
    const home = toPct(spot);
    const xf = clamp((home.x / 100) * vbW + vbX, 0, word.width) / Math.max(word.width, 1);
    return {
      i,
      kind: o.kind ?? "burst",
      text: o.text,
      label: o.label ?? LABELS[o.kind ?? "burst"],
      home,
      size: o.size ?? (spot.size / vbW) * 100,
      rotate: o.rotate ?? spot.rotate,
      depth: spot.depth,
      delay: writeAt + drawDur * Math.pow(xf, 0.92) + 0.08
    };
  });

  const endAt = writeAt + drawDur + word.extra.length * 0.16 + 0.5;
  const footerStyle = [
    `--ssf-paper:${cfg.paper}`,
    `--ssf-panel:${cfg.panel}`,
    `--ssf-ink:${cfg.ink}`,
    `--ssf-cream:${cfg.cream}`,
    `--ssf-accent:${cfg.accent}`,
    `--ssf-sans:var(--body)`,
    `--ssf-wmh:${cfg.wordmarkMaxHeight}`,
    `--ssf-ar:${round(vbW / cutH)}`,
    `min-height:${cfg.height}`
  ].join(";");

  const renderStickersHtml = () => items.map((s) => `
    <div
      class="ssf-st"
      data-sticker-index="${s.i}"
      data-home-x="${s.home.x}"
      data-home-y="${s.home.y}"
      style="left:${s.home.x}%;top:${s.home.y}%;width:max(${round(s.size)}cqw, 48px);z-index:${3 + s.i};--r:${s.rotate}deg;--d:${s.depth};--at:${round(s.delay)}s"
    >
      <button
        type="button"
        class="ssf-st-btn"
        aria-label="${s.label}. Drag, or use arrow keys, to move it. Escape puts it back."
      >
        <span class="ssf-st-slap">
          <span class="ssf-st-lift">${renderStickerSvg(s.kind, s.text, `ssfst${s.i}`)}</span>
        </span>
      </button>
      <span class="ssf-ring" aria-hidden="true"></span>
    </div>
  `).join("");

  const renderWordmarkSvg = () => `
    <svg class="ssf-wm" viewBox="${[vbX, vbY, vbW, vbH].map(round).join(" ")}" aria-hidden="true" focusable="false">
      <g transform="skewX(-9)">
        <path d="${word.main}" data-draw="" style="--dur:${drawDur}s;--at:${writeAt}s" />
        ${word.extra.map((d, k) => `<path d="${d}" data-draw="" style="--dur:.28s;--at:${round(writeAt + drawDur + k * 0.16)}s" />`).join("")}
      </g>
    </svg>
  `;

  return {
    renderWordmarkSvg,
    renderStickersHtml,
    html: `
      <footer class="ssf" id="mega-sticker-footer" style="${footerStyle}">
        <style>${STICKER_CSS}</style>

        <div class="ssf-top">
          <a class="ssf-nav" href="${cfg.homeHref}" data-route aria-label="MegaRyse EduCntr home">
            <img src="${SITE_INFO.assets.logo}" alt="MegaRyse EduCntr" loading="lazy" />
          </a>

          <a class="ssf-logo" href="${cfg.homeHref}" data-route aria-label="MegaRyse home">
            <svg viewBox="${smallVb}" aria-hidden="true" focusable="false">
              <path d="${small.main + small.extra.join("")}" data-draw="" transform="skewX(-9)" />
            </svg>
          </a>

          <a class="ssf-chat" href="${cfg.chatHref}" target="_blank" rel="noopener noreferrer" aria-label="${cfg.chatLabel}">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 2.6A9.4 9.4 0 0 0 3.9 16.8L2.7 21.3L7.3 20.1A9.4 9.4 0 1 0 12 2.6Z" fill="currentColor" />
              <path d="M8.6 7.6C9.2 7.2 9.7 7.4 10 8L10.6 9.5C10.8 10 10.5 10.4 10.1 10.8C10.8 12.2 11.8 13.2 13.2 13.9C13.6 13.5 14 13.2 14.5 13.4L16 14C16.6 14.3 16.8 14.8 16.4 15.4C15.7 16.4 14.6 16.8 13.4 16.3C10.6 15.2 8.8 13.4 7.7 10.6C7.2 9.4 7.6 8.3 8.6 7.6Z" fill="var(--ssf-paper)" />
            </svg>
          </a>
        </div>

        <div class="ssf-panel">
          <div class="ssf-cols" style="--ssf-n:3">
            <div class="ssf-col" style="--c:0">
              <h3 class="ssf-tag">${cfg.quickLabel}</h3>
              <ul class="ssf-big">
                ${cfg.quickLinks.map((item, i) => `
                  <li class="ssf-line" style="--i:${i}">
                    <a href="${item.href}" data-route>${item.title}</a>
                  </li>
                `).join("")}
              </ul>
            </div>

            <div class="ssf-col" style="--c:1">
              <h3 class="ssf-tag">${cfg.officeLabel}</h3>
              <address class="ssf-big" style="font-style:normal">
                ${cfg.address.map((line, i) => `
                  <span class="ssf-line" style="--i:${i}"><span>${line}</span></span>
                `).join("")}
              </address>
              <a class="ssf-map" href="${cfg.mapHref}" data-route>
                ${cfg.mapLabel}
                <svg viewBox="0 0 88 8" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path d="${SQUIGGLE}" data-draw="" />
                </svg>
              </a>
            </div>

            <div class="ssf-col" style="--c:2">
              <h3 class="ssf-tag">${cfg.contactLabel}</h3>
              <ul class="ssf-big">
                <li class="ssf-line" style="--i:0">
                  <button type="button" class="ssf-copy" id="ssf-copy-email" title="Copy email address">
                    <span class="ssf-addr">${cfg.email}</span>
                    <span class="ssf-done" aria-hidden="true">${cfg.copiedLabel}</span>
                  </button>
                </li>
                <li class="ssf-line" style="--i:1">
                  <a href="${cfg.chatHref}" target="_blank" rel="noopener noreferrer">
                    ${cfg.chatLabel}<span class="ssf-ast">*</span>
                  </a>
                </li>
              </ul>
              <p class="ssf-note">${cfg.note}</p>
              <ul class="ssf-socials">
                ${cfg.socials.map((s, i) => `
                  <li>
                    <a class="ssf-soc" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" style="--i:${i}">
                      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SOCIAL_ICONS[s.kind]}</svg>
                    </a>
                  </li>
                `).join("")}
              </ul>
              <span class="ssf-sr" role="status" id="ssf-copy-status"></span>
            </div>
          </div>

          <div class="ssf-stage">
            <div class="ssf-stage-in" id="ssf-stage-in" style="margin-bottom:${round(-((vbH - cutH) / vbW) * 100)}%">
              <button type="button" class="ssf-wm-btn" id="ssf-replay-btn" aria-label="Write mega again">
                ${renderWordmarkSvg()}
              </button>
              <div id="ssf-stickers-layer">${renderStickersHtml()}</div>
            </div>
          </div>

          <div class="ssf-credits" id="ssf-credits-box">
            <ul class="ssf-pop" id="ssf-credits-pop" hidden>
              ${cfg.credits.map((c) => `<li><b>${c.role}</b><strong>${c.name}</strong></li>`).join("")}
            </ul>
            <button type="button" class="ssf-pill" id="ssf-credits-btn" aria-expanded="false" style="--end:${round(endAt)}s">
              credits
            </button>
          </div>
        </div>
      </footer>
    `
  };
}

export function initStickerFooter(footerApi) {
  const root = document.querySelector("#mega-sticker-footer");
  if (!root) return;

  const stage = root.querySelector("#ssf-stage-in");
  const replayBtn = root.querySelector("#ssf-replay-btn");
  const stickersLayer = root.querySelector("#ssf-stickers-layer");
  const copyBtn = root.querySelector("#ssf-copy-email");
  const copyStatus = root.querySelector("#ssf-copy-status");
  const creditsBox = root.querySelector("#ssf-credits-box");
  const creditsPop = root.querySelector("#ssf-credits-pop");
  const creditsBtn = root.querySelector("#ssf-credits-btn");

  const stampStrokeLengths = () => {
    root.querySelectorAll("path[data-draw]").forEach((p) => {
      try {
        p.style.setProperty("--l", `${Math.ceil(p.getTotalLength()) + 1}px`);
      } catch {
        // ignore if hidden
      }
    });
  };
  stampStrokeLengths();

  // Play storyboard when scrolled into view
  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        root.classList.add("is-in");
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(root);
  } else {
    root.classList.add("is-in");
  }

  // Scroll-linked panel scale & radius
  let raf = 0;
  const updateScroll = () => {
    raf = 0;
    const r = root.getBoundingClientRect();
    const vh = document.documentElement.clientHeight || r.height;
    const span = Math.min(r.height, vh) || 1;
    const p = clamp((vh - r.top) / span, 0, 1);
    root.style.setProperty("--ssf-sp", (1 - Math.pow(1 - p, 2)).toFixed(4));
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(updateScroll);
  };
  updateScroll();
  window.addEventListener("scroll", onScroll, { passive: true, capture: true });
  window.addEventListener("resize", onScroll);

  // Mouse parallax
  root.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = root.getBoundingClientRect();
    if (!r.width || !r.height) return;
    root.style.setProperty("--ssf-px", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    root.style.setProperty("--ssf-py", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
  });
  root.addEventListener("pointerleave", () => {
    root.style.setProperty("--ssf-px", "0");
    root.style.setProperty("--ssf-py", "0");
  });

  // Copy email
  let copyTimer = 0;
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      copyBtn.classList.add("is-copied");
      if (copyStatus) copyStatus.textContent = "Email address copied";
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        if (copyStatus) copyStatus.textContent = "";
      }, 2200);
    } catch {
      window.location.href = `mailto:${SITE_INFO.email}`;
    }
  });

  // Credits popover
  creditsBtn?.addEventListener("click", () => {
    const isOpen = creditsPop && !creditsPop.hidden;
    if (creditsPop) creditsPop.hidden = isOpen;
    creditsBtn.setAttribute("aria-expanded", String(!isOpen));
  });
  document.addEventListener("pointerdown", (e) => {
    if (creditsPop && !creditsPop.hidden && !creditsBox?.contains(e.target)) {
      creditsPop.hidden = true;
      creditsBtn?.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && creditsPop && !creditsPop.hidden) {
      creditsPop.hidden = true;
      creditsBtn?.setAttribute("aria-expanded", "false");
    }
  });

  // Sticker drag, throw tilt, double-click home, keyboard arrows
  const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const slapFrames = [
    { transform: "scale(1.14)" },
    { transform: "scale(.93,1.04)", offset: 0.4 },
    { transform: "scale(1.02,.98)", offset: 0.7 },
    { transform: "none" }
  ];
  const shakeFrames = [
    { transform: "none" },
    { transform: "rotate(-14deg) scale(1.1)", offset: 0.3 },
    { transform: "rotate(9deg)", offset: 0.6 },
    { transform: "none" }
  ];
  const wiggle = (el, frames, duration) => {
    if (!reduced()) el?.animate?.(frames, { duration, easing: "cubic-bezier(.3,1.4,.4,1)" });
  };

  let topZ = 10;
  function bindStickers() {
    let drag = null;
    stickersLayer?.querySelectorAll(".ssf-st").forEach((host) => {
      const btn = host.querySelector(".ssf-st-btn");
      if (!btn) return;

      const sendHome = () => {
        host.style.left = `${host.dataset.homeX}%`;
        host.style.top = `${host.dataset.homeY}%`;
        wiggle(btn.querySelector(".ssf-st-lift"), slapFrames, 420);
      };

      btn.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || !stage) return;
        const r = stage.getBoundingClientRect();
        btn.setPointerCapture(e.pointerId);
        topZ += 1;
        host.style.zIndex = String(topZ);
        drag = {
          id: e.pointerId,
          sx: parseFloat(host.style.left),
          sy: parseFloat(host.style.top),
          px: e.clientX,
          py: e.clientY,
          lx: e.clientX,
          t: performance.now(),
          tilt: 0,
          w: r.width,
          h: r.height,
          went: false
        };
      });

      btn.addEventListener("pointermove", (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        const dx = e.clientX - drag.px;
        const dy = e.clientY - drag.py;
        if (!drag.went && Math.hypot(dx, dy) < 4) return;
        if (!drag.went) host.classList.add("is-drag");
        drag.went = true;
        const x = clamp(drag.sx + (dx / drag.w) * 100, 1, 99);
        const y = clamp(drag.sy + (dy / drag.h) * 100, -70, 96);
        host.style.left = `${x}%`;
        host.style.top = `${y}%`;
        const now = performance.now();
        const v = (e.clientX - drag.lx) / Math.max(1, now - drag.t);
        drag.tilt = drag.tilt * 0.75 + clamp(v * 22, -24, 24) * 0.25;
        drag.lx = e.clientX;
        drag.t = now;
        host.style.setProperty("--tilt", `${drag.tilt.toFixed(2)}deg`);
      });

      const endDrag = (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        const went = drag.went;
        drag = null;
        host.classList.remove("is-drag");
        host.style.setProperty("--tilt", "0deg");
        const lift = btn.querySelector(".ssf-st-lift");
        wiggle(lift, went ? slapFrames : shakeFrames, went ? 420 : 520);
      };

      btn.addEventListener("pointerup", endDrag);
      btn.addEventListener("pointercancel", endDrag);
      btn.addEventListener("dblclick", sendHome);
      btn.addEventListener("keydown", (e) => {
        const step = e.shiftKey ? 6 : 2;
        const curX = parseFloat(host.style.left);
        const curY = parseFloat(host.style.top);
        const go = {
          ArrowLeft: [-step, 0],
          ArrowRight: [step, 0],
          ArrowUp: [0, -step],
          ArrowDown: [0, step]
        };
        if (go[e.key]) {
          e.preventDefault();
          topZ += 1;
          host.style.zIndex = String(topZ);
          host.style.left = `${clamp(curX + go[e.key][0], 1, 99)}%`;
          host.style.top = `${clamp(curY + go[e.key][1], -70, 96)}%`;
        } else if (e.key === "Home" || e.key === "Escape") {
          e.preventDefault();
          sendHome();
        }
      });
    });
  }

  bindStickers();

  // Click giant wordmark to replay draw-in & sticker slap
  replayBtn?.addEventListener("click", () => {
    if (!replayBtn || !stickersLayer) return;
    root.classList.remove("is-in");
    replayBtn.innerHTML = footerApi.renderWordmarkSvg();
    stickersLayer.innerHTML = footerApi.renderStickersHtml();
    stampStrokeLengths();
    void root.offsetWidth;
    root.classList.add("is-in");
    bindStickers();
  });
}
