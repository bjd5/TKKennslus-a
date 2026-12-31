/* Laplace: frá diffurjöfnu að y(t), skref fyrir skref (hefti, kafli 10.2) */
(function () {
const { P, R, nf, co, sg, D, onnur } = TK, r = String.raw;
const M = "var(--mute)", A = "var(--acc)";
const pol = (c, x) => { x = x || "s"; let s = ""; const n = c.length - 1; c.forEach((k, i) => { const e = n - i; if (!k && !(e === 0 && !s)) return; const t = e === 0 ? "" : e === 1 ? x : x + "^{" + e + "}"; s += s ? sg(k, t) : e === 0 ? nf(k) : co(k, t); }); return s; };
const sv = x => x < 0 ? "(" + nf(x) + ")" : nf(x);
/* Þáttur (s − p): thatt(-2) = "(s + 2)", thatt(0) = "s" */
const thatt = p => p === 0 ? "s" : "(s" + sg(-p) + ")";
const ber = p => p === 0 ? "s" : "s" + sg(-p);
const ex = p => p === 0 ? "" : "e^{" + co(p, "t") + "}";
/* Summa liða k·e^{pt} sem TeX, og sem strengur fyrir stada */
const sumT = L => { let s = ""; L.forEach(([k, p]) => { if (!k) return; const t = ex(p); s += s ? sg(k, t) : t ? co(k, t) : nf(k); }); return s || "0"; };
const sumU = L => L.map(([k, p]) => `(${k})*e^((${p})*t)`).join("+");
const sumF = L => t => L.reduce((s, [k, p]) => s + k * Math.exp(p * t), 0);
const stofn = L => { let s = ""; L.forEach(([k, p]) => { const b = r`\frac{${nf(Math.abs(k))}}{${ber(p)}}`; s += s ? (k < 0 ? " - " : " + ") + b : (k < 0 ? "-" : "") + b; }); return s; };
/* Vinstri hlið diffurjöfnu */
const dj = (a, b, c) => { let s = a ? co(a, "y''") : ""; [[b, "y'"], [c, "y"]].forEach(([k, t]) => { if (k) s += s ? sg(k, t) : co(k, t); }); return s; };

/* Vegakortið: tímarúm efst, s-rúm neðst */
const kort = D.mynd(640, 270, D.txt(20, 30, "tímarúm", { a: "start", c: M, s: 13 }) + D.txt(20, 256, "s-rúm", { a: "start", c: M, s: 13 }) + D.lina(20, 135, 620, 135, { c: "var(--line)", dash: "5 5", w: 1.5 }) +
  D.blokk(40, 45, 190, 54, "diffurjafna") + D.blokk(410, 45, 190, 54, "lausnin y(t)", { fill: "var(--ok)" }) + D.blokk(40, 180, 190, 54, "jafna með Y(s)") + D.blokk(410, 180, 190, 54, "Y(s) í smábrotum") +
  D.or(135, 101, 135, 178, "1. varpa", { dx: 2 }) + D.or(232, 207, 408, 207, "2. einangra og liða") + D.or(505, 178, 505, 101, "3. tafla", { dx: 2 }) + D.leid("M232,72H404", { c: M, dash: "4 5" }) + D.txt(320, 62, "erfiða leiðin", { c: M, s: 13 }), "Frá diffurjöfnu niður í s-rúm, þar er algebra, og aftur upp að lausninni");

/* Flatarmálið undir e^{-at}·e^{-st} */
function flatarmynd(p) {
  const X = t => 70 + t * 130, Y = v => 200 - v * 160, k = p.a + p.s; let q = "", w = "";
  for (let i = 0; i <= 60; i++) { const t = i * 4 / 60; q += "L" + X(t).toFixed(1) + "," + Y(Math.exp(-k * t)).toFixed(1); w += (i ? "L" : "M") + X(t).toFixed(1) + "," + Y(Math.exp(-p.a * t)).toFixed(1); }
  return D.leid(`M${X(0)},${Y(0)}${q}L${X(4)},${Y(0)}Z`, { fill: "color-mix(in srgb,var(--acc) 26%,transparent)", c: A }) + D.leid(w, { c: M, dash: "6 5" }) + D.leid(`M70,20V200H600`, { c: M }) +
    [1, 2, 3, 4].map(i => D.txt(X(i), 219, nf(i), { c: M, s: 12 })).join("") + D.txt(60, Y(1) + 5, "1", { c: M, s: 12, a: "end" }) + D.txt(605, 219, "t", { c: M, s: 13, a: "end" }) +
    D.txt(610, 40, "flatarmál = " + nf(1 / k), { a: "end", b: 1, c: A }) + D.txt(610, 62, "brotalína: f(t)", { a: "end", c: M, s: 13 }) + D.txt(610, 80, "fyllt: f(t) sinnum e í veldinu −st", { a: "end", c: M, s: 13 });
}

/* Þríhyrningspúls frá t0, þrepafall sem kviknar við T */
function pulsar(byrjar) {
  const X = t => 70 + t * 55, Y = v => 130 - v * 85; let s = D.leid("M70,20V130H610", { c: M }), d = "M70,130";
  byrjar.forEach(b => d += `L${X(b)},${Y(0)}L${X(b + 1)},${Y(1)}L${X(b + 2)},${Y(0)}`); d += "H600"; for (let i = 0; i <= 9; i++) s += D.txt(X(i), 149, nf(i), { c: M, s: 12 });
  return s + D.leid(d, { c: A, w: 3 }) + D.txt(60, Y(1) + 5, "1", { c: M, s: 12, a: "end" }) + D.txt(615, 149, "t", { c: M, s: 13, a: "start" });
}
const seintrep = (a, T) => D.mynd(640, 180, D.leid("M80,20V140H600", { c: M }) + D.leid("M80,140H260V60H590", { c: A, w: 3 }) + D.txt(260, 160, "T = " + nf(T) + " s", { b: 1 }) + D.txt(70, 65, nf(a), { a: "end", b: 1 }) + D.txt(600, 160, "t", { c: M, a: "end" }), "Þrep sem kviknar við t = T");

/* s-plan með pólapari; bakgrunnur vinstra megin er stöðugi hlutinn */
function splan(sg0, w, t, y) {
  const X = v => 230 + v * 44, Y = v => 130 - v * 17; let s = `<rect x="32" y="14" width="198" height="232" fill="var(--ok)"/>`;
  for (let i = -4; i <= 1; i++) s += D.lina(X(i), 14, X(i), 246, { c: "var(--grid)", w: 1 }) + D.txt(X(i), 262, nf(i), { c: M, s: 12 });
  s += D.lina(32, 130, 296, 130, { c: M, w: 1.5 }) + D.lina(230, 14, 230, 246, { c: M, w: 1.5 }) + D.txt(296, 122, "σ", { c: M }) + D.txt(243, 27, "jω", { c: M, a: "start", s: 13 }) + D.txt(44, 32, "dvínar", { c: M, a: "start", s: 13 });
  const k = v => D.leid(`M${X(sg0) - 7},${Y(v) - 7}l14,14M${X(sg0) + 7},${Y(v) - 7}l-14,14`, { c: A, w: 3.5 }); s += k(w) + (w ? k(-w) : "");
  if (w) s += D.lina(X(sg0), Y(w), X(sg0), Y(-w), { c: A, dash: "3 5", w: 1.5 });
  /* massi á gormi sýnir y */
  const yy = Math.max(-1, Math.min(3, y)), x = 440 + yy * 45;
  s += D.veggur(345, 85, 90, "v") + D.gormur(345, 130, x, 130, { n: 6 }) + D.massi(x, 105, 50, 50, "y") + D.lina(485, 70, 485, 92, { c: "var(--red)", dash: "4 4" }) + D.txt(485, 60, "jafnvægi 1", { c: M, s: 13 }) + D.txt(485, 200, "y = " + nf(+y.toPrecision(3)), { b: 1 });
  return s;
}
const polsv = p => t => { const e = Math.exp(p.g * t); return p.w === 0 ? 1 - e * (1 - p.g * t) : 1 - e * (Math.cos(p.w * t) - p.g / p.w * Math.sin(p.w * t)); };

/* ---------- Stofnbrotaþjálfinn ---------- */
const thjalfi = {
  t: "eigid", n: "Stofnbrotaþjálfi", s: r`Finndu stuðlana einn í einu. Haltu yfir þáttinn sem á við og settu rótina inn í allt sem eftir stendur.`,
  keyra(rot, api) {
    const st = TK.st, el = h => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
    let stig = 0, leyst = 0, nr = 0;
    const NOFN = ["Tvær rætur", "Þrjár rætur", "s í teljara"], ST = ["A", "B", "C"];
    rot.innerHTML = `<div class="chips">${NOFN.map((n, i) => `<button type="button" class="chip" data-stig="${i}">${n}</button>`).join("")}</div><div class="tj"></div>`;
    const box = rot.querySelector(".tj");
    function dami() {
      let ps, ks;
      if (stig === 0) { const a = R(1, 6), k = R(1, 5); ps = [0, -a]; ks = [k, -k]; }
      else if (stig === 1) { const a = R(1, 3), b = a + R(1, 3), q = P([1, 1, 2]); ps = [0, -a, -b]; ks = [(b - a) * q, -b * q, a * q]; }
      else { const a = R(1, 3), b = a + R(1, 3); ps = P([0, 1]) ? [0, -a, -b] : [-a, -b]; ks = ps.map(() => P([-3, -2, -1, 1, 2, 3, 4])); }
      /* teljari: summa k_i sinnum margfeldi hinna þáttanna */
      let N = ps.map(() => 0); ks.forEach((k, i) => { let c = [k]; ps.forEach((p, j) => { if (j !== i) { const d = c.concat(0); c.forEach((v, m) => d[m + 1] -= p * v); c = d; } }); c.forEach((v, m) => N[m] += v); });
      return { ps, ks, N, tel: s => N.reduce((x, c) => x * s + c, 0) };
    }
    function byrja() {
      rot.querySelectorAll("[data-stig]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.stig === stig));
      const d = dami(), L = d.ps.map((p, i) => [d.ks[i], p]), T = pol(d.N), nef = d.ps.map(thatt).join("\\,");
      box.innerHTML = `<div>${st(r`\[ Y(s) = \frac{${T}}{${nef}} = ${d.ps.map((p, i) => r`\frac{${ST[i]}}{${ber(p)}}`).join(" + ")} \]`)}</div><div class="lsk"></div>`;
      const lsk = box.querySelector(".lsk"); let i = 0;
      const reitir = fs => `<div class="fields">${fs.map((f, k) => { const id = "tj" + (++nr); return `<div class="fld${f.uttr ? " ut" : ""}" data-k="${k}"><label for="${id}">${st(f.l)}</label><input id="${id}" autocomplete="off" placeholder="${f.uttr ? "til dæmis 2 - 3*e^(-4*t)" : "svar"}"><span class="u"></span><span class="mk" aria-hidden="true"></span></div>`; }).join("")}</div>`;
      /* Eitt þrep: spurning, reitir, athugun */
      function threp(o, afram) {
        const k = el(`<div class="lsp"><p class="q"><span class="nr">${o.nr}</span><span>${st(o.q)}</span></p>${o.jafna ? `<div>${st(o.jafna)}</div>` : ""}${reitir(o.f)}<div class="acts"><button type="button" class="btn pri" data-a="ath">Athuga</button><button type="button" class="btn" data-a="h">Vísbending</button><button type="button" class="btn" data-a="s">Sýna svarið</button></div><div class="hs"></div><div class="fb" aria-live="polite"></div></div>`);
        lsk.appendChild(k); const fb = k.querySelector(".fb"), inp = [...k.querySelectorAll("input")];
        const buid = synt => { inp.forEach((x, j) => { if (synt) x.value = o.f[j].uttr ? o.f[j].synt : nf(o.f[j].a); x.disabled = true; }); k.classList.add("buid"); k.querySelector(".acts").remove(); k.querySelector(".hs").remove(); fb.className = "fb" + (synt ? "" : " good"); fb.innerHTML = st((synt ? "" : "Rétt. ") + o.ut); afram(); const n = lsk.lastElementChild; if (n !== k) { n.scrollIntoView({ block: "nearest" }); const m = n.querySelector("input"); if (m) m.focus({ preventScroll: true }); } };
        const ath = () => {
          let ok = true, tomt = false, msg = "";
          inp.forEach((x, j) => { const f = o.f[j], w = x.closest(".fld"); let g = null, v = NaN; if (x.value.trim()) { if (f.uttr) { try { g = TK.eins(x.value, f.uttr, ["t"]); } catch (e) { g = null; } } else { v = TK.tala(x.value); g = isNaN(v) ? null : TK.rett(f, v); } } w.classList.remove("good", "bad"); if (g != null) w.classList.add(g ? "good" : "bad"); w.querySelector(".mk").textContent = g == null ? "" : g ? "✓" : "✗"; if (g == null) tomt = true; if (!g) ok = false; if (g === false && !msg && f.a && Math.abs(v + f.a) < 1e-6) msg = "Talan er rétt en formerkið er öfugt. Settu sviga utan um neikvæðar tölur."; });
          if (ok) return buid(false); fb.className = tomt ? "fb" : "fb bad"; fb.innerHTML = st(tomt ? "Fylltu í alla reitina með tölum eða stæðum sem hægt er að lesa." : msg || o.rangt || "Ekki rétt. Reiknaðu aftur eða fáðu vísbendingu.");
        };
        k.querySelector("[data-a=ath]").onclick = ath; k.querySelector("[data-a=s]").onclick = () => buid(true); k.querySelector("[data-a=h]").onclick = e => { k.querySelector(".hs").appendChild(el(`<div class="hint">${st(o.h)}</div>`)); e.target.remove(); };
        inp.forEach(x => x.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); ath(); } }));
      }
      function naesti() {
        if (i >= d.ps.length) return lok(); const p = d.ps[i], S = ST[i], adrir = d.ps.filter((_, j) => j !== i), nv = adrir.reduce((x, q) => x * (p - q), 1), n = d.tel(p), k = d.ks[i];
        threp({ nr: S + "1", q: r`Stuðullinn \(${S}\) er yfir þættinum \(${ber(p)}\). Hvaða gildi á \(s\) gerir þann þátt að núlli?`, f: [{ l: r`\(s =\)`, a: p, abs: 0.001 }], h: r`Leystu \(${ber(p)} = 0\).`, ut: r`\(s = ${nf(p)}\).` }, () =>
          threp({ nr: S + "2", q: r`Haltu yfir \(${thatt(p)}\) og settu \(s = ${nf(p)}\) inn í það sem eftir er.`, jafna: r`\[ ${S} = \left.\frac{${T}}{${d.ps.map((q, j) => j === i ? r`\cancel{${thatt(q)}}` : thatt(q)).join("\\,")}}\right|_{s = ${nf(p)}} \]`,
            f: [{ l: "Teljarinn verður", a: n, abs: 0.001 }, { l: "Það sem eftir er í nefnaranum verður", a: nv, abs: 0.001 }, { l: r`\(${S} =\)`, a: k, abs: 0.001 }],
            h: r`Nefnarinn: \(${adrir.map(q => "(" + nf(p) + (q ? sg(-q) : "") + ")").join("\\cdot ")}\).`, ut: r`\(${S} = \frac{${nf(n)}}{${nf(nv)}} = ${nf(k)}\).` }, () => { i++; naesti(); }));
      }
      function lok() {
        threp({ nr: "y", q: r`Allir stuðlar eru komnir: \(Y(s) = ${stofn(L)}\). Varpaðu til baka með \(\frac{1}{s + a} \to e^{-at}\) og skrifaðu \(y(t)\).`, f: [{ l: r`\(y(t) =\)`, uttr: sumU(L), synt: sumT(L).replace(/[{]/g, "(").replace(/[}]/g, ")") }], h: r`Liðurinn \(\frac{k}{s}\) verður fastinn \(k\). Liðurinn \(\frac{k}{s + a}\) verður \(k\,e^{-at}\). Hafðu sviga utan um allan veldisvísinn.`, rangt: "Ekki rétt. Athugaðu formerkin í veldisvísunum og að svigi sé utan um þá.", ut: r`\(y(t) = ${sumT(L)}\).` }, () => {
          const g = document.createElement("div"), y0 = d.ks.reduce((a, b) => a + b, 0), hr = Math.min(...d.ps.filter(p => p).map(p => -p)); lsk.appendChild(g); const y = sumF(L), e = d.ps.includes(0) ? d.ks[0] : 0; let lo = 0, hi = 0; for (let q = 0; q <= 200; q++) { const v = y(q * 5 / hr / 200); lo = Math.min(lo, v); hi = Math.max(hi, v); } const b = (hi - lo || 1) * 0.12;
          const f = TK.grafBox(g, { f: y, xmax: 5 / hr, ymin: lo < 0 ? lo - b : 0, ymax: hi + b, yref: e, yl: "y(t)" }); void f;
          lsk.appendChild(el(`<div class="svar"><b>Prófun</b><div>${st(r`Summa stuðlanna er \(y(0) = ${nf(y0)}\) og fastinn er lokagildið, \(${nf(e)}\). Berðu það saman við grafið.`)}</div></div>`));
          const a = el(`<div class="acts"><button type="button" class="btn pri">Nýtt dæmi</button></div>`); a.firstChild.onclick = () => { byrja(); rot.scrollIntoView({ block: "start" }); }; lsk.appendChild(a); if (++leyst >= 2) api.lokid();
        });
      }
      naesti();
    }
    rot.querySelectorAll("[data-stig]").forEach(b => b.onclick = () => { stig = +b.dataset.stig; byrja(); }); byrja();
  }
};

const TAFLA = r`<div class="tbl"><table><tr><th>\(f(t)\)</th><th>\(F(s)\)</th><th>Heiti</th></tr>
<tr><td>\(\delta(t)\)</td><td>\(1\)</td><td>kippfall</td></tr>
<tr><td>\(1\)</td><td>\(\frac{1}{s}\)</td><td>þrepafall</td></tr>
<tr><td>\(t\)</td><td>\(\frac{1}{s^2}\)</td><td>fláafall</td></tr>
<tr><td>\(e^{-at}\)</td><td>\(\frac{1}{s + a}\)</td><td>veldisfall</td></tr>
<tr><td>\(t\,e^{-at}\)</td><td>\(\frac{1}{(s + a)^2}\)</td><td>tvöföld rót</td></tr>
<tr><td>\(\sin bt\)</td><td>\(\frac{b}{s^2 + b^2}\)</td><td>sínus</td></tr>
<tr><td>\(\cos bt\)</td><td>\(\frac{s}{s^2 + b^2}\)</td><td>kósínus</td></tr>
<tr><td>\(e^{-at}\sin bt\)</td><td>\(\frac{b}{(s + a)^2 + b^2}\)</td><td>dempaður sínus</td></tr>
<tr><td>\(e^{-at}\cos bt\)</td><td>\(\frac{s + a}{(s + a)^2 + b^2}\)</td><td>dempaður kósínus</td></tr></table></div>`;

