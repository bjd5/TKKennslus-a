/* Grunnur: gagnaskrá kafla, tölur, stæður, stærðfræðiritun og teikningar. Ekkert DOM hér, svo tools/check.js getur keyrt þetta í Node. */
(function (root) {
"use strict";
const TK = root.TK = { kaflar: [] };
TK.kafli = k => { TK.kaflar.push(k); };

/* ---------- slembitölur og talnasnið ---------- */
TK.P = a => a[Math.floor(Math.random() * a.length)];
TK.R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
TK.stokka = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
const UNSUP = {}; for (const k in SUP) UNSUP[SUP[k]] = k;
/* nf: 4 markverðir stafir, íslensk komma, alvöru mínus. Virkar bæði í texta og inni í \( \). */
TK.nf = function (x) {
  if (!isFinite(x)) return "∞";
  const a = Math.abs(x); if (a < 1e-15) return "0";
  if (a < 1e-3 || a >= 1e7) {
    let e = Math.floor(Math.log10(a)), m = +(x / Math.pow(10, e)).toPrecision(4);
    if (Math.abs(m) >= 10) { m /= 10; e++; }
    return TK.nf(m) + "·10" + String(e).split("").map(c => SUP[c]).join("");
  }
  const d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 3 - Math.floor(Math.log10(a));
  let s = x.toFixed(d); if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  return s.replace(".", ",").replace("-", "−");
};
/* Stuðull framan við tákn: co(1,"y'") = "y'", co(3,"y'") = "3y'" ; sg gefur formerki líka: sg(-2,"y") = " − 2y" */
TK.co = (n, t) => (n === 1 ? "" : n === -1 ? "−" : TK.nf(n)) + t;
TK.sg = (n, t) => (n < 0 ? " − " : " + ") + (t ? TK.co(Math.abs(n), t) : TK.nf(Math.abs(n)));

/* ---------- stæður sem nemandinn slær inn ---------- */
const FN = { sqrt: Math.sqrt, exp: Math.exp, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, atan: Math.atan, abs: Math.abs };
TK.stada = function (src, vars) {
  vars = vars || [];
  let s = String(src).trim().replace(/[−–]/g, "-").replace(/[·×∙]/g, "*").replace(/÷/g, "/").replace(/√/g, "sqrt").replace(/π/g, "pi")
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => "^(" + m.split("").map(c => UNSUP[c]).join("") + ")").replace(/\*\*/g, "^").replace(/\[/g, "(").replace(/\]/g, ")");
  if (!s) throw Error("tómt");
  const names = vars.concat(Object.keys(FN), ["pi", "e"]).sort((a, b) => b.length - a.length);
  const T = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    let m = s.slice(i).match(/^(\d+([.,]\d+)?|[.,]\d+)(e[+-]?\d+)?/i);
    if (m) { T.push({ n: +m[0].replace(",", ".") }); i += m[0].length; continue; }
    if ("+-*/^()".includes(c)) { T.push({ o: c }); i++; continue; }
    const nm = names.find(n => s.startsWith(n, i)) || names.find(n => s.slice(i, i + n.length).toLowerCase() === n.toLowerCase());
    if (!nm) throw Error("Ég þekki ekki „" + c + "“");
    T.push(FN[nm] && !vars.includes(nm) ? { f: nm } : { v: nm }); i += nm.length;
  }
  let p = 0; const pk = () => T[p] || {};
  function sum() { let a = prod(); while (pk().o === "+" || pk().o === "-") { const o = T[p++].o; a = { o, a, b: prod() }; } return a; }
  function prod() {
    let a = un();
    for (;;) {
      const t = pk();
      if (t.o === "*" || t.o === "/") { p++; a = { o: t.o, a, b: un() }; }
      else if (t.n != null || t.v || t.f || t.o === "(") a = { o: "*", a, b: pow() };
      else return a;
    }
  }
  function un() { if (pk().o === "-") { p++; return { o: "neg", a: un() }; } if (pk().o === "+") { p++; return un(); } return pow(); }
  function pow() { const a = at(); if (pk().o === "^") { p++; return { o: "^", a, b: un() }; } return a; }
  function at() {
    const t = T[p++]; if (!t) throw Error("Vantar eitthvað aftast");
    if (t.n != null || t.v) return t;
    if (t.f) { if (pk().o !== "(") return { o: "fn", f: t.f, a: at() }; p++; const a = sum(); if (pk().o === ")") p++; else throw Error("Vantar )"); return { o: "fn", f: t.f, a }; }
    if (t.o === "(") { const a = sum(); if (pk().o !== ")") throw Error("Vantar )"); p++; return { o: "()", a }; }
    throw Error("Óvænt „" + t.o + "“");
  }
  const tree = sum(); if (p < T.length) throw Error("Óvænt „" + (T[p].o || "tákn") + "“");
  const ev = (t, E) => t.n != null ? t.n : t.v ? (t.v in E ? E[t.v] : t.v === "pi" ? Math.PI : Math.E) : t.o === "()" ? ev(t.a, E) : t.o === "neg" ? -ev(t.a, E) : t.o === "fn" ? FN[t.f](ev(t.a, E)) :
    t.o === "+" ? ev(t.a, E) + ev(t.b, E) : t.o === "-" ? ev(t.a, E) - ev(t.b, E) : t.o === "*" ? ev(t.a, E) * ev(t.b, E) : t.o === "/" ? ev(t.a, E) / ev(t.b, E) : Math.pow(ev(t.a, E), ev(t.b, E));
  const bare = t => t.o === "()" ? bare(t.a) : t;
  const G = { tau: "\\tau", omega: "\\omega", wn: "\\omega_n", zeta: "\\zeta", xi: "\\xi", theta: "\\theta", rho: "\\rho", pi: "\\pi", d: "d" };
  const nm = v => G[v] || v.replace(/^([A-Za-z]+?)_?(\d+|inn|ut|a|s|0)$/, (m, a, b) => a ? (G[a] || a) + "_{" + b + "}" : m);
  const tx = t => t.n != null ? String(t.n).replace(".", ",") : t.v ? nm(t.v) : t.o === "()" ? "\\left(" + tx(t.a) + "\\right)" : t.o === "neg" ? "-" + tx(t.a) :
    t.o === "fn" ? (t.f === "sqrt" ? "\\sqrt{" + tx(bare(t.a)) + "}" : t.f === "exp" ? "e^{" + tx(bare(t.a)) + "}" : "\\" + ({ atan: "arctan", abs: "operatorname{abs}" }[t.f] || t.f) + "\\left(" + tx(bare(t.a)) + "\\right)") :
    t.o === "/" ? "\\frac{" + tx(bare(t.a)) + "}{" + tx(bare(t.b)) + "}" : t.o === "^" ? "{" + tx(t.a) + "}^{" + tx(bare(t.b)) + "}" : t.o === "*" ? tx(t.a) + ((t.b.n != null || t.a.n != null && t.b.o === "^" && t.b.a.n != null) ? "\\cdot " : "\\,") + tx(t.b) : tx(t.a) + t.o + tx(t.b);
  return { gildi: E => ev(tree, E || {}), tex: tx(tree) };
};
/* Eru tvær stæður jafngildar? Borið saman í slembipunktum. */
TK.eins = function (a, b, vars) {
  const A = TK.stada(a, vars), B = TK.stada(b, vars); let n = 0;
  for (let i = 0; i < 40 && n < 12; i++) {
    const E = {}; vars.forEach(v => E[v] = 0.3 + 2.7 * Math.random());
    const x = A.gildi(E), y = B.gildi(E); if (!isFinite(y)) continue; n++;
    if (!isFinite(x) || Math.abs(x - y) > 1e-6 * Math.max(1e-3, Math.abs(x), Math.abs(y))) return false;
  }
  return n > 0;
};
TK.tala = s => { try { return TK.stada(s, []).gildi({}); } catch (e) { return NaN; } };
TK.rett = (f, v) => Math.abs(v - f.a) <= Math.max((f.tol ?? 0.02) * Math.abs(f.a), f.abs ?? (Math.abs(f.a) < 1e-12 ? 0.005 : 0));

