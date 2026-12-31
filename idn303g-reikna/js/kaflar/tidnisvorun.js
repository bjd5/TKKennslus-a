/* Tíðnisvörun og Bode-rit (hefti, kafli 13) */
(function () {
const { P, R, nf, co, sg, D } = TK, r = String.raw, PI = Math.PI, rot = Math.sqrt, GR = 180 / PI;
const lg = Math.log10, dB = m => 20 * lg(m), atan = x => Math.atan(x) * GR;
const pol2 = (a, b, c) => co(a, "s^2") + (b ? sg(b, "s") : "") + (c ? sg(c) : "");
const lag = (T, s) => `1 + ${co(T, s || "s")}`;

/* ---------- liðir í Bode-riti: db(w) og fa(w) í gráðum; ad/af eru aðfellurnar ---------- */
const N0 = () => 0;
const LK = K => ({ db: () => dB(Math.abs(K)), fa: N0, ad: () => dB(Math.abs(K)), af: N0 });
const LI = n => ({ db: w => -20 * n * lg(w), fa: () => -90 * n, ad: w => -20 * n * lg(w), af: () => -90 * n });
const fasAd = (T, w) => -45 * Math.max(0, Math.min(2, 1 + lg(w * T)));
const LT = T => ({ db: w => -10 * lg(1 + (w * T) ** 2), fa: w => -atan(w * T), ad: w => w * T < 1 ? 0 : -20 * lg(w * T), af: w => fasAd(T, w) });
const LN = T => { const q = LT(T); return { db: w => -q.db(w), fa: w => -q.fa(w), ad: w => -q.ad(w), af: w => -q.af(w) }; };
const LS = L => ({ db: N0, fa: w => -w * L * GR, ad: N0, af: w => -w * L * GR });
const L2 = (x, wn) => ({ db: w => { const u = w / wn; return -10 * lg((1 - u * u) ** 2 + (2 * x * u) ** 2); }, fa: w => { const u = w / wn; return -Math.atan2(2 * x * u, 1 - u * u) * GR; }, ad: w => w < wn ? 0 : -40 * lg(w / wn), af: w => { const e = lg(w / wn); return -180 * Math.max(0, Math.min(1, x < 1e-6 ? (e < 0 ? 0 : 1) : (e / x + 1) / 2)); } });
const SAM = (...a) => ({ db: w => a.reduce((s, q) => s + q.db(w), 0), fa: w => a.reduce((s, q) => s + q.fa(w), 0), ad: w => a.reduce((s, q) => s + q.ad(w), 0), af: w => a.reduce((s, q) => s + q.af(w), 0) });
const adf = (q, o) => ({ db: q.ad, fa: q.af, c: "var(--l2)", dash: "7 5", w: 2, ...(o || {}) });
const ferill = (q, o) => ({ db: q.db, fa: q.fa, ...(o || {}) });

/* Bode-rit í svg: o = {f:[{db,fa,c,dash,w}], x0,x1 (veldi af 10), d0,d1,dd, f0,f1,fd, lodr:[{x,l}], dp:[{x,y,l}], fp:[…], adeins:"db"|"fa"} */
function bode(o) {
  const w = 640, L = 56, Rm = 22, T1 = 30, tvo = !o.adeins, H1 = o.h1 || (tvo ? 190 : 230), T2 = T1 + H1 + 46, H2 = o.h2 || 150, x0 = o.x0 ?? -2, x1 = o.x1 ?? 2;
  const X = v => L + (w - L - Rm) * (lg(v) - x0) / (x1 - x0); let s = "";
  const einn = (T, H, lo, hi, d, k, heiti, pk) => {
    const Y = v => T + H * (1 - (v - lo) / (hi - lo));
    for (let v = Math.ceil(lo / d) * d; v <= hi + 1e-9; v += d) s += D.lina(L, Y(v), w - Rm, Y(v), { c: v === 0 ? "var(--mute)" : "var(--grid)", w: 1 }) + D.txt(L - 7, Y(v) + 5, nf(v), { a: "end", s: 13, c: "var(--mute)" });
    for (let e = x0; e <= x1; e++) { s += D.lina(X(10 ** e), T, X(10 ** e), T + H, { c: "var(--grid)", w: 1.5 }) + D.txt(X(10 ** e), T + H + 17, nf(10 ** e), { s: 13, c: "var(--mute)" }); if (e < x1) for (let i = 2; i < 10; i++) s += `<line x1="${X(i * 10 ** e).toFixed(1)}" y1="${T}" x2="${X(i * 10 ** e).toFixed(1)}" y2="${T + H}" stroke="var(--grid)" stroke-width="0.6"/>`; }
    (o.lodr || []).forEach(q => { s += D.lina(X(q.x), T, X(q.x), T + H, { c: q.c || "var(--l3)", dash: "4 4", w: 1.5 }); });
    (o.f || []).forEach((q, i) => { let p = "", upp = 0; for (let j = 0; j <= 240; j++) { const v = 10 ** (x0 + (x1 - x0) * j / 240), y = q[k](v); if (!isFinite(y) || y > hi + 1e-9 || y < lo - 1e-9) { upp = 0; continue; } p += (upp ? "L" : "M") + X(v).toFixed(1) + "," + Y(y).toFixed(1); upp = 1; } if (p) s += D.leid(p, { c: q.c || ["var(--acc)", "var(--l2)", "var(--l3)"][i % 3], w: q.w || 2.8, dash: q.dash }); });
    (o[pk] || []).forEach(q => { if (q.y <= hi && q.y >= lo) s += D.hringur(X(q.x), Y(q.y), 5, { c: q.c || "var(--red)", fill: "var(--paper)" }) + (q.l ? D.txt(X(q.x) + (q.v ? -10 : 10), Y(q.y) + (q.dy ?? -9), q.l, { a: q.v ? "end" : "start", s: 14, b: 1, c: q.c || "var(--red)" }) : ""); });
    s += D.leid(`M${L},${T}V${T + H}H${w - Rm}`, { c: "var(--mute)", w: 1.5 }) + D.txt(6, T - 12, heiti, { a: "start", s: 14, c: "var(--mute)" });
  };
  if (o.adeins !== "fa") einn(T1, H1, o.d0 ?? -40, o.d1 ?? 40, o.dd || 20, "db", "Mögnun [dB]", "dp");
  if (o.adeins !== "db") einn(tvo ? T2 : T1, tvo ? H2 : H1, o.f0 ?? -180, o.f1 ?? 0, o.fd || 45, "fa", "Fasi [°]", "fp");
  (o.lodr || []).forEach(q => { if (q.l) s += D.txt(X(q.x) + (q.v ? -5 : 5), T1 - 12, q.l, { a: q.v ? "end" : "start", s: 14, b: 1, c: q.c || "var(--l3)" }); });
  return s + D.txt(w - Rm, (tvo ? T2 + H2 : T1 + H1) + 36, "ω [rad/s]", { a: "end", s: 14, c: "var(--mute)" });
}
const HB = 480, bMynd = (o, l) => D.mynd(640, o.adeins ? 310 : HB, bode(o), l || "Bode-rit með mögnun og fasa");

/* Vigur í tvinntalnaplaninu; z = [[re, im, merki, litur], …], max = kvarði */
function vigur(z, o) {
  o = o || {}; const cx = o.cx ?? 250, cy = o.cy ?? 180, u = o.u || 60; let s = D.lina(cx - (o.vi ?? 200), cy, cx + (o.ha ?? 330), cy, { c: "var(--mute)", w: 1.5 }) + D.lina(cx, 20, cx, cy + (o.ne ?? 50), { c: "var(--mute)", w: 1.5 }) + D.txt(cx + (o.ha ?? 330), cy + 20, "raunás", { a: "end", s: 13, c: "var(--mute)" }) + D.txt(cx - 8, 32, "þverás (j)", { a: "end", s: 13, c: "var(--mute)" });
  z.forEach(([a, b, l, c]) => { const x = cx + a * u, y = cy - b * u; s += D.lina(x, cy, x, y, { c: "var(--l2)", dash: "5 5", w: 1.5 }) + D.lina(cx, y, x, y, { c: "var(--l2)", dash: "5 5", w: 1.5 }) + D.or(cx, cy, x, y, "", { c: c || "var(--acc)" }); const h = Math.atan2(b, a) * GR; if (Math.abs(h) > 8) s += D.bogaor(cx, cy, o.rb || 38, 0, -h, "φ", { c: "var(--l3)" }); if (l) s += D.txt(x + (a < 0 ? -10 : 10), y - 8, l, { a: a < 0 ? "end" : "start", b: 1 }); });
  return s;
}

/* ---------- lexía 1 ---------- */
const plata = (u, y, o) => { o = o || {}; const X = 260 + y * 55, H = 470 + u * 55; return D.veggur(40, 40, 100, "v") + D.dempari(40, 90, X, 90) + (o.m ? D.massi(X, 62, 50, 56, "m") : D.massi(X, 62, 12, 56, "")) + D.gormur(X + (o.m ? 50 : 12), 90, H, 90, { n: 8 }) + D.hringur(H + 12, 90, 12, { c: "var(--acc)", fill: "var(--ok)" }) + D.lina(470, 128, 470, 140, { c: "var(--mute)" }) + D.or(H, 152, H + (u >= 0 ? 0.01 : -0.01), 152, "") + D.txt(H + 12, 48, "u", { b: 1, c: "var(--acc)" }) + D.txt(X + (o.m ? 25 : 6), 48, "y", { b: 1, c: "var(--l2)" }); };
const lSinus = {
  id: "sinus", n: "Sínus inn, sínus út", titill: "Hristu kerfið og sjáðu hvað kemst í gegn", inn: "Ef inntakið er sínusbylgja verður úttakið líka sínusbylgja með sömu tíðni. Aðeins tvennt breytist: hæðin og hvenær topparnir koma.",
  blokkir: [
    { t: "txt", h: r`<h2>Hvað er tíðnisvörun?</h2>
<p>Í kaflanum um tímasvörun gafstu kerfinu eitt þrep. Nú hristirðu það stöðugt. Inntakið er \(u(t) = A\cos(\omega t)\).</p>
<ul><li>\(A\) er [[útslagið|Hæsta gildi bylgjunnar, mælt frá miðju. Bylgja sem fer milli −3 og +3 hefur útslagið 3.]].</li><li>\(\omega\) er [[hornhraðinn|Tíðni í radíönum á sekúndu. Ein heil sveifla er 2π radíanar, svo sveiflutíminn er 2π deilt með ω.]] í rad/s. Ef tíðnin er gefin í Hz margfaldarðu með \(2\pi\).</li></ul>
<p>Eftir að svipula svörunin er dáin út er úttakið</p>
\[ y(t) = B\cos(\omega t + \varphi) \]
<p>Tíðnin er sú sama. Tvær tölur lýsa breytingunni:</p>
<ul><li><b>Mögnun:</b> \(|G(j\omega)| = \frac{B}{A}\). Hversu mikið stækkar bylgjan?</li><li><b>Fasi:</b> \(\varphi\). Hversu mikið hliðrast hún? Neikvæður fasi þýðir að úttakið er <b>á eftir</b> inntakinu.</li></ul>
<p>Tíðnisvörun er listi yfir þessar tvær tölur fyrir allar tíðnir. Hugsaðu um hátalara: hann skilar bassanum vel en kannski ekki hæstu tónunum.</p>` },
    { t: "herma", n: "Hristu plötuna", s: r`Þú heldur í gorminn og hreyfir höndina \(u\) fram og til baka. Platan \(y\) situr föst í dempara. Þetta er fyrstu gerðar kerfi, \(G(s) = \frac{1}{\tau s + 1}\) með \(\tau = \frac{c}{k}\). Úttakið er sýnt frá kyrrstöðu.`, w: 640, h: 165,
      breytur: [{ k: "w", n: r`Tíðni \(\omega\)`, min: 0.2, max: 8, step: 0.2, v: 0.4, u: "rad/s" }, { k: "tau", n: r`Tímastuðull \(\tau\)`, min: 0.25, max: 2, step: 0.25, v: 0.5, u: "s" }],
      tmax: 20, sek: 14, ferlar: [{ l: "inntak u" }, { l: "úttak y" }],
      svorun: p => { const m = 1 / rot(1 + (p.w * p.tau) ** 2), f = -Math.atan(p.w * p.tau); return t => [Math.cos(p.w * t), m * Math.cos(p.w * t + f) - m * Math.cos(f) * Math.exp(-t / p.tau)]; },
      teikna: (p, t, v) => plata(v[0], v[1]), graf: () => ({ ymin: -1.3, ymax: 1.3, yl: "færsla" }),
      jafna: p => r`\( |G| = \frac{1}{\sqrt{1 + (${nf(p.w)}\cdot ${nf(p.tau)})^2}} = ${nf(1 / rot(1 + (p.w * p.tau) ** 2))}, \qquad \varphi = -\tan^{-1}(${nf(p.w * p.tau)}) = ${nf(-atan(p.w * p.tau))}° \)`.replace("°", r`^\circ`),
      maelar: p => [{ l: "Mögnun", v: 1 / rot(1 + (p.w * p.tau) ** 2) }, { l: "Fasi", v: -atan(p.w * p.tau), u: "°" }, { l: r`\(\omega\tau\)`, v: p.w * p.tau }],
      verkefni: [
        { q: "Hristu svo hratt að minna en 20% af hreyfingunni komist í gegn.", ok: p => 1 / rot(1 + (p.w * p.tau) ** 2) < 0.2, ut: "Hraðar breytingar komast illa í gegnum tregt kerfi. Taktu líka eftir að platan er næstum fjórðungi úr sveiflu á eftir." },
        { q: r`Stilltu á \(\omega = \frac{1}{\tau}\). Hversu mikið er eftir af bylgjunni?`, ok: p => Math.abs(p.w * p.tau - 1) < 1e-9, ut: r`Mögnunin er \(\frac{1}{\sqrt 2} = 0{,}707\) og fasinn \(-45°\). Þessi tíðni kemur aftur og aftur í kaflanum.` },
        { q: "Láttu plötuna fylgja hendinni nánast fullkomlega: meira en 98% og minna en 10° á eftir.", ok: p => 1 / rot(1 + (p.w * p.tau) ** 2) > 0.98 && atan(p.w * p.tau) < 10, ut: r`Hæg hreyfing eða lítið \(\tau\). Það er margfeldið \(\omega\tau\) sem skiptir máli.` }
      ] },
    { t: "syni", n: "Af hverju má setja s = jω?", s: r`Sýndu að mögnun og fasi fást með því að setja \(j\omega\) í stað \(s\) í yfirfærslufallinu. Notum \(\tau y' + y = K u\).`,
      skref: [
        { h: "Skrifaðu bylgjuna sem veldisfall", e: r`Regla Eulers: \(e^{j\theta} = \cos\theta + j\sin\theta\). Bylgjan \(\cos\omega t\) er því raunhlutinn af \(e^{j\omega t}\).`, af: "Veldisföll eru þægilegri en sínus og kósínus því afleiðan af þeim er sama fallið, margfaldað með tölu." },
        { h: "Giskaðu á úttak með sömu tíðni", e: r`\(u = e^{j\omega t}\) og \(y = Y e^{j\omega t}\), þar sem \(Y\) er óþekkt tvinntala.`, af: "Y má bæði breyta stærð og snúa. Það eru einmitt mögnunin og fasinn." },
        { h: "Diffraðu", e: r`\[ y' = j\omega\,Y e^{j\omega t} = j\omega\,y \]`, af: "Að diffra bylgju er að margfalda með jω. Í Laplace er það að margfalda með s. Þess vegna kemur jω í stað s." },
        { h: "Settu inn í jöfnuna", e: r`\[ \tau j\omega Y e^{j\omega t} + Y e^{j\omega t} = K e^{j\omega t} \] Deildu báðum hliðum með \(e^{j\omega t}\): \[ Y(\tau j\omega + 1) = K \]`, af: "Veldisfallið er aldrei núll, svo það má deila með því." },
        { h: "Einangraðu Y", e: r`\[ Y = \frac{K}{\tau j\omega + 1} = G(j\omega) \]`, af: "Þetta er nákvæmlega yfirfærslufallið með jω í stað s." }
      ], svar: r`\[ y(t) = A\,|G(j\omega)|\,\cos(\omega t + \varphi) \] þar sem \(|G(j\omega)|\) er lengd tvinntölunnar og \(\varphi\) horn hennar (jafna 13.7 í hefti).` },
    { t: "spurn", q: r`Inntakið er \(3\cos(5t)\). Hvað getur \(y(t)\) <b>ekki</b> verið í jafnvægi, ef kerfið er línulegt og stöðugt?`, o: [r`\(2\cos(10t - 0{,}5)\)`, r`\(0{,}1\cos(5t - 1{,}5)\)`, r`\(12\cos(5t)\)`], a: 0, ut: "Línulegt kerfi breytir aldrei tíðninni. Hér væri hún tvöfalt hærri.", ov: { 1: "Þetta gengur upp: sama tíðni, minni bylgja, seinkun.", 2: "Þetta gengur upp: sama tíðni og fjórföld mögnun. Mögnun má vera stærri en 1." } },
    { t: "leid", id: "s1", n: "Frá G(jω) að y(t)", make() {
      const A = P([2, 3, 5, 10]), w = P([2, 4, 5, 10]), m = P([0.2, 0.4, 0.5, 1.5, 2]), f = -P([30, 45, 60, 90, 120]);
      return { t: "Hvernig lítur úttakið út?", s: r`Inntakið er \(u(t) = ${A}\cos(${w}t)\). Á þessari tíðni er \(|G(j\omega)| = ${nf(m)}\) og \(\varphi = ${nf(f)}^\circ\).`,
        skref: [
          { q: "Hver er tíðni úttaksins?", l: r`\(\omega\)`, a: w, u: "rad/s", h: "Línulegt kerfi breytir ekki tíðni.", ut: `Sama og inntaksins, ${w} rad/s.` },
          { q: "Hvert er útslag úttaksins?", l: r`\(B\)`, a: A * m, h: r`\(B = A\,|G(j\omega)|\)`, ut: r`\(${A}\cdot ${nf(m)} = ${nf(A * m)}\).` },
          { q: "Hver er fasinn í radíönum?", l: r`\(\varphi\)`, a: f / GR, u: "rad", h: [r`180° er \(\pi\) radíanar.`, r`\(${nf(f)}\cdot\frac{\pi}{180}\)`], ut: r`\(${nf(f)}\cdot\frac{\pi}{180} = ${nf(f / GR)}\) rad.` },
          { q: "Hversu mörgum sekúndum á eftir inntakinu er úttakið?", l: r`\(\Delta t\)`, a: -f / GR / w, u: "s", h: [r`Hliðrun í tíma er fasi í radíönum deilt með \(\omega\).`, r`\(\frac{${nf(-f / GR)}}{${w}}\)`], ut: r`\(\Delta t = \frac{|\varphi|}{\omega} = \frac{${nf(-f / GR)}}{${w}} = ${nf(-f / GR / w)}\) s.` }
        ], lok: r`\[ y(t) = ${nf(A * m)}\cos(${w}t ${sg(f / GR)}) \]`, pl: { ferlar: [{ f: t => A * Math.cos(w * t), l: "inntak" }, { f: t => A * m * Math.cos(w * t + f / GR), l: "úttak" }], xmax: 6 * PI / w, yl: "" } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>\(|G| = \frac{B}{A}\)</p><p>Sveiflutími: \(T = \frac{2\pi}{\omega}\)</p><p>Hz í rad/s: \(\omega = 2\pi f\)</p><p>Gráður í rad: sinnum \(\frac{\pi}{180}\)</p><p>Seinkun \(\Delta t\) í fasa:</p>\[ \varphi = -\omega\,\Delta t\cdot\frac{180^\circ}{\pi} \]`, gen: [
      { id: "maeling", n: "Af mælingu", make() { const A = P([1, 2, 4, 5]), m = P([0.25, 0.5, 0.75, 1.5, 2]), T = P([0.5, 1, 2, 4]), q = P([0.1, 0.125, 0.2, 0.25, 0.3]), w = 2 * PI / T, f = -360 * q; return { t: "Lestu mögnun og fasa", s: r`Inntakið sveiflast með útslaginu ${A} og úttakið með útslaginu ${nf(A * m)}. Milli tveggja toppa líða ${nf(T)} s. Toppar úttaksins koma ${nf(q * T)} s á eftir toppum inntaksins.`, f: [{ l: r`\(\omega\)`, a: w, u: "rad/s" }, { l: r`\(|G(j\omega)|\)`, a: m }, { l: r`\(\varphi\)`, a: f, u: "°" }], h: [r`\(\omega = \frac{2\pi}{T}\) með \(T = ${nf(T)}\) s.`, r`Seinkunin er \(\frac{${nf(q * T)}}{${nf(T)}}\) af heilli sveiflu og heil sveifla er 360°. Á eftir þýðir mínus.`], sol: [r`\(\omega = \frac{2\pi}{${nf(T)}} = ${nf(w)}\) rad/s`, r`\(|G| = \frac{${nf(A * m)}}{${A}} = ${nf(m)}\)`, r`\(\varphi = -\frac{${nf(q * T)}}{${nf(T)}}\cdot 360^\circ = ${nf(f)}^\circ\)`], input: { ferlar: [{ f: t => A * Math.cos(w * t), l: "inntak" }, { f: t => A * m * Math.cos(w * t + f / GR), l: "úttak" }], xmax: 3 * T, yl: "" } }; } },
      { id: "umbreyta", n: "Einingar", make() { const f = P([0.5, 2, 5, 10, 50]), g = -P([15, 20, 36, 72, 135, 150]); return { t: "Hz, radíanar og gráður", s: r`Titringur mælist ${nf(f)} Hz og úttakið er með fasann \(${nf(g)}^\circ\).`, f: [{ l: r`\(\omega\)`, a: 2 * PI * f, u: "rad/s" }, { l: r`\(\varphi\)`, a: g / GR, u: "rad" }, { l: "Seinkun í tíma", a: -g / 360 / f * 1000, u: "ms" }], h: [r`\(\omega = 2\pi f\)`, r`Ein sveifla tekur \(\frac{1}{${nf(f)}}\) s. Hve stór hluti af 360° er fasinn?`], sol: [r`\(\omega = 2\pi\cdot ${nf(f)} = ${nf(2 * PI * f)}\) rad/s`, r`\(\varphi = ${nf(g)}\cdot\frac{\pi}{180} = ${nf(g / GR)}\) rad`, r`\(\frac{${nf(-g)}}{360}\cdot\frac{1}{${nf(f)}} = ${nf(-g / 360 / f)}\) s, það er ${nf(-g / 360 / f * 1000)} ms`] }; } }
    ] }
  ]
};

/* ---------- lexía 2 ---------- */
const lTvinn = {
  id: "reikna-g", n: "Reikna |G| og fasa", titill: "Reiknaðu mögnun og fasa með tvinntölum", inn: "Settu jω í stað s. Þá er hver svigi orðinn að ör. Lengd hennar og horn eru allt sem þú þarft.",
  blokkir: [
    { t: "txt", h: r`<h2>Tvinntala er ör</h2><p>Tvinntalan \(z = a + jb\) er punktur: \(a\) til hægri og \(b\) upp. Dragðu ör þangað úr núllpunktinum. Örin hefur lengd og horn:</p>
\[ |z| = \sqrt{a^2 + b^2} \qquad\qquad \angle z = \tan^{-1}\!\left(\frac{b}{a}\right) \]
<p>Lengdin er regla Pýþagórasar. Hornið er mælt frá láréttu ásnum og er jákvætt rangsælis.</p>` },
    { t: "mynd", svg: D.mynd(640, 260, vigur([[4, 3, "4 + 3j"]], { cx: 150, cy: 215, u: 60, vi: 80, ha: 440, ne: 30, rb: 60 }) + D.txt(255, 122, "lengd 5", { a: "end", c: "var(--acc)", b: 1 }), "Tvinntalan 4 plús 3j teiknuð sem ör"), l: r`\(|4 + 3j| = \sqrt{4^2 + 3^2} = 5\) og hornið er \(\tan^{-1}\frac{3}{4} = 36{,}9^\circ\).` },
    { t: "txt", h: r`<h2>Reglurnar tvær</h2><p>Þegar tvinntölur eru margfaldaðar <b>margfaldast lengdirnar</b> og <b>hornin leggjast saman</b>. Þegar deilt er <b>deilast lengdirnar</b> og <b>hornin dragast frá</b>. Þess vegna máttu taka hvern sviga fyrir sig:</p>
\[ |G(j\omega)| = \frac{\text{margfeldi lengda uppi}}{\text{margfeldi lengda niðri}} \qquad \varphi = (\text{horn uppi}) - (\text{horn niðri}) \]
<div class="tbl"><table><tr><th>Þáttur</th><th>Með \(s = j\omega\)</th><th>Lengd</th><th>Horn</th></tr>
<tr><td>\(K > 0\)</td><td>\(K\)</td><td>\(K\)</td><td>0°</td></tr>
<tr><td>\(s\)</td><td>\(j\omega\)</td><td>\(\omega\)</td><td>90°</td></tr>
<tr><td>\(s^2\)</td><td>\((j\omega)^2 = -\omega^2\)</td><td>\(\omega^2\)</td><td>180°</td></tr>
<tr><td>\(1 + Ts\)</td><td>\(1 + jT\omega\)</td><td>\(\sqrt{1 + T^2\omega^2}\)</td><td>\(\tan^{-1}(T\omega)\)</td></tr>
<tr><td>\(a + s\)</td><td>\(a + j\omega\)</td><td>\(\sqrt{a^2 + \omega^2}\)</td><td>\(\tan^{-1}\frac{\omega}{a}\)</td></tr>
<tr><td>\(e^{-Ls}\) (seinkun)</td><td>\(e^{-jL\omega}\)</td><td>1</td><td>\(-L\omega\) rad</td></tr></table></div>
<div class="ex"><b>Vasareiknirinn</b>Athugaðu hvort hann er stilltur á <b>DEG</b> eða <b>RAD</b>. Prófaðu \(\tan^{-1}(1)\): þú færð 45 í DEG en 0,785 í RAD. Heftið notar radíana, línuritin í prófunum gráður. Til að breyta radíönum í gráður margfaldarðu með \(\frac{180}{\pi} = 57{,}3\).</div>` },
    { t: "syni", n: "Fyrsta gerð", s: r`Sýnidæmi úr viku 5 (tíðnisvörun), liður a: \[ G(s) = \frac{5}{1 + 2s} \] Finndu \(|G(j\omega)|\) og \(\varphi(\omega)\), og svo gildin við \(\omega = 1\) rad/s.`,
      skref: [
        { h: "Settu s = jω", e: r`\[ G(j\omega) = \frac{5}{1 + 2j\omega} \]`, af: "Alls staðar þar sem stendur s kemur jω. Ekkert annað breytist." },
        { h: "Lengdirnar", e: r`Uppi: \(|5| = 5\). Niðri: \(|1 + 2j\omega| = \sqrt{1^2 + (2\omega)^2} = \sqrt{1 + 4\omega^2}\). \[ |G(j\omega)| = \frac{5}{\sqrt{1 + 4\omega^2}} \]`, af: "Raunhlutinn er 1 og þverhlutinn 2ω. j-ið sjálft fer ekki undir rótina." },
        { h: "Hornin", e: r`Uppi: 0. Niðri: \(\tan^{-1}\frac{2\omega}{1}\). \[ \varphi(\omega) = 0 - \tan^{-1}(2\omega) = -\tan^{-1}(2\omega) \]`, af: "Hornið í nefnaranum fær mínus. Þess vegna er úttakið á eftir." },
        { h: "Settu inn ω = 1", e: r`\(|G(j)| = \frac{5}{\sqrt{1 + 4}} = \frac{5}{2{,}236} = 2{,}24\) <br>\(\varphi = -\tan^{-1}(2) = -63{,}4^\circ\) (\(-1{,}11\) rad)`, af: "Á reikni: 5 ÷ √ ( 1 + 4 ) =. Svo SHIFT tan ( 2 ) = og settu mínus fyrir framan.", mynd: D.mynd(640, 220, vigur([[1, 2, "1 + 2j"]], { cx: 220, cy: 180, u: 70, vi: 120, ha: 330, ne: 25 }), "Nefnarinn 1 plús 2j sem ör") }
      ], svar: r`Bylgja með \(\omega = 1\) rad/s stækkar 2,24-falt og hliðrast um \(-63{,}4^\circ\).` },
    { t: "herma", n: "Örin í nefnaranum", s: r`Örin er nefnarinn \(1 + j\omega T\). Mögnunin er \(\frac{1}{\text{lengd}}\) og fasinn er hornið með mínus fyrir framan.`, w: 640, h: 270, kyrr: true,
      breytur: [{ k: "w", n: r`Tíðni \(\omega\)`, min: 0, max: 4, step: 0.1, v: 0.5, u: "rad/s" }, { k: "T", n: r`Tímastuðull \(T\)`, min: 0.25, max: 1, step: 0.25, v: 0.5, u: "s" }],
      teikna: p => vigur([[1, p.w * p.T, "1 + j" + nf(+(p.w * p.T).toFixed(3))]], { cx: 200, cy: 240, u: 50, vi: 60, ha: 400, ne: 15 }),
      jafna: p => r`\( |1 + j\omega T| = \sqrt{1 + ${nf(p.w * p.T)}^2} = ${nf(rot(1 + (p.w * p.T) ** 2))} \)`,
      maelar: p => [{ l: r`Mögnun \(|G|\)`, v: 1 / rot(1 + (p.w * p.T) ** 2) }, { l: "Fasi", v: -atan(p.w * p.T), u: "°" }],
      verkefni: [
        { q: "Láttu örina standa í nákvæmlega 45° horni.", ok: p => Math.abs(p.w * p.T - 1) < 1e-9, ut: r`Þá er þverhlutinn jafn raunhlutanum, \(\omega T = 1\), og lengdin \(\sqrt 2\).` },
        { q: "Láttu fasann fara niður fyrir −70°.", ok: p => atan(p.w * p.T) > 70, ut: "Því hærri örin, því nær lóðréttu. En hún nær aldrei 90° því raunhlutinn er alltaf 1." }
      ] },
    { t: "syni", n: "Margir þættir", s: r`Sýnidæmi úr viku 5, liður b: \[ G(s) = \frac{6 + s}{(4 + 2s)(3 + 7s)} \] Finndu mögnun og fasa, og gildin við \(\omega = 1\) rad/s.`,
      skref: [
        { h: "Settu s = jω", e: r`\[ G(j\omega) = \frac{6 + j\omega}{(4 + 2j\omega)(3 + 7j\omega)} \]`, af: "Ekki margfalda upp úr svigunum. Það er mun auðveldara að taka hvern þátt fyrir sig." },
        { h: "Lengd hvers þáttar", e: r`\[ |G(j\omega)| = \frac{\sqrt{36 + \omega^2}}{\sqrt{16 + 4\omega^2}\,\sqrt{9 + 49\omega^2}} \]`, af: "Hver svigi gefur √(raunhluti² + þverhluti²). Til dæmis er (2ω)² = 4ω²." },
        { h: "Horn hvers þáttar", e: r`\[ \varphi(\omega) = \tan^{-1}\frac{\omega}{6} - \tan^{-1}\frac{2\omega}{4} - \tan^{-1}\frac{7\omega}{3} \]`, af: "Teljarinn fær plús, báðir svigarnir í nefnaranum mínus." },
        { h: "Lengdin við ω = 1", e: r`\(\frac{\sqrt{37}}{\sqrt{20}\cdot\sqrt{58}} = \frac{6{,}083}{4{,}472\cdot 7{,}616} = 0{,}179\)`, af: "Reiknaðu hverja rót sér og skrifaðu hana niður." },
        { h: "Hornið við ω = 1", e: r`\(9{,}46^\circ - 26{,}57^\circ - 66{,}80^\circ = -83{,}9^\circ\)`, af: "Leggðu saman öll hornin með réttum formerkjum." }
      ], svar: r`Við \(\omega = 1\) rad/s er mögnunin 0,179 og fasinn \(-83{,}9^\circ\).` },
    { t: "txt", h: r`<h2>Gildran: neikvæður raunhluti</h2><p>Vasareiknirinn skilar \(\tan^{-1}\) alltaf á milli \(-90^\circ\) og \(+90^\circ\). Ef raunhlutinn er <b>neikvæður</b> bendir örin til vinstri og þú þarft að <b>bæta 180° við</b>. Þetta gerist í annarrar gerðar nefnurum þegar \(\omega\) er hátt.</p>` },
    { t: "syni", n: "Önnur gerð og rétti fjórðungurinn", s: r`Dæmi 13.1.1 (e) í hefti: \[ G(s) = \frac{2}{1 + 0{,}4s + 2s^2} \] Finndu mögnun og fasa við \(\omega = 1\) rad/s.`,
      skref: [
        { h: "Settu s = jω", e: r`\((j\omega)^2 = j^2\omega^2 = -\omega^2\), svo \[ G(j\omega) = \frac{2}{1 + 0{,}4j\omega - 2\omega^2} \]`, af: "j² = −1. Þess vegna skiptir s²-liðurinn um formerki." },
        { h: "Safnaðu raunhluta og þverhluta", e: r`\[ G(j\omega) = \frac{2}{(1 - 2\omega^2) + j\,0{,}4\omega} \]`, af: "Allt án j er raunhluti, allt með j er þverhluti." },
        { h: "Lengdin", e: r`\[ |G(j\omega)| = \frac{2}{\sqrt{(1 - 2\omega^2)^2 + 0{,}16\omega^2}} \] Við \(\omega = 1\): \(\frac{2}{\sqrt{(-1)^2 + 0{,}16}} = \frac{2}{1{,}077} = 1{,}86\)`, af: "Neikvæður raunhluti verður jákvæður í öðru veldi, svo lengdin er aldrei vandamál." },
        { h: "Hornið á nefnaranum", e: r`Nefnarinn er \(-1 + 0{,}4j\). Reiknirinn gefur \(\tan^{-1}\frac{0{,}4}{-1} = -21{,}8^\circ\), en örin bendir upp og til <b>vinstri</b>. Rétt horn er \(-21{,}8^\circ + 180^\circ = 158{,}2^\circ\).`, af: "Teiknaðu örina. Þá sérðu strax í hvaða fjórðungi hún er.", mynd: D.mynd(640, 220, vigur([[-1, 0.4, "−1 + 0,4j"]], { cx: 360, cy: 170, u: 150, vi: 260, ha: 200, ne: 30, rb: 55 }), "Nefnarinn bendir til vinstri og upp") },
        { h: "Fasinn", e: r`\(\varphi = 0 - 158{,}2^\circ = -158{,}2^\circ\) (\(-2{,}76\) rad)`, af: "Nefnarinn fær mínus. Fasi annarrar gerðar fer úr 0° niður í −180°, svo þetta passar." }
      ], svar: r`\[ \varphi(\omega) = \begin{cases} -\tan^{-1}\dfrac{0{,}4\omega}{1 - 2\omega^2} & \omega < \frac{1}{\sqrt 2} \\[2ex] -180^\circ - \tan^{-1}\dfrac{0{,}4\omega}{1 - 2\omega^2} & \omega > \frac{1}{\sqrt 2} \end{cases} \] Í handskrifuðu lausninni vantar \(\omega\) í teljarann í seinni línunni.` },
    { t: "spurn", q: r`Hvert er hornið á \(\frac{1}{(j\omega)^2}\)?`, o: [r`\(-180^\circ\)`, r`\(-90^\circ\)`, r`\(0^\circ\)`], a: 0, ut: r`Hvort \(j\omega\) um sig hefur 90°, saman 180°, og nefnarinn fær mínus.`, ov: { 1: r`Það væri hornið á \(\frac{1}{j\omega}\). Hér eru tveir þættir.`, 2: r`\((j\omega)^2 = -\omega^2\) er neikvæð rauntala. Í hvaða átt bendir hún?` } },
    { t: "leid", id: "g1", n: "Tegrari og fyrsta gerð", make() {
      const K = P([4, 5, 10, 20]), T = P([0.2, 0.5, 2, 3]), w = P([0.5, 1, 2, 4]), x = w * T, l = rot(1 + x * x);
      return { t: "Mögnun og fasi í einum punkti", s: r`Sama gerð og dæmi 13.1.1 (b) í hefti. \[ G(s) = \frac{${K}}{s\,(${lag(T)})} \] Finndu mögnun og fasa við \(\omega = ${nf(w)}\) rad/s.`,
        skref: [
          { q: r`Hvað er \(G(j\omega)\)?`, o: [r`\(\frac{${K}}{j\omega\,(1 + ${co(T, "")}j\omega)}\)`, r`\(\frac{${K}}{\omega\,(1 + ${co(T, "")}\omega)}\)`, r`\(\frac{${K}j\omega}{1 + ${co(T, "")}j\omega}\)`], a: 0, h: r`Settu \(j\omega\) í stað hvers \(s\).`, ut: "Þrír þættir: talan uppi og tveir niðri.", ov: { 1: "Þú misstir j. Þá er engin hornahliðrun lengur.", 2: r`\(s\) stendur í nefnaranum.` } },
          { q: r`Hver er lengd þáttarins \(j\omega\)?`, l: r`\(|j\omega|\)`, a: w, h: "Raunhlutinn er 0.", ut: r`\(\sqrt{0^2 + ${nf(w)}^2} = ${nf(w)}\).` },
          { q: r`Hver er lengd þáttarins \(1 + ${co(T, "")}j\omega\)?`, l: r`\(|1 + ${co(x, "j")}|\)`, a: l, h: [r`Þverhlutinn er \(${nf(T)}\cdot ${nf(w)} = ${nf(x)}\).`, r`\(\sqrt{1 + ${nf(x)}^2}\)`], ut: r`\(\sqrt{1 + ${nf(x * x)}} = ${nf(l)}\).` },
          { q: r`Hver er mögnunin?`, l: r`\(|G|\)`, a: K / w / l, h: r`\(\frac{${K}}{${nf(w)}\cdot ${nf(l)}}\). Mundu svigann um nefnarann.`, ut: r`\(\frac{${K}}{${nf(w * l)}} = ${nf(K / w / l)}\).` },
          { q: r`Hvert er hornið á \(1 + ${co(x, "j")}\)?`, l: "Horn", a: atan(x), u: "°", h: r`\(\tan^{-1}(${nf(x)})\) með reikninn á DEG.`, ut: r`\(${nf(atan(x))}^\circ\).` },
          { q: "Hver er heildarfasinn?", l: r`\(\varphi\)`, a: -90 - atan(x), u: "°", h: r`Uppi: 0°. Niðri: 90° frá \(j\omega\) og \(${nf(atan(x))}^\circ\) frá sviganum.`, ut: r`\(0 - 90^\circ - ${nf(atan(x))}^\circ = ${nf(-90 - atan(x))}^\circ\).` }
        ], lok: r`\[ |G(j\omega)| = \frac{${K}}{\omega\sqrt{1 + ${nf(T * T)}\omega^2}}, \qquad \varphi = -90^\circ - \tan^{-1}(${co(T, "")}\omega) \]` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Settu \(s = j\omega\).</li><li>Skrifaðu hvern þátt sem raunhluti + j·þverhluti.</li><li>Lengd: \(\sqrt{\text{re}^2 + \text{im}^2}\)</li><li>Horn: \(\tan^{-1}\frac{\text{im}}{\text{re}}\), og bættu 180° við ef re &lt; 0.</li><li>Deildu lengdum, dragðu frá horn.</li></ol><p>\(j^2 = -1\)</p>`, gen: [
      { id: "fyrsta", n: "Fyrsta gerð", make() { const K = P([2, 5, 10, 20]), a = P([1, 2, 4]), T = P([0.5, 1, 2, 3, 5]), w = P([0.5, 1, 2, 3]), l = rot(a * a + (T * w) ** 2), f = -atan(T * w / a); return { t: "Mögnun og fasi", s: r`\[ G(s) = \frac{${K}}{${a} ${sg(T, "s")}}, \qquad \omega = ${nf(w)}\ \text{rad/s} \]`, f: [{ l: r`\(|G(j\omega)|\)`, a: K / l }, { l: r`\(\varphi\)`, a: f, u: "°" }], h: [r`Nefnarinn er \(${a} + ${co(T * w, "j")}\).`, r`Lengd: \(\sqrt{${a}^2 + ${nf(T * w)}^2} = ${nf(l)}\)`], sol: [r`Nefnari: \(${a} + j\,${nf(T)}\cdot ${nf(w)} = ${a} + ${co(T * w, "j")}\)`, r`\(|G| = \frac{${K}}{${nf(l)}} = ${nf(K / l)}\)`, r`\(\varphi = -\tan^{-1}\frac{${nf(T * w)}}{${a}} = ${nf(f)}^\circ\)`] }; } },
      { id: "thaettir", n: "Teljari og nefnari", make() { const a = P([2, 4, 6]), b = P([1, 3, 5]), c = P([2, 4]), T = P([0.5, 2, 3]), w = P([1, 2]), u = rot(a * a + w * w), n1 = rot(b * b + w * w), n2 = rot(c * c + (T * w) ** 2), f = atan(w / a) - atan(w / b) - atan(T * w / c); return { t: "Þrír svigar", s: r`\[ G(s) = \frac{${a} + s}{(${b} + s)(${c} ${sg(T, "s")})}, \qquad \omega = ${w}\ \text{rad/s} \]`, f: [{ l: r`\(|G(j\omega)|\)`, a: u / n1 / n2 }, { l: r`\(\varphi\)`, a: f, abs: 0.3, u: "°" }], h: [r`Lengdirnar eru \(${nf(u)}\) uppi og \(${nf(n1)}\) og \(${nf(n2)}\) niðri.`, r`Hornin: \(+${nf(atan(w / a))}^\circ\), \(-${nf(atan(w / b))}^\circ\) og \(-${nf(atan(T * w / c))}^\circ\)`], sol: [r`Uppi: \(|${a} + ${co(w, "j")}| = ${nf(u)}\)`, r`Niðri: \(|${b} + ${co(w, "j")}| = ${nf(n1)}\) og \(|${c} + ${co(T * w, "j")}| = ${nf(n2)}\)`, r`\(|G| = \frac{${nf(u)}}{${nf(n1)}\cdot ${nf(n2)}} = ${nf(u / n1 / n2)}\)`, r`\(\varphi = ${nf(atan(w / a))} - ${nf(atan(w / b))} - ${nf(atan(T * w / c))} = ${nf(f)}^\circ\)`] }; } },
      { id: "seinkun", n: "Seinkun", make() { const L = P([0.5, 1, 2, 3]), T = P([1, 2, 3]), K = P([1, 2, 5]), w = P([0.2, 0.5, 1]), l = rot(1 + (T * w) ** 2), f = -L * w * GR - atan(T * w); return { t: "Kerfi með seinkun", s: r`Eins og dæmi 13.1.1 (c) í hefti. \[ G(s) = \frac{${K === 1 ? "" : K}e^{-${co(L, "s")}}}{${lag(T)}}, \qquad \omega = ${nf(w)}\ \text{rad/s} \]`, f: [{ l: r`\(|G(j\omega)|\)`, a: K / l }, { l: r`\(\varphi\)`, a: f, u: "°" }], h: [r`\(e^{-jL\omega}\) hefur lengdina 1. Seinkun breytir ekki stærð bylgjunnar.`, r`Hornið er \(-L\omega = -${nf(L * w)}\) <b>radíanar</b>. Margfaldaðu með 57,3 til að fá gráður.`], sol: [r`\(|G| = \frac{${K}\cdot 1}{\sqrt{1 + ${nf((T * w) ** 2)}}} = ${nf(K / l)}\)`, r`Seinkun: \(-${nf(L * w)}\cdot 57{,}3^\circ = ${nf(-L * w * GR)}^\circ\)`, r`Sviginn: \(-\tan^{-1}(${nf(T * w)}) = ${nf(-atan(T * w))}^\circ\)`, r`\(\varphi = ${nf(f)}^\circ\)`] }; } },
      { id: "onnur", n: "Önnur gerð", make() { const a = P([1, 2]), b = P([0.4, 0.5, 1, 2]), K = P([1, 2, 4, 10]), w = P([0.5, 1.5, 2, 3]), re = 1 - a * w * w, im = b * w, l = Math.hypot(re, im), h = Math.atan2(im, re) * GR; return { t: "Passaðu fjórðunginn", s: r`\[ G(s) = \frac{${K}}{1 ${sg(b, "s")} ${sg(a, "s^2")}}, \qquad \omega = ${nf(w)}\ \text{rad/s} \]`, f: [{ l: "Raunhluti nefnara", a: re }, { l: "Þverhluti nefnara", a: im }, { l: r`\(|G(j\omega)|\)`, a: K / l }, { l: r`\(\varphi\)`, a: -h, u: "°" }], h: [r`\(s^2\) verður \(-\omega^2 = ${nf(-w * w)}\).`, re < 0 ? "Raunhlutinn er neikvæður. Bættu 180° við hornið sem reiknirinn gefur." : "Raunhlutinn er jákvæður, svo reiknirinn gefur rétt horn."], sol: [r`Raunhluti: \(1 - ${a === 1 ? "" : a + r`\cdot `}${nf(w * w)} = ${nf(re)}\). Þverhluti: \(${nf(b)}\cdot ${nf(w)} = ${nf(im)}\)`, r`Lengd: \(\sqrt{${nf(re * re)} + ${nf(im * im)}} = ${nf(l)}\), svo \(|G| = \frac{${K}}{${nf(l)}} = ${nf(K / l)}\)`, re < 0 ? r`Horn: \(\tan^{-1}\frac{${nf(im)}}{${nf(re)}} + 180^\circ = ${nf(atan(im / re))}^\circ + 180^\circ = ${nf(h)}^\circ\)` : r`Horn: \(\tan^{-1}\frac{${nf(im)}}{${nf(re)}} = ${nf(h)}^\circ\)`, r`\(\varphi = ${nf(-h)}^\circ\)`] }; } }
    ] },
    { t: "txt", h: r`<h2>Öll dæmin í 13.1.1</h2><p>Reiknaðu sjálf(ur) fyrst. Hér eru svörin til samanburðar, fasinn í radíönum eins og í heftinu.</p>
<div class="tbl"><table><tr><th></th><th>\(G(s)\)</th><th>\(|G(j\omega)|\)</th><th>\(\varphi(\omega)\)</th></tr>
<tr><td>a</td><td>\(\frac{4}{s}\)</td><td>\(\frac{4}{\omega}\)</td><td>\(-\frac{\pi}{2}\)</td></tr>
<tr><td>b</td><td>\(\frac{10}{s(1+3s)}\)</td><td>\(\frac{10}{\omega\sqrt{1+9\omega^2}}\)</td><td>\(-\frac{\pi}{2} - \tan^{-1}3\omega\)</td></tr>
<tr><td>c</td><td>\(\frac{e^{-3s}}{1+2s}\)</td><td>\(\frac{1}{\sqrt{1+4\omega^2}}\)</td><td>\(-3\omega - \tan^{-1}2\omega\)</td></tr>
<tr><td>d</td><td>\(\frac{e^{-2s}}{(1+3s)(5+s)}\)</td><td>\(\frac{1}{\sqrt{1+9\omega^2}\sqrt{25+\omega^2}}\)</td><td>\(-2\omega - \tan^{-1}3\omega - \tan^{-1}\frac{\omega}{5}\)</td></tr>
<tr><td>e</td><td>\(\frac{2}{1+0{,}4s+2s^2}\)</td><td>\(\frac{2}{\sqrt{(1-2\omega^2)^2+0{,}16\omega^2}}\)</td><td>sjá sýnidæmið að ofan</td></tr>
<tr><td>f</td><td>\(\frac{5}{s^2}\)</td><td>\(\frac{5}{\omega^2}\)</td><td>\(-\pi\)</td></tr>
<tr><td>g</td><td>\(4(1+2s)\)</td><td>\(4\sqrt{1+4\omega^2}\)</td><td>\(\tan^{-1}2\omega\)</td></tr></table></div>` }
  ]
};

/* ---------- lexía 3 ---------- */
const lDesibel = {
  id: "desibel", n: "Desíbel og log-ás", titill: "Desíbel: margföldun verður að samlagningu", inn: "Bode-rit eru teiknuð á sérstökum kvarða. Þegar þú skilur hann geturðu teiknað flókin kerfi með reglustiku.",
  blokkir: [
    { t: "txt", h: r`<h2>Hvað er log?</h2><p>\(\log_{10}\) spyr: „í hvaða veldi þarf að setja 10?“ \(\log 100 = 2\) því \(10^2 = 100\). \(\log 0{,}1 = -1\) því \(10^{-1} = 0{,}1\). \(\log 1 = 0\).</p>
<h2>Hvað er desíbel?</h2><p>Mögnun í [[desíbelum|Táknað dB. Sama eining og er notuð um hljóðstyrk.]] er</p>\[ M_{dB} = 20\log_{10}|G| \qquad\Longleftrightarrow\qquad |G| = 10^{M_{dB}/20} \]
<div class="tbl"><table><tr><th>\(|G|\)</th><td>0,01</td><td>0,1</td><td>0,5</td><td>0,707</td><td>1</td><td>2</td><td>10</td><td>100</td></tr><tr><th>dB</th><td>−40</td><td>−20</td><td>−6</td><td>−3</td><td>0</td><td>6</td><td>20</td><td>40</td></tr></table></div>
<p>0 dB þýðir <b>óbreytt</b> bylgja, ekki engin. Neikvæð dB þýða að bylgjan minnkar. Hver tíföldun bætir við 20 dB.</p>
<div class="ex"><b>Vasareiknirinn</b>Notaðu <b>log</b>, ekki <b>ln</b>. Prófun: 20 × log(10) á að gefa 20. Til baka: 10 <b>^</b> ( dB ÷ 20 ). Hafðu sviga um veldið.</div>
<h2>Af hverju þessi kvarði?</h2><p>Af því að \(\log(A\cdot B) = \log A + \log B\) og \(\log\frac{1}{B} = -\log B\). Þegar kerfi eru tengd í röð margfaldast yfirfærsluföllin. Í dB <b>leggjast þau saman</b>. Fasarnir leggjast líka saman. Það er öll hugmyndin á bak við Bode-rit.</p>
<h2>Log-ás og tíund</h2><p>Tíðniásinn er líka á log-kvarða. Jafn langt er frá 0,1 til 1 og frá 1 til 10. Eitt slíkt bil, tíföldun í tíðni, heitir [[tíund|Á ensku decade, skammstafað dec. Þess vegna er halli skrifaður dB/dec.]]. Fjöldi tíunda milli \(\omega_1\) og \(\omega_2\) er \(\log\frac{\omega_2}{\omega_1}\).</p>` },
    { t: "syni", n: "Tvö kerfi í röð", s: r`Magnari með \(|G_1| = 5\) er tengdur við síu með \(|G_2| = 0{,}2236\) á einni ákveðinni tíðni. Finndu heildarmögnunina í dB á tvo vegu.`,
      skref: [
        { h: "Leið 1: margfaldaðu fyrst", e: r`\(5\cdot 0{,}2236 = 1{,}118\) og \(20\log 1{,}118 = 0{,}97\) dB`, af: "Yfirfærsluföll í röð margfaldast." },
        { h: "Leið 2: breyttu hvoru um sig", e: r`\(20\log 5 = 13{,}98\) dB og \(20\log 0{,}2236 = -13{,}01\) dB`, af: "Tala minni en 1 gefur alltaf neikvæð desíbel." },
        { h: "Leggðu saman", e: r`\(13{,}98 + (-13{,}01) = 0{,}97\) dB`, af: "log af margfeldi er summa logra." }
      ], svar: r`Báðar leiðir gefa 0,97 dB. Á Bode-riti er leið 2 gerð með augunum: þú leggur saman tvo ferla.` },
    { t: "herma", n: "Desíbelstikan", s: "Dragðu sleðann og sjáðu hvað dB þýða fyrir bylgjuna sjálfa.", w: 640, h: 230, kyrr: true,
      breytur: [{ k: "d", n: "Mögnun í dB", min: -40, max: 12, step: 1, v: -20, u: "dB" }],
      teikna: p => { const m = 10 ** (p.d / 20), b = (a, y0, c, x0) => { let s = ""; for (let i = 0; i <= 90; i++) s += (i ? "L" : "M") + (x0 + i * 2.8).toFixed(1) + "," + (y0 - a * Math.sin(i / 90 * 4 * PI)).toFixed(1); return D.leid(s, { c, w: 2.8 }); }; return D.lina(30, 115, 290, 115, { c: "var(--grid)" }) + D.lina(350, 115, 610, 115, { c: "var(--grid)" }) + b(24, 115, "var(--acc)", 34) + b(24 * m, 115, "var(--l2)", 354) + D.txt(160, 215, "inn", { c: "var(--acc)", b: 1 }) + D.txt(480, 215, "út = " + nf(+m.toPrecision(3)) + " · inn", { c: "var(--l2)", b: 1 }); },
      maelar: p => [{ l: r`\(|G| = 10^{dB/20}\)`, v: 10 ** (p.d / 20) }],
      verkefni: [
        { q: "Láttu bylgjuna fara óbreytta í gegn.", ok: p => p.d === 0, ut: "0 dB er mögnunin 1." },
        { q: "Helmingaðu bylgjuna, eins nákvæmlega og sleðinn leyfir.", ok: p => p.d === -6, ut: r`\(20\log 0{,}5 = -6{,}02\) dB.` },
        { q: r`Finndu desíbelin sem svara til \(\frac{1}{\sqrt 2} = 0{,}707\).`, ok: p => p.d === -3, ut: r`\(-3{,}01\) dB. Þessi tala skilgreinir bandvídd í síðustu lexíunni.` }
      ] },
    { t: "spurn", q: "Mögnun kerfis er −60 dB. Hvað verður um bylgju með útslagið 5?", o: ["Hún verður 0,005", "Hún verður −300", "Hún snýst við", "Hún verður 0,3"], a: 0, ut: r`\(10^{-60/20} = 10^{-3} = 0{,}001\) og \(5\cdot 0{,}001 = 0{,}005\).`, ov: { 1: "Desíbel eru ekki margföldunarstuðull. Breyttu þeim fyrst í venjulega tölu.", 2: "Mínus í dB þýðir minna en 1, ekki öfugt formerki.", 3: r`Notaðu \(10^{dB/20}\), ekki deilingu.` } },
    { t: "leid", id: "db", n: "Frá G(s) að dB", make() {
      const K = P([2, 5, 10, 20, 50]), T = P([0.1, 0.5, 2, 4]), q = P([0.5, 1, 2, 3, 5]), w = q / T, l = rot(1 + q * q), m = K / l;
      return { t: "Mögnun í desíbelum", s: r`\[ G(s) = \frac{${K}}{${lag(T)}}, \qquad \omega = ${nf(w)}\ \text{rad/s} \]`,
        skref: [
          { q: "Hversu mörg dB er teljarinn einn og sér?", l: r`\(20\log ${K}\)`, a: dB(K), u: "dB", h: "Notaðu log-takkann, ekki ln.", ut: r`\(20\log ${K} = ${nf(dB(K))}\) dB.` },
          { q: "Hver er lengd nefnarans?", l: r`\(|1 + ${co(q, "j")}|\)`, a: l, h: r`\(\sqrt{1 + ${nf(q)}^2}\)`, ut: r`\(${nf(T)}\cdot ${nf(w)} = ${nf(q)}\), svo lengdin er \(${nf(l)}\).` },
          { q: "Hvaða framlag gefur nefnarinn í dB? Passaðu formerkið.", l: "Framlag", a: -dB(l), u: "dB", h: r`\(-20\log ${nf(l)}\)`, ut: r`\(-${nf(dB(l))}\) dB. Nefnari dregur alltaf frá þegar lengdin er stærri en 1.` },
          { q: "Hver er heildarmögnunin?", l: r`\(M_{dB}\)`, a: dB(m), abs: 0.1, u: "dB", h: "Leggðu saman.", ut: r`\(${nf(dB(K))} - ${nf(dB(l))} = ${nf(dB(m))}\) dB.` },
          { q: "Breyttu í venjulega mögnun til að prófa.", l: r`\(|G|\)`, a: m, h: r`\(10^{${nf(dB(m))}/20}\)`, ut: r`\(${nf(m)}\). Það er sama og \(\frac{${K}}{${nf(l)}}\).` }
        ], lok: r`\(${nf(dB(m))}\) dB, það er mögnunin ${nf(m)}.` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ M_{dB} = 20\log|G| \]\[ |G| = 10^{M_{dB}/20} \]<p>×10 er +20 dB, ×2 er +6 dB, ×0,707 er −3 dB.</p><p>Halli −20 dB/dec: mögnunin tífaldast niður við tíföldun tíðni.</p>\[ M(\omega_2) = M(\omega_1) + \text{halli}\cdot\log\frac{\omega_2}{\omega_1} \]`, gen: [
      { id: "tildb", n: "Í dB", make() { const m = P([0.02, 0.05, 0.25, 0.4, 3, 4, 8, 25, 50, 200]); return { t: "Breyttu í desíbel", s: r`Mögnunin er \(|G| = ${nf(m)}\).`, f: [{ l: "Mögnun", a: dB(m), u: "dB" }], h: ["Á að verða plús eða mínus? Skoðaðu hvort talan er stærri en 1.", r`\(20\log(${nf(m)})\)`], sol: [r`\(\log ${nf(m)} = ${nf(lg(m))}\)`, r`\(20\cdot(${nf(lg(m))}) = ${nf(dB(m))}\) dB`] }; } },
      { id: "fradb", n: "Úr dB", make() { const d = P([-46, -32, -26, -14, -8, -3, 4, 12, 15, 26, 34]), A = P([1, 2, 5, 10]), m = 10 ** (d / 20); return { t: "Breyttu úr desíbelum", s: r`Kerfi hefur mögnunina \(${nf(d)}\) dB á tiltekinni tíðni. Inntakið er bylgja með útslagið ${A}.`, f: [{ l: r`\(|G|\)`, a: m }, { l: "Útslag úttaks", a: A * m }], h: [r`\(|G| = 10^{${nf(d)}/20}\)`], sol: [r`\(\frac{${nf(d)}}{20} = ${nf(d / 20)}\)`, r`\(10^{${nf(d / 20)}} = ${nf(m)}\)`, r`Útslag: \(${A}\cdot ${nf(m)} = ${nf(A * m)}\)`] }; } },
      { id: "halli", n: "Halli á log-ás", make() { const h = P([-20, -40, -60]), w1 = P([0.5, 1, 2, 10]), q = P([2, 4, 5, 10, 100]), M1 = P([0, 6, 20, 30]), n = lg(q); return { t: "Fylgdu línunni", s: r`Bein lína á Bode-riti hefur hallann \(${nf(h)}\) dB/dec og er í \(${M1}\) dB við \(\omega = ${nf(w1)}\) rad/s. Hvar er hún við \(\omega = ${nf(w1 * q)}\) rad/s?`, f: [{ l: "Fjöldi tíunda", a: n }, { l: "Mögnun", a: M1 + h * n, abs: 0.15, u: "dB" }], h: [r`Fjöldi tíunda er \(\log\frac{\omega_2}{\omega_1} = \log ${q}\).`, "Margfaldaðu hallann með fjölda tíunda og leggðu við upphafsgildið."], sol: [r`\(\log\frac{${nf(w1 * q)}}{${nf(w1)}} = \log ${q} = ${nf(n)}\)`, r`\(${M1} + (${nf(h)})\cdot ${nf(n)} = ${nf(M1 + h * n)}\) dB`] }; } }
    ] }
  ]
};

/* ---------- lexía 4 ---------- */
const smatt = (q, o) => bode({ h1: 130, h2: 110, d0: -20, d1: 20, dd: 20, f0: -90, f1: 90, fd: 90, x0: -1, x1: 1, f: [ferill(q), ...(o && o.ad ? [adf(q)] : [])], ...(o || {}) });
const smMynd = (q, o, l) => D.mynd(640, 370, smatt(q, o), l);
const byggt = p => SAM(LK(p.K), ...(p.N ? [LI(p.N)] : []), ...(p.T ? [LT(p.T)] : []), ...(p.Tn ? [LN(p.Tn)] : []), ...(p.L ? [LS(p.L)] : []));
const lGrunn = {
  id: "grunneiningar", n: "Grunneiningar", titill: "Bode-rit sett saman úr kubbum", inn: "Öll yfirfærsluföll í námskeiðinu eru sett saman úr örfáum kubbum. Lærðu hvernig hver þeirra lítur út og leggðu þá svo saman.",
  blokkir: [
    { t: "txt", h: r`<h2>Hvað er Bode-rit?</h2><p>Tvö línurit með sama tíðniás. Það efra sýnir mögnun í dB og það neðra fasa. Báðir tíðniásar eru á log-kvarða. Heftið teiknar oft bæði í sömu mynd.</p>
<p>Við nálgum ferlana með [[aðfellum|Beinar línur sem ferillinn nálgast þegar tíðnin er mjög lág eða mjög há. Þú teiknar línurnar fyrst og mýkir svo hornið.]].</p>` },
    { t: "mynd", svg: smMynd(LK(5), {}, "Bode-rit af fasta"), l: r`<b>Fasti \(G = K\)</b> (hér \(K = 5\)). Lárétt lína í \(20\log K = 14\) dB. Fasinn er 0°. Fasti lyftir öllu ritinu en breytir engu um fasann.` },
    { t: "mynd", svg: smMynd(LI(1), {}, "Bode-rit af tegrara"), l: r`<b>Tegrari \(G = \frac{1}{s}\)</b>. \(|G| = \frac{1}{\omega}\), svo línan hallar \(-20\) dB/dec og fer í gegnum <b>0 dB við \(\omega = 1\)</b>. Fasinn er \(-90^\circ\) alls staðar. Fyrir \(G = s\) snýst allt við: \(+20\) dB/dec og \(+90^\circ\).` },
    { t: "mynd", svg: smMynd(LT(1), { ad: 1, x0: -2, x1: 2, d0: -40, d1: 20, f1: 0, f0: -90, fd: 45, lodr: [{ x: 1, l: "ω = 1/T" }] }, "Bode-rit af fyrstu gerð með aðfellum"), l: r`<b>Fyrsta gerð \(G = \frac{1}{1 + Ts}\)</b> (hér \(T = 1\) s). Blátt er rétti ferillinn, appelsínugult aðfellurnar. Ferillinn beygir við \(\omega = \frac{1}{T}\).` },
    { t: "syni", n: "Hvaðan koma aðfellurnar?", s: r`Leiddu út aðfellur \(G(s) = \frac{1}{1 + Ts}\) út frá \(|G(j\omega)| = \frac{1}{\sqrt{1 + (T\omega)^2}}\).`,
      skref: [
        { h: "Mjög lág tíðni", e: r`Ef \(T\omega \ll 1\) er \((T\omega)^2\) hverfandi og \(|G| \approx \frac{1}{\sqrt 1} = 1\), það er 0 dB.`, af: "Hægar breytingar komast óbreyttar í gegn." },
        { h: "Mjög há tíðni", e: r`Ef \(T\omega \gg 1\) er talan 1 hverfandi og \(|G| \approx \frac{1}{T\omega}\). Í dB: \(-20\log(T\omega)\).`, af: "Tíföldun á ω bætir −20 dB við. Hallinn er því −20 dB/dec." },
        { h: "Hvar mætast línurnar?", e: r`\(-20\log(T\omega) = 0\) þegar \(T\omega = 1\), svo \(\omega = \frac{1}{T}\).`, af: "Þetta heitir hornpunktur eða brottíðni. Í heftinu er það bandvídd fyrstu gerðar." },
        { h: "Skekkjan í horninu", e: r`Í \(\omega = \frac{1}{T}\) er rétta gildið \(\frac{1}{\sqrt 2}\), það er \(-3\) dB. Aðfellurnar sýna 0 dB.`, af: "Mesta skekkjan er 3 dB. Einni tvöföldun til hliðar er hún aðeins 1 dB." },
        { h: "Fasinn", e: r`\(\varphi = -\tan^{-1}(T\omega)\) er \(-5{,}7^\circ\) við \(\frac{0{,}1}{T}\), \(-45^\circ\) við \(\frac{1}{T}\) og \(-84{,}3^\circ\) við \(\frac{10}{T}\).`, af: "Við teiknum því 0° upp að 0,1/T, beina línu niður í −90° við 10/T og lárétt eftir það." }
      ], svar: r`Mögnun: lárétt að \(\frac{1}{T}\), svo \(-20\) dB/dec. Fasi: byrjar að falla einni tíund <b>fyrir</b> hornið og klárar einni tíund <b>eftir</b>. (Texti heftisins segir að lárétta fasaaðfellan nái að \(\frac{1}{\tau}\), en mynd 13.1 sýnir rétt: hún nær að \(\frac{0{,}1}{\tau}\).)` },
    { t: "mynd", svg: smMynd(LN(1), { ad: 1, x0: -2, x1: 2, d0: -20, d1: 40, f0: 0, f1: 90, fd: 45, lodr: [{ x: 1, l: "ω = 1/T" }] }, "Bode-rit af núlli"), l: r`<b>Núll \(G = 1 + Ts\)</b>. Spegilmynd fyrstu gerðar: beygir <b>upp</b> um \(+20\) dB/dec og fasinn fer í \(+90^\circ\).` },
    { t: "mynd", svg: smMynd(LS(1), { x0: -1, x1: 1, f0: -360, f1: 0, fd: 90, lodr: [{ x: 1, l: "ω = 1/L" }] }, "Bode-rit af seinkun"), l: r`<b>Seinkun \(G = e^{-Ls}\)</b> (hér \(L = 1\) s). Mögnunin er 0 dB alls staðar en fasinn fellur hraðar og hraðar: \(-57{,}3^\circ\) við \(\omega = \frac{1}{L}\). Þess vegna er seinkun hættuleg í stýrikerfum.` },
    { t: "txt", h: r`<h2>Kubbarnir á einum stað</h2><div class="tbl"><table><tr><th>Kubbur</th><th>Mögnun</th><th>Fasi</th></tr>
<tr><td>\(K\)</td><td>lárétt í \(20\log K\)</td><td>0°</td></tr>
<tr><td>\(\frac{1}{s}\)</td><td>−20 dB/dec, 0 dB í \(\omega = 1\)</td><td>−90°</td></tr>
<tr><td>\(s\)</td><td>+20 dB/dec, 0 dB í \(\omega = 1\)</td><td>+90°</td></tr>
<tr><td>\(\frac{1}{1+Ts}\)</td><td>0, svo −20 dB/dec eftir \(\frac{1}{T}\)</td><td>0° í −90°, −45° í \(\frac{1}{T}\)</td></tr>
<tr><td>\(1+Ts\)</td><td>0, svo +20 dB/dec eftir \(\frac{1}{T}\)</td><td>0° í +90°, +45° í \(\frac{1}{T}\)</td></tr>
<tr><td>önnur gerð</td><td>0, svo −40 dB/dec eftir \(\omega_n\)</td><td>0° í −180°, −90° í \(\omega_n\)</td></tr>
<tr><td>\(e^{-Ls}\)</td><td>0 dB</td><td>\(-57{,}3^\circ\cdot L\omega\)</td></tr></table></div>` },
    { t: "herma", n: "Byggðu Bode-rit lið fyrir lið", s: r`Bættu við kubbum með sleðunum. Núll á sleða þýðir að kubburinn er ekki með. Appelsínugulu strikin eru aðfellurnar.`, w: 640, h: HB, kyrr: true,
      breytur: [{ k: "K", n: r`Fasti \(K\)`, min: 1, max: 10, step: 1, v: 1 }, { k: "N", n: r`Fjöldi tegrara \(\frac{1}{s}\)`, min: 0, max: 2, step: 1, v: 0 }, { k: "T", n: r`Póll: \(T\) í \(\frac{1}{1 + Ts}\)`, min: 0, max: 5, step: 1, v: 0, u: "s" }, { k: "Tn", n: r`Núll: \(T_n\) í \(1 + T_n s\)`, min: 0, max: 3, step: 1, v: 0, u: "s" }, { k: "L", n: r`Seinkun \(L\)`, min: 0, max: 3, step: 1, v: 0, u: "s" }],
      teikna: p => { const q = byggt(p); return bode({ x0: -2, x1: 2, d0: -80, d1: 80, dd: 20, f0: -270, f1: 90, fd: 90, f: [ferill(q), adf(q)], lodr: [...(p.T ? [{ x: 1 / p.T, l: "1/T", v: p.Tn && p.T > p.Tn ? 1 : 0 }] : []), ...(p.Tn && p.Tn !== p.T ? [{ x: 1 / p.Tn, l: "1/T_n", c: "var(--l2)", v: p.Tn > p.T ? 1 : 0 }] : [])] }); },
      jafna: p => { const up = (p.K === 1 && (p.Tn || p.L) ? "" : nf(p.K)) + (p.Tn ? `(${lag(p.Tn)})` : "") + (p.L ? `e^{-${co(p.L, "s")}}` : ""), ni = (p.N ? (p.N === 2 ? "s^2" : "s") : "") + (p.T ? `(${lag(p.T)})` : ""); return r`\( G(s) = ${ni ? `\\frac{${up}}{${ni}}` : up} \)`; },
      maelar: p => { const q = byggt(p); return [{ l: r`Mögnun við \(\omega = 1\)`, v: q.db(1), u: "dB" }, { l: r`Fasi við \(\omega = 1\)`, v: q.fa(1), u: "°" }, { l: "Halli við háa tíðni", v: -20 * (p.N + (p.T ? 1 : 0) - (p.Tn ? 1 : 0)), u: "dB/dec" }]; },
      verkefni: [
        { q: r`Lyftu láréttri línu í 20 dB.`, ok: p => p.K === 10 && !p.N && !p.T && !p.Tn, ut: r`\(20\log 10 = 20\) dB.` },
        { q: r`Búðu til dæmi 13.1.1 (b): \(\frac{10}{s(1 + 3s)}\).`, ok: p => p.K === 10 && p.N === 1 && p.T === 3 && !p.Tn && !p.L, ut: r`Hallinn er \(-20\) dB/dec vegna tegrarans og verður \(-40\) dB/dec eftir \(\omega = \frac{1}{3}\).` },
        { q: "Bættu við núlli þannig að það þurrki pólinn alveg út.", ok: p => p.T > 0 && p.Tn === p.T, ut: r`\(\frac{1 + Ts}{1 + Ts} = 1\). Beygjan upp og beygjan niður eyða hvor annarri. Þetta er hugmynd sem kemur aftur í stýringum.` },
        { q: r`Láttu mögnunina vera flata en fasann fara niður fyrir \(-100^\circ\) við \(\omega = 1\).`, ok: p => !p.N && (p.T === p.Tn) && p.L * GR > 100, ut: "Aðeins seinkun getur þetta. Hún sést alls ekki á mögnunarritinu." }
      ] },
    { t: "spurn", q: r`Kerfi hefur pól í hornpunktinum \(\omega = 5\) rad/s. Hver er fasinn frá pólnum einum við \(\omega = 0{,}5\) rad/s?`, o: [r`um \(-6^\circ\)`, r`nákvæmlega \(0^\circ\)`, r`\(-45^\circ\)`, r`\(-90^\circ\)`], a: 0, ut: r`\(T = 0{,}2\) s og \(-\tan^{-1}(0{,}2\cdot 0{,}5) = -5{,}7^\circ\). Aðfellan segir 0°, svo skekkjan er um 6°.`, ov: { 1: "Það er gildi aðfellunnar. Rétti ferillinn er kominn aðeins af stað.", 2: r`\(-45^\circ\) er í horninu sjálfu, við \(\omega = 5\).`, 3: r`\(-90^\circ\) næst fyrst langt fyrir ofan hornið.` } },
    { t: "leid", id: "kubb", n: "Taktu ritið í sundur", make() {
      const K = P([2, 5, 10, 20]), T = P([0.2, 0.5, 2, 5]), q = P([4, 10, 20]), w = q / T, q0 = SAM(LK(K), LT(T));
      return { t: "Aðfellur fyrstu gerðar", s: r`\[ G(s) = \frac{${K}}{${lag(T)}} \]`,
        skref: [
          { q: "Hvar er lárétta aðfellan?", l: r`\(20\log K\)`, a: dB(K), u: "dB", h: r`\(20\log ${K}\)`, ut: r`\(${nf(dB(K))}\) dB.` },
          { q: "Við hvaða tíðni beygir ferillinn?", l: r`\(\omega\)`, a: 1 / T, u: "rad/s", h: r`\(\frac{1}{T}\)`, ut: r`\(\frac{1}{${nf(T)}} = ${nf(1 / T)}\) rad/s.` },
          { q: "Hver er rétta mögnunin (ekki aðfellan) nákvæmlega þar?", l: "Mögnun", a: dB(K) - 3.0103, abs: 0.1, u: "dB", h: "Ferillinn er 3 dB undir horninu.", ut: r`\(${nf(dB(K))} - 3 = ${nf(dB(K) - 3.0103)}\) dB.` },
          { q: r`Hvað sýnir aðfellan við \(\omega = ${nf(w)}\) rad/s?`, l: "Aðfella", a: dB(K / q), abs: 0.15, u: "dB", h: [r`Fjöldi tíunda frá horninu: \(\log\frac{${nf(w)}}{${nf(1 / T)}} = \log ${q} = ${nf(lg(q))}\).`, r`\(${nf(dB(K))} - 20\cdot ${nf(lg(q))}\)`], ut: r`\(${nf(dB(K / q))}\) dB.` },
          { q: "Hver er fasinn þar, nákvæmlega?", l: r`\(\varphi\)`, a: -atan(q), u: "°", h: r`\(-\tan^{-1}(${nf(T)}\cdot ${nf(w)})\)`, ut: r`\(-\tan^{-1}(${q}) = ${nf(-atan(q))}^\circ\).` }
        ], lok: `Hér er ritið með aðfellunum.${bMynd({ x0: -2, x1: 3, d0: -60, d1: 40, f0: -90, f1: 0, f: [ferill(q0), adf(q0)], lodr: [{ x: 1 / T, l: "1/T" }] })}` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Hornpunktur: \(\omega = \frac{1}{T}\)</p><p>Póll: −20 dB/dec og −90°.</p><p>Núll: +20 dB/dec og +90°.</p><p>Tegrari: −20 dB/dec og −90° <b>alls staðar</b>.</p><p>Fyrst þarftu formið \(1 + Ts\). Dæmi: \(\frac{8}{4 + 2s} = \frac{2}{1 + 0{,}5s}\).</p>`, gen: [
      { id: "horn", n: "Hornpunktar", make() { const a = P([2, 4, 5]), b = P([0.5, 1, 2, 10]), c = P([1, 4, 10]), d = P([0.1, 0.5]), K = P([10, 20, 40, 100]), w1 = a / b, w2 = c / d, K0 = K / a / c; return { t: "Settu á rétt form", s: r`\[ G(s) = \frac{${K}}{(${a} ${sg(b, "s")})(${c} ${sg(d, "s")})} \] Hvar beygir mögnunarritið og í hvaða hæð byrjar það?`, f: [{ l: "Lægri hornpunktur", a: Math.min(w1, w2), u: "rad/s" }, { l: "Hærri hornpunktur", a: Math.max(w1, w2), u: "rad/s" }, { l: "Mögnun við lága tíðni", a: dB(K0), abs: 0.1, u: "dB" }], h: [r`Taktu ${a} út fyrir fyrri svigann: \(${a}(1 ${sg(b / a, "s")})\).`, r`Settu \(s = 0\) til að fá fastann: \(\frac{${K}}{${a}\cdot ${c}}\).`], sol: [r`\(G(s) = \frac{${nf(K0)}}{(1 ${sg(b / a, "s")})(1 ${sg(d / c, "s")})}\)`, r`Hornpunktar: \(\frac{1}{${nf(b / a)}} = ${nf(w1)}\) og \(\frac{1}{${nf(d / c)}} = ${nf(w2)}\) rad/s`, r`\(20\log ${nf(K0)} = ${nf(dB(K0))}\) dB`] }; } },
      { id: "thekkja", n: "Þekktu kubbinn", make() { const T = P([0.2, 0.5, 2]), i = R(0, 4), nofn = ["Fasti", "Tegrari", "Fyrsta gerð (póll)", "Núll (1 + Ts)", "Seinkun"], q = [LK(P([3, 8])), LI(1), LT(T), LN(T), LS(P([0.2, 0.5, 1]))][i]; return { t: "Hvaða kubbur er þetta?", s: r`Skoðaðu bæði ritin. Við \(\omega = 1\) rad/s er mögnunin \(${nf(+q.db(1).toFixed(1))}\) dB og fasinn \(${nf(+q.fa(1).toFixed(1))}^\circ\).`, mynd: bMynd({ x0: -2, x1: 2, d0: -40, d1: 40, f0: -180, f1: 90, fd: 90, f: [ferill(q)] }), mc: { q: "Veldu réttan kubb.", o: nofn, a: i, fast: 1 }, h: ["Er mögnunin flöt, hallandi alls staðar, eða beygir hún?", "Ef mögnunin er flöt skaltu skoða fasann."], sol: [["Flöt mögnun og fasinn 0°.", "Mögnunin hallar −20 dB/dec alls staðar og fer í gegnum 0 dB við 1 rad/s. Fasinn er fastur í −90°.", `Flöt fyrst, beygir niður við ${nf(1 / T)} rad/s. Fasinn fer úr 0° í −90°.`, `Flöt fyrst, beygir upp við ${nf(1 / T)} rad/s. Fasinn fer úr 0° í +90°.`, "Mögnunin er flöt í 0 dB en fasinn fellur sífellt hraðar."][i]] }; } },
      { id: "leggja", n: "Leggja saman", make() { const K = P([2, 5, 10]), T = P([0.5, 1, 2]), w = P([0.5, 1, 2, 5]), a = dB(K), b = -dB(w), c = LT(T).db(w), f = -90 - atan(w * T); return { t: "Leggðu saman þrjá kubba", s: r`\[ G(s) = ${K}\cdot\frac{1}{s}\cdot\frac{1}{${lag(T)}}, \qquad \omega = ${nf(w)}\ \text{rad/s} \] Finndu framlag hvers kubbs og summuna.`, f: [{ l: "Fastinn", a, abs: 0.05, u: "dB" }, { l: "Tegrarinn", a: b, abs: 0.05, u: "dB" }, { l: "Fyrsta gerð", a: c, abs: 0.05, u: "dB" }, { l: "Heildarmögnun", a: a + b + c, abs: 0.15, u: "dB" }, { l: "Heildarfasi", a: f, u: "°" }], h: [r`Tegrari: \(-20\log\omega\). Fyrsta gerð: \(-20\log\sqrt{1 + (T\omega)^2}\).`, r`\(T\omega = ${nf(w * T)}\)`], sol: [r`\(20\log ${K} = ${nf(a)}\) dB`, r`\(-20\log ${nf(w)} = ${nf(b)}\) dB`, r`\(-20\log\sqrt{1 + ${nf((w * T) ** 2)}} = ${nf(c)}\) dB`, r`Summa: \(${nf(a + b + c)}\) dB`, r`Fasi: \(0 - 90^\circ - \tan^{-1}(${nf(w * T)}) = ${nf(f)}^\circ\)`] }; } }
    ] }
  ]
};

/* ---------- lexía 5 ---------- */
const wB2 = (x, w) => w * rot(1 - 2 * x * x + rot(2 - 4 * x * x + 4 * x ** 4));
const lTopp = {
  id: "onnur-gerd-topp", n: "Önnur gerð og toppur", titill: "Önnur gerð: þegar kerfið tekur undir", inn: "Ýttu á rólu á réttum takti og hún fer hátt. Kerfi af annarri gerð með litla dempun gerir það sama við náttúrulegu tíðnina sína.",
  blokkir: [
    { t: "txt", h: r`<h2>Mögnun og fasi</h2><p>Deildu staðalforminu uppi og niðri með \(\omega_n^2\), settu \(s = j\omega\) og skrifaðu \(u = \frac{\omega}{\omega_n}\):</p>
\[ G(j\omega) = \frac{K}{1 - u^2 + j\,2\xi u} \qquad |G(j\omega)| = \frac{K}{\sqrt{(1 - u^2)^2 + (2\xi u)^2}} \]
\[ \varphi(\omega) = -\tan^{-1}\!\left(\frac{2\xi u}{1 - u^2}\right) \quad\text{(dragðu 180° frá ef } u > 1) \]
<h2>Þrír staðir sem þú reiknar alltaf</h2><div class="tbl"><table><tr><th>Tíðni</th><th>Mögnun</th><th>Fasi</th></tr>
<tr><td>mjög lág, \(u \to 0\)</td><td>\(K\)</td><td>0°</td></tr>
<tr><td>\(\omega = \omega_n\), \(u = 1\)</td><td>\(\frac{K}{2\xi}\)</td><td>−90°</td></tr>
<tr><td>mjög há</td><td>\(\frac{K}{u^2}\), halli −40 dB/dec</td><td>−180°</td></tr></table></div>
<h2>Toppurinn</h2><p>Ef \(\xi < \frac{1}{\sqrt 2} = 0{,}707\) er toppur í mögnuninni. Hann er aðeins <b>neðan við</b> \(\omega_n\) (jöfnur 13.15 og 13.16):</p>
\[ \omega_r = \omega_n\sqrt{1 - 2\xi^2} \qquad\qquad M_r = \frac{K}{2\xi\sqrt{1 - \xi^2}} \]
<p>Ruglaðu ekki \(M_r\) (toppur yfir tíðni) saman við \(M_p\) (yfirskot yfir tíma). Þau eiga sér sömu orsök, litla dempun, en eru ekki sama talan.</p>` },
    { t: "mynd", svg: bMynd({ x0: -1, x1: 1, d0: -40, d1: 20, f: [ferill(L2(0.1, 1)), ferill(L2(0.4, 1)), ferill(L2(1, 1))] }, "Bode-rit annarrar gerðar fyrir þrjú dempunarhlutföll"), l: r`\(\omega_n = 1\) rad/s og \(K = 1\). Blátt: \(\xi = 0{,}1\). Appelsínugult: \(\xi = 0{,}4\). Grænt: \(\xi = 1\). Allir ferlarnir fara í gegnum \(-90^\circ\) við \(\omega_n\).` },
    { t: "herma", n: "Finndu eigintíðnina", s: r`Massi í gormi og dempara, hristur í gegnum gorminn (sama kerfi og í könnun 2026, sp. 1). Hér er \(\omega_n = 2\) rad/s og sveiflan sýnd eftir að jafnvægi er náð.`, w: 640, h: 165,
      breytur: [{ k: "w", n: r`Tíðni \(\omega\)`, min: 0.2, max: 6, step: 0.05, v: 0.6, u: "rad/s" }, { k: "x", n: r`Dempunarhlutfall \(\xi\)`, min: 0.2, max: 1, step: 0.05, v: 0.2 }],
      tmax: 20, sek: 14, ferlar: [{ l: "inntak u" }, { l: "úttak y" }],
      svorun: p => { const q = L2(p.x, 2), m = 10 ** (q.db(p.w) / 20), f = q.fa(p.w) / GR; return t => [Math.cos(p.w * t), m * Math.cos(p.w * t + f)]; },
      teikna: (p, t, v) => plata(v[0], v[1], { m: 1 }), graf: () => ({ ymin: -3, ymax: 3, yl: "færsla" }),
      maelar: p => { const q = L2(p.x, 2); return [{ l: "Mögnun", v: 10 ** (q.db(p.w) / 20) }, { l: "Fasi", v: q.fa(p.w), u: "°" }]; },
      verkefni: [
        { q: r`Láttu \(\xi = 0{,}2\) og finndu tíðnina sem gefur stærsta sveiflu.`, ok: p => p.x === 0.2 && Math.abs(p.w - 1.92) < 0.06, ut: r`\(\omega_r = 2\sqrt{1 - 2\cdot 0{,}04} = 1{,}92\) rad/s og \(M_r = \frac{1}{0{,}4\cdot 0{,}98} = 2{,}55\).` },
        { q: "Stilltu á tíðnina þar sem massinn er nákvæmlega fjórðungi úr sveiflu (90°) á eftir.", ok: p => Math.abs(p.w - 2) < 1e-9, ut: r`Það er alltaf \(\omega = \omega_n\), sama hver dempunin er.` },
        { q: "Hristu svo hratt að massinn hreyfist minna en 15% og í öfuga átt við höndina (fasi undir −150°).", ok: p => { const q = L2(p.x, 2); return 10 ** (q.db(p.w) / 20) < 0.15 && q.fa(p.w) < -150; }, ut: "Massinn nær ekki að fylgja. Svona virkar titringsdeyfing: hafðu náttúrulegu tíðnina langt undir tíðni titringsins." }
      ] },
    { t: "syni", n: "Toppur á dæmi 13.1.1 (e)", s: r`\[ G(s) = \frac{2}{1 + 0{,}4s + 2s^2} \] Hvar er toppurinn og hversu hár er hann?`,
      skref: [
        { h: "Komdu á staðalform", e: r`Deildu með 2 uppi og niðri: \[ G(s) = \frac{1}{s^2 + 0{,}2s + 0{,}5} \]`, af: "Við viljum 1 fyrir framan s², eins og í tímasvörun." },
        { h: "ωₙ, ξ og K", e: r`\(\omega_n = \sqrt{0{,}5} = 0{,}707\) rad/s. <br>\(\xi = \frac{0{,}2}{2\cdot 0{,}707} = 0{,}141\). <br>\(K = \frac{1}{0{,}5} = 2\).`, af: "Sömu þrír samanburðirnir og alltaf. G(0) = 2/1 staðfestir K." },
        { h: "Er toppur?", e: r`\(0{,}141 < 0{,}707\), svo já.`, af: "Annars væri 1 − 2ξ² neikvætt undir rótinni." },
        { h: "Staðsetning", e: r`\(\omega_r = 0{,}707\sqrt{1 - 2\cdot 0{,}141^2} = 0{,}707\cdot\sqrt{0{,}96} = 0{,}693\) rad/s`, af: "Fyrst ξ² = 0,02, svo 1 − 0,04 = 0,96, svo rótin." },
        { h: "Hæð", e: r`\(M_r = \frac{2}{2\cdot 0{,}141\cdot\sqrt{1 - 0{,}02}} = \frac{2}{0{,}283\cdot 0{,}990} = 7{,}14\), það er \(20\log 7{,}14 = 17{,}1\) dB`, af: "Bylgja á þessari tíðni kemur sjöfalt stærri út." },
        { h: "Nálgunin sem heftið notar við riss", e: r`Settu toppinn í \(\omega_n\) með hæðina \(\frac{K}{2\xi} = \frac{2}{0{,}283} = 7{,}07\), það er 17,0 dB.`, af: "Munurinn sést ekki á rissi þegar ξ er lítið." }
      ], svar: r`Toppurinn er 7,14 (17,1 dB) við 0,693 rad/s.${bMynd({ x0: -2, x1: 1, d0: -40, d1: 40, f: [ferill(SAM(LK(2), L2(0.2 / 2 / rot(0.5), rot(0.5)))), adf(SAM(LK(2), L2(0.2 / 2 / rot(0.5), rot(0.5))))], dp: [{ x: 0.693, y: 17.1, l: "17,1 dB" }], lodr: [{ x: rot(0.5) }] })}` },
    { t: "txt", h: r`<h2>Aðfellur annarrar gerðar</h2><ul><li>Mögnun: lárétt í \(20\log K\) að \(\omega_n\), svo \(-40\) dB/dec. Bættu toppnum við í \(\omega_n\) ef \(\xi < 0{,}707\).</li><li>Fasi: 0° að \(\omega_n\cdot 10^{-\xi}\), \(-180^\circ\) frá \(\omega_n\cdot 10^{\xi}\) og bein lína á milli. Hún fer í gegnum \(-90^\circ\) í \(\omega_n\).</li></ul><p>Lítið \(\xi\) gerir fasafallið bratt. Fyrir \(\xi = 0{,}2\) og \(\omega_n = 10\) nær hallandi línan frá \(10\cdot 10^{-0{,}2} = 6{,}3\) til \(10\cdot 10^{0{,}2} = 15{,}8\) rad/s.</p>` },
    { t: "spurn", q: r`Kerfi hefur \(\xi = 0{,}8\). Hvar er toppurinn í mögnunarritinu?`, o: ["Það er enginn toppur", r`Í \(\omega_n\)`, r`Rétt neðan við \(\omega_n\)`], a: 0, ut: r`\(0{,}8 > 0{,}707\), svo mögnunin fellur alla leið. Samt er örlítið yfirskot í þrepasvöruninni (1,5%), því þar eru mörkin \(\xi = 1\).`, ov: { 1: r`Prófaðu að reikna \(1 - 2\xi^2 = 1 - 1{,}28\). Er hægt að taka rótina?`, 2: r`Það á við þegar \(\xi < 0{,}707\).` } },
    { t: "leid", id: "topp", n: "Reiknaðu toppinn", make() {
      const w = P([2, 4, 5, 10]), x = P([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), K = P([1, 2, 5]), b = +(2 * x * w).toFixed(6), Mr = K / (2 * x * rot(1 - x * x)), wr = w * rot(1 - 2 * x * x), q = SAM(LK(K), L2(x, w));
      return { t: "Hvar hristist kerfið mest?", s: r`\[ G(s) = \frac{${nf(K * w * w)}}{${pol2(1, b, w * w)}} \]`,
        skref: [
          { q: "Náttúruleg tíðni?", l: r`\(\omega_n\)`, a: w, u: "rad/s", h: r`\(\sqrt{${w * w}}\)`, ut: r`\(${w}\) rad/s.` },
          { q: "Dempunarhlutfall?", l: r`\(\xi\)`, a: x, h: r`\(\frac{${nf(b)}}{2\cdot ${w}}\)`, ut: r`\(${nf(x)}\). Það er minna en 0,707, svo toppur er til staðar.` },
          { q: r`Hver er mögnunin við \(\omega = \omega_n\)?`, l: r`\(|G(j\omega_n)|\)`, a: K / 2 / x, h: [r`\(K = \frac{${nf(K * w * w)}}{${w * w}} = ${K}\)`, r`\(\frac{K}{2\xi}\)`], ut: r`\(\frac{${K}}{2\cdot ${nf(x)}} = ${nf(K / 2 / x)}\).` },
          { q: "Hvar er toppurinn nákvæmlega?", l: r`\(\omega_r\)`, a: wr, u: "rad/s", tol: 0.01, h: r`\(${w}\sqrt{1 - 2\cdot ${nf(x)}^2} = ${w}\sqrt{${nf(1 - 2 * x * x)}}\)`, ut: r`\(\omega_r = ${nf(wr)}\) rad/s.` },
          { q: "Hversu hár er hann?", l: r`\(M_r\)`, a: Mr, tol: 0.015, h: r`\(\frac{${K}}{2\cdot ${nf(x)}\cdot\sqrt{1 - ${nf(x * x)}}}\)`, ut: r`\(M_r = ${nf(Mr)}\).` },
          { q: "Hvað er það í dB?", l: r`\(M_r\)`, a: dB(Mr), abs: 0.15, u: "dB", h: r`\(20\log ${nf(Mr)}\)`, ut: r`\(${nf(dB(Mr))}\) dB.` }
        ], lok: bMynd({ x0: -1, x1: 2, d0: -60, d1: 40, f: [ferill(q), adf(q)], dp: [{ x: wr, y: dB(Mr), l: "toppur" }] }) };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ |G(j\omega_n)| = \frac{K}{2\xi} \]\[ \omega_r = \omega_n\sqrt{1 - 2\xi^2} \]\[ M_r = \frac{K}{2\xi\sqrt{1 - \xi^2}} \]<p>Toppur aðeins ef \(\xi < 0{,}707\).</p><p>Fasi í \(\omega_n\): −90°.</p>`, gen: [
      { id: "toppur", n: "Toppur", make() { const w = P([1, 3, 5, 20, 50]), x = P([0.05, 0.1, 0.15, 0.25, 0.35, 0.45, 0.6]), K = P([0.5, 1, 4, 10]), Mr = K / (2 * x * rot(1 - x * x)); return { t: "Hæð og staður topps", s: r`Kerfi hefur \(\omega_n = ${w}\) rad/s, \(\xi = ${nf(x)}\) og \(K = ${nf(K)}\).`, f: [{ l: r`\(\omega_r\)`, a: w * rot(1 - 2 * x * x), u: "rad/s", tol: 0.01 }, { l: r`\(M_r\)`, a: Mr, tol: 0.015 }, { l: r`\(M_r\)`, a: dB(Mr), abs: 0.2, u: "dB" }], h: [r`\(1 - 2\xi^2 = ${nf(1 - 2 * x * x)}\)`, r`\(\sqrt{1 - \xi^2} = ${nf(rot(1 - x * x))}\)`], sol: [r`\(\omega_r = ${w}\sqrt{${nf(1 - 2 * x * x)}} = ${nf(w * rot(1 - 2 * x * x))}\) rad/s`, r`\(M_r = \frac{${nf(K)}}{2\cdot ${nf(x)}\cdot ${nf(rot(1 - x * x))}} = ${nf(Mr)}\)`, r`\(20\log ${nf(Mr)} = ${nf(dB(Mr))}\) dB`] }; } },
      { id: "punktur", n: "Einn punktur", make() { const w = P([2, 5, 10]), x = P([0.1, 0.2, 0.5, 0.8]), u = P([0.5, 0.8, 1.5, 2, 3]), K = P([1, 2, 5]), re = 1 - u * u, im = 2 * x * u, l = Math.hypot(re, im), h = Math.atan2(im, re) * GR; return { t: "Mögnun og fasi á gefinni tíðni", s: r`Kerfi með \(\omega_n = ${w}\) rad/s, \(\xi = ${nf(x)}\) og \(K = ${K}\) er hrist með \(\omega = ${nf(u * w)}\) rad/s.`, f: [{ l: r`\(u = \frac{\omega}{\omega_n}\)`, a: u }, { l: r`\(|G(j\omega)|\)`, a: K / l }, { l: r`\(\varphi\)`, a: -h, u: "°" }], h: [r`Nefnarinn er \((1 - u^2) + j2\xi u = ${nf(re)} + ${co(im, "j")}\).`, re < 0 ? "Raunhlutinn er neikvæður. Hornið er meira en 90°." : "Raunhlutinn er jákvæður."], sol: [r`\(u = \frac{${nf(u * w)}}{${w}} = ${nf(u)}\)`, r`Lengd nefnara: \(\sqrt{(${nf(re)})^2 + ${nf(im)}^2} = ${nf(l)}\)`, r`\(|G| = \frac{${K}}{${nf(l)}} = ${nf(K / l)}\)`, r`\(\varphi = -(${nf(atan(im / re))}^\circ${re < 0 ? r` + 180^\circ` : ""}) = ${nf(-h)}^\circ\)`] }; } }
    ] }
  ]
};

/* ---------- lexía 6 ---------- */
const g13 = SAM(LK(10), LI(1), LT(3)), LAUS = [SAM(LK(10), LT(0.5)), SAM(LK(100), L2(0.7, 10))];
const lTeikna = {
  id: "teikna", n: "Teikna með aðfellum", titill: "Teiknaðu Bode-rit með reglustiku", inn: "Fimm skref, alltaf í sömu röð. Þú þarft log-blað, reglustiku og vasareikni.",
  blokkir: [
    { t: "txt", h: r`<h2>Uppskriftin</h2><ol>
<li><b>Rétt form.</b> Skrifaðu hvern sviga sem \(1 + Ts\) og safnaðu tölunum saman í einn fasta \(K\).</li>
<li><b>Hornpunktar.</b> Reiknaðu \(\frac{1}{T}\) fyrir hvern sviga og raðaðu þeim frá lægsta til hæsta.</li>
<li><b>Byrjunin.</b> Lengst til vinstri sjást bara \(K\) og tegrararnir. Án tegrara: lárétt í \(20\log K\). Með einum tegrara: halli \(-20\) dB/dec í gegnum punktinn \(\omega = 1\), \(20\log K\).</li>
<li><b>Farðu til hægri.</b> Í hverjum hornpunkti breytist hallinn: póll \(-20\), núll \(+20\), önnur gerð \(-40\) dB/dec.</li>
<li><b>Fasinn.</b> Hver póll og hvert núll breytir fasanum á tveimur tíundum í kringum hornið. Reiknaðu nokkra punkta með \(\tan^{-1}\) til að vera viss.</li></ol>
<div class="ath"><b>Prófun í lokin</b>Ef nefnarinn er af gerð \(q\) og teljarinn af gerð \(p\) endar hallinn í \(-20(q - p)\) dB/dec og fasinn í \(-90^\circ(q - p)\). Þetta gildir þegar allar rætur eru vinstra megin og engin seinkun er í kerfinu.</div>` },
    { t: "syni", n: "Tegrari og póll", s: r`Teiknaðu Bode-rit fyrir dæmi 13.1.1 (b): \[ G(s) = \frac{10}{s\,(1 + 3s)} \]`, mynd: bMynd({ x0: -2, x1: 1, d0: -40, d1: 80, f: [] }, "Tómt Bode-rit"),
      skref: [
        { h: "Formið er í lagi", e: r`Þættirnir eru \(10\), \(\frac{1}{s}\) og \(\frac{1}{1 + 3s}\).`, af: "Sviginn hefur þegar 1 sem fastan lið." },
        { h: "Hornpunktur", e: r`\(\omega = \frac{1}{3} = 0{,}333\) rad/s`, af: "Einn svigi, einn hornpunktur.", mynd: bMynd({ x0: -2, x1: 1, d0: -40, d1: 80, f: [], lodr: [{ x: 1 / 3, l: "1/3" }] }) },
        { h: "Byrjunin", e: r`\(20\log 10 = 20\) dB. Línan fer í gegnum 20 dB við \(\omega = 1\) með hallanum \(-20\) dB/dec. Við \(\omega = 0{,}01\), tveimur tíundum fyrr, er hún í \(20 + 2\cdot 20 = 60\) dB.`, af: "Tveir punktar duga til að draga línu. Punkturinn við ω = 1 er á framlengingu línunnar ef hornið er vinstra megin við hann.", mynd: bMynd({ x0: -2, x1: 1, d0: -40, d1: 80, f: [{ db: w => w <= 1 ? 20 - 20 * lg(w) : NaN, fa: () => NaN, c: "var(--l2)", dash: "7 5", w: 2 }], lodr: [{ x: 1 / 3, l: "1/3" }], dp: [{ x: 1, y: 20, l: "20 dB" }, { x: 0.01, y: 60, l: "60 dB", dy: 20 }] }) },
        { h: "Beygðu í horninu", e: r`Við \(\omega = \frac{1}{3}\) er línan í \(20 - 20\log 0{,}333 = 29{,}5\) dB. Eftir það er hallinn \(-20 - 20 = -40\) dB/dec.`, af: "Póllinn bætir −20 dB/dec við það sem fyrir er.", mynd: bMynd({ x0: -2, x1: 1, d0: -40, d1: 80, f: [adf(g13, { af: 0, fa: () => NaN })], lodr: [{ x: 1 / 3, l: "1/3" }], dp: [{ x: 1 / 3, y: 29.54, l: "29,5 dB" }] }) },
        { h: "Mýktu hornið", e: r`Rétti ferillinn er 3 dB undir horninu: \(29{,}5 - 3 = 26{,}5\) dB.`, af: "Teiknaðu mjúka línu sem snertir aðfellurnar langt frá horninu." },
        { h: "Fasinn", e: r`\(\varphi = -90^\circ - \tan^{-1}(3\omega)\). Punktar: \(\omega = 0{,}033\) gefur \(-95{,}7^\circ\), \(\omega = 0{,}333\) gefur \(-135^\circ\) og \(\omega = 3{,}33\) gefur \(-174{,}3^\circ\).`, af: "Tegrarinn gefur −90° alls staðar. Póllinn bætir allt að −90° við.", mynd: bMynd({ x0: -2, x1: 1, d0: -40, d1: 80, f: [ferill(g13), adf(g13)], lodr: [{ x: 1 / 3, l: "1/3" }], fp: [{ x: 1 / 3, y: -135, l: "−135°" }], dp: [{ x: 1 / 3, y: 26.53, l: "26,5 dB" }] }) },
        { h: "Prófaðu endann", e: r`\(q = 2\) og \(p = 0\): halli \(-40\) dB/dec og fasi \(-180^\circ\).`, af: "Stemmir við myndina." }
      ], svar: r`Reiknuð prófun við \(\omega = 1\): \(\frac{10}{1\cdot\sqrt{10}} = 3{,}16\), það er 10,0 dB. Aðfellan gefur \(29{,}5 - 40\log 3 = 10{,}5\) dB.` },
    { t: "herma", n: "Leggðu aðfelluna sjálf(ur)", s: r`Stilltu brotnu línuna þannig að hún passi við kerfið í verkefninu. Reiknaðu fyrst á blaði. Rétti ferillinn birtist þegar aðfellan er rétt.`, w: 640, h: 310, kyrr: true,
      breytur: [{ k: "d", n: "Hæð láréttu línunnar", min: -20, max: 60, step: 2, v: 0, u: "dB" }, { k: "w", n: "Hornpunktur", min: 1, max: 20, step: 1, v: 5, u: "rad/s" }, { k: "h", n: "Halli eftir horn", min: -60, max: 20, step: 20, v: 0, u: "dB/dec" }],
      teikna: p => { const i = p.d === 20 && p.w === 2 && p.h === -20 ? 0 : p.d === 40 && p.w === 10 && p.h === -40 ? 1 : -1; return bode({ adeins: "db", x0: -1, x1: 3, d0: -60, d1: 60, f: [{ db: w => p.d + (w > p.w ? p.h * lg(w / p.w) : 0), c: "var(--l2)", dash: "7 5" }, ...(i >= 0 ? [ferill(LAUS[i], { c: "var(--acc)" })] : [])], lodr: [{ x: p.w, l: "horn" }] }); },
      maelar: p => [{ l: "Hæð", v: p.d, u: "dB" }, { l: r`Það er mögnunin`, v: 10 ** (p.d / 20) }],
      verkefni: [
        { q: r`\(G(s) = \frac{10}{1 + 0{,}5s}\)`, ok: p => p.d === 20 && p.w === 2 && p.h === -20, ut: r`\(20\log 10 = 20\) dB, hornið er í \(\frac{1}{0{,}5} = 2\) rad/s og einn póll gefur \(-20\) dB/dec.` },
        { q: r`\(G(s) = \frac{10\,000}{s^2 + 14s + 100}\)`, ok: p => p.d === 40 && p.w === 10 && p.h === -40, ut: r`\(K = \frac{10\,000}{100} = 100\), það er 40 dB. \(\omega_n = \sqrt{100} = 10\) rad/s og önnur gerð gefur \(-40\) dB/dec. \(\xi = 0{,}7\), svo toppurinn sést varla.` }
      ] },
    { t: "spurn", q: r`Hver er hallinn á milli hornpunktanna í \(G(s) = \frac{5(1 + s)}{s\,(1 + 0{,}1s)}\), það er milli \(\omega = 1\) og \(\omega = 10\)?`, o: ["0 dB/dec", "−20 dB/dec", "+20 dB/dec", "−40 dB/dec"], a: 0, ut: r`Tegrarinn gefur \(-20\) og núllið í \(\omega = 1\) bætir \(+20\) við. Póllinn tekur fyrst við í \(\omega = 10\).`, ov: { 1: r`Það er hallinn <i>fyrir</i> \(\omega = 1\). Hvað gerir núllið?`, 2: "Þú gleymdir tegraranum, sem hallar −20 alls staðar.", 3: "Póllinn í 10 rad/s er ekki enn kominn til sögunnar." } },
    { t: "leid", id: "tveir", n: "Teiknaðu tvo póla", make() {
      const a = P([0.5, 1, 2]), k = P([10, 20]), b = a * k, K = P([2, 5, 10, 20]), T1 = 1 / a, T2 = 1 / b, q = SAM(LK(K), LT(T1), LT(T2)), nv = K * a * b;
      return { t: "Skref fyrir skref", s: r`\[ G(s) = \frac{${nf(nv)}}{(s ${sg(a)})(s ${sg(b)})} \]`, mynd: bMynd({ x0: -2, x1: 3, d0: -80, d1: 40, f: [] }),
        skref: [
          { q: r`Settu á formið \(\frac{K}{(1 + T_1s)(1 + T_2s)}\). Hvert er \(K\)?`, l: r`\(K\)`, a: K, h: [r`\(s + ${nf(a)} = ${nf(a)}(1 ${sg(T1, "s")})\)`, r`\(K = \frac{${nf(nv)}}{${nf(a)}\cdot ${nf(b)}}\), sem er líka \(G(0)\).`], ut: r`\(K = ${K}\).` },
          { q: "Í hvaða hæð byrjar ritið?", l: "Hæð", a: dB(K), abs: 0.1, u: "dB", h: r`\(20\log ${K}\)`, ut: r`\(${nf(dB(K))}\) dB, lárétt því enginn tegrari er í kerfinu.`, mynd: bMynd({ x0: -2, x1: 3, d0: -80, d1: 40, f: [{ db: w => w <= a ? dB(K) : NaN, fa: () => NaN, c: "var(--l2)", dash: "7 5" }] }) },
          { q: "Hvar er fyrri hornpunkturinn?", l: r`\(\omega_1\)`, a, u: "rad/s", h: "Hornpunkturinn er talan sem stendur með s í sviganum. Sá lægri kemur fyrst.", ut: r`\(${nf(a)}\) rad/s. Þar beygir í \(-20\) dB/dec.` },
          { q: r`Hversu margar tíundir eru að næsta horni, \(${nf(b)}\) rad/s?`, l: "Tíundir", a: lg(k), h: r`\(\log\frac{${nf(b)}}{${nf(a)}}\)`, ut: r`\(\log ${k} = ${nf(lg(k))}\).` },
          { q: "Í hvaða hæð er aðfellan við seinna hornið?", l: "Hæð", a: dB(K / k), abs: 0.2, u: "dB", h: r`\(${nf(dB(K))} - 20\cdot ${nf(lg(k))}\)`, ut: r`\(${nf(dB(K / k))}\) dB.`, mynd: bMynd({ x0: -2, x1: 3, d0: -80, d1: 40, f: [{ db: w => w <= b ? q.ad(w) : NaN, fa: () => NaN, c: "var(--l2)", dash: "7 5" }], lodr: [{ x: a }, { x: b }] }) },
          { q: "Hver er hallinn eftir seinna hornið?", l: "Halli", a: -40, u: "dB/dec", h: r`Tveir pólar, \(-20\) hvor.`, ut: r`\(-40\) dB/dec.`, mynd: bMynd({ x0: -2, x1: 3, d0: -80, d1: 40, f: [ferill(q), adf(q)], lodr: [{ x: a }, { x: b }] }) },
          { q: "Í hvað stefnir fasinn við mjög háa tíðni?", l: r`\(\varphi\)`, a: -180, u: "°", h: r`\(-90^\circ(q - p)\) með \(q = 2\) og \(p = 0\).`, ut: r`Hvor póll gefur \(-90^\circ\).` },
          { q: r`Reiknaðu fasann nákvæmlega við \(\omega = ${nf(a)}\) rad/s.`, l: r`\(\varphi\)`, a: -45 - atan(1 / k), u: "°", h: [r`Fyrri póllinn gefur \(-\tan^{-1}(1) = -45^\circ\).`, r`Sá seinni gefur \(-\tan^{-1}\frac{${nf(a)}}{${nf(b)}}\).`], ut: r`\(-45^\circ - ${nf(atan(1 / k))}^\circ = ${nf(-45 - atan(1 / k))}^\circ\).` }
        ], lok: r`\[ G(s) = \frac{${K}}{(${lag(T1)})(${lag(T2)})} \] Lárétt í ${nf(dB(K))} dB, \(-20\) dB/dec frá ${nf(a)} rad/s og \(-40\) dB/dec frá ${nf(b)} rad/s.` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Form \(1 + Ts\)</li><li>Hornpunktar \(\frac{1}{T}\), raðað</li><li>Byrjun: \(20\log K\) (og tegrarar)</li><li>Halli breytist í hverju horni</li><li>Fasi</li></ol><p>Endir: \(-20(q-p)\) dB/dec og \(-90^\circ(q-p)\).</p>`, gen: [
      { id: "endi", n: "Halli og fasi í lokin", make() { const V = P([["\\frac{10}{s(1+3s)}", 2, 0], ["\\frac{4}{s}", 1, 0], ["\\frac{5}{s^2}", 2, 0], ["\\frac{2}{1+0{,}4s+2s^2}", 2, 0], ["\\frac{6+s}{(4+2s)(3+7s)}", 2, 1], ["\\frac{s+4}{s^3+6s^2+11s+6}", 3, 1], ["\\frac{8}{s(s+3)^2}", 3, 0], ["\\frac{5s+1}{s^2+4s+3}", 2, 1], ["\\frac{3(1+s)}{s(1+0{,}1s)(1+0{,}02s)}", 3, 1]]), d = V[1] - V[2]; return { t: "Hvar endar ritið?", s: r`\[ G(s) = ${V[0]} \] Hver er halli mögnunarinnar og fasinn þegar \(\omega \to \infty\)?`, f: [{ l: "Halli", a: -20 * d, u: "dB/dec" }, { l: "Fasi", a: -90 * d, u: "°" }], h: ["Hvert er hæsta veldi af s í nefnara (q) og í teljara (p)?", r`\(q = ${V[1]}\) og \(p = ${V[2]}\)`], sol: [r`\(q - p = ${V[1]} - ${V[2]} = ${d}\)`, r`Halli: \(-20\cdot ${d} = ${-20 * d}\) dB/dec`, r`Fasi: \(-90^\circ\cdot ${d} = ${-90 * d}^\circ\)`] }; } },
      { id: "tegr", n: "Tegrari og póll", make() { const K = P([2, 5, 10, 50]), T = P([0.05, 0.1, 0.2]), wl = P([0.01, 0.1]), w1 = 1 / T, q = SAM(LK(K), LI(1), LT(T)); return { t: "Þrír punktar á aðfellunni", s: r`\[ G(s) = \frac{${K}}{s\,(${lag(T)})} \]`, f: [{ l: r`Aðfella við \(\omega = ${nf(wl)}\)`, a: q.ad(wl), abs: 0.15, u: "dB" }, { l: "Hornpunktur", a: w1, u: "rad/s" }, { l: "Aðfella í horninu", a: dB(K / w1), abs: 0.15, u: "dB" }, { l: r`Aðfella við \(\omega = ${nf(10 * w1)}\)`, a: dB(K / w1) - 40, abs: 0.15, u: "dB" }], h: [r`Fyrir hornið er mögnunin \(\frac{${K}}{\omega}\).`, "Eftir hornið er hallinn −40 dB/dec og síðasti punkturinn er einni tíund ofar í tíðni."], sol: [r`\(20\log\frac{${K}}{${nf(wl)}} = ${nf(q.ad(wl))}\) dB`, r`\(\frac{1}{${nf(T)}} = ${nf(w1)}\) rad/s`, r`\(20\log\frac{${K}}{${nf(w1)}} = ${nf(dB(K / w1))}\) dB`, r`\(${nf(dB(K / w1))} - 40 = ${nf(dB(K / w1) - 40)}\) dB`] }; } },
      { id: "hallar", n: "Halli á bilum", make() { const n = P([1, 2, 5]), Tn = 1 / n, p1 = n * P([10, 20]), N = P([0, 1]), K = P([2, 5, 10]); return { t: "Hallinn á hverju bili", s: r`\[ G(s) = \frac{${K}\,(${lag(Tn)})}{${N ? "s\\," : ""}(${lag(+(1 / p1).toFixed(6))})} \]`, f: [{ l: r`\(\omega < ${n}\)`, a: -20 * N, abs: 0.5, u: "dB/dec" }, { l: r`\(${n} < \omega < ${p1}\)`, a: -20 * N + 20, abs: 0.5, u: "dB/dec" }, { l: r`\(\omega > ${p1}\)`, a: -20 * N, abs: 0.5, u: "dB/dec" }], h: [r`Núllið er í \(\omega = ${n}\) og póllinn í \(\omega = ${p1}\).`, N ? "Tegrarinn gefur −20 dB/dec alls staðar." : "Enginn tegrari, svo ritið byrjar lárétt."], sol: [`Byrjun: ${N ? "−20 dB/dec frá tegraranum" : "lárétt, 0 dB/dec"}.`, `Núllið bætir +20 við: ${nf(-20 * N + 20)} dB/dec.`, `Póllinn dregur 20 frá: ${nf(-20 * N)} dB/dec.`] }; } }
    ] }
  ]
};

/* ---------- lexía 7 ---------- */
const p24 = SAM(LK(8.8 / 9), LI(1), LT(1 / 3), LT(1 / 3));
const lBand = {
  id: "bandvidd", n: "Bandvídd og lestur", titill: "Bandvídd og að lesa af Bode-riti", inn: "Hversu hraðar breytingar ræður kerfið við? Og hvernig finnur þú yfirfærslufall kerfis sem þú getur bara mælt?",
  blokkir: [
    { t: "txt", h: r`<h2>Hvað er bandvídd?</h2><p><b>Bandvídd</b> \(\omega_B\) er tíðnin þar sem mögnunin er fallin um <b>3 dB</b> frá gildi sínu við lága tíðni. Þar er hún \(\frac{1}{\sqrt 2} = 0{,}707\) af upphafsgildinu:</p>
\[ |G(j\omega_B)| = \frac{|G(0)|}{\sqrt 2} \]
<p>Kerfið skilar tíðnum undir \(\omega_B\) sæmilega en kæfir þær sem eru langt yfir. Há bandvídd þýðir snögg svörun.</p>
<ul><li><b>Fyrsta gerð:</b> \(\omega_B = \frac{1}{\tau}\). Helmingaðu \(\tau\) og bandvíddin tvöfaldast.</li>
<li><b>Önnur gerð</b> (jafna 13.17): \[ \omega_B = \omega_n\sqrt{1 - 2\xi^2 + \sqrt{2 - 4\xi^2 + 4\xi^4}} \]</li></ul>
<p>Fyrir \(\xi = \frac{1}{\sqrt 2}\) er \(\omega_B = \omega_n\). Þegar \(\xi\) fer úr 0 í 1 fer bandvíddin úr \(1{,}55\,\omega_n\) í \(0{,}64\,\omega_n\). Þumalputtareglan í heftinu er því \(\omega_B \approx \omega_n\).</p>` },
    { t: "syni", n: "Bandvídd fyrstu gerðar", s: r`Sýnidæmi úr viku 5, liður a. Finndu bandvídd \(G(s) = \frac{5}{1 + 2s}\) út frá skilgreiningunni.`,
      skref: [
        { h: "Mögnun við lága tíðni", e: r`\(|G(0)| = 5\)`, af: "Bandvíddin er alltaf miðuð við þetta gildi." },
        { h: "Settu upp jöfnuna", e: r`\[ \frac{5}{\sqrt{1 + 4\omega_B^2}} = \frac{5}{\sqrt 2} \]`, af: "Vinstri hliðin er mögnunin við ω_B, sú hægri skilgreiningin." },
        { h: "Leystu", e: r`Deildu með 5 og snúðu brotunum við: \(\sqrt{1 + 4\omega_B^2} = \sqrt 2\). Settu í annað veldi: \(1 + 4\omega_B^2 = 2\), svo \(\omega_B^2 = \frac{1}{4}\).`, af: "Teljararnir eru eins, svo nefnararnir þurfa að vera eins." }
      ], svar: r`\(\omega_B = \frac{1}{2} = 0{,}5\) rad/s, sem er einmitt \(\frac{1}{\tau}\) með \(\tau = 2\) s. Fastinn 5 datt út.` },
    { t: "syni", n: "Bandvídd þegar þættirnir eru fleiri", s: r`Sýnidæmi úr viku 5, liður b: \[ G(s) = \frac{6 + s}{(4 + 2s)(3 + 7s)} \] Handskrifaða lausnin hættir við jöfnuna. Hér klárum við hana.`,
      skref: [
        { h: "Mögnun við lága tíðni", e: r`\(|G(0)| = \frac{6}{4\cdot 3} = 0{,}5\)`, af: "Settu ω = 0 í allar ræturnar." },
        { h: "Skilgreiningin", e: r`\[ \frac{\sqrt{36 + \omega_B^2}}{\sqrt{(16 + 4\omega_B^2)(9 + 49\omega_B^2)}} = \frac{0{,}5}{\sqrt 2} \]`, af: "Sama skilgreining, bara lengri vinstri hlið." },
        { h: "Settu í annað veldi", e: r`\[ \frac{36 + \omega_B^2}{(16 + 4\omega_B^2)(9 + 49\omega_B^2)} = \frac{0{,}25}{2} = \frac{1}{8} \]`, af: "Þá hverfa allar ræturnar." },
        { h: "Skiptu um breytu og margfaldaðu í kross", e: r`Láttu \(x = \omega_B^2\): \[ 8(36 + x) = (16 + 4x)(9 + 49x) \]`, af: "Með x í stað ω² verður þetta venjuleg annars stigs jafna." },
        { h: "Margfaldaðu upp úr svigunum", e: r`Vinstri: \(288 + 8x\). Hægri: \(144 + 784x + 36x + 196x^2 = 144 + 820x + 196x^2\). Færðu allt á aðra hliðina: \[ 196x^2 + 812x - 144 = 0 \]`, af: "144 − 288 = −144 og 820x − 8x = 812x." },
        { h: "Rótarformúlan", e: r`\[ x = \frac{-812 + \sqrt{812^2 + 4\cdot 196\cdot 144}}{2\cdot 196} = \frac{-812 + 878{,}8}{392} = 0{,}170 \]`, af: "Mínusrótin er neikvæð og gengur ekki, því x er ω í öðru veldi." },
        { h: "Til baka í ω", e: r`\(\omega_B = \sqrt{0{,}170} = 0{,}413\) rad/s`, af: "Mundu að taka rótina í lokin." }
      ], svar: r`\(\omega_B = 0{,}41\) rad/s. Prófun: hægasti póllinn er í \(\frac{3}{7} = 0{,}43\) rad/s, og bandvíddin er rétt neðan við hann, eins og við er að búast.` },
    { t: "spurn", q: r`Kerfi A hefur \(\tau = 0{,}1\) s og kerfi B hefur \(\tau = 2\) s. Hvort hefur meiri bandvídd?`, o: ["A, 10 rad/s", "B, 2 rad/s", "Jafnt, bæði af fyrstu gerð"], a: 0, ut: r`\(\omega_B = \frac{1}{\tau}\). Snöggt kerfi í tíma er breitt kerfi í tíðni.`, ov: { 1: r`\(\omega_B = \frac{1}{\tau}\), svo B hefur 0,5 rad/s.`, 2: r`Gerðin segir til um lögun ritsins. \(\tau\) segir hvar það beygir.` } },
    { t: "txt", h: r`<h2>Frá Bode-riti að yfirfærslufalli</h2><p>Þú setur sínusbylgjur af mörgum tíðnum inn, mælir útslag og fasa og teiknar Bode-rit. Lestu svo ritið frá vinstri til hægri:</p><ol>
<li><b>Hallinn lengst til vinstri</b> segir hversu margir tegrarar eru: 0 dB/dec enginn, \(-20\) einn, \(-40\) tveir. Fasinn staðfestir: 0°, \(-90^\circ\), \(-180^\circ\).</li>
<li><b>Hæðin</b> gefur \(K\). Án tegrara: \(K = 10^{dB/20}\). Með einum tegrara: lestu hæð byrjunarlínunnar við \(\omega = 1\).</li>
<li><b>Hvert horn</b> gefur einn þátt. Beygja niður um 20 er póll, upp um 20 er núll, niður um 40 er tvöfaldur póll eða önnur gerð. \(T = \frac{1}{\omega}\).</li>
<li><b>Toppur</b> gefur \(\xi\): hæð hans yfir láréttu línunni er nálægt \(-20\log(2\xi)\) dB.</li>
<li><b>Prófaðu fasann.</b> Ef hann fellur meira en hallinn segir til um er seinkun í kerfinu.</li></ol>` },
    { t: "syni", n: "Lestu ritið úr lokaprófi", s: r`Ritið er teiknað eftir Bode-ritinu í lokaprófi 2024, sp. 6 (opin lykkja, hér gerð með líku kerfi). Hvað geturðu sagt um kerfið?`, mynd: bMynd({ x0: -1, x1: 2, d0: -100, d1: 20, f0: -270, f1: -90, f: [ferill(p24)] }, "Bode-rit sem byrjar í 20 dB og minus 90 gráðum og endar í minus 270 gráðum"),
      skref: [
        { h: "Vinstri endinn", e: r`Hallinn er um \(-20\) dB/dec og fasinn byrjar í \(-90^\circ\).`, af: "Hvort tveggja segir: einn tegrari." },
        { h: "Hægri endinn", e: r`Fasinn endar í \(-270^\circ\) og hallinn er \(-60\) dB/dec.`, af: "−90° sinnum (q − p) er −270°, svo q − p = 3. Tegrarinn og tveir pólar til viðbótar." },
        { h: "Hvar eru pólarnir?", e: r`Fasinn er mitt á milli, í \(-180^\circ\), við um 3 rad/s. Tveir jafnir pólar í 3 rad/s gefa einmitt \(-90^\circ - 2\cdot 45^\circ = -180^\circ\).`, af: "Í hornpunkti póls er framlag hans −45°. Tveir pólar sitt hvorum megin við 3 rad/s koma líka til greina.", mynd: bMynd({ x0: -1, x1: 2, d0: -100, d1: 20, f0: -270, f1: -90, f: [ferill(p24)], lodr: [{ x: 3, l: "3 rad/s" }], fp: [{ x: 3, y: -180, l: "−180°" }] }) },
        { h: "Hvar er mögnunin 0 dB?", e: r`Við \(\omega_c \approx 0{,}9\) rad/s.`, af: "Þessi tíðni heitir ω_c í heftinu og er lykiltala í stýrikerfum.", mynd: bMynd({ x0: -1, x1: 2, d0: -100, d1: 20, f0: -270, f1: -90, f: [ferill(p24)], lodr: [{ x: 0.9, l: "ω_c" }], dp: [{ x: 0.9, y: 0, l: "0 dB" }], fp: [{ x: 0.9, y: p24.fa(0.9), l: "−123°" }] }) },
        { h: "Ristíminn", e: r`Jafna 17.18 í hefti: \(t_r \approx \frac{1{,}4}{\omega_c} = \frac{1{,}4}{0{,}9} = 1{,}6\) s.`, af: "Prófið gefur einmitt þessa tölu upp. Nú veistu hvaðan hún kemur." }
      ], svar: r`Einn tegrari og tveir pólar nálægt 3 rad/s: \(G(s) \approx \frac{8{,}8}{s(s + 3)^2}\). Fasaöryggi og mögnunaröryggi lærirðu að lesa í kaflanum um sjálfvirk stýrikerfi.` },
    { t: "leid", id: "lesa", n: "Lestu yfirfærslufall", make() {
      const K = P([1, 10, 100]), w = P([1, 10]), teg = P([0, 1]), T = 1 / w, q = SAM(LK(K), ...(teg ? [LI(1)] : []), LT(T));
      const Ld = dB(K), m = bMynd({ x0: -2, x1: 3, d0: teg ? -120 : -60, d1: 80, f0: -180, f1: 0, f: [ferill(q), adf(q)] });
      return { t: "Hvert er yfirfærslufallið?", s: "Mæld tíðnisvörun með aðfellum (strikaðar). Engin seinkun er í kerfinu.", mynd: m,
        skref: [
          { q: "Hver er hallinn lengst til vinstri?", l: "Halli", a: -20 * teg, abs: 0.5, u: "dB/dec", h: "Hversu mikið breytist mögnunin frá 0,01 til 0,1 rad/s?", ut: teg ? "−20 dB á hverja tíund." : "Línan er lárétt." },
          { q: "Hversu margir tegrarar eru þá í kerfinu?", l: "Fjöldi", a: teg, abs: 0.1, h: r`Hver tegrari gefur \(-20\) dB/dec og \(-90^\circ\).`, ut: teg ? r`Einn. Fasinn byrjar líka í \(-90^\circ\).` : "Enginn. Fasinn byrjar í 0°." },
          { q: teg ? r`Lestu hæð byrjunarlínunnar, framlengdrar að \(\omega = 1\).` : "Lestu hæð láréttu línunnar.", l: "Hæð", a: Ld, abs: 4, u: "dB", h: teg ? r`Farðu frá \(\omega = 0{,}01\) og dragðu frá 20 dB fyrir hverja af tveimur tíundum.` : "Hver rúða er 20 dB.", ut: `${nf(Ld)} dB.` },
          { q: r`Hvert er \(K\)?`, l: r`\(K\)`, a: K, h: r`\(10^{${nf(Ld)}/20}\)`, ut: r`\(K = ${K}\).` },
          { q: "Við hvaða tíðni beygja aðfellur mögnunarinnar?", l: r`\(\omega\)`, a: w, tol: 0.15, u: "rad/s", h: "Finndu hornið á strikuðu línunni.", ut: r`\(${w}\) rad/s, svo \(T = ${nf(T)}\) s.` },
          { q: "Hvað er í horninu?", o: ["Einn póll", "Eitt núll", "Tveir pólar"], a: 0, h: "Hversu mikið breytist hallinn og í hvora átt?", ut: r`Hallinn breytist um \(-20\) dB/dec.`, ov: { 1: "Núll beygir línuna upp.", 2: r`Tveir pólar breyttu hallanum um \(-40\).` } }
        ], lok: r`\[ G(s) = \frac{${K}}{${teg ? "s\\," : ""}(${lag(T)})} \]` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>\(\omega_B\): 3 dB undir lágtíðnigildinu.</p><p>Fyrsta gerð: \(\omega_B = \frac{1}{\tau}\)</p><p>Önnur gerð: \(\omega_B \approx \omega_n\), nákvæmt með</p>\[ \omega_n\sqrt{1 - 2\xi^2 + \sqrt{2 - 4\xi^2 + 4\xi^4}} \]<p>\(K = 10^{dB/20}\), \(T = \frac{1}{\omega}\)</p><p>\(t_r \approx \frac{1{,}4}{\omega_c}\)</p>`, gen: [
      { id: "b1", n: "Fyrsta gerð", make() { const a = P([2, 4, 5, 10]), b = P([0.1, 0.5, 1, 4]), K = P([1, 5, 20]); return { t: "Bandvídd", s: r`\[ G(s) = \frac{${K}}{${a} ${sg(b, "s")}} \]`, f: [{ l: r`\(\omega_B\)`, a: a / b, u: "rad/s" }, { l: r`\(|G(0)|\)`, a: K / a }, { l: r`\(|G(j\omega_B)|\)`, a: K / a / Math.SQRT2 }], h: [r`Settu á formið \(\frac{K}{\tau s + 1}\) með því að deila með ${a}.`, r`Í \(\omega_B\) er mögnunin \(\frac{|G(0)|}{\sqrt 2}\).`], sol: [r`\(\tau = \frac{${nf(b)}}{${a}} = ${nf(b / a)}\) s, svo \(\omega_B = ${nf(a / b)}\) rad/s`, r`\(|G(0)| = \frac{${K}}{${a}} = ${nf(K / a)}\)`, r`\(\frac{${nf(K / a)}}{\sqrt 2} = ${nf(K / a / Math.SQRT2)}\)`] }; } },
      { id: "b2", n: "Önnur gerð", make() { const w = P([2, 5, 10, 20]), x = P([0.2, 0.3, 0.5, 0.6, 0.8, 1]), i = 2 - 4 * x * x + 4 * x ** 4; return { t: "Bandvídd annarrar gerðar", s: r`Kerfi hefur \(\omega_n = ${w}\) rad/s og \(\xi = ${nf(x)}\).`, f: [{ l: r`\(\omega_B\)`, a: wB2(x, w), u: "rad/s" }], h: [r`Byrjaðu innst: \(2 - 4\xi^2 + 4\xi^4 = ${nf(i)}\).`, r`Rótin er \(${nf(rot(i))}\). Leggðu hana við \(1 - 2\xi^2 = ${nf(1 - 2 * x * x)}\).`], sol: [r`\(\xi^2 = ${nf(x * x)}\) og \(\xi^4 = ${nf(x ** 4)}\)`, r`\(\sqrt{2 - ${nf(4 * x * x)} + ${nf(4 * x ** 4)}} = ${nf(rot(i))}\)`, r`\(\sqrt{${nf(1 - 2 * x * x)} + ${nf(rot(i))}} = ${nf(wB2(x, 1))}\)`, r`\(\omega_B = ${w}\cdot ${nf(wB2(x, 1))} = ${nf(wB2(x, w))}\) rad/s`] }; } },
      { id: "lestu", n: "Lestu K og τ", make() { const d = P([-20, 0, 20, 40]), w = P([0.1, 1, 10]), K = 10 ** (d / 20); return { t: "Lestu af mögnunarritinu", s: "Mögnun fyrstu gerðar kerfis. Strikaða línan er 3 dB undir láréttu línunni.", input: { f: v => d - 10 * lg(1 + (v / w) ** 2), logx: 1, xmin: 0.01, xmax: 100, ymin: d - 40, ymax: d + 10, yref: d - 3, yrefl: "−3 dB:", yl: "dB", xl: "ω [rad/s]" }, f: [{ l: r`\(K\)`, a: K, tol: 0.1 }, { l: r`\(\omega_B\)`, a: w, tol: 0.2, u: "rad/s" }, { l: r`\(\tau\)`, a: 1 / w, tol: 0.2, u: "s" }], h: [r`Lárétta línan er í \(${d}\) dB. \(K = 10^{dB/20}\).`, "Finndu hvar ferillinn sker strikuðu línuna og lestu tíðnina."], sol: [r`\(K = 10^{${d}/20} = ${nf(K)}\)`, r`Ferillinn er 3 dB niðri við \(\omega_B = ${nf(w)}\) rad/s`, r`\(\tau = \frac{1}{\omega_B} = ${nf(1 / w)}\) s`, r`\(G(s) = \frac{${nf(K)}}{${co(1 / w, "s")} + 1}\)`] }; } },
      { id: "maelt", n: "Úr mælitölum", make() { const K = P([2, 4, 5, 10]), x = P([0.1, 0.2, 0.25, 0.4]), w = P([3, 8, 12, 30]); return { t: "Önnur gerð úr mælingum", s: r`Mæling á annarrar gerðar kerfi: við mjög lága tíðni er mögnunin \(${nf(dB(K))}\) dB. Fasinn er \(-90^\circ\) við \(${w}\) rad/s og þar er mögnunin \(${nf(dB(K / 2 / x))}\) dB.`, f: [{ l: r`\(K\)`, a: K }, { l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: x, tol: 0.03 }], h: [r`Fasinn er \(-90^\circ\) nákvæmlega í \(\omega_n\).`, r`Þar er mögnunin \(\frac{K}{2\xi}\). Breyttu fyrst úr dB.`], sol: [r`\(K = 10^{${nf(dB(K))}/20} = ${K}\)`, r`\(\omega_n = ${w}\) rad/s`, r`\(\frac{K}{2\xi} = 10^{${nf(dB(K / 2 / x))}/20} = ${nf(K / 2 / x)}\)`, r`\(\xi = \frac{${K}}{2\cdot ${nf(K / 2 / x)}} = ${nf(x)}\)`] }; } }
    ] }
  ]
};

TK.kafli({
  id: "tidnisvorun", hluti: "sv", n: "Tíðnisvörun og Bode-rit", stutt: "Hvað verður um sínusbylgju í kerfinu: mögnun, fasi, desíbel, aðfellur og bandvídd.",
  formulur: [
    { n: "Svörun við bylgju", tex: r`u = A\cos\omega t \;\Rightarrow\; y = A\,|G(j\omega)|\cos(\omega t + \varphi)`, ut: "Settu s = jω í yfirfærslufallið. Gildir í jafnvægi í stöðugu kerfi." },
    { n: "Lengd og horn tvinntölu", tex: r`|a + jb| = \sqrt{a^2 + b^2},\quad \angle = \tan^{-1}\tfrac{b}{a}`, ut: "Bættu 180° við hornið ef a er neikvætt." },
    { n: "Desíbel", tex: r`M_{dB} = 20\log_{10}|G|,\quad |G| = 10^{M_{dB}/20}`, ut: "×10 er +20 dB, ×2 er +6 dB, ×0,707 er −3 dB." },
    { n: "Fyrsta gerð", tex: r`|G| = \frac{K}{\sqrt{1 + \tau^2\omega^2}},\quad \varphi = -\tan^{-1}(\tau\omega)`, ut: "Hornpunktur í 1/τ, svo −20 dB/dec. Fasi −45° í horninu." },
    { n: "Önnur gerð", tex: r`|G| = \frac{K}{\sqrt{(1 - u^2)^2 + (2\xi u)^2}},\quad u = \frac{\omega}{\omega_n}`, ut: "Í ωₙ er mögnunin K/(2ξ) og fasinn −90°. Svo −40 dB/dec." },
    { n: "Toppur í tíðnisvörun", tex: r`\omega_r = \omega_n\sqrt{1 - 2\xi^2},\quad M_r = \frac{K}{2\xi\sqrt{1 - \xi^2}}`, ut: "Aðeins ef ξ < 0,707." },
    { n: "Seinkun", tex: r`e^{-Ls}:\quad |G| = 1,\quad \varphi = -L\omega\ \text{rad}`, ut: "Margfaldaðu með 57,3 til að fá gráður." },
    { n: "Bandvídd", tex: r`|G(j\omega_B)| = \frac{|G(0)|}{\sqrt 2}`, ut: "Fyrsta gerð: 1/τ. Önnur gerð: nálægt ωₙ." },
    { n: "Bandvídd annarrar gerðar", tex: r`\omega_B = \omega_n\sqrt{1 - 2\xi^2 + \sqrt{2 - 4\xi^2 + 4\xi^4}}`, ut: "Jafnt og ωₙ þegar ξ = 0,707." },
    { n: "Endir Bode-rits", tex: r`\text{halli} = -20(q - p)\ \text{dB/dec},\quad \varphi = -90^\circ(q - p)`, ut: "q er gerð nefnara og p gerð teljara. Án seinkunar og með allar rætur vinstra megin." }
  ],
  lexiur: [lSinus, lTvinn, lDesibel, lGrunn, lTopp, lTeikna, lBand]
});
})();
