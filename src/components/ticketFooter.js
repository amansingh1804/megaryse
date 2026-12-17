import { SITE_INFO } from "../data/megaryseData.js";

/**
 * Ticket Stub Footer — vanilla JS implementation adapted for MegaRyse EduCntr.
 * Matches site typography (Space Grotesk display + DM Sans body) and
 * Midnight Navy / Electric Royal Blue / Luminous Gold palette (zero orange/green).
 */

function clamp01(v) {
  return v > 0 ? (v > 1 ? 1 : v) : 0;
}

function smoothstep(edge0, edge1, x) {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function formatCount(n, sep = ",") {
  const v = Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

function chamfer(tl, tr, br, bl) {
  return (
    "polygon(" +
    [
      tl + "px 0",
      "calc(100% - " + tr + "px) 0",
      "100% " + tr + "px",
      "100% calc(100% - " + br + "px)",
      "calc(100% - " + br + "px) 100%",
      bl + "px 100%",
      "0 calc(100% - " + bl + "px)",
      "0 " + tl + "px"
    ].join(", ") +
    ")"
  );
}

const TYPE = { type: 55, hold: 2600, erase: 22, gap: 420 };

function typeFrame(phrases, ms, k = TYPE) {
  const list = phrases.filter((p) => p.length > 0);
  if (!list.length) return { index: 0, text: "", phase: "gap" };
  const spans = list.map((p) => p.length * k.type + k.hold + p.length * k.erase + k.gap);
  const total = spans.reduce((a, b) => a + b, 0);
  let t = Number.isFinite(ms) && total > 0 ? ((ms % total) + total) % total : 0;
  let i = 0;
  while (i < list.length - 1 && t >= spans[i]) t -= spans[i++];
  const p = list[i];
  const typing = p.length * k.type;
  if (t < typing) return { index: i, text: p.slice(0, Math.floor(t / k.type) + 1), phase: "type" };
  t -= typing;
  if (t < k.hold) return { index: i, text: p, phase: "hold" };
  t -= k.hold;
  const erasing = p.length * k.erase;
  if (t < erasing) return { index: i, text: p.slice(0, p.length - Math.floor(t / k.erase)), phase: "erase" };
  return { index: i, text: "", phase: "gap" };
}

function hashInt(n) {
  let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

const NOISE = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=/<>";

function scramble(text, p, tick) {
  if (!(p < 1)) return text;
  const n = text.length;
  let out = "";
  for (let i = 0; i < n; i++) {
    const ch = text[i];
    if (/\s/.test(ch) || p * 1.3 - 0.3 > i / n) out += ch;
    else out += NOISE[Math.floor(hashInt(i * 131 + tick * 7919) * NOISE.length)];
  }
  return out;
}

function coverage(x, y, w, h, s) {
  const ny = y / h;
  let c = 1 - smoothstep(s.fade, 1.04, ny) * s.depth;
  if (s.wave) c += s.wave * Math.sin((x / w) * 11 + s.time * 1.3 + ny * 4) * smoothstep(s.fade - 0.1, 1, ny);
  if (s.lens > 0) {
    const dx = x - s.lensX;
    const dy = y - s.lensY;
    c *= 1 - s.lens * Math.exp(-(dx * dx + dy * dy) / (s.lensR * s.lensR));
  }
  for (const g of s.rings) {
    const d = Math.hypot(x - g.x, y - g.y) - g.r;
    c *= 1 - g.a * Math.exp(-(d * d) / (s.ringW * s.ringW));
  }
  c *= clamp01(s.reveal * 1.6 - (x / w) * 0.6);
  return clamp01(c);
}

function dotRadius(c, cell) {
  return cell * 0.66 * Math.sqrt(clamp01(c));
}

function project(theta, lon, tilt, roll) {
  const x0 = Math.cos(theta) * Math.sin(lon);
  const y0 = Math.sin(theta);
  const z0 = Math.cos(theta) * Math.cos(lon);
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const y1 = y0 * ct - z0 * st;
  const z1 = y0 * st + z0 * ct;
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  return [x0 * cr - y1 * sr, x0 * sr + y1 * cr, z1];
}

function meridianPath(lon, tilt, roll, cx, cy, r, steps = 96) {
  let d = "";
  let pen = false;
  for (let i = 0; i <= steps; i++) {
    const [x, y, z] = project((i / steps) * Math.PI * 2, lon, tilt, roll);
    if (z < 0) {
      pen = false;
      continue;
    }
    d += (pen ? "L" : "M") + (cx + r * x).toFixed(1) + " " + (cy - r * y).toFixed(1);
    pen = true;
  }
  return d;
}

const MAX_CAP = 0.22;

function fitWord(ink100, asc100, w, maxH, letters) {
  if (!(ink100 > 0) || !(w > 0)) return { size: 0, extra: 0 };
  let size = (100 * w) / ink100;
  let extra = 0;
  if (asc100 > 0 && maxH > 0 && (asc100 * size) / 100 > maxH) {
    size = (100 * maxH) / asc100;
    if (letters > 1) extra = (w - (ink100 * size) / 100) / (letters - 1);
  }
  return { size, extra };
}

function nextTick(rate, rand = Math.random) {
  const delay = 650 + rand() * 1100;
  const mean = Number.isFinite(rate) && rate > 0 ? (rate * delay) / 1000 : 0;
  return { delay, add: mean > 0 ? Math.max(1, Math.round(mean * (0.4 + rand() * 1.2))) : 0 };
}

const TICKET_CSS = `
.tsf{position:relative;container-type:inline-size;background:var(--tsf-bg);color:var(--tsf-ink);font-family:var(--tsf-sans);overflow:clip;isolation:isolate;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.tsf *,.tsf *::before,.tsf *::after{box-sizing:border-box}
:where(.tsf) a{color:inherit;text-decoration:none}
:where(.tsf) button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
:where(.tsf) :focus-visible{outline:1.5px solid var(--tsf-hi);outline-offset:3px}
.tsf-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.tsf-grid{--rail:clamp(16px,2.5cqw,36px);--nav:clamp(124px,13cqw,184px);--line:color-mix(in srgb,var(--tsf-ink) 12%,transparent);--oline:color-mix(in srgb,var(--tsf-aink) 18%,transparent);--pad:clamp(14px,2.25cqw,30px);position:relative;display:grid;grid-template-columns:var(--rail) var(--nav) var(--rail) minmax(0,1fr) var(--rail) minmax(0,1fr) var(--rail);grid-template-rows:clamp(32px,4.6cqw,68px) auto var(--rail) auto clamp(14px,1.7cqw,24px) auto}
.tsf-vl{grid-row:1/-1;justify-self:start;width:0;border-left:1px solid var(--line);pointer-events:none}
.tsf-hl{grid-column:1/-1;align-self:start;height:0;border-top:1px solid var(--line);pointer-events:none}
.tsf-nav{grid-column:2;grid-row:2;position:relative}
.tsf-nav ol{list-style:none;margin:0;padding:0;position:relative}
.tsf-nav li{border-bottom:1px solid var(--line)}
.tsf-nav-item{position:relative;display:flex;align-items:center;gap:clamp(8px,1cqw,14px);width:100%;height:clamp(26px,2.5cqw,34px);padding:0 6px;font-size:clamp(11px,.95cqw,13px);font-weight:500;letter-spacing:.01em;color:color-mix(in srgb,var(--tsf-ink) 88%,transparent);transition:color .25s,background-color .25s,padding .35s cubic-bezier(.2,.8,.2,1)}
.tsf-nav-item span:first-child{color:var(--tsf-muted);font-variant-numeric:tabular-nums;font-weight:700;transition:color .25s}
.tsf-nav-item:hover{background:color-mix(in srgb,var(--tsf-ink) 5%,transparent);padding-left:12px}
.tsf-nav-item:hover span:first-child,.tsf-nav-item[aria-current="true"] span:first-child{color:var(--tsf-hi)}
.tsf-nav-item[aria-current="true"]{color:var(--tsf-ink);padding-left:12px}
.tsf-nav-bar{position:absolute;left:-1px;top:0;width:2px;height:clamp(26px,2.5cqw,34px);background:var(--tsf-hi);transform:translateY(calc(var(--i) * (100% + 1px)));transition:transform .45s cubic-bezier(.7,0,.2,1);pointer-events:none}
.tsf-hero{grid-column:4;grid-row:2;display:flex;flex-direction:column;min-width:0;padding-bottom:clamp(20px,2.4cqw,30px)}
.tsf-hero>:not(.tsf-eyebrow){margin-left:var(--pad);margin-right:var(--pad)}
.tsf-eyebrow{display:flex;align-items:center;gap:12px;padding-left:6px;height:clamp(26px,2.5cqw,32px);border-bottom:1px solid color-mix(in srgb,var(--tsf-ink) 35%,transparent);font-family:var(--tsf-mono);font-size:clamp(10.5px,.98cqw,13px);white-space:nowrap}
.tsf-eyebrow svg{flex:none;width:12px;height:12px;max-width:none;color:var(--tsf-hi)}
.tsf-type{min-width:0;overflow:hidden;text-overflow:clip}
.tsf-caret{display:inline-block;width:.55em;height:1.05em;margin-left:2px;vertical-align:-.18em;background:var(--tsf-hi);animation:tsf-blink 1s steps(1) infinite}
.tsf-dots{flex:1;min-width:24px;height:10px;opacity:.6;background-image:radial-gradient(circle,var(--dot,var(--tsf-ink)) .85px,transparent 1.25px);background-size:6px 5px;background-position:0 0;-webkit-mask-image:linear-gradient(90deg,#000 0,#000 35%,rgba(0,0,0,.25) 50%,#000 65%,#000 100%);mask-image:linear-gradient(90deg,#000 0,#000 35%,rgba(0,0,0,.25) 50%,#000 65%,#000 100%);-webkit-mask-size:200% 100%;mask-size:200% 100%;animation:tsf-march 3.6s linear infinite}
.tsf-h{margin:clamp(26px,4.2cqw,56px) 0 0;font-family:var(--tsf-display);font-weight:700;font-size:clamp(30px,3.6cqw,54px);line-height:1.02;letter-spacing:-.06em;color:var(--tsf-ink)}
.tsf-h>span{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.tsf-h>span>span{display:block;transform:translateY(0);transition:transform .9s cubic-bezier(.2,.8,.2,1)}
.tsf[data-seen='0'] .tsf-h>span>span{transform:translateY(110%)}
.tsf-p{margin:clamp(16px,2cqw,26px) 0 0;max-width:34em;font-size:clamp(13px,1.15cqw,15.5px);line-height:1.62;color:var(--tsf-muted)}
.tsf-cta{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:clamp(24px,5.5cqw,76px);height:clamp(44px,4.2cqw,54px);max-width:440px;background:var(--tsf-ink);color:var(--tsf-bg);font-family:var(--tsf-display);font-weight:700;font-size:clamp(12px,1.08cqw,14px);letter-spacing:.01em;text-transform:uppercase;overflow:hidden;transition:transform .2s,color .3s}
.tsf-cta::before{content:'';position:absolute;inset:0;background:var(--tsf-accent);transform:scaleX(0);transform-origin:left;transition:transform .55s cubic-bezier(.7,0,.2,1)}
.tsf-cta:hover::before,.tsf-cta:focus-visible::before{transform:scaleX(1)}
.tsf-cta:hover,.tsf-cta:focus-visible{color:var(--tsf-aink)}
.tsf-cta:active{transform:translateY(1px)}
.tsf-cta>span{position:relative}
.tsf-cta svg{position:relative;width:14px;height:14px;max-width:none;opacity:0;transform:translateX(-10px);transition:opacity .3s,transform .45s cubic-bezier(.2,.8,.2,1)}
.tsf-cta:hover svg,.tsf-cta:focus-visible svg{opacity:1;transform:none}
.tsf-side{grid-column:6;grid-row:2;display:flex;flex-direction:column;min-width:0}
.tsf-orbit{position:relative;height:clamp(96px,11.4cqw,160px);border-bottom:1px solid var(--line);cursor:grab;touch-action:pan-y;overflow:hidden}
.tsf-orbit:active{cursor:grabbing}
.tsf-orbit::before,.tsf-orbit::after{content:'';position:absolute;top:0;bottom:0;width:14%;background-image:radial-gradient(circle,color-mix(in srgb,var(--tsf-ink) 45%,transparent) .7px,transparent 1.1px);background-size:4px 4px;pointer-events:none}
.tsf-orbit::before{left:0;-webkit-mask-image:linear-gradient(90deg,#000,transparent);mask-image:linear-gradient(90deg,#000,transparent)}
.tsf-orbit::after{right:0;-webkit-mask-image:linear-gradient(270deg,#000,transparent);mask-image:linear-gradient(270deg,#000,transparent)}
.tsf-orbit svg{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;display:block}
.tsf-links{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:24px;padding:clamp(22px,2.6cqw,36px) clamp(12px,2.3cqw,32px) clamp(20px,2.4cqw,30px)}
.tsf-links h3{margin:0 0 clamp(14px,1.8cqw,24px);font-family:var(--tsf-display);font-weight:700;font-size:clamp(20px,2.1cqw,28px);letter-spacing:-.05em;color:var(--tsf-ink)}
.tsf-links ul{list-style:none;margin:0;padding:0;display:grid;gap:clamp(5px,.6cqw,9px)}
.tsf-link{position:relative;display:inline-flex;align-items:center;font-size:clamp(13px,1.15cqw,15.5px);line-height:1.45;color:var(--tsf-muted);transition:color .25s,transform .35s cubic-bezier(.2,.8,.2,1)}
.tsf-link::before{content:'';position:absolute;left:-12px;top:50%;width:5px;height:5px;margin-top:-2.5px;background:var(--tsf-hi);transform:rotate(45deg) scale(0);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.tsf-link::after{content:'';position:absolute;left:0;right:0;bottom:-2px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .4s cubic-bezier(.7,0,.2,1)}
.tsf-link:hover,.tsf-link:focus-visible{color:var(--tsf-ink);transform:translateX(12px)}
.tsf-link:hover::before,.tsf-link:focus-visible::before{transform:rotate(45deg) scale(1)}
.tsf-link:hover::after,.tsf-link:focus-visible::after{transform:scaleX(1);transform-origin:left}
.tsf-ticket{grid-column:2/7;grid-row:4;position:relative;z-index:1;display:grid;grid-template-columns:var(--nav) minmax(0,1fr);color:var(--tsf-aink)}
.tsf-stub{position:relative;display:flex;align-items:center;justify-content:center;background-color:var(--tsf-deep);background-image:repeating-linear-gradient(135deg,color-mix(in srgb,var(--tsf-aink) 10%,transparent) 0 1px,transparent 1px 5px);transition:transform .35s cubic-bezier(.2,.8,.2,1),filter .3s;transform-origin:100% 100%}
.tsf-stub::after{content:'';position:absolute;right:0;top:14px;bottom:14px;width:1px;background-image:linear-gradient(to bottom,color-mix(in srgb,var(--tsf-aink) 45%,transparent) 50%,transparent 50%);background-size:1px 7px}
.tsf-stub:hover{transform:rotate(-1.4deg) translateY(-2px);filter:brightness(1.08)}
.tsf-stub:active{transform:rotate(-3deg) translateY(3px)}
.tsf-stub svg{width:clamp(30px,4.2cqw,54px);height:clamp(30px,4.2cqw,54px);max-width:none;color:var(--tsf-hi);transition:transform .7s cubic-bezier(.3,1.5,.4,1)}
.tsf-stub-tip{position:absolute;left:0;right:0;bottom:12px;text-align:center;font-family:var(--tsf-mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;opacity:0;transform:translateY(4px);transition:opacity .3s,transform .3s}
.tsf-stub:hover .tsf-stub-tip,.tsf-stub:focus-visible .tsf-stub-tip{opacity:.8;transform:none}
.tsf-main{position:relative;display:grid;grid-template-columns:var(--rail) minmax(0,1fr) var(--rail) minmax(0,1fr);background:var(--tsf-accent);min-width:0}
.tsf-stats{grid-column:2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;padding:clamp(18px,2.4cqw,32px) 0 clamp(18px,2.3cqw,30px) clamp(12px,2.3cqw,28px)}
.tsf-stat{display:flex;flex-direction:column;gap:4px;min-width:0}
.tsf-stat-v{display:flex;align-items:center;gap:10px;font-family:var(--tsf-display);font-weight:700;font-size:clamp(20px,2.1cqw,30px);line-height:1.1;letter-spacing:-.05em;font-variant-numeric:tabular-nums;white-space:nowrap}
.tsf-stat-c{font-size:clamp(11.5px,1.08cqw,14px);color:color-mix(in srgb,var(--tsf-aink) 78%,transparent)}
.tsf-status{display:flex;flex-direction:column;gap:4px;border-radius:2px}
.tsf-pulse{position:relative;flex:none;width:8px;height:8px;background:var(--tsf-hi);transform:rotate(45deg)}
.tsf-pulse::after{content:'';position:absolute;inset:-3px;border:1px solid var(--tsf-hi);animation:tsf-ping 1.8s cubic-bezier(0,0,.2,1) infinite}
.tsf-status[aria-pressed='false'] .tsf-pulse{background:transparent;border:1px solid var(--tsf-aink)}
.tsf-status[aria-pressed='false'] .tsf-pulse::after{display:none}
.tsf-status:hover .tsf-stat-c{color:var(--tsf-aink)}
.tsf-status-hint{font-family:var(--tsf-mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.75;transition:opacity .25s}
.tsf-gutcell{grid-column:3;border-left:1px solid var(--oline);border-right:1px solid var(--oline)}
.tsf-blurb{grid-column:4;position:relative;margin:0;padding:clamp(18px,2.4cqw,32px) clamp(12px,2.3cqw,28px) clamp(18px,2.3cqw,30px);font-family:var(--tsf-mono);font-size:clamp(11px,1.02cqw,13px);line-height:1.5;text-align:justify;hyphens:none;color:color-mix(in srgb,var(--tsf-aink) 92%,transparent)}
.tsf-word{grid-column:2/-1;position:relative;border-top:1px solid var(--oline);cursor:crosshair;touch-action:pan-y}
.tsf-word canvas{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;display:block}
.tsf-odo{display:inline-flex}
.tsf-odo-d{display:inline-block;height:1.1em;overflow:hidden}
.tsf-odo-s{display:flex;flex-direction:column;transition:transform .7s cubic-bezier(.2,.9,.25,1)}
.tsf-odo-s span{display:block;height:1.1em;line-height:1.1em}
.tsf-bump{animation:tsf-bump .5s cubic-bezier(.2,.8,.2,1)}
.tsf-foot{grid-column:1/-1;grid-row:6;display:grid;grid-template-columns:var(--rail) var(--nav) var(--rail) minmax(0,1fr) var(--rail) minmax(0,1fr) var(--rail);align-items:center;min-height:clamp(52px,6cqw,76px);font-size:clamp(11px,.98cqw,13px)}
.tsf-copy{grid-column:2/4;padding-left:0;color:color-mix(in srgb,var(--tsf-ink) 88%,transparent);white-space:nowrap}
.tsf-foot .tsf-dots{--dot:var(--tsf-muted)}
.tsf-foot-l{grid-column:4;display:flex;padding-right:42%}
.tsf-foot-r{grid-column:6;display:flex;align-items:center;gap:clamp(14px,2.4cqw,30px);white-space:nowrap}
.tsf-foot-r>span{color:var(--tsf-muted)}
.tsf-foot-r a{position:relative;color:color-mix(in srgb,var(--tsf-ink) 88%,transparent);transition:color .2s}
.tsf-foot-r a:hover{color:var(--tsf-hi)}
.tsf-top{grid-column:7;justify-self:center;width:16px;height:16px;display:grid;place-items:center;color:var(--tsf-hi);transition:transform .6s cubic-bezier(.3,1.5,.4,1)}
.tsf-top svg{width:14px;height:14px;max-width:none}
.tsf-top:hover{transform:rotate(-90deg) scale(1.25)}
@keyframes tsf-blink{50%{opacity:0}}
@keyframes tsf-march{from{-webkit-mask-position:0 0;mask-position:0 0}to{-webkit-mask-position:-200% 0;mask-position:-200% 0}}
@keyframes tsf-ping{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.9);opacity:0}}
@keyframes tsf-bump{0%{transform:translateY(0)}35%{transform:translateY(-3px)}100%{transform:translateY(0)}}
@container (max-width: 860px){
  .tsf-grid{grid-template-columns:var(--rail) minmax(0,1fr) var(--rail);grid-template-rows:none;row-gap:0;padding-top:20px}
  .tsf-vl,.tsf-hl{display:none}
  .tsf-nav,.tsf-hero,.tsf-side,.tsf-ticket{grid-column:2;grid-row:auto}
  .tsf-nav{overflow-x:auto;scrollbar-width:none;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
  .tsf-nav ol{display:flex}
  .tsf-nav li{border-bottom:0;border-right:1px solid var(--line);flex:none}
  .tsf-nav-item{padding:0 12px;white-space:nowrap}
  .tsf-nav-item:hover,.tsf-nav-item[aria-current="true"]{padding-left:12px}
  .tsf-nav-bar{display:none}
  .tsf-nav-item[aria-current="true"]{box-shadow:inset 0 -2px var(--tsf-hi)}
  .tsf-hero{padding-top:26px;padding-bottom:34px}
  .tsf-hero>:not(.tsf-eyebrow){margin-left:0;margin-right:0}
  .tsf-side{border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:24px}
  .tsf-links{padding-left:6px;padding-right:6px}
  .tsf-ticket{grid-template-columns:clamp(48px,13cqw,72px) minmax(0,1fr)}
  .tsf-stub-tip{display:none}
  .tsf-main{grid-template-columns:minmax(0,1fr)}
  .tsf-stats,.tsf-blurb,.tsf-word{grid-column:1}
  .tsf-stats{padding-left:16px;padding-right:16px}
  .tsf-gutcell{display:none}
  .tsf-blurb{border-top:1px solid var(--oline);padding-left:16px;padding-right:16px;text-align:left}
  .tsf-foot{grid-column:1/-1;grid-row:auto;display:flex;flex-wrap:wrap;gap:12px 20px;padding:20px var(--rail)}
  .tsf-foot-l{display:none}
  .tsf-foot-r{flex:1;flex-wrap:wrap;gap:12px 20px}
  .tsf-foot-r .tsf-dots{display:none}
}
@container (max-width: 480px){
  .tsf-stats{grid-template-columns:minmax(0,1fr);gap:14px}
}
@media (prefers-reduced-motion: reduce){
  .tsf-dots,.tsf-caret,.tsf-pulse::after,.tsf-bump{animation:none}
  .tsf-h>span>span,.tsf-odo-s,.tsf-stub,.tsf-stub svg,.tsf-cta::before,.tsf-nav-bar,.tsf-link,.tsf-top{transition:none}
}
`;

const CONFIG = {
  brand: "MegaRyse",
  wordmark: "megaryse",
  company: "MegaRyse EduCntr",
  year: 2026,
  sections: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Universities", href: "/universities" },
    { label: "Courses", href: "/courses" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" }
  ],
  eyebrow: [
    "UGC-entitled online degrees · 7 partner universities",
    "Free 1-on-1 career counselling & 0% EMI options",
    "Admissions open for 2026 academic batches"
  ],
  headline: ["Upgrade your degree.", "Accelerate your career."],
  description:
    "Compare UGC-approved online MBA, MCA, BBA, and BCA programs across India's top NAAC A+ universities—with dedicated admission support from MegaRyse EduCntr.",
  ctaLabel: "Book Free Consultation",
  linkGroups: [
    {
      title: "Explore",
      links: [
        { label: "Online MBA", href: "/courses?category=pg", isRoute: true },
        { label: "Online MCA", href: "/courses?category=pg", isRoute: true },
        { label: "Online BBA", href: "/courses?category=ug", isRoute: true },
        { label: "Online BCA", href: "/courses?category=ug", isRoute: true },
        { label: "All Programs", href: "/courses", isRoute: true },
        { label: "Universities", href: "/universities", isRoute: true }
      ]
    },
    {
      title: "Connect",
      links: [
        { label: "Instagram", href: "https://www.instagram.com/megaryse_edcntr/" },
        { label: "LinkedIn", href: "https://www.linkedin.com/company/megaryse-educntr" },
        { label: "WhatsApp", href: SITE_INFO.whatsappHref },
        { label: SITE_INFO.phone, href: SITE_INFO.phoneHref },
        { label: SITE_INFO.email, href: `mailto:${SITE_INFO.email}` },
        { label: "Counselling Desk", href: "/contact", isRoute: true }
      ]
    }
  ],
  statusLabels: ["Admissions Open", "Batch Alert"],
  statusCaption: "Counselling Desk",
  count: 10482,
  countLabel: "Professionals Upskilled",
  rate: 0.7,
  blurb:
    "MegaRyse EduCntr partners with NMIMS, Amity, Manipal, Jain, LPU, D.Y. Patil, and Uttaranchal University to deliver transparent program comparisons, scholarship guidance, and zero-cost EMI counselling.",
  legal: [
    { label: "Bangalore, India" },
    { label: "All Courses", href: "/courses", isRoute: true },
    { label: "Contact", href: "/contact", isRoute: true }
  ],
  background: "#0b1120",
  ink: "#f1f5f9",
  muted: "#94a3b8",
  accent: "#2563eb",
  accentDeep: "#1d4ed8",
  accentInk: "#ffffff",
  highlight: "#facc15"
};

function renderMarkSvg(style = "") {
  return `<svg viewBox="0 0 48 48"${style ? ` style="${style}"` : ""} aria-hidden="true" focusable="false"><path fill-rule="evenodd" fill="currentColor" d="M24 1.5 46.5 24 24 46.5 1.5 24Z M19.5 15.5 32 24 19.5 32.5Z" /></svg>`;
}

function renderOdometerHtml(value) {
  const s = formatCount(value);
  const digits = "0123456789"
    .split("")
    .map((d) => `<span>${d}</span>`)
    .join("");
  return s
    .split("")
    .map((ch, idx) =>
      /\d/.test(ch)
        ? `<span class="tsf-odo-d" data-col="${s.length - idx}"><span class="tsf-odo-s" style="transform:translateY(${-Number(ch) * 10}%)">${digits}</span></span>`
        : `<span data-sep="${s.length - idx}">${ch}</span>`
    )
    .join("");
}

export function createTicketFooterMarkup() {
  const cfg = CONFIG;
  const MERIDIANS = 12;

  const vars = [
    `--tsf-bg:${cfg.background}`,
    `--tsf-ink:${cfg.ink}`,
    `--tsf-muted:${cfg.muted}`,
    `--tsf-accent:${cfg.accent}`,
    `--tsf-deep:${cfg.accentDeep}`,
    `--tsf-aink:${cfg.accentInk}`,
    `--tsf-hi:${cfg.highlight}`,
    `--tsf-display:var(--display)`,
    `--tsf-sans:var(--body)`,
    `--tsf-mono:"JetBrains Mono","IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace`
  ].join(";");

  const html = `
    <section class="tsf" id="mega-ticket-footer" style="${vars}" data-seen="0" aria-label="${cfg.brand} Footer">
      <style>${TICKET_CSS}</style>
      <div class="tsf-grid">
        ${[2, 3, 4, 5, 6, 7].map((c) => `<span class="tsf-vl" style="grid-column:${c}" aria-hidden="true"></span>`).join("")}
        ${[2, 3, 4, 5, 6].map((r) => `<span class="tsf-hl" style="grid-row:${r}" aria-hidden="true"></span>`).join("")}

        <nav class="tsf-nav" aria-label="Footer Sections">
          <ol>
            ${cfg.sections
              .map(
                (s, i) => `
              <li>
                <a href="${s.href}" data-route="${s.href}" class="tsf-nav-item" data-tsf-nav-idx="${i}" ${i === 0 ? 'aria-current="true"' : ""}>
                  <span>${String(i + 1).padStart(2, "0")}</span>
                  <span>${s.label}</span>
                </a>
              </li>
            `
              )
              .join("")}
          </ol>
          <span class="tsf-nav-bar" style="--i:0" aria-hidden="true"></span>
        </nav>

        <div class="tsf-hero">
          <div class="tsf-eyebrow">
            <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <path d="M6 1 11 6 6 11 1 6Z" fill="none" stroke="currentColor" stroke-width="1.3" />
            </svg>
            <span class="tsf-sr">${cfg.eyebrow[0]}</span>
            <span class="tsf-type" aria-hidden="true"><span data-tsf-type-text></span><span class="tsf-caret"></span></span>
            <span class="tsf-dots" aria-hidden="true"></span>
          </div>

          <h2 class="tsf-h">
            ${cfg.headline
              .map(
                (line, i) => `
              <span><span style="transition-delay:${0.12 + i * 0.1}s">${line}</span></span>
            `
              )
              .join("")}
          </h2>

          <p class="tsf-p">${cfg.description}</p>

          <button
            type="button"
            class="tsf-cta"
            data-open-enquire
            data-tsf-cta
            style="clip-path:${chamfer(0, 0, 12, 0)}"
          >
            <span>${cfg.ctaLabel}</span>
            <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
              <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6" />
            </svg>
          </button>
        </div>

        <div class="tsf-side">
          <div class="tsf-orbit" data-tsf-orbit aria-hidden="true">
            <svg data-tsf-orbit-svg preserveAspectRatio="none" focusable="false">
              ${Array.from(
                { length: MERIDIANS },
                (_, k) =>
                  `<path data-tsf-meridian="${k}" fill="none" stroke="var(--tsf-ink)" stroke-opacity="0.72" stroke-width="1" vector-effect="non-scaling-stroke" />`
              ).join("")}
              ${Array.from(
                { length: 7 },
                (_, i) => `<circle data-tsf-packet="${i}" r="${i === 0 ? 2.6 : 3.2}" fill="var(--tsf-hi)" opacity="0" />`
              ).join("")}
            </svg>
          </div>

          <div class="tsf-links" style="--cols:${cfg.linkGroups.length}">
            ${cfg.linkGroups
              .map(
                (g) => `
              <div>
                <h3>${g.title}</h3>
                <ul>
                  ${g.links
                    .map((l) => {
                      const ext = l.href.startsWith("http");
                      const routeAttr = l.isRoute ? ` data-route="${l.href}"` : "";
                      const targetAttr = ext ? ' target="_blank" rel="noopener noreferrer"' : "";
                      return `<li><a href="${l.href}" class="tsf-link"${routeAttr}${targetAttr}>${l.label}</a></li>`;
                    })
                    .join("")}
                </ul>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="tsf-ticket">
          <button
            type="button"
            class="tsf-stub"
            data-tsf-stub
            style="clip-path:${chamfer(9, 9, 9, 9)}"
            aria-label="Punch the stub: increment career milestones (${formatCount(cfg.count)})"
          >
            ${renderMarkSvg()}
            <span class="tsf-stub-tip" aria-hidden="true">Punch</span>
          </button>

          <div class="tsf-main" style="clip-path:${chamfer(9, 9, 9, 9)}">
            <div class="tsf-stats">
              <button type="button" class="tsf-status" data-tsf-status aria-pressed="true">
                <span class="tsf-stat-v">
                  <span data-tsf-status-label>${cfg.statusLabels[0]}</span>
                  <span class="tsf-pulse" aria-hidden="true"></span>
                </span>
                <span class="tsf-stat-c">
                  ${cfg.statusCaption} <span class="tsf-status-hint" data-tsf-status-hint>· pause</span>
                </span>
              </button>

              <div class="tsf-stat">
                <span class="tsf-stat-v">
                  <span data-tsf-bump-wrap><span class="tsf-odo" data-tsf-odo aria-hidden="true">${renderOdometerHtml(cfg.count)}</span></span>
                  <span class="tsf-sr" data-tsf-count-sr>${formatCount(cfg.count)}</span>
                </span>
                <span class="tsf-stat-c">${cfg.countLabel}</span>
              </div>
            </div>

            <span class="tsf-gutcell" aria-hidden="true"></span>

            <p class="tsf-blurb">
              <span class="tsf-sr">${cfg.blurb}</span>
              <span aria-hidden="true" data-tsf-blurb-shown>${cfg.blurb}</span>
            </p>

            <p class="tsf-sr">${cfg.wordmark}</p>
            <div class="tsf-word" data-tsf-word style="aspect-ratio:1000 / 220" aria-hidden="true">
              <canvas data-tsf-canvas></canvas>
            </div>
          </div>
        </div>

        <footer class="tsf-foot">
          <span class="tsf-copy">&copy; ${cfg.company}, ${cfg.year}</span>
          <span class="tsf-foot-l" aria-hidden="true"><span class="tsf-dots"></span></span>
          <div class="tsf-foot-r">
            ${cfg.legal
              .map((l) =>
                l.href
                  ? `<a href="${l.href}"${l.isRoute ? ` data-route="${l.href}"` : ""}>${l.label}</a>`
                  : `<span>${l.label}</span>`
              )
              .join("")}
            <span class="tsf-dots" aria-hidden="true"></span>
          </div>
          <button type="button" class="tsf-top" data-tsf-top aria-label="Back to top">
            ${renderMarkSvg()}
          </button>
        </footer>
      </div>
    </section>
  `;

  return { html };
}

export function initTicketFooter() {
  const root = document.querySelector("#mega-ticket-footer");
  if (!root) return;

  const cfg = CONFIG;
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let visible = false;
  let seen = false;
  let active = true;
  let total = cfg.count;
  let punchCount = 0;

  // 1. Nav index indicator
  const navBar = root.querySelector(".tsf-nav-bar");
  const navItems = [...root.querySelectorAll("[data-tsf-nav-idx]")];
  const syncActiveNav = (idx) => {
    navItems.forEach((el, k) => {
      if (k === idx) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    if (navBar) navBar.style.setProperty("--i", String(idx));
  };
  navItems.forEach((el) => {
    el.addEventListener("click", () => {
      syncActiveNav(Number(el.dataset.tsfNavIdx || 0));
    });
  });

  // Sync active nav index when route changes externally
  const syncFromLocation = () => {
    const path = window.location.pathname;
    const matchIdx = cfg.sections.findIndex((s) => s.href === path || (s.href !== "/" && path.startsWith(s.href)));
    if (matchIdx >= 0) syncActiveNav(matchIdx);
  };
  syncFromLocation();
  window.addEventListener("popstate", syncFromLocation);
  window.addEventListener("megaryse:routechange", syncFromLocation);

  // 2. Typewriter eyebrow
  const typeTarget = root.querySelector("[data-tsf-type-text]");
  const caretEl = root.querySelector(".tsf-caret");
  if (caretEl && reduced) caretEl.style.display = "none";
  let msAcc = 0;
  let typeTimer = 0;
  const startType = () => {
    if (!typeTarget) return;
    if (reduced) {
      typeTarget.textContent = cfg.eyebrow[0] ?? "";
      return;
    }
    if (typeTimer) return;
    const t0 = performance.now() - msAcc;
    typeTimer = window.setInterval(() => {
      if (!visible) {
        window.clearInterval(typeTimer);
        typeTimer = 0;
        return;
      }
      msAcc = performance.now() - t0;
      typeTarget.textContent = typeFrame(cfg.eyebrow, msAcc).text;
    }, 40);
  };
  if (typeTarget) typeTarget.textContent = cfg.eyebrow[0] ?? "";

  // 3. Blurb decode animation (plays once when first seen)
  const blurbShownEl = root.querySelector("[data-tsf-blurb-shown]");
  let blurbDone = false;
  const runBlurbDecode = () => {
    if (reduced || blurbDone || !blurbShownEl) return;
    blurbDone = true;
    const t0 = performance.now();
    const step = (now) => {
      const p = (now - t0) / 1400;
      blurbShownEl.textContent = scramble(cfg.blurb, p, Math.floor((now - t0) / 45));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // 4. Meridian Globe
  const orbitBox = root.querySelector("[data-tsf-orbit]");
  const orbitSvg = root.querySelector("[data-tsf-orbit-svg]");
  const MERIDIANS = 12;
  const TILT = 0.34;
  const ROLL = -1.36;
  const meridianEls = Array.from({ length: MERIDIANS }, (_, k) =>
    orbitSvg?.querySelector(`[data-tsf-meridian="${k}"]`)
  );
  const packetEls = Array.from({ length: 7 }, (_, i) =>
    orbitSvg?.querySelector(`[data-tsf-packet="${i}"]`)
  );
  const orbitState = {
    spin: 0.4,
    vel: 0.14,
    drag: false,
    lastX: 0,
    lastT: 0,
    w: 1,
    h: 1,
    packets: [{ k: 3, theta: -1.2, speed: 0.32, life: Infinity }]
  };
  const paintOrbit = () => {
    const { w, h } = orbitState;
    const cx = w * 0.56;
    const cy = h * 1.5;
    const r = Math.min(h * 1.42, w * 0.62);
    for (let k = 0; k < MERIDIANS; k++) {
      const el = meridianEls[k];
      if (el) el.setAttribute("d", meridianPath(orbitState.spin + (k * Math.PI) / MERIDIANS, TILT, ROLL, cx, cy, r));
    }
    for (let i = 0; i < 7; i++) {
      const el = packetEls[i];
      const p = orbitState.packets[i];
      if (!el) continue;
      if (!p) {
        el.setAttribute("opacity", "0");
        continue;
      }
      const [x, y, z] = project(p.theta, orbitState.spin + (p.k * Math.PI) / MERIDIANS, TILT, ROLL);
      const Y = cy - r * y;
      el.setAttribute("cx", (cx + r * x).toFixed(1));
      el.setAttribute("cy", Y.toFixed(1));
      el.setAttribute("opacity", z > 0 && Y < h - 1 ? "1" : "0");
    }
  };
  const launchPacket = () => {
    if (orbitState.packets.length < 7) {
      orbitState.packets.push({
        k: Math.floor(Math.random() * MERIDIANS),
        theta: -1.6,
        speed: 0.9 + Math.random() * 0.5,
        life: 1
      });
      paintOrbit();
    }
  };
  const measureOrbit = () => {
    if (!orbitSvg) return;
    orbitState.w = orbitSvg.clientWidth || 1;
    orbitState.h = orbitSvg.clientHeight || 1;
    orbitSvg.setAttribute("viewBox", `0 0 ${orbitState.w} ${orbitState.h}`);
    paintOrbit();
  };
  let orbitRaf = 0;
  let orbitLast = performance.now();
  const loopOrbit = (now) => {
    if (reduced || !visible) {
      orbitRaf = 0;
      return;
    }
    const dt = Math.min(0.05, (now - orbitLast) / 1000);
    orbitLast = now;
    if (!orbitState.drag) {
      orbitState.vel += (0.14 - orbitState.vel) * (1 - Math.exp(-dt * 1.6));
      orbitState.spin += orbitState.vel * dt;
    }
    for (const p of orbitState.packets) p.theta += p.speed * dt;
    orbitState.packets = orbitState.packets.filter((p) => p.life === Infinity || p.theta < Math.PI * 1.5);
    for (const p of orbitState.packets) if (p.life === Infinity && p.theta > Math.PI * 1.5) p.theta -= Math.PI * 2;
    paintOrbit();
    orbitRaf = requestAnimationFrame(loopOrbit);
  };
  const startOrbit = () => {
    if (!orbitRaf && !reduced && visible) {
      orbitLast = performance.now();
      orbitRaf = requestAnimationFrame(loopOrbit);
    }
  };
  if (orbitSvg && typeof ResizeObserver !== "undefined") {
    new ResizeObserver(measureOrbit).observe(orbitSvg);
  }
  measureOrbit();

  orbitBox?.addEventListener("pointerdown", (e) => {
    orbitState.drag = true;
    orbitState.lastX = e.clientX;
    orbitState.lastT = performance.now();
    orbitState.vel = 0;
    orbitBox.setPointerCapture(e.pointerId);
  });
  orbitBox?.addEventListener("pointermove", (e) => {
    if (!orbitState.drag) return;
    const now = performance.now();
    const d = ((e.clientX - orbitState.lastX) / orbitState.w) * 2.4;
    orbitState.spin += d;
    orbitState.vel = d / Math.max(0.008, (now - orbitState.lastT) / 1000);
    orbitState.lastX = e.clientX;
    orbitState.lastT = now;
    if (reduced || !visible) paintOrbit();
  });
  const endOrbitDrag = () => {
    orbitState.drag = false;
    orbitState.vel = Math.max(-6, Math.min(6, orbitState.vel));
  };
  orbitBox?.addEventListener("pointerup", endOrbitDrag);
  orbitBox?.addEventListener("pointercancel", endOrbitDrag);

  // 5. Odometer + Status + Punch Stub
  const odoEl = root.querySelector("[data-tsf-odo]");
  const countSrEl = root.querySelector("[data-tsf-count-sr]");
  const bumpWrap = root.querySelector("[data-tsf-bump-wrap]");
  const stubBtn = root.querySelector("[data-tsf-stub]");
  const stubSvg = stubBtn?.querySelector("svg");
  const statusBtn = root.querySelector("[data-tsf-status]");
  const statusLabelEl = root.querySelector("[data-tsf-status-label]");
  const statusHintEl = root.querySelector("[data-tsf-status-hint]");

  const updateOdometer = (nextTotal, triggerBump = false) => {
    total = nextTotal;
    const formatted = formatCount(total);
    if (countSrEl) countSrEl.textContent = formatted;
    if (odoEl) {
      // Rebuild safely or update digit columns smoothly
      const currentCols = odoEl.querySelectorAll("[data-col]").length;
      const neededDigits = formatted.replace(/,/g, "").length;
      if (currentCols !== neededDigits) {
        odoEl.innerHTML = renderOdometerHtml(total);
      } else {
        const chars = formatted.split("");
        const children = [...odoEl.children];
        chars.forEach((ch, idx) => {
          const node = children[idx];
          if (node && node.classList.contains("tsf-odo-d")) {
            const strip = node.querySelector(".tsf-odo-s");
            if (strip) strip.style.transform = `translateY(${-Number(ch) * 10}%)`;
          }
        });
      }
    }
    if (triggerBump && bumpWrap && !reduced) {
      bumpWrap.classList.remove("tsf-bump");
      void bumpWrap.offsetWidth;
      bumpWrap.classList.add("tsf-bump");
    }
  };

  let countTimer = 0;
  const scheduleCounter = () => {
    window.clearTimeout(countTimer);
    if (!active || !visible || !(cfg.rate > 0)) return;
    const t = nextTick(cfg.rate);
    countTimer = window.setTimeout(() => {
      if (active && visible) {
        updateOdometer(total + t.add, false);
        scheduleCounter();
      }
    }, t.delay);
  };

  statusBtn?.addEventListener("click", () => {
    active = !active;
    statusBtn.setAttribute("aria-pressed", String(active));
    if (statusLabelEl) statusLabelEl.textContent = active ? cfg.statusLabels[0] : cfg.statusLabels[1];
    if (statusHintEl) statusHintEl.textContent = active ? "· pause" : "· resume";
    if (active) scheduleCounter();
    else window.clearTimeout(countTimer);
  });

  stubBtn?.addEventListener("click", () => {
    punchCount += 1;
    if (stubSvg) stubSvg.style.transform = `rotate(${punchCount * 90}deg)`;
    updateOdometer(total + 1, true);
    launchPacket();
  });

  root.querySelector("[data-tsf-cta]")?.addEventListener("click", () => {
    launchPacket();
  });

  root.querySelector("[data-tsf-top]")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  // 6. Interactive Halftone Canvas Wordmark (matched to Space Grotesk!)
  const wordBox = root.querySelector("[data-tsf-word]");
  const canvas = root.querySelector("[data-tsf-canvas]");
  const ctx = canvas?.getContext("2d");
  if (wordBox && canvas && ctx) {
    const word = cfg.wordmark;
    const iAt = word.indexOf("i");
    const shown = iAt > -1 ? word.slice(0, iAt) + "\u0131" + word.slice(iAt + 1) : word;
    const fontDisplay = '"Space Grotesk", "DM Sans", sans-serif';
    const weight = 700;

    const ws = {
      lens: 0,
      lensTarget: 0,
      lx: 0,
      ly: 0,
      rings: [],
      reveal: reduced ? 1 : 0,
      rot: 0,
      rotTarget: 0,
      time: 0
    };
    const g = { w: 1, h: 1, dpr: 1, font: "", size: 0, track: 0, x0: 0, base: 0, dx: 0, dy: 0, dr: 0, cell: 6 };

    const setFont = (px, track) => {
      ctx.font = `${weight} ${px}px ${fontDisplay}`;
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${track.toFixed(2)}px`;
    };

    const drawWordmark = () => {
      const { w, h, dpr, cell } = g;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.font = g.font;
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${g.track.toFixed(2)}px`;
      ctx.textBaseline = "alphabetic";

      const tone = {
        fade: 0.44,
        depth: 0.84,
        lensX: ws.lx,
        lensY: ws.ly,
        lensR: w * 0.09,
        lens: ws.lens * 0.95,
        reveal: ws.reveal,
        wave: reduced ? 0 : 0.06,
        time: ws.time,
        rings: ws.rings,
        ringW: w * 0.02
      };

      ctx.beginPath();
      const half = cell / 2;
      for (let j = 0, y = half; y < h + half; j++, y += cell) {
        const off = j % 2 ? half : 0;
        for (let x = off; x < w + half; x += cell) {
          const c = coverage(x, y, w, h, tone);
          if (c < 0.01) continue;
          if (c > 0.995) {
            ctx.rect(x - half - 0.3, y - half - 0.3, cell + 0.6, cell + 0.6);
            continue;
          }
          const r = dotRadius(c, cell);
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.globalCompositeOperation = "source-in";

      ctx.fillStyle = cfg.accentInk;
      ctx.fillText(shown, g.x0, g.base);
      ctx.globalCompositeOperation = "source-over";

      if (g.dr > 0) {
        const a = Math.min(1, ws.reveal * 1.6 - (g.dx / w) * 0.6);
        if (a > 0) {
          ctx.save();
          ctx.globalAlpha = clamp01(a);
          ctx.translate(g.dx, g.dy);
          ctx.rotate(ws.rot);
          ctx.beginPath();
          ctx.moveTo(0, -g.dr);
          ctx.lineTo(g.dr, 0);
          ctx.lineTo(0, g.dr);
          ctx.lineTo(-g.dr, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    };

    const measureWordmark = () => {
      const w = wordBox.clientWidth;
      if (!w) return;
      setFont(100, -4);
      const m100 = ctx.measureText(shown);
      const ink100 = m100.actualBoundingBoxLeft + m100.actualBoundingBoxRight || m100.width;
      const fit = fitWord(ink100, m100.actualBoundingBoxAscent || 72, w * 0.99, w * MAX_CAP, shown.length);
      const size = fit.size || 1;
      g.size = size;
      g.track = -0.04 * size;
      if (fit.extra) {
        setFont(size, g.track);
        const m0 = ctx.measureText(shown);
        const ink0 = m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight;
        if (shown.length > 1 && ink0 > 0) g.track += (w * 0.99 - ink0) / (shown.length - 1);
      }
      setFont(size, g.track);
      g.font = ctx.font;
      const m = ctx.measureText(shown);
      const asc = m.actualBoundingBoxAscent || size * 0.72;
      const desc = m.actualBoundingBoxDescent || size * 0.2;
      g.x0 = m.actualBoundingBoxLeft + w * 0.005;
      g.dr = 0;
      let top = asc;
      if (iAt > -1) {
        const pre = ctx.measureText(shown.slice(0, iAt)).width;
        const iw = ctx.measureText("\u0131").width - g.track;
        const xh = ctx.measureText("x").actualBoundingBoxAscent || size * 0.5;
        g.dr = size * 0.085;
        g.dx = g.x0 + pre + iw / 2;
        g.dy = xh + g.dr * 1.55;
        top = Math.max(top, g.dy + g.dr * 1.05);
      }
      const topPad = Math.round(size * 0.08);
      const h = Math.ceil(top + desc * 0.92 + topPad);
      g.base = Math.ceil(top + topPad);
      g.dy = g.base - g.dy;
      g.w = w;
      g.h = h;
      g.dpr = Math.min(2, window.devicePixelRatio || 1);
      g.cell = Math.max(3.5, Math.min(9, w / 170));
      canvas.width = Math.round(w * g.dpr);
      canvas.height = Math.round(h * g.dpr);
      wordBox.style.height = `${h}px`;
      wordBox.style.aspectRatio = "auto";
      drawWordmark();
    };

    let wordRaf = 0;
    let wordLast = 0;
    const loopWord = (now) => {
      const dt = wordLast ? Math.min(0.05, (now - wordLast) / 1000) : 0;
      wordLast = now;
      ws.time += dt;
      if (reduced) {
        ws.reveal = 1;
        ws.lens = ws.lensTarget;
        ws.rot = ws.rotTarget;
        ws.rings = [];
      } else {
        ws.reveal = Math.min(1, ws.reveal + dt / 1.5);
        ws.lens += (ws.lensTarget - ws.lens) * (1 - Math.exp(-dt * 7));
        ws.rot += (ws.rotTarget - ws.rot) * (1 - Math.exp(-dt * 6));
        for (const r of ws.rings) {
          r.r += g.w * 0.75 * dt;
          r.a *= Math.exp(-dt * 1.4);
        }
        ws.rings = ws.rings.filter((r) => r.a > 0.02);
      }
      drawWordmark();
      if (!reduced && visible) {
        wordRaf = requestAnimationFrame(loopWord);
      } else {
        wordRaf = 0;
        wordLast = 0;
      }
    };
    const kickWord = () => {
      if (!wordRaf && visible) wordRaf = requestAnimationFrame(loopWord);
    };

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(measureWordmark).observe(wordBox);
    }
    measureWordmark();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureWordmark);
    }

    wordBox.addEventListener("pointermove", (e) => {
      const r = wordBox.getBoundingClientRect();
      ws.lx = e.clientX - r.left;
      ws.ly = e.clientY - r.top;
      ws.lensTarget = e.pointerType !== "touch" ? 1 : 0;
      kickWord();
    });
    wordBox.addEventListener("pointerleave", () => {
      ws.lensTarget = 0;
      kickWord();
    });
    wordBox.addEventListener("click", (e) => {
      const r = wordBox.getBoundingClientRect();
      if (!reduced) ws.rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 0, a: 0.9 });
      ws.rotTarget += Math.PI / 2;
      kickWord();
    });

    // Expose kickWord on root lifecycle
    root._kickWord = kickWord;
  }

  // 7. Visibility observer
  const onEnterView = () => {
    visible = true;
    if (!seen) {
      seen = true;
      root.setAttribute("data-seen", "1");
    }
    startType();
    runBlurbDecode();
    startOrbit();
    scheduleCounter();
    root._kickWord?.();
  };

  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver(
      (entries) => {
        const isIn = entries.some((e) => e.isIntersecting);
        if (isIn) onEnterView();
        else {
          visible = false;
          window.clearTimeout(countTimer);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(root);
  } else {
    onEnterView();
  }
}