/* ---------- stærðfræðiritun: \( \) í línu, \[ \] sér á línu, [[orð|útskýring]] ---------- */
TK.stButa = function (h) { const o = []; let last = 0; const re = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g; let m; while ((m = re.exec(h))) { if (m.index > last) o.push({ h: h.slice(last, m.index) }); o.push({ m: m[1] ?? m[2], d: m[2] != null }); last = re.lastIndex; } if (last < h.length) o.push({ h: h.slice(last) }); return o; };
TK.texPre = t => t.replace(/(\d),(?=\d)/g, "$1{,}").replace(/\\text\{[^}]*\}|·/g, m => m === "·" ? "\\cdot " : m).replace(/−/g, "-").replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => "^{" + m.split("").map(c => UNSUP[c]).join("") + "}").replace(/∞/g, "\\infty ");
TK.st = function (h, strict) {
  if (h == null) return "";
  return TK.stButa(String(h)).map(b => b.m == null
    ? b.h.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (m, o, u) => `<button type="button" class="ord" aria-expanded="false" data-ut="${u.replace(/"/g, "&quot;")}">${o}</button>`)
    : (b.d ? '<span class="jf">' : "") + root.katex.renderToString(TK.texPre(b.m), { displayMode: b.d, throwOnError: !!strict, strict: false }) + (b.d ? "</span>" : "")).join("");
};

