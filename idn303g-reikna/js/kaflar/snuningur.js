/* Hringhreyfing: vægi, hverfitregða, snúningsgormur, snúningsdempari, tannstöng, tannhjól og trissur (hefti, kafli 5.2 og dæmi 5.3.2, 5.3.8) */
(function () {
const { P, R, nf, co, sg, D, onnur, fyrsta } = TK, r = String.raw, MU = "var(--mute)", G = 9.81, RAD = Math.PI / 180;

/* ---------- teikniföll ---------- */
/* Hjól séð framan frá, merki við hornið th (radíanar, réttsælis) */
const hjol = (cx, cy, R, th, s) => D.hringur(cx, cy, R, { fill: "var(--ok)" }) + D.lina(cx, cy, cx + (R - 4) * Math.cos(th - Math.PI / 2), cy + (R - 4) * Math.sin(th - Math.PI / 2), { c: "var(--acc)", w: 3 }) + D.punktur(cx, cy, 4) + (s ? D.txt(cx, cy + R * 0.6, s, { b: 1 }) : "");
/* Skífa á hlið (sporaskja með þykkt) */
const skifa = (x, y, ry, w, s) => { const rx = ry * 0.32; return D.leid(`M${x},${y - ry}H${x + w}A${rx},${ry} 0 0 1 ${x + w},${y + ry}H${x}`, { fill: "var(--ok)" }) + `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="var(--ok)" stroke="var(--ink)" stroke-width="2"/>` + (s ? D.txt(x, y + 5, s, { b: 1 }) : ""); };
/* Snúningsmerki utan um öxul */
const snu = (x, y, s, o) => D.bogaor(x, y, 24, 150, 325) + D.txt(x, y - 34, s, { b: 1, c: (o && o.c) || "var(--acc)" });
const kerfiS = D.mynd(640, 200, D.veggur(80, 25, 150, "v") + D.gormur(80, 65, 330, 65) + D.txt(200, 47, "k") + D.dempari(80, 135, 330, 135) + D.txt(200, 164, "c") + skifa(350, 100, 70, 55, "I") + D.bogaor(395, 100, 95, 35, -35, "τ") + D.txt(560, 104, "horn θ", { c: MU }), "Skífa með hverfitregðu I tengd í vegg með snúningsgormi og snúningsdempara");
/* Vægismynd: skífa með vægi með og á móti */
const vm = (med, moti, s) => D.mynd(640, 210, hjol(320, 110, 55, 0, s || "I") + D.bogaor(320, 110, 75, -60, 40) + D.txt(410, 105, med, { a: "start", b: 1, c: "var(--acc)" }) + D.bogaor(320, 110, 75, 235, 140, "", { c: "var(--red)" }) + moti.map((m, i) => D.txt(228, 105 + (i - (moti.length - 1) / 2) * 24, m, { a: "end", b: 1, c: "var(--red)" })).join("") + D.txt(320, 24, "jákvætt: réttsælis", { c: MU }), "Skífa með vægi í jákvæða stefnu og mótvægi");
/* Dæmi 5.3.2 */
const d532 = D.mynd(640, 160, D.veggur(80, 35, 105, "v") + D.gormur(80, 90, 270, 90) + D.txt(175, 72, "k") + D.lina(270, 90, 330, 90) + D.punktur(300, 90, 3) + snu(300, 90, "θ_o") + D.dempari(330, 90, 450, 90) + D.txt(390, 120, "c") + D.lina(450, 90, 540, 90) + snu(495, 90, "θ_i"), "Snúningsgormur frá vegg, öxull með horni θo, snúningsdempari og öxull með horni θi");
const d532k = D.mynd(640, 150, D.lina(250, 85, 390, 85, { w: 5 }) + D.txt(320, 70, "öxulbúturinn θ_o") + D.or(250, 85, 180, 85) + D.txt(172, 90, "kθ_o", { a: "end", b: 1, c: "var(--acc)" }) + D.or(390, 85, 460, 85) + D.txt(468, 90, "c(θ_i′ − θ_o′)", { a: "start", b: 1, c: "var(--acc)" }) + D.txt(320, 130, "Vægin teiknuð sem örvar í hvora átt um öxulinn", { c: MU, s: 13 }), "Vægi á öxulbútinn: gormur á móti og dempari með");
/* Tannhjól á tannstöng. th = horn, x = færsla stangar í punktum */
function stong(o) {
  const cx = 280, cy = 88, R = o.R || 55, y = cy + R, x = (o.x || 0) % 16; let t = "", b = "";
  for (let i = 0; i < 24; i++) { const a = i * 15 * RAD + (o.th || 0); t += `M${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}L${(cx + (R - 6) * Math.cos(a)).toFixed(1)},${(cy + (R - 6) * Math.sin(a)).toFixed(1)}`; }
  for (let q = 76 - 16 + x + 16; q < 520; q += 16) if (q > 72) b += `M${q.toFixed(1)},${y}V${y + 7}`;
  return D.massi(70, y, 450, 32, "") + D.leid(b, { w: 1.5 }) + D.txt(110, y + 24, "m", { b: 1 }) + hjol(cx, cy, R, o.th || 0) + D.leid(t, { w: 1.5 }) + D.txt(cx + 14, cy + 22, "I", { b: 1 }) ;
}
const d538 = D.mynd(640, 200, D.massi(70, 143, 450, 32, "") + D.txt(110, 165, "m", { b: 1 }) + hjol(280, 88, 55, Math.PI / 2) + D.txt(308, 80, "r") + D.txt(280, 122, "I", { b: 1 }) + D.bogaor(280, 88, 69, 290, 200) + D.txt(222, 40, "τ_i, ω", { a: "end", b: 1, c: "var(--acc)" }) + D.or(520, 159, 580, 159, "v", { vid: "endi", dx: 14, dy: 14 }), "Tannhjól með radíus r situr ofan á belti með massa m");
const d538k = D.mynd(680, 180, hjol(150, 90, 48, Math.PI / 2) + D.txt(150, 120, "I", { b: 1 }) + D.bogaor(150, 90, 64, 290, 200) + D.txt(95, 38, "τ_i", { a: "end", b: 1, c: "var(--acc)" }) + D.or(150, 138, 85, 138, "", { c: "var(--red)" }) + D.txt(78, 143, "τ_o/r", { a: "end", b: 1, c: "var(--red)" }) + D.massi(430, 70, 100, 50, "m") + D.or(530, 95, 590, 95) + D.txt(597, 100, "τ_o/r", { a: "start", b: 1, c: "var(--acc)" }) + D.or(430, 95, 370, 95) + D.txt(363, 100, "cv", { a: "end", b: 1, c: "var(--acc)" }), "Kraftamyndir af hjóli og belti");
/* Tvö tannhjól */
function gir(o) {
  const r1 = o.r1, r2 = o.r2, cx = 320 - (r1 + r2) + r1, cx2 = cx + r1 + r2, cy = 115, tn = (x, R, n, th) => { let t = ""; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + th; t += `M${(x + (R - 5) * Math.cos(a)).toFixed(1)},${(cy + (R - 5) * Math.sin(a)).toFixed(1)}L${(x + (R + 3) * Math.cos(a)).toFixed(1)},${(cy + (R + 3) * Math.sin(a)).toFixed(1)}`; } return D.leid(t, { w: 2 }); };
  return hjol(cx, cy, r1, o.th || 0) + tn(cx, r1, o.N1 || 16, o.th || 0) + hjol(cx2, cy, r2, -(o.th || 0) * r1 / r2) + tn(cx2, r2, o.N2 || 32, -(o.th || 0) * r1 / r2 + Math.PI + Math.PI / (o.N2 || 32)) + D.txt(cx - r1 - 14, cy - 8, o.a || "N_1", { a: "end", b: 1 }) + D.txt(cx2 + r2 + 14, cy - 8, o.b || "N_2", { a: "start", b: 1 }) + D.txt(cx - r1 - 14, cy + 16, "τ_1, ω_1", { a: "end", c: "var(--acc)" }) + D.txt(cx2 + r2 + 14, cy + 16, "τ_2, ω_2", { a: "start", c: "var(--acc)" });
}
const girm = D.mynd(640, 230, gir({ r1: 40, r2: 80 }), "Lítið tannhjól grípur í stórt tannhjól");
const girk = D.mynd(680, 200, hjol(170, 100, 38, 0, "I_1") + D.bogaor(170, 100, 54, 200, 300) + D.txt(125, 48, "τ", { a: "end", b: 1, c: "var(--acc)" }) + D.or(208, 100, 208, 45, "f", { c: "var(--red)", vid: "endi" }) + hjol(480, 100, 70, 0, "I_2") + D.or(410, 100, 410, 155, "", { c: "var(--red)" }) + D.txt(400, 160, "f", { a: "end", b: 1, c: "var(--red)" }) + D.txt(565, 105, "cω_2 á móti", { a: "start", b: 1, c: "var(--acc)" }), "Tannkrafturinn f er jafn stór á bæði hjólin en í gagnstæða átt");
const trissa = o => { o = o || {}; const y = 150 + (o.y || 0); return D.veggur(230, 20, 180, "u") + D.lina(320, 20, 320, 80, { w: 3 }) + hjol(320, 80, 45, o.th || 0) + D.txt(300, 105, "I", { b: 1 }) + D.lina(365, 80, 365, y, { c: "var(--ink)" }) + D.massi(337, y, 56, 45, "m"); };
const trissam = D.mynd(640, 220, trissa() + D.txt(375, 70, "r = radíus", { a: "start", c: MU }) + D.or(430, 150, 430, 195, "x", { c: MU, vid: "endi" }), "Massi hangir í bandi sem er vafið utan um trissu");
const trissak = D.mynd(640, 190, hjol(200, 90, 45, 0, "I") + D.or(245, 90, 245, 150, "T", { vid: "endi" }) + D.massi(420, 70, 60, 45, "m") + D.or(450, 70, 450, 22, "T", { vid: "endi", dy: 4 }) + D.or(450, 115, 450, 165, "mg", { vid: "endi" }), "Bandkrafturinn T togar trissuna niður og massann upp");
const rpm = w => w * 60 / (2 * Math.PI);

const L1 = {
  id: "vaegi", n: "Vægi og hverfitregða", titill: "Newton fyrir hluti sem snúast", inn: "Hjól, mótorar og hurðir færast ekki eftir línu heldur snúast. Lögmál Newtons gildir samt, með nýjum nöfnum.",
  blokkir: [
    { t: "txt", h: r`<h2>Þrjár nýjar stærðir</h2>
<p><b>Horn</b> \(\theta\) kemur í stað færslu. Það er alltaf í [[radíönum|Einn heill hringur er 2π radíanar, um 6,28. Einn radíani er um 57,3 gráður. Radíani telst ekki eining, svo hann hverfur í einingaathugun.]] í jöfnunum. Hornhraðinn er \(\omega = \theta'\) í rad/s og hornhröðunin \(\alpha = \theta''\) í rad/s².</p>
<p><b>Vægi</b> \(\tau\) kemur í stað krafts. Það segir hversu fast er snúið. Kraftur \(F\) sem togar þvert á arm af lengd \(r\) gefur</p>\[ \tau = F\,r \]<p>með eininguna N·m. Þess vegna er auðveldara að opna hurð við húninn en við lamirnar: armurinn er lengri.</p>
<p><b>Hverfitregða</b> \(I\) kemur í stað massa. Hún segir hversu erfitt er að breyta snúningshraðanum og er í kg·m². Það skiptir ekki bara máli hversu þungur hluturinn er, heldur líka hversu langt frá ásnum massinn liggur. Hún er yfirleitt gefin í dæmum. Fyrir heila, jafna skífu er \(I = \frac{1}{2}m\,r^2\) (almenn eðlisfræði, ekki í heftinu).</p>
<h2>Lögmál Newtons fyrir snúning</h2>\[ \sum \tau = I\,\alpha = I\,\theta'' \]
<p>Aðferðin er óbreytt: veldu jákvæða snúningsstefnu, teiknaðu vægin, þau sem snúa með fá plús og hin mínus.</p>` },
    { t: "syni", n: "Skífu snúið með bandi", s: "Skífa er 4 kg með radíus 0,5 m. Band er vafið utan um hana og togað með 10 N. Legan veitir mótstöðuvægið 1 N·m. Finndu hornhröðunina og hraðann eftir 3 s.", mynd: vm("F·r", ["legan"]),
      skref: [
        { h: "Vægið frá bandinu", e: r`Bandið togar þvert á radíusinn: \[ \tau = F\,r = 10 \cdot 0{,}5 = 5 \] Einingin er N·m.`, af: "Bandið er snertill við skífuna, svo armurinn er allur radíusinn." },
        { h: "Hverfitregðan", e: r`\[ I = \tfrac{1}{2}m\,r^2 = \tfrac{1}{2} \cdot 4 \cdot 0{,}5^2 = 0{,}5 \] Einingin er kg·m².` },
        { h: "Newton fyrir snúning", e: r`Bandið snýr með, legan á móti: \[ 5 - 1 = 0{,}5\,\alpha \]` },
        { h: "Einangraðu hornhröðunina", e: r`Deildu með 0,5: \(\alpha = \frac{4}{0{,}5} = 8\) rad/s².` },
        { h: "Hraðinn eftir 3 s", e: r`Hröðunin er föst og byrjað er úr kyrrstöðu: \(\omega = \alpha\,t = 8 \cdot 3 = 24\) rad/s.`, af: r`Til að fá snúninga á mínútu: \(24 \cdot \frac{60}{2\pi} \approx 229\) sn./mín.` }
      ],
      svar: r`\(\alpha = 8\) rad/s² og \(\omega(3) = 24\) rad/s. Einingaathugun: N·m deilt með kg·m² er 1/s², því N er kg·m/s².` },
    { t: "spurn", q: "Tvö hjól eru jafn þung og jafn stór. Annað er heil skífa, í hinu er næstum allur massinn yst í gjörðinni. Hvoru er erfiðara að koma á snúning?", o: ["Gjörðinni", "Heilu skífunni", "Þau eru eins, því massinn er sá sami"], a: 0, ut: r`Massinn liggur lengra frá ásnum. Gjörð hefur nærri \(I = m r^2\), tvöfalt á við heila skífu.`, ov: { 1: "Í heilu skífunni er hluti massans nálægt ásnum. Þarf hann að fara jafn langt í hverjum hring?", 2: "Massinn segir ekki allt. Hvað fleira ræður hverfitregðunni?" } },
    { t: "leid", id: "va1", make() {
      const I = P([0.2, 0.5, 1, 2]), a = P([2, 4, 5, 10]), b = P([0.5, 1, 2]), rr = P([0.1, 0.2, 0.25, 0.5]), F = (I * a + b) / rr, t = P([2, 3, 4]);
      return { t: "Komdu hjóli á snúning", s: `Hjól hefur hverfitregðuna I = ${nf(I)} kg·m² og radíus r = ${nf(rr)} m. Togað er í band utan um það með F = ${nf(F)} N. Núningur í legu veitir fast mótstöðuvægi, ${nf(b)} N·m. Hjólið er kyrrt í byrjun.`, mynd: vm("F·r", ["legan"]),
        skref: [
          { q: "Hvert er vægið frá bandinu?", l: r`\(\tau\)`, a: F * rr, u: "N·m", h: "Kraftur sinnum armur.", ut: r`\(${nf(F)} \cdot ${nf(rr)} = ${nf(F * rr)}\) N·m.` },
          { q: r`Hver er rétta jafnan með \(\tau\) frá bandinu og \(\tau_f\) frá legunni?`, o: [r`\(\tau - \tau_f = I\,\alpha\)`, r`\(\tau + \tau_f = I\,\alpha\)`, r`\(\tau - \tau_f = I\,\omega\)`], a: 0, ov: { 1: "Legan heldur á móti snúningnum.", 2: "Vægi breytir hraðanum. Hvaða stærð lýsir breytingu á hornhraða?" }, h: "Með fær plús, á móti fær mínus.", ut: r`Alveg eins og \(\sum F = m\,a\).` },
          { q: "Hver er hornhröðunin?", l: r`\(\alpha\)`, a, u: "rad/s²", h: [`Nettóvægið er ${nf(F * rr)} − ${nf(b)} N·m.`, `Deildu með ${nf(I)}.`], ut: r`\(\alpha = \frac{${nf(F * rr)} - ${nf(b)}}{${nf(I)}} = ${a}\) rad/s².` },
          { q: `Hver er hornhraðinn eftir ${t} s?`, l: r`\(\omega\)`, a: a * t, u: "rad/s", h: "Föst hröðun úr kyrrstöðu.", ut: r`\(\omega = ${a} \cdot ${t} = ${a * t}\) rad/s.` },
          { q: "Hversu margir snúningar á mínútu eru það?", l: "Snúningshraði", a: rpm(a * t), u: "sn./mín.", h: r`Einn snúningur er \(2\pi\) radíanar og ein mínúta 60 s.`, ut: r`\(${a * t} \cdot \frac{60}{2\pi} = ${nf(rpm(a * t))}\) sn./mín.` }
        ], lok: r`\(${nf(F * rr)} - ${nf(b)} = ${nf(I)}\,\alpha\) gefur \(\alpha = ${a}\) rad/s².` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \tau = F\,r \qquad \sum\tau = I\,\alpha \]\[ \omega = \theta' \qquad \alpha = \theta'' \]<p>Heil skífa: \(I = \frac12 m r^2\)</p><p>sn./mín. = \(\omega \cdot \frac{60}{2\pi}\)</p>`, gen: [
      { id: "alfa", n: "Hornhröðun", make() { const m = P([2, 4, 5, 8, 10]), rr = P([0.1, 0.2, 0.3, 0.4]), I = 0.5 * m * rr * rr, t = P([0.5, 1, 2, 5]); return { t: "Skífa og vægi", s: `Heil skífa er ${m} kg með radíus ${nf(rr)} m. Mótor beitir á hana væginu ${nf(t)} N·m og núningur er hverfandi. Finndu hverfitregðuna og hornhröðunina.`, f: [{ l: "I", a: I, u: "kg·m²" }, { l: r`\(\alpha\)`, a: t / I, u: "rad/s²" }], h: [r`\(I = \frac12 m r^2\). Mundu að setja radíusinn í annað veldi.`, r`\(\alpha = \frac{\tau}{I}\).`], sol: [`\\(I = \\frac12 \\cdot ${m} \\cdot ${nf(rr)}^2 = ${nf(I)}\\) kg·m².`, `\\(\\alpha = \\frac{${nf(t)}}{${nf(I)}} = ${nf(t / I)}\\) rad/s².`] }; } },
      { id: "umreikn", n: "Umreikningur", make() { const n = P([60, 120, 300, 600, 1500, 3000]), g = P([30, 45, 90, 180]); return { t: "Einingar í snúningi", s: `Mótor snýst ${n} sn./mín. Hver er hornhraðinn í rad/s? Annar öxull snýst um ${g}°. Hvert er hornið í radíönum?`, f: [{ l: r`\(\omega\)`, a: n * 2 * Math.PI / 60, u: "rad/s" }, { l: r`\(\theta\)`, a: g * RAD, u: "rad" }], h: [r`Margfaldaðu með \(2\pi\) og deildu með 60.`, r`180° eru \(\pi\) radíanar.`], sol: [`\\(\\omega = ${n} \\cdot \\frac{2\\pi}{60} = ${nf(n * 2 * Math.PI / 60)}\\) rad/s.`, `\\(\\theta = ${g} \\cdot \\frac{\\pi}{180} = ${nf(g * RAD)}\\) rad.`] }; } }
    ] }
  ]
};

/* Hjól framan frá með spíralgormi sem vindst upp */
function spiral(p, th) {
  let d = ""; const N = 90, A = 6 * Math.PI + th; for (let i = 0; i <= N; i++) { const q = i / N, a = -Math.PI / 2 + th - A * q, R = 14 + 72 * q; d += (i ? "L" : "M") + (320 + R * Math.cos(a)).toFixed(1) + "," + (130 + R * Math.sin(a)).toFixed(1); }
  const thL = p.T / p.k, e = [320 + 118 * Math.sin(thL), 130 - 118 * Math.cos(thL)];
  return D.hringur(320, 130, 100, { fill: "var(--ok)" }) + D.leid(d, { w: 2.5 }) + D.lina(320, 44, 320, 12, { w: 3 }) + D.lina(320, 130, e[0], e[1], { c: "var(--red)", dash: "5 5" }) + D.lina(320, 130, 320 + 96 * Math.sin(th), 130 - 96 * Math.cos(th), { c: "var(--acc)", w: 4 }) + D.punktur(320, 130, 5) + D.txt(450, 60, "rautt: lokahorn", { a: "start", c: "var(--red)" }) + D.txt(450, 84, "horn núna: " + nf(+(th / RAD).toFixed(0)) + "°", { a: "start", c: "var(--acc)" }) + D.bogaor(320, 130, 114, 20, 20 + 6 * p.T + 10, "τ");
}
const xis = p => p.c / (2 * Math.sqrt(p.I * p.k));
const L2 = {
  id: "snuningsgormur", n: "Snúningsgormur", titill: "Snúningsgormur, snúningsdempari og hverfitregða", inn: "Ef þú kannt massa, gorm og dempara á beinni línu kanntu þetta kerfi líka. Þú skiptir bara um stafi.",
  blokkir: [
    { t: "txt", h: r`<h2>Sama jafnan í nýjum búningi</h2>
<p>[[Snúningsgormur|Gormur sem streitist á móti því að vera undinn, til dæmis fjöðrin í klemmu eða langur öxull sem gefur aðeins eftir þegar snúið er upp á hann. Heftið kallar hann snúningsfjöður.]] gefur vægi í hlutfalli við horn. [[Snúningsdempari|Eitthvað sem veitir mótstöðu í hlutfalli við snúningshraða, til dæmis vængur sem snýst í olíu eða smurð lega.]] gefur vægi í hlutfalli við hornhraða.</p>
<div class="tbl"><table><tr><th></th><th>Bein lína</th><th>Snúningur</th></tr>
<tr><td>Áreynsla (inntak)</td><td>Kraftur \(F\) [N]</td><td>Vægi \(\tau\) [N·m]</td></tr>
<tr><td>Færsla (úttak)</td><td>\(x\) [m]</td><td>Horn \(\theta\) [rad]</td></tr>
<tr><td>Hraði</td><td>\(v = x'\)</td><td>\(\omega = \theta'\)</td></tr>
<tr><td>Tregða</td><td>\(F = m\,x''\)</td><td>\(\tau = I\,\theta''\)</td></tr>
<tr><td>Gormur</td><td>\(F = k\,x\), \(k\) í N/m</td><td>\(\tau = k\,\theta\), \(k\) í N·m/rad</td></tr>
<tr><td>Dempari</td><td>\(F = c\,x'\), \(c\) í N·s/m</td><td>\(\tau = c\,\theta'\), \(c\) í N·m·s/rad</td></tr>
<tr><td>Orka í gormi</td><td>\(\frac12 k\,x^2\)</td><td>\(\frac12 k\,\theta^2\)</td></tr>
<tr><td>Hreyfiorka</td><td>\(\frac12 m\,v^2\)</td><td>\(\frac12 I\,\omega^2\)</td></tr>
<tr><td>Aflið sem tapast</td><td>\(c\,v^2\)</td><td>\(c\,\omega^2\)</td></tr></table></div>
<p>Kafli 9 í heftinu gengur lengra og sýnir að rafrásir og vatnskerfi fylgja sama mynstri. Áreynsla og flæði tengjast alls staðar með tregðu, rýmd og viðnámi. Í vélum er gormurinn rýmdin og demparinn viðnámið.</p>
<p>Reglan „hinn mínus ég“ gildir líka hér: vægið á mig úr gormi er \(k(\theta_{hinn} - \theta_{ég})\).</p>` },
    { t: "syni", n: "Skífa, snúningsgormur og snúningsdempari", s: r`Skífa með hverfitregðuna \(I\) er fest í vegg með snúningsgormi \(k\) og snúningsdempara \(c\). Vægið \(\tau\) snýr henni. Finndu diffurjöfnuna fyrir hornið \(\theta\) (mynd 5.3 í hefti).`, mynd: kerfiS,
      skref: [
        { h: "Jákvæð snúningsstefna", e: r`\(\theta\) er jákvætt í sömu átt og \(\tau\).` },
        { h: "Vægin á skífuna", mynd: vm("τ", ["kθ", "cθ′"]), e: r`Þegar skífan hefur snúist um \(\theta\) vill gormurinn vinda sig til baka með \(k\,\theta\). Demparinn heldur á móti með \(c\,\theta'\).`, af: "Hinn endi beggja er fastur í vegg, svo hornið þar er núll." },
        { h: "Newton fyrir snúning", e: r`\[ \tau - k\,\theta - c\,\theta' = I\,\theta'' \]` },
        { h: "Safnaðu og deildu með I", e: r`\(I\,\theta'' + c\,\theta' + k\,\theta = \tau\). Deildu öllum liðum með \(I\): \[ \theta'' + \frac{c}{I}\,\theta' + \frac{k}{I}\,\theta = \frac{\tau}{I} \]` },
        { h: "Yfirfærslufall", e: r`\[ \frac{\Theta(s)}{T(s)} = \frac{1}{I\,s^2 + c\,s + k} \] Samanburður við staðlaða formið gefur \(\omega_n = \sqrt{\frac{k}{I}}\) og \(\xi = \frac{c}{2\sqrt{I k}}\).`, af: r`Þetta er sama fall og fyrir massa, gorm og dempara með \(I\) í stað \(m\). Hér er \(T(s)\) Laplace-vörpun vægisins.` }
      ],
      svar: r`\[ I\,\theta'' + c\,\theta' + k\,\theta = \tau \] Allir liðir eru vægi í N·m. Lokahornið við fast vægi er \(\theta_\infty = \frac{\tau}{k}\).` },
    { t: "spurn", q: r`Skífu er haldið kyrri í horninu \(\theta = 0{,}5\) rad. Hvaða vægi þarf til þess?`, o: [r`\(k \cdot 0{,}5\)`, r`\(k \cdot 0{,}5 + c \cdot 0{,}5\)`, r`\(I \cdot 0{,}5\)`], a: 0, ut: r`Kyrr skífa hefur \(\theta' = \theta'' = 0\). Gormurinn einn streitist á móti.`, ov: { 1: "Demparinn gefur vægi í hlutfalli við hraða. Hver er hraðinn hér?", 2: "Hverfitregðan skiptir aðeins máli þegar hraðinn breytist." } },
    { t: "leid", id: "sn1", make() {
      const I = P([0.1, 0.2, 0.5, 2]), w = P([2, 4, 5, 10]), x = P([0.1, 0.2, 0.25, 0.5]), k = I * w * w, c = 2 * x * w * I, th = P([0.1, 0.2, 0.5]), T = k * th;
      return { t: "Reiknaðu snúningskerfi", s: `Skífa hefur I = ${nf(I)} kg·m², k = ${nf(k)} N·m/rad og c = ${nf(c)} N·m·s/rad. Við t = 0 er sett á hana fast vægi, τ = ${nf(T)} N·m.`, mynd: kerfiS,
        skref: [
          { q: r`Hver er summa vægja á skífuna? Skrifaðu \(T\) fyrir ytra vægið og \(w\) fyrir hornhraðann \(\omega\). Hin táknin eru \(k\), \(c\) og \(\theta\).`, vars: ["T", "k", "c", "theta", "w"], uttr: "T-k*theta-c*w", fyrir: r`\(\sum\tau =\)`, h: "Ytra vægið með plús, gormur og dempari með mínus.", ut: r`\(\tau - k\,\theta - c\,\omega = I\,\theta''\).` },
          { q: "Hver er diffurjafnan með tölum?", mynd: vm("τ", ["kθ", "cω"]), o: [`\\(${co(I, "\\theta''")} ${sg(c, "\\theta'")} ${sg(k, "\\theta")} = ${nf(T)}\\)`, `\\(${co(I, "\\theta''")} ${sg(-c, "\\theta'")} ${sg(-k, "\\theta")} = ${nf(T)}\\)`, `\\(${co(k, "\\theta''")} ${sg(c, "\\theta'")} ${sg(I, "\\theta")} = ${nf(T)}\\)`], a: 0, ov: { 1: "Liðirnir skipta um formerki þegar þeir fara yfir jafnaðarmerkið.", 2: "Hverfitregðan margfaldar hornhröðunina, gormstuðullinn hornið." }, h: "Færðu gorm og dempara vinstra megin.", ut: "Sama form og fyrir massa á beinni línu." },
          { q: "Hver er náttúrulega tíðnin?", l: r`\(\omega_n\)`, a: w, u: "rad/s", h: r`\(\omega_n = \sqrt{\frac{k}{I}}\)`, ut: r`\(\sqrt{\frac{${nf(k)}}{${nf(I)}}} = ${w}\) rad/s.` },
          { q: "Hvert er dempunarhlutfallið?", l: r`\(\xi\)`, a: x, h: r`\(2\xi\omega_n = \frac{c}{I}\)`, ut: r`\(\xi = \frac{${nf(c)}}{2 \cdot ${nf(I)} \cdot ${w}} = ${nf(x)}\). Minna en 1, svo skífan sveiflast.` },
          { q: "Hvert er lokahornið í gráðum?", l: r`\(\theta_\infty\)`, a: th / RAD, u: "°", h: [r`\(k\,\theta_\infty = \tau\) gefur horn í radíönum.`, r`Margfaldaðu með \(\frac{180}{\pi}\).`], ut: r`\(\theta_\infty = \frac{${nf(T)}}{${nf(k)}} = ${nf(th)}\) rad, sem er ${nf(th / RAD)}°.` }
        ], lok: r`\[ ${co(I, "\\theta''")} ${sg(c, "\\theta'")} ${sg(k, "\\theta")} = ${nf(T)} \]`, pl: { f: onnur(th, x, w), xmax: Math.min(20, 5 / (x * w)), yref: th, yrefl: "lokahorn", yl: "θ [rad]" } };
    } },
    { t: "herma", n: "Snúðu skífunni", s: "Skífan er fest við spíralgorm. Bláa strikið sýnir hornið núna og rauða strikalínan lokahornið.", w: 640, h: 250,
      breytur: [{ k: "I", n: r`Hverfitregða \(I\)`, min: 0.1, max: 2, step: 0.1, v: 0.5, u: "kg·m²" }, { k: "c", n: r`Dempun \(c\)`, min: 0, max: 8, step: 0.1, v: 0.4, u: "N·m·s/rad" }, { k: "k", n: r`Gormstuðull \(k\)`, min: 1, max: 10, step: 0.5, v: 5, u: "N·m/rad" }, { k: "T", n: r`Vægi \(\tau\)`, min: 1, max: 10, step: 0.5, v: 5, u: "N·m" }],
      tmax: 10, svorun: p => onnur(p.T / p.k, xis(p), Math.sqrt(p.k / p.I)), teikna: (p, t, v) => spiral(p, v),
      jafna: p => r`\(${co(p.I, "\\theta''")} ${p.c ? sg(p.c, "\\theta'") : ""} ${sg(p.k, "\\theta")} = ${nf(p.T)}\)`,
      graf: p => ({ yl: "θ [rad]", yref: p.T / p.k, yrefl: "lokahorn" }),
      maelar: p => [{ l: "Lokahorn", v: p.T / p.k / RAD, u: "°" }, { l: r`\(\omega_n\)`, v: Math.sqrt(p.k / p.I), u: "rad/s" }, { l: r`\(\xi\)`, v: xis(p) }],
      verkefni: [
        { q: "Láttu skífuna stoppa í hálfum radíana, um 28,6°.", ok: p => Math.abs(p.T / p.k - 0.5) < 1e-9, ut: r`\(\theta_\infty = \frac{\tau}{k}\). Hverfitregða og dempun ráða engu um lokahornið.` },
        { q: r`Fáðu \(\xi\) á milli 0,65 og 0,75.`, ok: p => xis(p) >= 0.65 && xis(p) <= 0.75, ut: r`Skífan fer þá aðeins fram úr og sest fljótt. \(\xi = \frac{c}{2\sqrt{I k}}\).` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ I\,\theta'' + c\,\theta' + k\,\theta = \tau \]\[ \omega_n = \sqrt{\tfrac{k}{I}},\quad \xi = \tfrac{c}{2\sqrt{I k}},\quad \theta_\infty = \tfrac{\tau}{k} \]\[ E = \tfrac12 k\theta^2,\; E = \tfrac12 I\omega^2,\; P = c\,\omega^2 \]`, gen: [
      { id: "stadlar", n: "ωₙ, ξ og horn", make() { const I = P([0.05, 0.1, 0.4, 1, 2]), w = P([3, 5, 8, 10]), x = P([0.2, 0.4, 0.5, 0.7]), k = I * w * w, c = 2 * x * w * I, th = P([0.05, 0.1, 0.25]), T = k * th; return { t: "Lestu úr snúningsjöfnunni", s: `Gefið er \\[ ${co(I, "\\theta''")} ${sg(c, "\\theta'")} ${sg(k, "\\theta")} = \\tau \\] og vægið er ${nf(T)} N·m. Finndu náttúrulega tíðni, dempunarhlutfall og lokahorn.`, f: [{ l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: x }, { l: r`\(\theta_\infty\)`, a: th, u: "rad" }], h: [`Deildu öllu með ${nf(I)} svo \\(\\theta''\\) standi eitt.`, r`Fasti liðurinn er \(\omega_n^2\), stuðullinn við \(\theta'\) er \(2\xi\omega_n\).`], sol: [`\\(\\omega_n = \\sqrt{\\frac{${nf(k)}}{${nf(I)}}} = ${w}\\) rad/s.`, `\\(\\xi = \\frac{${nf(c)}}{2 \\cdot ${nf(I)} \\cdot ${w}} = ${nf(x)}\\).`, `\\(\\theta_\\infty = \\frac{${nf(T)}}{${nf(k)}} = ${nf(th)}\\) rad.`], pl: { f: onnur(th, x, w), xmax: 6 / (x * w), yref: th, yrefl: "lokahorn", yl: "θ [rad]" } }; } },
      { id: "orka", n: "Orka og afl", make() { const k = P([2, 5, 10, 20]), th = P([0.2, 0.5, 1, 2]), I = P([0.1, 0.5, 2]), w = P([2, 5, 10, 20]), c = P([0.01, 0.05, 0.2]); return { t: "Orka í snúningi", s: `Snúningsgormur (k = ${k} N·m/rad) er undinn um ${nf(th)} rad. Sveifluhjól (I = ${nf(I)} kg·m²) snýst á ${w} rad/s og lega þess hefur c = ${nf(c)} N·m·s/rad. Finndu orkuna í gorminum, orkuna í hjólinu og aflið sem tapast í legunni.`, f: [{ l: "Orka í gormi", a: k * th * th / 2, u: "J" }, { l: "Orka í hjóli", a: I * w * w / 2, u: "J" }, { l: "Afl í legu", a: c * w * w, u: "W" }], h: [r`\(\frac12 k\theta^2\) og \(\frac12 I\omega^2\).`, r`\(P = c\,\omega^2\).`], sol: [`\\(\\frac12 \\cdot ${k} \\cdot ${nf(th)}^2 = ${nf(k * th * th / 2)}\\) J.`, `\\(\\frac12 \\cdot ${nf(I)} \\cdot ${w}^2 = ${nf(I * w * w / 2)}\\) J.`, `\\(${nf(c)} \\cdot ${w}^2 = ${nf(c * w * w)}\\) W.`] }; } }
    ] }
  ]
};

const L3 = {
  id: "an-tregdu", n: "Horn inn, horn út", titill: "Þegar inntakið er horn og engin hverfitregða er með", inn: "Dæmi 5.3.2 í heftinu er lítið en geymir tvær hugmyndir sem koma oft fyrir: summa vægja er núll, og dempari sendir hraða áfram en ekki stöðu.",
  blokkir: [
    { t: "txt", h: r`<h2>Engin tregða, engin hröðunarliður</h2>
<p>Léttur öxulbútur hefur svo litla hverfitregðu að við setjum \(I = 0\). Þá segir \(\sum\tau = I\,\theta''\) að summa vægja sé <b>núll á hverju augnabliki</b>, líka þegar öxullinn er á hreyfingu.</p>
<p>Dempari á milli tveggja öxla finnur aðeins fyrir <b>mun á hornhraða</b>. Ef báðir endar snúast jafn hratt ber hann ekkert vægi. Vægið á mig er \(c\,(\omega_{hinn} - \omega_{ég})\).</p>` },
    { t: "syni", n: "Gormur og dempari í röð (dæmi 5.3.2 í hefti)", s: r`Snúningsgormur \(k\) er fastur í vegg og tengist öxulbút með hornið \(\theta_o\). Þaðan liggur dempari \(c\) að öðrum öxli sem er snúið um \(\theta_i\). Finndu samband \(\theta_i\) (inntak) og \(\theta_o\) (úttak).`, mynd: d532,
      skref: [
        { h: "Skoðaðu öxulbútinn á milli", mynd: d532k, e: r`Hann er í \(\theta_o\). Á hann verka gormurinn og demparinn.`, af: "Úttakið er horn þessa búts, svo jafnan á að lýsa vægjunum á hann." },
        { h: "Vægin með reglunni hinn mínus ég", e: r`Gormur, hinn endinn er veggur: \(k(0 - \theta_o) = -k\,\theta_o\).<br>Dempari, hinn endinn er \(\theta_i\): \(c\,(\theta_i' - \theta_o')\).` },
        { h: "Summan er núll", e: r`\[ c\,(\theta_i' - \theta_o') - k\,\theta_o = 0 \]`, af: "Engin hverfitregða, svo hægri hliðin er núll." },
        { h: "Margfaldaðu út og safnaðu", e: r`\(c\,\theta_i' - c\,\theta_o' - k\,\theta_o = 0\). Leggðu \(c\,\theta_o' + k\,\theta_o\) við báðum megin: \[ c\,\theta_o' + k\,\theta_o = c\,\theta_i' \]` },
        { h: "Deildu með c", e: r`\[ \theta_o' + \frac{k}{c}\,\theta_o = \theta_i' \]` },
        { h: "Yfirfærslufall", e: r`\((c\,s + k)\,\Theta_o = c\,s\,\Theta_i\), svo \[ \frac{\Theta_o}{\Theta_i} = \frac{c\,s}{c\,s + k} = \frac{\tau s}{\tau s + 1} \qquad \tau = \frac{c}{k} \]`, af: r`Seinna formið fæst með því að deila ofan og neðan með \(k\). Hér er \(\tau\) tímastuðull, ekki vægi. Sami stafur er notaður fyrir hvort tveggja, svo einingin segir til.` }
      ],
      svar: r`\[ \theta_o' + \frac{k}{c}\,\theta_o = \theta_i' \] Athugun: \(G(0) = 0\). Ef þú snýrð inntakinu og heldur því kyrru vindur gormurinn úttakið aftur í núll, því kyrr dempari heldur engu.` },
    { t: "spurn", q: r`Þú snýrð \(\theta_i\) snöggt um 1 rad og heldur svo föstu. Hvernig hreyfist \(\theta_o\)?`, mynd: d532, o: ["Stekkur með í fyrstu og sígur svo aftur í núll", "Fer hægt upp í 1 rad og er þar", "Hreyfist ekkert"], a: 0, ut: r`Í snöggri hreyfingu er demparinn stífur og tekur úttakið með. Svo stoppar inntakið og gormurinn vindur ofan af sér: \(\theta_o(t) = e^{-t/\tau}\).`, ov: { 1: "Hvað heldur gorminum undnum þegar inntakið er kyrrt? Demparinn gefur eftir.", 2: "Demparinn streitist á móti hraðamun. Mjög hröð hreyfing gefur mikið vægi." } },
    { t: "leid", id: "an1", make() {
      const k = P([2, 4, 5, 10]), tau = P([0.2, 0.5, 1, 2]), c = k * tau, a = P([0.5, 1, 2]), t1 = tau * P([1, 2]);
      return { t: "Dæmi 5.3.2 með tölum", s: `Snúningsgormurinn er k = ${k} N·m/rad og demparinn c = ${nf(c)} N·m·s/rad. Inntakinu θᵢ er snúið snöggt úr 0 í ${nf(a)} rad og haldið þar.`, mynd: d532,
        skref: [
          { q: r`Hver er rétta vægisjafnan fyrir bútinn \(\theta_o\)?`, o: [r`\(c(\theta_i' - \theta_o') - k\,\theta_o = 0\)`, r`\(c(\theta_i' - \theta_o') + k\,\theta_o = 0\)`, r`\(c(\theta_i - \theta_o) - k\,\theta_o = 0\)`, r`\(c(\theta_i' - \theta_o') - k(\theta_i - \theta_o) = 0\)`], a: 0, ov: { 1: "Gormurinn vindur bútinn til baka að núlli. Hvaða formerki fær hann?", 2: "Þetta væri gormur. Dempari fer eftir mun á hornhraða.", 3: r`Gormurinn er fastur í veggnum, ekki í \(\theta_i\).` }, h: "Hinn mínus ég fyrir hvorn hlut. Summan er núll því engin hverfitregða er með.", ut: "Dempari dregur áfram, gormur heldur aftur af." },
          { q: r`Finndu yfirfærslufallið \(\frac{\Theta_o}{\Theta_i}\) með \(c\), \(k\) og \(s\).`, vars: ["c", "k", "s"], uttr: "c*s/(c*s+k)", fyrir: r`\(G(s) =\)`, h: [r`Laplace: \(c\,s\,\Theta_i - c\,s\,\Theta_o - k\,\Theta_o = 0\).`, r`Safnaðu \(\Theta_o\): \((c\,s + k)\,\Theta_o = c\,s\,\Theta_i\).`], ut: "s í teljaranum segir að kerfið bregst við breytingu, ekki við stöðu." },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: tau, u: "s", h: r`Deildu ofan og neðan með \(k\). Þá er nefnarinn \(\frac{c}{k}s + 1\).`, ut: r`\(\tau = \frac{c}{k} = \frac{${nf(c)}}{${k}} = ${nf(tau)}\) s.` },
          { q: r`Inntakið er þrep, \(\Theta_i = \frac{${nf(a)}}{s}\). Þá er \(\Theta_o = \frac{${nf(a)}\,\tau}{\tau s + 1} = \frac{${nf(a)}}{s + 1/\tau}\). Hvert er hornið rétt eftir þrepið, við \(t = 0^+\)?`, l: r`\(\theta_o(0^+)\)`, a, u: "rad", h: r`Andhverfan af \(\frac{A}{s + b}\) er \(A\,e^{-b t}\).`, ut: r`\(\theta_o(t) = ${nf(a)}\,e^{-t/${nf(tau)}}\), sem byrjar í ${nf(a)} rad.` },
          { q: `Hvert er hornið eftir ${nf(t1)} s?`, l: r`\(\theta_o\)`, a: a * Math.exp(-t1 / tau), u: "rad", h: `Settu t = ${nf(t1)} inn. Þú mátt skrifa ${nf(a)}*exp(-${nf(t1)}/${nf(tau)}).`, ut: r`\(${nf(a)} \cdot e^{-${nf(t1 / tau)}} = ${nf(a * Math.exp(-t1 / tau))}\) rad.` }
        ], lok: r`\[ \theta_o(t) = ${nf(a)}\,e^{-t/${nf(tau)}} \] Úttakið stekkur með en gormurinn dregur það aftur í núll.`, pl: { f: t => a * Math.exp(-t / tau), xmax: 5 * tau, yl: "θₒ [rad]", marks: [{ x: tau, l: "τ" }] } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Engin hverfitregða: \(\sum\tau = 0\).</p>\[ c(\omega_{hinn} - \omega_{ég}) \]<p>Dæmi 5.3.2:</p>\[ \theta_o' + \frac{k}{c}\theta_o = \theta_i' \]<p>Hlutum víxlað (dempari í vegg, gormur á milli):</p>\[ c\,\theta_o' + k\,\theta_o = k\,\theta_i \]`, gen: [
      { id: "deyr", n: "Dempari sendir", make() { const k = P([1, 2, 5, 10, 20]), tau = P([0.1, 0.2, 0.5, 2]), c = k * tau, a = P([0.5, 1, 1.5]), n = P([1, 2, 3]); return { t: "Hversu fljótt gefur gormurinn til baka?", s: `Kerfið er eins og í dæmi 5.3.2 með k = ${k} N·m/rad og c = ${nf(c)} N·m·s/rad. Inntakinu er snúið snöggt um ${nf(a)} rad. Finndu tímastuðulinn og hornið á úttakinu eftir ${nf(n * tau)} s.`, mynd: d532, f: [{ l: "Tímastuðull", a: tau, u: "s" }, { l: r`\(\theta_o\)`, a: a * Math.exp(-n), u: "rad" }], h: [r`\(\tau = \frac{c}{k}\).`, r`\(\theta_o(t) = \theta_i\,e^{-t/\tau}\).`], sol: [`\\(\\tau = \\frac{${nf(c)}}{${k}} = ${nf(tau)}\\) s.`, `Tíminn er \\(t = ${n === 1 ? "" : n}\\tau\\), svo \\(\\theta_o = ${nf(a)} \\cdot e^{-${n}} = ${nf(a * Math.exp(-n))}\\) rad.`] }; } },
      { id: "vixl", n: "Gormur sendir", make() { const k = P([2, 4, 5, 10]), c = R(1, 9); return { t: "Hlutunum víxlað", s: `Nú er demparinn (c = ${c} N·m·s/rad) á milli úttaksins og veggjar en gormurinn (k = ${k} N·m/rad) á milli inntaks og úttaks. Finndu yfirfærslufallið með tölum og tímastuðulinn.`, mynd: D.mynd(640, 160, D.veggur(80, 35, 105, "v") + D.dempari(80, 90, 270, 90) + D.txt(175, 120, "c") + D.lina(270, 90, 330, 90) + snu(300, 90, "θ_o") + D.gormur(330, 90, 450, 90) + D.txt(390, 72, "k") + D.lina(450, 90, 540, 90) + snu(495, 90, "θ_i")), f: [{ l: r`\(\frac{\Theta_o}{\Theta_i} =\)`, uttr: `${k}/(${c}*s+${k})`, vars: ["s"] }, { l: "Tímastuðull", a: c / k, u: "s" }], h: [r`Vægi á \(\theta_o\): \(k(\theta_i - \theta_o) - c\,\theta_o' = 0\).`, r`Laplace: \((c\,s + k)\,\Theta_o = k\,\Theta_i\).`], sol: [`\\(${k}(\\theta_i - \\theta_o) - ${co(c, "\\theta_o'")} = 0\\).`, `\\((${co(c, "s")} + ${k})\\,\\Theta_o = ${k}\\,\\Theta_i\\), svo \\(G = \\frac{${k}}{${co(c, "s")} + ${k}}\\).`, `\\(\\tau = \\frac{${c}}{${k}} = ${nf(c / k)}\\) s. Nú er \\(G(0) = 1\\): úttakið eltir inntakið alla leið.`] }; } }
    ] }
  ]
};

const tauS = p => (p.I + p.r * p.r * p.m) / (p.c * p.r * p.r);
const L4 = {
  id: "bein-lina", n: "Snúningur í beina línu", titill: "Tannhjól knýr belti", inn: "Mótorar snúast en oft viljum við hreyfingu eftir línu: færiband, prentara eða bíl. Radíus hjólsins tengir heimana tvo.",
  blokkir: [
    { t: "txt", h: r`<h2>Tvær brýr á milli heimanna</h2>
<p>Hjól með radíus \(r\) veltur á belti eða tannstöng án þess að renna til. Þá gilda tvö sambönd:</p>
<div class="tbl"><table><tr><th>Brú</th><th>Samband</th><th>Hvers vegna?</th></tr>
<tr><td>Hraði</td><td>\(v = r\,\omega\)</td><td>Jaðar hjólsins og beltið fara jafn hratt í snertipunktinum</td></tr>
<tr><td>Kraftur</td><td>\(F = \frac{\tau}{r}\)</td><td>Vægi er kraftur sinnum armur og armurinn er \(r\)</td></tr></table></div>
<p><b>Uppskriftin:</b> skrifaðu eina jöfnu fyrir snúninginn (\(\sum\tau = I\,\omega'\)) og eina fyrir línuna (\(\sum F = m\,v'\)). Tengdu þær með brúnum tveimur og útilokaðu það sem enginn spurði um.</p>` },
    { t: "syni", n: "Dæmi 5.3.8 í hefti", s: r`Vægið \(\tau_i\) snýr öxli með hjóli sem hefur hverfitregðuna \(I\) og radíus \(r\). Hjólið knýr belti með massann \(m\). Á beltið verkar núningskraftur \(c\,v\). Finndu samband \(\tau_i\) (inntak) og hraða beltisins \(v\) (úttak).`, mynd: d538,
      skref: [
        { h: "Skiptu kerfinu í tvennt", mynd: d538k, e: r`Vægið sem hjólið skilar til beltisins köllum við \(\tau_o\). Beltið fær kraftinn \(\frac{\tau_o}{r}\) og hjólið fær sama kraft til baka.`, af: r`\(\tau_o\) er innri stærð, eins og miðkrafturinn á milli tveggja massa. Hún á að hverfa í lokin.` },
        { h: "Jafna hjólsins", e: r`\[ \tau_i - \tau_o = I\,\omega' \qquad (1) \]` },
        { h: "Jafna beltisins", e: r`\[ \frac{\tau_o}{r} - c\,v = m\,v' \qquad (2) \]` },
        { h: "Notaðu hraðabrúna", e: r`\(v = r\,\omega\) gefur \(\omega = \frac{v}{r}\) og \(\omega' = \frac{v'}{r}\). Settu í (1): \[ \tau_i - \tau_o = \frac{I}{r}\,v' \]`, af: r`Spurt er um \(v\), svo \(\omega\) á að hverfa. Radíusinn er fastur, svo afleiðan fer beint í gegn.` },
        { h: "Einangraðu τₒ og settu í (2)", e: r`\(\tau_o = \tau_i - \frac{I}{r}v'\). Margfaldaðu (2) með \(r\): \(\tau_o - r\,c\,v = r\,m\,v'\). Settu inn: \[ \tau_i - \frac{I}{r}\,v' - r\,c\,v = r\,m\,v' \]` },
        { h: "Safnaðu v-liðunum", e: r`\[ \left(\frac{I}{r} + r\,m\right)v' + r\,c\,v = \tau_i \] Samnefnari í sviganum: \(\frac{I}{r} + r\,m = \frac{I + r^2 m}{r}\).` },
        { h: "Láttu v′ standa eitt", e: r`Margfaldaðu alla liði með \(\frac{r}{I + r^2 m}\): \[ v' + \frac{c\,r^2}{I + r^2 m}\,v = \frac{r}{I + r^2 m}\,\tau_i \]` }
      ],
      svar: r`Þetta er kerfi af fyrstu gerð. Lokahraðinn er \(v_\infty = \frac{\tau_i}{c\,r}\) og tímastuðullinn \(\tau = \frac{I + r^2 m}{c\,r^2}\). Einingaathugun: \(I\) og \(r^2 m\) eru bæði kg·m², svo leggja má þau saman. (Í handskrifuðu lausninni stendur á einum stað 1 þar sem á að vera \(I\).)` },
    { t: "spurn", q: r`Í jöfnunni kemur \(I + r^2 m\) fyrir. Hvað þýðir \(r^2 m\)?`, o: ["Massi beltisins eins og hjólið finnur fyrir honum, sem hverfitregða", "Hverfitregða hjólsins sjálfs", "Núningurinn á beltinu"], a: 0, ut: r`Beltið er tregt og hjólið þarf að draga það með. Séð frá ásnum er það eins og massinn \(m\) sitji í fjarlægðinni \(r\).`, ov: { 1: r`Hún er \(I\). Stafurinn \(m\) er massi annars hlutar.`, 2: r`Núningurinn er í liðnum með \(c\).` } },
    { t: "leid", id: "bl1", make() {
      const rr = P([0.05, 0.1, 0.2]), m = P([2, 5, 10]), I = P([0.01, 0.02, 0.05]), c = P([10, 20, 40]), v = P([0.5, 1, 2]), T = c * rr * v, tau = (I + rr * rr * m) / (c * rr * rr);
      return { t: "Færiband", s: `Hjól með I = ${nf(I)} kg·m² og r = ${nf(rr)} m knýr band sem er ${m} kg. Núningur á bandið er c·v með c = ${c} N·s/m. Mótorinn gefur fast vægi, τᵢ = ${nf(T)} N·m.`, mynd: d538,
        skref: [
          { q: r`Hver er krafturinn á bandið ef hjólið skilar væginu \(\tau_o\)? Notaðu \(T\) fyrir \(\tau_o\).`, vars: ["T", "r"], uttr: "T/r", fyrir: r`\(F =\)`, h: r`\(\tau = F\,r\). Einangraðu \(F\).`, ut: r`\(F = \frac{\tau_o}{r}\).` },
          { q: "Hvaða jöfnupar lýsir kerfinu?", mynd: d538k, o: [r`\(\tau_i - \tau_o = I\,\omega'\) og \(\frac{\tau_o}{r} - c\,v = m\,v'\)`, r`\(\tau_i + \tau_o = I\,\omega'\) og \(\frac{\tau_o}{r} - c\,v = m\,v'\)`, r`\(\tau_i - \tau_o = I\,\omega'\) og \(r\,\tau_o - c\,v = m\,v'\)`], a: 0, ov: { 1: "Bandið streitist á móti hjólinu. Það vægi hægir á hjólinu.", 2: r`Hér er deilt með \(r\) en ekki margfaldað. Skoðaðu einingarnar: N·m sinnum m er ekki kraftur.` }, h: r`Það sem hjólið gefur bandinu (\(\tau_o\)) missir hjólið.`, ut: "Ein jafna fyrir snúning, ein fyrir línu." },
          { q: r`Hver er heildartregðan \(I + r^2 m\)?`, l: r`\(I + r^2 m\)`, a: I + rr * rr * m, u: "kg·m²", h: `${nf(I)} + ${nf(rr)}^2*${m}`, ut: r`\(${nf(I)} + ${nf(rr)}^2 \cdot ${m} = ${nf(I + rr * rr * m)}\) kg·m².` },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: tau, u: "s", h: [r`\(\frac{I + r^2 m}{r}\,v' + c\,r\,v = \tau_i\). Deildu með stuðlinum framan við \(v\).`, r`\(\tau = \frac{I + r^2 m}{c\,r^2}\).`], ut: r`\(\tau = \frac{${nf(I + rr * rr * m)}}{${c} \cdot ${nf(rr)}^2} = ${nf(tau)}\) s.` },
          { q: "Hver er lokahraði bandsins?", l: r`\(v_\infty\)`, a: v, u: "m/s", h: r`Í lokin er \(v' = 0\): \(c\,r\,v = \tau_i\).`, ut: r`\(v_\infty = \frac{${nf(T)}}{${c} \cdot ${nf(rr)}} = ${nf(v)}\) m/s.` },
          { q: "Hversu hratt snýst hjólið þá?", l: r`\(\omega_\infty\)`, a: v / rr, u: "rad/s", h: r`\(v = r\,\omega\).`, ut: r`\(\omega = \frac{${nf(v)}}{${nf(rr)}} = ${nf(v / rr)}\) rad/s, sem er ${nf(rpm(v / rr))} sn./mín.` }
        ], lok: r`\[ v(t) = ${nf(v)}\left(1 - e^{-t/${nf(tau)}}\right) \]`, pl: { f: fyrsta(0, v, tau), xmax: 5 * tau, yref: v, yrefl: "lokahraði", yl: "v [m/s]", marks: [{ x: tau, l: "τ" }] } };
    } },
    { t: "herma", n: "Knýðu beltið", s: "Stærra hjól gefur meiri hraða á jaðri en minni kraft. Prófaðu hvað gerist við lokahraðann.", w: 640, h: 220,
      breytur: [{ k: "T", n: r`Vægi \(\tau_i\)`, min: 0.5, max: 5, step: 0.5, v: 2, u: "N·m" }, { k: "r", n: r`Radíus \(r\)`, min: 0.05, max: 0.2, step: 0.01, v: 0.1, u: "m" }, { k: "I", n: r`Hverfitregða \(I\)`, min: 0.01, max: 0.2, step: 0.01, v: 0.05, u: "kg·m²" }, { k: "m", n: r`Massi beltis \(m\)`, min: 1, max: 20, step: 1, v: 5, u: "kg" }, { k: "c", n: r`Núningur \(c\)`, min: 5, max: 50, step: 5, v: 20, u: "N·s/m" }],
      tmax: p => 5 * tauS(p), svorun: p => fyrsta(0, p.T / (p.c * p.r), tauS(p)),
      teikna: (p, t, v) => { const q = tauS(p), V = p.T / (p.c * p.r), x = V * (t - q * (1 - Math.exp(-t / q))), R = 25 + 180 * p.r, k = Math.min(1, 12 / (V * q)); return stong({ R, x: x * 100 * k, th: -x * 100 * k / R }) + (v > 1e-3 ? D.or(520, 104 + R, 525 + Math.min(80, 25 * v + 6), 104 + R, "v", { dy: -2 }) : "") + D.bogaor(280, 88, R + 14, 285, 200) + D.txt(280 - R - 20, 40, "τ_i", { a: "end", b: 1, c: "var(--acc)" }); },
      jafna: p => r`\(v' + ${nf(1 / tauS(p))}\,v = ${nf(p.r / (p.I + p.r * p.r * p.m) * p.T)}\)`,
      graf: p => ({ yl: "v [m/s]", yref: p.T / (p.c * p.r), yrefl: "lokahraði", marks: [{ x: tauS(p), l: "τ" }] }),
      maelar: p => [{ l: "Lokahraði", v: p.T / (p.c * p.r), u: "m/s" }, { l: "Tímastuðull", v: tauS(p), u: "s" }, { l: "Hornhraði hjóls í lokin", v: p.T / (p.c * p.r * p.r), u: "rad/s" }],
      verkefni: [
        { q: "Náðu 2 m/s lokahraða.", ok: p => Math.abs(p.T / (p.c * p.r) - 2) < 0.02, ut: r`\(v_\infty = \frac{\tau_i}{c\,r}\). Minna hjól gefur meiri kraft á beltið og því meiri lokahraða.` },
        { q: "Fáðu tímastuðulinn undir 0,2 s.", ok: p => tauS(p) < 0.2, ut: r`\(\tau = \frac{I/r^2 + m}{c}\). Léttari hlutir eða stærri radíus gera kerfið sneggra.` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ v = r\,\omega \qquad F = \frac{\tau}{r} \]\[ v' + \frac{c r^2}{I + r^2 m}v = \frac{r}{I + r^2 m}\tau_i \]\[ v_\infty = \frac{\tau_i}{c r} \]`, gen: [
      { id: "bru", n: "Brúin", make() { const rr = P([0.05, 0.1, 0.25, 0.3]), w = P([10, 20, 40, 50]), T = P([1, 2, 5, 6]); return { t: "Á milli snúnings og línu", s: `Hjól með radíus ${nf(rr)} m snýst á ${w} rad/s og skilar væginu ${T} N·m til beltis. Hver er hraði beltisins, krafturinn á það og aflið sem fer yfir?`, f: [{ l: "Hraði", a: rr * w, u: "m/s" }, { l: "Kraftur", a: T / rr, u: "N" }, { l: "Afl", a: T * w, u: "W" }], h: [r`\(v = r\,\omega\) og \(F = \frac{\tau}{r}\).`, r`Aflið er \(F\,v\), eða \(\tau\,\omega\). Svarið á að vera það sama.`], sol: [`\\(v = ${nf(rr)} \\cdot ${w} = ${nf(rr * w)}\\) m/s.`, `\\(F = \\frac{${T}}{${nf(rr)}} = ${nf(T / rr)}\\) N.`, `\\(P = F\\,v = ${nf(T / rr)} \\cdot ${nf(rr * w)} = ${nf(T * w)}\\) W, sama og \\(\\tau\\,\\omega\\).`] }; } },
      { id: "band", n: "Belti", make() { const rr = P([0.1, 0.2]), m = P([4, 5, 10, 20]), I = P([0.05, 0.1, 0.2]), c = P([5, 10, 25]), T = P([1, 2, 4]); const tau = (I + rr * rr * m) / (c * rr * rr); return { t: "Lokahraði og tímastuðull", s: `Kerfið er eins og í dæmi 5.3.8: I = ${nf(I)} kg·m², r = ${nf(rr)} m, m = ${m} kg, c = ${c} N·s/m og τᵢ = ${T} N·m. Finndu lokahraða beltisins og tímastuðulinn.`, mynd: d538, f: [{ l: "Lokahraði", a: T / (c * rr), u: "m/s" }, { l: "Tímastuðull", a: tau, u: "s" }], h: [r`Settu \(v' = 0\) til að fá lokahraðann.`, r`\(\tau = \frac{I + r^2 m}{c\,r^2}\).`], sol: [`\\(v_\\infty = \\frac{${T}}{${c} \\cdot ${nf(rr)}} = ${nf(T / (c * rr))}\\) m/s.`, `\\(I + r^2 m = ${nf(I)} + ${nf(rr * rr * m)} = ${nf(I + rr * rr * m)}\\) kg·m² og \\(c\\,r^2 = ${nf(c * rr * rr)}\\).`, `\\(\\tau = \\frac{${nf(I + rr * rr * m)}}{${nf(c * rr * rr)}} = ${nf(tau)}\\) s.`], pl: { f: fyrsta(0, T / (c * rr), tau), xmax: 5 * tau, yref: T / (c * rr), yrefl: "lokahraði", yl: "v [m/s]" } }; } }
    ] }
  ]
};

const L5 = {
  id: "tannhjol", n: "Tannhjól og trissur", titill: "Tannhjól breyta vægi, trissur breyta stefnu", inn: "Heftið tekur þetta ekki sérstaklega fyrir, en aðferðin er sú sama og í dæmi 5.3.8: ein jafna á hvern hlut og svo samband á milli þeirra.",
  blokkir: [
    { t: "txt", h: r`<h2>Tvö tannhjól</h2>
<p>Lítið hjól (1) grípur í stórt hjól (2). Tennurnar renna ekki til, svo jaðrarnir fara jafn hratt: \(r_1\omega_1 = r_2\omega_2\). Krafturinn á milli tannanna er jafn stór á bæði hjólin: \(\frac{\tau_1}{r_1} = \frac{\tau_2}{r_2}\). Tennurnar eru jafn stórar á báðum, svo fjöldi þeirra \(N\) er í réttu hlutfalli við radíus. Hlutfallið heitir [[gírhlutfall|Segir hversu marga hringi litla hjólið fer á meðan það stóra fer einn.]]:</p>
\[ n = \frac{N_2}{N_1} = \frac{r_2}{r_1} \qquad \omega_2 = \frac{\omega_1}{n} \qquad \tau_2 = n\,\tau_1 \]
<p>Stóra hjólið snýst hægar en með meira vægi. Aflið \(\tau\,\omega\) er það sama báðum megin ef ekkert tapast. Hjólin snúast í gagnstæðar áttir.</p>
<h2>Trissa með massa</h2>
<p>Band yfir trissu ber [[bandkraft|Krafturinn sem bandið togar með. Hann er jafn stór í báðum endum á bandi sem hefur engan massa.]] \(T\). Hann togar massann upp og snýr trissunni með væginu \(T\,r\). Bandið rennur ekki til, svo hröðun massans er \(a = r\,\alpha\).</p>` },
    { t: "syni", n: "Hvað finnur mótorinn fyrir miklu?", s: r`Mótor beitir væginu \(\tau\) á öxul 1 með hverfitregðuna \(I_1\). Tannhjól með hlutfallið \(n\) flytur snúninginn á öxul 2 með \(I_2\) og snúningsdempara \(c\). Finndu diffurjöfnu fyrir \(\omega_1\).`, mynd: girm,
      skref: [
        { h: "Teiknaðu tannkraftinn", mynd: girk, e: r`Kallaðu kraftinn á milli tannanna \(f\). Hann hægir á hjóli 1 og knýr hjól 2.`, af: "Þetta er sama innri stærðin og τₒ í dæmi 5.3.8. Hún hverfur í lokin." },
        { h: "Ein jafna á hvorn öxul", e: r`\[ \tau - f\,r_1 = I_1\,\omega_1' \qquad f\,r_2 - c\,\omega_2 = I_2\,\omega_2' \]`, af: "Hvor öxull hefur sína jákvæðu stefnu, þá átt sem hann snýst í raun." },
        { h: "Einangraðu f í seinni jöfnunni", e: r`\[ f = \frac{I_2\,\omega_2' + c\,\omega_2}{r_2} \]` },
        { h: "Settu inn í þá fyrri", e: r`\(\frac{r_1}{r_2} = \frac{1}{n}\), svo \[ \tau - \frac{1}{n}\left(I_2\,\omega_2' + c\,\omega_2\right) = I_1\,\omega_1' \]` },
        { h: "Skiptu ω₂ út fyrir ω₁/n", e: r`\[ \tau - \frac{1}{n^2}\left(I_2\,\omega_1' + c\,\omega_1\right) = I_1\,\omega_1' \]`, af: r`Eitt \(\frac{1}{n}\) kemur frá vægisbrúnni og annað frá hraðabrúnni. Þess vegna er \(n\) í öðru veldi.` },
        { h: "Safnaðu", e: r`\[ \left(I_1 + \frac{I_2}{n^2}\right)\omega_1' + \frac{c}{n^2}\,\omega_1 = \tau \]` }
      ],
      svar: r`Séð frá mótornum er hverfitregðu og dempun hinum megin við gírinn deilt með \(n^2\). Með \(n = 10\) finnur mótorinn aðeins 1% af \(I_2\).` },
    { t: "spurn", q: "Mótor með 20 tanna hjól knýr 60 tanna hjól. Hvað gerist?", o: ["Hraðinn verður þriðjungur og vægið þrefalt", "Hraðinn þrefaldast og vægið verður þriðjungur", "Hraði og vægi þrefaldast bæði", "Hraðinn verður níundi hluti"], a: 0, ut: r`\(n = \frac{60}{20} = 3\). \(\omega_2 = \frac{\omega_1}{3}\) og \(\tau_2 = 3\tau_1\).`, ov: { 1: "Litla hjólið þarf þrjá hringi til að koma því stóra einn hring. Hvort snýst þá hraðar?", 2: "Þá kæmi níu sinnum meira afl út en inn.", 3: r`\(n^2\) kemur fyrir þegar hverfitregða er flutt á milli, ekki hraði.` } },
    { t: "leid", id: "tr1", make() {
      const m = P([1, 2, 5]), rr = P([0.1, 0.2]), q = P([1, 1.5, 3, 4]), I = m * q * rr * rr, a = m * G / (m + I / (rr * rr));
      return { t: "Massi togar í trissu", s: `Massi ${m} kg hangir í bandi sem er vafið utan um trissu með radíus r = ${nf(rr)} m og hverfitregðu I = ${nf(I)} kg·m². Sleppt er úr kyrrstöðu og núningur er hverfandi. Finndu hröðun massans og bandkraftinn.`, mynd: trissam,
        skref: [
          { q: r`Skrifaðu summu krafta á massann með plús niður. Notaðu \(m\), \(g\) og \(T\).`, vars: ["m", "g", "T"], uttr: "m*g-T", fyrir: r`\(\sum F =\)`, h: "Þyngdin togar niður, bandið upp.", ut: r`\(m\,g - T = m\,a\).` },
          { q: r`Hvert er vægið á trissuna frá bandinu?`, mynd: trissak, vars: ["T", "r"], uttr: "T*r", fyrir: r`\(\sum\tau =\)`, h: "Kraftur sinnum armur.", ut: r`\(T\,r = I\,\alpha\).` },
          { q: r`Bandið rennur ekki til, svo \(\alpha = \frac{a}{r}\). Settu það í \(T\,r = I\,\alpha\) og einangraðu \(T\).`, vars: ["I", "a", "r"], uttr: "I*a/r^2", fyrir: r`\(T =\)`, h: r`\(T\,r = I\,\frac{a}{r}\). Deildu báðum megin með \(r\).`, ut: r`\(T = \frac{I}{r^2}\,a\). Trissan virkar eins og aukamassi, \(\frac{I}{r^2}\).` },
          { q: r`Settu \(T\) inn í jöfnu massans og einangraðu \(a\).`, vars: ["m", "g", "I", "r"], uttr: "m*g/(m+I/r^2)", fyrir: r`\(a =\)`, h: [r`\(m\,g - \frac{I}{r^2}a = m\,a\).`, r`\(m\,g = \left(m + \frac{I}{r^2}\right)a\).`], ut: r`\(a = \frac{m\,g}{m + I/r^2}\), alltaf minna en \(g\).` },
          { q: "Hver er hröðunin?", l: "a", a, u: "m/s²", h: `I/r² er ${nf(I / rr / rr)} kg.`, ut: r`\(a = \frac{${m} \cdot 9{,}81}{${m} + ${nf(I / rr / rr)}} = ${nf(a)}\) m/s².` },
          { q: "Hver er bandkrafturinn?", l: "T", a: m * (G - a), u: "N", h: r`\(T = m(g - a)\) eða \(T = \frac{I}{r^2}a\).`, ut: r`\(T = ${m}(9{,}81 - ${nf(a)}) = ${nf(m * (G - a))}\) N, minna en þyngdin ${nf(m * G)} N. Annars færi massinn ekki af stað niður.` }
        ], lok: r`\[ a = \frac{m\,g}{m + \frac{I}{r^2}} = ${nf(a)} \text{ m/s}^2 \]` };
    } },
    { t: "herma", n: "Skiptu um gír", s: "Hjól 1 er á mótornum. Breyttu tannfjöldanum og sjáðu hvað kemur út á hjóli 2. Tannfjöldinn á myndinni er réttur.", w: 640, h: 230,
      breytur: [{ k: "a", n: r`Tennur \(N_1\)`, min: 8, max: 32, step: 2, v: 16 }, { k: "b", n: r`Tennur \(N_2\)`, min: 8, max: 40, step: 2, v: 20 }, { k: "w", n: r`Hraði \(\omega_1\)`, min: 1, max: 12, step: 1, v: 6, u: "rad/s" }, { k: "T", n: r`Vægi \(\tau_1\)`, min: 1, max: 5, step: 0.5, v: 2, u: "N·m" }],
      tmax: 8, svorun: p => t => [p.w * t / (2 * Math.PI), p.w * t * p.a / p.b / (2 * Math.PI)], ferlar: [{ l: "hjól 1" }, { l: "hjól 2" }],
      teikna: (p, t) => gir({ r1: p.a * 2.4, r2: p.b * 2.4, N1: p.a, N2: p.b, th: p.w * t }),
      graf: () => ({ yl: "snúningar" }),
      maelar: p => [{ l: r`Hlutfall \(n\)`, v: p.b / p.a }, { l: r`\(\omega_2\)`, v: p.w * p.a / p.b, u: "rad/s" }, { l: r`\(\tau_2\)`, v: p.T * p.b / p.a, u: "N·m" }, { l: "Afl báðum megin", v: p.T * p.w, u: "W" }],
      verkefni: [
        { q: "Láttu hjól 2 snúast nákvæmlega helmingi hægar en hjól 1.", ok: p => p.b === 2 * p.a, ut: r`\(n = 2\): tvöfalt fleiri tennur, helmingi minni hraði, tvöfalt vægi.` },
        { q: "Fáðu 8 N·m út á hjóli 2.", ok: p => Math.abs(p.T * p.b / p.a - 8) < 1e-9, ut: r`\(\tau_2 = n\,\tau_1\). Taktu eftir að aflið hefur ekki aukist.` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ n = \frac{N_2}{N_1},\quad \omega_2 = \frac{\omega_1}{n},\quad \tau_2 = n\,\tau_1 \]<p>Flutt að mótor:</p>\[ I_{heild} = I_1 + \frac{I_2}{n^2} \]<p>Trissa:</p>\[ a = \frac{m g}{m + I/r^2} \]`, gen: [
      { id: "gir", n: "Gír", make() { const N1 = P([10, 12, 20]), n = P([2, 3, 4, 5]), w = P([60, 120, 300]), T = P([0.1, 0.2, 0.5]), I1 = P([0.001, 0.002]), I2 = P([0.01, 0.02, 0.05]) * n; return { t: "Mótor með gír", s: `Mótor snýst á ${w} rad/s og gefur ${nf(T)} N·m. Hjólið á honum hefur ${N1} tennur og grípur í hjól með ${N1 * n} tönnum. Hverfitregða mótorsins er ${nf(I1)} kg·m² og álagsins ${nf(I2)} kg·m². Finndu hraða og vægi álagsins og heildartregðuna séða frá mótornum.`, mynd: girm, f: [{ l: r`\(\omega_2\)`, a: w / n, u: "rad/s" }, { l: r`\(\tau_2\)`, a: T * n, u: "N·m" }, { l: "Heildartregða", a: I1 + I2 / n / n, u: "kg·m²" }], h: [`Gírhlutfallið er ${N1 * n}/${N1}.`, r`Tregðu álagsins er deilt með \(n^2\) áður en hún er lögð við.`], sol: [`\\(n = \\frac{${N1 * n}}{${N1}} = ${n}\\).`, `\\(\\omega_2 = \\frac{${w}}{${n}} = ${nf(w / n)}\\) rad/s og \\(\\tau_2 = ${n} \\cdot ${nf(T)} = ${nf(T * n)}\\) N·m.`, `\\(I = ${nf(I1)} + \\frac{${nf(I2)}}{${n}^2} = ${nf(I1 + I2 / n / n)}\\) kg·m².`] }; } },
      { id: "trissa", n: "Trissa", make() { const m = P([1, 2, 4]), M = P([2, 4, 8]), rr = P([0.1, 0.15, 0.2]), a = m * G / (m + M / 2); return { t: "Trissa sem heil skífa", s: `Massi ${m} kg hangir í bandi utan um trissu sem er heil skífa, ${M} kg með radíus ${nf(rr)} m. Finndu hverfitregðu trissunnar og hröðun massans.`, mynd: trissam, f: [{ l: "I", a: 0.5 * M * rr * rr, u: "kg·m²" }, { l: "Hröðun", a, u: "m/s²" }], h: [r`\(I = \frac12 M r^2\).`, r`\(a = \frac{m g}{m + I/r^2}\) og hér er \(\frac{I}{r^2} = \frac{M}{2}\).`], sol: [`\\(I = \\frac12 \\cdot ${M} \\cdot ${nf(rr)}^2 = ${nf(0.5 * M * rr * rr)}\\) kg·m².`, `\\(\\frac{I}{r^2} = ${nf(M / 2)}\\) kg.`, `\\(a = \\frac{${m} \\cdot 9{,}81}{${m} + ${nf(M / 2)}} = ${nf(a)}\\) m/s². Radíusinn styttist út.`] }; } }
    ] }
  ]
};

TK.kafli({
  id: "snuningur", hluti: "li", n: "Snúningur", stutt: "Vægi, hverfitregða, snúningsgormar og tannhjól. Sama aðferð og fyrir gorma, nýir stafir.",
  formulur: [
    { n: "Vægi", tex: r`\tau = F\,r`, ut: "Kraftur þvert á arm með lengdina r. Eining N·m." },
    { n: "Lögmál Newtons fyrir snúning", tex: r`\sum\tau = I\,\alpha = I\,\theta''`, ut: "I er hverfitregða í kg·m². Horn í radíönum." },
    { n: "Snúningsgormur", tex: r`\tau = k\,\theta`, ut: "k í N·m/rad. Vinnur gegn horninu." },
    { n: "Snúningsdempari", tex: r`\tau = c\,\omega = c\,\theta'`, ut: "c í N·m·s/rad. Vinnur gegn hornhraðanum." },
    { n: "Hverfitregða, gormur og dempari", tex: r`I\,\theta'' + c\,\theta' + k\,\theta = \tau`, ut: r`Náttúruleg tíðni \(\omega_n = \sqrt{k/I}\), dempunarhlutfall \(\xi = \frac{c}{2\sqrt{I k}}\).` },
    { n: "Orka og afl í snúningi", tex: r`E = \tfrac12 k\theta^2, \quad E = \tfrac12 I\omega^2, \quad P = c\,\omega^2`, ut: "Gormur og hverfitregða geyma orku, dempari tapar henni." },
    { n: "Gormur og dempari í röð, horn inn", tex: r`\theta_o' + \frac{k}{c}\theta_o = \theta_i'`, ut: "Dæmi 5.3.2. Engin hverfitregða, svo summa vægja er núll." },
    { n: "Snúningur í beina línu", tex: r`v = r\,\omega, \quad F = \frac{\tau}{r}`, ut: "Hjól sem rennur ekki til á belti eða tannstöng." },
    { n: "Hjól sem knýr belti", tex: r`v' + \frac{c\,r^2}{I + r^2 m}v = \frac{r}{I + r^2 m}\tau_i`, ut: "Dæmi 5.3.8." },
    { n: "Tannhjól", tex: r`n = \frac{N_2}{N_1}, \quad \omega_2 = \frac{\omega_1}{n}, \quad \tau_2 = n\,\tau_1`, ut: "Deildu hverfitregðu og dempun með n² þegar þú flytur þær yfir gírinn." }
  ],
  lexiur: [L1, L2, L3, L4, L5]
});
})();