TK.kafli({
  id: "laplace", hluti: "st", n: "Laplace", stutt: "Breyttu diffurjöfnu í algebru, leystu hana og farðu til baka að y(t).",
  formulur: [
    { n: "Skilgreining", tex: r`F(s) = \int_0^\infty f(t)\,e^{-st}\,dt`, ut: "Sjaldan reiknuð beint. Taflan sér um það." },
    { n: "Fyrsta afleiða", tex: r`y' \;\to\; s\,Y - y(0)`, ut: "Upphafsgildið er dregið frá." },
    { n: "Önnur afleiða", tex: r`y'' \;\to\; s^2 Y - s\,y(0) - y'(0)` },
    { n: "Þrep, flái, veldisfall", tex: r`1 \to \frac{1}{s}, \quad t \to \frac{1}{s^2}, \quad e^{-at} \to \frac{1}{s + a}` },
    { n: "Tvöföld rót", tex: r`t\,e^{-at} \;\to\; \frac{1}{(s + a)^2}` },
    { n: "Dempuð sveifla", tex: r`e^{-at}\cos bt \to \frac{s + a}{(s + a)^2 + b^2}, \quad e^{-at}\sin bt \to \frac{b}{(s + a)^2 + b^2}` },
    { n: "Seinkun", tex: r`f(t - T) \;\to\; F(s)\,e^{-Ts}`, ut: "Fallið kviknar T sekúndum síðar." },
    { n: "Stuðull í stofnbroti", tex: r`k_i = (s - p_i)\,Y(s)\Big|_{s = p_i}`, ut: "Gildir fyrir einfaldar rætur. Haltu yfir þáttinn og settu rótina inn." },
    { n: "Lokagildi", tex: r`\lim_{t\to\infty} y(t) = \lim_{s\to 0} s\,Y(s)`, ut: "Bara ef allir pólar sY(s) eru vinstra megin við lóðrétta ásinn." },
    { n: "Upphafsgildi", tex: r`\lim_{t\to 0^+} y(t) = \lim_{s\to\infty} s\,Y(s)` }
  ],
  lexiur: [
    /* ---------------------------------------------------------------- 1 */
    {
      id: "hvers-vegna", n: "Af hverju Laplace?", titill: "Af hverju Laplace?", inn: "Diffurjafna er erfið af því að afleiður eru í henni. Laplace-vörpun breytir hverri afleiðu í margföldun með s.",
      blokkir: [
        { t: "txt", h: r`<h2>Krókur sem borgar sig</h2>
<p>Laplace er eins og að þýða texta á annað tungumál þar sem verkefnið er auðvelt, leysa það þar og þýða svarið til baka.</p>
${kort}
<ol><li><b>Varpa.</b> Hver liður í diffurjöfnunni er þýddur. \(y(t)\) verður \(Y(s)\) og \(y'(t)\) verður \(s\,Y(s)\) ef kerfið byrjar í hvíld.</li>
<li><b>Einangra og liða.</b> Nú er þetta venjuleg jafna. Þú einangrar \(Y\) og skiptir brotinu í lítil brot sem eru til í töflu.</li>
<li><b>Varpa til baka.</b> Þú lest \(y(t)\) úr töflunni.</li></ol>
<h3>Hvað er s?</h3>
<p>\(s\) er ný breyta sem kemur í stað tímans. Þú mátt fara með hana eins og hverja aðra tölu sem þú þekkir ekki: leggja saman, margfalda og stytta. [[Tvinntala|s er almennt tvinntala, s = σ + jω. Það skiptir ekki máli í algebrunni en hjálpar til við að lesa úr rótunum síðar.]] er hún í raun og veru.</p>
<p>Hástafur þýðir að fallið sé í s-rúmi: \(y(t)\) verður \(Y(s)\) og \(u(t)\) verður \(U(s)\).</p>
<h3>Skilgreiningin</h3>
\[ F(s) = \int_0^\infty f(t)\,e^{-st}\,dt \]
<p>[[Heildið|Heildi (tegur) leggur saman örmjóar ræmur og gefur flatarmálið undir ferlinum.]] er flatarmálið undir \(f(t)\) eftir að búið er að deyfa fallið með \(e^{-st}\). Fyrir hvert gildi á \(s\) kemur ein tala. Þú þarft sjaldan að reikna þetta, en það er gott að sjá einu sinni hvaðan taflan kemur.</p>` },
        { t: "syni", n: "Hvaðan kemur 1/s?", s: r`Finndu Laplace-vörpun einingaþrepsins, \(u(t) = 1\) fyrir \(t \ge 0\) (jafna 10.24 í hefti).`,
          skref: [
            { h: "Settu fallið í skilgreininguna", e: r`\[ U(s) = \int_0^\infty 1\cdot e^{-st}\,dt \]`, af: "Þrepið er 1 allan tímann eftir gangsetningu, svo aðeins deyfingin er eftir." },
            { h: "Finndu stofnfall", e: r`Fallið sem hefur afleiðuna \(e^{-st}\) er \(-\frac{1}{s}\,e^{-st}\): \[ U(s) = \left[-\frac{e^{-st}}{s}\right]_0^\infty \]`, af: r`Prófaðu: afleiðan af \(-\frac{1}{s}\,e^{-st}\) er \(-\frac{1}{s}\cdot(-s)\,e^{-st} = e^{-st}\).` },
            { h: "Settu mörkin inn", e: r`Efri mörk: \(e^{-s\cdot\infty} = 0\). Neðri mörk: \(e^0 = 1\). \[ U(s) = 0 - \left(-\frac{1}{s}\right) = \frac{1}{s} \]`, af: "Efri mörkin mínus neðri mörkin. Mínus af mínus er plús." }
          ],
          svar: r`\[ 1 \;\to\; \frac{1}{s} \] Þrep með hæðina 5 verður þá \(\frac{5}{s}\).` },
        { t: "syni", n: "Hvaðan kemur 1/(s+a)?", s: r`Finndu Laplace-vörpun \(e^{-at}\) (jafna 10.26 í hefti).`,
          skref: [
            { h: "Settu fallið inn og sameinaðu veldin", e: r`\[ \int_0^\infty e^{-at}\,e^{-st}\,dt = \int_0^\infty e^{-(s + a)t}\,dt \]`, af: "Veldisvísar leggjast saman þegar margfaldað er." },
            { h: "Berðu saman við þrepið", e: r`Þetta er sama heildi og áður, nema \((s + a)\) er komið í stað \(s\).`, af: "Þá þarf ekki að reikna aftur. Svarið er það sama með \(s + a\) í stað \(s\)." },
            { h: "Skrifaðu svarið", e: r`\[ e^{-at} \;\to\; \frac{1}{s + a} \]`, af: r`Deyfing með \(e^{-at}\) í tímarúmi hliðrar \(s\) um \(a\) í s-rúmi. Þessi regla gildir um öll föll.` }
          ],
          svar: r`\(e^{-3t} \to \frac{1}{s + 3}\). Taktu eftir formerkinu: mínus í veldinu verður plús í nefnaranum.` },
        { t: "herma", n: "Vörpunin er flatarmál", s: r`Brotalínan er \(f(t) = e^{-at}\). Bláa svæðið er fallið eftir deyfingu með \(e^{-st}\). Flatarmál þess er gildi \(F(s)\) í þessu eina \(s\).`, w: 640, h: 235, kyrr: true,
          breytur: [{ k: "a", n: r`\(a\) í \(e^{-at}\)`, min: 0, max: 3, step: 0.5, v: 0.5 }, { k: "s", n: r`\(s\)`, min: 0.5, max: 4, step: 0.5, v: 0.5 }], teikna: p => flatarmynd(p),
          jafna: p => r`\(F(s) = \frac{1}{s${p.a ? sg(p.a) : ""}}, \qquad F(${nf(p.s)}) = \frac{1}{${nf(p.s + p.a)}} = ${nf(1 / (p.s + p.a))}\)`,
          verkefni: [
            { q: r`Gerðu \(f(t)\) að einingaþrepi og finndu \(s\) sem gefur flatarmálið 0,5.`, ok: p => p.a === 0 && p.s === 2, ut: r`Með \(a = 0\) er \(f(t) = 1\) og \(F(s) = \frac{1}{s}\). Þá er \(F(2) = 0{,}5\).` },
            { q: r`Haltu \(s = 2\) og láttu flatarmálið verða 0,2.`, ok: p => p.s === 2 && p.a === 3, ut: r`\(\frac{1}{2 + 3} = 0{,}2\).` }
          ] },
        { t: "spurn", q: r`Kerfi er í hvíld í byrjun. Hvað verður \(y'\) eftir Laplace-vörpun?`, o: [r`\(s\,Y\)`, r`\(Y'\)`, r`\(\frac{Y}{s}\)`, r`\(s\)`], a: 0, ut: "Afleiða í tímarúmi er margföldun með s. Þetta er ástæðan fyrir því að aðferðin virkar.", ov: { 1: "Þá væri enn þá afleiða í jöfnunni og ekkert hefði unnist.", 2: "Deiling með s samsvarar heildi (uppsöfnun). Afleiða er öfuga aðgerðin.", 3: r`Fallið sjálft hverfur ekki. \(y\) verður \(Y\) og afleiðan bætir \(s\) framan við.` } },
        { t: "leid", id: "lp1", n: "Öll leiðin í fyrsta sinn", make() {
          const a = R(1, 6), K = R(1, 5), b = a * K;
          return { t: "Leystu fyrstu jöfnuna með Laplace", s: r`\[ y' + ${co(a, "y")} = ${nf(b)}, \qquad y(0) = 0 \] Hægri hliðin er þrep með hæðina ${nf(b)}.`, mynd: kort, skref: [
            { q: "Raðaðu skrefunum rétt.", o: ["Varpa öllum liðum jöfnunnar", r`Taka \(Y\) út fyrir sviga og einangra`, r`Skipta \(Y(s)\) í stofnbrot`, "Lesa lausnina úr töflunni"], h: "Fyrst þarf að komast yfir í s-rúmið og síðast til baka.", ut: "Þessi röð er eins í öllum dæmum." },
            { q: "Hvernig lítur jafnan út eftir vörpun?", o: [r`\(s\,Y + ${co(a, "Y")} = \frac{${nf(b)}}{s}\)`, r`\(s\,Y + ${co(a, "Y")} = ${nf(b)}\)`, r`\(s\,Y + ${nf(a)} = \frac{${nf(b)}}{s}\)`], a: 0, ov: { 1: r`Hægri hliðina þarf líka að varpa. Fastinn ${nf(b)} er þrep.`, 2: r`\(${co(a, "y")}\) er margfeldi af fallinu, svo \(Y\) þarf að fylgja með.` }, h: r`\(y' \to s\,Y\), \(y \to Y\) og fasti \(c \to \frac{c}{s}\).`, ut: "Hver liður er þýddur fyrir sig." },
            { q: r`Einangraðu \(Y\).`, vars: ["s"], uttr: `${b}/(s*(s+${a}))`, tex: r`\frac{${nf(b)}}{s\,(s + ${nf(a)})}`, fyrir: r`\(Y(s) =\)`, h: [r`Taktu \(Y\) út fyrir sviga: \((s + ${nf(a)})\,Y = \frac{${nf(b)}}{s}\).`, r`Deildu með \((s + ${nf(a)})\). Hafðu sviga utan um allan nefnarann.`], ut: r`\((s + ${nf(a)})\,Y = \frac{${nf(b)}}{s}\), svo \(Y = \frac{${nf(b)}}{s\,(s + ${nf(a)})}\).` },
            { q: r`Þetta brot má skrifa sem \(\frac{${nf(K)}}{s} - \frac{${nf(K)}}{s + ${nf(a)}}\). Þú lærir að finna það í lexíu 4. Settu á sameiginlegt brotastrik til að sannreyna. Hver verður teljarinn?`, l: "Teljari", a: b, h: r`\(${nf(K)}(s + ${nf(a)}) - ${co(K, "s")}\)`, ut: r`\(${co(K, "s")} + ${nf(b)} - ${co(K, "s")} = ${nf(b)}\). Það stemmir við \(Y\).` },
            { q: r`Varpaðu til baka lið fyrir lið. Hvað er \(y(t)\)?`, vars: ["t"], uttr: `${K}-${K}*e^(-${a}*t)`, tex: r`${nf(K)} - ${co(K, "e^{-" + co(a, "t") + "}")}`, fyrir: r`\(y(t) =\)`, h: [r`\(\frac{1}{s} \to 1\) og \(\frac{1}{s + a} \to e^{-at}\)`, "Sláðu veldisfallið inn með sviga: e^(-2*t)"], ut: r`\(y(0) = ${nf(K)} - ${nf(K)} = 0\), eins og gefið var.` }
          ], lok: r`\[ y(t) = ${co(K, r`\left(1 - e^{-${co(a, "t")}}\right)`)} \] Þetta er sama form og þú last beint úr jöfnunni í síðasta kafla.`, pl: { f: t => K * (1 - Math.exp(-a * t)), xmax: 5 / a, yref: K, yl: "y" } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ 1 \to \frac{1}{s} \]\[ e^{-at} \to \frac{1}{s + a} \]\[ y' \to s\,Y \;\text{ (í hvíld)} \]<p>Fastar fylgja með: \(3\,e^{-2t} \to \frac{3}{s + 2}\).</p>`, gen: [
          { id: "fram", n: "Varpa fallinu", make() {
            const k = R(2, 9), a = R(1, 9), c = R(1, 9), m = P([1, -1]);
            return { t: r`Finndu \(F(s)\)`, s: r`\[ f(t) = ${nf(c)}${sg(m * k, "e^{" + co(-a, "t") + "}")} \]`, f: [{ l: r`\(F(s) =\)`, uttr: `${c}/s+(${m * k})/(s+${a})`, vars: ["s"], tex: stofn([[c, 0], [m * k, -a]]) }], h: ["Varpaðu hvorum lið fyrir sig og láttu fastana fylgja.", r`\(${nf(c)} \to \frac{${nf(c)}}{s}\) og \(e^{${co(-a, "t")}} \to \frac{1}{s + ${nf(a)}}\)`],
              sol: [r`Fastinn: \(${nf(c)} \to \frac{${nf(c)}}{s}\).`, r`Veldisfallið: \(${nf(m * k)}\,e^{${co(-a, "t")}} \to \frac{${nf(m * k)}}{s + ${nf(a)}}\).`, r`\(F(s) = ${stofn([[c, 0], [m * k, -a]])}\).`] };
          } },
          { id: "einangra1", n: r`Finndu Y(s)`, make() {
            const a = R(1, 9), b = R(1, 12), c = P([1, 1, 2, 5]);
            return { t: r`Varpaðu og einangraðu \(Y(s)\)`, s: r`Kerfið er í hvíld í byrjun og hægri hliðin er þrep. \[ ${dj(0, c, a)} = ${nf(b)} \]`, f: [{ l: r`\(Y(s) =\)`, uttr: `${b}/(s*(${c}*s+${a}))`, vars: ["s"], tex: r`\frac{${nf(b)}}{s\,(${pol([c, a])})}` }], h: [r`\(y' \to s\,Y\) og \(${nf(b)} \to \frac{${nf(b)}}{s}\)`, r`\((${pol([c, a])})\,Y = \frac{${nf(b)}}{s}\)`],
              sol: [r`Varpaðu: \(${co(c, "s\\,Y")}${sg(a, "Y")} = \frac{${nf(b)}}{s}\).`, r`Taktu \(Y\) út fyrir sviga: \((${pol([c, a])})\,Y = \frac{${nf(b)}}{s}\).`, r`Deildu með sviganum: \(Y = \frac{${nf(b)}}{s\,(${pol([c, a])})}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 2 */
    {
      id: "tafla", n: "Taflan í báðar áttir", titill: "Taflan í báðar áttir", inn: "Taflan er orðabókin þín. Kúnstin er að laga brotið til þar til það lítur nákvæmlega eins út og lína í henni.",
      blokkir: [
        { t: "txt", h: r`<h2>Línurnar sem þú þarft</h2>
<p>Þetta eru helstu línurnar úr töflu 10.1 í hefti. Skrifaðu þær á formúlublaðið þitt. Tafla af þessu tagi fylgdi könnuninni 2026, en á lokaprófum 2024 og 2025 var hún ekki með.</p>
${TAFLA}
<h3>Þrjár tegundir af inntaki</h3>
<ul><li><b>Þrepafall</b> er rofi sem er kveikt á og helst á: opnaður krani, spenna sett á rás.</li><li><b>Fláafall</b> vex jafnt og þétt: \(t\), \(2t\), hitastig sem er hækkað um 2 °C á mínútu.</li><li><b>Kippfall</b> \(\delta(t)\) er snöggt högg sem er búið um leið og það byrjar: hamarshögg á massa.</li></ul>
<h3>Reglurnar um samlagningu og fasta</h3>
<p>Þú mátt varpa lið fyrir lið, og fasti fylgir sínum lið: \(3f + 2g \to 3F + 2G\). <b>Þetta gildir ekki um margfeldi.</b> Vörpun af \(f\cdot g\) er ekki \(F\cdot G\).</p>
<h3>Seinkun</h3>
<p>Ef fall kviknar \(T\) sekúndum síðar margfaldast vörpunin með \(e^{-Ts}\). Þrep með hæðina \(a\) sem kviknar við \(t = T\) verður \(\frac{a}{s}\,e^{-Ts}\) (sýnidæmi úr viku 4).</p>
<div class="ath"><b>Varúð með reglu 6 í hefti</b>Þar stendur að \(f(t)\,e^{-at}\) varpist í \(F(s - a)\). Formerkið er rangt. Rétt er \(F(s + a)\), eins og sést á línunni \(e^{-at} \to \frac{1}{s + a}\) í töflunni.</div>` },
        { t: "syni", n: "Frá tíma í s", s: r`Varpaðu \(f(t) = 3 - 2\,e^{-4t} + 5t\).`,
          skref: [
            { h: "Skiptu í liði", e: r`Þrír liðir: \(3\), \(-2\,e^{-4t}\) og \(5t\).`, af: "Vörpunin er línuleg, svo hver liður er afgreiddur einn og sér." },
            { h: "Finndu línu fyrir hvern lið", e: r`\[ 3 \to \frac{3}{s}, \qquad -2\,e^{-4t} \to \frac{-2}{s + 4}, \qquad 5t \to \frac{5}{s^2} \]`, af: r`Fastinn fyrir framan fer upp í teljarann. Í \(e^{-4t}\) er \(a = 4\).` },
            { h: "Leggðu saman", e: r`\[ F(s) = \frac{3}{s} - \frac{2}{s + 4} + \frac{5}{s^2} \]`, af: "Ekki þarf að setja á sameiginlegt brotastrik nema beðið sé um það." }
          ], svar: r`\[ F(s) = \frac{3}{s} - \frac{2}{s + 4} + \frac{5}{s^2} \]` },
        { t: "syni", n: "Frá s í tíma, með lagfæringu", s: r`Finndu \(f(t)\) ef \(F(s) = \frac{4}{s} + \frac{6}{s^2 + 9}\).`,
          skref: [
            { h: "Fyrri liðurinn", e: r`\(\frac{4}{s} \to 4\).`, af: "Bein lína í töflunni með fastann 4 fyrir framan." },
            { h: "Þekktu formið á seinni liðnum", e: r`Nefnarinn er \(s^2 + b^2\) með \(b^2 = 9\), svo \(b = 3\). Ekkert \(s\) er í teljaranum, svo þetta er sínus.`, af: r`Lína með \(s\) í teljara er kósínus. Lína með \(b\) í teljara er sínus.` },
            { h: "Lagaðu teljarann", e: r`Taflan vill \(b = 3\) í teljara en þar stendur 6: \[ \frac{6}{s^2 + 9} = 2\cdot\frac{3}{s^2 + 9} \]`, af: "Skrifaðu 6 sem 2·3. Gildið er óbreytt en nú sést línan úr töflunni." },
            { h: "Lestu úr töflunni", e: r`\[ 2\cdot\frac{3}{s^2 + 3^2} \;\to\; 2\sin 3t \]`, af: "Fastinn 2 fylgir með." }
          ], svar: r`\[ f(t) = 4 + 2\sin 3t \]`, pl: { f: t => 4 + 2 * Math.sin(3 * t), xmax: 6, yl: "f(t)" } },
        { t: "syni", n: "Þríhyrningspúls", s: r`Dæmi 10.4.2 í hefti er um púls sem fer upp í 1 á einni sekúndu og niður aftur á þeirri næstu. Finndu vörpunina, og svo vörpun sama púls þegar hann byrjar við \(t = 2\).`, mynd: D.mynd(640, 160, pulsar([0]), "Þríhyrningspúls frá 0 til 2"),
          skref: [
            { h: "Skrifaðu púlsinn sem summu af fláum", e: r`Hallinn er \(+1\) fyrst. Við \(t = 1\) breytist hann í \(-1\), sem er breyting um \(-2\). Við \(t = 2\) verður hann 0, breyting um \(+1\).`, af: "Hver breyting á halla er nýr flái sem kviknar á þeim tíma." },
            { h: "Varpaðu hverjum fláa", e: r`\[ \frac{1}{s^2} \;-\; \frac{2}{s^2}\,e^{-s} \;+\; \frac{1}{s^2}\,e^{-2s} \]`, af: r`Flái er \(\frac{1}{s^2}\) og seinkun um \(T\) gefur \(e^{-Ts}\).` },
            { h: "Settu á eitt brotastrik", e: r`\[ F(s) = \frac{1 - 2\,e^{-s} + e^{-2s}}{s^2} = \frac{\left(1 - e^{-s}\right)^2}{s^2} \]`, af: "Teljarinn er annað veldi af mismun, rétt eins og (1 − x)² = 1 − 2x + x²." },
            { h: "Seinkaðu öllum púlsinum um 2 s", mynd: D.mynd(640, 160, pulsar([2]), "Þríhyrningspúls frá 2 til 4"), e: r`\[ F_2(s) = \frac{\left(1 - e^{-s}\right)^2}{s^2}\,e^{-2s} \]`, af: "Seinkun er margföldun með einum þætti, sama hvernig fallið lítur út." }
          ], svar: r`Í heftinu stendur \(1 + 2e^{-s} + e^{-2s}\) í teljaranum. Það er prentvilla, því með plús myndi hallinn aukast við \(t = 1\) í stað þess að snúast við.` },
        { t: "spurn", q: r`Hvaða fall á \(\frac{5}{s + 2}\)?`, o: [r`\(5\,e^{-2t}\)`, r`\(5\,e^{2t}\)`, r`\(e^{-10t}\)`, r`\(5 + e^{-2t}\)`], a: 0, ut: r`\(a = 2\) og fastinn 5 fylgir með.`, ov: { 1: r`Plús í nefnaranum gefur mínus í veldinu. \(e^{2t}\) ætti \(\frac{1}{s - 2}\).`, 2: "Fastinn 5 er margfaldari fyrir framan fallið. Hann fer ekki upp í veldið.", 3: r`Það fall yrði \(\frac{5}{s} + \frac{1}{s + 2}\).` } },
        { t: "leid", id: "lp2", n: "Lagaðu teljarann", make() {
          const w = R(2, 5), k = P([2, 3, 4]), a = R(1, 5), c = P([-4, -3, -2, 2, 3]), m = P([2, 3, 5]);
          return { t: r`Finndu \(f(t)\)`, s: r`\[ F(s) = \frac{${nf(k * w)}}{s^2 + ${nf(w * w)}} + \frac{${co(m, "s")}}{s^2 + ${nf(w * w)}}${c < 0 ? " - " : " + "}\frac{${nf(Math.abs(c))}}{s + ${nf(a)}} \]`, skref: [
            { q: r`Fyrstu tveir liðirnir hafa nefnarann \(s^2 + b^2\). Hvað er \(b\)?`, l: r`\(b\)`, a: w, h: r`\(b^2 = ${nf(w * w)}\)`, ut: r`\(b = \sqrt{${nf(w * w)}} = ${nf(w)}\).` },
            { q: "Hvor þeirra verður kósínus?", o: [r`Sá sem hefur \(s\) í teljaranum`, r`Sá sem hefur bara tölu í teljaranum`], a: 0, ov: { 1: r`Skoðaðu töfluna: \(\sin bt \to \frac{b}{s^2 + b^2}\) hefur bara tölu í teljara.` }, ut: r`\(\frac{${co(m, "s")}}{s^2 + ${nf(w * w)}} \to ${nf(m)}\cos ${nf(w)}t\).` },
            { q: r`Í fyrsta liðnum þarf \(${nf(w)}\) að vera í teljara. Hvaða tala kemur þá fyrir framan sínusinn?`, l: "Fasti", a: k, h: r`\(${nf(k * w)} = \;?\;\cdot ${nf(w)}\)`, ut: r`\(${nf(k * w)} = ${nf(k)}\cdot ${nf(w)}\), svo liðurinn verður \(${nf(k)}\sin ${nf(w)}t\).` },
            { q: "Hvað verður síðasti liðurinn?", o: [r`\(${nf(c)}\,e^{-${co(a, "t")}}\)`, r`\(${nf(c)}\,e^{${co(a, "t")}}\)`, r`\(${nf(-c)}\,e^{-${co(a, "t")}}\)`], a: 0, ov: { 1: r`Plús í nefnaranum gefur mínus í veldinu.`, 2: "Formerkið fyrir framan brotið fylgir með óbreytt." }, h: r`\(\frac{1}{s + a} \to e^{-at}\)`, ut: r`\(a = ${nf(a)}\).` },
            { q: r`Hvað er \(f(0)\)?`, l: r`\(f(0)\)`, a: m + c, abs: 0.01, h: r`\(\sin 0 = 0\), \(\cos 0 = 1\) og \(e^0 = 1\)`, ut: r`\(0 + ${nf(m)}${sg(c)} = ${nf(m + c)}\).` }
          ], lok: r`\[ f(t) = ${nf(k)}\sin ${nf(w)}t + ${nf(m)}\cos ${nf(w)}t${sg(c, "e^{-" + co(a, "t") + "}")} \]` };
        } },
        { t: "aefing", minnis: r`<h3>Taflan</h3>${TAFLA}`, gen: [
          { id: "til-s", n: "Í s-rúm", make() {
            const g = P([0, 1, 2]), k = R(2, 7), w = R(2, 6), c = R(1, 8), a = R(1, 5);
            const q = [
              { f: r`${nf(k)}\sin ${nf(w)}t${sg(c)}`, u: `${k * w}/(s^2+${w * w})+${c}/s`, x: r`\frac{${nf(k * w)}}{s^2 + ${nf(w * w)}} + \frac{${nf(c)}}{s}`, s: [r`\(${nf(k)}\sin ${nf(w)}t \to ${nf(k)}\cdot\frac{${nf(w)}}{s^2 + ${nf(w * w)}} = \frac{${nf(k * w)}}{s^2 + ${nf(w * w)}}\).`, r`\(${nf(c)} \to \frac{${nf(c)}}{s}\).`] },
              { f: r`${nf(k)}\,e^{-${co(a, "t")}}\cos ${nf(w)}t`, u: `${k}*(s+${a})/((s+${a})^2+${w * w})`, x: r`\frac{${nf(k)}(s + ${nf(a)})}{(s + ${nf(a)})^2 + ${nf(w * w)}}`, s: [r`Línan fyrir \(\cos bt\) er \(\frac{s}{s^2 + b^2}\) með \(b = ${nf(w)}\).`, r`Dempunin \(e^{-${co(a, "t")}}\) skiptir \(s\) út fyrir \(s + ${nf(a)}\) alls staðar.`] },
              { f: r`${co(k, "t")}${sg(-c, "e^{-" + co(a, "t") + "}")}`, u: `${k}/s^2-${c}/(s+${a})`, x: r`\frac{${nf(k)}}{s^2} - \frac{${nf(c)}}{s + ${nf(a)}}`, s: [r`\(${co(k, "t")} \to \frac{${nf(k)}}{s^2}\).`, r`\(-${co(c, "e^{-" + co(a, "t") + "}")} \to -\frac{${nf(c)}}{s + ${nf(a)}}\).`] }
            ][g];
            return { t: r`Finndu \(F(s)\)`, s: r`\[ f(t) = ${q.f} \]`, f: [{ l: r`\(F(s) =\)`, uttr: q.u, vars: ["s"], tex: q.x }], h: ["Skiptu í liði og finndu línu í töflunni fyrir hvern.", g === 1 ? r`Dempun skiptir \(s\) út fyrir \(s + a\).` : "Fastinn fyrir framan fylgir upp í teljarann."], sol: q.s.concat(r`\(F(s) = ${q.x}\).`) };
          } },
          { id: "til-t", n: "Í tímarúm", make() {
            const g = P([0, 1, 2]), k = R(2, 6), w = R(2, 5), c = R(1, 8), a = R(1, 6);
            const q = [
              { F: r`\frac{${nf(k * w)}}{s^2 + ${nf(w * w)}}`, u: `${k}*sin(${w}*t)`, x: r`${nf(k)}\sin ${nf(w)}t`, s: [r`\(b = \sqrt{${nf(w * w)}} = ${nf(w)}\) og bara tala í teljara: sínus.`, r`\(${nf(k * w)} = ${nf(k)}\cdot ${nf(w)}\), svo fastinn er ${nf(k)}.`] },
              { F: r`\frac{${nf(c)}}{s} - \frac{${nf(k)}}{s + ${nf(a)}}`, u: `${c}-${k}*e^(-${a}*t)`, x: r`${nf(c)} - ${nf(k)}\,e^{-${co(a, "t")}}`, s: [r`\(\frac{${nf(c)}}{s} \to ${nf(c)}\).`, r`\(\frac{${nf(k)}}{s + ${nf(a)}} \to ${nf(k)}\,e^{-${co(a, "t")}}\).`] },
              { F: r`\frac{${nf(k)}}{(s + ${nf(a)})^2}`, u: `${k}*t*e^(-${a}*t)`, x: r`${nf(k)}\,t\,e^{-${co(a, "t")}}`, s: [r`Þetta er línan \(\frac{1}{(s + a)^2} \to t\,e^{-at}\) með \(a = ${nf(a)}\).`, `Fastinn ${nf(k)} fylgir með.`] }
            ][g];
            return { t: r`Finndu \(f(t)\)`, s: r`\[ F(s) = ${q.F} \]`, f: [{ l: r`\(f(t) =\)`, uttr: q.u, vars: ["t"], tex: q.x }], h: ["Hvaða lína í töflunni hefur svona nefnara?", "Lagaðu teljarann þannig að hann sé eins og í töflunni og taktu afganginn út sem fasta. Ritháttur: sin(3*t) og e^(-2*t)."], sol: q.s.concat(r`\(f(t) = ${q.x}\).`) };
          } },
          { id: "seinkun", n: "Seinkað þrep", make() {
            const a = R(2, 9), T = P([0.5, 1, 2, 3, 5]);
            return { t: "Þrep sem kviknar seint", s: r`Inntakið er 0 þangað til \(t = ${nf(T)}\) s og \(${nf(a)}\) eftir það. Finndu \(F(s)\).`, mynd: seintrep(a, T), f: [{ l: r`\(F(s) =\)`, uttr: `${a}/s*e^(-${T}*s)`, vars: ["s"], tex: r`\frac{${nf(a)}}{s}\,e^{-${co(T, "s")}}` }], h: [r`Hver væri vörpunin ef þrepið kviknaði strax?`, r`Seinkun um \(T\) margfaldar með \(e^{-Ts}\). Sláðu inn e^(-${nf(T)}*s).`],
              sol: [r`Án seinkunar: \(\frac{${nf(a)}}{s}\).`, r`Seinkun um ${nf(T)} s: margfaldaðu með \(e^{-${co(T, "s")}}\).`, r`\(F(s) = \frac{${nf(a)}}{s}\,e^{-${co(T, "s")}}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 3 */
    {
      id: "varpa", n: "Varpa og einangra Y", titill: "Frá diffurjöfnu að Y(s)", inn: "Hér lærir þú að varpa afleiðum, með og án upphafsgilda, og að einangra Y(s).",
      blokkir: [
        { t: "txt", h: r`<h2>Afleiður í s-rúmi</h2>
\[ y' \;\to\; s\,Y - y(0) \]
\[ y'' \;\to\; s^2\,Y - s\,y(0) - y'(0) \]
<p>\(y(0)\) er [[upphafsgildið|Gildi y á því augnabliki sem klukkan er sett af stað, t = 0. Þetta er venjuleg tala sem er gefin í dæminu.]] og \(y'(0)\) upphafshraðinn. Ef kerfið er <b>í hvíld</b> eru báðar tölurnar 0 og reglurnar verða \(y' \to s\,Y\) og \(y'' \to s^2\,Y\).</p>
<h3>Hvaðan kemur −y(0)?</h3>
<p>Skilgreiningin með \(y'\) er \(\int_0^\infty y'\,e^{-st}\,dt\). Hlutheildun færir afleiðuna yfir á \(e^{-st}\):</p>
\[ \int_0^\infty y'\,e^{-st}\,dt = \Big[\,y\,e^{-st}\Big]_0^\infty + s\int_0^\infty y\,e^{-st}\,dt \]
<p>Hornklofinn er 0 við efri mörkin og \(y(0)\) við þau neðri, svo hann gefur \(0 - y(0)\). Seinna heildið er \(Y(s)\) samkvæmt skilgreiningu. Þá stendur \(-y(0) + s\,Y\).</p>
<h3>Regla fyrir aðra afleiðu</h3>
<p>\(y''\) er afleiðan af \(y'\). Notaðu sömu reglu tvisvar: \(s\cdot\left(s\,Y - y(0)\right) - y'(0)\). Margfaldaðu upp úr sviganum og þá kemur línan að ofan.</p>
<div class="ath"><b>Settu svigann strax</b>Ef stuðull er við afleiðuna margfaldast hann við allt: \(5y' \to 5\left(s\,Y - y(0)\right)\). Algengasta villan er að gleyma að margfalda upphafsgildið.</div>` },
        { t: "syni", n: "Upphafsgildi sem er ekki núll", s: r`\(5y' + 2y = 4\) og \(y(0) = 3\) (sýnidæmi úr viku 4). Finndu \(Y(s)\).`,
          skref: [
            { h: "Varpaðu lið fyrir lið", e: r`\[ 5\left(s\,Y - 3\right) + 2\,Y = \frac{4}{s} \]`, af: r`\(y' \to s\,Y - y(0)\) með \(y(0) = 3\). Fastinn 4 er þrep og verður \(\frac{4}{s}\).` },
            { h: "Margfaldaðu upp úr sviganum", e: r`\[ 5\,s\,Y - 15 + 2\,Y = \frac{4}{s} \]`, af: "Talan 5 margfaldast við báða liðina í sviganum." },
            { h: "Færðu upphafsgildið yfir", e: r`\[ 5\,s\,Y + 2\,Y = \frac{4}{s} + 15 \]`, af: "Upphafsgildið virkar eins og auka inntak hægra megin." },
            { h: "Taktu Y út fyrir sviga og settu á eitt brotastrik", e: r`\[ (5s + 2)\,Y = \frac{4 + 15\,s}{s} \]`, af: r`\(15 = \frac{15\,s}{s}\).` },
            { h: "Deildu með sviganum", e: r`\[ Y(s) = \frac{15\,s + 4}{s\,(5s + 2)} \]`, af: "Nú stendur Y eitt." }
          ], svar: r`\[ Y(s) = \frac{15\,s + 4}{s\,(5s + 2)} \] Í næstu lexíu verður þetta að \(y(t) = 2 + e^{-0{,}4t}\).` },
        { t: "syni", n: "Önnur afleiða með upphafsgildum", s: r`Massi er dreginn út í \(y(0) = 1\) og sleppt úr kyrrstöðu, \(y'(0) = 0\). Enginn ytri kraftur verkar: \(y'' + 3y' + 2y = 0\). Finndu \(Y(s)\).`,
          skref: [
            { h: "Varpaðu y″", e: r`\[ y'' \to s^2\,Y - s\cdot 1 - 0 = s^2\,Y - s \]`, af: r`\(y(0) = 1\) margfaldast við \(s\) en \(y'(0) = 0\) hverfur.` },
            { h: "Varpaðu 3y′", e: r`\[ 3y' \to 3\left(s\,Y - 1\right) = 3\,s\,Y - 3 \]`, af: "Mundu eftir sviganum." },
            { h: "Settu saman", e: r`\[ s^2\,Y - s + 3\,s\,Y - 3 + 2\,Y = 0 \]`, af: "Hægri hliðin er núll og vörpun af núlli er núll." },
            { h: "Færðu allt án Y yfir og taktu Y út fyrir sviga", e: r`\[ (s^2 + 3s + 2)\,Y = s + 3 \]`, af: r`Liðirnir \(-s\) og \(-3\) skipta um formerki þegar þeim er bætt við báðum megin.` },
            { h: "Einangraðu", e: r`\[ Y(s) = \frac{s + 3}{s^2 + 3s + 2} \]`, af: "Nefnarinn er alltaf kennijafnan úr diffurjöfnunni. Ræturnar segja hvernig kerfið hegðar sér." }
          ], svar: r`\[ Y(s) = \frac{s + 3}{(s + 1)(s + 2)} \] Upphafsgildin lenda í teljaranum. Nefnarinn er sá sami hvernig sem kerfið byrjar.` },
        { t: "spurn", q: r`Hvað verður \(4y'\) ef \(y(0) = 2\)?`, o: [r`\(4sY - 8\)`, r`\(4sY - 2\)`, r`\(4sY\)`, r`\(4sY + 8\)`], a: 0, ut: r`\(4\left(sY - 2\right) = 4sY - 8\).`, ov: { 1: "Talan 4 þarf líka að margfaldast við upphafsgildið.", 2: r`Það gildir bara ef \(y(0) = 0\).`, 3: "Upphafsgildið er dregið frá í reglunni." } },
        { t: "leid", id: "lp3", n: "Fyrsta röð með upphafsgildi", make() {
          const c = P([2, 3, 4, 5]), d = R(1, 6), F = R(1, 12), y0 = R(1, 5);
          return { t: r`Finndu \(Y(s)\)`, s: r`\[ ${dj(0, c, d)} = ${nf(F)}, \qquad y(0) = ${nf(y0)} \]`, skref: [
            { q: r`Hvað verður liðurinn \(${co(c, "y'")}\)?`, o: [r`\(${nf(c)}\,(s\,Y - ${nf(y0)})\)`, r`\(${nf(c)}\,s\,Y - ${nf(y0)}\)`, r`\(${nf(c)}\,(s\,Y + ${nf(y0)})\)`], a: 0, ov: { 1: r`Stuðullinn ${nf(c)} margfaldast við alla afleiðuna, líka upphafsgildið.`, 2: "Upphafsgildið er dregið frá." }, h: r`\(y' \to s\,Y - y(0)\)`, ut: r`Margfaldað út: \(${co(c, "s")}\,Y - ${nf(c * y0)}\).` },
            { q: "Hvaða tala færist yfir á hægri hliðina, með plús?", l: r`\(c\cdot y(0)\)`, a: c * y0, h: r`\(${nf(c)}\cdot ${nf(y0)}\)`, ut: r`\(${co(c, "s")}\,Y + ${co(d, "Y")} = \frac{${nf(F)}}{s} + ${nf(c * y0)}\).` },
            { q: r`Hvað stendur í sviganum þegar þú tekur \(Y\) út fyrir?`, vars: ["s"], uttr: `${c}*s+${d}`, fyrir: "Svigi", h: r`Stuðlarnir við \(Y\) eru \(${co(c, "s")}\) og \(${nf(d)}\).`, ut: r`\((${pol([c, d])})\,Y\).` },
            { q: r`Settu hægri hliðina á brotastrik með nefnarann \(s\). Hver er teljarinn?`, vars: ["s"], uttr: `${c * y0}*s+${F}`, fyrir: "Teljari", h: r`\(${nf(c * y0)} = \frac{${co(c * y0, "s")}}{s}\)`, ut: r`\(\frac{${pol([c * y0, F])}}{s}\).` },
            { q: r`Hvað er \(Y(s)\)?`, vars: ["s"], uttr: `(${c * y0}*s+${F})/(s*(${c}*s+${d}))`, tex: r`\frac{${pol([c * y0, F])}}{s\,(${pol([c, d])})}`, fyrir: r`\(Y(s) =\)`, h: "Deildu með sviganum. Hafðu sviga utan um teljara og nefnara.", ut: r`Prófaðu: þegar \(s\) er mjög stórt er \(s\,Y \approx \frac{${nf(c * y0)}}{${nf(c)}} = ${nf(y0)}\), sem er upphafsgildið.` }
          ], lok: r`\[ Y(s) = \frac{${pol([c * y0, F])}}{s\,(${pol([c, d])})} \]` };
        } },
        { t: "leid", id: "lp3b", n: "Önnur röð með upphafsgildum", make() {
          const a1 = R(2, 7), a2 = R(2, 10), y0 = R(1, 4), v0 = P([-2, 1, 2, 3]), n0 = v0 + a1 * y0;
          return { t: r`Finndu \(Y(s)\) fyrir annarrar raðar kerfi`, s: r`\[ ${dj(1, a1, a2)} = 0, \qquad y(0) = ${nf(y0)}, \quad y'(0) = ${nf(v0)} \]`, skref: [
            { q: r`Hvað verður \(y''\)?`, o: [r`\(s^2\,Y - ${co(y0, "s")}${sg(-v0)}\)`, r`\(s^2\,Y - ${nf(y0)}${sg(-v0, "s")}\)`, r`\(s^2\,Y\)`], a: 0, ov: { 1: r`Upphafsstaðan \(y(0)\) margfaldast við \(s\), en upphafshraðinn ekki.`, 2: "Það gildir bara í hvíld. Hér eru upphafsgildin ekki núll." }, h: r`\(s^2\,Y - s\,y(0) - y'(0)\)`, ut: r`\(y(0) = ${nf(y0)}\) og \(y'(0) = ${nf(v0)}\).` },
            { q: r`Hvaða tala fylgir með þegar \(${co(a1, "y'")}\) er varpað, það er \(${nf(a1)}\cdot y(0)\)?`, l: "Tala", a: a1 * y0, h: r`\(${nf(a1)}\,(s\,Y - ${nf(y0)})\)`, ut: r`\(${co(a1, "s")}\,Y - ${nf(a1 * y0)}\).` },
            { q: r`Safnaðu öllu án \(Y\) hægra megin. Hvað stendur þar?`, vars: ["s"], uttr: `${y0}*s+${n0}`, tex: pol([y0, n0]), fyrir: "Hægri hlið", h: [r`Allir liðirnir skipta um formerki: \(${co(y0, "s")}\), \(${nf(v0)}\) og \(${nf(a1 * y0)}\).`, r`Leggðu tölurnar saman: \(${nf(v0)} + ${nf(a1 * y0)}\).`], ut: r`\((${pol([1, a1, a2])})\,Y = ${pol([y0, n0])}\).` },
            { q: r`Hvað er \(Y(s)\)?`, vars: ["s"], uttr: `(${y0}*s+${n0})/(s^2+${a1}*s+${a2})`, tex: r`\frac{${pol([y0, n0])}}{${pol([1, a1, a2])}}`, fyrir: r`\(Y(s) =\)`, h: "Deildu með margliðunni sem er við Y.", ut: "Nefnarinn er kennijafna kerfisins." }
          ], lok: r`\[ Y(s) = \frac{${pol([y0, n0])}}{${pol([1, a1, a2])}} \]` };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ y' \to s\,Y - y(0) \]\[ y'' \to s^2\,Y - s\,y(0) - y'(0) \]<ol><li>Varpaðu með sviga.</li><li>Færðu upphafsgildi yfir.</li><li>\(Y\) út fyrir sviga.</li><li>Eitt brotastrik hægra megin.</li><li>Deildu.</li></ol>`, gen: [
          { id: "fyrsta", n: "Fyrsta röð", make() {
            const c = P([1, 2, 3, 4]), d = R(1, 8), F = R(1, 9), y0 = R(1, 6);
            return { t: r`Finndu \(Y(s)\)`, s: r`\[ ${dj(0, c, d)} = ${nf(F)}, \qquad y(0) = ${nf(y0)} \]`, f: [{ l: r`\(Y(s) =\)`, uttr: `(${c * y0}*s+${F})/(s*(${c}*s+${d}))`, vars: ["s"], tex: r`\frac{${pol([c * y0, F])}}{s\,(${pol([c, d])})}` }], h: [r`\(${co(c, "")}(s\,Y - ${nf(y0)}) + ${co(d, "Y")} = \frac{${nf(F)}}{s}\)`, r`\((${pol([c, d])})\,Y = \frac{${nf(F)}}{s} + ${nf(c * y0)}\)`],
              sol: [r`Varpaðu: \(${co(c, "s")}\,Y - ${nf(c * y0)} + ${co(d, "Y")} = \frac{${nf(F)}}{s}\).`, r`Færðu yfir og taktu \(Y\) út: \((${pol([c, d])})\,Y = \frac{${nf(F)}}{s} + ${nf(c * y0)} = \frac{${pol([c * y0, F])}}{s}\).`, r`Deildu: \(Y = \frac{${pol([c * y0, F])}}{s\,(${pol([c, d])})}\).`] };
          } },
          { id: "onnur", n: "Önnur röð í hvíld", make() {
            const c = P([1, 1, 2]), a1 = R(1, 8), a2 = R(1, 12), b = R(1, 9);
            return { t: r`Finndu \(Y(s)\)`, s: r`Kerfið er í hvíld og \(u\) er einingaþrep. \[ ${dj(c, a1, a2)} = ${co(b, "u")} \]`, f: [{ l: r`\(Y(s) =\)`, uttr: `${b}/(s*(${c}*s^2+${a1}*s+${a2}))`, vars: ["s"], tex: r`\frac{${nf(b)}}{s\,(${pol([c, a1, a2])})}` }], h: [r`Í hvíld: \(y'' \to s^2\,Y\) og \(y' \to s\,Y\).`, r`Einingaþrep: \(u \to \frac{1}{s}\).`],
              sol: [r`Varpaðu: \(${co(c, "s^2")}\,Y${sg(a1, "s")}\,Y${sg(a2, "Y")} = \frac{${nf(b)}}{s}\).`, r`Taktu \(Y\) út: \((${pol([c, a1, a2])})\,Y = \frac{${nf(b)}}{s}\).`, r`\(Y = \frac{${nf(b)}}{s\,(${pol([c, a1, a2])})}\).`] };
          } },
          { id: "frjals", n: "Önnur röð, sleppt", make() {
            const a1 = R(1, 6), a2 = R(1, 10), y0 = R(1, 5), v0 = P([0, 0, 1, -1, 2]), n0 = v0 + a1 * y0;
            return { t: r`Finndu \(Y(s)\)`, s: r`\[ ${dj(1, a1, a2)} = 0, \qquad y(0) = ${nf(y0)}, \quad y'(0) = ${nf(v0)} \]`, f: [{ l: r`\(Y(s) =\)`, uttr: `(${y0}*s+${n0})/(s^2+${a1}*s+${a2})`, vars: ["s"], tex: r`\frac{${pol([y0, n0])}}{${pol([1, a1, a2])}}` }], h: [r`\(y'' \to s^2\,Y - s\,y(0) - y'(0)\)`, r`Hægra megin safnast \(${co(y0, "s")}\), \(${nf(v0)}\) og \(${nf(a1)}\cdot ${nf(y0)}\).`],
              sol: [r`\(s^2\,Y - ${co(y0, "s")}${v0 ? sg(-v0) : ""}${sg(a1, "s")}\,Y - ${nf(a1 * y0)}${sg(a2, "Y")} = 0\).`, r`\((${pol([1, a1, a2])})\,Y = ${pol([y0, n0])}\).`, r`\(Y = \frac{${pol([y0, n0])}}{${pol([1, a1, a2])}}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 4 */
    {
      id: "stofnbrot", n: "Stofnbrot", titill: "Stofnbrot með ólíkum rótum", inn: "Taflan þekkir bara lítil brot. Stofnbrotaliðun klýfur stórt brot í lítil.",
      blokkir: [
        { t: "txt", h: r`<h2>Samnefnari aftur á bak</h2>
<p>Þú kannt að leggja saman \(\frac{2}{s} + \frac{3}{s + 1} = \frac{5s + 2}{s(s + 1)}\). [[Stofnbrotaliðun|Að skrifa brot með margþættum nefnara sem summu af brotum þar sem hvert hefur einn þátt í nefnara.]] er að fara í hina áttina: þú færð stóra brotið og finnur litlu brotin.</p>
<h3>Skref 1: þáttaðu nefnarann</h3>
<p>Finndu [[ræturnar|Rót nefnarans er gildi á s sem gerir nefnarann núll. Hún er líka kölluð póll.]]. Rótin \(p\) gefur þáttinn \((s - p)\). Rótin \(-2\) gefur því \((s + 2)\).</p>
<h3>Skref 2: eitt brot fyrir hvern þátt</h3>
\[ \frac{N(s)}{(s - p_1)(s - p_2)} = \frac{A}{s - p_1} + \frac{B}{s - p_2} \]
<h3>Skref 3: haltu yfir og settu inn</h3>
<p>Til að finna \(A\): haltu fingri yfir þættinum \((s - p_1)\) í upphaflega brotinu og settu \(s = p_1\) í allt sem eftir stendur (jafna 10.52 í hefti).</p>
<p><b>Af hverju virkar þetta?</b> Ef þú margfaldar báðar hliðar með \((s - p_1)\) stendur \(A\) eitt eftir hægra megin og hin brotin fá þáttinn \((s - p_1)\) í teljara. Þegar \(s = p_1\) verður sá þáttur núll og þau hverfa.</p>
<div class="ath"><b>Áður en þú byrjar</b>Aðferðin gerir ráð fyrir að stuðullinn við \(s\) í hverjum þætti sé 1. Ef nefnarinn er \(s(5s + 2)\) skaltu deila fyrst ofan og neðan með 5.</div>` },
        { t: "syni", n: "Tvær rætur", s: r`Finndu \(y(t)\) ef \[ Y(s) = \frac{9 - 3s}{(s + 1)(s + 7)} \] (sýnidæmi úr viku 4)`,
          skref: [
            { h: "Settu upp litlu brotin", e: r`\[ \frac{9 - 3s}{(s + 1)(s + 7)} = \frac{A}{s + 1} + \frac{B}{s + 7} \]`, af: "Tveir ólíkir þættir í nefnara gefa tvö brot." },
            { h: "Finndu A", e: r`Haltu yfir \((s + 1)\) og settu \(s = -1\): \[ A = \frac{9 - 3\cdot(-1)}{(-1) + 7} = \frac{12}{6} = 2 \]`, af: "Rótin er talan sem gerir þáttinn sem þú hélst yfir að núlli." },
            { h: "Finndu B", e: r`Haltu yfir \((s + 7)\) og settu \(s = -7\): \[ B = \frac{9 - 3\cdot(-7)}{(-7) + 1} = \frac{30}{-6} = -5 \]`, af: "Settu sviga utan um neikvæðar tölur. Þar verða flestar villurnar." },
            { h: "Prófaðu með einni tölu", e: r`Settu \(s = 0\). Vinstri: \(\frac{9}{7}\). Hægri: \(\frac{2}{1} - \frac{5}{7} = \frac{9}{7}\).`, af: "Ein tala sem er ekki rót nægir oftast til að grípa reikningsvillu." },
            { h: "Lestu úr töflunni", e: r`\[ \frac{2}{s + 1} \to 2\,e^{-t}, \qquad \frac{-5}{s + 7} \to -5\,e^{-7t} \]`, af: r`\(\frac{1}{s + a} \to e^{-at}\).` }
          ], svar: r`\[ y(t) = 2\,e^{-t} - 5\,e^{-7t} \]`, pl: { f: t => 2 * Math.exp(-t) - 5 * Math.exp(-7 * t), xmax: 5, ymin: -3.2, ymax: 1.8, yl: "y" } },
        { t: "syni", n: "Þrjár rætur", s: r`Dæmi 10.4.3 a í hefti: \[ Y(s) = \frac{4s + 2}{s\,(s + 1)(s + 2)} \]`,
          skref: [
            { h: "Settu upp þrjú brot", e: r`\[ Y(s) = \frac{A}{s} + \frac{B}{s + 1} + \frac{C}{s + 2} \]`, af: r`Þátturinn \(s\) er \((s - 0)\), svo rót hans er 0.` },
            { h: "A: settu s = 0", e: r`\[ A = \frac{4\cdot 0 + 2}{(0 + 1)(0 + 2)} = \frac{2}{2} = 1 \]`, af: r`Haldið er yfir \(s\).` },
            { h: "B: settu s = −1", e: r`\[ B = \frac{4\cdot(-1) + 2}{(-1)\cdot(-1 + 2)} = \frac{-2}{-1} = 2 \]`, af: r`Haldið er yfir \((s + 1)\). Hinir þættirnir eru \(s = -1\) og \(s + 2 = 1\).` },
            { h: "C: settu s = −2", e: r`\[ C = \frac{4\cdot(-2) + 2}{(-2)\cdot(-2 + 1)} = \frac{-6}{2} = -3 \]`, af: r`Haldið er yfir \((s + 2)\). Margfeldið \((-2)\cdot(-1)\) er jákvætt.` },
            { h: "Varpaðu til baka", e: r`\[ y(t) = 1 + 2\,e^{-t} - 3\,e^{-2t} \]`, af: r`\(\frac{1}{s} \to 1\).` }
          ], svar: r`\[ y(t) = 1 + 2\,e^{-t} - 3\,e^{-2t} \] Prófun: \(y(0) = 1 + 2 - 3 = 0\). Í handskrifuðu lausninni stendur \(+3\,e^{-2t}\) í síðustu línu. Það er formerkisvilla, stuðullinn er \(-3\).`, pl: { f: t => 1 + 2 * Math.exp(-t) - 3 * Math.exp(-2 * t), xmax: 6, yref: 1, yl: "y" } },
        { t: "syni", n: "Þegar stuðull er við s", s: r`Kláraðu dæmið úr síðustu lexíu: \[ Y(s) = \frac{15\,s + 4}{s\,(5s + 2)} \]`,
          skref: [
            { h: "Deildu ofan og neðan með 5", e: r`\[ Y(s) = \frac{3\,s + 0{,}8}{s\,(s + 0{,}4)} \]`, af: r`Þá er stuðullinn við \(s\) í hverjum þætti 1 og rótin sést beint: \(-0{,}4\).` },
            { h: "A: settu s = 0", e: r`\[ A = \frac{0{,}8}{0{,}4} = 2 \]`, af: r`Haldið er yfir \(s\).` },
            { h: "B: settu s = −0,4", e: r`\[ B = \frac{3\cdot(-0{,}4) + 0{,}8}{-0{,}4} = \frac{-0{,}4}{-0{,}4} = 1 \]`, af: r`Haldið er yfir \((s + 0{,}4)\) og eftir er bara \(s\) í nefnara.` },
            { h: "Varpaðu til baka", e: r`\[ y(t) = 2 + e^{-0{,}4t} \]`, af: "Fastinn 2 er lokagildið og veldisfallið er það sem dvínar." }
          ], svar: r`\(y(t) = 2 + e^{-0{,}4t}\). Prófun: \(y(0) = 2 + 1 = 3\), eins og gefið var, og í jafnvægi er \(2y = 4\), svo \(y = 2\).`, pl: { f: t => 2 + Math.exp(-0.4 * t), xmax: 14, ymin: 0, ymax: 3.4, yref: 2, yl: "y" } },
        { t: "spurn", q: r`Þú ert að finna stuðulinn yfir \((s + 3)\) í \(\frac{6}{s\,(s + 3)}\). Hvað færðu?`, o: [r`\(\frac{6}{-3} = -2\)`, r`\(\frac{6}{3} = 2\)`, r`\(\frac{6}{0}\), ekki hægt`, r`\(\frac{6}{-3 + 3}\)`], a: 0, ut: r`Haltu yfir \((s + 3)\) og settu \(s = -3\) í \(\frac{6}{s}\).`, ov: { 1: r`Rót þáttarins \((s + 3)\) er \(-3\), ekki \(+3\).`, 2: r`Rótin er \(-3\), ekki 0. Rótin 0 á við þáttinn \(s\).`, 3: r`Þáttinn \((s + 3)\) á að halda yfir. Hann á ekki að reikna með.` } },
        thjalfi,
        { t: "leid", id: "lp4", n: "Önnur röð, tvær rauntölurætur", make() {
          const a = R(1, 4), b = a + R(1, 3), q = P([1, 2]), F = a * b * (b - a) * q, L = [[(b - a) * q, 0], [-b * q, -a], [a * q, -b]];
          return { t: "Frá diffurjöfnu að y(t)", s: r`Dæmi af sömu gerð og 10.4.4 d í hefti. Kerfið er í hvíld og \(u\) er einingaþrep. \[ ${dj(1, a + b, a * b)} = ${co(F, "u")} \]`, skref: [
            { q: r`Hvað er \(Y(s)\)?`, vars: ["s"], uttr: `${F}/(s*(s^2+${a + b}*s+${a * b}))`, tex: r`\frac{${nf(F)}}{s\,(${pol([1, a + b, a * b])})}`, fyrir: r`\(Y(s) =\)`, h: [r`\(y'' \to s^2 Y\), \(y' \to s\,Y\), \(u \to \frac{1}{s}\)`, r`\((${pol([1, a + b, a * b])})\,Y = \frac{${nf(F)}}{s}\)`], ut: r`Ekki gleyma \(s\) úr þrepinu í nefnaranum.` },
            { q: r`Hver er rót \(${pol([1, a + b, a * b])}\) sem er nær núlli?`, l: r`\(p_1\)`, a: -a, h: [r`Leitaðu að tveimur tölum með summuna ${nf(a + b)} og margfeldið ${nf(a * b)}.`, "Ræturnar eru þær tölur með mínus."], ut: r`Hin rótin er \(${nf(-b)}\), svo nefnarinn er \(s\,(s + ${nf(a)})(s + ${nf(b)})\).` },
            { q: r`Finndu \(A\) yfir \(s\). Settu \(s = 0\).`, l: r`\(A\)`, a: L[0][0], h: r`\(\frac{${nf(F)}}{${nf(a)}\cdot ${nf(b)}}\)`, ut: r`\(A = \frac{${nf(F)}}{${nf(a * b)}} = ${nf(L[0][0])}\). Þetta er lokagildið.` },
            { q: r`Finndu \(B\) yfir \((s + ${nf(a)})\). Settu \(s = ${nf(-a)}\).`, l: r`\(B\)`, a: L[1][0], h: r`\(\frac{${nf(F)}}{(${nf(-a)})(${nf(-a)} + ${nf(b)})}\)`, ut: r`\(B = \frac{${nf(F)}}{${nf(-a * (b - a))}} = ${nf(L[1][0])}\).` },
            { q: r`Finndu \(C\) yfir \((s + ${nf(b)})\). Settu \(s = ${nf(-b)}\).`, l: r`\(C\)`, a: L[2][0], h: r`\(\frac{${nf(F)}}{(${nf(-b)})(${nf(-b)} + ${nf(a)})}\)`, ut: r`\(C = \frac{${nf(F)}}{${nf(b * (b - a))}} = ${nf(L[2][0])}\). Summan \(A + B + C\) er 0 og það þýðir \(y(0) = 0\).` },
            { q: r`Skrifaðu \(y(t)\).`, vars: ["t"], uttr: sumU(L), tex: sumT(L), fyrir: r`\(y(t) =\)`, h: r`\(\frac{k}{s + a} \to k\,e^{-at}\)`, ut: r`\(y(t) = ${sumT(L)}\).` }
          ], lok: r`\[ y(t) = ${sumT(L)} \]`, pl: { f: sumF(L), xmax: 6 / a, yref: L[0][0], yl: "y" } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Stuðullinn við \(s\) í hverjum þætti á að vera 1.</li><li>Eitt brot fyrir hverja rót.</li><li>Haltu yfir þáttinn, settu rótina inn.</li><li>Prófaðu með einni tölu.</li></ol><p>Ef teljarinn er bara tala og nefnarinn hefur tvö stig eða meira á summa stuðlanna að vera 0.</p>`, gen: [
          { id: "tvaer", n: "Tvær rætur", make() {
            const p = -R(1, 4), q = p - R(1, 4), A1 = P([-4, -3, -2, -1, 1, 2, 3, 5]), B1 = P([-5, -3, -2, 1, 2, 4]), N = [A1 + B1, -A1 * q - B1 * p], L = [[A1, p], [B1, q]];
            return { t: r`Liðaðu og varpaðu til baka`, s: r`\[ Y(s) = \frac{${pol(N)}}{${thatt(p)}${thatt(q)}} = \frac{A}{${ber(p)}} + \frac{B}{${ber(q)}} \]`, f: [{ l: r`\(A\)`, a: A1 }, { l: r`\(B\)`, a: B1 }, { l: r`\(y(t) =\)`, uttr: sumU(L), vars: ["t"], tex: sumT(L) }], h: [r`Til að finna \(A\): haltu yfir \(${thatt(p)}\) og settu \(s = ${nf(p)}\).`, r`\(A = \frac{${nf(N[0] * p + N[1])}}{${nf(p - q)}}\) og \(B = \frac{${nf(N[0] * q + N[1])}}{${nf(q - p)}}\).`],
              sol: [r`\(s = ${nf(p)}\): teljarinn er \(${nf(N[0] * p + N[1])}\) og \(${ber(q)} = ${nf(p - q)}\), svo \(A = ${nf(A1)}\).`, r`\(s = ${nf(q)}\): teljarinn er \(${nf(N[0] * q + N[1])}\) og \(${ber(p)} = ${nf(q - p)}\), svo \(B = ${nf(B1)}\).`, r`\(y(t) = ${sumT(L)}\).`] };
          } },
          { id: "threp", n: "Þrep á annarrar raðar kerfi", make() {
            const a = R(1, 3), b = a + R(1, 3), q = P([1, 2, 3]), F = a * b * (b - a) * q, L = [[(b - a) * q, 0], [-b * q, -a], [a * q, -b]];
            return { t: r`Finndu stuðlana og \(y(t)\)`, s: r`\[ Y(s) = \frac{${nf(F)}}{s\,(${pol([1, a + b, a * b])})} \]`, f: [{ l: r`Stuðull yfir \(s\)`, a: L[0][0] }, { l: r`Stuðull yfir \((s + ${nf(a)})\)`, a: L[1][0] }, { l: r`Stuðull yfir \((s + ${nf(b)})\)`, a: L[2][0] }, { l: r`\(y(t) =\)`, uttr: sumU(L), vars: ["t"], tex: sumT(L) }], h: [r`Þáttaðu: \(${pol([1, a + b, a * b])} = (s + ${nf(a)})(s + ${nf(b)})\).`, r`Settu inn \(s = 0\), \(s = ${nf(-a)}\) og \(s = ${nf(-b)}\) hvert á eftir öðru.`],
              sol: [r`\(${pol([1, a + b, a * b])} = (s + ${nf(a)})(s + ${nf(b)})\).`, r`\(s = 0\): \(\frac{${nf(F)}}{${nf(a)}\cdot ${nf(b)}} = ${nf(L[0][0])}\).`, r`\(s = ${nf(-a)}\): \(\frac{${nf(F)}}{(${nf(-a)})\cdot ${nf(b - a)}} = ${nf(L[1][0])}\).`, r`\(s = ${nf(-b)}\): \(\frac{${nf(F)}}{(${nf(-b)})\cdot(${nf(a - b)})} = ${nf(L[2][0])}\).`, r`\(y(t) = ${sumT(L)}\).`], pl: { f: sumF(L), xmax: 6 / a, yref: L[0][0], yl: "y" } };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 5 */
    {
      id: "tvofold", n: "Tvöföld rót", titill: "Stofnbrot með tvöfaldri rót", inn: "Þegar sami þátturinn kemur tvisvar fyrir í nefnara þarf eitt aukabrot.",
      blokkir: [
        { t: "txt", h: r`<h2>Tvö brot fyrir tvöfalda rót</h2>
<p>Ef \((s - p)^2\) er í nefnara þarftu bæði brot með fyrsta veldi og öðru veldi:</p>
\[ \frac{N(s)}{s\,(s - p)^2} = \frac{A}{s} + \frac{B}{s - p} + \frac{C}{(s - p)^2} \]
<h3>Hvernig finnst hver stuðull?</h3>
<ul><li>\(A\) finnst eins og áður: haltu yfir \(s\) og settu \(s = 0\).</li><li>\(C\) er yfir <b>hæsta</b> veldinu. Haltu yfir allt \((s - p)^2\) og settu \(s = p\).</li><li>\(B\) finnst <b>ekki</b> með því að halda yfir. Þá yrði núll eftir í nefnara. Notaðu í staðinn aðra hvora þessa leið:</li></ul>
<div class="ex"><b>Leið 1: veldu þægilega tölu</b>Þegar \(A\) og \(C\) eru þekkt er \(B\) eina óþekkta stærðin. Settu eina tölu fyrir \(s\), sem er ekki rót, og leystu.</div>
<div class="ex"><b>Leið 2: berðu saman hæsta veldið</b>Settu hægri hliðina á sama nefnara. Stuðullinn við \(s^2\) í teljaranum er \(A + B\). Ef \(N(s)\) er bara tala er enginn \(s^2\)-liður þar, svo \(A + B = 0\).</div>
<p>Heftið notar þriðju leiðina, afleiðu af \((s - p)^2\,Y(s)\) (jafna 10.54). Hún gefur sama svar.</p>
<h3>Til baka</h3>
\[ \frac{1}{(s + a)^2} \;\to\; t\,e^{-at} \]
<p>Sérstaklega er \(\frac{1}{s^2} \to t\), því þá er \(a = 0\).</p>` },
        { t: "syni", n: "Tvöföld rót í núlli", s: r`Dæmi 10.4.4 c í hefti: \(y'' + y' = u\), kerfið í hvíld og \(u\) er einingaþrep.`,
          skref: [
            { h: "Varpaðu og einangraðu", e: r`\[ (s^2 + s)\,Y = \frac{1}{s} \quad\Rightarrow\quad Y = \frac{1}{s\cdot s\,(s + 1)} = \frac{1}{s^2(s + 1)} \]`, af: r`\(s^2 + s = s(s + 1)\). Með \(s\) úr þrepinu verður \(s\) tvöfaldur þáttur.` },
            { h: "Settu upp brotin", e: r`\[ \frac{1}{s^2(s + 1)} = \frac{A}{s} + \frac{B}{s^2} + \frac{C}{s + 1} \]`, af: "Rótin 0 er tvöföld og fær tvö brot. Rótin −1 er einföld og fær eitt." },
            { h: "B: haltu yfir s² og settu s = 0", e: r`\[ B = \frac{1}{0 + 1} = 1 \]`, af: "Hæsta veldið af tvöföldu rótinni finnst alltaf með því að halda yfir." },
            { h: "C: haltu yfir (s + 1) og settu s = −1", e: r`\[ C = \frac{1}{(-1)^2} = 1 \]`, af: "Einföld rót, venjuleg aðferð." },
            { h: "A: settu s = 1 í alla jöfnuna", e: r`\[ \frac{1}{1\cdot 2} = \frac{A}{1} + \frac{1}{1} + \frac{1}{2} \quad\Rightarrow\quad A = \frac{1}{2} - 1 - \frac{1}{2} = -1 \]`, af: r`Nú er \(A\) eina óþekkta stærðin, svo hvaða tala sem er dugar ef hún er ekki rót.` },
            { h: "Varpaðu til baka", e: r`\[ y(t) = -1 + t + e^{-t} \]`, af: r`\(-\frac{1}{s} \to -1\), \(\frac{1}{s^2} \to t\) og \(\frac{1}{s + 1} \to e^{-t}\).` }
          ], svar: r`\(y(t) = t - 1 + e^{-t}\). Prófun: \(y(0) = 0 - 1 + 1 = 0\). Liðurinn \(t\) vex endalaust, því í jöfnunni er enginn \(y\)-liður sem heldur á móti.`, pl: { f: t => t - 1 + Math.exp(-t), xmax: 5, yl: "y" } },
        { t: "syni", n: "Markdempað kerfi", s: r`\(y'' + 6y' + 9y = 9u\), kerfið í hvíld og \(u\) er einingaþrep.`,
          skref: [
            { h: "Varpaðu og þáttaðu", e: r`\[ Y = \frac{9}{s\,(s^2 + 6s + 9)} = \frac{9}{s\,(s + 3)^2} \]`, af: r`\(6^2 - 4\cdot 9 = 0\), svo rótin \(-3\) er tvöföld.` },
            { h: "Settu upp brotin", e: r`\[ Y = \frac{A}{s} + \frac{B}{s + 3} + \frac{C}{(s + 3)^2} \]`, af: "Bæði veldin af (s + 3) þurfa að vera með." },
            { h: "A og C með því að halda yfir", e: r`\[ A = \frac{9}{(0 + 3)^2} = 1, \qquad C = \left.\frac{9}{s}\right|_{s = -3} = -3 \]`, af: r`Fyrir \(C\) er haldið yfir allt \((s + 3)^2\).` },
            { h: "B með hæsta veldinu", e: r`Stuðullinn við \(s^2\): \(A + B = 0\), svo \(B = -1\).`, af: r`Á sameiginlegu brotastriki er teljarinn \(A(s + 3)^2 + B\,s(s + 3) + C\,s\). Bara fyrstu tveir liðirnir gefa \(s^2\).` },
            { h: "Varpaðu til baka", e: r`\[ y(t) = 1 - e^{-3t} - 3t\,e^{-3t} \]`, af: r`\(\frac{-3}{(s + 3)^2} \to -3t\,e^{-3t}\).` }
          ], svar: r`\[ y(t) = 1 - e^{-3t}(1 + 3t) \] Tvöföld rauntölurót kallast markdempun. Með sama stuðul við \(y\) er engin önnur svörun hraðari án þess að fara yfir jafnvægisgildið.`, pl: { f: onnur(1, 1, 3), xmax: 3, yref: 1, yl: "y" } },
        { t: "spurn", q: r`Hvernig á að skipta \(\frac{5}{s\,(s + 2)^2}\)?`, o: [r`\(\frac{A}{s} + \frac{B}{s + 2} + \frac{C}{(s + 2)^2}\)`, r`\(\frac{A}{s} + \frac{B}{(s + 2)^2}\)`, r`\(\frac{A}{s} + \frac{B}{s + 2} + \frac{C}{s + 2}\)`, r`\(\frac{A}{s} + \frac{B}{s + 2}\)`], a: 0, ut: "Bæði fyrsta og annað veldi af þættinum þurfa að vera með.", ov: { 1: r`Hér vantar \(\frac{B}{s + 2}\). Með aðeins tveimur stuðlum er ekki hægt að láta alla liði teljarans stemma.`, 2: r`Tvö eins brot renna saman í eitt, \(\frac{B + C}{s + 2}\). Annað þeirra þarf að vera í öðru veldi.`, 3: r`Samnefnari þessara brota er \(s(s + 2)\) og nær aldrei öðru veldi.` } },
        { t: "leid", id: "lp5", n: "Tvöföld rót", make() {
          const p = R(1, 5), K = R(1, 4), F = K * p * p;
          return { t: "Leystu kerfi með tvöfalda rót", s: r`Kerfið er í hvíld og \(u\) er einingaþrep. \[ ${dj(1, 2 * p, p * p)} = ${co(F, "u")} \]`, skref: [
            { q: r`Hver er tvöfalda rótin í \(${pol([1, 2 * p, p * p])} = 0\)?`, l: r`\(p\)`, a: -p, h: r`\(\frac{-${nf(2 * p)} \pm \sqrt{${nf(4 * p * p)} - ${nf(4 * p * p)}}}{2}\)`, ut: r`Talan undir rótinni er 0. \(${pol([1, 2 * p, p * p])} = (s + ${nf(p)})^2\).` },
            { q: r`\(Y = \frac{${nf(F)}}{s\,(s + ${nf(p)})^2} = \frac{A}{s} + \frac{B}{s + ${nf(p)}} + \frac{C}{(s + ${nf(p)})^2}\). Finndu \(A\).`, l: r`\(A\)`, a: K, h: r`Settu \(s = 0\): \(\frac{${nf(F)}}{${nf(p)}^2}\).`, ut: r`\(A = \frac{${nf(F)}}{${nf(p * p)}} = ${nf(K)}\).` },
            { q: r`Finndu \(C\). Haltu yfir allt \((s + ${nf(p)})^2\).`, l: r`\(C\)`, a: -K * p, h: r`\(\frac{${nf(F)}}{s}\) með \(s = ${nf(-p)}\).`, ut: r`\(C = \frac{${nf(F)}}{${nf(-p)}} = ${nf(-K * p)}\).` },
            { q: r`Teljarinn á sameiginlegu brotastriki er bara talan ${nf(F)}, svo \(s^2\)-liðurinn verður að hverfa: \(A + B = 0\). Hvað er \(B\)?`, l: r`\(B\)`, a: -K, h: r`\(B = -A\)`, ut: r`\(B = ${nf(-K)}\).` },
            { q: r`Skrifaðu \(y(t)\).`, vars: ["t"], uttr: `${K}-${K}*e^(-${p}*t)-${K * p}*t*e^(-${p}*t)`, tex: r`${nf(K)} - ${co(K, "e^{-" + co(p, "t") + "}")} - ${co(K * p, "t\\,e^{-" + co(p, "t") + "}")}`, fyrir: r`\(y(t) =\)`, h: [r`\(\frac{1}{(s + a)^2} \to t\,e^{-at}\)`, "Sláðu inn t*e^(-2*t) með stjörnu á milli."], ut: r`\(y(0) = ${nf(K)} - ${nf(K)} - 0 = 0\).` }
          ], lok: r`\[ y(t) = ${nf(K)} - ${co(K, "e^{-" + co(p, "t") + "}")} - ${co(K * p, "t\\,e^{-" + co(p, "t") + "}")} \]`, pl: { f: onnur(K, 1, p), xmax: 8 / p, yref: K, yl: "y" } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \frac{A}{s} + \frac{B}{s + p} + \frac{C}{(s + p)^2} \]<ol><li>\(A\) og \(C\): haltu yfir.</li><li>\(B\): settu inn þægilega tölu eða berðu saman \(s^2\).</li></ol>\[ \frac{1}{(s + a)^2} \to t\,e^{-at} \]`, gen: [
          { id: "threp2", n: "Þrep á kerfi", make() {
            const p = R(1, 6), K = P([1, 2, 3, 0.5]), F = K * p * p;
            return { t: "Finndu stuðlana", s: r`\[ \frac{${nf(F)}}{s\,(s + ${nf(p)})^2} = \frac{A}{s} + \frac{B}{s + ${nf(p)}} + \frac{C}{(s + ${nf(p)})^2} \]`, f: [{ l: r`\(A\)`, a: K }, { l: r`\(B\)`, a: -K }, { l: r`\(C\)`, a: -K * p }], h: [r`\(A\): \(s = 0\). \(C\): haltu yfir \((s + ${nf(p)})^2\) og settu \(s = ${nf(-p)}\).`, r`\(A + B = 0\).`],
              sol: [r`\(A = \frac{${nf(F)}}{${nf(p)}^2} = ${nf(K)}\).`, r`\(C = \frac{${nf(F)}}{${nf(-p)}} = ${nf(-K * p)}\).`, r`Enginn \(s^2\)-liður er í teljaranum, svo \(B = -A = ${nf(-K)}\).`, r`\(y(t) = ${nf(K)}${sg(-K, "e^{-" + co(p, "t") + "}")}${sg(-K * p, "t\\,e^{-" + co(p, "t") + "}")}\).`], pl: { f: onnur(K, 1, p), xmax: 8 / p, yref: K, yl: "y" } };
          } },
          { id: "teljari2", n: "s í teljara", make() {
            const p = R(1, 5), B = P([1, 2, 3, 4]), C = P([-4, -3, -2, 2, 3, 5]), d = B * p + C;
            return { t: r`Finndu \(y(t)\)`, s: r`\[ Y(s) = \frac{${pol([B, d])}}{(s + ${nf(p)})^2} = \frac{B}{s + ${nf(p)}} + \frac{C}{(s + ${nf(p)})^2} \]`, f: [{ l: r`\(B\)`, a: B }, { l: r`\(C\)`, a: C }, { l: r`\(y(t) =\)`, uttr: `${B}*e^(-${p}*t)+(${C})*t*e^(-${p}*t)`, vars: ["t"], tex: r`${co(B, "e^{-" + co(p, "t") + "}")}${sg(C, "t\\,e^{-" + co(p, "t") + "}")}` }], h: [r`\(C\): settu \(s = ${nf(-p)}\) í teljarann.`, r`\(B\): stuðullinn við \(s\) í teljaranum, því \(B(s + ${nf(p)}) + C\) á að vera \(${pol([B, d])}\).`],
              sol: [r`\(C = ${nf(B)}\cdot(${nf(-p)})${sg(d)} = ${nf(C)}\).`, r`\(B(s + ${nf(p)}) + C = ${pol([B, d])}\), svo \(B = ${nf(B)}\).`, r`Prófun: \(${nf(B)}\cdot ${nf(p)}${sg(C)} = ${nf(d)}\).`, r`\(y(t) = ${co(B, "e^{-" + co(p, "t") + "}")}${sg(C, "t\\,e^{-" + co(p, "t") + "}")}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 6 */
    {
      id: "tvinn", n: "Tvinntölurætur", titill: "Tvinntölurætur og sveiflur", inn: "Þegar nefnarinn hefur engar rauntölurætur er hann látinn óþáttaður. Þá koma sínus og kósínus út.",
      blokkir: [
        { t: "txt", h: r`<h2>Fullkomna ferninginn</h2>
<p>Taflan vill nefnara á forminu \((s + a)^2 + b^2\). Að breyta \(s^2 + a_1 s + a_2\) í það form heitir að fullkomna ferninginn:</p>
<ol><li>Taktu helminginn af stuðlinum við \(s\). Það er \(a\).</li><li>\((s + a)^2\) gefur \(s^2 + 2as + a^2\). Þú færð \(a^2\) með.</li><li>Afgangurinn er \(b^2 = a_2 - a^2\).</li></ol>
\[ s^2 + 6s + 13 = \underbrace{(s + 3)^2}_{s^2 + 6s + 9} + \underbrace{4}_{13 - 9} = (s + 3)^2 + 2^2 \]
<p>Þetta tengist rótunum beint: \(a = -\sigma\) og \(b = \omega\). Rætur \(s^2 + 6s + 13\) eru \(-3 \pm 2j\).</p>
<h3>Skiptu teljaranum í kósínus og sínus</h3>
<p>Taflan hefur tvær línur með þessum nefnara. Önnur vill \((s + a)\) í teljara og hin vill \(b\):</p>
\[ \frac{s + a}{(s + a)^2 + b^2} \to e^{-at}\cos bt, \qquad \frac{b}{(s + a)^2 + b^2} \to e^{-at}\sin bt \]
<p>Búðu fyrst til \((s + a)\)-liðinn. Það sem er þá eftir er tala, og hana skrifar þú sem fasta sinnum \(b\).</p>
<h3>Stofnbrotið</h3>
<p>Þáttur sem ekki er hægt að þátta fær <b>tvo</b> stuðla í teljara, einn með \(s\) og einn án:</p>
\[ \frac{N(s)}{s\,(s^2 + a_1 s + a_2)} = \frac{A}{s} + \frac{B\,s + C}{s^2 + a_1 s + a_2} \]` },
        { t: "syni", n: "Að skipta teljaranum", s: r`Finndu \(y(t)\) ef \(Y(s) = \frac{2s + 10}{s^2 + 6s + 13}\).`,
          skref: [
            { h: "Athugaðu ræturnar", e: r`\(6^2 - 4\cdot 13 = -16\), neikvætt.`, af: "Ekki er hægt að þátta með rauntölum, svo þú fullkomnar ferninginn." },
            { h: "Fullkomnaðu ferninginn", e: r`\[ s^2 + 6s + 13 = (s + 3)^2 + 2^2 \]`, af: "Helmingur af 6 er 3, og 13 − 9 = 4 = 2²." },
            { h: "Búðu til (s + 3) í teljaranum", e: r`\[ 2s + 10 = 2(s + 3) + 4 \]`, af: r`\(2(s + 3) = 2s + 6\). Þá vantar 4 upp í 10.` },
            { h: "Skrifaðu afganginn með b = 2", e: r`\[ Y = 2\cdot\frac{s + 3}{(s + 3)^2 + 2^2} + 2\cdot\frac{2}{(s + 3)^2 + 2^2} \]`, af: r`\(4 = 2\cdot 2\). Seinni talan er \(b\), sem taflan vill hafa í teljaranum.` },
            { h: "Lestu úr töflunni", e: r`\[ y(t) = 2\,e^{-3t}\cos 2t + 2\,e^{-3t}\sin 2t \]`, af: r`\(a = 3\) fer í veldið og \(b = 2\) í sínus og kósínus.` }
          ], svar: r`\[ y(t) = 2\,e^{-3t}\left(\cos 2t + \sin 2t\right) \] Prófun: \(y(0) = 2\).`, pl: { f: t => 2 * Math.exp(-3 * t) * (Math.cos(2 * t) + Math.sin(2 * t)), xmax: 3, yl: "y" } },
        { t: "syni", n: "Lokapróf 2024, spurning 1", s: r`\(y'' + 2y' + 2y = u\), \(y(0) = y'(0) = 0\) og \(u\) er einingaþrep. Þetta er líka dæmi 10.4.1 e í hefti.`,
          skref: [
            { h: "Varpaðu og einangraðu", e: r`\[ Y = \frac{1}{s\,(s^2 + 2s + 2)} \]`, af: "Í hvíld eru engin upphafsgildi að færa yfir." },
            { h: "Settu upp stofnbrotin", e: r`\[ \frac{1}{s\,(s^2 + 2s + 2)} = \frac{A}{s} + \frac{Bs + C}{s^2 + 2s + 2} \]`, af: r`\(2^2 - 4\cdot 2 = -4\), svo annars stigs þátturinn helst heill.` },
            { h: "A: haltu yfir s og settu s = 0", e: r`\[ A = \frac{1}{0 + 0 + 2} = \frac{1}{2} \]`, af: "Rótin 0 er venjuleg einföld rót." },
            { h: "Losaðu þig við nefnarana", e: r`Margfaldaðu báðar hliðar með \(s(s^2 + 2s + 2)\): \[ 1 = A\,(s^2 + 2s + 2) + (Bs + C)\,s \]`, af: "Jafnan þarf að gilda fyrir öll s. Þá þurfa stuðlar við hvert veldi að vera eins báðum megin." },
            { h: "Berðu saman stuðla", e: r`\(s^2\): \(0 = A + B\), svo \(B = -\frac{1}{2}\). \(s^1\): \(0 = 2A + C\), svo \(C = -1\).`, af: r`Vinstra megin er bara talan 1, svo stuðlarnir við \(s^2\) og \(s\) eru núll.` },
            { h: "Taktu hálfan út og fullkomnaðu ferninginn", e: r`\[ Y = \frac{1}{2}\left(\frac{1}{s} - \frac{s + 2}{(s + 1)^2 + 1}\right) = \frac{1}{2}\left(\frac{1}{s} - \frac{(s + 1) + 1}{(s + 1)^2 + 1}\right) \]`, af: r`\(s + 2 = (s + 1) + 1\). Fyrri hlutinn er kósínus og seinni talan er \(b = 1\), sínus.` },
            { h: "Varpaðu til baka", e: r`\[ y(t) = \frac{1}{2}\left(1 - e^{-t}\left(\cos t + \sin t\right)\right) \]`, af: "Mínusinn fyrir framan brotið nær yfir bæði sínus og kósínus." }
          ], svar: r`\[ y(t) = \frac{1}{2}\left(1 - e^{-t}(\cos t + \sin t)\right) \] Kerfið endar í 0,5 með örlitlu yfirskoti, um 4%.`, pl: { f: onnur(0.5, 1 / Math.sqrt(2), Math.sqrt(2)), xmax: 8, yref: 0.5, yl: "y" } },
        { t: "spurn", q: r`Skrifaðu \(s^2 + 4s + 13\) sem \((s + a)^2 + b^2\).`, o: [r`\((s + 2)^2 + 3^2\)`, r`\((s + 4)^2 + 13\)`, r`\((s + 2)^2 + 13\)`, r`\((s + 2)^2 + 9^2\)`], a: 0, ut: r`Helmingur af 4 er 2, og \(13 - 2^2 = 9 = 3^2\).`, ov: { 1: r`Taka þarf helminginn af 4. \((s + 4)^2\) gefur \(8s\).`, 2: r`\((s + 2)^2\) gefur þegar 4 af þessum 13. Dragðu það frá.`, 3: r`Afgangurinn er 9, og \(9 = 3^2\). Þess vegna er \(b = 3\).` } },
        { t: "leid", id: "lp6", n: "Sveiflandi kerfi", make() {
          const a = R(1, 3), w = P([1, 2, 3, 4].filter(x => x !== a)), K = P([1, 2, 3]), a2 = a * a + w * w, F = K * a2;
          return { t: "Leystu kerfi með tvinntölurætur", s: r`Kerfið er í hvíld og \(u\) er einingaþrep. \[ ${dj(1, 2 * a, a2)} = ${co(F, "u")} \]`, skref: [
            { q: r`Fullkomnaðu ferninginn: \(${pol([1, 2 * a, a2])} = (s + a)^2 + b^2\). Hvað er \(a\)?`, l: r`\(a\)`, a: a, h: r`Helmingurinn af ${nf(2 * a)}.`, ut: r`\((s + ${nf(a)})^2 = ${pol([1, 2 * a, a * a])}\).` },
            { q: r`Hvað er \(b\)?`, l: r`\(b\)`, a: w, h: [r`\(b^2 = ${nf(a2)} - ${nf(a * a)}\)`, "Mundu að taka kvaðratrótina í lokin."], ut: r`\(b = \sqrt{${nf(w * w)}} = ${nf(w)}\). Ræturnar eru \(${nf(-a)} \pm ${co(w, "j")}\).` },
            { q: r`\(\frac{${nf(F)}}{s\,(${pol([1, 2 * a, a2])})} = \frac{A}{s} + \frac{Bs + C}{${pol([1, 2 * a, a2])}}\). Finndu \(A\).`, l: r`\(A\)`, a: K, h: r`Settu \(s = 0\): \(\frac{${nf(F)}}{${nf(a2)}}\).`, ut: r`\(A = ${nf(K)}\).` },
            { q: r`Berðu saman stuðla við \(s^2\) í \(${nf(F)} = A(${pol([1, 2 * a, a2])}) + (Bs + C)s\). Hvað er \(B\)?`, l: r`\(B\)`, a: -K, h: r`\(0 = A + B\)`, ut: r`\(B = ${nf(-K)}\).` },
            { q: r`Berðu saman stuðla við \(s\). Hvað er \(C\)?`, l: r`\(C\)`, a: -2 * a * K, h: r`\(0 = ${nf(2 * a)}\,A + C\)`, ut: r`\(C = -${nf(2 * a)}\cdot ${nf(K)} = ${nf(-2 * a * K)}\).` },
            { q: r`Skiptu teljaranum: \(${pol([-K, -2 * a * K])} = ${nf(-K)}(s + ${nf(a)}) + \;?\)`, l: "Afgangur", a: -a * K, h: r`\(${nf(-K)}(s + ${nf(a)}) = ${pol([-K, -K * a])}\)`, ut: r`Afgangurinn er \(${nf(-a * K)} = ${nf(-a * K / w)}\cdot ${nf(w)}\), svo sínusinn fær stuðulinn \(${nf(-a * K / w)}\).` },
            { q: r`Hvert er svarið?`, o: [r`\(${nf(K)} - e^{-${co(a, "t")}}\left(${co(K, "\\cos " + co(w, "t"))} + ${co(a * K / w, "\\sin " + co(w, "t"))}\right)\)`, r`\(${nf(K)} - e^{-${co(w, "t")}}\left(${co(K, "\\cos " + co(a, "t"))} + ${co(a * K / w, "\\sin " + co(a, "t"))}\right)\)`, r`\(${nf(K)} + e^{-${co(a, "t")}}\left(${co(K, "\\cos " + co(w, "t"))} + ${co(a * K / w, "\\sin " + co(w, "t"))}\right)\)`], a: 0, ov: { 1: r`Hér hafa \(a\) og \(b\) víxlast. Raunhlutinn \(a\) fer í veldið og \(b\) í sínus og kósínus.`, 2: r`Þá yrði \(y(0) = ${nf(2 * K)}\), en kerfið byrjar í hvíld.` }, h: r`Prófaðu \(y(0) = 0\) og mundu að \(b = ${nf(w)}\) er tíðnin.`, ut: r`\(y(0) = ${nf(K)} - ${nf(K)} = 0\).` }
          ], lok: r`\[ y(t) = ${nf(K)} - e^{-${co(a, "t")}}\left(${co(K, "\\cos " + co(w, "t"))} + ${co(a * K / w, "\\sin " + co(w, "t"))}\right) \]`, pl: { f: onnur(K, a / Math.sqrt(a2), Math.sqrt(a2)), xmax: 6 / a, yref: K, yl: "y" } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ s^2 + a_1 s + a_2 = \left(s + \tfrac{a_1}{2}\right)^2 + \left(a_2 - \tfrac{a_1^2}{4}\right) \]\[ \frac{s + a}{(s + a)^2 + b^2} \to e^{-at}\cos bt \]\[ \frac{b}{(s + a)^2 + b^2} \to e^{-at}\sin bt \]`, gen: [
          { id: "ferning", n: "Fullkomna ferninginn", make() {
            const a = P([0.5, 1, 1.5, 2, 3, 4, 5]), b = R(1, 6), a2 = a * a + b * b;
            return { t: r`Finndu \(a\) og \(b\)`, s: r`\[ ${pol([1, 2 * a, a2])} = (s + a)^2 + b^2 \]`, f: [{ l: r`\(a\)`, a: a }, { l: r`\(b\) (jákvæð)`, a: b }], h: [r`\(a\) er helmingurinn af stuðlinum við \(s\).`, r`\(b^2 = ${nf(a2)} - ${nf(a * a)}\)`], sol: [r`\(a = \frac{${nf(2 * a)}}{2} = ${nf(a)}\).`, r`\(b^2 = ${nf(a2)} - ${nf(a)}^2 = ${nf(b * b)}\), svo \(b = ${nf(b)}\).`, r`Prófun: \((s + ${nf(a)})^2 + ${nf(b * b)} = ${pol([1, 2 * a, a2])}\).`] };
          } },
          { id: "skipta", n: "Varpa til baka", make() {
            const a = R(1, 4), b = R(1, 5), k1 = P([1, 2, 3]), k2 = P([-3, -2, -1, 1, 2, 4]), d = k1 * a + k2 * b;
            const e = "e^{-" + co(a, "t") + "}";
            return { t: r`Finndu \(y(t) = e^{-at}\left(k_1\cos bt + k_2\sin bt\right)\)`, s: r`\[ Y(s) = \frac{${pol([k1, d])}}{${pol([1, 2 * a, a * a + b * b])}} \]`, f: [{ l: r`\(k_1\)`, a: k1 }, { l: r`\(k_2\)`, a: k2 }, { l: r`\(y(t) =\)`, uttr: `e^(-${a}*t)*(${k1}*cos(${b}*t)+(${k2})*sin(${b}*t))`, vars: ["t"], tex: r`${e}\left(${co(k1, "\\cos " + co(b, "t"))}${sg(k2, "\\sin " + co(b, "t"))}\right)` }], h: [r`Nefnarinn er \((s + ${nf(a)})^2 + ${nf(b)}^2\).`, r`Teljarinn er \(${nf(k1)}(s + ${nf(a)})${sg(k2 * b)}\). Skrifaðu afganginn sem \(k_2\cdot ${nf(b)}\).`],
              sol: [r`Fullkomnaðu ferninginn: \((s + ${nf(a)})^2 + ${nf(b * b)}\), svo \(a = ${nf(a)}\) og \(b = ${nf(b)}\).`, r`\(${pol([k1, d])} = ${nf(k1)}(s + ${nf(a)})${sg(k2 * b)}\), svo \(k_1 = ${nf(k1)}\).`, r`\(${nf(k2 * b)} = ${nf(k2)}\cdot ${nf(b)}\), svo \(k_2 = ${nf(k2)}\).`, r`\(y(t) = ${e}\left(${co(k1, "\\cos " + co(b, "t"))}${sg(k2, "\\sin " + co(b, "t"))}\right)\).`] };
          } },
          { id: "threp3", n: "Þrep á sveiflandi kerfi", make() {
            const a = R(1, 4), b = R(1, 4), K = P([1, 2, 5]), a2 = a * a + b * b;
            return { t: "Finndu stuðlana", s: r`\[ \frac{${nf(K * a2)}}{s\,(${pol([1, 2 * a, a2])})} = \frac{A}{s} + \frac{Bs + C}{${pol([1, 2 * a, a2])}} \]`, f: [{ l: r`\(A\)`, a: K }, { l: r`\(B\)`, a: -K }, { l: r`\(C\)`, a: -2 * a * K }], h: [r`\(A\): settu \(s = 0\).`, r`Berðu saman stuðla: \(A + B = 0\) og \(${nf(2 * a)}A + C = 0\).`],
              sol: [r`\(A = \frac{${nf(K * a2)}}{${nf(a2)}} = ${nf(K)}\).`, r`\(s^2\): \(B = -A = ${nf(-K)}\).`, r`\(s\): \(C = -${nf(2 * a)}\cdot ${nf(K)} = ${nf(-2 * a * K)}\).`, r`\(y(t) = ${nf(K)} - ${co(K, "e^{-" + co(a, "t") + "}")}\left(\cos ${co(b, "t")} + ${co(a / b, "\\sin " + co(b, "t"))}\right)\).`], pl: { f: onnur(K, a / Math.sqrt(a2), Math.sqrt(a2)), xmax: 6 / a, yref: K, yl: "y" } };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 7 */
    {
      id: "lokagildi", n: "Loka- og upphafsgildi", titill: "Lokagildi, upphafsgildi og pólar", inn: "Oft þarftu bara að vita hvar kerfið endar. Þá getur þú sleppt stofnbrotunum, ef kerfið stoppar á annað borð.",
      blokkir: [
        { t: "txt", h: r`<h2>Tvær flýtileiðir</h2>
\[ \text{lokagildi:}\quad y(\infty) = \lim_{s\to 0}\, s\,Y(s) \]
\[ \text{upphafsgildi:}\quad y(0^+) = \lim_{s\to\infty}\, s\,Y(s) \]
<p>Taktu eftir víxluninni. Langur tími samsvarar litlu \(s\) og stuttur tími stóru \(s\).</p>
<h3>Hvenær gildir lokagildisreglan ekki?</h3>
<p>Reglan gefur alltaf einhverja tölu, líka þegar kerfið á ekkert lokagildi. Þess vegna þarftu að athuga [[pólana|Póll er rót nefnarans, gildi á s sem gerir nefnarann núll.]] fyrst. Styttu \(s\) út í \(s\,Y(s)\) og skoðaðu ræturnar sem eftir eru í nefnaranum.</p>
<div class="tbl"><table><tr><th>Pólar \(s\,Y(s)\)</th><th>Hvað gerist?</th><th>Reglan</th></tr>
<tr><td>allir með neikvæðan raunhluta</td><td>dvínar að föstu gildi</td><td>gildir</td></tr>
<tr><td>einhver með jákvæðan raunhluta</td><td>vex endalaust</td><td>gildir ekki</td></tr>
<tr><td>par á lóðrétta ásnum, \(\pm j\omega\)</td><td>sveiflast endalaust</td><td>gildir ekki</td></tr>
<tr><td>póll í \(0\) eftir styttingu</td><td>vex eins og flái</td><td>gildir ekki</td></tr></table></div>
<h3>Af hverju ráða pólarnir?</h3>
<p>Póll í \(\sigma \pm j\omega\) gefur lið með \(e^{\sigma t}\). Ef \(\sigma < 0\) dvínar hann. Ef \(\sigma > 0\) vex hann. Þetta er hugmyndin um stöðugleika.</p>` },
        { t: "syni", n: "Bæði gildin", s: r`Notaðu reglurnar á \(Y(s) = \frac{15\,s + 4}{s\,(5s + 2)}\) úr fyrri lexíum.`,
          skref: [
            { h: "Margfaldaðu með s", e: r`\[ s\,Y(s) = \frac{15\,s + 4}{5s + 2} \]`, af: r`\(s\) í nefnaranum styttist út.` },
            { h: "Athugaðu pólana", e: r`\(5s + 2 = 0\) gefur \(s = -0{,}4\). Neikvætt, svo reglan gildir.`, af: "Þetta skref á alltaf að koma á undan. Á prófi sýnir það skilning." },
            { h: "Lokagildi: s → 0", e: r`\[ y(\infty) = \frac{15\cdot 0 + 4}{5\cdot 0 + 2} = 2 \]`, af: r`Allir liðir með \(s\) hverfa.` },
            { h: "Upphafsgildi: s → ∞", e: r`Deildu ofan og neðan með \(s\): \[ y(0^+) = \lim_{s\to\infty}\frac{15 + \frac{4}{s}}{5 + \frac{2}{s}} = \frac{15}{5} = 3 \]`, af: r`Þegar \(s\) er risastórt skipta bara hæstu veldin máli.` }
          ], svar: r`\(y(\infty) = 2\) og \(y(0^+) = 3\). Þetta passar við \(y(t) = 2 + e^{-0{,}4t}\).` },
        { t: "syni", n: "Þegar reglan lýgur", s: r`Prófaðu lokagildisregluna á \(Y_1 = \frac{1}{s\,(s - 2)}\) og \(Y_2 = \frac{1}{s\,(s^2 + 16)}\).`,
          skref: [
            { h: "Reglan á Y₁", e: r`\(\lim_{s\to 0}\frac{1}{s - 2} = -0{,}5\).`, af: "Talan lítur sakleysislega út." },
            { h: "Raunveruleg lausn", e: r`Stofnbrot gefa \(y_1(t) = -0{,}5 + 0{,}5\,e^{2t}\). Hún vex endalaust.`, af: r`Póllinn \(s = +2\) er hægra megin. Hann gefur \(e^{2t}\).` },
            { h: "Reglan á Y₂", e: r`\(\lim_{s\to 0}\frac{1}{s^2 + 16} = \frac{1}{16}\).`, af: "Aftur kemur falleg tala." },
            { h: "Raunveruleg lausn", e: r`\(y_2(t) = \frac{1}{16}\left(1 - \cos 4t\right)\) (dæmi 10.4.4 a í hefti). Hún sveiflast endalaust milli 0 og \(\frac{1}{8}\).`, af: r`Pólarnir \(\pm 4j\) eru á lóðrétta ásnum. Talan \(\frac{1}{16}\) er meðaltalið, ekki lokagildi.` }
          ], svar: "Reglan gefur svar í báðum tilvikum en hvorugt fallið hefur lokagildi. Skoðaðu pólana áður en þú notar hana.", pl: { ferlar: [{ f: t => (1 - Math.cos(4 * t)) / 16, l: "y₂" }], xmax: 6, ymin: 0, ymax: 0.15, hmarks: [{ y: 1 / 16, l: "reglan segir 0,0625" }], yl: "y" } },
        { t: "herma", n: "Pólarnir móta svörunina", s: r`Vinstra megin er s-planið með pólum annarrar raðar kerfis sem er skalað þannig að jafnvægið er 1. Dragðu pólana og ýttu á Spila.`, w: 640, h: 275,
          breytur: [{ k: "g", n: r`Raunhluti \(\sigma\)`, min: -4, max: 1, step: 0.5, v: 0.5 }, { k: "w", n: r`Þverhluti \(\omega\)`, min: 0, max: 6, step: 0.5, v: 3 }],
          tmax: 8, svorun: polsv, teikna: (p, t, y) => splan(p.g, p.w, t, y),
          jafna: p => p.w ? p.g ? r`\(y(t) = 1 - e^{${co(p.g, "t")}}\left(\cos ${co(p.w, "t")}${sg(-p.g / p.w, "\\sin " + co(p.w, "t"))}\right)\)` : r`\(y(t) = 1 - \cos ${co(p.w, "t")}\)` : p.g ? r`\(y(t) = 1 - e^{${co(p.g, "t")}}\left(1${sg(-p.g, "t")}\right)\)` : "Báðir pólar eru í núlli. Þá hverfur gormkrafturinn í þessu líkani og massinn hreyfist ekki.",
          graf: () => ({ yl: "y", ymin: -1, ymax: 3, yref: 1 }), maelar: p => [{ l: "Hegðun", v: p.g > 0 ? "vex endalaust" : p.g === 0 ? (p.w ? "sveiflast endalaust" : "stendur í stað") : p.w ? "dvínandi sveifla" : "engin sveifla" }, { l: r`Tímastuðull \(-1/\sigma\)`, v: p.g < 0 ? -1 / p.g : "á ekki við", u: p.g < 0 ? "s" : "" }],
          verkefni: [
            { q: "Kerfið er óstöðugt. Láttu sveifluna hvorki vaxa né dvína.", ok: p => p.g === 0 && p.w > 0, ut: r`Pólarnir eru þá á lóðrétta ásnum og \(e^{0\cdot t} = 1\).` },
            { q: "Láttu sveifluna deyja út með tímastuðlinum 0,5 s, en hafðu hana áfram sýnilega.", ok: p => p.g === -2 && p.w >= 2, ut: r`\(\tau = -\frac{1}{\sigma}\), svo \(\sigma = -2\). Þverhlutinn \(\omega\) ræður hversu ört er sveiflast.` },
            { q: "Losnaðu alveg við sveifluna án þess að gera kerfið óstöðugt.", ok: p => p.w === 0 && p.g < 0, ut: "Báðir pólar eru þá á lárétta ásnum. Þetta er tvöfalda rótin úr síðustu lexíu." }
          ] },
        { t: "spurn", q: r`Hvert er lokagildi \(y(t)\) ef \(Y(s) = \frac{10}{s\,(s^2 + s - 2)}\)?`, o: ["Það er ekki til", r`\(-5\)`, r`\(10\)`, r`\(0\)`], a: 0, ut: r`\(s^2 + s - 2 = (s + 2)(s - 1)\). Póllinn \(+1\) gefur \(e^{t}\), sem vex endalaust.`, ov: { 1: "Það er talan sem reglan gefur. Þáttaðu nefnarann áður en þú treystir henni.", 2: "Athugaðu fyrst hvort allir pólar séu vinstra megin við lóðrétta ásinn.", 3: "Lausnin dvínar ekki. Hvar eru rætur nefnarans?" } },
        { t: "leid", id: "lp7", n: "Athugaðu fyrst, reiknaðu svo", make() {
          const a = R(1, 5), b = R(1, 5), c = P([2, 3, 4]), K = P([0.5, 1, 2, 3]), F = K * a * b;
          return { t: "Hvar endar kerfið?", s: r`\[ Y(s) = \frac{${nf(c * F)}}{s\,(s + ${nf(a)})(${co(c, "s")} + ${nf(c * b)})} \]`, skref: [
            { q: r`Hvað er \(s\,Y(s)\)?`, vars: ["s"], uttr: `${c * F}/((s+${a})*(${c}*s+${c * b}))`, tex: r`\frac{${nf(c * F)}}{(s + ${nf(a)})(${co(c, "s")} + ${nf(c * b)})}`, fyrir: r`\(s\,Y(s) =\)`, h: r`Einn þáttur \(s\) styttist út.`, ut: r`Þátturinn \(s\) úr þrepinu er farinn.` },
            { q: r`Hver er póllinn sem kemur úr \((${co(c, "s")} + ${nf(c * b)})\)?`, l: r`\(s\)`, a: -b, h: r`\(${co(c, "s")} = -${nf(c * b)}\)`, ut: r`\(s = ${nf(-b)}\). Hinn póllinn er \(s = ${nf(-a)}\).` },
            { q: "Má nota lokagildisregluna?", o: ["Já, báðir pólar eru neikvæðir", "Nei, pólarnir eru ekki eins", "Nei, neikvæðir pólar þýða óstöðugt kerfi"], a: 0, ov: { 1: "Það skiptir engu máli hvort þeir eru eins. Formerkið á raunhlutanum ræður.", 2: r`Þetta er öfugt. Neikvæður póll gefur \(e^{-at}\), sem dvínar.` }, ut: "Báðir liðir dvína og eftir stendur fast gildi." },
            { q: r`Settu \(s = 0\). Hvert er lokagildið?`, l: r`\(y(\infty)\)`, a: K, h: r`\(\frac{${nf(c * F)}}{${nf(a)}\cdot ${nf(c * b)}}\)`, ut: r`\(\frac{${nf(c * F)}}{${nf(a * c * b)}} = ${nf(K)}\).` },
            { q: r`Hvert er upphafsgildið \(\lim_{s\to\infty} s\,Y(s)\)?`, l: r`\(y(0^+)\)`, a: 0, h: r`Teljarinn er tala en nefnarinn vex eins og \(s^2\).`, ut: "Tala deilt með óendanlega stórri tölu er 0. Kerfið byrjar í hvíld." }
          ], lok: r`Kerfið fer úr 0 í ${nf(K)}.`, pl: { f: t => { const d = a === b; return d ? K * (1 - Math.exp(-a * t) * (1 + a * t)) : K * (1 - (b * Math.exp(-a * t) - a * Math.exp(-b * t)) / (b - a)); }, xmax: 7 / Math.min(a, b), yref: K, yl: "y" } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Reiknaðu \(s\,Y(s)\) og styttu.</li><li>Finndu pólana. Allir neikvæðir?</li><li>Settu \(s = 0\).</li></ol>\[ y(\infty) = \lim_{s\to 0} s\,Y(s) \]\[ y(0^+) = \lim_{s\to\infty} s\,Y(s) \]`, gen: [
          { id: "loka", n: "Reiknaðu gildin", make() {
            const c = P([1, 2, 4]), d = R(1, 6), y0 = R(0, 5), K = P([0.5, 1, 2, 3, 4].filter(x => x !== y0)), F = K * d;
            return { t: "Upphafs- og lokagildi", s: r`\[ Y(s) = \frac{${pol([c * y0, F])}}{s\,(${pol([c, d])})} \]`, f: [{ l: r`Póll \(s\,Y(s)\)`, a: -d / c }, { l: r`\(y(\infty)\)`, a: K }, { l: r`\(y(0^+)\)`, a: y0 }], h: [r`\(s\,Y(s) = \frac{${pol([c * y0, F])}}{${pol([c, d])}}\)`, r`Lokagildi: \(s = 0\). Upphafsgildi: hlutfall stuðlanna við \(s\).`],
              sol: [r`Póllinn: \(${pol([c, d])} = 0\) gefur \(s = ${nf(-d / c)}\). Neikvæður, svo reglan gildir.`, r`\(y(\infty) = \frac{${nf(F)}}{${nf(d)}} = ${nf(K)}\).`, r`\(y(0^+) = \frac{${nf(c * y0)}}{${nf(c)}} = ${nf(y0)}\).`], pl: { f: t => K + (y0 - K) * Math.exp(-d / c * t), xmax: 5 * c / d, ymin: 0, yref: K, yl: "y" } };
          } },
          { id: "gildir", n: "Gildir reglan?", make() {
            const a = R(1, 5), b = R(1, 5), k = R(1, 9), g = P([0, 1, 2, 3]);
            const q = [
              { n: r`s\,(s + ${nf(a)})(s + ${nf(b)})`, o: 0, v: r`Pólar \(s\,Y\) eru \(${nf(-a)}\) og \(${nf(-b)}\), báðir neikvæðir. Lokagildið er \(${nf(k / (a * b))}\).` },
              { n: r`s\,(s + ${nf(a)})(s - ${nf(b)})`, o: 1, v: r`Póllinn \(s = ${nf(b)}\) er jákvæður og gefur \(e^{${co(b, "t")}}\), sem vex.` },
              { n: r`s\,(s^2 + ${nf(b * b)})`, o: 2, v: r`Pólarnir eru \(\pm ${co(b, "j")}\), á lóðrétta ásnum.` },
              { n: r`s^2\,(s + ${nf(a)})`, o: 3, v: r`Eftir styttingu er enn póll í 0. Hann gefur lið sem vex eins og \(t\).` }
            ][g];
            return { t: "Hvernig hegðar kerfið sér?", s: r`\[ Y(s) = \frac{${nf(k)}}{${q.n}} \]`, mc: { q: r`Hvað gerist við \(y(t)\) þegar \(t \to \infty\)?`, o: ["Stefnir á fast lokagildi", "Vex veldisvís", "Sveiflast endalaust", "Vex eins og bein lína"], a: q.o, fast: 1 }, h: [r`Finndu rætur nefnarans í \(s\,Y(s)\).`, "Neikvæður raunhluti dvínar, jákvæður vex, enginn raunhluti sveiflast."], sol: [q.v, g === 0 ? "Lokagildisreglan gildir." : "Lokagildisreglan gildir ekki þótt hún gefi tölu."] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 8 */
    {
      id: "full-lausn", n: "Öll leiðin", titill: "Öll leiðin: frá diffurjöfnu að y(t)", inn: "Hér setur þú öll skrefin saman. Lærðu röðina utan að, hún er alltaf eins.",
      blokkir: [
        { t: "txt", h: r`<h2>Uppskriftin</h2>
<ol><li><b>Varpaðu</b> öllum liðum. Upphafsgildi með ef þau eru ekki núll.</li><li><b>Einangraðu</b> \(Y(s)\) á eitt brotastrik.</li><li><b>Deildu</b> svo hæsta veldið í nefnara hafi stuðulinn 1.</li><li><b>Finndu rætur</b> nefnarans.</li><li><b>Veldu form</b> á stofnbrotin eftir rótunum.</li><li><b>Finndu stuðlana.</b></li><li><b>Varpaðu til baka</b> með töflunni.</li><li><b>Prófaðu</b> \(y(0)\) og \(y(\infty)\).</li></ol>
<h3>Hvaða form?</h3>
<div class="tbl"><table><tr><th>Rætur annars stigs þáttar</th><th>Stofnbrot</th><th>Lausnin inniheldur</th></tr>
<tr><td>\(D > 0\), tvær ólíkar</td><td>\(\frac{B}{s - p_1} + \frac{C}{s - p_2}\)</td><td>\(e^{p_1 t}\) og \(e^{p_2 t}\)</td></tr>
<tr><td>\(D = 0\), tvöföld</td><td>\(\frac{B}{s - p} + \frac{C}{(s - p)^2}\)</td><td>\(e^{pt}\) og \(t\,e^{pt}\)</td></tr>
<tr><td>\(D < 0\), tvinntölur</td><td>\(\frac{Bs + C}{(s - \sigma)^2 + \omega^2}\)</td><td>\(e^{\sigma t}\cos\omega t\) og \(e^{\sigma t}\sin\omega t\)</td></tr></table></div>
<p>Hér er \(D = a_1^2 - 4a_2\), talan undir rótinni.</p>
<h3>Lokaprófunin</h3>
<p>Settu \(t = 0\) í svarið. Það á að gefa upphafsgildið. Láttu svo \(t \to \infty\) og berðu saman við jafnvægið í upphaflegu diffurjöfnunni, þar sem allar afleiður eru núll. Ef hvort tveggja stemmir er svarið næstum örugglega rétt.</p>` },
        { t: "syni", n: "Allt dæmið, engu sleppt", s: r`Dæmi 10.4.1 d í hefti: \(2y'' + 3y' + y = 2u\), kerfið í hvíld og \(u\) er einingaþrep.`,
          skref: [
            { h: "Varpaðu", e: r`\[ 2s^2\,Y + 3s\,Y + Y = \frac{2}{s} \]`, af: "Í hvíld hverfa upphafsgildin. Einingaþrep verður 1/s." },
            { h: "Einangraðu Y", e: r`\[ Y = \frac{2}{s\,(2s^2 + 3s + 1)} \]`, af: "Y út fyrir sviga og svo deilt með sviganum." },
            { h: "Deildu ofan og neðan með 2", e: r`\[ Y = \frac{1}{s\,(s^2 + 1{,}5s + 0{,}5)} \]`, af: "Þá er hægt að þátta beint í (s − p₁)(s − p₂)." },
            { h: "Finndu ræturnar", e: r`\[ s = \frac{-1{,}5 \pm \sqrt{2{,}25 - 2}}{2} = \frac{-1{,}5 \pm 0{,}5}{2} \Rightarrow s = -0{,}5 \text{ og } s = -1 \]`, af: r`\(D = 0{,}25 > 0\), svo ræturnar eru tvær ólíkar rauntölur.` },
            { h: "Settu upp stofnbrotin", e: r`\[ Y = \frac{1}{s\,(s + 1)(s + 0{,}5)} = \frac{A}{s} + \frac{B}{s + 1} + \frac{C}{s + 0{,}5} \]`, af: "Þrjár einfaldar rætur, þrjú brot." },
            { h: "Finndu stuðlana", e: r`\[ A = \frac{1}{1\cdot 0{,}5} = 2, \quad B = \frac{1}{(-1)(-0{,}5)} = 2, \quad C = \frac{1}{(-0{,}5)(0{,}5)} = -4 \]`, af: "Haltu yfir einn þátt í einu og settu rót hans inn." },
            { h: "Varpaðu til baka", e: r`\[ y(t) = 2 + 2\,e^{-t} - 4\,e^{-0{,}5t} \]`, af: "Einn liður úr töflunni fyrir hvert brot." },
            { h: "Prófaðu", e: r`\(y(0) = 2 + 2 - 4 = 0\). Í jafnvægi: \(y = 2u = 2\).`, af: "Bæði gildin stemma við dæmið." }
          ], svar: r`\[ y(t) = 2\left(1 + e^{-t} - 2\,e^{-t/2}\right) \]`, pl: { f: t => 2 + 2 * Math.exp(-t) - 4 * Math.exp(-0.5 * t), xmax: 12, yref: 2, yl: "y" } },
        { t: "syni", n: "Afleiða af inntakinu", s: r`Dæmi 10.4.4 e í hefti: \(y'' + 4y' + 2y = u' + u\), kerfið í hvíld og \(u\) er einingaþrep.`,
          skref: [
            { h: "Varpaðu", e: r`\[ (s^2 + 4s + 2)\,Y = s\cdot\frac{1}{s} + \frac{1}{s} = \frac{s + 1}{s} \]`, af: r`\(u' \to s\,U = s\cdot\frac{1}{s} = 1\). Allt var í hvíld áður en þrepið kom.` },
            { h: "Einangraðu", e: r`\[ Y = \frac{s + 1}{s\,(s^2 + 4s + 2)} \]`, af: r`Afleiða af inntaki gefur \(s\) í teljarann en breytir ekki nefnaranum.` },
            { h: "Rætur", e: r`\[ s = \frac{-4 \pm \sqrt{16 - 8}}{2} = -2 \pm \sqrt{2} \Rightarrow p_1 = -0{,}586,\; p_2 = -3{,}414 \]`, af: "Ræturnar þurfa ekki að vera heilar tölur. Aðferðin er sú sama." },
            { h: "Stuðlarnir", e: r`\(A = \frac{1}{2}\). \[ B = \frac{p_1 + 1}{p_1(p_1 - p_2)} = \frac{0{,}414}{-0{,}586\cdot 2{,}828} = -0{,}25 \] \[ C = \frac{p_2 + 1}{p_2(p_2 - p_1)} = \frac{-2{,}414}{(-3{,}414)(-2{,}828)} = -0{,}25 \]`, af: "Geymdu að minnsta kosti þrjá aukastafi þangað til í lokin." },
            { h: "Varpaðu til baka", e: r`\[ y(t) = 0{,}5 - 0{,}25\,e^{-0{,}586t} - 0{,}25\,e^{-3{,}414t} \]`, af: r`Prófun: \(y(0) = 0{,}5 - 0{,}25 - 0{,}25 = 0\).` }
          ], svar: r`\[ y(t) = \frac{1}{4}\left(2 - e^{-0{,}586t} - e^{-3{,}414t}\right) \]`, pl: { f: t => 0.5 - 0.25 * Math.exp(-(2 - Math.SQRT2) * t) - 0.25 * Math.exp(-(2 + Math.SQRT2) * t), xmax: 8, yref: 0.5, yl: "y" } },
        { t: "spurn", q: r`Þú færð \(y(t) = 3 - 2e^{-t} - 2e^{-4t}\) fyrir kerfi sem byrjar í hvíld. Hvað sérðu?`, o: ["Svarið er rangt, því y(0) er ekki 0", "Svarið er rétt", "Svarið er rangt, því lokagildið er ekki 0"], a: 0, ut: r`\(y(0) = 3 - 2 - 2 = -1\). Einhver stuðull er rangur.`, ov: { 1: r`Settu \(t = 0\) inn. Hvað færðu?`, 2: "Lokagildið er 3 og það má vel vera. Upphafsgildið er vandamálið." } },
        { t: "leid", id: "lp8", n: "Hvaða leið?", make() {
          const g = P([0, 1, 2]), a = R(1, 3), b = g === 0 ? a + R(1, 3) : g === 1 ? a : R(1, 4), a1 = g === 2 ? 2 * a : a + b, a2 = g === 2 ? a * a + b * b : a * b, m = P([1, 2, 5]), K = P([1, 2, 4]), dd = a1 * a1 - 4 * a2, F = K * a2;
          const lausn = [r`${nf(K)}${sg(-K * b / ((b - a) || 1), "e^{-" + co(a, "t") + "}")}${sg(K * a / ((b - a) || 1), "e^{-" + co(b, "t") + "}")}`, r`${nf(K)} - ${co(K, "e^{-" + co(a, "t") + "}")} - ${co(K * a, "t\\,e^{-" + co(a, "t") + "}")}`, r`${nf(K)} - ${co(K, "e^{-" + co(a, "t") + "}")}\left(\cos ${co(b, "t")} + ${co(a / b, "\\sin " + co(b, "t"))}\right)`][g];
          return { t: "Greindu kerfið áður en þú reiknar", s: r`Kerfið er í hvíld og \(u\) er einingaþrep. \[ ${dj(m, m * a1, m * a2)} = ${co(m * F, "u")} \]`, skref: [
            { q: r`Varpaðu og deildu þannig að \(s^2\) hafi stuðulinn 1. Hvað er \(Y(s)\)?`, vars: ["s"], uttr: `${F}/(s*(s^2+${a1}*s+${a2}))`, tex: r`\frac{${nf(F)}}{s\,(${pol([1, a1, a2])})}`, fyrir: r`\(Y(s) =\)`, h: [r`\((${pol([m, m * a1, m * a2])})\,Y = \frac{${nf(m * F)}}{s}\)`, m > 1 ? `Deildu alls staðar með ${nf(m)}, líka hægra megin.` : "Stuðullinn er þegar 1."], ut: r`Nefnarinn er \(s\) úr þrepinu sinnum kennijafnan.` },
            { q: r`Reiknaðu \(D = a_1^2 - 4a_2\).`, l: r`\(D\)`, a: dd, abs: 0.01, h: r`\(${nf(a1)}^2 - 4\cdot ${nf(a2)}\)`, ut: r`\(D = ${nf(dd)}\).` },
            { q: "Hvaða form á stofnbrotunum á við?", o: [r`\(\frac{A}{s} + \frac{B}{s - p_1} + \frac{C}{s - p_2}\)`, r`\(\frac{A}{s} + \frac{B}{s - p} + \frac{C}{(s - p)^2}\)`, r`\(\frac{A}{s} + \frac{Bs + C}{(s - \sigma)^2 + \omega^2}\)`], a: g, ov: { 0: r`Þetta form á við þegar \(D > 0\).`, 1: r`Þetta form á við þegar \(D = 0\).`, 2: r`Þetta form á við þegar \(D < 0\).` }, h: "Formerkið á D ræður.", ut: ["Tvær ólíkar rauntölurætur.", "Ein tvöföld rót.", "Tvinntölurætur, svo kerfið sveiflast."][g] },
            { q: r`Finndu \(A\), stuðulinn yfir \(s\).`, l: r`\(A\)`, a: K, h: r`Settu \(s = 0\): \(\frac{${nf(F)}}{${nf(a2)}}\).`, ut: r`\(A\) er lokagildið, \(${nf(K)}\).` },
            g === 0 ? { q: r`Ræturnar eru \(${nf(-a)}\) og \(${nf(-b)}\). Finndu stuðulinn yfir \((s + ${nf(a)})\).`, l: r`\(B\)`, a: -K * b / (b - a), h: r`\(\frac{${nf(F)}}{(${nf(-a)})(${nf(-a)} + ${nf(b)})}\)`, ut: r`Síðasti stuðullinn er þá \(C = -(A + B) = ${nf(K * a / (b - a))}\), því \(y(0) = 0\).` }
              : g === 1 ? { q: r`Rótin er \(${nf(-a)}\). Finndu stuðulinn yfir \((s + ${nf(a)})^2\).`, l: r`\(C\)`, a: -K * a, h: r`\(\frac{${nf(F)}}{${nf(-a)}}\)`, ut: r`\(B = -A = ${nf(-K)}\).` }
                : { q: r`Ræturnar eru \(\sigma \pm j\omega\) með \(\sigma = ${nf(-a)}\). Hvað er \(\omega\)?`, l: r`\(\omega\)`, a: b, h: r`\(\omega = \sqrt{a_2 - \sigma^2} = \sqrt{${nf(a2)} - ${nf(a * a)}}\)`, ut: r`\(\omega = ${nf(b)}\) er tíðnin í sínus og kósínus.` },
            { q: "Hversu langan tíma tekur um það bil að ná jafnvægi? Notaðu hægasta pólinn og 4τ.", l: r`\(4\tau\)`, a: 4 / a, u: "s", h: [r`Hægasti póllinn er sá sem er næst lóðrétta ásnum, með raunhluta \(${nf(-a)}\).`, r`\(\tau = \frac{1}{${nf(a)}}\)`], ut: r`\(4\cdot\frac{1}{${nf(a)}} = ${nf(4 / a)}\) s.` + (g === 1 ? " Með tvöfalda rót tekur það í raun aðeins lengri tíma, um 6τ." : "") }
          ], lok: r`\[ y(t) = ${lausn} \]`, pl: { f: onnur(K, a1 / (2 * Math.sqrt(a2)), Math.sqrt(a2)), xmax: 7 / a, yref: K, yl: "y", marks: [{ x: 4 / a, l: "4τ" }] } };
        } },
        { t: "aefing", mark: 3, minnis: r`<h3>Minnisblað</h3><ol><li>Varpa</li><li>Einangra \(Y\)</li><li>Stuðull 1 við hæsta veldi</li><li>Rætur</li><li>Form</li><li>Stuðlar</li><li>Tafla</li><li>Prófa \(y(0)\) og \(y(\infty)\)</li></ol>`, gen: [
          { id: "f1", n: "Fyrsta röð", make() {
            const c = P([1, 2, 4, 5]), a = P([0.5, 1, 2, 3]), K = R(1, 6); let y0 = R(0, 6); if (y0 === K) y0 = K + 1; const d = c * a, L = [[K, 0], [y0 - K, -a]];
            return { t: r`Finndu \(y(t)\)`, s: r`\[ ${dj(0, c, d)} = ${nf(d * K)}, \qquad y(0) = ${nf(y0)} \]`, f: [{ l: r`Lokagildi \(y(\infty)\)`, a: K }, { l: r`\(y(t) =\)`, uttr: sumU(L), vars: ["t"], tex: sumT(L) }], h: [r`\(Y = \frac{${pol([c * y0, d * K])}}{s\,(${pol([c, d])})}\)`, r`Deildu með ${nf(c)}: \(Y = \frac{${pol([y0, a * K])}}{s\,(s + ${nf(a)})}\).`],
              sol: [r`Varpaðu og einangraðu: \(Y = \frac{${pol([c * y0, d * K])}}{s\,(${pol([c, d])})}\).`, r`Deildu ofan og neðan með ${nf(c)}: \(Y = \frac{${pol([y0, a * K])}}{s\,(s + ${nf(a)})}\).`, r`\(A = \frac{${nf(a * K)}}{${nf(a)}} = ${nf(K)}\) og \(B = \frac{${nf(y0)}\cdot(${nf(-a)}) + ${nf(a * K)}}{${nf(-a)}} = ${nf(y0 - K)}\).`, r`\(y(t) = ${sumT(L)}\). Prófun: \(y(0) = ${nf(K)}${sg(y0 - K)} = ${nf(y0)}\).`], pl: { f: sumF(L), xmax: 6 / a, ymin: 0, yref: K, yl: "y" } };
          } },
          { id: "f2", n: "Önnur röð, rauntölur", make() {
            const a = R(1, 4), b = a + R(1, 3), q = P([1, 2]), c = P([1, 2]), F = a * b * (b - a) * q, L = [[(b - a) * q, 0], [-b * q, -a], [a * q, -b]];
            return { t: r`Finndu \(y(t)\)`, s: r`Kerfið er í hvíld og \(u\) er einingaþrep. \[ ${dj(c, c * (a + b), c * a * b)} = ${co(c * F, "u")} \]`, f: [{ l: r`Lokagildi \(y(\infty)\)`, a: L[0][0] }, { l: r`\(y(t) =\)`, uttr: sumU(L), vars: ["t"], tex: sumT(L) }], h: [r`\(Y = \frac{${nf(F)}}{s\,(${pol([1, a + b, a * b])})}\)`, r`Ræturnar eru \(${nf(-a)}\) og \(${nf(-b)}\).`],
              sol: [r`\(Y = \frac{${nf(F)}}{s\,(s + ${nf(a)})(s + ${nf(b)})}\).`, r`\(A = \frac{${nf(F)}}{${nf(a * b)}} = ${nf(L[0][0])}\), \(B = \frac{${nf(F)}}{${nf(-a * (b - a))}} = ${nf(L[1][0])}\), \(C = \frac{${nf(F)}}{${nf(b * (b - a))}} = ${nf(L[2][0])}\).`, r`\(y(t) = ${sumT(L)}\).`, r`Prófun: \(${nf(L[0][0])}${sg(L[1][0])}${sg(L[2][0])} = 0\).`], pl: { f: sumF(L), xmax: 6 / a, yref: L[0][0], yl: "y" } };
          } },
          { id: "f3", n: "Önnur röð, sleppt", make() {
            const a = R(1, 3), b = a + R(1, 3), q = P([1, 2]), y0 = (b - a) * q, L = [[b * q, -a], [-a * q, -b]];
            return { t: "Massa er sleppt úr kyrrstöðu", s: r`\[ ${dj(1, a + b, a * b)} = 0, \qquad y(0) = ${nf(y0)}, \quad y'(0) = 0 \]`, f: [{ l: r`Teljari \(Y(s)\)`, uttr: `${y0}*s+${y0 * (a + b)}`, vars: ["s"], tex: pol([y0, y0 * (a + b)]) }, { l: r`\(y(t) =\)`, uttr: sumU(L), vars: ["t"], tex: sumT(L) }], h: [r`\(y'' \to s^2\,Y - ${co(y0, "s")}\) og \(${co(a + b, "y'")} \to ${nf(a + b)}(s\,Y - ${nf(y0)})\)`, r`\(Y = \frac{${pol([y0, y0 * (a + b)])}}{(s + ${nf(a)})(s + ${nf(b)})}\)`],
              sol: [r`\((${pol([1, a + b, a * b])})\,Y = ${co(y0, "s")} + ${nf(a + b)}\cdot ${nf(y0)} = ${pol([y0, y0 * (a + b)])}\).`, r`\(s = ${nf(-a)}\): \(\frac{${nf(-y0 * a + y0 * (a + b))}}{${nf(b - a)}} = ${nf(L[0][0])}\).`, r`\(s = ${nf(-b)}\): \(\frac{${nf(-y0 * b + y0 * (a + b))}}{${nf(a - b)}} = ${nf(L[1][0])}\).`, r`\(y(t) = ${sumT(L)}\). Prófun: \(y(0) = ${nf(L[0][0])}${sg(L[1][0])} = ${nf(y0)}\).`], pl: { f: sumF(L), xmax: 6 / a, ymin: 0, yl: "y" } };
          } }
        ] }
      ]
    }
  ]
});
})();