/* ---------- svörunarföll ---------- */
/* Fyrsta gerð: frá y0 að yInf með tímastuðli tau */
TK.fyrsta = (y0, yInf, tau) => t => yInf + (y0 - yInf) * Math.exp(-t / tau);
/* Önnur gerð, þrep úr 0 í K; z = dempunarhlutfall, w = náttúruleg tíðni */
TK.onnur = (K, z, w) => t => {
  if (t <= 0) return 0;
  if (Math.abs(z - 1) < 1e-6) return K * (1 - Math.exp(-w * t) * (1 + w * t));
  if (z < 1) { const d = w * Math.sqrt(1 - z * z); return K * (1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t))); }
  const r = Math.sqrt(z * z - 1), a = -w * (z - r), b = -w * (z + r); return K * (1 + (b * Math.exp(a * t) - a * Math.exp(b * t)) / (a - b));
};
/* Runge-Kutta: d(y,t) skilar fylki afleiða. Skilar falli t -> fylki stöðubreyta (brúað). */
TK.rk = function (d, y0, tmax, n) {
  n = n || 1500; const h = tmax / n, Y = [y0.slice()]; let y = y0.slice();
  for (let i = 0; i < n; i++) { const t = i * h, k1 = d(y, t), k2 = d(y.map((v, j) => v + h / 2 * k1[j]), t + h / 2), k3 = d(y.map((v, j) => v + h / 2 * k2[j]), t + h / 2), k4 = d(y.map((v, j) => v + h * k3[j]), t + h); y = y.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); Y.push(y); }
  return t => { const x = Math.max(0, Math.min(n, t / h)), i = Math.min(n - 1, Math.floor(x)), f = x - i; return Y[i].map((v, j) => v + f * (Y[i + 1][j] - v)); };
};
/* Tvinntölur sem [re, im]. boden(teljari, nefnari, w) með stuðlum hæsta veldi fyrst -> {db, fasi (samfelldur frá pólum/núllum), m} */
TK.C = { m: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], d: (a, b) => { const n = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; }, s: (a, b) => [a[0] + b[0], a[1] + b[1]], abs: a => Math.hypot(a[0], a[1]) };
TK.pjw = (c, w) => c.reduce((s, k) => TK.C.s(TK.C.m(s, [0, w]), [k, 0]), [0, 0]);
TK.boden = (tel, nef, w) => { const n = TK.pjw(nef, w), a = TK.C.d(TK.pjw(tel, w), n), m = TK.C.abs(a); return { m, db: 20 * Math.log10(m), fasi: Math.atan2(a[1], a[0]) * 180 / Math.PI }; };

