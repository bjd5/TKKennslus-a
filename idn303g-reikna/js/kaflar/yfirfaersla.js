/* Yfirfærsluföll og blokkrit (hefti, kafli 11, og línuleg nálgun úr kafla 4) */
(function () {
const { P, R, nf, co, sg, D, fyrsta } = TK, r = String.raw;
const M = "var(--mute)", I = "var(--ink)", A = "var(--acc)";
const pol = (c, x) => { x = x || "s"; let s = ""; const n = c.length - 1; c.forEach((k, i) => { const e = n - i; if (!k && !(e === 0 && !s)) return; const t = e === 0 ? "" : e === 1 ? x : x + "^{" + e + "}"; s += s ? sg(k, t) : e === 0 ? nf(k) : co(k, t); }); return s; };
const polU = c => c.map((k, i) => `(${k})*s^${c.length - 1 - i}`).join("+");
const dj = (c, y) => { const T = [y + "'''", y + "''", y + "'", y].slice(4 - c.length); let s = ""; c.forEach((k, i) => { if (k) s += s ? sg(k, T[i]) : co(k, T[i]); }); return s; };

/* ---------- teiknihjálp fyrir blokkrit ---------- */
const O = { c: I, w: 2 };
/* Vír eftir punktum með ör á endanum */
const vir = p => { let s = ""; for (let i = 0; i < p.length - 2; i++) s += D.lina(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]); const a = p[p.length - 2], b = p[p.length - 1]; return s + D.or(a[0], a[1], b[0], b[1], "", O); };
/* Blokk með miðju x,y og breidd w */
const bl = (x, y, s, w, o) => D.blokk(x - (w || 60) / 2, y - 21, w || 60, 42, s, o);
const m = (x, y, s, o) => D.txt(x, y, s, { b: 1, ...(o || {}) });
const summa = (x, y, k) => D.summa(x, y, Object.entries(k).map(([att, s]) => ({ att, s })));

const ein = (g, u, y) => vir([[120, 60], [240, 60]]) + bl(320, 60, g || "G(s)", 160) + vir([[400, 60], [520, 60]]) + m(100, 65, u || "U(s)") + m(545, 65, y || "Y(s)");
const rodrit = (a, b, x) => vir([[70, 60], [140, 60]]) + bl(210, 60, a, 140) + vir([[280, 60], [370, 60]]) + bl(440, 60, b, 140) + vir([[510, 60], [580, 60]]) + m(50, 65, "U") + m(325, 48, x || "X", { c: A }) + m(600, 65, "Y");
const hlidrit = (a, b, s2) => D.lina(60, 90, 140, 90) + D.punktur(140, 90) + vir([[140, 90], [140, 45], [230, 45]]) + vir([[140, 90], [140, 135], [230, 135]]) + bl(310, 45, a, 160) + bl(310, 135, b, 160) + vir([[390, 45], [470, 45], [470, 77]]) + vir([[390, 135], [470, 135], [470, 103]]) + summa(470, 90, { u: "+", n: s2 || "+" }) + vir([[483, 90], [580, 90]]) + m(42, 95, "U") + m(600, 95, "Y");
const aftrit = o => vir([[50, 70], [117, 70]]) + summa(130, 70, { v: "+", n: o.f || "−" }) + vir([[143, 70], [230, 70]]) + bl(310, 70, o.G || "G", 160) + vir([[390, 70], [590, 70]]) + D.punktur(490, 70) + vir([[490, 70], [490, 160], [390, 160]]) + bl(310, 160, o.H || "H", 160) + vir([[230, 160], [130, 160], [130, 83]]) + m(32, 75, o.U || "U") + m(186, 60, o.E ?? "E", { c: A }) + m(610, 75, o.Y || "Y") + (o.B === 0 ? "" : m(180, 152, o.B || "H·Y", { c: A }));

/* Dæmi 11.1.2 a: tvær lykkjur utan um G1G2 */
const ritA = (o => { o = o || {}; return vir([[30, 60], [67, 60]]) + summa(80, 60, { v: "+", n: "−" }) + vir([[93, 60], [137, 60]]) + summa(150, 60, { v: "+", n: "−" }) + vir([[163, 60], [205, 60]]) + bl(235, 60, o.a || "G_1") + vir([[265, 60], [325, 60]]) + bl(355, 60, o.b || "G_2") + vir([[385, 60], [590, 60]]) + D.punktur(440, 60) + D.punktur(520, 60) + vir([[440, 60], [440, 130], [325, 130]]) + bl(295, 130, o.c || "G_3") + vir([[265, 130], [150, 130], [150, 73]]) + vir([[520, 60], [520, 200], [325, 200]]) + bl(295, 200, o.d || "G_4") + vir([[265, 200], [80, 200], [80, 73]]) + m(18, 65, "U") + m(608, 65, "Y"); });
/* Einfölduð innri lykkja */
const ritA2 = vir([[50, 60], [117, 60]]) + summa(130, 60, { v: "+", n: "−" }) + vir([[143, 60], [200, 60]]) + bl(310, 60, "G_1G_2 / (1 + G_1G_2G_3)", 220, { fill: "var(--ok)" }) + vir([[420, 60], [590, 60]]) + D.punktur(490, 60) + vir([[490, 60], [490, 150], [340, 150]]) + bl(310, 150, "G_4") + vir([[280, 150], [130, 150], [130, 73]]) + m(32, 65, "U") + m(608, 65, "Y");
/* Dæmi 11.1.2 c */
const ritC = (o => { o = o || {}; return vir([[30, 60], [67, 60]]) + summa(80, 60, { v: "+", n: "−" }) + vir([[93, 60], [137, 60]]) + summa(150, 60, { v: "+", n: "−" }) + vir([[163, 60], [205, 60]]) + bl(235, 60, o.a || "G_1") + vir([[265, 60], [340, 60]]) + D.punktur(302, 60) + bl(370, 60, o.c || "G_3") + vir([[400, 60], [480, 60]]) + D.punktur(440, 60) + bl(510, 60, o.d || "G_4") + vir([[540, 60], [595, 60]]) + vir([[302, 60], [302, 130], [265, 130]]) + bl(235, 130, o.b || "G_2") + vir([[205, 130], [150, 130], [150, 73]]) + vir([[440, 60], [440, 190], [80, 190], [80, 73]]) + m(18, 65, "U") + m(612, 65, "Y"); });
/* Dæmi 11.1.2 b; f = 0 upphaflegt, 1 eftir að greinipunktur er færður */
const ritB = f => vir([[30, 95], [57, 95]]) + summa(70, 95, { v: "+", n: "−" }) + vir([[83, 95], [115, 95]]) + bl(145, 95, "G_1") + vir([[175, 95], [205, 95]]) + bl(235, 95, "G_2") + vir([[265, 95], [307, 95]]) + summa(320, 95, { v: "+", u: "−" }) + vir([[333, 95], [365, 95]]) + bl(395, 95, "G_3") + vir([[425, 95], [475, 95]]) + bl(505, 95, "G_4") + vir([[535, 95], [605, 95]]) + D.punktur(560, 95) + vir([[560, 95], [560, 32], [470, 32]]) + bl(440, 32, "H_1") + vir([[410, 32], [320, 32], [320, 82]]) +
  (f ? vir([[560, 95], [560, 175], [425, 175]]) + bl(395, 175, "1/G_4", 60, { fill: "var(--ok)" }) + vir([[365, 175], [265, 175]]) : D.punktur(450, 95) + vir([[450, 95], [450, 175], [265, 175]])) + bl(235, 175, "H_2") + vir([[205, 175], [70, 175], [70, 108]]) + m(18, 100, "U") + m(618, 100, "Y");
/* Sýnidæmi úr viku 4 */
const ritV = vir([[30, 105], [77, 105]]) + summa(90, 105, { v: "+", u: "+", n: "−" }) + vir([[103, 105], [175, 105]]) + bl(205, 105, "G_2") + vir([[235, 105], [325, 105]]) + D.punktur(280, 105) + bl(355, 105, "G_3") + vir([[385, 105], [590, 105]]) + D.punktur(480, 105) + vir([[480, 105], [480, 35], [310, 35]]) + bl(280, 35, "G_1") + vir([[250, 35], [90, 35], [90, 92]]) + vir([[280, 105], [280, 177]]) + D.txt(294, 168, "+", { a: "start" }) + vir([[480, 105], [480, 190], [293, 190]]) + D.txt(308, 182, "+") + D.summa(280, 190, []) + vir([[267, 190], [215, 190]]) + bl(185, 190, "G_4") + vir([[155, 190], [90, 190], [90, 118]]) + m(18, 110, "U") + m(608, 110, "Y") + m(256, 96, "X", { c: A }) + m(146, 96, "E", { c: A });
/* Dæmi 11.1.2 d */
const ritD = vir([[30, 95], [75, 95]]) + bl(105, 95, "G_1") + vir([[135, 95], [177, 95]]) + summa(190, 95, { v: "+", u: "−" }) + vir([[203, 95], [247, 95]]) + summa(260, 95, { v: "+", n: "−" }) + vir([[273, 95], [315, 95]]) + bl(345, 95, "G_2") + vir([[375, 95], [440, 95]]) + D.punktur(408, 95) + bl(470, 95, "G_3") + vir([[500, 95], [550, 95], [550, 142]]) + D.txt(564, 134, "+", { a: "start" }) + D.summa(550, 155, []) + D.txt(564, 184, "−", { a: "start" }) + vir([[537, 155], [435, 155]]) + bl(405, 155, "G_4") + D.lina(375, 155, 260, 155) + D.punktur(260, 155) + vir([[260, 155], [260, 108]]) + vir([[260, 155], [260, 215], [375, 215]]) + bl(405, 215, "G_5") + vir([[435, 215], [605, 215]]) + D.punktur(550, 215) + vir([[550, 215], [550, 168]]) + vir([[408, 95], [408, 30], [330, 30]]) + bl(300, 30, "H") + vir([[270, 30], [190, 30], [190, 82]]) + m(18, 100, "U") + m(619, 220, "Y") + m(393, 86, "B", { c: A, s: 14 }) + m(320, 148, "V", { c: A, s: 14 });
/* Kerfi með truflun R(s), mynd 11.4 */
const ritT = (o => { o = o || {}; return vir([[30, 90], [67, 90]]) + summa(80, 90, { v: "+", n: "−" }) + vir([[93, 90], [135, 90]]) + bl(170, 90, o.S || "S", 70) + vir([[205, 90], [235, 90]]) + bl(270, 90, o.H || "H", 70) + vir([[305, 90], [347, 90]]) + summa(360, 90, { v: "+", u: "+" }) + vir([[373, 90], [415, 90]]) + bl(465, 90, o.V || "V", 100) + vir([[515, 90], [600, 90]]) + D.punktur(550, 90) + D.or(360, 25, 360, 77, "", { c: "var(--red)", w: 2 }) + m(378, 34, "R (truflun)", { c: "var(--red)", a: "start" }) + vir([[550, 90], [550, 170], [305, 170]]) + bl(270, 170, o.N || "N", 70) + vir([[235, 170], [80, 170], [80, 103]]) + m(18, 95, "U") + m(618, 95, "Y"); });
/* Sama kerfi þegar U er sett núll, mynd 11.5 */
const ritT2 = vir([[60, 70], [137, 70]]) + summa(150, 70, { v: "+", n: "−" }) + vir([[163, 70], [265, 70]]) + bl(310, 70, "V", 90) + vir([[355, 70], [590, 70]]) + D.punktur(480, 70) + vir([[480, 70], [480, 160], [400, 160]]) + bl(310, 160, "N · S · H", 180) + vir([[220, 160], [150, 160], [150, 83]]) + m(40, 75, "R", { c: "var(--red)" }) + m(608, 75, "Y");

const my = (h, s, l) => D.mynd(640, h, s, l);

/* s-plan með pólum (x) og núllpunkti (o) */
function pz(ps, z) {
  const X = v => 430 + v * 52, Y = 110; let s = `<rect x="66" y="20" width="364" height="180" fill="var(--ok)"/>`;
  for (let i = -7; i <= 3; i++) s += D.lina(X(i), 104, X(i), 116, { c: M, w: 1 }) + D.txt(X(i), 134, nf(i), { c: M, s: 12 });
  s += D.lina(50, Y, 610, Y, { c: M, w: 1.5 }) + D.lina(X(0), 20, X(0), 200, { c: M, w: 1.5 }) + D.txt(80, 40, "stöðugur hluti", { a: "start", c: M, s: 13 }) + D.txt(X(0) + 8, 34, "jω", { a: "start", c: M, s: 13 }) + D.txt(605, 100, "σ", { c: M });
  ps.forEach(p => s += D.leid(`M${X(p) - 8},${Y - 8}l16,16M${X(p) + 8},${Y - 8}l-16,16`, { c: A, w: 3.5 }) + D.txt(X(p), Y - 18, "póll", { c: A, s: 13 }));
  if (z != null) { if (z >= -7 && z <= 3) s += D.hringur(X(z), Y, 9, { c: "var(--l2)", w: 3 }) + D.txt(X(z), 160, "núll", { c: "var(--l2)", s: 13 }); else s += D.txt(z < 0 ? 80 : 600, 185, "núllpunktur í " + nf(+z.toPrecision(3)) + ", utan myndar", { c: "var(--l2)", s: 13, a: z < 0 ? "start" : "end" }); } else s += D.txt(80, 185, "enginn núllpunktur", { c: M, s: 13, a: "start" });
  return s;
}
/* Þrepasvörun G = p(Ts+1)/((s+1)(s+p)) */
const nullsv = q => t => 1 + q.p * (1 - q.T) / (1 - q.p) * Math.exp(-t) + (1 - q.p * q.T) / (q.p - 1) * Math.exp(-q.p * t);

/* Lykkja með tölum á vírum */
function lykkja(K, y) { const e = 1 - y, u = K * e, n = v => nf(+v.toFixed(2)); return vir([[50, 80], [107, 80]]) + summa(120, 80, { v: "+", n: "−" }) + vir([[133, 80], [205, 80]]) + bl(240, 80, "K = " + nf(K), 90) + vir([[285, 80], [365, 80]]) + bl(430, 80, "1/(10s + 1)", 130) + vir([[495, 80], [600, 80]]) + D.punktur(545, 80) + vir([[545, 80], [545, 165], [120, 165], [120, 93]]) + m(75, 68, "1", { c: A }) + D.txt(75, 40, "óskgildi", { c: M, s: 13 }) + m(168, 68, n(e), { c: A }) + D.txt(168, 40, "skekkja", { c: M, s: 13 }) + m(325, 68, n(u), { c: A }) + D.txt(325, 40, "stýrimerki", { c: M, s: 13 }) + m(575, 68, n(y), { c: A }) + D.txt(575, 40, "úttak", { c: M, s: 13 }) + D.txt(330, 156, "mæling " + n(y), { c: M, s: 13 }); }

/* Rótarferill útflæðis og snertill hans */
const G0 = 9.82;
function snertill(p) {
  const X = h => 70 + h * 130, Y = q => 215 - q * 21, f = h => Math.sqrt(2 * G0 * h), k = Math.sqrt(G0 / (2 * p.h0)), h1 = Math.max(0, p.h0 + p.dh), q0 = f(p.h0), qh = q0 + k * (h1 - p.h0); let d = "";
  for (let i = 0; i <= 80; i++) { const h = 4 * (i / 80) ** 2; d += (i ? "L" : "M") + X(h).toFixed(1) + "," + Y(f(h)).toFixed(1); }
  const a = Math.max(0, p.h0 - (q0 / k)), b = 4; const lin = h => q0 + k * (h - p.h0);
  let s = D.leid("M70,25V215H600", { c: M }) + [1, 2, 3, 4].map(i => D.txt(X(i), 234, nf(i), { c: M, s: 12 })).join("") + D.txt(636, 206, "h [m]", { c: M, s: 13, a: "end" }) + D.txt(78, 32, "q/a = √(2gh)", { c: M, s: 13, a: "start" });
  const top = h => Math.min(h, p.h0 + (9.2 - q0) / k); s += D.leid(d, { c: I, w: 3 }) + D.lina(X(a), Y(lin(a)), X(top(b)), Y(lin(top(b))), { c: A, w: 2, dash: "7 5" });
  s += D.lina(X(h1), Y(0), X(h1), Y(Math.max(f(h1), qh)), { c: M, dash: "3 4", w: 1.5 }) + D.hringur(X(p.h0), Y(q0), 6, { fill: A, c: A }) + D.hringur(X(h1), Y(f(h1)), 5, { fill: I }) + D.hringur(X(h1), Y(qh), 5, { c: A, fill: "var(--paper)", w: 2.5 });
  return s + D.txt(600, 175, "heil lína: rétt", { a: "end", s: 13 }) + D.txt(600, 195, "brotalína: nálgun", { a: "end", s: 13, c: A });
}
const linmynd = my(245, snertill({ h0: 2, dh: 1 }), "Rótarferill útflæðis og snertill hans í vinnupunkti");

/* Taflan yfir færslur */
const REGLUR = r`<div class="tbl"><table><tr><th>Aðgerð</th><th>Hvað þarf að bæta við?</th></tr>
<tr><td>Færa greinipunkt fram yfir \(G\) (hann var fyrir framan, fer aftan við)</td><td>\(\frac{1}{G}\) í greinina</td></tr>
<tr><td>Færa greinipunkt aftur fyrir \(G\) (hann var aftan við, fer fyrir framan)</td><td>\(G\) í greinina</td></tr>
<tr><td>Færa summu fram yfir \(G\) (hún var fyrir framan, fer aftan við)</td><td>\(G\) í merkið sem kemur inn</td></tr>
<tr><td>Færa summu aftur fyrir \(G\) (hún var aftan við, fer fyrir framan)</td><td>\(\frac{1}{G}\) í merkið sem kemur inn</td></tr></table></div>`;

TK.kafli({
  id: "yfirfaersla", hluti: "st", n: "Yfirfærsluföll og blokkrit", stutt: "Eitt brot sem lýsir öllu kerfinu, og aðferð til að setja mörg slík saman.",
  formulur: [
    { n: "Yfirfærslufall", tex: r`G(s) = \frac{Y(s)}{U(s)}`, ut: "Kerfið er í hvíld í byrjun, öll upphafsgildi eru núll." },
    { n: "Raðtenging", tex: r`G = G_1\,G_2` },
    { n: "Hliðtenging", tex: r`G = G_1 + G_2` },
    { n: "Afturvirkni", tex: r`\frac{Y}{U} = \frac{G}{1 + G\,H}`, ut: "Neikvæð afturvirkni. Ef merkið kemur til baka með plús verður mínus í nefnaranum." },
    { n: "Jafnvægisgildi við einingaþrep", tex: r`y(\infty) = G(0)`, ut: "Gildir ef allir pólar G(s) hafa neikvæðan raunhluta." },
    { n: "Fyrsta gerð", tex: r`G(s) = \frac{K}{\tau s + 1}` },
    { n: "Önnur gerð", tex: r`G(s) = \frac{K\,\omega_n^2}{s^2 + 2\,\xi\,\omega_n s + \omega_n^2}` },
    { n: "Truflun R milli H og V", tex: r`Y = \frac{S\,H\,V}{1 + S\,H\,V\,N}\,U + \frac{V}{1 + S\,H\,V\,N}\,R` },
    { n: "Línuleg nálgun", tex: r`f(x) \approx f(x_0) + f'(x_0)\,(x - x_0)`, ut: "Snertill í vinnupunkti. Gildir fyrir lítil frávik." }
  ],
  lexiur: [
    /* ---------------------------------------------------------------- 1 */
    {
      id: "hvad", n: "Hvað er G(s)?", titill: "Hvað er yfirfærslufall?", inn: "Ein stæða sem segir hvernig úttakið svarar inntakinu, sama hvert inntakið er.",
      blokkir: [
        { t: "txt", h: r`<h2>Úttak deilt með inntaki</h2>
<p>[[Yfirfærslufall|Á ensku transfer function. Það er hlutfall úttaks og inntaks í s-rúmi þegar kerfið byrjar í hvíld.]] er skilgreint sem</p>
\[ G(s) = \frac{Y(s)}{U(s)} \]
${my(120, ein(), "Blokk með G(s), inntak U(s) og úttak Y(s)")}
<p>Ef þú þekkir \(G\) færðu úttakið með einni margföldun: \(Y(s) = G(s)\,U(s)\). Þess vegna er myndin teiknuð sem kassi: það sem fer inn margfaldast með því sem stendur í kassanum.</p>
<h3>Tvær forsendur</h3>
<ul><li>Kerfið er <b>í hvíld</b> í byrjun. Öll upphafsgildi eru núll.</li><li>Kerfið er línulegt og stuðlarnir breytast ekki með tíma.</li></ul>
<h3>Frá diffurjöfnu að G</h3>
<p>Skiptu hverri afleiðu út fyrir \(s\): \(y'' \to s^2 Y\), \(y' \to s\,Y\), \(u' \to s\,U\). Taktu \(Y\) út fyrir sviga vinstra megin og \(U\) hægra megin. Deildu.</p>
<h3>Frá G til baka</h3>
<p>Margfaldaðu í kross og skiptu \(s\) út fyrir afleiður. Nefnarinn á við \(y\) og teljarinn á við \(u\).</p>` },
        { t: "syni", n: "Frá diffurjöfnu að G(s)", s: r`Kerfi hefur inntakið \(x\) og úttakið \(y\): \[ y'' + 5y' + 3y = 2x' + 4x \] Finndu yfirfærslufallið (sýnidæmi úr viku 4).`,
          skref: [
            { h: "Varpaðu báðum hliðum", e: r`\[ s^2\,Y + 5\,s\,Y + 3\,Y = 2\,s\,X + 4\,X \]`, af: "Í hvíld verður hver afleiða að einu s. Engin upphafsgildi eru með í yfirfærslufalli." },
            { h: "Taktu Y og X út fyrir sviga", e: r`\[ (s^2 + 5s + 3)\,Y = (2s + 4)\,X \]`, af: "Þá standa úttakið og inntakið ein, hvort sínum megin." },
            { h: "Deildu með X og með sviganum", e: r`\[ G(s) = \frac{Y}{X} = \frac{2s + 4}{s^2 + 5s + 3} \]`, af: r`Við viljum \(\frac{Y}{X}\). Sviginn við \(Y\) lendir því í nefnaranum og sviginn við \(X\) í teljaranum.` }
          ], svar: r`\[ G(s) = \frac{2(s + 2)}{s^2 + 5s + 3} \] Stuðlarnir við \(y\) lesast beint í nefnaranum og stuðlarnir við \(x\) í teljaranum.` },
        { t: "syni", n: "Gormur sem er dreginn til", s: r`Á könnun í september 2026 var massi \(m\) festur við vegg með dempara \(c\) og dreginn með gormi \(k\) sem hefur endafærsluna \(u\). Diffurjafnan er \(m\,y'' + c\,y' + k\,y = k\,u\). Finndu \(G(s)\) og athugaðu hvort það sé trúverðugt.`,
          skref: [
            { h: "Varpaðu", e: r`\[ (m\,s^2 + c\,s + k)\,Y = k\,U \]`, af: r`Bókstafirnir \(m\), \(c\) og \(k\) eru fastar og fylgja með.` },
            { h: "Deildu", e: r`\[ G(s) = \frac{k}{m\,s^2 + c\,s + k} \]`, af: r`Sama aðferð með táknum og með tölum.` },
            { h: "Athugaðu jafnvægið", e: r`Settu \(s = 0\): \(G(0) = \frac{k}{k} = 1\).`, af: "Ef þú dregur endann á gorminum um 1 cm og bíður, hefur massinn líka færst um 1 cm. Það passar við tilfinninguna." }
          ], svar: r`\[ G(s) = \frac{k}{m\,s^2 + c\,s + k} \]` },
        { t: "syni", n: "Til baka að diffurjöfnu", s: r`Hvaða diffurjafna á við \(G(s) = \frac{3s + 1}{s^2 - 3s + 2}\)?`,
          skref: [
            { h: "Margfaldaðu í kross", e: r`\[ (s^2 - 3s + 2)\,Y = (3s + 1)\,U \]`, af: r`\(\frac{Y}{U} = \frac{T}{N}\) þýðir \(N\,Y = T\,U\).` },
            { h: "Margfaldaðu upp úr svigunum", e: r`\[ s^2\,Y - 3\,s\,Y + 2\,Y = 3\,s\,U + U \]`, af: "Þá sést hver liður fyrir sig." },
            { h: "Skiptu s út fyrir afleiður", e: r`\[ y'' - 3y' + 2y = 3u' + u \]`, af: "Hvert s er ein afleiða." }
          ], svar: r`Þetta er dæmi 11.1.1 c í hefti. Rætur nefnarans eru 1 og 2, báðar jákvæðar, svo kerfið er óstöðugt.` },
        { t: "spurn", q: r`Hvert er yfirfærslufall \(y' + 5y = u\)? (dæmi 11.1.1 a í hefti)`, o: [r`\(\frac{1}{s + 5}\)`, r`\(\frac{1}{s + 1}\)`, r`\(s + 5\)`, r`\(\frac{5}{s + 1}\)`], a: 0, ut: r`\((s + 5)\,Y = U\). Í handskrifuðu lausninni stendur \(\frac{1}{s + 1}\), en það er villa.`, ov: { 1: r`Svona stendur í handskrifuðu lausninni, en það er villa. Hver er stuðullinn við \(y\)?`, 2: r`Þetta er \(\frac{U}{Y}\). Yfirfærslufall er úttak deilt með inntaki.`, 3: r`Talan 5 er við \(y\), svo hún á heima í nefnaranum.` } },
        { t: "leid", id: "yf1", n: "Finndu G(s)", make() {
          const a = R(2, 7), b = R(1, 9), c = R(1, 4), d = R(1, 6), n = P([1, 2]);
          return { t: "Diffurjafna með öllu á sömu hlið", s: r`Sama gerð og dæmi 11.1.1 d í hefti. \[ ${dj([n, a, b], "y")}${sg(-c, "u'")}${sg(d, "u")} = 0 \] Inntakið er \(u\) og úttakið \(y\).`, skref: [
            { q: r`Færðu inntaksliðina yfir á hægri hliðina. Hvað stendur þar?`, o: [r`\(${co(c, "u'")} - ${co(d, "u")}\)`, r`\(-${co(c, "u'")} + ${co(d, "u")}\)`, r`\(${co(c, "u'")} + ${co(d, "u")}\)`], a: 0, ov: { 1: "Liður sem færist yfir jafnaðarmerkið skiptir um formerki.", 2: "Báðir liðirnir skipta um formerki, ekki bara annar." }, h: r`Leggðu \(${co(c, "u'")}\) við og dragðu \(${co(d, "u")}\) frá báðum megin.`, ut: r`\(${dj([n, a, b], "y")} = ${co(c, "u'")} - ${co(d, "u")}\).` },
            { q: r`Varpaðu vinstri hliðinni og taktu \(Y\) út fyrir sviga. Hvað er í sviganum?`, vars: ["s"], uttr: polU([n, a, b]), tex: pol([n, a, b]), fyrir: "Svigi við Y", h: r`\(y'' \to s^2 Y\) og \(y' \to s\,Y\)`, ut: r`\((${pol([n, a, b])})\,Y\).` },
            { q: r`Hvað er í sviganum við \(U\)?`, vars: ["s"], uttr: `${c}*s-${d}`, fyrir: "Svigi við U", h: r`\(u' \to s\,U\)`, ut: r`\((${pol([c, -d])})\,U\).` },
            { q: r`Hvað er \(G(s) = \frac{Y}{U}\)?`, vars: ["s"], uttr: `(${c}*s-${d})/(${polU([n, a, b])})`, tex: r`\frac{${pol([c, -d])}}{${pol([n, a, b])}}`, fyrir: r`\(G(s) =\)`, h: "Sviginn við U fer upp og sviginn við Y niður.", ut: "Nefnarinn kemur alltaf úr y-hliðinni." }
          ], lok: r`\[ G(s) = \frac{${pol([c, -d])}}{${pol([n, a, b])}} \]` };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ G(s) = \frac{Y(s)}{U(s)} \]<p>Nefnari: stuðlarnir við \(y\). Teljari: stuðlarnir við \(u\).</p><p>Einingaþrep inn: \(Y(s) = G(s)\cdot\frac{1}{s}\).</p>`, gen: [
          { id: "fram", n: "Diffurjafna í G(s)", make() {
            const n = P([1, 1, 2, 3]), a = R(1, 8), b = R(1, 9), c = P([0, 0, 1, 2, 3]), d = R(1, 9), o = P([2, 3]), N = o === 2 ? [n, b] : [n, a, b], T = o === 2 ? [d] : c ? [c, d] : [d];
            return { t: r`Finndu yfirfærslufallið`, s: r`\[ ${dj(N, "y")} = ${dj(T, "u")} \]`, f: [{ l: r`\(G(s) =\)`, uttr: `(${polU(T)})/(${polU(N)})`, vars: ["s"], tex: r`\frac{${pol(T)}}{${pol(N)}}` }], h: ["Skiptu hverri afleiðu út fyrir s.", r`\((${pol(N)})\,Y = (${pol(T)})\,U\)`], sol: [r`Varpaðu: \((${pol(N)})\,Y = (${pol(T)})\,U\).`, r`Deildu: \(G(s) = \frac{${pol(T)}}{${pol(N)}}\).`] };
          } },
          { id: "aftur", n: "G(s) í diffurjöfnu", make() {
            const a = R(2, 8), b = R(1, 9), c = R(2, 5), d = R(1, 9), rett = `${dj([1, a, b], "y")} = ${dj([c, d], "u")}`;
            const kostir = [r`\(${rett}\)`, r`\(${dj([c, d], "y")} = ${dj([1, a, b], "u")}\)`, r`\(${dj([1, a, b], "y")} = ${dj([c, 0, d], "u")}\)`, r`\(${dj([1, a, b], "y")} = ${co(c + d, "u")}\)`];
            return { t: "Hvaða diffurjafna á við?", s: r`\[ G(s) = \frac{${pol([c, d])}}{${pol([1, a, b])}} \]`, mc: { q: "Veldu rétta jöfnu.", o: kostir, a: 0 }, h: ["Margfaldaðu í kross: nefnari sinnum Y er teljari sinnum U.", "Hvert s er ein afleiða."], sol: [r`\((${pol([1, a, b])})\,Y = (${pol([c, d])})\,U\).`, r`Skiptu \(s\) út fyrir afleiður: \(${rett}\).`] };
          } },
          { id: "threp", n: "Y(s) við þrep", make() {
            const a = R(1, 9), k = R(2, 9), h = P([1, 2, 5, 10]);
            return { t: "Úttak í s-rúmi", s: r`Kerfi með \(G(s) = \frac{${nf(k)}}{s + ${nf(a)}}\) fær þrep með hæðina ${nf(h)}.`, f: [{ l: r`\(Y(s) =\)`, uttr: `${k * h}/(s*(s+${a}))`, vars: ["s"], tex: r`\frac{${nf(k * h)}}{s\,(s + ${nf(a)})}` }, { l: r`Jafnvægisgildi \(y(\infty)\)`, a: k * h / a }], h: [r`\(U(s) = \frac{${nf(h)}}{s}\) og \(Y = G\,U\).`, r`Lokagildi: \(\lim_{s\to 0} s\,Y(s)\).`], sol: [r`\(Y = \frac{${nf(k)}}{s + ${nf(a)}}\cdot\frac{${nf(h)}}{s} = \frac{${nf(k * h)}}{s\,(s + ${nf(a)})}\).`, r`Póllinn \(${nf(-a)}\) er neikvæður, svo lokagildisreglan gildir: \(\frac{${nf(k * h)}}{${nf(a)}} = ${nf(k * h / a)}\).`], pl: { f: fyrsta(0, k * h / a, 1 / a), xmax: 5 / a, yref: k * h / a, yl: "y" } };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 2 */
    {
      id: "polar", n: "Pólar og núll", titill: "Pólar, núllpunktar og mögnun", inn: "Þú getur sagt fyrir um hegðun kerfis með því að skoða þrjár tölur í G(s).",
      blokkir: [
        { t: "txt", h: r`<h2>Þrjár tölur til að lesa</h2>
<ul><li><b>Pólar</b> eru rætur nefnarans. Þeir ráða hversu hratt kerfið er og hvort það er stöðugt.</li>
<li><b>Núllpunktar</b> eru rætur teljarans. Þeir breyta lögun ferilsins en ekki stöðugleikanum.</li>
<li><b>Mögnun</b> er \(G(0)\). Það er jafnvægisgildið þegar inntakið er einingaþrep.</li></ul>
<p>Af hverju \(G(0)\)? Lokagildisreglan gefur \(\lim_{s\to 0} s\cdot G(s)\cdot\frac{1}{s} = G(0)\), því \(s\) styttist út.</p>
<div class="ath"><b>Stöðugleiki</b>Kerfi er stöðugt ef allir pólar hafa neikvæðan raunhluta. Einn póll með jákvæðan raunhluta nægir til að allt vaxi endalaust. Þá segir \(G(0)\) ekkert um lokagildi.</div>
<h2>Staðalform</h2>
<p>Settu \(G\) á þessi form til að lesa stærðirnar beint. Í fyrstu gerð á <b>fasti liðurinn</b> í nefnara að vera 1. Í annarri gerð á stuðullinn við \(s^2\) að vera 1.</p>
\[ \frac{K}{\tau s + 1} \qquad\qquad \frac{K\,\omega_n^2}{s^2 + 2\,\xi\,\omega_n s + \omega_n^2} \]
<p>\(K\) er mögnunin, \(\tau\) tímastuðullinn, \(\omega_n\) náttúrulega tíðnin og \(\xi\) (borið fram „ksí“) dempunarhlutfallið. Kaflinn um tímasvörun fer nánar í þau síðustu.</p>` },
        { t: "syni", n: "Fyrsta gerð á staðalform", s: r`Lokapróf 2025, spurning 1: \(2y' + 5y = u\). Finndu \(G(s)\), pólinn, mögnunina og tímastuðulinn.`,
          skref: [
            { h: "Yfirfærslufallið", e: r`\[ (2s + 5)\,Y = U \;\Rightarrow\; G(s) = \frac{1}{2s + 5} \]`, af: "Sama aðferð og í síðustu lexíu." },
            { h: "Póllinn", e: r`\(2s + 5 = 0\) gefur \(s = -2{,}5\).`, af: "Neikvæður, svo kerfið er stöðugt." },
            { h: "Láttu fasta liðinn verða 1", e: r`Deildu ofan og neðan með 5: \[ G(s) = \frac{0{,}2}{0{,}4\,s + 1} \]`, af: r`Fasti liðurinn í nefnaranum er 5. Bæði teljari og nefnari deilast með honum svo brotið breytist ekki.` },
            { h: "Lestu af", e: r`\(K = 0{,}2\) og \(\tau = 0{,}4\) s.`, af: r`Athugaðu: \(G(0) = \frac{1}{5} = 0{,}2\) og \(\tau = -\frac{1}{\text{póll}} = \frac{1}{2{,}5}\).` }
          ], svar: r`\(G(s) = \frac{0{,}2}{0{,}4s + 1}\). Einingaþrep endar í 0,2 eftir um \(4\tau = 1{,}6\) s.`, pl: { f: fyrsta(0, 0.2, 0.4), xmax: 2.4, yref: 0.2, yl: "y", marks: [{ x: 0.4, l: "τ" }, { x: 1.6, l: "4τ" }] } },
        { t: "syni", n: "Önnur gerð borin saman við staðalform", s: r`Lokapróf 2024, spurning 1: \(G(s) = \frac{1}{s^2 + 2s + 2}\). Finndu póla, \(\omega_n\), \(\xi\) og \(K\).`,
          skref: [
            { h: "Pólarnir", e: r`\[ s = \frac{-2 \pm \sqrt{4 - 8}}{2} = -1 \pm j \]`, af: "Raunhlutinn er −1, svo kerfið er stöðugt og sveiflan dvínar." },
            { h: "Berðu saman fasta liðinn", e: r`\(\omega_n^2 = 2\), svo \(\omega_n = \sqrt{2} = 1{,}414\) rad/s.`, af: r`Í staðalforminu er \(\omega_n^2\) síðasti liðurinn í nefnaranum.` },
            { h: "Berðu saman liðinn með s", e: r`\(2\,\xi\,\omega_n = 2\), svo \(\xi = \frac{1}{\omega_n} = 0{,}707\).`, af: "Liðirnir þurfa að vera eins, einn í einu." },
            { h: "Berðu saman teljarann", e: r`\(K\,\omega_n^2 = 1\), svo \(K = \frac{1}{2}\).`, af: r`Líka \(G(0) = \frac{1}{2}\).` }
          ], svar: r`Pólar \(-1 \pm j\), \(\omega_n = 1{,}414\) rad/s, \(\xi = 0{,}707\) og \(K = 0{,}5\).` },
        { t: "herma", n: "Hvað gerir núllpunkturinn?", s: r`Kerfið er \(G(s) = \frac{p\,(T s + 1)}{(s + 1)(s + p)}\). Mögnunin er alltaf \(G(0) = 1\). Núllpunkturinn er í \(s = -\frac{1}{T}\).`, w: 640, h: 215,
          breytur: [{ k: "T", n: r`\(T\)`, min: -2, max: 4, step: 0.5, v: 0 }, { k: "p", n: r`Seinni póll \(-p\), \(p\)`, min: 2, max: 6, step: 1, v: 3 }], tmax: 7, svorun: nullsv, teikna: q => pz([-1, -q.p], q.T ? -1 / q.T : null),
          jafna: q => r`\(G(s) = \frac{${q.T ? nf(q.p) + "\\,(" + pol([q.T, 1]) + ")" : nf(q.p)}}{(s + 1)(s + ${nf(q.p)})}\)`, graf: () => ({ yl: "y við þrep", yref: 1, ymin: -1.2, ymax: 3 }),
          maelar: q => [{ l: "Núllpunktur", v: q.T ? nf(-1 / q.T) : "enginn" }, { l: r`Jafnvægi \(G(0)\)`, v: 1 }],
          verkefni: [
            { q: "Láttu úttakið fara yfir jafnvægisgildið þótt pólarnir séu rauntölur.", ok: q => q.T > 1, ut: r`Núllpunktur nálægt núlli gefur upphafsspark. Yfirskot getur því komið án tvinntölupóla.` },
            { q: "Láttu úttakið byrja á að fara í öfuga átt.", ok: q => q.T < 0, ut: r`Núllpunktur hægra megin við lóðrétta ásinn gerir þetta. Kerfið er samt stöðugt, því pólarnir hafa ekki hreyfst.` }
          ] },
        { t: "spurn", q: r`Hverjir eru pólar \(G(s) = \frac{s + 4}{s^2 + 5s + 6}\)?`, o: [r`\(-2\) og \(-3\)`, r`\(-4\)`, r`\(2\) og \(3\)`, r`\(-5\) og \(-6\)`], a: 0, ut: r`\(s^2 + 5s + 6 = (s + 2)(s + 3)\).`, ov: { 1: r`\(-4\) er rót teljarans, svo það er núllpunktur.`, 2: r`Formerkið er öfugt. Þátturinn \((s + 2)\) er núll þegar \(s = -2\).`, 3: "Þetta eru stuðlarnir, ekki ræturnar. Leystu annars stigs jöfnuna." } },
        { t: "leid", id: "yf2", n: "Lestu yfirfærslufallið", make() {
          const a = R(1, 4), b = a + R(1, 4), z = P([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a && x !== b)), k = R(1, 5), c = P([2, 3, 4]), N = [c, c * (a + b), c * a * b];
          return { t: "Pólar, núllpunktur og mögnun", s: r`\[ G(s) = \frac{${k === 1 ? pol([1, z]) : nf(k) + `\\,(s + ${nf(z)})`}}{${pol(N)}} \]`, skref: [
            { q: "Hver er núllpunkturinn?", l: r`\(s\)`, a: -z, h: r`Leystu \(s + ${nf(z)} = 0\).`, ut: "Rót teljarans." },
            { q: r`Deildu nefnaranum með ${nf(c)} og finndu ræturnar. Hvor er nær núlli?`, l: r`\(p_1\)`, a: -a, h: [r`\(${pol([1, a + b, a * b])} = 0\)`, r`Tvær tölur með summuna ${nf(a + b)} og margfeldið ${nf(a * b)}.`], ut: r`\((s + ${nf(a)})(s + ${nf(b)})\).` },
            { q: "Hver er hinn póllinn?", l: r`\(p_2\)`, a: -b, h: r`Margfeldi pólanna er \(${nf(a * b)}\).`, ut: r`\(p_2 = ${nf(-b)}\).` },
            { q: "Er kerfið stöðugt?", o: ["Já, báðir pólar eru neikvæðir", "Já, því núllpunkturinn er neikvæður", "Nei"], a: 0, ov: { 1: "Núllpunktar hafa engin áhrif á stöðugleika. Hvaða tölur skipta máli?", 2: "Skoðaðu formerkin á pólunum aftur." }, ut: "Bara pólarnir ráða." },
            { q: r`Hvert er jafnvægisgildið við einingaþrep, \(G(0)\)? Notaðu upphaflega brotið.`, l: r`\(G(0)\)`, a: k * z / (c * a * b), h: r`\(\frac{${nf(k)}\cdot ${nf(z)}}{${nf(c * a * b)}}\)`, ut: r`Allir liðir með \(s\) hverfa: \(\frac{${nf(k * z)}}{${nf(c * a * b)}} = ${nf(k * z / (c * a * b))}\).` },
            { q: "Hægari póllinn ræður tímanum. Um það bil hversu lengi er kerfið að ná jafnvægi (4τ)?", l: r`\(4\tau\)`, a: 4 / a, u: "s", h: r`\(\tau = \frac{1}{${nf(a)}}\)`, ut: r`Póllinn næst núlli dvínar hægast: \(\tau = \frac{1}{${nf(a)}}\) s.` }
          ], lok: r`Pólar \(${nf(-a)}\) og \(${nf(-b)}\), núllpunktur \(${nf(-z)}\) og mögnun \(${nf(k * z / (c * a * b))}\).` };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Pólar: nefnari = 0. Núllpunktar: teljari = 0. Mögnun: \(G(0)\).</p>\[ \frac{b}{a_1 s + a_0} = \frac{b/a_0}{(a_1/a_0)\,s + 1} \]`, gen: [
          { id: "stadal1", n: "Fyrsta gerð", make() {
            const K = P([0.5, 2, 3, 5, 10]), tau = P([0.1, 0.5, 2, 4, 5]), a0 = P([2, 4, 5, 10]);
            return { t: r`Finndu \(K\), \(\tau\) og pólinn`, s: r`\[ G(s) = \frac{${nf(K * a0)}}{${pol([+(tau * a0).toFixed(6), a0])}} \]`, f: [{ l: r`\(K\)`, a: K }, { l: r`\(\tau\)`, a: tau, u: "s" }, { l: "Póll", a: -1 / tau }], h: [`Deildu ofan og neðan með ${nf(a0)} svo fasti liðurinn verði 1.`, r`Póllinn er \(-\frac{1}{\tau}\).`], sol: [r`\(G(s) = \frac{${nf(K)}}{${co(tau, "s")} + 1}\).`, r`\(K = ${nf(K)}\) og \(\tau = ${nf(tau)}\) s.`, r`Póll: \(s = -\frac{1}{${nf(tau)}} = ${nf(-1 / tau)}\).`], pl: { f: fyrsta(0, K, tau), xmax: 5 * tau, yref: K, yl: "y við einingaþrep" } };
          } },
          { id: "stadal2", n: "Önnur gerð", make() {
            const wn = P([2, 3, 4, 5, 10]), x = P([0.2, 0.25, 0.5, 0.75, 1]), K = P([0.5, 1, 2, 3]), a1 = +(2 * x * wn).toFixed(6);
            return { t: r`Finndu \(\omega_n\), \(\xi\) og \(K\)`, s: r`\[ G(s) = \frac{${nf(K * wn * wn)}}{${pol([1, a1, wn * wn])}} \]`, f: [{ l: r`\(\omega_n\)`, a: wn, u: "rad/s" }, { l: r`\(\xi\)`, a: x }, { l: r`\(K\)`, a: K }], h: [r`\(\omega_n^2 = ${nf(wn * wn)}\) og \(2\,\xi\,\omega_n = ${nf(a1)}\).`, r`\(K = G(0)\)`], sol: [r`\(\omega_n = \sqrt{${nf(wn * wn)}} = ${nf(wn)}\) rad/s.`, r`\(\xi = \frac{${nf(a1)}}{2\cdot ${nf(wn)}} = ${nf(x)}\).`, r`\(K = \frac{${nf(K * wn * wn)}}{${nf(wn * wn)}} = ${nf(K)}\).`], pl: { f: TK.onnur(K, x, wn), xmax: Math.min(8 / (x * wn), 12), yref: K, yl: "y við einingaþrep" } };
          } },
          { id: "stodugt", n: "Stöðugt eða ekki?", make() {
            const s1 = P([1, -1]), s2 = P([1, -1]), a = R(1, 6), b = R(1, 6), p = s1 * a, q = s2 * b, z = P([1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(x => [x, -x]).filter(x => x !== p && x !== q)), ok = p < 0 && q < 0;
            return { t: "Meta stöðugleika", s: r`\[ G(s) = \frac{${pol([1, -z])}}{(${pol([1, -p])})(${pol([1, -q])})} \]`, f: [{ l: "Stærri póllinn", a: Math.max(p, q) }], mc: { q: "Er kerfið stöðugt?", o: ["Stöðugt", "Óstöðugt"], a: ok ? 0 : 1, fast: 1 }, h: ["Pólarnir koma úr nefnaranum. Núllpunkturinn skiptir ekki máli hér.", "Einn jákvæður póll nægir til að kerfið sé óstöðugt."], sol: [r`Pólar: \(${nf(p)}\) og \(${nf(q)}\).`, ok ? r`Báðir eru neikvæðir, svo báðir liðir dvína. Stöðugt.` : r`Póllinn \(${nf(Math.max(p, q))}\) er jákvæður og gefur lið sem vex endalaust. Óstöðugt.`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 3 */
    {
      id: "tengingar", n: "Röð og hlið", titill: "Raðtenging og hliðtenging", inn: "Stór kerfi eru sett saman úr litlum. Tvær fyrstu reglurnar eru margföldun og samlagning.",
      blokkir: [
        { t: "txt", h: r`<h2>Hvernig á að lesa blokkrit</h2>
<ul><li><b>Ör</b> er [[merki|Stærð sem breytist með tíma, til dæmis spenna, hæð eða hraði. Í blokkriti er hún skrifuð í s-rúmi.]].</li><li><b>Kassi</b> margfaldar merkið með því sem stendur í honum.</li><li><b>Hringur</b> er summa. Formerkin við örvarnar segja hvort merkið leggst við eða dregst frá.</li><li><b>Punktur</b> er grein. Sama merkið fer í báðar áttir, það skiptist ekki.</li></ul>
<h3>Raðtenging: margfalda</h3>
${my(120, rodrit("G_1", "G_2"), "Tvær blokkir í röð með millimerkið X")}
<p>Fyrst er \(X = G_1 U\). Svo er \(Y = G_2 X\). Settu fyrri jöfnuna inn í þá seinni: \(Y = G_2 G_1 U\), svo</p>
\[ G = G_1\,G_2 \]
<h3>Hliðtenging: leggja saman</h3>
${my(180, hlidrit("G_1", "G_2"), "Tvær blokkir hlið við hlið með sameiginlegt inntak og summu")}
<p>Báðar blokkir fá sama inntakið og úttökin mætast í summunni: \(Y = G_1 U + G_2 U = (G_1 + G_2)\,U\).</p>
\[ G = G_1 + G_2 \]` },
        { t: "syni", n: "Loki og tankur í röð", s: r`Á lokaprófi 2025 stýrir loki innflæði í tank: \(G_L = \frac{K_L}{\tau_L s + 1}\) og \(G_P = \frac{1}{A\,s}\) með \(K_L = \frac{1}{60}\), \(\tau_L = 30\) s og \(A = 1\) m². Finndu yfirfærslufallið frá merki í loka að vatnshæð. Hér rennur ekkert úr tankinum.`, mynd: my(120, rodrit("G_L", "G_P", "Q_{inn}"), "Loki og tankur í röð"),
          skref: [
            { h: "Þekktu tenginguna", e: r`Úttak lokans er innflæðið, og innflæðið er inntak tanksins. Það er raðtenging.`, af: "Úttak einnar blokkar fer beint inn í þá næstu án þess að neitt bætist við." },
            { h: "Margfaldaðu", e: r`\[ G = \frac{K_L}{\tau_L s + 1}\cdot\frac{1}{A\,s} = \frac{K_L}{A\,s\,(\tau_L s + 1)} \]`, af: "Teljari sinnum teljari og nefnari sinnum nefnari." },
            { h: "Settu tölurnar inn", e: r`\[ G(s) = \frac{1/60}{s\,(30s + 1)} = \frac{1}{60\,s\,(30s + 1)} \]`, af: r`Póllinn \(s = 0\) kemur úr tankinum. Hann safnar endalaust ef ekkert rennur út.` }
          ], svar: r`\[ G(s) = \frac{1}{1800\,s^2 + 60\,s} \] Pólar beggja blokkanna lifa af í raðtengingu: \(0\) og \(-\frac{1}{30}\).` },
        { t: "syni", n: "Hliðtenging sett á eitt brotastrik", s: r`Finndu \(G\) þegar \(G_1 = 3\) og \(G_2 = \frac{2}{s}\) eru hliðtengd.`, mynd: my(180, hlidrit("3", "2/s"), "Fasti og heildi hlið við hlið"),
          skref: [
            { h: "Leggðu saman", e: r`\[ G = 3 + \frac{2}{s} \]`, af: "Hliðtenging er summa." },
            { h: "Finndu samnefnara", e: r`\[ G = \frac{3s}{s} + \frac{2}{s} = \frac{3s + 2}{s} \]`, af: "Talan 3 er brot með nefnarann 1 og er lengd með s." }
          ], svar: r`\[ G(s) = \frac{3s + 2}{s} \] Þetta er PI-stýring, sem þú hittir aftur í kaflanum um stýringar. Hliðtengingin bjó til núllpunkt í \(-\frac{2}{3}\).` },
        { t: "spurn", q: r`Merki \(U = 6\) kemur að grein og fer í tvær áttir. Hvað er merkið stórt í hvorri grein?`, mynd: my(180, hlidrit("G_1", "G_2"), "Grein sem fer í tvær blokkir"), o: ["6 í báðum", "3 í hvorri", "12 samtals í hvorri"], a: 0, ut: "Merki er upplýsingar, ekki vatn eða straumur. Sama gildið er lesið á tveimur stöðum.", ov: { 1: "Það ætti við um vatn í pípum. Í blokkriti er merkið upplýsingar sem afritast.", 2: "Greinin magnar ekki merkið. Aðeins kassar margfalda." } },
        { t: "leid", id: "yf3", n: "Bæði í einu", make() {
          const k = R(2, 6), a = R(1, 5), b = R(1, 5), c = R(1, 4);
          const mynd = my(200, D.lina(50, 90, 90, 90) + D.punktur(90, 90) + vir([[90, 90], [90, 45], [150, 45]]) + vir([[90, 90], [90, 140], [150, 140]]) + bl(200, 45, nf(k), 100) + bl(200, 140, nf(c) + "/(s + " + nf(a) + ")", 100) + vir([[250, 45], [320, 45], [320, 77]]) + vir([[250, 140], [320, 140], [320, 103]]) + summa(320, 90, { u: "+", n: "+" }) + vir([[333, 90], [410, 90]]) + bl(465, 90, "1/(s + " + nf(b) + ")", 110) + vir([[520, 90], [590, 90]]) + m(32, 95, "U") + m(372, 78, "X", { c: A }) + m(608, 95, "Y"), "Hliðtenging tveggja blokka sem er svo raðtengd við þriðju blokkina");
          return { t: "Einfaldaðu í tveimur skrefum", s: "Finndu yfirfærslufallið frá U til Y.", mynd, skref: [
            { q: "Hvað á að einfalda fyrst?", o: ["Hliðtenginguna vinstra megin", "Raðtengingu neðri blokkarinnar við þá síðustu"], a: 0, ov: { 1: "Summan er á milli þeirra, svo þær eru ekki beint í röð. Neðri blokkin er bara annar hluti merkisins X." }, ut: "Þegar hún er orðin ein blokk er allt í röð." },
            { q: r`Leggðu saman: \(${nf(k)} + \frac{${nf(c)}}{s + ${nf(a)}}\). Settu á eitt brotastrik með nefnarann \(s + ${nf(a)}\). Hver er teljarinn?`, vars: ["s"], uttr: `${k}*s+${k * a + c}`, fyrir: "Teljari", h: [r`\(${nf(k)} = \frac{${nf(k)}(s + ${nf(a)})}{s + ${nf(a)}}\)`, r`\(${nf(k)}s + ${nf(k * a)} + ${nf(c)}\)`], ut: r`\(\frac{${pol([k, k * a + c])}}{s + ${nf(a)}}\).` },
            { q: r`Margfaldaðu með \(\frac{1}{s + ${nf(b)}}\). Hvað er \(G(s)\)?`, vars: ["s"], uttr: `(${k}*s+${k * a + c})/((s+${a})*(s+${b}))`, tex: r`\frac{${pol([k, k * a + c])}}{(s + ${nf(a)})(s + ${nf(b)})}`, fyrir: r`\(G(s) =\)`, h: "Settu sviga utan um hvorn þátt í nefnaranum.", ut: "Pólar beggja blokka eru í nefnaranum." },
            { q: r`Hver er mögnunin \(G(0)\)?`, l: r`\(G(0)\)`, a: (k * a + c) / (a * b), h: r`\(\frac{${nf(k * a + c)}}{${nf(a)}\cdot ${nf(b)}}\)`, ut: r`Athugaðu með blokkunum: \(\left(${nf(k)} + \frac{${nf(c)}}{${nf(a)}}\right)\cdot\frac{1}{${nf(b)}} = ${nf((k + c / a) / b)}\).` }
          ], lok: r`\[ G(s) = \frac{${pol([k, k * a + c])}}{(s + ${nf(a)})(s + ${nf(b)})} \]` };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \text{röð: } G_1 G_2 \]\[ \text{hlið: } G_1 + G_2 \]<p>Mínus við summuna gefur \(G_1 - G_2\).</p>`, gen: [
          { id: "rod", n: "Röð", make() {
            const k = R(1, 6), a = R(1, 6), c = R(1, 6), b = R(1, 6);
            return { t: "Raðtenging", s: r`\[ G_1 = \frac{${nf(k)}}{s + ${nf(a)}}, \qquad G_2 = \frac{${nf(c)}}{s + ${nf(b)}} \]`, mynd: my(120, rodrit("G_1", "G_2"), "Raðtenging"), f: [{ l: r`\(G(s) =\)`, uttr: `${k * c}/((s+${a})*(s+${b}))`, vars: ["s"], tex: r`\frac{${nf(k * c)}}{(s + ${nf(a)})(s + ${nf(b)})}` }, { l: r`\(G(0)\)`, a: k * c / (a * b) }], h: ["Margfaldaðu teljara saman og nefnara saman.", r`Fyrir mögnunina: settu \(s = 0\).`], sol: [r`\(G = \frac{${nf(k)}\cdot ${nf(c)}}{(s + ${nf(a)})(s + ${nf(b)})}\).`, r`\(G(0) = \frac{${nf(k * c)}}{${nf(a * b)}} = ${nf(k * c / (a * b))}\).`] };
          } },
          { id: "hlid", n: "Hlið", make() {
            const k = R(1, 5), a = R(1, 5), c = R(1, 5), b = a + R(1, 4), f = P([1, -1]), T = [k + f * c, k * b + f * c * a];
            return { t: "Hliðtenging", s: r`\[ G_1 = \frac{${nf(k)}}{s + ${nf(a)}}, \qquad G_2 = \frac{${nf(c)}}{s + ${nf(b)}} \] Settu summuna á brotastrik með nefnarann \((s + ${nf(a)})(s + ${nf(b)})\).`, mynd: my(180, hlidrit("G_1", "G_2", f > 0 ? "+" : "−"), "Hliðtenging"), f: [{ l: "Teljari", uttr: `${k}*(s+${b})+(${f * c})*(s+${a})`, vars: ["s"], tex: pol(T) }], h: ["Skoðaðu formerkið við neðri örina í summuna.", r`\(${nf(k)}(s + ${nf(b)}) ${f > 0 ? "+" : "-"} ${nf(c)}(s + ${nf(a)})\)`], sol: [r`\(G = G_1 ${f > 0 ? "+" : "-"} G_2\).`, r`Teljari: \(${nf(k)}(s + ${nf(b)}) ${f > 0 ? "+" : "-"} ${nf(c)}(s + ${nf(a)})\).`, r`Margfaldaðu út: \(${pol(T)}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 4 */
    {
      id: "afturvirkni", n: "Afturvirkni", titill: "Afturvirkni: G/(1 + GH)", inn: "Mikilvægasta formúlan í blokkritum. Þú leiðir hana út sjálf eða sjálfur, þá gleymist hún ekki.",
      blokkir: [
        { t: "txt", h: r`<h2>Kerfi sem fylgist með sjálfu sér</h2>
<p>Í sturtu finnur þú hitann, berð hann saman við það sem þú vilt og snýrð krananum. Úttakið hefur áhrif á inntakið. Það heitir [[afturvirkni|Á ensku feedback. Úttakið er mælt og sent til baka þangað sem það er borið saman við inntakið.]].</p>
${my(200, aftrit({}), "Afturvirkni: inntak U, skekkja E, blokk G, úttak Y og mæling H til baka með mínus")}
<ul><li>\(U\) er óskgildið, það sem þú vilt.</li><li>\(H\,Y\) er mælingin sem kemur til baka.</li><li>\(E = U - H\,Y\) er [[skekkjan|Munurinn á því sem þú vilt og því sem mælist.]].</li><li>\(G\) er kerfið og stýringin.</li></ul>
<p>Mínusinn skiptir öllu. Ef úttakið er of hátt verður skekkjan minni og kerfið dregur úr. Þetta er <b>neikvæð</b> afturvirkni.</p>` },
        { t: "syni", n: "Leiðum út formúluna", s: r`Finndu \(\frac{Y}{U}\) fyrir lykkjuna á myndinni.`, mynd: my(200, aftrit({}), "Afturvirkni"),
          skref: [
            { h: "Skrifaðu jöfnu fyrir summuna", e: r`\[ E = U - H\,Y \]`, af: r`Inn í hringinn koma \(U\) með plús og \(H\,Y\) með mínus.` },
            { h: "Skrifaðu jöfnu fyrir blokkina", e: r`\[ Y = G\,E \]`, af: "Kassi margfaldar það sem kemur inn í hann." },
            { h: "Settu fyrri jöfnuna inn í þá seinni", e: r`\[ Y = G\,(U - H\,Y) = G\,U - G\,H\,Y \]`, af: r`Þá hverfur \(E\) og aðeins \(U\) og \(Y\) eru eftir.` },
            { h: "Safnaðu Y vinstra megin", e: r`\[ Y + G\,H\,Y = G\,U \]`, af: r`\(Y\) kemur fyrir báðum megin. Leggðu \(G\,H\,Y\) við báðar hliðar.` },
            { h: "Taktu Y út fyrir sviga", e: r`\[ (1 + G\,H)\,Y = G\,U \]`, af: r`\(Y\) eitt og sér er \(1\cdot Y\). Þaðan kemur talan 1.` },
            { h: "Deildu", e: r`\[ \frac{Y}{U} = \frac{G}{1 + G\,H} \]`, af: r`Deilt er með \((1 + G\,H)\) og með \(U\) báðum megin.` }
          ], svar: r`\[ \frac{Y}{U} = \frac{G}{1 + G\,H} \] Ofan strikið er leiðin beint áfram. Neðan strikið er 1 plús allur hringurinn. Ef merkið kæmi til baka með plús yrði mínus: \(\frac{G}{1 - G\,H}\).` },
        { t: "syni", n: "Með tölum", s: r`Finndu yfirfærslufallið þegar \(G = \frac{10}{s + 2}\) og \(H = 1\).`, mynd: my(200, aftrit({ G: "10/(s + 2)", H: "1", B: "Y" }), "Lykkja með fyrstu gerðar kerfi"),
          skref: [
            { h: "Settu í formúluna", e: r`\[ \frac{\frac{10}{s + 2}}{1 + \frac{10}{s + 2}} \]`, af: "Settu bara inn og einfaldaðu í næsta skrefi." },
            { h: "Margfaldaðu ofan og neðan með (s + 2)", e: r`\[ \frac{10}{(s + 2) + 10} = \frac{10}{s + 12} \]`, af: r`Þannig hverfa smábrotin. Mundu að 1 margfaldast líka og verður \((s + 2)\).` },
            { h: "Berðu saman við kerfið án lykkju", e: r`Póllinn fór úr \(-2\) í \(-12\) og tímastuðullinn úr 0,5 s í 0,083 s.`, af: "Afturvirkni gerði kerfið sexfalt hraðara. Það er aðalástæðan fyrir því að hún er notuð." }
          ], svar: r`\(\frac{10}{s + 12}\). Einingaþrep endar í \(\frac{10}{12} = 0{,}833\), svo skekkjan í jafnvægi er 0,167.`, pl: { ferlar: [{ f: fyrsta(0, 10 / 12, 1 / 12), l: "með afturvirkni" }, { f: t => (1 - Math.exp(-2 * t)) * 10 / 12, l: "án, sama lokagildi", dash: "6 5" }], xmax: 2.5, yl: "y" } },
        { t: "leid", id: "yf4", fast: true, n: "Leiddu formúluna út", make: () => ({ t: "Leiddu út G/(1 + GH) án þess að kíkja", s: "Notaðu merkin á myndinni. Mælingin kemur til baka með mínus.", mynd: my(200, aftrit({ B: 0 }), "Afturvirkni"), skref: [
            { q: r`Hvaða merki fer úr blokkinni \(H\)?`, vars: ["G", "H", "Y", "U"], uttr: "H*Y", fyrir: "Mælingin", h: r`Inn í \(H\) kemur \(Y\).`, ut: r`Kassi margfaldar: \(H\,Y\).` },
            { q: r`Hvað er \(E\)?`, vars: ["U", "H", "Y"], uttr: "U-H*Y", fyrir: r`\(E =\)`, h: "Skoðaðu formerkin við hringinn.", ut: r`\(U\) með plús og \(H\,Y\) með mínus.` },
            { q: r`\(Y = G\,E\). Settu \(E\) inn. Hvað er hægri hliðin?`, vars: ["G", "H", "U", "Y"], uttr: "G*(U-H*Y)", fyrir: r`\(Y =\)`, h: r`\(G\) margfaldast við allan svigann.`, ut: r`\(Y = G\,U - G\,H\,Y\).` },
            { q: r`Færðu \(G\,H\,Y\) yfir og taktu \(Y\) út fyrir sviga. Hvað stendur í sviganum?`, vars: ["G", "H"], uttr: "1+G*H", fyrir: "Svigi", h: r`\(Y + G\,H\,Y = (\;?\;)\,Y\)`, ut: r`\((1 + G\,H)\,Y = G\,U\).` },
            { q: r`Hvað er \(\frac{Y}{U}\)?`, vars: ["G", "H"], uttr: "G/(1+G*H)", fyrir: r`\(\frac{Y}{U} =\)`, h: "Deildu með sviganum.", ut: "Áfram deilt með einum plús hringnum." },
            { q: r`Hvað breytist ef merkið kemur til baka með plús?`, o: [r`Nefnarinn verður \(1 - G\,H\)`, r`Teljarinn verður \(-G\)`, "Ekkert"], a: 0, ov: { 1: r`Leiðin áfram er óbreytt. Skoðaðu hvaða formerki \(G\,H\,Y\) fær þegar það er fært yfir.`, 2: r`Þá er \(E = U + H\,Y\). Rektu þig áfram.` }, ut: r`\(E = U + H\,Y\) gefur \(Y - G\,H\,Y = G\,U\).` }
          ], lok: r`\[ \frac{Y}{U} = \frac{G}{1 + G\,H} \]` }) },
        { t: "herma", n: "Skrúfaðu upp í mögnuninni", s: r`Kerfið \(\frac{1}{10s + 1}\) hefur tímastuðulinn 10 s eitt og sér. Nú er það í lykkju með mögnunina \(K\) og óskgildið 1. Tölurnar á örvunum breytast í rauntíma.`, w: 640, h: 200,
          breytur: [{ k: "K", n: r`Mögnun \(K\)`, min: 1, max: 40, step: 1, v: 1 }], tmax: 20, svorun: p => fyrsta(0, p.K / (1 + p.K), 10 / (1 + p.K)), teikna: (p, t, y) => lykkja(p.K, y),
          jafna: p => r`\(\frac{Y}{U} = \frac{${nf(p.K)}}{10s + 1 + ${nf(p.K)}} = \frac{${nf(p.K / (1 + p.K))}}{${nf(10 / (1 + p.K))}\,s + 1}\)`, graf: p => ({ yl: "y", ymin: 0, ymax: 1.1, hmarks: [{ y: 1, l: "óskgildi" }] }),
          maelar: p => [{ l: "Jafnvægisgildi", v: p.K / (1 + p.K) }, { l: "Skekkja í jafnvægi", v: 1 / (1 + p.K) }, { l: "Tímastuðull", v: 10 / (1 + p.K), u: "s" }],
          verkefni: [
            { q: "Náðu skekkjunni í jafnvægi niður í 0,1 eða minna með sem minnstri mögnun.", ok: p => p.K === 9, ut: r`Skekkjan er \(\frac{1}{1 + K}\). Með \(K = 9\) er hún 0,1.` },
            { q: "Láttu kerfið ná jafnvægi á einni sekúndu (4τ = 1 s).", ok: p => p.K === 39, ut: r`\(\tau = \frac{10}{1 + K} = 0{,}25\) s gefur \(K = 39\). Skoðaðu líka hversu stórt stýrimerkið er í byrjun.` }
          ] },
        { t: "spurn", q: r`\(G = \frac{4}{s}\) og \(H = 1\) með neikvæðri afturvirkni. Hvert er heildaryfirfærslufallið?`, o: [r`\(\frac{4}{s + 4}\)`, r`\(\frac{4}{s + 1}\)`, r`\(\frac{4}{s - 4}\)`, r`\(\frac{4}{5s}\)`], a: 0, ut: r`Margfaldaðu ofan og neðan í \(\frac{4/s}{1 + 4/s}\) með \(s\).`, ov: { 1: r`\(1\cdot s + \frac{4}{s}\cdot s = s + 4\). Hvort tveggja margfaldast með \(s\).`, 2: "Mínus í nefnara kemur við jákvæða afturvirkni.", 3: r`\(1 + \frac{4}{s}\) er \(\frac{s + 4}{s}\), ekki \(\frac{5}{s}\). Það þarf samnefnara.` } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \frac{Y}{U} = \frac{G}{1 + G\,H} \]<p>Flýtileið þegar \(G = \frac{T}{N}\) og \(H = h\) er tala:</p>\[ \frac{T}{N + h\,T} \]<p>Mínus við summuna gefur plús í nefnara, og öfugt.</p>`, gen: [
          { id: "f1", n: "Fyrsta gerð", make() {
            const K = R(2, 20), a = R(1, 6), T = P([1, 1, 2, 5]), h = P([1, 1, 2, 0.5]), n = a + h * K;
            return { t: "Lokuð lykkja", s: r`\[ G(s) = \frac{${nf(K)}}{${pol([T, a])}}, \qquad H = ${nf(h)} \]`, mynd: my(200, aftrit({}), "Afturvirkni"), f: [{ l: r`\(\frac{Y}{U} =\)`, uttr: `${K}/(${T}*s+${n})`, vars: ["s"], tex: r`\frac{${nf(K)}}{${pol([T, n])}}` }, { l: "Jafnvægisgildi við einingaþrep", a: K / n }, { l: "Tímastuðull", a: T / n, u: "s" }], h: [r`Margfaldaðu ofan og neðan með \((${pol([T, a])})\).`, r`Nefnarinn verður \(${pol([T, a])} + ${nf(h)}\cdot ${nf(K)}\).`],
              sol: [r`\(\frac{${nf(K)}}{${pol([T, a])} + ${nf(h * K)}} = \frac{${nf(K)}}{${pol([T, n])}}\).`, r`\(s = 0\): \(\frac{${nf(K)}}{${nf(n)}} = ${nf(K / n)}\).`, r`\(\tau = \frac{${nf(T)}}{${nf(n)}} = ${nf(T / n)}\) s. Án afturvirkni var hann \(\frac{${nf(T)}}{${nf(a)}} = ${nf(T / a)}\) s.`], pl: { f: fyrsta(0, K / n, T / n), xmax: 5 * T / n, yref: K / n, yl: "y" } };
          } },
          { id: "f2", n: "Önnur gerð", make() {
            const a = R(1, 8), K = P([4, 9, 16, 25, 36]), wn = Math.sqrt(K);
            return { t: "Heildi og fyrsta gerð í lykkju", s: r`\[ G(s) = \frac{${nf(K)}}{s\,(s + ${nf(a)})}, \qquad H = 1 \]`, mynd: my(200, aftrit({ H: "1", B: "Y" }), "Afturvirkni"), f: [{ l: r`\(\frac{Y}{U} =\)`, uttr: `${K}/(s^2+${a}*s+${K})`, vars: ["s"], tex: r`\frac{${nf(K)}}{${pol([1, a, K])}}` }, { l: r`\(\omega_n\)`, a: wn, u: "rad/s" }, { l: r`\(\xi\)`, a: a / (2 * wn) }], h: [r`Margfaldaðu ofan og neðan með \(s(s + ${nf(a)})\).`, r`\(\omega_n^2 = ${nf(K)}\) og \(2\,\xi\,\omega_n = ${nf(a)}\).`],
              sol: [r`Nefnari: \(s(s + ${nf(a)}) + ${nf(K)} = ${pol([1, a, K])}\).`, r`\(\omega_n = \sqrt{${nf(K)}} = ${nf(wn)}\) rad/s.`, r`\(\xi = \frac{${nf(a)}}{2\cdot ${nf(wn)}} = ${nf(a / (2 * wn))}\).`], pl: { f: TK.onnur(1, a / (2 * wn), wn), xmax: Math.min(12, 10 / a), yref: 1, yl: "y" } };
          } },
          { id: "takn", n: "Formerki", make() {
            const K = R(2, 9), a = K + R(1, 6), f = P([1, -1]), n = a - f * K;
            return { t: "Skoðaðu formerkið við summuna", s: r`\[ G(s) = \frac{${nf(K)}}{s + ${nf(a)}}, \qquad H = 1 \] Merkið kemur til baka með ${f > 0 ? "plús" : "mínus"}.`, mynd: my(200, aftrit({ f: f > 0 ? "+" : "−", B: "Y", H: "1", G: nf(K) + "/(s + " + nf(a) + ")" }), "Lykkja, athugaðu formerkið"), f: [{ l: r`\(\frac{Y}{U} =\)`, uttr: `${K}/(s+${n})`, vars: ["s"], tex: r`\frac{${nf(K)}}{s + ${nf(n)}}` }], h: [r`\(E = U ${f > 0 ? "+" : "-"} Y\)`, r`Nefnarinn er \(1 ${f > 0 ? "-" : "+"} G\).`], sol: [r`\(\frac{G}{1 ${f > 0 ? "-" : "+"} G}\).`, r`Margfaldaðu með \((s + ${nf(a)})\): \(\frac{${nf(K)}}{s + ${nf(a)} ${f > 0 ? "-" : "+"} ${nf(K)}} = \frac{${nf(K)}}{s + ${nf(n)}}\).`, f > 0 ? "Jákvæð afturvirkni færir pólinn nær núlli og gerir kerfið hægara." : "Neikvæð afturvirkni færir pólinn lengra til vinstri og gerir kerfið hraðara."] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 5 */
    {
      id: "innri", n: "Innri lykkjur", titill: "Lykkja inni í lykkju", inn: "Byrjaðu innst. Hver lykkja sem þú leysir verður að einum kassa og myndin minnkar.",
      blokkir: [
        { t: "txt", h: r`<h2>Uppskriftin</h2>
<ol><li>Finndu <b>innstu</b> lykkjuna. Hún hefur enga aðra lykkju inni í sér.</li><li>Sameinaðu kassa sem eru í röð innan hennar.</li><li>Notaðu \(\frac{G}{1 + G\,H}\) og settu einn kassa í staðinn.</li><li>Teiknaðu myndina aftur.</li><li>Endurtaktu þar til einn kassi er eftir.</li></ol>
<div class="ath"><b>Teiknaðu eftir hvert skref</b>Það tekur mínútu og kemur í veg fyrir flestar villur. Á prófi færðu líka stig fyrir millimyndirnar.</div>
<h3>Hvenær eru kassar í röð?</h3>
<p>Bara ef <b>ekkert</b> er á milli þeirra: engin summa og enginn greinipunktur. Ef merki er tekið út á milli \(G_1\) og \(G_2\) máttu ekki sameina þá strax.</p>
<h3>Brot í broti</h3>
<p>Í seinni lykkjunni lendir þú í broti inni í broti. Margfaldaðu ofan og neðan með innri nefnaranum og smábrotin hverfa.</p>` },
        { t: "syni", n: "Tvær lykkjur utan um sömu blokkir", s: r`Dæmi 11.1.2 a í hefti. Finndu \(\frac{Y}{U}\).`, mynd: my(230, ritA(), "Blokkrit með innri lykkju um G3 og ytri lykkju um G4"),
          skref: [
            { h: "Finndu innstu lykkjuna", e: r`Hún fer frá aftari hringnum gegnum \(G_1\) og \(G_2\) og til baka gegnum \(G_3\).`, af: r`Lykkjan um \(G_4\) umlykur hina, svo hún kemur seinna.` },
            { h: "Sameinaðu röðina", e: r`Áfram: \(G_1 G_2\). Til baka: \(G_3\).`, af: r`Ekkert er á milli \(G_1\) og \(G_2\).` },
            { h: "Notaðu formúluna", mynd: my(180, ritA2, "Innri lykkjan er orðin ein blokk"), e: r`\[ G_i = \frac{G_1 G_2}{1 + G_1 G_2 G_3} \]`, af: "Áfram deilt með einum plús hringnum. Nú er bara ein lykkja eftir." },
            { h: "Notaðu formúluna á ytri lykkjuna", e: r`\[ \frac{Y}{U} = \frac{G_i}{1 + G_i\,G_4} = \frac{\frac{G_1 G_2}{1 + G_1 G_2 G_3}}{1 + \frac{G_1 G_2 G_4}{1 + G_1 G_2 G_3}} \]`, af: r`Áfram er \(G_i\) og til baka \(G_4\).` },
            { h: "Losnaðu við smábrotin", e: r`Margfaldaðu ofan og neðan með \((1 + G_1 G_2 G_3)\): \[ \frac{Y}{U} = \frac{G_1 G_2}{1 + G_1 G_2 G_3 + G_1 G_2 G_4} \]`, af: r`Talan 1 í nefnaranum verður að \(1 + G_1 G_2 G_3\) og hinn liðurinn missir nefnarann sinn.` }
          ], svar: r`\[ \frac{Y}{U} = \frac{G_1 G_2}{1 + G_1 G_2 G_3 + G_1 G_2 G_4} \] Nefnarinn er 1 plús allar lykkjurnar.` },
        { t: "syni", n: "Greinipunktur inni í röðinni", s: r`Dæmi 11.1.2 c í hefti. Finndu \(\frac{Y}{U}\).`, mynd: my(215, ritC(), "Blokkrit með innri lykkju um G1 og G2 og ytri einingarlykkju"),
          skref: [
            { h: "Innsta lykkjan", e: r`Áfram \(G_1\), til baka \(G_2\): \[ G_i = \frac{G_1}{1 + G_1 G_2} \]`, af: r`Merkið er tekið út strax á eftir \(G_1\). Þess vegna er \(G_3\) ekki hluti af þessari lykkju.` },
            { h: "Ytri lykkjan", e: r`Áfram \(G_i G_3\). Til baka er bein lína, svo \(H = 1\): \[ \frac{G_i G_3}{1 + G_i G_3} \]`, af: "Vír án kassa margfaldar með 1." },
            { h: "Einfaldaðu", e: r`Margfaldaðu ofan og neðan með \((1 + G_1 G_2)\): \[ \frac{G_1 G_3}{1 + G_1 G_2 + G_1 G_3} \]`, af: r`Í teljaranum styttist nefnarinn út, og í nefnaranum verður 1 að \((1 + G_1 G_2)\).` },
            { h: "Síðasta blokkin er í röð", e: r`\[ \frac{Y}{U} = \frac{G_1 G_3 G_4}{1 + G_1 G_2 + G_1 G_3} \]`, af: r`\(G_4\) er utan við allar lykkjur og margfaldast bara við.` }
          ], svar: r`\[ \frac{Y}{U} = \frac{G_1 G_3 G_4}{1 + G_1 G_2 + G_1 G_3} \] \(G_4\) er ekki í nefnaranum, því engin lykkja fer gegnum hann.` },
        { t: "spurn", q: r`Af hverju má ekki byrja á að sameina \(G_1\) og \(G_3\) í \(G_1 G_3\) á þessari mynd?`, mynd: my(215, ritC(), "Blokkrit með greinipunkti á milli G1 og G3"), o: [r`Merki er tekið út á milli þeirra`, r`Þeir eru ekki á sömu línu`, r`\(G_3\) er stærri en \(G_1\)`], a: 0, ut: r`Ef þeir væru einn kassi væri ekkert merki lengur til að senda í \(G_2\).`, ov: { 1: "Þeir eru á sömu línu. Hvað er á milli þeirra?", 2: "Stærðin skiptir engu. Skoðaðu punktinn á línunni á milli þeirra." } },
        { t: "leid", id: "yf5", n: "Með tölum", make() {
          const k = R(2, 5), a = R(1, 4), c = R(1, 4), K = P([2, 3, 4, 5]), n1 = a + k * c, n2 = n1 + k * K;
          return { t: "Hraðastýring með innri lykkju", s: r`\(G_1 = \frac{${nf(k)}}{s + ${nf(a)}}\), \(G_2 = ${nf(c)}\), \(G_3 = ${nf(K)}\) og \(G_4 = 1\).`, mynd: my(215, ritC({ a: "G_1", b: nf(c), c: nf(K), d: "1" }), "Blokkrit með tölum"), skref: [
            { q: "Hvaða blokkir mynda innstu lykkjuna?", o: [r`\(G_1\) og \(G_2\)`, r`\(G_1\) og \(G_3\)`, r`\(G_3\) og \(G_4\)`], a: 0, ov: { 1: r`Merkið fer til baka gegnum \(G_2\) áður en það nær \(G_3\).`, 2: r`Þær eru báðar aftan við innri lykkjuna.` }, h: "Finndu minnsta hringinn sem örvarnar mynda.", ut: r`Áfram \(G_1\) og til baka \(G_2\).` },
            { q: r`Reiknaðu \(\frac{G_1}{1 + G_1 G_2}\).`, vars: ["s"], uttr: `${k}/(s+${n1})`, tex: r`\frac{${nf(k)}}{s + ${nf(n1)}}`, fyrir: "Innri lykkja", h: [r`Margfaldaðu ofan og neðan með \((s + ${nf(a)})\).`, r`Nefnari: \(s + ${nf(a)} + ${nf(k)}\cdot ${nf(c)}\)`], ut: r`\(\frac{${nf(k)}}{s + ${nf(a)} + ${nf(k * c)}} = \frac{${nf(k)}}{s + ${nf(n1)}}\).` },
            { q: r`Hvað er áfram-leiðin í ytri lykkjunni, með \(G_3 = ${nf(K)}\)?`, vars: ["s"], uttr: `${k * K}/(s+${n1})`, tex: r`\frac{${nf(k * K)}}{s + ${nf(n1)}}`, fyrir: "Áfram", h: "Innri lykkjan er nú einn kassi í röð við G₃.", ut: r`\(${nf(K)}\cdot\frac{${nf(k)}}{s + ${nf(n1)}}\).` },
            { q: r`Lokaðu ytri lykkjunni með \(H = 1\).`, vars: ["s"], uttr: `${k * K}/(s+${n2})`, tex: r`\frac{${nf(k * K)}}{s + ${nf(n2)}}`, fyrir: r`\(\frac{Y}{U} =\)`, h: r`Nefnari: \(s + ${nf(n1)} + ${nf(k * K)}\)`, ut: r`\(\frac{${nf(k * K)}}{s + ${nf(n2)}}\).` },
            { q: "Hvert er jafnvægisgildið við einingaþrep?", l: r`\(y(\infty)\)`, a: k * K / n2, h: r`Settu \(s = 0\).`, ut: r`\(\frac{${nf(k * K)}}{${nf(n2)}} = ${nf(k * K / n2)}\).` }
          ], lok: r`\[ \frac{Y}{U} = \frac{${nf(k * K)}}{s + ${nf(n2)}} \] Athugaðu með almennu formúlunni: \(\frac{G_1 G_3}{1 + G_1 G_2 + G_1 G_3}\).`, pl: { f: fyrsta(0, k * K / n2, 1 / n2), xmax: 5 / n2, yref: k * K / n2, yl: "y" } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3><ol><li>Innsta lykkjan fyrst.</li><li>\(\frac{\text{áfram}}{1 + \text{hringur}}\)</li><li>Teiknaðu aftur.</li></ol><p>Prófun: settu alla kassa jafna 1. Þá á svarið að vera tala sem þú getur rakið á myndinni.</p>`, gen: [
          { id: "takn5", n: "Með táknum", make() {
            const V = ["G1", "G2", "G3", "G4"], g = P([0, 1, 2, 3]);
            const q = [
              { mynd: my(230, ritA(), "Tvær lykkjur"), u: "G1*G2/(1+G1*G2*G3+G1*G2*G4)", x: r`\frac{G_1 G_2}{1 + G_1 G_2 G_3 + G_1 G_2 G_4}`, s: [r`Innri lykkja: \(\frac{G_1 G_2}{1 + G_1 G_2 G_3}\).`, r`Ytri lykkja með \(G_4\): margfaldaðu ofan og neðan með \((1 + G_1 G_2 G_3)\).`], n: "Kassarnir heita G₁ og G₂ áfram, G₃ í innri lykkju og G₄ í ytri." },
              { mynd: my(215, ritC(), "Tvær lykkjur og blokk í röð"), u: "G1*G3*G4/(1+G1*G2+G1*G3)", x: r`\frac{G_1 G_3 G_4}{1 + G_1 G_2 + G_1 G_3}`, s: [r`Innri lykkja: \(\frac{G_1}{1 + G_1 G_2}\).`, r`Ytri lykkja með \(H = 1\): \(\frac{G_1 G_3}{1 + G_1 G_2 + G_1 G_3}\).`, r`\(G_4\) er í röð.`], n: "Ytri lykkjan er bein lína til baka." },
              { mynd: my(230, ritA({ a: "G_1", b: "G_3", c: "G_2", d: "1" }), "Tvær lykkjur, ytri er einingarlykkja"), u: "G1*G3/(1+G1*G3*G2+G1*G3)", x: r`\frac{G_1 G_3}{1 + G_1 G_2 G_3 + G_1 G_3}`, s: [r`Innri lykkja: \(\frac{G_1 G_3}{1 + G_1 G_2 G_3}\).`, r`Ytri lykkja með \(H = 1\).`], n: "Lestu nöfnin í kössunum vel, þau eru ekki í venjulegri röð." },
              { mynd: my(215, ritC({ a: "G_2", b: "G_4", c: "G_1", d: "G_3" }), "Tvær lykkjur með öðrum nöfnum"), u: "G2*G1*G3/(1+G2*G4+G2*G1)", x: r`\frac{G_1 G_2 G_3}{1 + G_2 G_4 + G_1 G_2}`, s: [r`Innri lykkja: \(\frac{G_2}{1 + G_2 G_4}\).`, r`Ytri lykkja: \(\frac{G_1 G_2}{1 + G_2 G_4 + G_1 G_2}\).`, r`\(G_3\) er í röð.`], n: "Lestu nöfnin í kössunum vel, þau eru ekki í venjulegri röð." }
            ][g];
            return { t: r`Finndu \(\frac{Y}{U}\)`, s: q.n, mynd: q.mynd, f: [{ l: r`\(\frac{Y}{U} =\)`, uttr: q.u, vars: V, tex: q.x }], h: ["Hvaða lykkja er innst?", q.s[0]], sol: q.s.concat(r`\(\frac{Y}{U} = ${q.x}\).`) };
          } },
          { id: "tolur5", n: "Með tölum", make() {
            const k = R(2, 6), T = P([1, 2, 5]), c = R(1, 4), d = R(1, 4), n = 1 + k * c + k * d;
            return { t: "Tvær lykkjur um sama kerfi", s: r`\(G_1 = ${nf(k)}\), \(G_2 = \frac{1}{${pol([T, 1])}}\), \(G_3 = ${nf(c)}\) og \(G_4 = ${nf(d)}\).`, mynd: my(230, ritA(), "Tvær lykkjur"), f: [{ l: r`Innri lykkja \(=\)`, uttr: `${k}/(${T}*s+${1 + k * c})`, vars: ["s"], tex: r`\frac{${nf(k)}}{${pol([T, 1 + k * c])}}` }, { l: r`\(\frac{Y}{U} =\)`, uttr: `${k}/(${T}*s+${n})`, vars: ["s"], tex: r`\frac{${nf(k)}}{${pol([T, n])}}` }, { l: "Tímastuðull", a: T / n, u: "s" }], h: [r`Áfram: \(\frac{${nf(k)}}{${pol([T, 1])}}\). Margfaldaðu ofan og neðan með \((${pol([T, 1])})\).`, r`Hver lykkja bætir við nefnarann: \(${nf(k * c)}\) og svo \(${nf(k * d)}\).`],
              sol: [r`Innri: \(\frac{${nf(k)}}{${pol([T, 1])} + ${nf(k * c)}} = \frac{${nf(k)}}{${pol([T, 1 + k * c])}}\).`, r`Ytri: \(\frac{${nf(k)}}{${pol([T, 1 + k * c])} + ${nf(k * d)}} = \frac{${nf(k)}}{${pol([T, n])}}\).`, r`\(\tau = \frac{${nf(T)}}{${nf(n)}} = ${nf(T / n)}\) s.`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 6 */
    {
      id: "faera", n: "Flæktar lykkjur", titill: "Þegar lykkjurnar flækjast", inn: "Stundum er engin lykkja innst, því þær skarast. Þá eru tvær leiðir: að færa punkt eða skrifa jöfnur.",
      blokkir: [
        { t: "txt", h: r`<h2>Leið 1: færa punkt</h2>
<p>Þú mátt færa greinipunkt eða summu fram hjá kassa ef þú bætir við kassa sem leiðréttir merkið. Reglan er: merkið í greininni á að vera nákvæmlega það sama fyrir og eftir. Þetta er úr töflu 11.1 í hefti.</p>
${REGLUR}
<div class="ex"><b>Dæmi um hugsunina</b>Greinin tekur merkið \(X\) á undan \(G\). Þú vilt taka það á eftir, þar sem merkið er \(G\,X\). Til að fá \(X\) aftur þarf að margfalda með \(\frac{1}{G}\).</div>
<h2>Leið 2: skrifa jöfnur</h2>
<p>Þessi leið virkar <b>alltaf</b>, sama hvernig myndin er:</p>
<ol><li>Gefðu merkinu á eftir hverri summu nafn.</li><li>Skrifaðu eina jöfnu fyrir hverja summu.</li><li>Notaðu innsetningu til að losna við öll merki nema \(U\) og \(Y\).</li></ol>
<p>Leið 1 er fljótlegri á einföldum myndum. Leið 2 er öruggari þegar þú sérð ekki strax hvað á að gera.</p>` },
        { t: "syni", n: "Færa greinipunkt", s: r`Dæmi 11.1.2 b í hefti. Lykkjurnar um \(H_1\) og \(H_2\) skarast. Finndu \(\frac{Y}{U}\).`, mynd: my(215, ritB(0), "Blokkrit þar sem lykkjur H1 og H2 skarast"),
          skref: [
            { h: "Finndu vandann", e: r`Lykkjan um \(H_2\) tekur merkið á milli \(G_3\) og \(G_4\). Lykkjan um \(H_1\) nær yfir þá báða. Hvorug er alveg inni í hinni.`, af: "Formúlan fyrir afturvirkni virkar bara á lykkju sem ekkert truflar." },
            { h: "Færðu greinipunktinn aftur fyrir G₄", mynd: my(215, ritB(1), "Greinipunkturinn er kominn aftan við G4 og 1/G4 er í greininni"), e: r`Settu \(\frac{1}{G_4}\) í greinina við \(H_2\).`, af: r`Merkið aftan við \(G_4\) er \(G_4\) sinnum stærra. \(\frac{1}{G_4}\) leiðréttir það.` },
            { h: "Leystu innri lykkjuna um H₁", e: r`\[ G_i = \frac{G_3 G_4}{1 + G_3 G_4 H_1} \]`, af: r`Nú er ekkert á milli \(G_3\) og \(G_4\), svo þeir eru í röð.` },
            { h: "Leystu ytri lykkjuna", e: r`Áfram \(G_1 G_2 G_i\), til baka \(\frac{H_2}{G_4}\): \[ \frac{Y}{U} = \frac{G_1 G_2 G_i}{1 + G_1 G_2 G_i\frac{H_2}{G_4}} \]`, af: "Sama formúla og áður." },
            { h: "Margfaldaðu ofan og neðan með (1 + G₃G₄H₁)", e: r`\[ \frac{Y}{U} = \frac{G_1 G_2 G_3 G_4}{1 + G_3 G_4 H_1 + G_1 G_2 G_3 H_2} \]`, af: r`Í síðasta liðnum styttist \(G_4\) út á móti \(\frac{1}{G_4}\).` }
          ], svar: r`\[ \frac{Y}{U} = \frac{G_1 G_2 G_3 G_4}{1 + G_3 G_4 H_1 + G_1 G_2 G_3 H_2} \] Lykkjurnar tvær sjást í nefnaranum, hver með sínum kössum.` },
        { t: "syni", n: "Sama hugmynd með jöfnum", s: r`Sýnidæmi úr viku 4. Finndu \(\frac{Y}{U}\) með því að skrifa jöfnur.`, mynd: my(230, ritV, "Blokkrit með jákvæðri lykkju um G1 og neikvæðri um G4"),
          skref: [
            { h: "Gefðu merkjunum nöfn", e: r`\(E\) er á eftir fyrsta hringnum og \(X\) er á eftir \(G_2\).`, af: "Þetta eru millistærðirnar sem eiga að hverfa í lokin." },
            { h: "Jafna fyrir hvern hring", e: r`Neðri hringurinn gefur \(X + Y\), sem fer í \(G_4\). Fyrsti hringurinn: \[ E = U + G_1 Y - G_4 (X + Y) \]`, af: r`Merkið úr \(G_1\) kemur inn með plús og merkið úr \(G_4\) með mínus.` },
            { h: "Jöfnur fyrir kassana", e: r`\(X = G_2 E\) og \(Y = G_3 X\). Þá er \(X = \frac{Y}{G_3}\) og \(E = \frac{Y}{G_2 G_3}\).`, af: r`Skrifaðu allt með \(Y\), því það er stærðin sem þú vilt halda.` },
            { h: "Settu inn", e: r`\[ \frac{Y}{G_2 G_3} = U + G_1 Y - G_4\frac{Y}{G_3} - G_4 Y \]`, af: r`Nú eru bara \(U\) og \(Y\) eftir.` },
            { h: "Margfaldaðu með G₂G₃ og safnaðu Y", e: r`\[ Y = G_2 G_3 U + G_1 G_2 G_3 Y - G_2 G_4 Y - G_2 G_3 G_4 Y \] \[ Y\,(1 + G_2 G_4 + G_2 G_3 G_4 - G_1 G_2 G_3) = G_2 G_3 U \]`, af: "Liðir sem færast yfir skipta um formerki." },
            { h: "Deildu", e: r`\[ \frac{Y}{U} = \frac{G_2 G_3}{1 + G_2 G_4 + G_2 G_3 G_4 - G_1 G_2 G_3} \]`, af: r`Jákvæða lykkjan um \(G_1\) fær mínus í nefnaranum.` }
          ], svar: r`\[ \frac{Y}{U} = \frac{G_2 G_3}{1 + G_2 G_4 + G_2 G_3 G_4 - G_1 G_2 G_3} \] Þetta er sama svar og fæst með því að færa punkta í lausninni úr viku 4.` },
        { t: "spurn", q: r`Merki er tekið út aftan við \(G\) og þú vilt færa greinipunktinn fram fyrir \(G\), nær inntakinu. Hvað þarf að vera í greininni?`, o: [r`\(G\)`, r`\(\frac{1}{G}\)`, "Ekkert", r`\(1 + G\)`], a: 0, ut: r`Fyrir framan er merkið \(X\) en greinin á að fá \(G\,X\). Þá þarf að margfalda með \(G\).`, ov: { 1: r`Það á við í hina áttina. Hér er merkið of lítið, því \(G\) hefur ekki margfaldað það enn.`, 2: "Þá fengi greinin annað merki en áður.", 3: r`Merkið á að verða \(G\,X\), ekki \((1 + G)\,X\).` } },
        { t: "leid", id: "yf6", fast: true, n: "Erfiðasta blokkritið í heftinu", make: () => ({ t: "Dæmi 11.1.2 d í hefti, með jöfnum", s: r`\(B\) er merkið á eftir \(G_2\) og \(V\) er merkið á eftir \(G_4\). Finndu \(\frac{Y}{U}\). Þessi liður er ekki í handskrifuðu lausnunum.`, mynd: my(245, ritD, "Blokkrit með fimm blokkum, H í afturvirkni og tveimur innri lykkjum"), skref: [
            { q: r`\(Y\) kemur úr \(G_5\), sem fær merkið \(V\). Hvað er \(Y\)?`, vars: ["G5", "V"], uttr: "G5*V", fyrir: r`\(Y =\)`, h: "Kassi margfaldar það sem kemur inn.", ut: r`\(Y = G_5 V\), svo \(V = \frac{Y}{G_5}\).` },
            { q: r`Hringurinn hægra megin fær \(G_3 B\) með plús og \(Y\) með mínus. Útkoman fer í \(G_4\). Hvað er \(V\)?`, vars: ["G3", "G4", "B", "Y"], uttr: "G4*(G3*B-Y)", tex: r`G_4\,(G_3 B - Y)`, fyrir: r`\(V =\)`, h: "Skrifaðu fyrst það sem kemur úr hringnum og margfaldaðu svo.", ut: r`\(V = G_4(G_3 B - Y)\).` },
            { q: r`Settu \(V = \frac{Y}{G_5}\) inn í síðustu jöfnu og leystu fyrir \(B\).`, vars: ["G3", "G4", "G5", "Y"], uttr: "Y*(1+G4*G5)/(G3*G4*G5)", tex: r`\frac{Y\,(1 + G_4 G_5)}{G_3 G_4 G_5}`, fyrir: r`\(B =\)`, h: [r`\(\frac{Y}{G_5} = G_4 G_3 B - G_4 Y\)`, r`Leggðu \(G_4 Y\) við og deildu með \(G_3 G_4\). Settu svo á eitt brotastrik.`], ut: r`\(G_3 G_4 B = \frac{Y}{G_5} + G_4 Y = \frac{Y(1 + G_4 G_5)}{G_5}\).` },
            { q: r`Hringirnir tveir vinstra megin: \(B = G_2\left(G_1 U - H\,B - V\right)\). Safnaðu \(B\) vinstra megin. Hvað er í sviganum við \(B\)?`, vars: ["G2", "H"], uttr: "1+G2*H", fyrir: "Svigi", h: r`\(B + G_2 H\,B = G_2 G_1 U - G_2 V\)`, ut: r`\((1 + G_2 H)\,B = G_1 G_2 U - G_2 V\).` },
            { q: r`Settu inn \(B = \frac{Y(1 + G_4 G_5)}{G_3 G_4 G_5}\) og \(V = \frac{Y}{G_5}\) og margfaldaðu alla liði með \(G_3 G_4 G_5\). Hvað verður liðurinn \(G_2 V\)?`, o: [r`\(G_2 G_3 G_4 Y\)`, r`\(G_2 G_3 G_4 G_5 Y\)`, r`\(G_2 Y\)`], a: 0, ov: { 1: r`\(V = \frac{Y}{G_5}\), svo eitt \(G_5\) styttist út.`, 2: r`Aðeins \(G_5\) styttist út. \(G_3 G_4\) standa eftir.` }, h: r`\(G_2\cdot\frac{Y}{G_5}\cdot G_3 G_4 G_5\)`, ut: r`\((1 + G_2 H)(1 + G_4 G_5)\,Y = G_1 G_2 G_3 G_4 G_5\,U - G_2 G_3 G_4\,Y\).` },
            { q: r`Einangraðu \(\frac{Y}{U}\). Teljarinn er \(G_1 G_2 G_3 G_4 G_5\). Hver er nefnarinn?`, vars: ["G2", "G3", "G4", "G5", "H"], uttr: "(1+G2*H)*(1+G4*G5)+G2*G3*G4", tex: r`(1 + G_2 H)(1 + G_4 G_5) + G_2 G_3 G_4`, fyrir: "Nefnari", h: r`Færðu \(G_2 G_3 G_4\,Y\) yfir með plús og taktu \(Y\) út fyrir sviga.`, ut: r`Lykkjurnar um \(H\) og um \(G_4 G_5\) snertast ekki, svo margfeldi þeirra kemur líka fyrir.` }
          ], lok: r`\[ \frac{Y}{U} = \frac{G_1 G_2 G_3 G_4 G_5}{(1 + G_2 H)(1 + G_4 G_5) + G_2 G_3 G_4} \]` }) },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>${REGLUR}`, gen: [
          { id: "faera1", n: "Hvaða leiðrétting?", make() {
            const k = R(2, 9), a = R(1, 6), g = P([0, 1, 2, 3]), G = r`\frac{${nf(k)}}{s + ${nf(a)}}`, Gi = r`\frac{s + ${nf(a)}}{${nf(k)}}`, U = `${k}/(s+${a})`, Ui = `(s+${a})/${k}`;
            const q = [["Greinipunktur er fyrir framan G og á að færast aftur fyrir.", 1, r`Aftan við er merkið \(G\,X\) en greinin á að fá \(X\).`], ["Greinipunktur er aftan við G og á að færast fram fyrir.", 0, r`Fyrir framan er merkið \(X\) en greinin á að fá \(G\,X\).`], ["Summa er fyrir framan G og á að færast aftur fyrir. Merkið Z kemur inn í hana.", 0, r`Áður fór \(Z\) gegnum \(G\). Það þarf það enn.`], ["Summa er aftan við G og á að færast fram fyrir. Merkið Z kemur inn í hana.", 1, r`Nú fer \(Z\) gegnum \(G\) en gerði það ekki áður. Það þarf að vega upp.`]][g];
            return { t: "Hvaða kassi leiðréttir merkið?", s: r`\(G(s) = ${G}\). ${q[0]} Hvað þarf að vera í greininni?`, f: [{ l: "Kassinn", uttr: q[1] ? Ui : U, vars: ["s"], tex: q[1] ? Gi : G }], h: ["Hvaða merki var í greininni áður? Hvaða merki er þar eftir færsluna?", q[2]], sol: [q[2], q[1] ? r`Kassinn er \(\frac{1}{G} = ${Gi}\).` : r`Kassinn er \(G = ${G}\).`] };
          } },
          { id: "tolur6", n: "Lykkjur með tölum", make() {
            const a = R(1, 4), b = R(1, 4), c = R(1, 4), d = R(1, 4), h1 = P([0.5, 1, 2]), h2 = P([0.5, 1, 2]), n = 1 + c * d * h1 + a * b * c * h2;
            return { t: "Mögnun flækts kerfis í jafnvægi", s: r`Í jafnvægi er hver kassi bara tala: \(G_1 = ${nf(a)}\), \(G_2 = ${nf(b)}\), \(G_3 = ${nf(c)}\), \(G_4 = ${nf(d)}\), \(H_1 = ${nf(h1)}\) og \(H_2 = ${nf(h2)}\).`, mynd: my(215, ritB(0), "Blokkrit með lykkjum sem skarast"), f: [{ l: r`Lykkjan um \(H_1\)`, a: c * d * h1 }, { l: r`Lykkjan um \(H_2\)`, a: a * b * c * h2 }, { l: r`\(\frac{Y}{U}\)`, a: a * b * c * d / n }], h: [r`Margfaldaðu alla kassa í hvorum hring. Lykkjan um \(H_2\) fer ekki gegnum \(G_4\).`, r`\(\frac{G_1 G_2 G_3 G_4}{1 + G_3 G_4 H_1 + G_1 G_2 G_3 H_2}\)`],
              sol: [r`\(G_3 G_4 H_1 = ${nf(c)}\cdot ${nf(d)}\cdot ${nf(h1)} = ${nf(c * d * h1)}\).`, r`\(G_1 G_2 G_3 H_2 = ${nf(a)}\cdot ${nf(b)}\cdot ${nf(c)}\cdot ${nf(h2)} = ${nf(a * b * c * h2)}\).`, r`\(\frac{Y}{U} = \frac{${nf(a * b * c * d)}}{1 + ${nf(c * d * h1)} + ${nf(a * b * c * h2)}} = ${nf(a * b * c * d / n)}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 7 */
    {
      id: "truflun", n: "Truflun, tvö inntök", titill: "Kerfi með truflun", inn: "Vindur, álag og hurð sem opnast eru líka inntök. Reiknaðu eitt í einu og leggðu saman.",
      blokkir: [
        { t: "txt", h: r`<h2>Samlagning áhrifa</h2>
<p>Kerfið er línulegt. Þess vegna má reikna áhrif hvors inntaks fyrir sig og leggja þau svo saman. Þetta heitir [[viðlegðarregla|Á ensku superposition. Úttakið við tvö inntök er summan af úttökunum við hvort um sig.]].</p>
${my(210, ritT(), "Blokkrit með stýringu S, hreyfli H, truflun R, vélrænu kerfi V og nema N")}
<p>Myndin er eins og mynd 11.4 í hefti. \(S\) er stýring, \(H\) hreyfill, \(V\) vélrænt kerfi og \(N\) nemi. [[Truflunin|Inntak sem þú ræður ekki yfir, til dæmis vindhviða eða aukið álag.]] \(R\) kemur inn á milli hreyfils og kerfis.</p>
<ol><li>Settu \(R = 0\) og finndu \(\frac{Y}{U}\).</li><li>Settu \(U = 0\) og finndu \(\frac{Y}{R}\).</li><li>Leggðu saman: \(Y = G\,U + G_R\,R\).</li></ol>
<h3>Reglan fyrir hvort um sig</h3>
<p>Nefnarinn er <b>alltaf sá sami</b>, 1 plús allur hringurinn. Teljarinn er leiðin beint frá inntakinu að úttakinu.</p>` },
        { t: "syni", n: "Leiðum bæði yfirfærsluföllin út", s: r`Finndu \(\frac{Y}{U}\) og \(\frac{Y}{R}\) fyrir kerfið á mynd 11.4.`, mynd: my(210, ritT(), "Kerfi með truflun"),
          skref: [
            { h: "Settu R = 0", e: r`Þá er summan á undan \(V\) bara vír og \(S\), \(H\) og \(V\) eru í röð: \[ \frac{Y}{U} = \frac{S\,H\,V}{1 + S\,H\,V\,N} \]`, af: "Þetta er venjuleg afturvirkni. Þetta er jafna 11.6 í hefti." },
            { h: "Settu U = 0 og teiknaðu upp á nýtt", mynd: my(200, ritT2, "Truflunin er orðin inntakið"), e: r`Truflunin er nú inntakið. Beint áfram er aðeins \(V\). Til baka er \(N\), svo \(S\), svo \(H\), með mínusnum úr fremri summunni.`, af: "Mínusinn hverfur ekki þótt U sé núll. Skekkjan er þá −N·Y." },
            { h: "Notaðu formúluna aftur", e: r`\[ \frac{Y}{R} = \frac{V}{1 + V\,N\,S\,H} \]`, af: r`Áfram er \(V\) og hringurinn er sami og áður. Þetta er jafna 11.9 í hefti.` },
            { h: "Leggðu saman", e: r`\[ Y = \frac{S\,H\,V}{1 + S\,H\,V\,N}\,U + \frac{V}{1 + S\,H\,V\,N}\,R \]`, af: "Bæði inntökin hafa áhrif á sama tíma og áhrifin leggjast saman." }
          ], svar: r`Sami nefnari, ólíkir teljarar. Ef \(S\) er stórt minnkar \(\frac{Y}{R}\). Þannig deyfir afturvirkni truflanir.` },
        { t: "spurn", q: r`Af hverju er \(S\) ekki í teljaranum á \(\frac{Y}{R}\)?`, o: ["Truflunin kemur inn á eftir S", "Stýringin slekkur á sér við truflun", r`Af því að \(U = 0\) gerir \(S\) að núlli`], a: 0, ut: r`Teljarinn er leiðin beint frá \(R\) til \(Y\). Hún fer aðeins gegnum \(V\).`, ov: { 1: r`Stýringin vinnur áfram. Hún er í nefnaranum, sem hluti af hringnum.`, 2: r`\(S\) er kassi, ekki merki. Hann hverfur ekki þótt \(U\) sé núll.` } },
        { t: "leid", id: "yf7", n: "Áhrif truflunar í jafnvægi", make() {
          const K = P([4, 8, 9, 18, 19]), a = P([1, 2]), u = P([5, 10, 20]), rr = P([-4, -2, 2, 5]), n = a + K;
          return { t: "Óskgildi og truflun á sama tíma", s: r`\(S = ${nf(K)}\), \(H = 1\), \(V = \frac{1}{s + ${nf(a)}}\) og \(N = 1\). Óskgildið er þrep upp í ${nf(u)} og truflunin er þrep í ${nf(rr)}.`, mynd: my(210, ritT({ S: nf(K), H: "1", V: "1/(s + " + nf(a) + ")", N: "1" }), "Kerfi með tölum"), skref: [
            { q: r`Settu \(R = 0\). Hvað er \(\frac{Y}{U}\)?`, vars: ["s"], uttr: `${K}/(s+${n})`, tex: r`\frac{${nf(K)}}{s + ${nf(n)}}`, fyrir: r`\(\frac{Y}{U} =\)`, h: [r`Áfram: \(\frac{${nf(K)}}{s + ${nf(a)}}\), \(N = 1\).`, r`Margfaldaðu ofan og neðan með \((s + ${nf(a)})\).`], ut: r`\(\frac{${nf(K)}}{s + ${nf(a)} + ${nf(K)}}\).` },
            { q: r`Settu \(U = 0\). Hvað er \(\frac{Y}{R}\)?`, vars: ["s"], uttr: `1/(s+${n})`, tex: r`\frac{1}{s + ${nf(n)}}`, fyrir: r`\(\frac{Y}{R} =\)`, h: r`Beina leiðin er aðeins \(V\). Nefnarinn er sá sami.`, ut: r`Teljarinn er 1 í stað \(${nf(K)}\).` },
            { q: r`Hvaða jafnvægisgildi gefur óskgildið eitt og sér, \(${nf(u)}\cdot G(0)\)?`, l: r`\(y_U\)`, a: u * K / n, h: r`\(${nf(u)}\cdot\frac{${nf(K)}}{${nf(n)}}\)`, ut: r`\(y_U = ${nf(u * K / n)}\).` },
            { q: r`Hvað gefur truflunin ein og sér, \(${nf(rr)}\cdot G_R(0)\)?`, l: r`\(y_R\)`, a: rr / n, h: r`\(${nf(rr)}\cdot\frac{1}{${nf(n)}}\)`, ut: r`\(y_R = ${nf(rr / n)}\). Án afturvirkni hefði hún verið \(\frac{${nf(rr)}}{${nf(a)}} = ${nf(rr / a)}\).` },
            { q: "Hvert er úttakið í jafnvægi?", l: r`\(y(\infty)\)`, a: (u * K + rr) / n, h: "Leggðu áhrifin saman.", ut: r`\(${nf(u * K / n)}${sg(rr / n)} = ${nf((u * K + rr) / n)}\).` }
          ], lok: r`Úttakið endar í ${nf((u * K + rr) / n)} en óskgildið var ${nf(u)}. Skekkjan er ${nf(u - (u * K + rr) / n)}.` };
        } },
        { t: "herma", n: "Standast truflunina", s: r`Kerfið er \(V = \frac{1}{s + 1}\) með P-stýringu \(S = K\) og óskgildið 1. Truflunin \(R\) skellur á eftir 4 sekúndur.`, w: 640, h: 215,
          breytur: [{ k: "K", n: r`Mögnun \(K\)`, min: 1, max: 30, step: 1, v: 2 }, { k: "r", n: r`Truflun \(R\)`, min: -4, max: 4, step: 0.5, v: -2 }], tmax: 8,
          svorun: p => t => { const n = 1 + p.K; return p.K / n * (1 - Math.exp(-n * t)) + (t > 4 ? p.r / n * (1 - Math.exp(-n * (t - 4))) : 0); },
          teikna: (p, t, y) => ritT({ S: "K = " + nf(p.K), H: "1", V: "1/(s + 1)", N: "1" }) + (t > 4 && p.r ? D.txt(378, 54, "núna " + nf(p.r), { a: "start", c: "var(--red)", s: 13 }) : D.txt(378, 54, "0 enn þá", { a: "start", c: M, s: 13 })) + D.txt(590, 70, nf(+y.toFixed(2)), { b: 1, c: A }),
          jafna: p => r`\(Y = \frac{${nf(p.K)}}{s + ${nf(p.K + 1)}}\,U + \frac{1}{s + ${nf(p.K + 1)}}\,R\)`, graf: p => ({ yl: "y", ymin: -1.2, ymax: 2.4, hmarks: [{ y: 1, l: "óskgildi" }], marks: [{ x: 4, l: "truflun" }] }),
          maelar: p => [{ l: "Fyrir truflun", v: p.K / (1 + p.K) }, { l: "Eftir truflun", v: (p.K + p.r) / (1 + p.K) }, { l: "Breyting", v: p.r / (1 + p.K) }],
          verkefni: [
            { q: "Hafðu truflunina −4 og láttu hana breyta úttakinu um 0,2 eða minna.", ok: p => p.r === -4 && p.K >= 19, ut: r`Breytingin er \(\frac{R}{1 + K}\). Með \(K = 19\) er hún \(\frac{-4}{20} = -0{,}2\).` },
            { q: "Finndu truflun sem lætur úttakið enda nákvæmlega í óskgildinu.", ok: p => p.r === 1, ut: r`\(\frac{K + R}{1 + K} = 1\) gefur \(R = 1\), sama hvert \(K\) er. Skekkjan sem P-stýring skilur eftir jafngildir truflun.` }
          ] },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \frac{\text{beina leiðin}}{1 + \text{hringurinn}} \]<p>Eitt inntak í einu, hin sett í núll. Sami nefnari fyrir bæði.</p>`, gen: [
          { id: "tvo", n: "Bæði föllin", make() {
            const K = R(2, 12), h = P([1, 2, 5]), a = R(1, 5), N = P([1, 1, 0.5, 2]), n = a + K * h * N;
            return { t: "Finndu bæði yfirfærsluföllin", s: r`\(S = ${nf(K)}\), \(H = ${nf(h)}\), \(V = \frac{1}{s + ${nf(a)}}\) og \(N = ${nf(N)}\).`, mynd: my(210, ritT(), "Kerfi með truflun"), f: [{ l: r`\(\frac{Y}{U} =\)`, uttr: `${K * h}/(s+${n})`, vars: ["s"], tex: r`\frac{${nf(K * h)}}{s + ${nf(n)}}` }, { l: r`\(\frac{Y}{R} =\)`, uttr: `1/(s+${n})`, vars: ["s"], tex: r`\frac{1}{s + ${nf(n)}}` }], h: [r`Hringurinn: \(S\,H\,V\,N = \frac{${nf(K * h * N)}}{s + ${nf(a)}}\).`, r`Nefnarinn verður \(s + ${nf(a)} + ${nf(K * h * N)}\) í báðum.`], sol: [r`Nefnari: \(1 + \frac{${nf(K * h * N)}}{s + ${nf(a)}}\). Margfaldaðu með \((s + ${nf(a)})\): \(s + ${nf(n)}\).`, r`\(\frac{Y}{U}\): beina leiðin er \(S\,H\,V\), svo teljarinn er \(${nf(K * h)}\).`, r`\(\frac{Y}{R}\): beina leiðin er \(V\), svo teljarinn er 1.`] };
          } },
          { id: "jafnv7", n: "Úttak í jafnvægi", make() {
            const K = P([3, 4, 7, 9, 19]), a = 1, u = P([2, 4, 10, 20]), q = P([-5, -2, 1, 4]), n = a + K, y = (K * u + q) / n;
            return { t: "Hvar endar kerfið?", s: r`\(S = ${nf(K)}\), \(H = 1\), \(V = \frac{1}{s + 1}\), \(N = 1\). Óskgildið er ${nf(u)} og föst truflun er ${nf(q)}.`, mynd: my(210, ritT(), "Kerfi með truflun"), f: [{ l: r`\(y(\infty)\)`, a: y }, { l: "Skekkja, óskgildi mínus úttak", a: u - y, abs: 0.005 }], h: [r`\(\frac{Y}{U}\) í jafnvægi er \(\frac{${nf(K)}}{${nf(n)}}\) og \(\frac{Y}{R}\) er \(\frac{1}{${nf(n)}}\).`, "Margfaldaðu hvort um sig með sínu inntaki og leggðu saman."], sol: [r`Frá óskgildi: \(${nf(u)}\cdot\frac{${nf(K)}}{${nf(n)}} = ${nf(u * K / n)}\).`, r`Frá truflun: \(${nf(q)}\cdot\frac{1}{${nf(n)}} = ${nf(q / n)}\).`, r`\(y(\infty) = ${nf(u * K / n)}${sg(q / n)} = ${nf(y)}\).`, r`Skekkja: \(${nf(u)} - ${nf(y)} = ${nf(u - y)}\).`] };
          } }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- 8 */
    {
      id: "linuleg", n: "Línuleg nálgun", titill: "Línuleg nálgun á ólínulegu kerfi", inn: "Laplace virkar bara á línuleg kerfi. Tankur með gati er ólínulegur, en nálægt einum punkti er hann næstum beinn.",
      blokkir: [
        { t: "txt", h: r`<h2>Vandinn</h2>
<p>Vatn rennur út um gat með hraða sem fer eftir hæðinni: \(q = a\sqrt{2\,g\,h}\) (jafna 4.6 í hefti). Hér er \(a\) flatarmál gatsins og \(g = 9{,}82\) m/s². Rótin er vandamál. Það er engin lína í Laplace-töflunni fyrir \(\sqrt{h(t)}\).</p>
<h2>Lausnin: snertill</h2>
<p>Veldu [[vinnupunkt|Jafnvægisstaða sem kerfið er oftast nálægt, til dæmis vatnshæðin 2 m.]] \(h_0\). Skiptu ferlinum út fyrir beina línu sem snertir hann þar. Nálægt \(h_0\) sést varla munur.</p>
${linmynd}
\[ q \approx q_0 + k\,(h - h_0), \qquad k = \frac{dq}{dh}\bigg|_{h_0} \]
<p>\(k\) er halli ferilsins í vinnupunktinum. Þetta er [[Taylor-nálgun|Fall er skrifað sem gildið í punkti plús halli sinnum frávik. Hærri veldum er sleppt.]] með einum lið.</p>
<h3>Frávik í stað fullra stærða</h3>
<p>Skilgreindu frávikin \(\Delta h = h - h_0\) og \(\Delta q = q - q_0\). Þá er sambandið einfalt margfeldi: \(\Delta q = k\,\Delta h\). Það er línulegt og Laplace virkar.</p>` },
        { t: "syni", n: "Halli rótarinnar", s: r`Finndu \(k\) fyrir \(q = a\sqrt{2\,g\,h}\) í vinnupunkti \(h_0\).`, mynd: linmynd,
          skref: [
            { h: "Skrifaðu rótina sem veldi", e: r`\[ q = a\sqrt{2g}\cdot h^{1/2} \]`, af: r`\(\sqrt{2gh} = \sqrt{2g}\cdot\sqrt{h}\) og \(\sqrt{h} = h^{1/2}\). Þá er hægt að nota veldisregluna fyrir afleiður.` },
            { h: "Finndu afleiðuna", e: r`\[ \frac{dq}{dh} = a\sqrt{2g}\cdot\frac{1}{2}\,h^{-1/2} \]`, af: r`Veldisreglan: \(\left(h^n\right)' = n\,h^{n-1}\). Veldisvísirinn kemur niður og lækkar um 1.` },
            { h: "Einfaldaðu og settu h₀ inn", e: r`\[ k = \frac{a\sqrt{2g}}{2\sqrt{h_0}} = a\sqrt{\frac{g}{2\,h_0}} \]`, af: r`Settu 2 inn undir rótina: \(\frac{\sqrt{2g}}{2} = \sqrt{\frac{2g}{4}} = \sqrt{\frac{g}{2}}\).` }
          ], svar: r`\[ k = a\sqrt{\frac{g}{2\,h_0}} \] Þetta er stuðullinn í jöfnu 4.9 í hefti. Á eldri glæru um línulega nálgun vantar flatarmálið \(a\) í \(k\).` },
        { t: "syni", n: "Yfirfærslufall tanksins", s: r`Tankur hefur botnflöt \(A\) og innflæði \(u\). Finndu \(\frac{\Delta H}{\Delta U}\) nálægt vinnupunktinum.`,
          skref: [
            { h: "Inn mínus út", e: r`\[ A\,h' = u - q \]`, af: "Massajafnvægi, eins og í kaflanum Jöfnur frá grunni." },
            { h: "Dragðu jafnvægið frá", e: r`Í vinnupunkti gildir \(0 = u_0 - q_0\). Mismunurinn er \[ A\,\Delta h' = \Delta u - \Delta q \]`, af: r`\(h_0\) er fasti, svo \(h' = \Delta h'\).` },
            { h: "Settu nálgunina inn", e: r`\[ A\,\Delta h' = \Delta u - k\,\Delta h \]`, af: "Nú er jafnan línuleg." },
            { h: "Varpaðu og einangraðu", e: r`\[ (A\,s + k)\,\Delta H = \Delta U \;\Rightarrow\; \frac{\Delta H}{\Delta U} = \frac{1}{A\,s + k} \]`, af: "Frávikin eru núll í byrjun, svo upphafsgildin hverfa." },
            { h: "Settu á staðalform", e: r`\[ \frac{\Delta H}{\Delta U} = \frac{1/k}{\frac{A}{k}\,s + 1}, \qquad \tau = \frac{A}{k} = \frac{A}{a}\sqrt{\frac{2\,h_0}{g}} \]`, af: r`Deildu ofan og neðan með \(k\). Tímastuðullinn er \(T\) í jöfnu 4.13 í hefti.` }
          ], svar: r`Tímastuðullinn fer eftir \(h_0\). Sami tankur er hægari þegar hann er fullur en þegar hann er næstum tómur. Rennslisviðnámið \(R\) í öðrum dæmum er \(\frac{1}{k}\).` },
        { t: "spurn", q: "Hvenær er línulega nálgunin góð?", o: ["Þegar frávikið frá vinnupunktinum er lítið", "Þegar vatnshæðin er lítil", "Alltaf, ef hallinn er rétt reiknaður"], a: 0, ut: "Snertillinn fylgir ferlinum bara nálægt snertipunktinum.", ov: { 1: "Það er fjarlægðin frá vinnupunktinum sem skiptir máli. Við litla hæð er ferillinn einmitt mest boginn.", 2: "Hallinn er bara réttur í einum punkti. Hvað gerist fjær honum?" } },
        { t: "herma", n: "Hversu langt má fara?", s: r`Svarti punkturinn er rétta útflæðið og hringurinn er nálgunin. Færðu vinnupunktinn og frávikið.`, w: 640, h: 245, kyrr: true,
          breytur: [{ k: "h0", n: r`Vinnupunktur \(h_0\)`, min: 0.5, max: 3, step: 0.25, v: 2, u: "m" }, { k: "dh", n: r`Frávik \(\Delta h\)`, min: -0.5, max: 1, step: 0.05, v: 1, u: "m" }], teikna: p => snertill(p),
          maelar: p => { const f = h => Math.sqrt(2 * G0 * h), h = p.h0 + p.dh, q = f(h), n = f(p.h0) + Math.sqrt(G0 / (2 * p.h0)) * p.dh; return [{ l: r`Rétt \(q/a\)`, v: q, u: "m/s" }, { l: "Nálgun", v: n, u: "m/s" }, { l: "Skekkja", v: q > 0.01 ? nf(+(100 * (n - q) / q).toFixed(2)) + "%" : "mjög stór" }]; },
          verkefni: [
            { q: "Hafðu frávikið 1 m og komdu skekkjunni undir 1,5%.", ok: p => { const f = h => Math.sqrt(2 * G0 * h), q = f(p.h0 + 1); return p.dh === 1 && (f(p.h0) + Math.sqrt(G0 / (2 * p.h0)) - q) / q < 0.015; }, ut: "Ferillinn er beinni við mikla hæð, svo nálgunin þolir meira frávik þar." },
            { q: "Hafðu vinnupunktinn 0,5 m og finndu frávik upp á við, að minnsta kosti 0,1 m, sem heldur skekkjunni undir 1%.", ok: p => { const f = h => Math.sqrt(2 * G0 * h), q = f(p.h0 + p.dh); return p.h0 === 0.5 && p.dh >= 0.099 && (f(0.5) + Math.sqrt(G0) * p.dh - q) / q < 0.01; }, ut: "Lítið frávik gefur litla skekkju, líka þar sem ferillinn er boginn." }
          ] },
        { t: "leid", id: "yf8", n: "Tankur með tölum", make() {
          const A1 = P([1, 2, 4, 5]), a = P([0.001, 0.002, 0.005]), h0 = P([0.5, 1, 2, 3]), k = a * Math.sqrt(G0 / (2 * h0)), q0 = a * Math.sqrt(2 * G0 * h0), du = P([0.0005, 0.001]) * a / 0.002;
          return { t: "Frá Bernoulli að yfirfærslufalli", s: r`Tankur hefur botnflöt \(A = ${nf(A1)}\) m² og gat með flatarmál \(a = ${nf(a)}\) m². Vinnupunkturinn er \(h_0 = ${nf(h0)}\) m. Notaðu \(g = 9{,}82\) m/s².`, skref: [
            { q: r`Hvert er útflæðið í vinnupunkti, \(q_0 = a\sqrt{2\,g\,h_0}\)?`, l: r`\(q_0\)`, a: q0, u: "m³/s", h: r`\(\sqrt{2\cdot 9{,}82\cdot ${nf(h0)}} = ${nf(Math.sqrt(2 * G0 * h0))}\)`, ut: r`Innflæðið í jafnvægi er jafn mikið, \(u_0 = ${nf(q0)}\) m³/s.` },
            { q: r`Hver er hallinn \(k = a\sqrt{\frac{g}{2h_0}}\)?`, l: r`\(k\)`, a: k, u: "m²/s", h: r`\(\sqrt{\frac{9{,}82}{${nf(2 * h0)}}} = ${nf(Math.sqrt(G0 / (2 * h0)))}\)`, ut: r`Flýtileið til að athuga: \(k = \frac{q_0}{2\,h_0} = ${nf(q0 / (2 * h0))}\).` },
            { q: r`Hver er tímastuðullinn \(\tau = \frac{A}{k}\)?`, l: r`\(\tau\)`, a: A1 / k, u: "s", h: r`\(\frac{${nf(A1)}}{${nf(k)}}\)`, ut: r`\(\tau = ${nf(A1 / k)}\) s, eða ${nf(A1 / k / 60)} mínútur.` },
            { q: r`Innflæðið er aukið um \(\Delta u = ${nf(du)}\) m³/s. Hversu mikið hækkar vatnið að lokum samkvæmt nálguninni?`, l: r`\(\Delta h\)`, a: du / k, u: "m", h: r`Settu \(s = 0\) í \(\frac{1}{A\,s + k}\).`, ut: r`\(\Delta h = \frac{\Delta u}{k} = ${nf(du / k)}\) m.` },
            { q: r`Berðu saman við nákvæma svarið. Hver er hæðin í jafnvægi samkvæmt \(h = \frac{1}{2g}\left(\frac{u}{a}\right)^2\) með \(u = u_0 + \Delta u\)?`, l: r`\(h\)`, a: ((q0 + du) / a) ** 2 / (2 * G0), u: "m", tol: 0.01, h: r`\(u = ${nf(q0 + du)}\) m³/s`, ut: r`Nálgunin gaf \(${nf(h0)} + ${nf(du / k)} = ${nf(h0 + du / k)}\) m. Rétta svarið er ${nf(((q0 + du) / a) ** 2 / (2 * G0))} m.` }
          ], lok: r`\[ \frac{\Delta H}{\Delta U} = \frac{${nf(1 / k)}}{${nf(A1 / k)}\,s + 1} \]`, pl: { f: fyrsta(h0, h0 + du / k, A1 / k), xmax: 5 * A1 / k, ymin: Math.max(0, h0 - du / k * 0.3), yref: h0 + du / k, yl: "h [m]" } };
        } },
        { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \Delta y = f'(x_0)\,\Delta x \]\[ q = a\sqrt{2gh}: \quad k = a\sqrt{\frac{g}{2h_0}} \]\[ \frac{\Delta H}{\Delta U} = \frac{1}{A\,s + k}, \qquad \tau = \frac{A}{k} \]`, gen: [
          { id: "tankur8", n: "Tankur", make() {
            const A1 = P([1, 2, 3, 6, 10]), a = P([0.001, 0.002, 0.004, 0.01]), h0 = P([0.5, 1, 1.5, 2, 4]), k = a * Math.sqrt(G0 / (2 * h0));
            return { t: "Halli og tímastuðull", s: r`\(A = ${nf(A1)}\) m², \(a = ${nf(a)}\) m² og \(h_0 = ${nf(h0)}\) m. Notaðu \(g = 9{,}82\) m/s².`, f: [{ l: r`\(k\)`, a: k, u: "m²/s" }, { l: r`\(\tau\)`, a: A1 / k, u: "s" }, { l: r`Mögnun \(1/k\)`, a: 1 / k, u: "s/m²" }], h: [r`\(k = a\sqrt{\frac{g}{2h_0}}\)`, r`\(\tau = \frac{A}{k}\)`], sol: [r`\(k = ${nf(a)}\cdot\sqrt{\frac{9{,}82}{2\cdot ${nf(h0)}}} = ${nf(k)}\) m²/s.`, r`\(\tau = \frac{${nf(A1)}}{${nf(k)}} = ${nf(A1 / k)}\) s.`, r`\(\frac{1}{k} = ${nf(1 / k)}\) s/m². Þetta er rennslisviðnámið \(R\).`] };
          } },
          { id: "ferill8", n: "Annað fall", make() {
            const c = P([0.5, 1, 2, 3]), x0 = P([1, 2, 3, 4, 5]), dx = P([0.1, 0.2, -0.1]), n = P([2, 3]), y0 = c * x0 ** n, k = c * n * x0 ** (n - 1), y = y0 + k * dx;
            return { t: "Línuleg nálgun í punkti", s: r`Nemi gefur \(y = ${co(c, "x^{" + n + "}")}\). Vinnupunkturinn er \(x_0 = ${nf(x0)}\).`, f: [{ l: r`\(y_0\)`, a: y0 }, { l: r`Halli \(k\)`, a: k }, { l: r`Nálgun á \(y\) við \(x = ${nf(x0 + dx)}\)`, a: y, tol: 0.003 }], h: [r`Veldisreglan: \(\left(x^{${n}}\right)' = ${n === 2 ? "2x" : "3x^{2}"}\).`, r`\(y \approx y_0 + k\,(x - x_0)\)`], sol: [r`\(y_0 = ${nf(c)}\cdot ${nf(x0)}^{${n}} = ${nf(y0)}\).`, r`\(k = ${nf(c * n)}\cdot ${nf(x0)}${n === 3 ? "^{2}" : ""} = ${nf(k)}\).`, r`\(y \approx ${nf(y0)}${sg(k * dx)} = ${nf(y)}\). Rétt gildi er ${nf(c * (x0 + dx) ** n)}.`] };
          } }
        ] }
      ]
    }
  ]
});
})();
