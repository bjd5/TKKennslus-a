/* Viðmót: forsíða, kaflar, lexíur og allar blokkagerðir. Efnið sjálft er í js/kaflar/. */
(function () {
"use strict";
const { P, nf, st, D } = TK, $ = id => document.getElementById(id), root = document.documentElement;
const KEY = "idn303g-reikna";
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { }
S.buid = S.buid || {}; S.n = S.n || 0; S.ok = S.ok || 0; S.first = S.first || 0; S.txt = S.txt || {}; S.rod = S.rod || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const el = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
const minni = matchMedia("(prefers-reduced-motion:reduce)");
let hreinsa = [];

/* ---------- graf ---------- */
function ticks(a, b, n) { const sp = b - a || 1; let s = Math.pow(10, Math.floor(Math.log10(sp / n))); const e = sp / n / s; if (e >= 7.5) s *= 10; else if (e >= 3.5) s *= 5; else if (e >= 1.5) s *= 2; const o = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) o.push(+v.toFixed(10)); return o; }
/* c: {f | ferlar:[{f,l,c,dash}], xmin, xmax, ymin, ymax, logx, yref, yrefl, marks:[{x,l}], hmarks:[{y,l}], xl, yl, punktar:[{x,y,c}]} */
TK.graf = function (svg, c) {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return;
  const L = 56, Rm = 16, T = 24, B = 40, fs = c.ferlar || [{ f: c.f }], x0 = c.xmin ?? (c.logx ? 0.01 : 0), x1 = c.xmax, N = 320;
  const xs = i => c.logx ? x0 * Math.pow(x1 / x0, i / N) : x0 + (x1 - x0) * i / N;
  let lo = c.ymin ?? Infinity, hi = c.ymax ?? -Infinity;
  const pts = fs.map(q => { const a = []; for (let i = 0; i <= N; i++) { const x = xs(i), y = q.f(x); if (isFinite(y)) { a.push([x, y]); if (c.ymin == null) lo = Math.min(lo, y); if (c.ymax == null) hi = Math.max(hi, y); } } return a; });
  if (c.ymin == null) { if (c.yref != null) lo = Math.min(lo, c.yref); if (!c.logx) lo = Math.min(0, lo); }
  if (c.ymax == null) { if (c.yref != null) hi = Math.max(hi, c.yref); hi += (hi - lo || 1) * 0.1; if (c.ymin == null && lo < 0) lo -= (hi - lo) * 0.05; }
  if (hi <= lo) hi = lo + 1;
  const X = x => c.logx ? L + (W - L - Rm) * Math.log(x / x0) / Math.log(x1 / x0) : L + (W - L - Rm) * (x - x0) / (x1 - x0), Y = y => T + (H - T - B) * (1 - (y - lo) / (hi - lo));
  let xt = []; if (c.logx) for (let e = Math.ceil(Math.log10(x0) - 1e-9); e <= Math.log10(x1) + 1e-9; e++) xt.push(Math.pow(10, e)); else xt = ticks(x0, x1, W < 520 ? 4 : 7);
  const yt = c.yticks || ticks(lo, hi, H < 200 ? 4 : 5), id = "k" + Math.random().toString(36).slice(2); let g = `<clipPath id="${id}"><rect x="${L}" y="${T - 3}" width="${W - L - Rm}" height="${H - T - B + 6}"/></clipPath>`;
  for (const v of yt) if (v >= lo && v <= hi) g += `<line x1="${L}" x2="${W - Rm}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid)"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${nf(v)}</text>`;
  for (const v of xt) g += `<line y1="${T}" y2="${H - B}" x1="${X(v)}" x2="${X(v)}" stroke="var(--grid)"/><text x="${X(v)}" y="${H - B + 17}" text-anchor="middle">${nf(v)}</text>`;
  if (lo < 0 && hi > 0) g += `<line x1="${L}" x2="${W - Rm}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--mute)"/>`;
  g += `<path d="M${L},${T}V${H - B}H${W - Rm}" fill="none" stroke="var(--mute)"/>`;
  const hm = (c.hmarks || []).concat(c.yref != null ? [{ y: c.yref, l: (c.yrefl || "jafnvægi") + " " + nf(c.yref) }] : []);
  for (const m of hm) if (m.y >= lo && m.y <= hi) g += `<line x1="${L}" x2="${W - Rm}" y1="${Y(m.y)}" y2="${Y(m.y)}" stroke="var(--red)" stroke-dasharray="5 5"/><text x="${W - Rm - 4}" y="${Y(m.y) - 6}" text-anchor="end">${m.l}</text>`;
  (c.marks || []).forEach((m, i) => { if (m.x < x0 || m.x > x1) return; const e = X(m.x) > W - 90; g += `<line y1="${T}" y2="${H - B}" x1="${X(m.x)}" x2="${X(m.x)}" stroke="var(--acc)" stroke-dasharray="3 4"/><text x="${X(m.x) + (e ? -5 : 5)}" y="${H - B - 8 - (i % 3) * 15}" text-anchor="${e ? "end" : "start"}">${m.l}</text>`; });
  const lit = ["var(--acc)", "var(--l2)", "var(--l3)", "var(--mute)"];
  pts.forEach((a, i) => { if (a.length) g += `<path clip-path="url(#${id})" d="M${a.map(p => X(p[0]).toFixed(1) + "," + Math.max(-1e4, Math.min(1e4, Y(p[1]))).toFixed(1)).join("L")}" fill="none" stroke="${fs[i].c || lit[i % 4]}" stroke-width="2.6" ${fs[i].dash ? `stroke-dasharray="${fs[i].dash}"` : ""}/>`; });
  let lx = W - Rm; if (fs.length > 1 || fs[0].l) fs.slice().reverse().forEach((q, r) => { if (!q.l) return; const i = fs.length - 1 - r; g += `<text x="${lx}" y="13" text-anchor="end" style="fill:${q.c || lit[i % 4]};font-weight:600">${q.l}</text>`; lx -= q.l.length * 7 + 16; });
  for (const p of c.punktar || []) if (p.y >= lo - 1e-9 && p.y <= hi + 1e-9) g += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="6" fill="${p.c || "var(--acc)"}" stroke="var(--paper)" stroke-width="2"/>`;
  svg.innerHTML = g + `<text x="${W - Rm}" y="${H - 5}" text-anchor="end">${c.xl || "t [s]"}</text><text x="6" y="13">${c.yl || ""}</text>`;
};
/* Setur graf í box og teiknar aftur þegar stærðin breytist. Skilar falli til að uppfæra. */
TK.grafBox = function (box, c) { box.classList.add("fig"); box.innerHTML = '<svg role="img" aria-label="Graf"></svg>'; const s = box.firstChild; let cur = c; const d = () => cur && TK.graf(s, typeof cur === "function" ? cur() : cur); const ro = new ResizeObserver(d); ro.observe(s); hreinsa.push(() => ro.disconnect()); d(); return n => { if (n) cur = n; d(); }; };

/* ---------- stig og framvinda ---------- */
const lykill = (k, l) => k.id + "/" + l.id;
const klara = () => { const { k, l } = nu; if (!l || S.buid[lykill(k, l)]) return; S.buid[lykill(k, l)] = 1; save(); flipar(); tolur(); };
function tolur() { const a = TK.kaflar.reduce((s, k) => s + k.lexiur.length, 0), b = TK.kaflar.reduce((s, k) => s + k.lexiur.filter(l => S.buid[lykill(k, l)]).length, 0); if ($("stLex")) { $("stLex").textContent = b + "/" + a; $("stOk").textContent = S.ok; $("stFirst").textContent = S.n ? Math.round(100 * S.first / S.n) + "%" : "–"; } }

/* ---------- svarreitir ---------- */
const reitur = (f, i) => `<div class="fld${f.uttr ? " ut" : ""}" data-i="${i}"><label for="in${i}">${st(f.l)}</label><input id="in${i}" ${f.uttr ? 'autocapitalize="off" spellcheck="false"' : 'inputmode="text"'} autocomplete="off" placeholder="${f.uttr ? "sláðu inn stæðu" : "svar"}"><span class="u">${f.u || ""}</span><span class="mk" aria-hidden="true"></span>${f.uttr ? `<div class="forsk" aria-live="polite"></div>` : ""}</div>`;
const taknhnappar = v => `<div class="takn" role="group" aria-label="Tákn">${v.map(x => `<button type="button" data-ins="${x}">${st("\\(" + TK.stada(x, v).tex + "\\)")}</button>`).join("")}<button type="button" data-ins="^2">${st("\\(x^2\\)")}</button><button type="button" data-ins="/">/</button><button type="button" data-ins="(">(</button><button type="button" data-ins=")">)</button></div>`;
function forskoda(inp, f) { const b = inp.closest(".fld").querySelector(".forsk"); if (!b) return; if (!inp.value.trim()) { b.innerHTML = `<span class="cap">Tákn: ${f.vars.join(", ")}. Notaðu * / ^ og sviga.</span>`; return; } try { b.innerHTML = st("\\(" + TK.stada(inp.value, f.vars).tex + "\\)"); } catch (e) { b.innerHTML = `<span class="cap">${e.message}</span>`; } }
/* null = tómt/ólesanlegt */
function meta(f, v) { if (!v.trim()) return null; if (f.uttr) { try { return [].concat(f.uttr).some(u => TK.eins(v, u, f.vars)); } catch (e) { return null; } } const x = TK.tala(v); return isNaN(x) ? null : TK.rett(f, x); }
const synaGildi = f => f.uttr ? "\\(" + (f.tex || TK.stada([].concat(f.uttr)[0], f.vars).tex) + "\\)" : nf(f.a) + (f.u ? " " + f.u : "");
function tengjaReiti(box, fs, enter) { box.querySelectorAll(".fld").forEach(d => { const f = fs[+d.dataset.i], inp = d.querySelector("input"); if (f.uttr) { d.querySelector(".forsk").insertAdjacentHTML("beforebegin", taknhnappar(f.vars)); forskoda(inp, f); inp.addEventListener("input", () => forskoda(inp, f)); d.querySelectorAll("[data-ins]").forEach(b => b.addEventListener("click", () => { const a = inp.selectionStart ?? inp.value.length; inp.setRangeText(b.dataset.ins, a, inp.selectionEnd ?? a, "end"); inp.focus(); forskoda(inp, f); })); } inp.addEventListener("input", () => { d.classList.remove("good", "bad"); d.querySelector(".mk").textContent = ""; }); inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); enter(); } }); }); }
function merkja(d, r) { d.classList.remove("good", "bad"); if (r != null) d.classList.add(r ? "good" : "bad"); d.querySelector(".mk").textContent = r == null ? "" : r ? "✓" : "✗"; }

/* ---------- blokkir ---------- */
const B = TK.blokkir = {};
B.txt = (b, d) => { d.className = "les"; d.innerHTML = st(b.h); };
B.mynd = (b, d) => { d.className = "sheet"; d.innerHTML = (b.svg || "") + (b.l ? `<p class="cap">${st(b.l)}</p>` : ""); };

/* Sýnidæmi sem er flett í gegnum: {n, s, mynd, skref:[{h, e, af, mynd}], svar, pl} */
B.syni = (b, d) => {
  d.className = "sheet"; let i = 0; const n = b.skref.length;
  d.innerHTML = `<p class="teg">Sýnidæmi</p><h3>${st(b.n)}</h3><div class="stmt">${st(b.s)}</div><div class="mb">${b.mynd || ""}</div><ol class="skref"></ol><div class="acts"><button class="btn pri" data-a="f">Fyrsta skref</button><button class="btn" data-a="allt">Sýna öll skref</button></div>`;
  const ol = d.querySelector("ol"), mb = d.querySelector(".mb");
  const add = s => { const li = el(`<li><b>${st(s.h)}</b>${s.e ? `<div>${st(s.e)}</div>` : ""}${s.af ? `<p class="af"><span>Af hverju?</span> ${st(s.af)}</p>` : ""}</li>`); ol.appendChild(li); if (s.mynd) mb.innerHTML = s.mynd; };
  const next = () => { add(b.skref[i++]); const f = d.querySelector("[data-a=f]"); f.textContent = i < n ? `Næsta skref (${i}/${n})` : ""; if (i >= n) lok(); };
  const lok = () => { d.querySelector(".acts").remove(); if (b.svar) d.appendChild(el(`<div class="svar"><b>Niðurstaða</b><div>${st(b.svar)}</div></div>`)); if (b.pl) { const g = document.createElement("div"); d.appendChild(g); TK.grafBox(g, b.pl); } b._lokid(); };
  d.querySelector("[data-a=f]").onclick = next; d.querySelector("[data-a=allt]").onclick = () => { while (i < n) next(); };
};

/* Stutt spurning: {q, mynd, o, a, ut, ov:[svar við hverjum röngum kosti]} */
B.spurn = (b, d) => {
  d.className = "sheet litil"; const r = TK.stokka(b.o.map((_, i) => i));
  d.innerHTML = `<p class="teg">Athugaðu skilninginn</p><div class="opts"><p>${st(b.q)}</p>${b.mynd || ""}${r.map(i => `<button class="opt" data-i="${i}">${st(b.o[i])}</button>`).join("")}</div><div class="fb" aria-live="polite"></div>`;
  const fb = d.querySelector(".fb"); d.querySelectorAll(".opt").forEach(o => o.onclick = () => { const i = +o.dataset.i, ok = i === b.a; o.classList.add(ok ? "good" : "bad"); fb.className = "fb " + (ok ? "good" : "bad"); fb.innerHTML = ok ? "Rétt. " + st(b.ut) : st((b.ov && b.ov[i]) || "Ekki rétt. Prófaðu annan kost."); if (ok) { d.querySelectorAll(".opt").forEach(x => x.disabled = true); b._lokid(); } });
};

/* Leitt dæmi, eitt skref í einu. make() skilar {t, s, mynd, skref:[...], lok, pl}
   Skref: {q, h, ut, mynd, ger:"tala"(a,u,tol,abs) | "mc"(o,a,ov) | "velja"(o,a:[..]) | "stada"(vars,uttr,fyrir) | "rada"(o í réttri röð) } */
B.leid = (b, d) => {
  d.className = "sheet"; let p, i;
  const byrja = () => { p = b.make(); i = 0; d.innerHTML = `<p class="teg">Leitt dæmi: þú reiknar, ég leiði</p><h3>${st(p.t)}</h3><div class="stmt">${st(p.s)}</div><div class="mb">${p.mynd || ""}</div><div class="fram"><i></i></div><div class="lsk"></div>`; naesta(); };
  const naesta = () => {
    d.querySelector(".fram i").style.width = 100 * i / p.skref.length + "%"; const L = d.querySelector(".lsk");
    if (i >= p.skref.length) { L.appendChild(el(`<div class="svar"><b>Dæmið er leyst</b><div>${st(p.lok || "")}</div></div>`)); if (p.pl) { const g = document.createElement("div"); L.appendChild(g); TK.grafBox(g, p.pl); } const a = el(`<div class="acts"><button class="btn pri">${b.fast ? "Byrja aftur" : "Nýjar tölur"}</button></div>`); a.firstChild.onclick = () => { byrja(); d.scrollIntoView({ block: "start" }); }; L.appendChild(a); b._lokid(); return; }
    const s = p.skref[i], g = s.ger || (s.vars ? "stada" : Array.isArray(s.a) ? "velja" : s.o && s.a == null ? "rada" : s.o ? "mc" : "tala"), nr = i + 1; if (s.mynd) d.querySelector(".mb").innerHTML = s.mynd;
    const f = g === "tala" ? { l: s.l || "Svar", a: s.a, u: s.u, tol: s.tol, abs: s.abs } : g === "stada" ? { l: s.fyrir || "Stæða", uttr: s.uttr, vars: s.vars, tex: s.tex } : null;
    const rod = s.o ? TK.stokka(s.o.map((_, j) => j)) : [], fast = g === "rada" && rod.every((x, j) => x === j) ? rod.reverse() : rod;
    const k = el(`<div class="lsp"><p class="q"><span class="nr">${nr}</span><span>${st(s.q)}</span></p>${f ? `<div class="fields">${reitur(f, 0)}</div>` : ""}${s.o ? `<div class="opts">${g === "velja" ? '<p class="cap">Veldu alla réttu kostina.</p>' : g === "rada" ? '<p class="cap">Smelltu á skrefin í réttri röð.</p>' : ""}${fast.map(j => `<button class="opt" data-i="${j}" aria-pressed="false">${st(s.o[j])}</button>`).join("")}</div>` : ""}<div class="acts">${g !== "mc" ? '<button class="btn pri" data-a="ath">Athuga</button>' : ""}${s.h ? '<button class="btn" data-a="h">Vísbending</button>' : ""}<button class="btn" data-a="s">Sýna svarið</button></div><div class="hs"></div><div class="fb" aria-live="polite"></div></div>`);
    L.appendChild(k); const fb = k.querySelector(".fb"), hs = [].concat(s.h || []); let hn = 0, val = [];
    const rett = synt => { k.classList.add("buid"); k.querySelector(".acts").remove(); k.querySelector(".hs").remove(); k.querySelectorAll("input,.opt,.takn button").forEach(x => x.disabled = true); if (synt && f) { const inp = k.querySelector("input"); inp.value = f.uttr ? [].concat(f.uttr)[0] : nf(f.a); if (f.uttr) forskoda(inp, f); } if (synt && s.o) k.querySelectorAll(".opt").forEach(o => { const j = +o.dataset.i; o.classList.toggle("good", g === "mc" ? j === s.a : g === "velja" ? s.a.includes(j) : false); o.classList.remove("bad"); }); fb.className = "fb " + (synt ? "" : "good"); fb.innerHTML = st((synt ? (g === "rada" ? "Rétt röð:" + s.o.map((x, j) => `<br>${j + 1}. ${x}`).join("") + "<br>" : "Svarið: " + (f ? synaGildi(f) : [].concat(s.a).map(j => s.o[j]).join("; ")) + ". ") : "Rétt. ") + (s.ut || "")); i++; naesta(); const nx = L.lastElementChild; if (nx !== k) nx.scrollIntoView({ block: "nearest", behavior: minni.matches ? "auto" : "smooth" }); const ni = nx.querySelector("input"); if (ni) ni.focus({ preventScroll: true }); };
    const rangt = m => { fb.className = "fb bad"; fb.innerHTML = st(m || "Ekki alveg. Prófaðu aftur eða fáðu vísbendingu."); };
    const ath = () => {
      if (f) { const v = k.querySelector("input").value, r = meta(f, v); merkja(k.querySelector(".fld"), r); if (r) return rett(); if (r == null) return rangt(v.trim() ? "Ég næ ekki að lesa þetta. Dæmi um rithátt: " + (f.uttr ? f.vars.slice(0, 2).join("*") + "/2" : "0,5 eða 30*2/10") : "Skrifaðu svar í reitinn fyrst."); const x = f.uttr ? NaN : TK.tala(v); if (Math.abs(x + s.a) < 0.02 * Math.abs(s.a)) return rangt("Stærðin er rétt en formerkið er öfugt."); const h = Math.log10(Math.abs(x / s.a)); if (s.a && Math.abs(h) > 0.9 && Math.abs(h - Math.round(h)) < 0.009) return rangt("Tölustafirnir eru réttir en stærðarþrepið ekki. Skoðaðu einingarnar."); return rangt(); }
      if (g === "velja") { const ok = val.length === s.a.length && val.every(x => s.a.includes(x)); return ok ? rett() : rangt(val.some(x => !s.a.includes(x)) ? "Að minnsta kosti einn valinn kostur á ekki við." : "Það vantar fleiri kosti."); }
      if (g === "rada") return val.length < s.o.length ? rangt("Raðaðu öllum skrefunum.") : val.every((x, j) => x === j) ? rett() : (rangt("Röðin er ekki rétt. Byrjaðu aftur."), val = [], k.querySelectorAll(".opt").forEach(o => { o.removeAttribute("data-r"); o.setAttribute("aria-pressed", "false"); }));
    };
    if (f) tengjaReiti(k, [f], ath);
    k.querySelectorAll(".opt").forEach(o => o.onclick = () => { const j = +o.dataset.i; if (g === "mc") { if (j === s.a) { o.classList.add("good"); rett(); } else { o.classList.add("bad"); rangt(s.ov && s.ov[j]); } } else { if (val.includes(j)) val = val.filter(x => x !== j); else val.push(j); k.querySelectorAll(".opt").forEach(x => { const q = val.indexOf(+x.dataset.i); x.setAttribute("aria-pressed", q >= 0); if (g === "rada") q >= 0 ? x.setAttribute("data-r", q + 1) : x.removeAttribute("data-r"); }); } });
    const A = a => k.querySelector(`[data-a=${a}]`); if (A("ath")) A("ath").onclick = ath; A("s").onclick = () => rett(true); if (A("h")) A("h").onclick = () => { if (hn < hs.length) k.querySelector(".hs").appendChild(el(`<div class="hint">${st(hs[hn++])}</div>`)); if (hn >= hs.length) A("h").remove(); };
  };
  byrja();
};

/* Æfingadæmi með slembitölum: {gen:[{id, n, make}], minnis: html}. make() -> {t, s, mynd, f:[..], mc:{q,o,a}, h:[..], sol:[..], pl, input} */
B.aefing = (b, d) => {
  d.className = "tvo"; d.innerHTML = `<aside class="lesson">${st(b.minnis || "")}</aside><section class="work" aria-live="polite"></section>`; if (!b.minnis) d.classList.add("ein");
  const w = d.querySelector(".work"); let gi = 0, leyst = 0;
  const nytt = () => {
    const g = b.blanda ? P(b.gen) : b.gen[gi], p = g.make(); let hn = 0, reynt = false, miss = false, synt = false, buid = false, sel = null; const ro = p.mc ? (p.mc.fast ? p.mc.o.map((_, i) => i) : TK.stokka(p.mc.o.map((_, i) => i))) : [];
    w.innerHTML = `<div class="sheet"><div class="chips">${b.blanda ? `<span class="chip" aria-pressed="true">${g.kafli || g.n}</span>` : b.gen.length > 1 ? b.gen.map((x, i) => `<button class="chip" data-g="${i}" aria-pressed="${i === gi}">${x.n}</button>`).join("") : ""}</div><h3>${st(p.t)}</h3><div class="stmt">${st(p.s)}</div>${p.mynd || ""}${p.input ? '<div class="inng"></div>' : ""}${p.f && p.f.length ? `<div class="fields">${p.f.map(reitur).join("")}</div>` : ""}${p.mc ? `<div class="opts"><p>${st(p.mc.q)}</p>${ro.map(i => `<button class="opt" data-o="${i}" aria-pressed="false">${st(p.mc.o[i])}</button>`).join("")}</div>` : ""}<div class="acts"><button class="btn pri" data-a="ath">Athuga</button><button class="btn" data-a="h">Vísbending</button><button class="btn" data-a="s">Sýna lausn</button><button class="btn" data-a="n">Nýtt dæmi</button></div><div class="fb"></div><div class="hs"></div><div class="sol"></div></div>`;
    if (p.input) TK.grafBox(w.querySelector(".inng"), p.input);
    const fb = w.querySelector(".fb"), A = a => w.querySelector(`[data-a=${a}]`), so = w.querySelector(".sol"); so.hidden = true;
    const graf = () => { if (p.pl && !so.querySelector(".fig")) { so.hidden = false; const x = document.createElement("div"); so.appendChild(x); TK.grafBox(x, p.pl); } };
    const ath = () => {
      let all = true, tom = false; w.querySelectorAll(".fld").forEach(q => { const r = meta(p.f[+q.dataset.i], q.querySelector("input").value); merkja(q, r); if (r == null) tom = true; if (!r) all = false; });
      if (p.mc) { w.querySelectorAll(".opt").forEach(o => o.classList.remove("good", "bad")); if (sel == null) { all = false; tom = true; } else { const ok = sel === p.mc.a; w.querySelector(`[data-o="${sel}"]`).classList.add(ok ? "good" : "bad"); if (!ok) all = false; } }
      if (tom) { fb.className = "fb"; fb.textContent = "Fylltu inn alla reiti og veldu svar ef við á. Þú mátt slá inn reikning, til dæmis 30*2/10."; return; }
      if (!reynt && !synt) { reynt = true; S.n++; } if (all) { fb.className = "fb good"; fb.textContent = !miss && !hn && !synt ? "Allt rétt í fyrstu tilraun." : "Allt rétt. Prófaðu nýjar tölur til að festa þetta."; if (!buid && !synt) { buid = true; S.ok++; leyst++; if (!miss && !hn) S.first++; if (leyst >= (b.mark || 2)) b._lokid(); } graf(); } else { miss = true; fb.className = "fb bad"; fb.textContent = "Rauðu reitirnir eru ekki réttir. Fáðu vísbendingu eða reiknaðu aftur."; } save(); tolur();
    };
    if (p.f) tengjaReiti(w, p.f, ath);
    A("ath").onclick = ath; A("n").onclick = nytt; A("h").onclick = () => { if (hn < (p.h || []).length) w.querySelector(".hs").appendChild(el(`<div class="hint">${st(p.h[hn++])}</div>`)); if (hn >= (p.h || []).length) A("h").remove(); };
    A("s").onclick = () => { synt = true; A("s").remove(); so.hidden = false; so.insertAdjacentHTML("afterbegin", `<h4>Lausn skref fyrir skref</h4><ol class="skref">${p.sol.map(x => `<li><div>${st(x)}</div></li>`).join("")}</ol>`); graf(); };
    w.querySelectorAll(".opt").forEach(o => o.onclick = () => { sel = +o.dataset.o; w.querySelectorAll(".opt").forEach(x => { x.setAttribute("aria-pressed", x === o); x.classList.remove("good", "bad"); }); });
    w.querySelectorAll("[data-g]").forEach(c => c.onclick = () => { gi = +c.dataset.g; nytt(); });
  };
  nytt();
};

/* Klippir auða jaðra af teikningu á mjóum skjá svo merkingarnar verði læsilegar. b0 er fyrra svæði sem má aðeins stækka. */
const mjott = () => innerWidth < 640;
function klippa(sv, W, H, b0, minW = 330) {
  let b; try { b = sv.getBBox(); } catch (e) { return b0; } if (!b.width) return b0;
  let x0 = Math.max(0, b.x - 10), x1 = Math.min(W, b.x + b.width + 10), y0 = Math.max(0, b.y - 8), y1 = Math.min(H, b.y + b.height + 8);
  if (b0) { x0 = Math.min(x0, b0[0]); x1 = Math.max(x1, b0[1]); y0 = Math.min(y0, b0[2]); y1 = Math.max(y1, b0[3]); }
  const m = Math.min(W, minW) - (x1 - x0); if (m > 0) { x0 -= m / 2; x1 += m / 2; }
  sv.setAttribute("viewBox", [x0, y0, x1 - x0, y1 - y0].map(v => v.toFixed(1)).join(" ")); return [x0, x1, y0, y1];
}
/* Stækkar stafina í teikningu á síma eins og hægt er án þess að þeir rekist saman eða fari út úr kassa. */
function arekstrar(sv) {
  const T = [...sv.querySelectorAll("text")].map(t => t.getBoundingClientRect()).filter(b => b.width > 1), K = [...sv.querySelectorAll("rect")].map(r => r.getBoundingClientRect()); let n = 0;
  T.forEach((a, i) => { for (let j = i + 1; j < T.length; j++) { const b = T[j]; if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > a.height * 0.25) n++; } const x = (a.left + a.right) / 2, y = (a.top + a.bottom) / 2; K.forEach(k => { if (x > k.left && x < k.right && y > k.top && y < k.bottom && (a.left < k.left || a.right > k.right)) n++; }); });
  return n;
}
function staekka(sv, teikna) {
  const kv = sv.getBoundingClientRect().width / sv.viewBox.baseVal.width, mest = Math.min(1.9, 11.5 / (15 * kv)); if (!(mest > 1.05)) return;
  const n0 = teikna.map(f => { f(); return arekstrar(sv); });
  for (let s = mest; s > 1.05; s -= 0.12) { sv.style.setProperty("--ts", s.toFixed(2)); if (teikna.every((f, i) => { f(); return arekstrar(sv) <= n0[i]; })) return; }
  sv.style.removeProperty("--ts");
}
const klippaAllar = () => { if (mjott()) document.querySelectorAll("#sida .mynd:not([data-kl])").forEach(s => { const v = s.viewBox.baseVal; const W = v.width, H = v.height; if (s.getBoundingClientRect().width && klippa(s, W, H)) { s.dataset.kl = 1; staekka(s, [() => { }]); klippa(s, W, H); } }); };
new MutationObserver(klippaAllar).observe($("sida"), { childList: true, subtree: true });

/* Hermir: {n, s, breytur:[{k,n,min,max,step,v,u,log}], svorun(p)->t=>gildi|fylki, tmax(p), teikna(p,t,v)->svg-innihald, w, h, jafna(p)->html,
   ferlar:[{l}], graf(p)->{yl,yref,...}, maelar(p)->[{l,v,u}], verkefni:[{q, ok(p), ut}], kyrr:true ef engin tímahreyfing } */
B.herma = (b, d) => {
  d.className = "sheet herma"; const p = {}; b.breytur.forEach(x => p[x.k] = x.v); let t = 0, spilar = false, f, tm, raf = 0, sidast = 0, vi = 0, snert = false, svaedi;
  d.innerHTML = `<p class="teg">Prófaðu líkanið</p><h3>${st(b.n)}</h3>${b.s ? `<div class="stmt">${st(b.s)}</div>` : ""}<div class="svid"><svg viewBox="0 0 ${b.w || 640} ${b.h || 240}" role="img" aria-label="Hreyfimynd af líkaninu"></svg></div>${b.kyrr ? "" : '<div class="acts spil"><button class="btn pri" data-a="sp">Spila</button><button class="btn" data-a="o">Byrja aftur</button><input type="range" class="timi" min="0" max="1000" value="0" aria-label="Tími"><output class="tt"></output></div>'}<div class="stillar">${b.breytur.map(x => `<label><span>${st(x.n)}</span><input type="range" data-k="${x.k}" min="${x.min}" max="${x.max}" step="${x.step}" value="${x.v}"><output></output></label>`).join("")}</div>${b.jafna ? '<div class="lifandi"></div>' : ""}${b.maelar ? '<div class="maelar"></div>' : ""}${b.kyrr && !b.graf ? "" : '<div class="gr"></div>'}<div class="vk"></div>`;
  const sv = d.querySelector(".svid svg"), Q = s => d.querySelector(s); const arr = v => Array.isArray(v) ? v : [v]; let upp;
  const mynd = () => { const v = f ? f(t) : 0; sv.innerHTML = b.teikna(p, t, v); if (upp) upp(); if (Q(".timi")) { Q(".timi").value = 1000 * t / tm; Q(".tt").textContent = "t = " + nf(+t.toPrecision(3)) + " " + (b.te || "s"); } };
  const conf = () => { const v = f ? arr(f(t)) : [], nF = b.ferlar ? b.ferlar.length : 1, c = b.graf ? b.graf(p) : {}; return { xl: "t [" + (b.te || "s") + "]", xmax: tm, ferlar: Array.from({ length: nF }, (_, i) => ({ f: x => arr(f(x))[i], l: b.ferlar ? b.ferlar[i].l : "" })), punktar: b.kyrr ? [] : v.slice(0, nF).map((y, i) => ({ x: t, y, c: ["var(--acc)", "var(--l2)", "var(--l3)"][i] })), ...c }; };
  const reikna = () => { b.breytur.forEach(x => { d.querySelector(`[data-k="${x.k}"]`).nextElementSibling.textContent = nf(p[x.k]) + (x.u ? " " + x.u : ""); }); f = b.svorun ? b.svorun(p) : null; tm = b.tmax ? (typeof b.tmax === "function" ? b.tmax(p) : b.tmax) : 1; t = Math.min(t, tm); if (b.jafna) Q(".lifandi").innerHTML = st(b.jafna(p)); if (b.maelar) Q(".maelar").innerHTML = b.maelar(p).map(m => `<div><span>${st(m.l)}</span><b>${typeof m.v === "number" ? nf(m.v) : st(m.v)}</b> ${m.u || ""}</div>`).join(""); if (mjott()) { const W = b.w || 640, H = b.h || 240; const T = (b.kyrr ? [0] : [0, 1, 2, 3, 4, 5, 6, 7, 8]).map(i => () => { const x = tm * i / 8; sv.innerHTML = b.teikna(p, x, f ? f(x) : 0); }), kl = () => T.forEach(g => { g(); svaedi = klippa(sv, W, H, svaedi); }); kl(); if (!snert) { staekka(sv, T); kl(); } } if (Q(".gr") && !upp) upp = TK.grafBox(Q(".gr"), conf); mynd(); if (snert) prof(); };
  const lykkja = n => { if (!spilar) return; if (!d.isConnected) return; t += Math.min(0.05, (n - sidast) / 1000) * tm / (b.sek || 8); sidast = n; if (t >= tm) { t = tm; spila(false); } mynd(); raf = requestAnimationFrame(lykkja); };
  const spila = x => { spilar = x; if (Q("[data-a=sp]")) Q("[data-a=sp]").textContent = x ? "Stöðva" : "Spila"; if (x) { if (t >= tm) t = 0; sidast = performance.now(); raf = requestAnimationFrame(lykkja); } };
  const vk = () => { const V = b.verkefni || [], q = Q(".vk"); if (!V.length) return; if (vi >= V.length) { q.innerHTML = '<p class="fb good">Öll verkefnin leyst. Leiktu þér áfram með sleðana.</p>'; return; } q.innerHTML = `<div class="verk"><b>Verkefni ${vi + 1} af ${V.length}</b><p>${st(V[vi].q)}</p><div class="fb" aria-live="polite"></div></div>`; };
  const prof = () => { const V = (b.verkefni || [])[vi]; if (!V || Q(".verk .btn") || !V.ok(p)) return; const x = Q(".verk"); x.querySelector(".fb").className = "fb good"; x.querySelector(".fb").innerHTML = "Þar kom það. " + st(V.ut || ""); const n = el(`<button class="btn">${vi + 1 < b.verkefni.length ? "Næsta verkefni" : "Klára"}</button>`); n.onclick = () => { vi++; vk(); if (vi >= b.verkefni.length) b._lokid(); }; x.appendChild(n); };
  d.querySelectorAll("[data-k]").forEach(r => r.addEventListener("input", () => { p[r.dataset.k] = +r.value; snert = true; if (!(b.verkefni || []).length) b._lokid(); reikna(); }));
  if (!b.kyrr) { Q("[data-a=sp]").onclick = () => { spila(!spilar); if (!(b.verkefni || []).length) b._lokid(); }; Q("[data-a=o]").onclick = () => { t = 0; mynd(); spila(true); }; Q(".timi").addEventListener("input", e => { spila(false); t = tm * e.target.value / 1000; mynd(); }); }
  hreinsa.push(() => { spilar = false; cancelAnimationFrame(raf); }); vk(); reikna();
};

/* Frjáls gagnvirkur hluti: {n, s, keyra(rot, {lokid, hreinsa})} */
B.eigid = (b, d) => { d.className = "sheet"; d.innerHTML = `${b.n ? `<h3>${st(b.n)}</h3>` : ""}${b.s ? `<div class="stmt">${st(b.s)}</div>` : ""}<div class="eig"></div>`; b.keyra(d.querySelector(".eig"), { lokid: () => b._lokid(), hreinsa: f => hreinsa.push(f) }); };

/* Skrifæfing: {id, q, gat:[..], fyrirmynd} */
B.skrifa = (b, d) => { d.className = "sheet"; const k = nu.k.id + "/" + b.id; d.innerHTML = `<p class="teg">Skrifæfing</p><div class="stmt">${st(b.q)}</div><textarea aria-label="Svar" placeholder="Skrifaðu svarið hér…"></textarea><p class="cap or"></p>${(b.gat || []).map(g => `<label class="check"><input type="checkbox"><span>${st(g)}</span></label>`).join("")}${b.fyrirmynd ? `<details><summary>Sýna fyrirmyndarsvar</summary><div class="les">${st(b.fyrirmynd)}</div></details>` : ""}`; const ta = d.querySelector("textarea"), wc = () => { const n = (ta.value.trim().match(/\S+/g) || []).length; d.querySelector(".or").textContent = n + " orð. Vistast sjálfkrafa í þessum vafra."; if (n >= 60) b._lokid(); }; ta.value = S.txt[k] || ""; wc(); ta.addEventListener("input", () => { S.txt[k] = ta.value; save(); wc(); }); };

/* ---------- síður ---------- */
let nu = {};
const HLUTAR = [["st", "Stærðfræðin"], ["li", "Líkön"], ["sv", "Svörun"], ["ho", "Nemar, hreyflar og stýringar"], ["pr", "Gömul próf"]];
function flipar() {
  const { k, l } = nu, t = $("tabs"); if (!k) { t.innerHTML = ""; $("bar").hidden = true; return; } $("bar").hidden = false; $("barK").textContent = k.n;
  t.innerHTML = k.lexiur.map((x, i) => `<a class="tab" href="#${k.id}/${x.id}" ${x === l ? 'aria-current="page"' : ""}>${S.buid[lykill(k, x)] ? '<span class="hak" aria-label="Búið">✓</span>' : `<span class="tn">${i + 1}</span>`}${x.n}</a>`).join("");
  const a = t.querySelector("[aria-current]"); if (a) { const w = t.parentElement; w.scrollLeft = a.offsetLeft - w.clientWidth / 2 + a.clientWidth / 2; }
}
function forsida() {
  document.title = "Reiknað skref fyrir skref · Tæknileg kerfi"; const sid = S.sid && TK.kaflar.find(k => S.sid.startsWith(k.id + "/"));
  $("sida").innerHTML = `<header class="band top"><div class="wrap"><div><div class="logo" aria-hidden="true">✍️</div><h1>Tæknileg kerfi. Reiknað skref fyrir skref.</h1><p>Lærðu að setja upp jöfnur fyrir gorma, tanka, varma og rafrásir, og leystu þær með Laplace. Allt frá grunni og í þinni röð.</p></div><div class="acts mid"><a class="btn pri" href="#${sid ? S.sid : TK.kaflar[0].id + "/" + TK.kaflar[0].lexiur[0].id}">${sid ? "Halda áfram: " + sid.n : "Byrja á byrjuninni"}</a><a class="btn" href="#blandad">Blandað próf</a><a class="btn" href="#formulur">Formúlur</a></div><div class="stats"><div class="stat"><b id="stLex"></b><span>lexíur kláraðar</span></div><div class="stat"><b id="stOk"></b><span>dæmi leyst</span></div><div class="stat"><b id="stFirst"></b><span>rétt í fyrstu tilraun</span></div></div></div></header><main class="band kort"><div class="wrap">${HLUTAR.map(([h, n]) => { const ks = TK.kaflar.filter(k => k.hluti === h); return ks.length ? `<section><h2>${n}</h2><div class="kgrid">${ks.map(k => { const b = k.lexiur.filter(l => S.buid[lykill(k, l)]).length, nx = k.lexiur.find(l => !S.buid[lykill(k, l)]) || k.lexiur[0]; return `<a class="kspj" href="#${k.id}/${nx.id}"><b>${k.n}</b><span>${k.stutt}</span><span class="fram" aria-label="${b} af ${k.lexiur.length} lexíum búnar"><i style="width:${100 * b / k.lexiur.length}%"></i></span><small>${b ? b + " af " + k.lexiur.length + " lexíum" : k.lexiur.length + " lexíur"}</small></a>`; }).join("")}</div></section>` : ""; }).join("")}<p class="cap nul"><button class="btn" id="nulla">Byrja upp á nýtt</button></p></div></main>`;
  tolur(); let viss = false; $("nulla").onclick = e => { if (!viss) { viss = true; e.target.textContent = "Smelltu aftur til að eyða allri framvindu"; return; } const th = S.th; S = { buid: {}, n: 0, ok: 0, first: 0, txt: S.txt, rod: {}, th }; save(); forsida(); };
}
function lexia(k, l) {
  document.title = l.n + " · " + k.n; const i = k.lexiur.indexOf(l), ki = TK.kaflar.indexOf(k), nk = TK.kaflar[ki + 1], pr = i ? [k, k.lexiur[i - 1]] : null, nx = i + 1 < k.lexiur.length ? [k, k.lexiur[i + 1]] : nk ? [nk, nk.lexiur[0]] : null; S.sid = lykill(k, l); save();
  $("sida").innerHTML = `<main class="band lex"><div class="wrap"><h1>${st(l.titill || l.n)}</h1>${l.inn ? `<p class="inn">${st(l.inn)}</p>` : ""}<div id="bl"></div><nav class="nxt" aria-label="Lexíur">${pr ? `<a class="btn" href="#${lykill(...pr)}">← ${pr[1].n}</a>` : "<span></span>"}${nx ? `<a class="btn pri" href="#${lykill(...nx)}">${nx[0] === k ? "Næst: " + nx[1].n : "Næsti kafli: " + nx[0].n}</a>` : ""}</nav></div></main>`;
  const verk = l.blokkir.filter(b => !["txt", "mynd"].includes(b.t)); let eftir = new Set(verk); const box = $("bl");
  l.blokkir.forEach(b => { const d = document.createElement("div"), b2 = Object.assign(Object.create(b), { _lokid() { eftir.delete(b); if (!eftir.size) klara(); } }); box.appendChild(d); try { B[b.t](b2, d); } catch (e) { d.className = "sheet"; d.textContent = "Þessi hluti hlóðst ekki."; console.error(l.id, b.t, e); } });
  if (!verk.length) { const x = document.querySelector(".nxt .pri"); if (x) x.addEventListener("click", klara); }
}
function formulur() {
  document.title = "Formúlur · Tæknileg kerfi";
  $("sida").innerHTML = `<main class="band lex"><div class="wrap"><h1>Formúlur</h1><p class="inn">Allar formúlur vefsins á einum stað, flokkaðar eftir köflum. Gott upphaf að þínu eigin handskrifaða formúlublaði.</p><label class="leit"><span class="cap">Leita</span><input type="search" id="fl" placeholder="til dæmis tímastuðull"></label>${TK.kaflar.filter(k => (k.formulur || []).length).map(k => `<section class="fsec"><h2>${k.n}</h2><div class="fgrid">${k.formulur.map(f => `<div class="fsp" data-s="${(f.n + " " + (f.ut || "") + " " + k.n).toLowerCase().replace(/"/g, "")}"><b>${st(f.n)}</b><div>${st("\\[" + f.tex + "\\]")}</div>${f.ut ? `<p>${st(f.ut)}</p>` : ""}</div>`).join("")}</div></section>`).join("")}</div></main>`;
  $("fl").addEventListener("input", e => { const q = e.target.value.trim().toLowerCase(); document.querySelectorAll(".fsec").forEach(s => { let n = 0; s.querySelectorAll(".fsp").forEach(x => { x.hidden = !x.dataset.s.includes(q); if (!x.hidden) n++; }); s.hidden = !n; }); });
}
const ollGen = () => TK.kaflar.flatMap(k => k.lexiur.flatMap(l => l.blokkir.filter(b => b.t === "aefing").flatMap(b => b.gen.map(g => ({ ...g, kafli: k.n, kid: k.id })))));
function blandad() {
  document.title = "Blandað próf · Tæknileg kerfi"; const a = ollGen(), ks = TK.kaflar.filter(k => a.some(g => g.kid === k.id)); const val = new Set(S.bl && S.bl.length ? S.bl.filter(x => ks.some(k => k.id === x)) : ks.map(k => k.id)); if (!val.size) ks.forEach(k => val.add(k.id));
  $("sida").innerHTML = `<main class="band lex"><div class="wrap"><h1>Blandað próf</h1><p class="inn">Dæmi úr þeim köflum sem þú velur, í tilviljanakenndri röð. Þú sérð ekki fyrir fram hvaða aðferð á við, eins og á prófinu.</p><div class="chips val" role="group" aria-label="Kaflar">${ks.map(k => `<button class="chip" data-k="${k.id}" aria-pressed="${val.has(k.id)}">${k.n}</button>`).join("")}</div><div id="bl"></div></div></main>`;
  const keyra = () => { hreinsa.forEach(f => f()); hreinsa = []; const d = document.createElement("div"); $("bl").replaceChildren(d); B.aefing({ blanda: 1, gen: a.filter(g => val.has(g.kid)), _lokid() { } }, d); };
  document.querySelectorAll(".val .chip").forEach(c => c.onclick = () => { const k = c.dataset.k; if (val.has(k)) { if (val.size > 1) val.delete(k); } else val.add(k); c.setAttribute("aria-pressed", val.has(k)); S.bl = [...val]; save(); keyra(); }); keyra();
}
function leida() {
  hreinsa.forEach(f => f()); hreinsa = []; const [a, b] = decodeURIComponent(location.hash.slice(1)).split("/"); nu = {}; const k = TK.kaflar.find(x => x.id === a);
  if (k) { nu = { k, l: k.lexiur.find(x => x.id === b) || k.lexiur[0] }; flipar(); lexia(nu.k, nu.l); } else { flipar(); a === "formulur" ? formulur() : a === "blandad" ? blandad() : forsida(); } window.scrollTo(0, 0);
}

/* ---------- þema og hugtök ---------- */
function thema(v) { S.th = v; save(); if (v === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", v); try { v === "auto" ? localStorage.removeItem("tk-theme") : localStorage.setItem("tk-theme", v); } catch (e) { } document.querySelectorAll("[data-th]").forEach(b => b.setAttribute("aria-pressed", b.dataset.th === v)); }
document.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.th) thema(b.dataset.th); if (b.classList.contains("ord")) { const o = b.nextElementSibling; if (o && o.classList.contains("ordut")) { o.remove(); b.setAttribute("aria-expanded", "false"); } else { const s = document.createElement("span"); s.className = "ordut"; s.innerHTML = st(b.dataset.ut); b.after(s); b.setAttribute("aria-expanded", "true"); } } });
window.addEventListener("hashchange", leida);
TK.raesa = () => { let v = S.th; try { v = v || localStorage.getItem("tk-theme"); } catch (e) { } thema(v === "light" || v === "dark" ? v : "auto"); leida(); };
})();