/* ---------- SVG teikningar ---------- */
const D = TK.D = {};
const f1 = x => (+x).toFixed(1);
const lab = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/_\{([^}]+)\}|_(\w)/g, (m, a, b) => `<tspan dy="4" font-size="75%">${a || b}</tspan><tspan dy="-4">&#8203;</tspan>`);
D.lina = (x1, y1, x2, y2, o) => { o = o || {}; return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${o.c || "var(--ink)"}" stroke-width="${o.w || 2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>`; };
D.leid = (d, o) => { o = o || {}; return `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.c || "var(--ink)"}" stroke-width="${o.w ?? 2}" stroke-linejoin="round" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>`; };
/* Texti: "k_1" eða "q_{inn}" gefur lágvísi. o.a = start|middle|end, o.c = litur, o.s = stærð, o.b = feitletrað */
D.txt = (x, y, s, o) => { o = o || {}; return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a || "middle"}" style="fill:${o.c || "var(--ink)"};font-size:calc(${o.s || 15}px*var(--ts,1));${o.b ? "font-weight:600" : ""}">${lab(s)}</text>`; };
const ax = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L; return { L, p: (a, b) => f1(x1 + ux * a - uy * b) + "," + f1(y1 + uy * a + ux * b) }; };
D.gormur = (x1, y1, x2, y2, o) => { o = o || {}; const { L, p } = ax(x1, y1, x2, y2), n = o.n || 7, w = o.w || 10, e = Math.min(12, L * 0.15); let d = "M" + p(0, 0) + "L" + p(e, 0); for (let i = 0; i < n * 2; i++) d += "L" + p(e + (L - 2 * e) * (i + 0.5) / (n * 2), i % 2 ? -w : w); return D.leid(d + "L" + p(L - e, 0) + "L" + p(L, 0), o); };
D.dempari = (x1, y1, x2, y2, o) => { o = o || {}; const { L, p } = ax(x1, y1, x2, y2), w = o.w || 11, a = L * 0.3, b = L * 0.7, k = L * 0.52; const s = { c: o.c, w: 2 }; return D.leid(`M${p(0, 0)}L${p(a, 0)}M${p(b, -w)}L${p(a, -w)}L${p(a, w)}L${p(b, w)}M${p(k, -w + 3)}L${p(k, w - 3)}M${p(k, 0)}L${p(L, 0)}`, s); };
D.massi = (x, y, w, h, s, o) => { o = o || {}; return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="${o.fill || "var(--ok)"}" stroke="${o.c || "var(--ink)"}" stroke-width="2"/>` + (s ? D.txt(x + w / 2, y + h / 2 + 5, s, { b: 1 }) : ""); };
/* Fast yfirborð með skástrikum; att = hvar efnið er: "v" vinstra megin við lóðrétta línu, "h", "n" neðan við lárétta, "u" ofan við */
D.veggur = (x, y, len, att) => { let s = "", v = att === "v" || att === "h"; s += v ? D.lina(x, y, x, y + len) : D.lina(x, y, x + len, y); for (let i = 6; i < len; i += 12) s += v ? D.lina(x, y + i, x + (att === "v" ? -9 : 9), y + i + 9, { w: 1, c: "var(--mute)" }) : D.lina(x + i, y, x + i - 7, y + (att === "u" ? -9 : 9), { w: 1, c: "var(--mute)" }); return s; };
D.or = (x1, y1, x2, y2, s, o) => { o = o || {}; const c = o.c || "var(--acc)", { L, p } = ax(x1, y1, x2, y2); if (L < 3) return ""; const h = Math.min(10, L * 0.5); const v = Math.abs(x2 - x1) < Math.abs(y2 - y1); return D.leid(`M${p(0, 0)}L${p(L - h * 0.7, 0)}`, { c, w: o.w || 2.5 }) + `<path d="M${p(L, 0)}L${p(L - h, h * 0.55)}L${p(L - h, -h * 0.55)}Z" fill="${c}"/>` + (s ? D.txt((o.vid === "endi" ? x2 : (x1 + x2) / 2) + (v ? 10 : 0) + (o.dx || 0), (o.vid === "endi" ? y2 : (y1 + y2) / 2) + (v ? 5 : -9) + (o.dy || 0), s, { c, a: v ? "start" : "middle", b: 1 }) : ""); };
/* Bogadregin ör (vægi/snúningur) um miðju cx,cy; gráður, réttsælis */
D.bogaor = (cx, cy, r, a1, a2, s, o) => { o = o || {}; const c = o.c || "var(--acc)", q = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)], A = q(a1), B = q(a2), sw = a2 > a1 ? 1 : 0, t = (a2 + (sw ? 90 : -90)) * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t), M = q((a1 + a2) / 2); return D.leid(`M${f1(A[0])},${f1(A[1])}A${r},${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${sw} ${f1(B[0])},${f1(B[1])}`, { c, w: 2.5 }) + `<path d="M${f1(B[0] + ux * 9)},${f1(B[1] + uy * 9)}L${f1(B[0] - uy * 5.5)},${f1(B[1] + ux * 5.5)}L${f1(B[0] + uy * 5.5)},${f1(B[1] - ux * 5.5)}Z" fill="${c}"/>` + (s ? D.txt(M[0] + (M[0] - cx) / r * 16, M[1] + (M[1] - cy) / r * 16 + 5, s, { c, b: 1 }) : ""); };
/* Tankur með vatni; hlutfall = vatnshæð 0..1 */
D.tankur = (x, y, w, h, hlutfall, o) => { const v = Math.max(0, Math.min(1, hlutfall)) * h; return `<rect x="${f1(x)}" y="${f1(y + h - v)}" width="${f1(w)}" height="${f1(v)}" fill="color-mix(in srgb,var(--acc) 28%,transparent)"/>` + D.lina(x, y + h - v, x + w, y + h - v, { c: "var(--acc)", w: 1.5 }) + D.leid(`M${x},${y}V${y + h}H${x + w}V${y}`, { w: 2.5 }); };
D.vidnam = (x1, y1, x2, y2, s, o) => D._el(x1, y1, x2, y2, s, o, (L, p, m) => D.leid(`M${p(0, 0)}L${p(m - 24, 0)}M${p(m + 24, 0)}L${p(L, 0)}M${p(m - 24, -9)}L${p(m + 24, -9)}L${p(m + 24, 9)}L${p(m - 24, 9)}Z`, o));
D.thettir = (x1, y1, x2, y2, s, o) => D._el(x1, y1, x2, y2, s, o, (L, p, m) => D.leid(`M${p(0, 0)}L${p(m - 5, 0)}M${p(m + 5, 0)}L${p(L, 0)}`, o) + D.leid(`M${p(m - 5, -17)}L${p(m - 5, 17)}M${p(m + 5, -17)}L${p(m + 5, 17)}`, { ...(o || {}), w: 3 }));
D.spola = (x1, y1, x2, y2, s, o) => D._el(x1, y1, x2, y2, s, o, (L, p, m) => { let d = `M${p(0, 0)}L${p(m - 28, 0)}`; for (let i = 0; i < 4; i++) d += `C${p(m - 28 + i * 14, -15)} ${p(m - 14 + i * 14, -15)} ${p(m - 14 + i * 14, 0)}`; return D.leid(d + `L${p(L, 0)}`, o); });
/* Spennulind: + pólinn er nær fyrri punktinum */
D.lind = (x1, y1, x2, y2, s, o) => D._el(x1, y1, x2, y2, s, { ...(o || {}), off: (o && o.off) || 34 }, (L, p, m) => { const a = p(m - 9, 0).split(","), b = p(m + 9, 0).split(","); return D.leid(`M${p(0, 0)}L${p(m - 19, 0)}M${p(m + 19, 0)}L${p(L, 0)}`, o) + `<circle cx="${p(m, 0).split(",")[0]}" cy="${p(m, 0).split(",")[1]}" r="19" fill="none" stroke="var(--ink)" stroke-width="2"/>` + D.txt(+a[0], +a[1] + 5, "+") + D.txt(+b[0], +b[1] + 5, "−"); });
D.rofi = (x1, y1, x2, y2, opinn, s, o) => D._el(x1, y1, x2, y2, s, o, (L, p, m) => { const a = p(m - 18, 0).split(","), b = p(m + 18, 0).split(","); return D.leid(`M${p(0, 0)}L${p(m - 18, 0)}L${opinn ? p(m + 14, -18) : p(m + 18, 0)}M${p(m + 18, 0)}L${p(L, 0)}`, o) + [a, b].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="var(--ink)"/>`).join(""); });
/* o.off = fjarlægð merkis frá miðlínu; neikvætt setur það hinum megin */
D._el = (x1, y1, x2, y2, s, o, g) => { const { L, p } = ax(x1, y1, x2, y2), m = L / 2, v = Math.abs(x2 - x1) < Math.abs(y2 - y1), off = (o && o.off) || 24, up = x2 >= x1 ? -1 : 1; let t = ""; if (s) t = v ? D.txt((x1 + x2) / 2 + off, (y1 + y2) / 2 + 5, s, { a: off > 0 ? "start" : "end" }) : D.txt((x1 + x2) / 2, (y1 + y2) / 2 - off + (off < 0 ? 8 : 4), s); return g(L, p, m) + t; };
D.punktur = (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r || 4}" fill="var(--ink)"/>`;
D.hringur = (x, y, r, o) => { o = o || {}; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${o.fill || "none"}" stroke="${o.c || "var(--ink)"}" stroke-width="${o.w || 2}"/>`; };
D.jord = (x, y) => D.leid(`M${x},${y}V${y + 8}M${x - 13},${y + 8}H${x + 13}M${x - 8},${y + 13}H${x + 8}M${x - 3},${y + 18}H${x + 3}`);
D.blokk = (x, y, w, h, s, o) => D.massi(x, y, w, h, s, { fill: "var(--paper)", ...(o || {}) });
/* Samlagningarpunktur; merki = [{att:"v|h|u|n", s:"+"}] */
D.summa = (x, y, merki) => D.hringur(x, y, 13, { fill: "var(--paper)" }) + D.leid(`M${x - 5},${y}H${x + 5}M${x},${y - 5}V${y + 5}`, { w: 1.5 }) + (merki || []).map(m => D.txt(x + ({ v: -22, h: 22, u: 14, n: 14 }[m.att]), y + ({ v: -8, h: -8, u: -17, n: 27 }[m.att]), m.s)).join("");
/* Umgjörð: mynd með hæð h og breidd w í viewBox */
D.mynd = (w, h, inni, lysing) => `<svg class="mynd" viewBox="0 0 ${w} ${h}" role="img" aria-label="${(lysing || "Skýringarmynd").replace(/"/g, "&quot;")}">${inni}</svg>`;
})(typeof window !== "undefined" ? window : globalThis);
