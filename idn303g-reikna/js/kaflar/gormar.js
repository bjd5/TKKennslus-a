/* Gormar, demparar og massar (hefti, kaflar 4, 5.1 og 5.3) */
(function () {
const { P, R, nf, co, sg, D, onnur, fyrsta } = TK, r = String.raw, MU = "var(--mute)", G = 9.81;

/* ---------- teikniföll ---------- */
/* Massi á gólfi, gormur og dempari í vegg vinstra megin. x = færsla í punktum, o.kr = sýna krafta */
function kerfi(o) {
  const x = o.x || 0, mx = 300 + x, my = 70;
  return D.veggur(50, 40, 130, "v") + D.veggur(50, 170, 540, "n") +
    D.gormur(50, 95, mx, 95) + (o.b === 0 ? "" : D.dempari(50, 145, mx, 145)) +
    D.txt(170, 74, "k") + (o.b === 0 ? "" : D.txt(170, 128, "c")) + D.massi(mx, my, 110, 100, "m") +
    (o.F === 0 ? "" : D.or(mx + 110, 120, mx + 110 + (o.Fl ?? 70), 120, "f(t)", { vid: "endi", dx: 24, dy: 14 })) +
    D.lina(300, 40, 300, 62, { c: MU, dash: "3 3", w: 1.5 }) + D.or(300, 50, 350, 50, "y(t)", { c: MU, vid: "endi", dx: 24, dy: 14 });
}
/* Færslumerki: strik og ör í jákvæða stefnu */
const st = (x, y, s) => D.lina(x, y - 13, x, y + 13, { c: MU, w: 1.5 }) + D.or(x, y, x + 42, y, s, { c: MU, vid: "endi", dx: 13, dy: 14 });
const stUpp = (x, y, s) => D.lina(x - 13, y, x + 13, y, { c: MU, w: 1.5 }) + D.or(x, y, x, y - 38, s, { c: MU, vid: "endi", dx: 0, dy: 6 });
const gl = (a, b, y, s) => D.gormur(a, y, b, y) + D.txt((a + b) / 2, y - 17, s);
const dl = (a, b, y, s) => D.dempari(a, y, b, y) + D.txt((a + b) / 2, y + 28, s);
/* Endi sem er hreyfður til: inntakið er færsla */
const hond = (x, y, s) => D.lina(x, y, x, y - 48) + D.hringur(x, y, 4, { fill: "var(--paper)" }) + D.or(x + 5, y - 48, x + 48, y - 48, s, { vid: "endi", dx: 13, dy: 14 }) + D.hringur(x, y - 48, 4, { fill: "var(--paper)" });
const kr = (x, y, L, s) => D.or(x, y, x + L, y, s, { vid: "endi", dx: 14, dy: 14 });
/* Kraftamynd: massi einn og sér, listar af kröftum til vinstri (v) og hægri (h) */
function km(cx, cy, n, v, h, W) {
  W = W || 80; const m = Math.max(v.length, h.length, 1), H = 34 * m + 18, y = (i, a) => cy + (i - (a.length - 1) / 2) * 34;
  return D.massi(cx - W / 2, cy - H / 2, W, H, n) +
    v.map((s, i) => D.or(cx - W / 2, y(i, v), cx - W / 2 - 58, y(i, v)) + D.txt(cx - W / 2 - 64, y(i, v) + 5, s, { a: "end", c: "var(--acc)", b: 1 })).join("") +
    h.map((s, i) => D.or(cx + W / 2, y(i, h), cx + W / 2 + 58, y(i, h)) + D.txt(cx + W / 2 + 64, y(i, h) + 5, s, { a: "start", c: "var(--acc)", b: 1 })).join("");
}
/* Lóðrétt kraftamynd */
function kml(cx, cy, n, u, d, b) {
  b = b || 62; const W = 120, H = 50, x = (i, a) => cx + (i - (a.length - 1) / 2) * b;
  return D.massi(cx - W / 2, cy - H / 2, W, H, n) +
    u.map((s, i) => D.or(x(i, u), cy - H / 2, x(i, u), cy - H / 2 - 38) + D.txt(x(i, u), cy - H / 2 - 45, s, { c: "var(--acc)", b: 1 })).join("") +
    d.map((s, i) => D.or(x(i, d), cy + H / 2, x(i, d), cy + H / 2 + 38) + D.txt(x(i, d), cy + H / 2 + 56, s, { c: "var(--acc)", b: 1 })).join("");
}
const jst = (x, y) => D.or(x, y, x + 60, y, "jákvæð stefna", { c: MU, vid: "endi", dx: 58, dy: 14 });
const kraftar = D.mynd(640, 180, km(320, 105, "m", ["ky", "cy′"], ["f(t)"], 110) + jst(235, 22), "Massi með ytri kraft til hægri og gormkraft og dempunarkraft til vinstri");

/* Rað- og hliðtengdir gormar hangandi í sama krafti */
const radm = D.mynd(640, 130, D.veggur(60, 35, 80, "v") + gl(60, 240, 75, "k_1") + D.punktur(240, 75) + gl(240, 420, 75, "k_2") + kr(420, 75, 70, "F") + st(240, 24, "x_1") + st(420, 24, "x_2"), "Tveir gormar í röð frá vegg að krafti F");
const radk = D.mynd(640, 130, gl(110, 250, 75, "k_1") + D.or(110, 75, 60, 75, "F") + D.or(250, 75, 300, 75, "F") + gl(390, 530, 75, "k_2") + D.or(390, 75, 340, 75, "F") + D.or(530, 75, 580, 75, "F"), "Sami kraftur F togar í báða enda beggja gormanna");
const hlidm = D.mynd(640, 150, D.veggur(60, 25, 115, "v") + gl(60, 330, 55, "k_1") + gl(60, 330, 115, "k_2") + D.lina(330, 55, 330, 115, { w: 3 }) + kr(330, 85, 80, "F") + st(330, 22, "x"), "Tveir gormar hlið við hlið frá vegg að sömu plötu");
/* k1, k2 í röð, c1 og c2 hlið við hlið */
const blandm = o => D.mynd(640, 200, D.veggur(50, 20, o[3] ? 165 : 115, "v") + D.gormur(50, 55, 185, 55) + D.punktur(185, 55) + D.gormur(185, 55, 320, 55) + D.txt(118, 38, o[0]) + D.txt(252, 38, o[1]) + D.dempari(50, 105, 320, 105) + D.txt(278, 97, o[2]) + (o[3] ? D.dempari(50, 155, 320, 155) + D.txt(278, 147, o[3]) : "") + D.massi(320, 35, 100, o[3] ? 140 : 95, "m") + kr(420, 100, 70, "F") + st(420, 20, "x"), "Massi tengdur í vegg með tveimur gormum í röð og " + (o[3] ? "tveimur dempurum hlið við hlið" : "einum dempara"));
/* Dæmi 5.3.7 */
const d537 = D.mynd(720, 225, D.veggur(30, 45, 160, "v") + gl(30, 190, 78, "k_1") + gl(30, 190, 122, "k_2") + D.dempari(30, 175, 110, 175) + D.dempari(110, 175, 190, 175) + D.punktur(110, 175, 3) + D.txt(70, 203, "c_1") + D.txt(150, 203, "c_2") + D.massi(190, 55, 60, 145, "m_1") +
  D.gormur(250, 78, 330, 78, { n: 5 }) + D.gormur(330, 78, 410, 78, { n: 5 }) + D.gormur(410, 78, 490, 78, { n: 5 }) + D.punktur(330, 78, 3) + D.punktur(410, 78, 3) + D.txt(290, 61, "k_3") + D.txt(370, 61, "k_4") + D.txt(450, 61, "k_5") + D.dempari(250, 122, 490, 122) + D.txt(455, 113, "c_3") + D.dempari(250, 175, 370, 175) + D.dempari(370, 175, 490, 175) + D.punktur(370, 175, 3) + D.txt(310, 203, "c_4") + D.txt(430, 203, "c_5") + D.massi(490, 55, 60, 145, "m_2") +
  gl(550, 640, 90, "k_6") + dl(550, 640, 160, "c_6") + D.lina(640, 40, 640, 175, { w: 3 }) + st(250, 24, "y") + st(550, 24, "x") + D.or(640, 40, 682, 40, "u", { vid: "endi", dx: 13, dy: 14 }), "Tveir massar með sex gormum og sex dempurum");
const d537b = D.mynd(720, 190, D.veggur(30, 40, 135, "v") + gl(30, 190, 80, "k′_1") + dl(30, 190, 135, "c′_1") + D.massi(190, 50, 60, 115, "m_1") + gl(250, 490, 80, "k′_2") + dl(250, 490, 135, "c′_2") + D.massi(490, 50, 60, 115, "m_2") + gl(550, 640, 80, "k_6") + dl(550, 640, 135, "c_6") + D.lina(640, 36, 640, 150, { w: 3 }) + st(250, 24, "y") + st(550, 24, "x") + D.or(640, 36, 682, 36, "u", { vid: "endi", dx: 13, dy: 14 }), "Einfölduð mynd: einn gormur og einn dempari á hverjum stað");

/* Lóðrétt kerfi: massi hangir. d = teygja í hvíld í punktum, y = færsla frá hvíld */
function hang(o) {
  const L0 = 95, y0 = 25 + L0 + (o.d ?? 40), my = y0 + (o.y || 0);
  return D.veggur(150, 25, 220, "u") + D.gormur(205, 25, 205, my) + (o.c === 0 ? "" : D.dempari(310, 25, 310, my)) + D.txt(182, 80, "k", { a: "end" }) + (o.c === 0 ? "" : D.txt(330, 80, "c", { a: "start" })) +
    D.massi(175, my, 170, 55, "m") + D.lina(110, 25 + L0, 200, 25 + L0, { c: MU, dash: "4 4", w: 1.5 }) + D.txt(105, 25 + L0 + 3, "óteygður", { a: "end", c: MU, s: 13 }) +
    D.lina(110, y0, 480, y0, { c: MU, dash: "4 4", w: 1.5 }) + D.txt(105, y0 + 14, "hvíldarstaða", { a: "end", c: MU, s: 13 }) +
    D.or(450, y0, 450, y0 + 45, "y", { c: MU, vid: "endi" }) + (o.F ? D.or(260, my + 55, 260, my + 55 + o.F, "f", { vid: "endi" }) : "");
}
const hangk = D.mynd(640, 215, kml(230, 107, "m", ["k(δ+y)", "cy′"], ["mg", "f"], 80) + D.or(470, 80, 470, 135, "jákvæð stefna niður", { c: MU }), "Massi með gormkraft og dempunarkraft upp, þyngd og ytri kraft niður");

/* Massi og einn hlutur eða tveir í vegg (án gorms, án dempara) */
const einn = (teg, s, Fs) => D.mynd(640, 150, D.veggur(60, 45, 90, "v") + (teg === "c" ? dl(60, 290, 90, "c") : gl(60, 290, 90, "k")) + D.massi(290, 50, 110, 80, "m") + kr(400, 90, 75, Fs || "F") + st(400, 26, s), teg === "c" ? "Massi tengdur í vegg með dempara" : "Massi tengdur í vegg með gormi");
const anMassa = D.mynd(640, 160, D.veggur(60, 25, 120, "v") + gl(60, 330, 60, "k") + dl(60, 330, 112, "c") + D.lina(330, 45, 330, 128, { w: 4 }) + kr(330, 86, 80, "F") + st(330, 22, "y"), "Gormur og dempari hlið við hlið, tengdir í massalausa plötu");

/* Hreyfanlegur endi. veg: "c", "k" eða "kc" við vegg */
const veggm = (veg, k1, k2) => D.mynd(640, 185, D.veggur(50, 50, 115, "v") + (veg === "kc" ? gl(50, 220, 85, k1 || "k") + dl(50, 220, 135, "c") : veg === "c" ? dl(50, 220, 108, "c") : gl(50, 220, 108, k1 || "k")) + D.massi(220, 60, 100, 96, "m") + gl(320, 470, 108, k2 || "k") + hond(470, 108, "u") + st(320, 28, "y"), "Massi tengdur í vegg vinstra megin og með gormi í hreyfanlegan enda hægra megin");
/* Bíll (einn massi) á vegi */
const billm = D.mynd(640, 250, D.massi(220, 40, 200, 55, "m") + D.gormur(270, 95, 270, 195) + D.dempari(370, 95, 370, 195) + D.txt(248, 150, "k", { a: "end" }) + D.txt(392, 150, "c", { a: "start" }) + D.lina(230, 195, 410, 195, { w: 4 }) + D.veggur(170, 215, 300, "n") + D.hringur(320, 205, 9, { fill: "var(--paper)" }) + stUpp(150, 95, "y") + stUpp(110, 205, "u"), "Yfirbygging bíls á gormi og dempara ofan á vegi");
const billk = D.mynd(640, 190, kml(280, 60, "m", [], ["k(y−u)", "c(y′−u′)"], 90) + D.or(480, 90, 480, 40, "jákvæð stefna upp", { c: MU }), "Massi með gormkraft og dempunarkraft niður");

/* Tveir massar: a = tengingar við vegg, b = tengingar á milli, inntak u hægra megin eða kraftur F */
const veggT = (a, x, y1, y2) => a === "kc" ? gl(40, x, y1, "k") + dl(40, x, y2, "c") : a === "c" ? dl(40, x, (y1 + y2) / 2, "c") : a === "k" ? gl(40, x, (y1 + y2) / 2, "k") : "";
const tveir = (a, b, bs) => D.mynd(680, 190, D.veggur(40, 50, 120, "v") + veggT(a, 150, 88, 138) + D.massi(150, 62, 90, 100, "m_1") + (b === "kc" ? gl(240, 370, 88, "k") + dl(240, 370, 138, bs || "c") : gl(240, 370, 112, "k")) + D.massi(370, 62, 90, 100, "m_2") + gl(460, 570, 112, "k") + hond(570, 112, "u") + st(240, 28, "z") + st(460, 28, "y"), "Tveir massar tengdir saman, sá vinstri við vegg og sá hægri með gormi í hreyfanlegan enda");
const tvoK = (v1, h1, v2, h2) => D.mynd(700, 150, km(180, 80, "m_1", v1, h1, 70) + km(515, 80, "m_2", v2, h2, 70), "Kraftamyndir af báðum mössum");
const bilar = (x, y) => { const a = 110 + (y || 0), b = 350 + (x || 0), hj = c => D.hringur(c + 28, 128, 11, { fill: "var(--paper)" }) + D.hringur(c + 92, 128, 11, { fill: "var(--paper)" }), h = (c, n) => D.massi(c, 78, 120, 42, n) + D.leid(`M${c + 28},78L${c + 40},56H${c + 82}L${c + 96},78`) + hj(c); return D.veggur(30, 140, 640, "n") + D.gormur(a + 120, 100, b, 100) + h(a, "m_1") + h(b, "m_2"); };
const bilm = D.mynd(700, 165, bilar() + D.txt(290, 80, "k") + kr(470, 100, 65, "F") + st(230, 28, "y") + st(470, 28, "x"), "Bíll dregur annan bíl með bandi sem hegðar sér eins og gormur");
/* Fjórðungslíkan af bíl, dæmi 5.3.10 */
const d5310 = D.mynd(640, 330, D.massi(230, 25, 180, 50, "m_2") + D.gormur(275, 75, 275, 155) + D.dempari(365, 75, 365, 155) + D.txt(253, 120, "k_2", { a: "end" }) + D.txt(386, 120, "c", { a: "start" }) + D.massi(230, 155, 180, 50, "m_1") + D.gormur(320, 205, 320, 295) + D.txt(298, 255, "k_1", { a: "end" }) + D.veggur(230, 295, 180, "n") + stUpp(150, 75, "y") + stUpp(150, 205, "x") + stUpp(150, 295, "u"), "Yfirbygging m2 ofan á gormi og dempara, hjól m1 þar undir og dekk sem gormur niður á veg");
const d5310k = D.mynd(640, 210, kml(180, 100, "m_1", ["k_2(y−x)", "c(y′−x′)"], ["k_1(x−u)"], 90) + kml(460, 80, "m_2", [], ["k_2(y−x)", "c(y′−x′)"], 90), "Kraftar á hjól og yfirbyggingu");

/* ---------- reiknihjálp ---------- */
/* Ein hraðahindrun: 10 cm há, 4 m löng, byrjar 2 m framan við bílinn */
const HL = 4, HB = 2, HH = 0.1, veg = s => s > HB && s < HB + HL ? HH / 2 * (1 - Math.cos(2 * Math.PI * (s - HB) / HL)) : 0, vegd = s => s > HB && s < HB + HL ? HH * Math.PI / HL * Math.sin(2 * Math.PI * (s - HB) / HL) : 0;
const mesta = (f, tm, i) => { let a = 0; for (let j = 0; j <= 300; j++) a = Math.max(a, f(tm * j / 300)[i]); return a; };
const minni = {}, geyma = (k, f) => minni[k] || (minni[k] = f());
const bt = p => (HB + HL) / p.V + 2.5;
const bill1 = p => geyma("a" + [p.m, p.k, p.c, p.V], () => { const f = TK.rk(([y, v], t) => [v, (1000 * p.k * (veg(p.V * t) - y) + p.c * (vegd(p.V * t) * p.V - v)) / p.m], [0, 0], bt(p), 700); return t => [f(t)[0], veg(p.V * t)]; });
const bill2 = p => geyma("b" + [p.k2, p.c, p.V], () => { const m1 = 40, m2 = 300, k1 = 160000, f = TK.rk(([x, vx, y, vy], t) => { const a = 1000 * p.k2 * (y - x) + p.c * (vy - vx); return [vx, (a - k1 * (x - veg(p.V * t))) / m1, vy, -a / m2]; }, [0, 0, 0, 0], bt(p), 1500); return t => { const s = f(t); return [s[2], s[0], veg(p.V * t)]; }; });
/* Vegurinn eins og hann sést úr bílnum: 45 punktar á metra, hæð ýkt 400 punktar á metra */
const vegmynd = (s, y0) => { let d = ""; for (let x = 20; x <= 620; x += 10) d += (d ? "L" : "M") + x + "," + (y0 - 400 * veg(s + (x - 320) / 45)).toFixed(1); return D.leid(d + `L620,${y0 + 25}L20,${y0 + 25}Z`, { fill: "var(--grid)" }); };
const tveirSv = p => geyma("c" + [p.m1, p.m2, p.k, p.c, p.u], () => TK.rk(([z, vz, y, vy]) => [vz, (p.k * (y - z) - p.k * z - p.c * vz) / p.m1, vy, (p.k * (p.u - y) - p.k * (y - z)) / p.m2], [0, 0, 0, 0], 12, 1500));
const xi = p => p.c / (2 * Math.sqrt(p.m * p.k));

/* ---------- lexíur ---------- */
const L1 = {
  id: "fyrsta-jafnan", n: "Fyrsta jafnan", titill: "Frá mynd að jöfnu", inn: "Massi er festur í vegg með gormi og dempara. Þú ýtir á hann. Hvernig skrifum við það sem jöfnu?",
  blokkir: [
    { t: "txt", h: r`<h2>Hvað er líkan?</h2>
<p>[[Líkan|Hér er líkan jafna sem hegðar sér eins og raunverulegi hluturinn. Þú getur reiknað hvað gerist án þess að prófa það.]] er jafna sem segir hvað kerfi gerir þegar eitthvað verkar á það. Við gerum það alltaf í þremur skrefum (hefti, kafli 4):</p>
<ol><li><b>Afmarka:</b> hvað fer inn, hvað kemur út og úr hvaða hlutum er kerfið?</li><li><b>Grunnjöfnur:</b> hvaða regla gildir um hvern hlut?</li><li><b>Diffurjafna:</b> settu reglurnar saman í eina jöfnu.</li></ol>
<h2>Þrír hlutir, þrjár reglur</h2>
<p>Vélrænt kerfi er sett saman úr þremur gerðum hluta. Hver þeirra hefur eina reglu um kraft.</p>
<div class="tbl"><table><tr><th>Hluti</th><th>Regla</th><th>Hvað þýðir hún?</th></tr>
<tr><td><b>Gormur</b> (fjöður)</td><td>\(F = k\,y\)</td><td>Því meira sem þú teygir, því fastar togar hann til baka.</td></tr>
<tr><td><b>Dempari</b></td><td>\(F = c\,y'\)</td><td>Því <i>hraðar</i> sem þú hreyfir, því meiri mótstaða. Kyrrstæður dempari gerir ekkert.</td></tr>
<tr><td><b>Massi</b></td><td>\(\sum F = m\,y''\)</td><td>Það sem er eftir af kröftunum breytir hraða massans.</td></tr></table></div>
<p>Hér er \(y\) staða massans, \(y'\) hraði hans og \(y''\) [[hröðun|Hröðun segir hversu hratt hraðinn breytist. Hún er afleiðan af hraðanum og því önnur afleiða stöðunnar.]] hans. Í heftinu heitir gormur fjöður, og þar er \(y'\) skrifað \(\frac{dy}{dt}\) eða \(\dot y\). Það er allt sami hluturinn.</p>` },
    { t: "syni", n: "Massi, gormur og dempari", s: r`Massi \(m\) er festur í vegg með gormi \(k\) og dempara \(c\). Ytri kraftur \(f(t)\) ýtir á hann. Finndu diffurjöfnuna fyrir stöðuna \(y(t)\). Þetta er kerfið á mynd 5.2 í hefti.`, mynd: D.mynd(640, 200, kerfi({}), "Massi á gólfi tengdur í vegg með gormi og dempara"),
      skref: [
        { h: "Veldu jákvæða stefnu", e: r`Við segjum að \(y\) sé jákvætt til hægri, í sömu átt og \(f(t)\).`, af: "Formerkin í jöfnunni ráðast alveg af þessu vali. Veldu einu sinni og haltu þig við það." },
        { h: "Losaðu massann og teiknaðu kraftana á hann", mynd: kraftar, e: r`Ímyndaðu þér að massinn hafi færst til hægri og sé á leið til hægri. Þá togar gormurinn til vinstri og demparinn heldur á móti til vinstri.`, af: "Gormurinn vinnur gegn færslunni og demparinn gegn hraðanum. Þess vegna fá þeir mínus í næsta skrefi." },
        { h: "Skrifaðu lögmál Newtons", e: r`\[ \sum F = m\,y'' \] \[ f(t) - k\,y - c\,y' = m\,y'' \]`, af: "Kraftur í jákvæða stefnu fær plús, kraftur á móti fær mínus." },
        { h: "Safnaðu öllu með y vinstra megin", e: r`Leggðu \(k\,y\) og \(c\,y'\) við báðum megin: \[ m\,y'' + c\,y' + k\,y = f(t) \]`, af: "Á þessu formi er úttakið vinstra megin og inntakið hægra megin. Það er formið sem Laplace-vörpunin þarf." },
        { h: "Prófaðu formerkin", e: r`Hvað ef massinn er vinstra megin við hvíldarstöðuna, til dæmis \(y = -0{,}1\)? Þá er gormkrafturinn \(-k\,y = +0{,}1\,k\), sem sagt til hægri. Gormurinn er þjappaður og ýtir frá veggnum, svo það passar.`, af: r`Þú þarft ekki að skipta um formerki eftir því hvar massinn er. Stæðan \(-k\,y\) sér um það sjálf.` }
      ],
      svar: r`\[ m\,y'' + c\,y' + k\,y = f(t) \] Athugaðu einingarnar: allir liðirnir eru í newtonum. Til dæmis er \(k\,y\) í N/m · m = N.` },
    { t: "spurn", q: r`Massinn er kyrr í stöðunni \(y = 0{,}1\) m. Hvaða kraftur er þá enginn?`, o: ["Dempunarkrafturinn", "Gormkrafturinn", "Báðir eru engir"], a: 0, ut: r`Hraðinn er \(y' = 0\), svo \(c\,y' = 0\). Gormurinn er enn teygður og togar.`, ov: { 1: "Gormurinn er teygður um 0,1 m, svo hann togar enn. Hvor krafturinn fer eftir hraða?", 2: "Gormurinn finnur bara fyrir færslunni og hún er 0,1 m. Hvor krafturinn þarf hreyfingu?" } },
    { t: "leid", id: "gm", n: "Settu upp jöfnuna", make() {
      const m = P([1, 2, 4, 5]), w = P([1, 2, 3]), c = R(1, 6), k = m * w * w, F = k * P([0.1, 0.2, 0.5]);
      return { t: "Settu upp jöfnuna og finndu lokastöðuna", s: `Massi ${nf(m)} kg er festur í vegg með gormi (k = ${nf(k)} N/m) og dempara (c = ${nf(c)} N·s/m). Fastur kraftur ${nf(F)} N ýtir á massann til hægri frá og með t = 0.`, mynd: D.mynd(640, 200, kerfi({})),
        skref: [
          { q: "Massinn hreyfist til hægri. Í hvora átt togar gormurinn?", o: ["Til hægri", "Til vinstri"], a: 1, ov: { 0: "Gormurinn vill alltaf fara aftur í hvíldarstöðu sína." }, h: "Hugsaðu um teygju sem þú togar í.", ut: "Gormurinn er teygður og togar massann til baka að veggnum." },
          { q: "Hvaða kraftar verka á massann í láréttu stefnuna, með réttu formerki?", mynd: kraftar, o: [r`\(+f\)`, r`\(-k\,y\)`, r`\(-c\,y'\)`, r`\(+k\,y\)`, r`\(+m\,g\)`], a: [0, 1, 2], h: ["Þrír hlutir snerta massann lárétt: höndin, gormurinn og demparinn.", "Þyngdin verkar lóðrétt og gólfið vegur upp á móti henni."], ut: r`Summan er \(f - k\,y - c\,y'\) og hún er jöfn \(m\,y''\).` },
          { q: "Hvernig lítur jafnan út þegar öllu með y er safnað vinstra megin?", o: [r`\(m\,y'' + c\,y' + k\,y = f\)`, r`\(m\,y'' - c\,y' - k\,y = f\)`, r`\(m\,y'' = f + c\,y' + k\,y\)`], a: 0, ov: { 1: r`Þegar liður með mínus er fluttur yfir jafnaðarmerkið skiptir hann um formerki. Leggðu \(k\,y\) og \(c\,y'\) við báðum megin.`, 2: r`Hér hafa gormurinn og demparinn fengið plús, eins og þeir ýti massanum áfram. Þeir halda á móti.` }, h: r`Byrjaðu á \(f - k\,y - c\,y' = m\,y''\) og leggðu \(k\,y + c\,y'\) við báðum megin.`, ut: "Allir þrír liðirnir vinstra megin fá plús. Þannig er það alltaf þegar gormur og dempari eru tengdir í kyrrstæðan vegg." },
          { q: r`Massinn stoppar að lokum. Þá er \(y' = 0\) og \(y'' = 0\). Sláðu inn stæðu fyrir lokastöðuna með \(F\) og \(k\).`, vars: ["F", "k"], uttr: "F/k", fyrir: r`\(y_\infty =\)`, h: r`Settu \(y' = 0\) og \(y'' = 0\) í \(m\,y'' + c\,y' + k\,y = F\). Þá er bara \(k\,y = F\) eftir.`, ut: "Í kyrrstöðu ber gormurinn allan kraftinn. Massinn og demparinn skipta engu um lokastöðuna." },
          { q: "Hver er lokastaðan í metrum?", l: r`\(y_\infty\)`, a: F / k, u: "m", h: `Deildu ${nf(F)} með ${nf(k)}.`, ut: r`\(y_\infty = \frac{${nf(F)}}{${nf(k)}} = ${nf(F / k)}\) m. Einingarnar passa: N deilt með N/m er m.` }
        ],
        lok: r`\[ ${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = ${nf(F)} \] Massinn endar í \(${nf(F / k)}\) m.`,
        pl: { f: onnur(F / k, c / (2 * m * w), w), xmax: Math.min(40, 12 * m / c + 4), yref: F / k, yrefl: "lokastaða", yl: "y [m]" } };
    } },
    { t: "herma", n: "Hristu kerfið", s: "Dragðu sleðana og ýttu á Spila. Taktu eftir hvað hver stuðull gerir við hreyfinguna.", w: 640, h: 190,
      breytur: [{ k: "m", n: r`Massi \(m\)`, min: 0.5, max: 10, step: 0.5, v: 2, u: "kg" }, { k: "c", n: r`Dempun \(c\)`, min: 0, max: 40, step: 1, v: 2, u: "N·s/m" }, { k: "k", n: r`Gormstuðull \(k\)`, min: 5, max: 100, step: 5, v: 20, u: "N/m" }, { k: "F", n: r`Kraftur \(f\)`, min: 1, max: 20, step: 1, v: 10, u: "N" }],
      tmax: 10, svorun: p => onnur(p.F / p.k, xi(p), Math.sqrt(p.k / p.m)),
      teikna: (p, t, y) => kerfi({ x: Math.min(170, y * 80), b: p.c === 0 ? 0 : 1, Fl: Math.min(15 + p.F * 2.5, 180 - Math.min(170, y * 80)) }),
      jafna: p => r`\(${co(p.m, "y''")} ${p.c ? sg(p.c, "y'") : ""} ${sg(p.k, "y")} = ${nf(p.F)}\)`,
      graf: p => ({ yl: "y [m]", yref: p.F / p.k, yrefl: "lokastaða" }),
      maelar: p => [{ l: r`Lokastaða \(F/k\)`, v: p.F / p.k, u: "m" }, { l: r`Dempunarhlutfall \(\xi\)`, v: xi(p) }],
      verkefni: [
        { q: "Láttu massann enda í nákvæmlega 0,2 m.", ok: p => Math.abs(p.F / p.k - 0.2) < 1e-9, ut: r`Lokastaðan er \(F/k\). Hvorki \(m\) né \(c\) hefur áhrif á hana.` },
        { q: "Stilltu demparann þannig að massinn sveiflist ekkert.", ok: p => xi(p) >= 1, ut: r`Þegar \(c \ge 2\sqrt{m k}\) hverfur sveiflan. Þá er [[dempunarhlutfallið|Tala sem segir hvort kerfið sveiflast. Minna en 1 þýðir sveifla, 1 eða meira þýðir engin sveifla. Þú lærir að reikna hana síðar í kaflanum.]] \(\xi \ge 1\).` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ m\,y'' + c\,y' + k\,y = f(t) \]<p>Í jafnvægi eru allar afleiður núll, svo \(y_\infty = F/k\).</p><p>Kraftur í jákvæða stefnu fær plús, kraftur á móti fær mínus.</p>`, gen: [
      { id: "stada", n: "Lokastaða", make() { const k = P([20, 40, 50, 100, 200]), m = R(1, 8), c = R(2, 20), y = P([0.05, 0.1, 0.2, 0.25]), F = k * y; return { t: "Finndu lokastöðuna", s: `Massi ${m} kg er festur með gormi og dempara. Hreyfingunni er lýst með \\[${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = ${nf(F)}\\] Hvar stoppar massinn og hversu mikill er gormkrafturinn þar?`, f: [{ l: "Lokastaða", a: y, u: "m" }, { l: "Gormkraftur í lokastöðu", a: F, u: "N" }], h: ["Þegar massinn er stopp eru hraði og hröðun núll. Strikaðu þá liði út.", `Þá stendur eftir \\(${nf(k)}\\,y = ${nf(F)}\\).`], sol: [`Settu \\(y'' = 0\\) og \\(y' = 0\\): \\(${nf(k)}\\,y_\\infty = ${nf(F)}\\).`, `\\(y_\\infty = \\frac{${nf(F)}}{${nf(k)}} = ${nf(y)}\\) m.`, `Gormkrafturinn er \\(k\\,y_\\infty = ${nf(F)}\\) N, jafn ytri kraftinum. Þess vegna er massinn kyrr.`] }; } },
      { id: "hrodun", n: "Kraftar og hröðun", make() {
        const m = P([1, 2, 4, 5]), k = P([20, 30, 50, 100]), c = P([2, 3, 4, 5, 10]), y = P([-0.4, -0.2, 0.1, 0.2, 0.3]), v = P([-2, -1, -0.5, 0.5, 1, 2]), f = P([5, 10, 20, 30]), S = f - k * y - c * v, sv = x => x < 0 ? "til vinstri" : "til hægri";
        return { t: "Hvað gerist á þessu augnabliki?", s: `Massinn á myndinni er ${m} kg, k = ${k} N/m og c = ${c} N·s/m. Á tilteknu augnabliki er y = ${nf(y)} m, hraðinn y′ = ${nf(v)} m/s og f = ${f} N. Reiknaðu kraftana á massann með formerki (plús er til hægri).`, mynd: D.mynd(640, 200, kerfi({})),
          f: [{ l: "Kraftur frá gormi", a: -k * y, u: "N" }, { l: "Kraftur frá dempara", a: -c * v, u: "N" }, { l: "Hröðun massans", a: S / m, u: "m/s²" }],
          h: [r`Krafturinn frá gorminum á massann er \(-k\,y\) og frá demparanum \(-c\,y'\). Settu tölurnar inn með formerki.`, "Leggðu kraftana þrjá saman og deildu með massanum."],
          sol: [`Gormur: \\(-k\\,y = -${k} \\cdot (${nf(y)}) = ${nf(-k * y)}\\) N, ${sv(-k * y)}.`, `Dempari: \\(-c\\,y' = -${c} \\cdot (${nf(v)}) = ${nf(-c * v)}\\) N, ${sv(-c * v)}.`, `Summa krafta: \\(${f} ${sg(-k * y)} ${sg(-c * v)} = ${nf(S)}\\) N.`, `Newton: \\(y'' = \\frac{\\sum F}{m} = \\frac{${nf(S)}}{${m}} = ${nf(S / m)}\\) m/s².`] }; } }
    ] }
  ]
};

const PAR = [[30, 60], [20, 20], [100, 400], [40, 120], [60, 120], [150, 300], [100, 100], [200, 300], [60, 30]];
const rad = (a, b) => a * b / (a + b);
const L2 = {
  id: "rad-og-hlid", n: "Rað- og hliðtenging", titill: "Margir gormar verða að einum", inn: "Áður en þú skrifar jöfnuna borgar sig að einfalda myndina. Gormum sem vinna saman má skipta út fyrir einn jafngildan gorm.",
  blokkir: [
    { t: "txt", h: r`<h2>Hvernig þekki ég tenginguna?</h2>
<p>Við leitum að [[jafngildum gormi|Einn gormur sem færist jafn langt og allir hinir til samans þegar sami kraftur togar í. Ef þú sæir bara endann gætirðu ekki greint muninn.]] með gormstuðulinn \(k_{eq}\). Spurðu einnar spurningar: <b>hvað er sameiginlegt?</b></p>
<div class="tbl"><table><tr><th></th><th>Raðtenging</th><th>Hliðtenging</th></tr>
<tr><td><b>Útlit</b></td><td>Einn gormur tekur við af öðrum, enda í enda</td><td>Báðir gormarnir liggja á milli sömu tveggja hluta</td></tr>
<tr><td><b>Sameiginlegt</b></td><td>Krafturinn</td><td>Færslan</td></tr>
<tr><td><b>Leggst saman</b></td><td>Færslurnar</td><td>Kraftarnir</td></tr>
<tr><td><b>Regla</b></td><td>\(\frac{1}{k_{eq}} = \frac{1}{k_1} + \frac{1}{k_2}\)</td><td>\(k_{eq} = k_1 + k_2\)</td></tr>
<tr><td><b>Útkoman</b></td><td>Mýkri en mýkri gormurinn</td><td>Stífari en stífari gormurinn</td></tr></table></div>
<p>Demparar fylgja nákvæmlega sömu reglum með \(c\) í stað \(k\).</p>` },
    { t: "syni", n: "Tveir gormar í röð", s: r`Gormarnir \(k_1\) og \(k_2\) eru raðtengdir og kraftur \(F\) togar í endann. Finndu \(k_{eq}\) þannig að \(F = k_{eq}\,x_2\). (Sýnidæmi úr viku 2.)`, mynd: radm,
      skref: [
        { h: "Finndu kraftinn í hvorum gormi", mynd: radk, e: r`Sami krafturinn \(F\) togar í báða gormana.`, af: "Punkturinn á milli gormanna hefur engan massa. Ef krafturinn vinstra megin við hann væri annar en krafturinn hægra megin yrði hröðunin óendanleg." },
        { h: "Skrifaðu reglu hvors gorms", e: r`Fyrri gormurinn teygist um \(x_1\). Seinni gormurinn teygist um muninn á endum sínum, \(x_2 - x_1\): \[ F = k_1\,x_1 \qquad F = k_2\,(x_2 - x_1) \]`, af: r`Vinstri endi seinni gormsins hefur sjálfur færst um \(x_1\). Aðeins það sem umfram er teygir hann.`, mynd: radm },
        { h: "Losnaðu við milliskrefið", e: r`Deildu með \(k_1\) í fyrri jöfnunni: \(x_1 = \frac{F}{k_1}\). Settu það inn í hina: \[ F = k_2\left(x_2 - \frac{F}{k_1}\right) = k_2\,x_2 - \frac{k_2}{k_1}F \]`, af: r`Við viljum bara sjá \(F\) og \(x_2\). Staðan \(x_1\) er innri stærð sem enginn spurði um.` },
        { h: "Safnaðu F vinstra megin", e: r`Leggðu \(\frac{k_2}{k_1}F\) við báðum megin og taktu \(F\) út fyrir sviga: \[ F\left(1 + \frac{k_2}{k_1}\right) = k_2\,x_2 \]` },
        { h: "Einangraðu F", e: r`Margfaldaðu báðar hliðar með \(k_1\): \(F\,(k_1 + k_2) = k_1 k_2\,x_2\). Deildu svo með \(k_1 + k_2\): \[ F = \frac{k_1 k_2}{k_1 + k_2}\,x_2 \]`, af: r`Nú er jafnan á forminu \(F = k_{eq}\,x_2\) og stuðullinn framan við \(x_2\) er svarið.` }
      ],
      svar: r`\[ k_{eq} = \frac{k_1 k_2}{k_1 + k_2} \qquad\text{eða}\qquad \frac{1}{k_{eq}} = \frac{1}{k_1} + \frac{1}{k_2} \] Fyrir tvo eins gorma verður \(k_{eq} = \frac{k}{2}\): tvöfalt lengri gormur er helmingi mýkri.` },
    { t: "syni", n: "Tveir gormar hlið við hlið", s: r`Nú liggja \(k_1\) og \(k_2\) báðir frá veggnum að sömu plötu. Finndu \(k_{eq}\).`, mynd: hlidm,
      skref: [
        { h: "Hvað er sameiginlegt?", e: r`Platan færist um \(x\), svo báðir gormarnir teygjast um \(x\).`, af: "Báðir endar beggja gormanna eru fastir í sömu tveimur hlutunum." },
        { h: "Leggðu kraftana saman", e: r`Gormarnir toga hvor um sig og \(F\) þarf að ráða við báða: \[ F = k_1\,x + k_2\,x \]`, af: "Platan er massalaus, svo kraftarnir til hægri og vinstri eru jafnir." },
        { h: "Taktu x út fyrir sviga", e: r`\[ F = (k_1 + k_2)\,x \]` }
      ],
      svar: r`\[ k_{eq} = k_1 + k_2 \] Fyrir dempara er útleiðslan eins með hraðanum \(x'\) í stað \(x\): raðtengdir gefa \(c_{eq} = \frac{c_1 c_2}{c_1 + c_2}\) og hliðtengdir \(c_{eq} = c_1 + c_2\).` },
    { t: "spurn", q: r`Massi er á milli tveggja veggja. Gormurinn \(k_1\) er vinstra megin við hann og \(k_2\) hægra megin. Hvernig vinna gormarnir saman?`, mynd: D.mynd(640, 130, D.veggur(60, 25, 85, "v") + gl(60, 270, 70, "k_1") + D.massi(270, 35, 90, 70, "m") + gl(360, 570, 70, "k_2") + D.veggur(570, 25, 85, "h")),
      o: ["Hliðtengdir", "Raðtengdir", "Þeir vega hvor annan upp"], a: 0, ut: r`Þegar massinn færist um \(y\) til hægri togar sá vinstri með \(k_1 y\) og sá hægri ýtir til baka með \(k_2 y\). Sama færsla, kraftarnir leggjast saman: \(k_{eq} = k_1 + k_2\).`, ov: { 1: "Myndin blekkir. Raðtengdir gormar bera sama kraft og ekkert er fest á milli þeirra. Hér er massi á milli. Hvað færist hvor gormur mikið þegar massinn færist?", 2: "Færðu massann til hægri í huganum. Vinstri gormurinn togar til vinstri. Hægri gormurinn þjappast. Í hvaða átt ýtir hann?" } },
    { t: "leid", id: "rh1", make() {
      const [k1, k2] = P(PAR.filter(q => rad(...q) > 18)), c1 = R(2, 9), c2 = R(2, 9), m = P([1, 2, 4, 5]), ke = rad(k1, k2), ce = c1 + c2, F = ke * P([0.1, 0.2, 0.5]);
      return { t: "Einfaldaðu fyrst, skrifaðu svo jöfnuna", s: `Sýnidæmi úr viku 2 með tölum. Massinn er ${m} kg. Gormarnir eru k₁ = ${k1} N/m og k₂ = ${k2} N/m, dempararnir c₁ = ${c1} N·s/m og c₂ = ${c2} N·s/m. Krafturinn er F = ${nf(F)} N.`, mynd: blandm(["k_1", "k_2", "c_1", "c_2"]),
        skref: [
          { q: "Hvernig eru gormarnir tengdir og hvernig dempararnir?", o: ["Gormarnir í röð, dempararnir hlið við hlið", "Gormarnir hlið við hlið, dempararnir í röð", "Hvort tveggja hlið við hlið"], a: 0, ov: { 1: "Fylgdu gormlínunni frá veggnum. Kemstu beint að massanum í gegnum annan gorminn, eða þarftu í gegnum báða?", 2: "Það á við um demparana, en gormarnir eru á sömu línu, enda í enda." }, h: "Fylgdu línunni frá vegg að massa. Tveir hlutir á sömu línu eru raðtengdir.", ut: "Gormarnir bera sama kraft. Dempararnir hafa sama hraða, hraða massans." },
          { q: r`Hver er jafngildi gormstuðullinn \(k_{eq}\)?`, l: r`\(k_{eq}\)`, a: ke, u: "N/m", h: [r`Raðtenging: \(k_{eq} = \frac{k_1 k_2}{k_1 + k_2}\).`, `Reiknaðu ${k1}·${k2}/(${k1} + ${k2}). Svarið á að vera minna en ${Math.min(k1, k2)}.`], ut: r`\(k_{eq} = \frac{${k1} \cdot ${k2}}{${k1} + ${k2}} = ${nf(ke)}\) N/m, mýkra en hvor gormurinn um sig.` },
          { q: r`Hver er jafngildi dempunarstuðullinn \(c_{eq}\)?`, l: r`\(c_{eq}\)`, a: ce, u: "N·s/m", h: "Hliðtengdir demparar leggjast beint saman.", ut: r`\(c_{eq} = ${c1} + ${c2} = ${ce}\) N·s/m.` },
          { q: "Nú er bara einn gormur og einn dempari eftir. Hver er diffurjafnan?", o: [`\\(${co(m, "x''")} ${sg(ce, "x'")} ${sg(ke, "x")} = ${nf(F)}\\)`, `\\(${co(m, "x''")} ${sg(ke, "x'")} ${sg(ce, "x")} = ${nf(F)}\\)`, `\\(${co(m, "x''")} ${sg(ce, "x'")} ${sg(k1 + k2, "x")} = ${nf(F)}\\)`], a: 0, ov: { 1: r`Hér hafa \(c\) og \(k\) víxlast. Demparinn fylgir hraðanum \(x'\).`, 2: "Hér hafa gormstuðlarnir verið lagðir beint saman. Það á við um hliðtengda gorma." }, h: r`\(m\,x'' + c_{eq}\,x' + k_{eq}\,x = F\).`, ut: "Þetta er sama jafna og í fyrstu lexíunni, með jafngildu stuðlunum." },
          { q: r`Hver er lokastaðan \(x_\infty\)?`, l: r`\(x_\infty\)`, a: F / ke, u: "m", h: r`Í lokin er \(k_{eq}\,x = F\).`, ut: r`\(x_\infty = \frac{${nf(F)}}{${nf(ke)}} = ${nf(F / ke)}\) m.` }
        ],
        lok: r`\[ ${co(m, "x''")} ${sg(ce, "x'")} ${sg(ke, "x")} = ${nf(F)} \] Athugun: gormarnir teygjast um \(\frac{F}{k_1} = ${nf(F / k1)}\) m og \(\frac{F}{k_2} = ${nf(F / k2)}\) m, samtals \(${nf(F / ke)}\) m.` };
    } },
    { t: "herma", kyrr: true, n: "Röð á móti hlið", s: "Sömu tveir gormarnir og sami kraftur, tengdir á tvo vegu. Hvor tengingin gefur meira eftir?", w: 640, h: 230,
      breytur: [{ k: "a", n: r`\(k_1\)`, min: 20, max: 200, step: 10, v: 60, u: "N/m" }, { k: "b", n: r`\(k_2\)`, min: 20, max: 200, step: 10, v: 120, u: "N/m" }, { k: "F", n: r`Kraftur \(F\)`, min: 1, max: 10, step: 1, v: 6, u: "N" }],
      teikna: p => { const s = 220, x1 = p.F / p.a * s, x2 = p.F / rad(p.a, p.b) * s, xh = p.F / (p.a + p.b) * s, y = 55, a = 180 + x1, b = 300 + x2, h = 300 + xh, f = 14 + p.F * 3; return D.veggur(60, 25, 60, "v") + D.gormur(60, y, a, y) + D.punktur(a, y) + D.gormur(a, y, b, y) + D.txt((60 + a) / 2, 35, "k_1") + D.txt((a + b) / 2, 35, "k_2") + D.or(b, y, b + f, y) + D.lina(300, 22, 300, 90, { c: MU, dash: "3 3", w: 1.5 }) + D.veggur(60, 125, 90, "v") + D.gormur(60, 148, h, 148) + D.gormur(60, 192, h, 192) + D.txt(180, 131, "k_1") + D.txt(180, 217, "k_2") + D.lina(h, 148, h, 192, { w: 3 }) + D.or(h, 170, h + f, 170) + D.lina(300, 125, 300, 215, { c: MU, dash: "3 3", w: 1.5 }); },
      maelar: p => [{ l: r`Röð: \(k_{eq}\)`, v: rad(p.a, p.b), u: "N/m" }, { l: "Röð: færsla", v: p.F / rad(p.a, p.b), u: "m" }, { l: r`Hlið: \(k_{eq}\)`, v: p.a + p.b, u: "N/m" }, { l: "Hlið: færsla", v: p.F / (p.a + p.b), u: "m" }],
      verkefni: [
        { q: "Láttu raðtenginguna færast nákvæmlega fjórum sinnum lengra en hliðtenginguna.", ok: p => p.a === p.b, ut: r`Það gerist þegar gormarnir eru eins: \(\frac{k}{2}\) á móti \(2k\).` },
        { q: r`Láttu raðtenginguna hafa \(k_{eq} = 40\) N/m án þess að gormarnir séu eins.`, ok: p => p.a !== p.b && Math.abs(rad(p.a, p.b) - 40) < 1e-9, ut: r`Til dæmis 60 og 120: \(\frac{60 \cdot 120}{180} = 40\). Mýkri gormurinn ræður mestu í raðtengingu.` }
      ] },
    { t: "syni", n: "Stóra einföldunin (dæmi 5.3.7 í hefti)", s: r`Einfaldaðu myndina þannig að aðeins einn gormur og einn dempari séu eftir á hverjum stað. Finndu jafngildu stuðlana.`, mynd: d537,
      skref: [
        { h: "Skiptu myndinni í svæði", e: r`Svæðin eru þrjú: á milli veggs og \(m_1\), á milli \(m_1\) og \(m_2\), og á milli \(m_2\) og \(u\).`, af: "Aðeins má sameina hluti sem liggja á milli sömu tveggja hluta. Massi á milli stoppar sameininguna." },
        { h: "Veggur að m₁, gormar", e: r`\(k_1\) og \(k_2\) liggja hlið við hlið: \[ k'_1 = k_1 + k_2 \]` },
        { h: "Veggur að m₁, demparar", e: r`\(c_1\) og \(c_2\) eru á sömu línu, sem sagt í röð: \[ \frac{1}{c'_1} = \frac{1}{c_1} + \frac{1}{c_2} \quad\Rightarrow\quad c'_1 = \frac{c_1 c_2}{c_1 + c_2} \]` },
        { h: "m₁ að m₂, gormar", e: r`Þrír gormar í röð: \[ \frac{1}{k'_2} = \frac{1}{k_3} + \frac{1}{k_4} + \frac{1}{k_5} = \frac{k_4 k_5 + k_3 k_5 + k_3 k_4}{k_3 k_4 k_5} \] Snúðu brotinu við: \[ k'_2 = \frac{k_3 k_4 k_5}{k_4 k_5 + k_3 k_5 + k_3 k_4} \]`, af: r`Samnefnarinn er \(k_3 k_4 k_5\), svo hvert brot er lengt með hinum tveimur stuðlunum.` },
        { h: "m₁ að m₂, demparar", e: r`Fyrst \(c_4\) og \(c_5\) í röð, svo er útkoman hlið við hlið með \(c_3\): \[ c'_2 = c_3 + \frac{c_4 c_5}{c_4 + c_5} \]`, af: "Byrjaðu innst. Leystu raðtenginguna á einni línu áður en þú leggur línurnar saman." },
        { h: "m₂ að u", mynd: d537b, e: r`Þar er bara einn gormur \(k_6\) og einn dempari \(c_6\). Þeir standa óbreyttir.` }
      ],
      svar: r`Tólf hlutir verða að sex: \(k'_1, c'_1, k'_2, c'_2, k_6, c_6\). Gormi og dempara er aldrei hægt að steypa saman í einn stuðul, því annar fer eftir færslu og hinn eftir hraða.` },
    { t: "leid", id: "prof20", make() {
      const m = P([2, 4, 5, 10]), ke = m * P([1, 4, 9, 25]), k = 2 * ke, c = m * P([1, 2, 3, 4]);
      return { t: "Gamalt próf: tveir eins gormar", s: `Próf í líkanagerð 28. september 2020, spurning 1. Finndu jöfnu sem tengir kraftinn F (inntak) og færsluna x (úttak). Gormarnir eru eins, báðir með stuðulinn k. Í lokin notum við m = ${m} kg, c = ${c} N·s/m og k = ${k} N/m.`, mynd: blandm(["k", "k", "c"]),
        skref: [
          { q: r`Hver er jafngildi stuðullinn fyrir gormana tvo? Sláðu inn stæðu með \(k\).`, vars: ["k"], uttr: "k/2", fyrir: r`\(k_{eq} =\)`, h: [r`Þeir eru í röð: \(\frac{k_1 k_2}{k_1 + k_2}\) með \(k_1 = k_2 = k\).`, r`\(\frac{k \cdot k}{k + k} = \frac{k^2}{2k}\).`], ut: r`\(k_{eq} = \frac{k^2}{2k} = \frac{k}{2}\).` },
          { q: "Hver er summa krafta á massann, með plús til hægri?", o: [r`\(F - c\,x' - \frac{k}{2}x\)`, r`\(F - c\,x' - 2k\,x\)`, r`\(F + c\,x' + \frac{k}{2}x\)`], a: 0, ov: { 1: "Hér er reiknað eins og gormarnir séu hliðtengdir. Þeir eru á sömu línu.", 2: "Gormur og dempari halda á móti þegar massinn færist til hægri. Hvaða formerki fá þeir?" }, h: "Massinn sér bara einn gorm og einn dempara. Báðir halda á móti.", ut: "Þetta er það sem fer vinstra megin í lögmál Newtons." },
          { q: r`Settu summuna jafna \(m\,x''\), safnaðu \(x\)-liðunum og deildu öllu með \(m\). Þá er vinstri hliðin \(x'' + \frac{c}{m}x' + \frac{k}{2m}x\). Hver er hægri hliðin?`, vars: ["F", "m"], uttr: "F/m", fyrir: "Hægri hlið", h: r`Þú deilir <b>öllum</b> liðum með \(m\), líka þeim sem er hægra megin.`, ut: r`Hægri hliðin er \(\frac{F}{m}\). Það er algeng villa að gleyma að deila henni líka.` },
          { q: r`Settu tölurnar inn. Hver er stuðullinn framan við \(x\) í \(x'' + \frac{c}{m}x' + \frac{k}{2m}x = \frac{F}{m}\)?`, l: r`\(\frac{k}{2m}\)`, a: k / (2 * m), u: "1/s²", h: `${k}/(2·${m})`, ut: r`\(\frac{${k}}{2 \cdot ${m}} = ${nf(k / (2 * m))}\).` }
        ],
        lok: r`\[ x'' + \frac{c}{m}\,x' + \frac{k}{2m}\,x = \frac{F}{m} \] Með tölum: \(x'' ${sg(c / m, "x'")} ${sg(k / 2 / m, "x")} = \frac{F}{${m}}\).` };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p><b>Röð</b> (sami kraftur):</p>\[ k_{eq} = \frac{k_1 k_2}{k_1 + k_2} \]<p><b>Hlið</b> (sama færsla):</p>\[ k_{eq} = k_1 + k_2 \]<p>Demparar eins, með \(c\).</p><p>Gormar og þéttar fylgja ekki reglum viðnáma: raðtengdir gormar reiknast eins og hliðtengd viðnám.</p>`, gen: [
      { id: "tveir", n: "Tveir gormar", make() { const [a, b] = P(PAR), x = P([0.1, 0.2, 0.3]), h = Math.random() < 0.5, ke = h ? a + b : rad(a, b); return { t: h ? "Hlið við hlið" : "Í röð", s: `Gormarnir eru k₁ = ${a} N/m og k₂ = ${b} N/m. Endinn á að færast um ${nf(x)} m. Hver er jafngildi stuðullinn og hversu stóran kraft þarf?`, mynd: h ? hlidm : radm, f: [{ l: r`\(k_{eq}\)`, a: ke, u: "N/m" }, { l: "Kraftur", a: ke * x, u: "N" }], h: [h ? "Báðir gormarnir teygjast jafn mikið, svo kraftarnir leggjast saman." : "Sami kraftur fer í gegnum báða gormana, svo teygjurnar leggjast saman.", r`Krafturinn er \(F = k_{eq}\,x\).`], sol: [h ? `Hliðtenging: \\(k_{eq} = ${a} + ${b} = ${nf(ke)}\\) N/m.` : `Raðtenging: \\(k_{eq} = \\frac{${a} \\cdot ${b}}{${a} + ${b}} = ${nf(ke)}\\) N/m.`, `\\(F = ${nf(ke)} \\cdot ${nf(x)} = ${nf(ke * x)}\\) N.`] }; } },
      { id: "blandad", n: "Blönduð tenging", make() { const [a, b] = P(PAR), c = P([10, 20, 50, 100]), s = rad(a, b), ke = s + c; return { t: "Tveir í röð og einn við hliðina", s: `Efri línan er með k₁ = ${a} N/m og k₂ = ${b} N/m í röð. Neðri línan er með k₃ = ${c} N/m. Báðar liggja frá vegg að sömu plötu. Finndu jafngilda stuðulinn.`, mynd: D.mynd(640, 150, D.veggur(60, 25, 115, "v") + gl(60, 195, 55, "k_1") + D.punktur(195, 55) + gl(195, 330, 55, "k_2") + gl(60, 330, 115, "k_3") + D.lina(330, 55, 330, 115, { w: 3 }) + kr(330, 85, 80, "F")), f: [{ l: "Efri línan ein", a: s, u: "N/m" }, { l: r`\(k_{eq}\) alls`, a: ke, u: "N/m" }], h: ["Byrjaðu á efri línunni. Þar eru gormarnir í röð.", "Efri línan og neðri línan eru hlið við hlið."], sol: [`Efri línan: \\(\\frac{${a} \\cdot ${b}}{${a} + ${b}} = ${nf(s)}\\) N/m.`, `Línurnar tvær teygjast jafn mikið: \\(k_{eq} = ${nf(s)} + ${c} = ${nf(ke)}\\) N/m.`] }; } },
      { id: "demparar", n: "Demparar", make() { const [a, b] = P([[2, 2], [3, 6], [4, 12], [10, 40], [20, 30], [6, 12]]), c = P([1, 2, 5, 10]), v = P([0.5, 1, 2]), s = rad(a, b), ce = c + s; return { t: "Demparar eins og í dæmi 5.3.7", s: `Á milli tveggja massa er dempari c₃ = ${c} N·s/m og við hliðina á honum c₄ = ${a} N·s/m og c₅ = ${b} N·s/m í röð. Finndu jafngildan stuðul og kraftinn þegar massarnir fjarlægjast hvor annan með hraðanum ${nf(v)} m/s.`, f: [{ l: r`\(c_{eq}\)`, a: ce, u: "N·s/m" }, { l: "Kraftur", a: ce * v, u: "N" }], h: [r`Reiknaðu fyrst \(c_4\) og \(c_5\) í röð: \(\frac{c_4 c_5}{c_4 + c_5}\).`, r`Leggðu \(c_3\) við. Krafturinn er \(c_{eq}\) sinnum hraðamunurinn.`], sol: [`Í röð: \\(\\frac{${a} \\cdot ${b}}{${a} + ${b}} = ${nf(s)}\\) N·s/m.`, `Hlið við hlið: \\(c_{eq} = ${c} + ${nf(s)} = ${nf(ce)}\\) N·s/m.`, `\\(F = c_{eq}\\,v = ${nf(ce)} \\cdot ${nf(v)} = ${nf(ce * v)}\\) N.`] }; } }
    ] }
  ]
};

const L3 = {
  id: "thyngd", n: "Þyngd og hvíldarstaða", titill: "Massi sem hangir", inn: "Þegar gormurinn er lóðréttur togar þyngdin líka í massann. Samt er hún yfirleitt ekki í jöfnunni. Hér sérðu hvers vegna.",
  blokkir: [
    { t: "txt", h: r`<h2>Tvær leiðir til að mæla stöðu</h2>
<p>Hengdu massa í gorm. Gormurinn sígur þangað til hann heldur massanum uppi. Sú staða heitir [[hvíldarstaða|Staðan þar sem massinn getur verið kyrr. Þar er summa allra krafta núll. Heftið kallar þetta stöðujafnvægi.]]. Teygjuna í hvíldarstöðunni köllum við \(\delta\) (delta).</p>
<p>Í hvíldarstöðu er enginn hraði og engin hröðun, svo kraftarnir upp og niður eru jafnir:</p>\[ k\,\delta = m\,g \qquad\Rightarrow\qquad \delta = \frac{m\,g}{k} \]
<p>Þyngdarkrafturinn er \(m\,g\) með \(g = 9{,}81\) m/s².</p>
<p>Ef þú mælir færsluna \(y\) <b>frá hvíldarstöðunni</b> dettur þyngdin út úr jöfnunni. Næsta sýnidæmi sannar það.</p>` },
    { t: "syni", n: "Af hverju dettur þyngdin út?", s: r`Massi \(m\) hangir í gormi \(k\) og dempara \(c\). Ytri kraftur \(f\) togar niður. Finndu jöfnuna fyrir \(y\), sem er færslan niður frá hvíldarstöðunni.`, mynd: D.mynd(640, 275, hang({ F: 35 }), "Massi hangir í gormi og dempara, færslan y mæld frá hvíldarstöðu"),
      skref: [
        { h: "Veldu jákvæða stefnu", e: r`Jákvætt er niður, í sömu átt og \(y\) og \(f\).` },
        { h: "Finndu heildarteygju gormsins", e: r`Gormurinn er þegar teygður um \(\delta\) í hvíld. Þegar massinn fer \(y\) neðar verður teygjan \(\delta + y\).`, af: "Gormurinn veit ekkert um valið okkar á núllpunkti. Krafturinn fer eftir allri teygjunni, mældri frá óteygðri lengd." },
        { h: "Teiknaðu kraftana", mynd: hangk, e: r`Niður: \(m\,g\) og \(f\). Upp: \(k(\delta + y)\) og \(c\,y'\).` },
        { h: "Lögmál Newtons", e: r`\[ m\,g + f - k(\delta + y) - c\,y' = m\,y'' \]` },
        { h: "Margfaldaðu upp úr sviganum", e: r`\[ m\,g + f - k\,\delta - k\,y - c\,y' = m\,y'' \]`, af: r`Þá standa \(m\,g\) og \(k\,\delta\) hvor í sínum lið og við getum borið þá saman.` },
        { h: "Notaðu jafnvægið", e: r`Í hvíldarstöðu er \(k\,\delta = m\,g\). Liðirnir \(+m\,g\) og \(-k\,\delta\) eyðast: \[ f - k\,y - c\,y' = m\,y'' \]`, af: "Fasta teygjan er einmitt sú sem þarf til að halda þyngdinni uppi. Það sem gerist umfram hana er hreyfingin sem við höfum áhuga á." },
        { h: "Safnaðu liðunum", e: r`\[ m\,y'' + c\,y' + k\,y = f \]` }
      ],
      svar: r`Sama jafna og fyrir massa á gólfi. Þyngdin ræður aðeins <i>hvar</i> hvíldarstaðan er. Ef þú mælir í staðinn \(x = \delta + y\) frá óteygðum gormi heldur þyngdin sér: \(m\,x'' + c\,x' + k\,x = m\,g + f\). Báðar jöfnurnar eru réttar.` },
    { t: "spurn", q: r`Dæmi í hefti segir: „kerfið er í stöðujafnvægi í upphafi og ekki þarf að taka tillit til þyngdarkrafts.“ Hvað þýðir það fyrir þig?`, o: [r`Færslurnar eru mældar frá hvíldarstöðu, svo \(m\,g\) kemur ekki fyrir`, "Massinn er svo léttur að þyngdin skiptir ekki máli", "Gormurinn er óteygður í hvíldarstöðunni"], a: 0, ut: r`Þyngdin er til staðar, en stöðuga teygjan \(\delta\) vegur nákvæmlega á móti henni.`, ov: { 1: "Þetta gildir líka um þunga hluti, til dæmis bíl. Hvað er það sem vegur á móti þyngdinni?", 2: r`Gormurinn er teygður um \(\delta = \frac{mg}{k}\) í hvíld. Einmitt þess vegna heldur hann massanum uppi.` } },
    { t: "leid", id: "th1", make() {
      const m = P([1, 2, 4, 5]), k = m * P([50, 100, 200]), c = R(2, 9), f = k * P([0.02, 0.04, 0.05]), d = m * G / k;
      return { t: "Reiknaðu hangandi massa", s: `Massi ${m} kg hangir í gormi með k = ${k} N/m og dempara með c = ${c} N·s/m. Frá hvíldarstöðu er svo togað niður með föstum krafti f = ${nf(f)} N.`, mynd: D.mynd(640, 275, hang({ F: 35 })),
        skref: [
          { q: "Hver er þyngdarkrafturinn á massann?", l: r`\(m\,g\)`, a: m * G, u: "N", h: `Margfaldaðu ${m} kg með 9,81 m/s².`, ut: r`\(${m} \cdot 9{,}81 = ${nf(m * G)}\) N.` },
          { q: r`Hversu mikið teygist gormurinn í hvíldarstöðu? Sláðu fyrst inn stæðu með \(m\), \(g\) og \(k\).`, vars: ["m", "g", "k"], uttr: "m*g/k", fyrir: r`\(\delta =\)`, h: r`Í hvíld er \(k\,\delta = m\,g\). Deildu báðum megin með \(k\).`, ut: r`\(\delta = \frac{m g}{k}\).` },
          { q: "Hver er teygjan í hvíldarstöðu í metrum?", l: r`\(\delta\)`, a: d, u: "m", h: `Deildu ${nf(m * G)} með ${k}.`, ut: r`\(\delta = \frac{${nf(m * G)}}{${k}} = ${nf(d)}\) m.` },
          { q: r`Hver er diffurjafnan ef \(y\) er mælt frá hvíldarstöðu?`, o: [`\\(${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = ${nf(f)}\\)`, `\\(${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = ${nf(f + m * G)}\\)`, `\\(${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = ${nf(m * G)}\\)`], a: 0, ov: { 1: r`Þessi jafna gildir ef þú mælir frá óteygðum gormi. Frá hvíldarstöðu eyðast \(m\,g\) og \(k\,\delta\).`, 2: r`Hér vantar kraftinn \(f\) og þyngdin á ekki að vera með þegar mælt er frá hvíldarstöðu.` }, h: "Þyngdin og fasta teygjan eyða hvor annarri.", ut: "Aðeins viðbótarkrafturinn stendur hægra megin." },
          { q: "Hvar endar massinn, mælt frá hvíldarstöðunni?", l: r`\(y_\infty\)`, a: f / k, u: "m", h: r`\(k\,y_\infty = f\).`, ut: r`\(y_\infty = \frac{${nf(f)}}{${k}} = ${nf(f / k)}\) m neðan við hvíldarstöðuna.` },
          { q: "Hversu mikið er gormurinn þá teygður alls?", l: "Heildarteygja", a: d + f / k, u: "m", h: r`Heildarteygjan er \(\delta + y_\infty\).`, ut: r`\(${nf(d)} + ${nf(f / k)} = ${nf(d + f / k)}\) m. Athugun: \(k\) sinnum teygjan er \(${nf(m * G + f)}\) N, sem er \(m\,g + f\).` }
        ],
        lok: `Massinn sveiflast um nýja lokastöðu sem er ${nf(f / k)} m neðan við gömlu hvíldarstöðuna.`,
        pl: { f: onnur(f / k, c / (2 * Math.sqrt(m * k)), Math.sqrt(k / m)), xmax: Math.min(6, 10 * m / c), yref: f / k, yrefl: "lokastaða", yl: "y [m]" } };
    } },
    { t: "herma", n: "Hengdu massa í gorm", s: "Efri strikalínan sýnir hvar gormurinn er óteygður, sú neðri er hvíldarstaðan. Krafturinn f byrjar að toga niður við t = 0.", w: 640, h: 375,
      breytur: [{ k: "m", n: r`Massi \(m\)`, min: 0.5, max: 5, step: 0.5, v: 2, u: "kg" }, { k: "k", n: r`Gormstuðull \(k\)`, min: 100, max: 500, step: 50, v: 100, u: "N/m" }, { k: "c", n: r`Dempun \(c\)`, min: 0, max: 60, step: 2, v: 4, u: "N·s/m" }, { k: "F", n: r`Kraftur \(f\)`, min: 0, max: 20, step: 1, v: 5, u: "N" }],
      tmax: 4, svorun: p => onnur(p.F / p.k, xi(p), Math.sqrt(p.k / p.m)),
      teikna: (p, t, y) => hang({ d: p.m * G / p.k * 150, y: y * 150, F: p.F ? 12 + p.F * 1.5 : 0, c: p.c }),
      jafna: p => r`\(${co(p.m, "y''")} ${p.c ? sg(p.c, "y'") : ""} ${sg(p.k, "y")} = ${nf(p.F)}\)`,
      graf: p => ({ yl: "y frá hvíldarstöðu [m]", yref: p.F / p.k, yrefl: "lokastaða", ymin: p.F ? undefined : -0.1, ymax: p.F ? undefined : 0.1 }),
      maelar: p => [{ l: r`Teygja í hvíld \(\delta\)`, v: p.m * G / p.k, u: "m" }, { l: r`Lokastaða \(f/k\)`, v: p.F / p.k, u: "m" }, { l: "Heildarteygja í lokin", v: (p.m * G + p.F) / p.k, u: "m" }],
      verkefni: [
        { q: r`Láttu gorminn teygjast um nákvæmlega 0,0981 m í hvíldarstöðu.`, ok: p => Math.abs(p.m / p.k - 0.01) < 1e-9, ut: r`\(\delta = \frac{mg}{k} = 0{,}0981\) þegar \(\frac{m}{k} = 0{,}01\), til dæmis 1 kg og 100 N/m.` },
        { q: r`Stilltu \(f\) þannig að lokastaðan sé 0,1 m neðan við hvíldarstöðuna. Prófaðu svo að breyta massanum.`, ok: p => Math.abs(p.F / p.k - 0.1) < 1e-9, ut: r`Lokastaðan miðað við hvíld er \(f/k\). Massinn færir hvíldarstöðuna en breytir ekki \(f/k\).` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \delta = \frac{m g}{k} \]<p>Mælt frá hvíldarstöðu:</p>\[ m\,y'' + c\,y' + k\,y = f \]<p>Mælt frá óteygðum gormi:</p>\[ m\,x'' + c\,x' + k\,x = m g + f \]`, gen: [
      { id: "delta", n: "Finndu k úr teygju", make() { const m = P([0.5, 1, 2, 4, 5, 10]), k = P([100, 200, 400, 500]), d = m * G / k, M = P([1, 2, 3]); return { t: "Mældu gormstuðulinn", s: `Þú hengir ${nf(m)} kg í gorm og hann teygist um ${nf(1000 * d)} mm. Hver er gormstuðullinn? Hversu mikið bætist við teygjuna ef þú hengir ${M} kg í viðbót?`, f: [{ l: "k", a: k, u: "N/m" }, { l: "Viðbótarteygja", a: M * G / k * 1000, u: "mm" }], h: [r`Í hvíld er \(k\,\delta = m\,g\). Breyttu millimetrum í metra.`, r`Viðbótin er \(\frac{\Delta m\,g}{k}\).`], sol: [`Þyngdin er \\(${nf(m)} \\cdot 9{,}81 = ${nf(m * G)}\\) N og teygjan \\(${nf(d)}\\) m.`, `\\(k = \\frac{${nf(m * G)}}{${nf(d)}} = ${k}\\) N/m.`, `Viðbót: \\(\\frac{${M} \\cdot 9{,}81}{${k}} = ${nf(M * G / k)}\\) m, sem er ${nf(M * G / k * 1000)} mm.`] }; } },
      { id: "ibil", n: "Bíll sest", make() { const m = P([800, 1000, 1200, 1600]), k = P([20, 25, 40, 50]), q = P([60, 80, 100, 160]), k1 = 1000 * k; return { t: "Fólk sest inn í bíl", s: `Yfirbygging bíls er ${m} kg og hvílir jafnt á fjórum gormum með k = ${k} kN/m hver. Hversu mikið þjappast gormarnir undan yfirbyggingunni? Hversu mikið sígur bíllinn til viðbótar þegar ${q} kg af fólki bætast við?`, f: [{ l: "Þjöppun í hvíld", a: m * G / (4 * k1) * 100, u: "cm" }, { l: "Viðbótarsig", a: q * G / (4 * k1) * 100, u: "cm" }], h: ["Fjórir gormar bera sömu yfirbygginguna og síga jafn mikið. Þeir eru hliðtengdir.", `\\(k_{eq} = 4 \\cdot ${k1}\\) N/m. Notaðu \\(\\delta = \\frac{mg}{k_{eq}}\\) og breyttu í cm.`], sol: [`Hliðtengdir: \\(k_{eq} = 4 \\cdot ${k1} = ${4 * k1}\\) N/m.`, `\\(\\delta = \\frac{${m} \\cdot 9{,}81}{${4 * k1}} = ${nf(m * G / 4 / k1)}\\) m, sem er ${nf(m * G / 4 / k1 * 100)} cm.`, `Viðbót: \\(\\frac{${q} \\cdot 9{,}81}{${4 * k1}} = ${nf(q * G / 4 / k1)}\\) m, sem er ${nf(q * G / 4 / k1 * 100)} cm.`] }; } }
    ] }
  ]
};

const L4 = {
  id: "nuningur", n: "Þegar hlut vantar", titill: "Núningur og kerfi þar sem hlut vantar", inn: "Ekki eru öll kerfi með massa, gorm og dempara. Aðferðin er sú sama: slepptu liðnum sem vantar og sjáðu hvað verður eftir.",
  blokkir: [
    { t: "txt", h: r`<h2>Núningur er dempari</h2>
<p>Loftmótstaða og núningur í smurðum fleti vaxa með hraða. Heftið lýsir þeim þess vegna með sömu reglu og dempara, \(F = c\,v\). Ef dæmi segir „núningskraftur verkar“ eða „mótvindur“ teiknar þú kraftinn \(c\,y'\) á móti hreyfingunni, þótt enginn dempari sé á myndinni.</p>
<div class="tbl"><table><tr><th>Hvað vantar?</th><th>Jafnan</th><th>Hvað gerist við fastan kraft?</th></tr>
<tr><td>Ekkert</td><td>\(m\,y'' + c\,y' + k\,y = F\)</td><td>Stoppar í \(F/k\), oft eftir sveiflu</td></tr>
<tr><td>Gorminn</td><td>\(m\,y'' + c\,y' = F\)</td><td>Fer sífellt lengra, nær föstum hraða \(F/c\)</td></tr>
<tr><td>Demparann</td><td>\(m\,y'' + k\,y = F\)</td><td>Sveiflast endalaust um \(F/k\)</td></tr>
<tr><td>Massann</td><td>\(c\,y' + k\,y = F\)</td><td>Sígur í átt að \(F/k\) án sveiflu</td></tr></table></div>
<h2>Orkan segir það sama</h2>
<p>Gormur geymir orkuna \(E = \frac{1}{2}k\,x^2\) og massi á ferð geymir \(E = \frac{1}{2}m\,v^2\). Dempari geymir enga orku. Hann breytir hreyfingu í hita með aflinu \(P = c\,v^2\). Án dempara fer orkan fram og til baka á milli gorms og massa og sveiflan hættir aldrei.</p>` },
    { t: "syni", n: "Massi og dempari (dæmi 5.3.1 í hefti)", s: r`Massi \(m\) er tengdur í vegg með dempara \(c\). Kraftur \(F\) togar í hann. Finndu diffurjöfnuna fyrir færsluna \(x\) og svo fyrir hraðann \(v\).`, mynd: einn("c", "x"),
      skref: [
        { h: "Jákvæð stefna og kraftar", mynd: D.mynd(640, 130, km(320, 80, "m", ["cx′"], ["F"]) + jst(250, 20)), e: r`Jákvætt til hægri. \(F\) er til hægri, demparinn heldur á móti með \(c\,x'\).` },
        { h: "Lögmál Newtons", e: r`\[ F - c\,x' = m\,x'' \]` },
        { h: "Safnaðu liðunum og deildu með m", e: r`Leggðu \(c\,x'\) við báðum megin: \(m\,x'' + c\,x' = F\). Deildu öllum liðum með \(m\): \[ x'' + \frac{c}{m}\,x' = \frac{F}{m} \]`, af: "Þetta er svarið við dæminu eins og það er sett fram í heftinu." },
        { h: "Skiptu yfir í hraða", e: r`Hraðinn er \(v = x'\) og þá er \(x'' = v'\): \[ m\,v' + c\,v = F \]`, af: r`Staðan \(x\) sjálf kemur hvergi fyrir, bara afleiður hennar. Þá má lækka röð jöfnunnar um einn.` },
        { h: "Lestu út lokahraða og tímastuðul", e: r`Deildu með \(c\): \[ \frac{m}{c}\,v' + v = \frac{F}{c} \] Þetta er [[fyrsta gerð|Jafna á forminu τ·v′ + v = lokagildi. Svarið fer beint í átt að lokagildinu og hefur farið 63% leiðarinnar eftir einn tímastuðul.]] með tímastuðulinn \(\tau = \frac{m}{c}\) og lokahraðann \(v_\infty = \frac{F}{c}\).` }
      ],
      svar: r`\[ x'' + \frac{c}{m}\,x' = \frac{F}{m} \qquad v_\infty = \frac{F}{c} \qquad \tau = \frac{m}{c} \] Einingaathugun: \(\frac{m}{c}\) er kg / (N·s/m) og N er kg·m/s², svo eftir stendur s.` },
    { t: "syni", n: "Massi og gormur án dempara", s: r`Sami massi, en nú með gormi í stað dempara. Finndu samband inntaksins \(F\) og úttaksins \(y\). (Sýnidæmi úr viku 2.)`, mynd: einn("k", "y"),
      skref: [
        { h: "Kraftar", mynd: D.mynd(640, 130, km(320, 80, "m", ["ky"], ["F"]) + jst(250, 20)), e: r`\(F\) til hægri, \(k\,y\) til vinstri.` },
        { h: "Newton", e: r`\[ F - k\,y = m\,y'' \]` },
        { h: "Safnaðu og deildu með m", e: r`\[ y'' + \frac{k}{m}\,y = \frac{F}{m} \]`, af: r`Hér er enginn \(y'\)-liður. Hann hefði komið frá dempara og er það sem drepur sveifluna.` }
      ],
      svar: r`\[ y'' + \frac{k}{m}\,y = \frac{F}{m} \] Berðu saman við dæmið á undan. Gormur gefur lið með \(y\) og dempari gefur lið með \(y'\).` },
    { t: "spurn", q: "Gormur og dempari eru tengdir í massalausa plötu sem hreyfist. Hvað má segja um kraftana á plötuna?", mynd: anMassa, o: ["Summa þeirra er alltaf núll, líka á hreyfingu", "Summa þeirra er núll aðeins þegar platan er kyrr", "Gormkrafturinn er alltaf jafn dempunarkraftinum"], a: 0, ut: r`\(\sum F = m\,y''\) og \(m = 0\), svo summan er núll á hverju augnabliki: \(F - k\,y - c\,y' = 0\).`, ov: { 1: r`Settu \(m = 0\) í \(\sum F = m\,y''\). Skiptir hreyfingin þá máli fyrir summuna?`, 2: "Báðir halda á móti F. Það er summa þeirra tveggja sem er jöfn F, ekki hvor um sig jafn hinum." } },
    { t: "leid", id: "nu1", make() {
      const c = P([40, 50, 80]), tau = P([20, 25, 30]), m = c * tau, v = P([5, 10, 15, 20]), F = c * v;
      return { t: "Bíll í mótvindi", s: `Bíll er ${nf(m)} kg. Loftmótstaðan er c·v með c = ${c} N·s/m. Vélin knýr hann áfram með föstum krafti F = ${nf(F)} N úr kyrrstöðu. Finndu jöfnuna fyrir hraðann v, lokahraðann og tímastuðulinn.`, mynd: D.mynd(640, 160, D.veggur(60, 130, 520, "n") + D.massi(230, 68, 160, 42, "m") + D.leid("M268,68L284,46H340L358,68") + D.hringur(268, 118, 11, { fill: "var(--paper)" }) + D.hringur(352, 118, 11, { fill: "var(--paper)" }) + kr(390, 90, 65, "F") + D.or(230, 90, 165, 90) + D.txt(158, 95, "cv", { a: "end", c: "var(--acc)", b: 1 }) + st(390, 28, "x"), "Bíll með drifkraft til hægri og loftmótstöðu til vinstri"),
        skref: [
          { q: r`Hver er summa krafta á bílinn í akstursstefnu? Notaðu \(F\), \(c\) og \(v\).`, vars: ["F", "c", "v"], uttr: "F-c*v", fyrir: r`\(\sum F =\)`, h: "Vélin ýtir áfram, loftið heldur á móti.", ut: r`\(F - c\,v = m\,v'\), því hröðunin er afleiða hraðans.` },
          { q: "Hver er diffurjafnan?", o: [`\\(${nf(m)}\\,v' + ${c}\\,v = ${nf(F)}\\)`, `\\(${nf(m)}\\,v' - ${c}\\,v = ${nf(F)}\\)`, `\\(${c}\\,v' + ${nf(m)}\\,v = ${nf(F)}\\)`], a: 0, ov: { 1: r`Leggðu \(c\,v\) við báðum megin. Hvaða formerki fær liðurinn vinstra megin?`, 2: r`Massinn margfaldar hröðunina \(v'\), dempunin margfaldar hraðann \(v\).` }, h: r`Færðu \(-c\,v\) yfir í \(F - c\,v = m\,v'\).`, ut: "Enginn gormur, svo staðan kemur ekki fyrir." },
          { q: "Hver er lokahraðinn?", l: r`\(v_\infty\)`, a: v, u: "m/s", h: r`Í lokin er \(v' = 0\), svo \(c\,v = F\).`, ut: r`\(v_\infty = \frac{${nf(F)}}{${c}} = ${v}\) m/s, sem er ${nf(v * 3.6)} km/klst.` },
          { q: "Hver er tímastuðullinn?", l: r`\(\tau\)`, a: tau, u: "s", h: r`Deildu jöfnunni með \(c\) svo \(v\) standi með stuðlinum 1. Þá er \(\tau\) stuðullinn framan við \(v'\).`, ut: r`\(\tau = \frac{m}{c} = \frac{${nf(m)}}{${c}} = ${tau}\) s.` },
          { q: `Hver er hraðinn eftir ${tau} s, sem er einn tímastuðull?`, l: r`\(v(\tau)\)`, a: v * (1 - Math.exp(-1)), u: "m/s", h: r`\(v(t) = v_\infty\left(1 - e^{-t/\tau}\right)\). Eftir einn tímastuðul er það 63,2% af lokahraðanum.`, ut: r`\(${v} \cdot (1 - e^{-1}) = ${nf(v * (1 - Math.exp(-1)))}\) m/s.` }
        ],
        lok: r`\[ ${nf(m)}\,v' + ${c}\,v = ${nf(F)} \qquad v(t) = ${v}\left(1 - e^{-t/${tau}}\right) \]`, pl: { f: fyrsta(0, v, tau), xmax: 5 * tau, yref: v, yrefl: "lokahraði", yl: "v [m/s]", marks: [{ x: tau, l: "τ" }] } };
    } },
    { t: "leid", id: "nu2", make() {
      const k = P([20, 40, 50, 100]), tau = P([0.5, 1, 2, 4]), c = k * tau, y = P([0.1, 0.2, 0.3]), F = k * y;
      return { t: "Hurðapumpa: gormur og dempari án massa", s: `Létt plata er fest í vegg með gormi k = ${k} N/m og dempara c = ${nf(c)} N·s/m hlið við hlið. Massi plötunnar er svo lítill að við sleppum honum. Fastur kraftur F = ${nf(F)} N togar í hana frá t = 0.`, mynd: anMassa,
        skref: [
          { q: r`Hver er summa krafta á plötuna og hverju er hún jöfn?`, o: [r`\(F - k\,y - c\,y' = 0\)`, r`\(F - k\,y - c\,y' = y''\)`, r`\(F + k\,y + c\,y' = 0\)`], a: 0, ov: { 1: r`Hægri hliðin er \(m\,y''\) og massinn er núll.`, 2: "Gormur og dempari halda á móti F, svo þeir fá mínus." }, h: r`Newton: \(\sum F = m\,y''\) með \(m = 0\).`, ut: r`Þá er \(c\,y' + k\,y = F\).` },
          { q: r`Deildu \(c\,y' + k\,y = F\) með \(k\). Hver verður stuðullinn framan við \(y'\)?`, vars: ["c", "k"], uttr: "c/k", fyrir: r`\(\tau =\)`, h: r`\(\frac{c}{k}\,y' + y = \frac{F}{k}\).`, ut: r`Tímastuðullinn er \(\tau = \frac{c}{k}\).` },
          { q: "Reiknaðu tímastuðulinn.", l: r`\(\tau\)`, a: tau, u: "s", h: `${nf(c)}/${k}`, ut: r`\(\tau = \frac{${nf(c)}}{${k}} = ${nf(tau)}\) s.` },
          { q: "Hvar endar platan?", l: r`\(y_\infty\)`, a: y, u: "m", h: r`Settu \(y' = 0\).`, ut: r`\(y_\infty = \frac{F}{k} = ${nf(y)}\) m.` }
        ],
        lok: r`\[ ${nf(c)}\,y' + ${k}\,y = ${nf(F)} \] Kerfið er af fyrstu gerð og sveiflast aldrei. Það þarf bæði massa og gorm til að sveifla verði til.`, pl: { f: fyrsta(0, y, tau), xmax: 5 * tau, yref: y, yrefl: "lokastaða", yl: "y [m]", marks: [{ x: tau, l: "τ" }] } };
    } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Án gorms:</p>\[ m\,v' + c\,v = F,\quad v_\infty = \tfrac{F}{c},\quad \tau = \tfrac{m}{c} \]<p>Án massa:</p>\[ c\,y' + k\,y = F,\quad y_\infty = \tfrac{F}{k},\quad \tau = \tfrac{c}{k} \]<p>Orka og afl:</p>\[ E = \tfrac12 k x^2,\quad E = \tfrac12 m v^2,\quad P = c v^2 \]`, gen: [
      { id: "hradi", n: "Án gorms", make() { const c = P([2, 4, 5, 10, 20]), tau = P([0.5, 2, 3, 5]), m = c * tau, v = P([1, 2, 3, 4]), F = c * v; return { t: "Sleði á smurðri braut", s: `Sleði er ${nf(m)} kg og núningurinn er c·v með c = ${c} N·s/m. Þú ýtir með ${F} N. Finndu lokahraða og tímastuðul.`, mynd: einn("c", "x"), f: [{ l: "Lokahraði", a: v, u: "m/s" }, { l: "Tímastuðull", a: tau, u: "s" }], h: [r`Jafnan er \(m\,v' + c\,v = F\).`, r`\(v_\infty = \frac{F}{c}\) og \(\tau = \frac{m}{c}\).`], sol: [`\\(${co(m, "v'")} ${sg(c, "v")} = ${F}\\).`, `Í lokin er \\(v' = 0\\): \\(v_\\infty = \\frac{${F}}{${c}} = ${v}\\) m/s.`, `\\(\\tau = \\frac{${nf(m)}}{${c}} = ${nf(tau)}\\) s.`], pl: { f: fyrsta(0, v, tau), xmax: 5 * tau, yref: v, yrefl: "lokahraði", yl: "v [m/s]" } }; } },
      { id: "massalaust", n: "Án massa", make() { const k = P([10, 20, 50, 200]), tau = P([0.2, 0.5, 2, 3]), c = k * tau, y = P([0.05, 0.1, 0.4]), F = k * y; return { t: "Gormur og dempari", s: `Massalaus plata er fest í vegg með gormi k = ${k} N/m og dempara c = ${nf(c)} N·s/m hlið við hlið. Kraftur ${nf(F)} N togar í hana. Finndu tímastuðul og lokastöðu.`, mynd: anMassa, f: [{ l: "Tímastuðull", a: tau, u: "s" }, { l: "Lokastaða", a: y, u: "m" }], h: [r`Summa krafta er núll: \(c\,y' + k\,y = F\).`, r`Deildu með \(k\) og lestu \(\tau\) framan við \(y'\).`], sol: [`\\(${co(c, "y'")} ${sg(k, "y")} = ${nf(F)}\\).`, `Deildu með ${k}: \\(${nf(tau)}\\,y' + y = ${nf(y)}\\).`, `\\(\\tau = ${nf(tau)}\\) s og \\(y_\\infty = ${nf(y)}\\) m.`] }; } },
      { id: "orka", n: "Orka og afl", make() { const m = P([1, 2, 4, 5]), w = P([2, 5, 10]), k = m * w * w, x = P([0.1, 0.2, 0.4]), c = P([2, 5, 10]), v = w * x; return { t: "Hvert fer orkan?", s: `Massi ${m} kg er tengdur í gorm með k = ${k} N/m. Þú dregur hann ${nf(x)} m frá hvíldarstöðu og sleppir. Hversu mikil orka er í gorminum? Hver yrði hraðinn í gegnum hvíldarstöðuna ef enginn núningur væri? Hversu mikið afl tapaðist við þann hraða í dempara með c = ${c} N·s/m?`, f: [{ l: "Orka í gormi", a: k * x * x / 2, u: "J" }, { l: "Hraði", a: v, u: "m/s" }, { l: "Afl í dempara", a: c * v * v, u: "W" }], h: [r`\(E = \frac12 k\,x^2\).`, r`Öll orkan verður að hreyfiorku: \(\frac12 k\,x^2 = \frac12 m\,v^2\). Einangraðu \(v\).`, r`\(P = c\,v^2\).`], sol: [`\\(E = \\frac12 \\cdot ${k} \\cdot ${nf(x)}^2 = ${nf(k * x * x / 2)}\\) J.`, `\\(v = \\sqrt{\\frac{k}{m}}\\,x = \\sqrt{\\frac{${k}}{${m}}} \\cdot ${nf(x)} = ${nf(v)}\\) m/s.`, `\\(P = ${c} \\cdot ${nf(v)}^2 = ${nf(c * v * v)}\\) W.`] }; } }
    ] }
  ]
};

const L5 = {
  id: "veggurinn", n: "Endinn hreyfist", titill: "Þegar veggurinn eða vegurinn hreyfist", inn: "Stundum er inntakið ekki kraftur heldur færsla. Einhver hreyfir endann á gorminum og massinn eltir. Þetta kom á prófi haustið 2026.",
  blokkir: [
    { t: "txt", h: r`<h2>Reglan: hinn mínus ég</h2>
<p>Hingað til var hinn endi gormsins fastur í vegg. Nú má hann hreyfast. Gormurinn finnur bara fyrir <b>muninum</b> á endunum sínum.</p>
<p>Settu þig í spor massans sem þú ert að skoða. Hann er í \(y\), hinn endi gormsins í \(u\) og báðir mældir í sömu jákvæðu stefnu. Þá er krafturinn á massann</p>
\[ \text{gormkraftur á mig} = k\,(\text{hinn} - \text{ég}) = k\,(u - y) \]
<p>og fyrir dempara</p>
\[ \text{dempunarkraftur á mig} = c\,(\text{hinn}' - \text{ég}') = c\,(u' - y') \]
<p>Prófaðu með því að hugsa: ef hinn endinn fer til hægri (\(u\) stækkar) teygist gormurinn og togar mig til hægri. Það er plús, og formúlan segir líka plús. Ef veggurinn er kyrr er \(u = 0\) og þá fæst \(-k\,y\), sama og áður.</p>
<p>Þessi eina regla dugar fyrir alla gorma og alla dempara í námskeiðinu.</p>` },
    { t: "syni", n: "Prófdæmi haust 2026 (dæmi 5.3.3 í hefti)", s: r`Dempari \(c\) tengir massa \(m\) í vegg. Hinum megin er gormur \(k\) og endi hans er færður um \(u(t)\). Finndu kraftana, diffurjöfnuna og yfirfærslufallið \(G(s) = \frac{Y(s)}{U(s)}\).`, mynd: veggm("c"),
      skref: [
        { h: "Hvað er inn og hvað er út?", e: r`Inn: færslan \(u\) (í metrum, ekki newtonum). Út: færslan \(y\). Jákvætt er til hægri fyrir báðar.` },
        { h: "Krafturinn frá gorminum", e: r`Hinn endinn er í \(u\) og massinn í \(y\): \[ F_k = k\,(u - y) \]`, af: r`Hinn mínus ég. Ef \(u > y\) er gormurinn teygður og togar massann til hægri, í plús.` },
        { h: "Krafturinn frá demparanum", mynd: D.mynd(640, 130, km(300, 80, "m", ["cy′"], ["k(u−y)"]) + jst(230, 20)), e: r`Hinn endinn er kyrr veggur, svo hraði hans er 0: \[ F_c = c\,(0 - y') = -c\,y' \]` },
        { h: "Annað lögmál Newtons", e: r`\[ k\,(u - y) - c\,y' = m\,y'' \]` },
        { h: "Margfaldaðu upp úr sviganum", e: r`\[ k\,u - k\,y - c\,y' = m\,y'' \]`, af: r`\(u\) og \(y\) þurfa að losna hvort frá öðru svo hægt sé að setja inntakið öðrum megin og úttakið hinum megin.` },
        { h: "Úttakið vinstra megin, inntakið hægra megin", e: r`Leggðu \(k\,y + c\,y'\) við báðum megin: \[ m\,y'' + c\,y' + k\,y = k\,u \]` },
        { h: "Laplace með núll-upphafsskilyrðum", e: r`\(y'\) verður \(s\,Y\) og \(y''\) verður \(s^2\,Y\): \[ (m\,s^2 + c\,s + k)\,Y(s) = k\,U(s) \]`, af: r`Hver afleiða verður margföldun með \(s\). Þá er hægt að taka \(Y\) út fyrir sviga eins og í venjulegri algebru.` },
        { h: "Deildu", e: r`Deildu báðum megin með sviganum og með \(U(s)\): \[ G(s) = \frac{Y(s)}{U(s)} = \frac{k}{m\,s^2 + c\,s + k} \]` }
      ],
      svar: r`\[ m\,y'' + c\,y' + k\,y = k\,u \qquad G(s) = \frac{k}{m\,s^2 + c\,s + k} \] Athugun: ef \(u\) er fast endar \(y = u\), því \(G(0) = \frac{k}{k} = 1\). Það stemmir, því demparinn heldur ekki á móti kyrrstæðum massa.` },
    { t: "spurn", q: r`Massinn er í \(y = 0{,}3\) m og endi gormsins í \(u = 0{,}1\) m. Í hvora átt ýtir eða togar gormurinn í massann?`, mynd: veggm("c"), o: ["Til vinstri", "Til hægri", "Krafturinn er núll"], a: 0, ut: r`\(k(u - y) = k(0{,}1 - 0{,}3) = -0{,}2\,k\). Mínus er til vinstri. Massinn hefur þjappað gorminum, sem ýtir á móti.`, ov: { 1: r`Settu tölurnar í \(k(u - y)\). Hvert er formerkið?`, 2: r`Krafturinn er núll aðeins þegar \(u = y\). Hér munar 0,2 m.` } },
    { t: "leid", id: "ve1", make() {
      const m = P([1, 2, 4, 5]), k = P([20, 50, 100, 200]), c = P([2, 4, 6, 10]), u0 = P([0.1, 0.2, 0.4]);
      return { t: "Gormur beggja vegna (dæmi 5.3.4 í hefti)", s: `Massinn er tengdur í vegg með gormi k og dempara c, og með öðrum eins gormi k í enda sem er færður um u. Finndu jöfnuna sem tengir u (inntak) og y (úttak). Í lokin er m = ${m} kg, c = ${c} N·s/m, k = ${k} N/m og u fer úr 0 í ${nf(u0)} m.`, mynd: veggm("kc"),
        skref: [
          { q: r`Hver er krafturinn á massann frá gorminum <b>hægra megin</b>? Plús er til hægri.`, vars: ["k", "u", "y"], uttr: "k*(u-y)", fyrir: r`\(F_h =\)`, h: ["Hinn mínus ég.", r`Hinn endinn er í \(u\), massinn í \(y\).`], ut: r`\(k(u - y)\).` },
          { q: r`Hver er krafturinn frá gorminum <b>vinstra megin</b>?`, vars: ["k", "u", "y"], uttr: "-k*y", fyrir: r`\(F_v =\)`, h: [r`Hinn endinn er veggurinn, sem er alltaf í 0.`, r`\(k(0 - y)\).`], ut: r`\(k(0 - y) = -k\,y\).` },
          { q: "Hvaða kraftamynd er rétt fyrir demparann?", o: [r`\(-c\,y'\)`, r`\(+c\,y'\)`, r`\(c\,(u' - y')\)`], a: 0, ov: { 1: "Demparinn vinnur alltaf á móti hreyfingu massans miðað við vegginn.", 2: r`Demparinn er tengdur í vegginn, ekki í endann \(u\).` }, h: "Í hvað er hinn endi demparans fastur?", ut: r`Summan verður \(k(u - y) - k\,y - c\,y' = m\,y''\).`, mynd: D.mynd(640, 130, km(300, 75, "m", ["ky", "cy′"], ["k(u−y)"])) },
          { q: r`Margfaldaðu upp úr sviganum og safnaðu öllum \(y\)-liðum vinstra megin: \(m\,y'' + c\,y' + (\;?\;)\,y = k\,u\). Hvað á að standa í sviganum?`, vars: ["k"], uttr: "2*k", fyrir: "Stuðull við y", h: [r`\(k\,u - k\,y - k\,y - c\,y' = m\,y''\).`, "Hversu oft kemur k·y fyrir?"], ut: r`\(m\,y'' + c\,y' + 2k\,y = k\,u\).` },
          { q: r`Finndu yfirfærslufallið \(G(s) = \frac{Y(s)}{U(s)}\).`, vars: ["m", "c", "k", "s"], uttr: "k/(m*s^2+c*s+2*k)", fyrir: r`\(G(s) =\)`, h: [r`Laplace: \((m\,s^2 + c\,s + 2k)\,Y = k\,U\).`, r`Deildu báðum megin með sviganum og með \(U\).`], ut: r`Teljarinn er stuðull inntaksins og nefnarinn er svigi úttaksins.` },
          { q: `Endinn er færður í ${nf(u0)} m og haldið þar. Hvar endar massinn?`, l: r`\(y_\infty\)`, a: u0 / 2, u: "m", h: [r`Settu \(y' = y'' = 0\): \(2k\,y = k\,u\).`, "Gormstuðullinn styttist út."], ut: r`\(y_\infty = \frac{k}{2k}\,u = \frac{${nf(u0)}}{2} = ${nf(u0 / 2)}\) m. Massinn stoppar mitt á milli, því gormarnir eru eins.` }
        ],
        lok: r`\[ ${co(m, "y''")} ${sg(c, "y'")} ${sg(2 * k, "y")} = ${k}\,u \]`, pl: { f: onnur(u0 / 2, c / (2 * Math.sqrt(2 * k * m)), Math.sqrt(2 * k / m)), xmax: Math.min(12, 9 * m / c), yref: u0 / 2, yrefl: "lokastaða", yl: "y [m]" } };
    } },
    { t: "syni", n: "Einfaldasta líkan af bíl á vegi", s: r`Yfirbygging \(m\) hvílir á gormi \(k\) og dempara \(c\). Undir þeim fylgir hjólið veginum, sem er í hæðinni \(u\). Finndu samband \(u\) og færslunnar \(y\), sem er mæld upp frá hvíldarstöðu.`, mynd: billm,
      skref: [
        { h: "Stefna og þyngd", e: r`Jákvætt er upp. Bæði \(u\) og \(y\) eru mæld frá hvíldarstöðu, svo \(m\,g\) er ekki með.` },
        { h: "Kraftarnir á massann", mynd: billk, e: r`Hinn mínus ég fyrir bæði: gormur \(k(u - y)\) upp og dempari \(c(u' - y')\) upp. Það er sama og \(k(y - u)\) og \(c(y' - u')\) niður, eins og á myndinni.`, af: "Báðir neðri endarnir fylgja veginum. Þess vegna finnur demparinn líka fyrir hraða vegarins." },
        { h: "Newton", e: r`\[ k(u - y) + c(u' - y') = m\,y'' \]` },
        { h: "Margfaldaðu út og safnaðu", e: r`\[ m\,y'' + c\,y' + k\,y = c\,u' + k\,u \]`, af: r`Hægra megin eru tveir inntaksliðir, því vegurinn verkar bæði í gegnum gorminn og demparann.` },
        { h: "Laplace", e: r`\((m\,s^2 + c\,s + k)\,Y = (c\,s + k)\,U\), svo \[ G(s) = \frac{c\,s + k}{m\,s^2 + c\,s + k} \]` }
      ],
      svar: r`\[ m\,y'' + c\,y' + k\,y = c\,u' + k\,u \] Þegar inntakið fer í gegnum dempara kemur \(s\) í teljarann. Aftur er \(G(0) = 1\): á endanum er bíllinn í sömu hæð yfir veginum og áður.` },
    { t: "herma", n: "Keyrðu yfir hraðahindrun", s: "Hraðahindrunin er 10 cm há og 4 m löng. Hæðin er ýkt á myndinni. Finndu fjöðrun sem gerir ferðina mjúka.", w: 640, h: 310,
      breytur: [{ k: "m", n: r`Massi \(m\)`, min: 200, max: 500, step: 50, v: 300, u: "kg" }, { k: "k", n: r`Gormstuðull \(k\)`, min: 5, max: 60, step: 1, v: 30, u: "kN/m" }, { k: "c", n: r`Dempun \(c\)`, min: 0, max: 8000, step: 200, v: 600, u: "N·s/m" }, { k: "V", n: r`Hraði bílsins`, min: 1, max: 15, step: 0.5, v: 3, u: "m/s" }],
      tmax: bt, svorun: bill1, ferlar: [{ l: "yfirbygging y" }, { l: "vegur u" }],
      teikna: (p, t, v) => { const Y = 400 * v[0], U = 400 * v[1], y0 = 275, b = 90 - Y, w = y0 - U; return vegmynd(p.V * t, y0) + D.massi(225, b, 190, 50, "m") + D.gormur(275, b + 50, 275, w - 25) + D.dempari(365, b + 50, 365, w - 25) + D.lina(255, w - 25, 385, w - 25, { w: 4 }) + D.lina(320, w - 25, 320, w - 14) + D.hringur(320, w - 12, 12, { fill: "var(--paper)" }) + D.lina(80, 140, 205, 140, { c: MU, dash: "4 4", w: 1.5 }) + D.txt(78, 130, "hvíldarstaða", { a: "start", c: MU, s: 13 }) + (Math.abs(Y) > 3 ? D.or(205, 140, 205, 140 - Y, "", {}) : ""); },
      jafna: p => r`\(${p.m}\,y'' ${p.c ? sg(p.c, "y'") : ""} + ${1000 * p.k}\,y = ${p.c ? co(p.c, "u'") + " + " : ""}${1000 * p.k}\,u\)`,
      graf: () => ({ yl: "hæð [m]" }),
      maelar: p => [{ l: "Mesta hæð yfirbyggingar", v: 100 * mesta(bill1(p), bt(p), 0), u: "cm" }, { l: r`Dempunarhlutfall \(\xi\)`, v: p.c / (2 * Math.sqrt(1000 * p.k * p.m)) }],
      verkefni: [
        { q: "Láttu yfirbygginguna lyftast minna en 5 cm yfir hindruninni.", ok: p => mesta(bill1(p), bt(p), 0) < 0.05, ut: "Mikill massi, mjúkur gormur eða mikill hraði gerir þetta. Höggið er þá búið áður en yfirbyggingin nær að svara." },
        { q: r`Stilltu dempunina þannig að \(\xi\) sé á milli 0,6 og 0,8. Þá hverfur sveiflan fljótt eftir hindrunina.`, ok: p => { const x = p.c / (2 * Math.sqrt(1000 * p.k * p.m)); return x >= 0.6 && x <= 0.8; }, ut: r`\(\xi = \frac{c}{2\sqrt{mk}}\). Of lítil dempun lætur bílinn vagga áfram, of mikil flytur höggið beint í gegnum demparann.` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Kraftur á mig:</p>\[ k(\text{hinn} - \text{ég}),\quad c(\text{hinn}' - \text{ég}') \]<p>Veggur: hinn = 0.</p><p>Inntak um gorm:</p>\[ m\,y'' + c\,y' + k\,y = k\,u \]<p>Lokastaða: settu allar afleiður núll.</p>`, gen: [
      { id: "form", n: "Formerki", make() { const k = P([20, 50, 100, 200]), c = P([5, 10, 20]), u = P([-0.2, 0.1, 0.3, 0.5]), y = P([-0.1, 0.2, 0.4]), v = P([-2, -1, 0.5, 1, 3]); const a = k * (u - y), b = -c * v; return { t: "Kraftar með formerki", s: `Á tilteknu augnabliki er u = ${nf(u)} m, y = ${nf(y)} m og hraði massans y′ = ${nf(v)} m/s. Gormurinn er k = ${k} N/m og demparinn c = ${c} N·s/m. Finndu kraftana á massann (plús er til hægri).`, mynd: veggm("c"), f: [{ l: "Frá gormi", a, u: "N" }, { l: "Frá dempara", a: b, u: "N" }], h: [r`Gormur: \(k(u - y)\). Gættu að formerkjum talnanna.`, r`Dempari í vegg: \(c(0 - y')\).`], sol: [`Gormur: \\(${k} \\cdot (${nf(u)} - (${nf(y)})) = ${nf(a)}\\) N, ${a < 0 ? "til vinstri" : "til hægri"}.`, `Dempari: \\(-${c} \\cdot (${nf(v)}) = ${nf(b)}\\) N, ${b < 0 ? "til vinstri" : "til hægri"}.`] }; } },
      { id: "loka", n: "Lokastaða", make() { const a = P([20, 30, 40, 60, 100]), b = P([10, 50, 60, 80, 100]), u = P([0.1, 0.2, 0.3, 0.6]), y = b * u / (a + b); return { t: "Ólíkir gormar beggja vegna", s: `Eins og dæmi 5.3.4, en gormurinn við vegginn er k₁ = ${a} N/m og hinn k₂ = ${b} N/m. Endinn er færður í u = ${nf(u)} m og haldið þar. Hvar endar massinn og hver er krafturinn í gorminum við vegginn?`, mynd: veggm("kc", "k_1", "k_2"), f: [{ l: "Lokastaða massans", a: y, u: "m" }, { l: "Kraftur í vegggormi", a: a * y, u: "N" }], h: [r`Summa krafta í kyrrstöðu: \(k_2(u - y) - k_1 y = 0\).`, r`Safnaðu: \((k_1 + k_2)\,y = k_2\,u\).`], sol: [`Í kyrrstöðu er \\(${b}\\,(${nf(u)} - y) = ${a}\\,y\\).`, `\\(${a + b}\\,y = ${nf(b * u)}\\), svo \\(y = ${nf(y)}\\) m.`, `Krafturinn er \\(k_1 y = ${a} \\cdot ${nf(y)} = ${nf(a * y)}\\) N. Hinn gormurinn ber sama kraft: \\(${b} \\cdot (${nf(u)} - ${nf(y)}) = ${nf(b * (u - y))}\\) N.`] }; } },
      { id: "velja", n: "Rétta jafnan", make() { const m = R(2, 9), c = R(2, 9), a = P([20, 30, 40]), b = P([50, 60, 80]), veg = P(["k", "c", "kc"]), K = veg === "c" ? 0 : a, C = veg === "k" ? 0 : c, l = (q, w) => `\\(${co(m, "y''")}${C ? " " + sg(q, "y'") : ""} ${sg(w, "y")} = `; const o = [l(C, K + b) + `${b}\\,u\\)`, l(C, K + b) + (K ? `${b + K}\\,u\\)` : `${b}\\,u'\\)`), l(-C, K - b) + `${b}\\,u\\)`]; return { t: "Hvaða jafna á við myndina?", s: `Massinn er ${m} kg.${K ? ` Vegggormurinn er k₁ = ${a} N/m.` : ""}${C ? ` Demparinn er c = ${c} N·s/m.` : ""} Gormurinn í endann er k₂ = ${b} N/m.`, mynd: veggm(veg, "k_1", "k_2"), f: [], mc: { q: "Veldu rétta diffurjöfnu.", o, a: 0 }, h: [r`Skrifaðu \(k_2(u - y)\) fyrir gorminn hægra megin og mínus fyrir allt sem er fast í vegg.`, r`Aðeins gormurinn sem snertir \(u\) getur gefið lið með \(u\).`], sol: [`Kraftar: \\(${b}(u - y)${K ? ` - ${a}\\,y` : ""}${C ? ` - ${c}\\,y'` : ""} = ${m}\\,y''\\).`, `Safnaðu \\(y\\)-liðum vinstra megin: ${o[0]}.`] }; } }
    ] }
  ]
};

const L6 = {
  id: "yfirfaerslufall", n: "Yfirfærslufallið", titill: r`Frá diffurjöfnu að \(\omega_n\), \(\xi\) og lokastöðu`, inn: "Þegar jafnan er komin geturðu sagt fyrir um hreyfinguna án þess að leysa hana. Þrjár tölur duga.",
  blokkir: [
    { t: "txt", h: r`<h2>Þrjár tölur lýsa kerfinu</h2>
<p>Laplace-vörpun með núll-upphafsskilyrðum breytir \(y'\) í \(s\,Y\) og \(y''\) í \(s^2\,Y\). Þá verður diffurjafnan að venjulegri algebru og [[yfirfærslufallið|Hlutfallið milli úttaks og inntaks eftir Laplace-vörpun. Það lýsir kerfinu sjálfu, óháð því hvert inntakið er.]] \(G(s)\) er úttak deilt með inntaki.</p>
<p>Öll kerfi með einn massa, gorm og dempara má skrifa á sama staðlaða formi:</p>
\[ G(s) = \frac{K\,\omega_n^2}{s^2 + 2\xi\omega_n\,s + \omega_n^2} \]
<div class="tbl"><table><tr><th>Tala</th><th>Heiti</th><th>Hvað segir hún?</th></tr>
<tr><td>\(\omega_n\)</td><td>Náttúruleg tíðni [rad/s]</td><td>Hversu hratt kerfið sveiflast ef engin dempun er</td></tr>
<tr><td>\(\xi\)</td><td>Dempunarhlutfall [engin eining]</td><td>\(\xi < 1\): sveifla. \(\xi \ge 1\): engin sveifla</td></tr>
<tr><td>\(K\)</td><td>Mögnun</td><td>Lokastaðan fyrir hverja einingu af inntaki, \(K = G(0)\)</td></tr></table></div>
<p>Vinnan felst í að deila þangað til \(s^2\) stendur eitt og bera svo saman lið fyrir lið.</p>` },
    { t: "syni", n: "Almenna leiðin", s: r`Finndu \(G(s) = \frac{Y(s)}{F(s)}\), \(\omega_n\), \(\xi\) og \(K\) fyrir \(m\,y'' + c\,y' + k\,y = f\).`, mynd: D.mynd(640, 200, kerfi({})),
      skref: [
        { h: "Laplace á hvern lið", e: r`\[ m\,s^2\,Y + c\,s\,Y + k\,Y = F(s) \]`, af: "Kerfið er í hvíld í byrjun, svo engir upphafsliðir bætast við." },
        { h: "Taktu Y út fyrir sviga og deildu", e: r`\((m\,s^2 + c\,s + k)\,Y = F\). Deildu með sviganum og með \(F\): \[ G(s) = \frac{1}{m\,s^2 + c\,s + k} \]` },
        { h: "Láttu s² standa eitt", e: r`Deildu ofan og neðan með \(m\): \[ G(s) = \frac{\frac{1}{m}}{s^2 + \frac{c}{m}\,s + \frac{k}{m}} \]`, af: r`Staðlaða formið er með stuðulinn 1 framan við \(s^2\). Annars er ekki hægt að bera saman.` },
        { h: "Berðu saman fasta liðinn", e: r`\[ \omega_n^2 = \frac{k}{m} \quad\Rightarrow\quad \omega_n = \sqrt{\frac{k}{m}} \]`, af: "Stífari gormur gefur hraðari sveiflu, meiri massi hægari." },
        { h: "Berðu saman stuðulinn við s", e: r`\(2\xi\omega_n = \frac{c}{m}\). Deildu með \(2\omega_n\): \[ \xi = \frac{c}{2m\,\omega_n} = \frac{c}{2m}\sqrt{\frac{m}{k}} = \frac{c}{2\sqrt{m k}} \]`, af: r`\(m\sqrt{\frac{k}{m}} = \sqrt{m^2 \cdot \frac{k}{m}} = \sqrt{m k}\).` },
        { h: "Finndu mögnunina", e: r`Settu \(s = 0\) í upphaflega fallið: \[ K = G(0) = \frac{1}{k} \]`, af: r`Fyrir þrep af stærð \(F\) er lokastaðan \(y_\infty = F \cdot G(0) = \frac{F}{k}\). Það er sama svar og í fyrstu lexíunni.` }
      ],
      svar: r`\[ \omega_n = \sqrt{\frac{k}{m}} \qquad \xi = \frac{c}{2\sqrt{m k}} \qquad K = \frac{1}{k} \] Ef inntakið er færsla á enda gormsins, eins og í dæmi 5.3.3, er teljarinn \(k\) og þá er \(K = 1\). Nefnarinn, og þar með \(\omega_n\) og \(\xi\), er óbreyttur.` },
    { t: "spurn", q: r`Þú fjórfaldar massann en breytir hvorki \(k\) né \(c\). Hvað verður um \(\omega_n\)?`, o: ["Hún helmingast", "Hún verður fjórðungur", "Hún tvöfaldast", "Hún breytist ekki"], a: 0, ut: r`\(\sqrt{\frac{k}{4m}} = \frac{1}{2}\sqrt{\frac{k}{m}}\). Dempunarhlutfallið helmingast líka.`, ov: { 1: "Gleymdirðu rótinni? Rótin af 1/4 er ekki 1/4.", 2: "Meiri massi er tregari. Getur hann sveiflast hraðar?", 3: r`Massinn er undir rótinni í \(\omega_n = \sqrt{k/m}\).` } },
    { t: "leid", id: "yf1", make() {
      const m = P([1, 2, 4, 5]), w = P([2, 3, 4, 5, 10]), x = P([0.1, 0.2, 0.25, 0.5, 0.6]), k = m * w * w, c = 2 * x * w * m, F = k * P([0.1, 0.2, 0.5]);
      return { t: "Lýstu hreyfingunni með þremur tölum", s: `Massi ${m} kg er festur með gormi k = ${k} N/m og dempara c = ${nf(c)} N·s/m. Á hann verkar krafturinn f, sem fer úr 0 í ${nf(F)} N við t = 0.`, mynd: D.mynd(640, 200, kerfi({})),
        skref: [
          { q: r`Skrifaðu yfirfærslufallið \(G(s) = \frac{Y(s)}{F(s)}\) með táknunum \(m\), \(c\), \(k\) og \(s\).`, vars: ["m", "c", "k", "s"], uttr: "1/(m*s^2+c*s+k)", fyrir: r`\(G(s) =\)`, h: [r`Byrjaðu á \(m\,y'' + c\,y' + k\,y = f\) og skiptu \(y''\) út fyrir \(s^2 Y\) og \(y'\) fyrir \(s\,Y\).`, r`\((m\,s^2 + c\,s + k)\,Y = F\).`], ut: "Nefnarinn er vinstri hlið diffurjöfnunnar með s í stað afleiðu." },
          { q: `Settu tölurnar inn og deildu ofan og neðan með ${m}. Hver er þá stuðullinn framan við s í nefnaranum?`, l: r`\(\frac{c}{m}\)`, a: c / m, u: "1/s", h: `${nf(c)}/${m}`, ut: r`Nefnarinn er \(s^2 ${sg(c / m, "s")} ${sg(k / m)}\).` },
          { q: r`Hver er náttúrulega tíðnin?`, l: r`\(\omega_n\)`, a: w, u: "rad/s", h: r`\(\omega_n\) er rótin af fasta liðnum í nefnaranum.`, ut: r`\(\omega_n = \sqrt{${nf(k / m)}} = ${w}\) rad/s.` },
          { q: r`Hvert er dempunarhlutfallið?`, l: r`\(\xi\)`, a: x, h: [r`\(2\xi\omega_n = ${nf(c / m)}\).`, `Deildu ${nf(c / m)} með 2·${w}.`], ut: r`\(\xi = \frac{${nf(c / m)}}{2 \cdot ${w}} = ${nf(x)}\).` },
          { q: "Hvernig hreyfist massinn?", o: ["Sveiflast um lokastöðuna og sveiflan deyr út", "Fer beint í lokastöðuna án sveiflu", "Sveiflast endalaust"], a: 0, ov: { 1: r`Það þarf \(\xi \ge 1\) til þess.`, 2: r`Þá þyrfti \(\xi = 0\), sem sagt engan dempara.` }, h: r`Berðu \(\xi\) saman við 1 og við 0.`, ut: r`\(0 < \xi < 1\) þýðir dempaða sveiflu.` },
          { q: "Hver er lokastaðan?", l: r`\(y_\infty\)`, a: F / k, u: "m", h: r`\(y_\infty = F \cdot G(0)\) og \(G(0) = \frac{1}{k}\).`, ut: r`\(y_\infty = \frac{${nf(F)}}{${k}} = ${nf(F / k)}\) m.` }
        ],
        lok: r`\[ G(s) = \frac{${nf(1 / m)}}{s^2 ${sg(c / m, "s")} ${sg(k / m)}} \] \(\omega_n = ${w}\) rad/s, \(\xi = ${nf(x)}\) og \(y_\infty = ${nf(F / k)}\) m. Berðu það saman við ferilinn.`,
        pl: { f: onnur(F / k, x, w), xmax: Math.min(20, 5 / (x * w)), yref: F / k, yrefl: "lokastaða", yl: "y [m]" } };
    } },
    { t: "herma", n: "Hannaðu hreyfinguna", s: r`Hér er inntakið færsla, \(u = 0{,}1\) m, eins og í dæmi 5.3.3. Veldu hlutina þannig að \(\omega_n\) og \(\xi\) verði það sem beðið er um.`, w: 640, h: 185,
      breytur: [{ k: "m", n: r`Massi \(m\)`, min: 1, max: 10, step: 1, v: 5, u: "kg" }, { k: "c", n: r`Dempun \(c\)`, min: 0, max: 100, step: 2, v: 6, u: "N·s/m" }, { k: "k", n: r`Gormstuðull \(k\)`, min: 10, max: 250, step: 5, v: 40, u: "N/m" }],
      tmax: 6, svorun: p => onnur(0.1, xi(p), Math.sqrt(p.k / p.m)),
      teikna: (p, t, y) => { const x = 220 + 500 * y; return D.veggur(50, 50, 115, "v") + (p.c ? dl(50, x, 108, "c") : "") + D.massi(x, 60, 100, 96, "m") + D.gormur(x + 100, 108, 520, 108) + D.txt((x + 620) / 2, 90, "k") + hond(520, 108, "u") + D.lina(470, 60, 470, 150, { c: MU, dash: "3 3", w: 1.5 }) + D.txt(470, 172, "u var hér", { c: MU, s: 13 }) + st(320, 28, "y"); },
      jafna: p => r`\(\omega_n = \sqrt{\frac{${p.k}}{${p.m}}} = ${nf(Math.sqrt(p.k / p.m))}\) rad/s, \(\quad \xi = \frac{${p.c}}{2\sqrt{${p.m} \cdot ${p.k}}} = ${nf(xi(p))}\)`,
      graf: () => ({ yl: "y [m]", yref: 0.1, yrefl: "lokastaða", ymax: 0.2 }),
      maelar: p => [{ l: r`\(\omega_n\)`, v: Math.sqrt(p.k / p.m), u: "rad/s" }, { l: r`\(\xi\)`, v: xi(p) }],
      verkefni: [
        { q: r`Fáðu \(\omega_n = 5\) rad/s.`, ok: p => Math.abs(p.k / p.m - 25) < 1e-9, ut: r`\(\frac{k}{m}\) þarf að vera 25. Mörg pör ganga, til dæmis 4 kg og 100 N/m.` },
        { q: r`Haltu \(\omega_n = 5\) rad/s og fáðu líka \(\xi = 0{,}5\).`, ok: p => Math.abs(p.k / p.m - 25) < 1e-9 && Math.abs(xi(p) - 0.5) < 0.011, ut: r`\(c = 2\xi\omega_n m = 5m\), svo með 4 kg þarf 20 N·s/m.` },
        { q: r`Finndu minnstu dempun sem lætur sveifluna hverfa: \(\xi = 1\) eða rétt yfir.`, ok: p => xi(p) >= 1 && xi(p) < 1.06, ut: r`Þetta heitir markdempun: \(c = 2\sqrt{m k}\).` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3>\[ \omega_n = \sqrt{\frac{k}{m}} \qquad \xi = \frac{c}{2\sqrt{m k}} \]\[ y_\infty = \text{inntak} \cdot G(0) \]<p>Alltaf fyrst: láttu \(s^2\) standa eitt.</p>`, gen: [
      { id: "wnxi", n: "Finndu ωₙ og ξ", make() { const m = P([1, 2, 3, 4, 5]), w = P([2, 4, 5, 6, 10]), x = P([0.1, 0.25, 0.4, 0.5, 0.75, 1]), k = m * w * w, c = 2 * x * w * m; return { t: "Lestu úr diffurjöfnunni", s: `Kerfi er lýst með \\[${co(m, "y''")} ${sg(c, "y'")} ${sg(k, "y")} = ${k}\\,u\\] Finndu náttúrulega tíðni og dempunarhlutfall.`, f: [{ l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: r`\(\xi\)`, a: x }], mc: { q: "Sveiflast kerfið?", o: ["Já", "Nei"], a: x < 1 ? 0 : 1 }, h: [`Deildu öllu með ${m === 1 ? "stuðlinum framan við y′′ (hann er 1 hér)" : m}.`, r`Fasti liðurinn er \(\omega_n^2\) og stuðullinn við \(y'\) er \(2\xi\omega_n\).`], sol: [`\\(y'' ${sg(c / m, "y'")} ${sg(k / m, "y")} = ${nf(k / m)}\\,u\\).`, `\\(\\omega_n = \\sqrt{${nf(k / m)}} = ${w}\\) rad/s.`, `\\(\\xi = \\frac{${nf(c / m)}}{2 \\cdot ${w}} = ${nf(x)}\\). ${x < 1 ? "Minna en 1, svo kerfið sveiflast." : "Ekki minna en 1, svo kerfið sveiflast ekki."}`], pl: { f: onnur(1, x, w), xmax: 6 / (x * w), yref: 1, yrefl: "lokastaða", yl: "y/u" } }; } },
      { id: "hanna", n: "Veldu dempara", make() { const m = P([1, 2, 4, 5, 10]), w = P([2, 3, 5, 10]), k = m * w * w, x = P([0.5, 0.6, 0.7, 1]); return { t: "Hannaðu demparann", s: `Massi ${m} kg hvílir á gormi með k = ${k} N/m. Hvaða dempunarstuðul þarf til að dempunarhlutfallið verði ${nf(x)}?`, f: [{ l: r`\(\omega_n\)`, a: w, u: "rad/s" }, { l: "c", a: 2 * x * m * w, u: "N·s/m" }], h: [r`\(\omega_n = \sqrt{k/m}\).`, r`Einangraðu \(c\) úr \(2\xi\omega_n = \frac{c}{m}\).`], sol: [`\\(\\omega_n = \\sqrt{\\frac{${k}}{${m}}} = ${w}\\) rad/s.`, `\\(c = 2\\xi\\omega_n m = 2 \\cdot ${nf(x)} \\cdot ${w} \\cdot ${m} = ${nf(2 * x * m * w)}\\) N·s/m.`] }; } },
      { id: "Gs", n: "Skrifaðu G(s)", make() { const m = R(2, 6), c = R(2, 9), a = P([10, 20, 30]), b = P([15, 40, 50]), f = Math.random() < 0.5; return f ? { t: "Kraftur inn, færsla út", s: `Massi ${m} kg, dempari ${c} N·s/m og gormur ${a} N/m í vegg. Krafturinn f verkar á massann. Finndu G(s) = Y(s)/F(s) með tölum.`, mynd: D.mynd(640, 200, kerfi({})), f: [{ l: r`\(G(s) =\)`, uttr: `1/(${m}*s^2+${c}*s+${a})`, vars: ["s"] }], h: [r`\(m\,y'' + c\,y' + k\,y = f\).`, "Skiptu afleiðum út fyrir s og deildu með sviganum."], sol: [`\\((${m}s^2 + ${c}s + ${a})\\,Y = F\\).`, `\\(G(s) = \\frac{1}{${m}s^2 + ${c}s + ${a}}\\).`] } : { t: "Færsla inn, færsla út", s: `Massi ${m} kg er tengdur í vegg með gormi k₁ = ${a} N/m og dempara c = ${c} N·s/m og með gormi k₂ = ${b} N/m í enda sem færist um u. Finndu G(s) = Y(s)/U(s) með tölum.`, mynd: veggm("kc", "k_1", "k_2"), f: [{ l: r`\(G(s) =\)`, uttr: `${b}/(${m}*s^2+${c}*s+${a + b})`, vars: ["s"] }], h: [r`\(k_2(u - y) - k_1 y - c\,y' = m\,y''\).`, r`Safnaðu: \(m\,y'' + c\,y' + (k_1 + k_2)\,y = k_2\,u\).`], sol: [`\\(${m}y'' + ${c}y' + ${a + b}y = ${b}u\\).`, `\\((${m}s^2 + ${c}s + ${a + b})\\,Y = ${b}\\,U\\).`, `\\(G(s) = \\frac{${b}}{${m}s^2 + ${c}s + ${a + b}}\\).`] }; } }
    ] }
  ]
};

const L7 = {
  id: "tveir-massar", n: "Tveir massar", titill: "Tveir massar og hlutur á milli", inn: "Með tvo massa skrifar þú tvær jöfnur, eina fyrir hvorn. Vandinn er bara eitt: hvaða formerki fær krafturinn á milli þeirra?",
  blokkir: [
    { t: "txt", h: r`<h2>Sama regla, tvö sjónarhorn</h2>
<p>Gormur \(k\) tengir massa í stöðunni \(z\) (vinstra megin) við massa í stöðunni \(y\) (hægra megin). Notaðu „hinn mínus ég“ tvisvar:</p>
<div class="tbl"><table><tr><th>Ég er…</th><th>Hinn er…</th><th>Kraftur á mig</th></tr>
<tr><td>\(m_1\) í \(z\)</td><td>\(m_2\) í \(y\)</td><td>\(k\,(y - z)\)</td></tr>
<tr><td>\(m_2\) í \(y\)</td><td>\(m_1\) í \(z\)</td><td>\(k\,(z - y) = -k\,(y - z)\)</td></tr></table></div>
<p>Kraftarnir eru jafn stórir og í gagnstæða átt. Það er [[þriðja lögmál Newtons|Ef hlutur A togar í hlut B togar B jafn fast í A, í hina áttina.]]. Demparinn er eins með hröðunum: \(c\,(y' - z')\) á \(m_1\) og \(-c\,(y' - z')\) á \(m_2\).</p>
<p><b>Uppskriftin</b></p>
<ol><li>Veldu sömu jákvæðu stefnu fyrir allar færslur.</li><li>Teiknaðu kraftamynd af hvorum massa fyrir sig.</li><li>Skrifaðu \(\sum F = m\,(\text{hröðun})\) fyrir hvorn um sig.</li><li>Safnaðu: í jöfnu massans eru hans eigin liðir vinstra megin með plús, liðir hinna hægra megin með plús.</li></ol>
<p>Fjórða skrefið er líka gott próf. Ef eigin liður fær mínus eftir að þú safnar er formerkjavilla í kraftamyndinni.</p>` },
    { t: "syni", n: "Tveir massar, gormar og dempari", s: r`Allir gormar eru eins, \(k\). Á milli massanna er líka dempari \(c\). Endinn er færður um \(u\). Finndu jöfnurnar tvær. (Sýnidæmi úr viku 2, sama kerfi og í dæmi 5.3.6 í hefti.)`, mynd: tveir("k", "kc"),
      skref: [
        { h: "Teiknaðu kraftana á báða massa", mynd: tvoK(["kz"], ["k(y−z)", "c(y′−z′)"], ["k(y−z)", "c(y′−z′)"], ["k(u−y)"]), e: r`\(m_1\) finnur fyrir vegggorminum, miðgorminum og demparanum. \(m_2\) finnur fyrir miðgorminum, demparanum og gorminum út í \(u\).`, af: "Hver massi finnur aðeins fyrir þeim hlutum sem snerta hann. Endinn u snertir ekki m₁." },
        { h: "Newton fyrir m₁", e: r`Eigin staða er \(z\): \[ k(y - z) + c(y' - z') - k\,z = m_1\,z'' \]` },
        { h: "Newton fyrir m₂", e: r`Eigin staða er \(y\): \[ k(u - y) - k(y - z) - c(y' - z') = m_2\,y'' \]`, af: "Miðkraftarnir tveir eru þeir sömu og hjá m₁ en með öfugu formerki." },
        { h: "Safnaðu í fyrri jöfnunni", e: r`Margfaldaðu út: \(k\,y - k\,z + c\,y' - c\,z' - k\,z = m_1 z''\). Færðu \(z\)-liðina vinstra megin og hafðu \(y\)-liðina hægra megin: \[ m_1\,z'' + c\,z' + 2k\,z = c\,y' + k\,y \]`, af: r`\(k\,z\) kom tvisvar fyrir, frá gorminum í vegginn og frá miðgorminum. Þess vegna \(2k\).` },
        { h: "Safnaðu í seinni jöfnunni", e: r`\(k\,u - k\,y - k\,y + k\,z - c\,y' + c\,z' = m_2 y''\), svo \[ m_2\,y'' + c\,y' + 2k\,y = c\,z' + k\,z + k\,u \]` },
        { h: "Prófaðu í kyrrstöðu", e: r`Allar afleiður núll: \(2z = y\) og \(2y = z + u\). Settu \(y = 2z\) í þá seinni: \(4z = z + u\), svo \(z = \frac{u}{3}\) og \(y = \frac{2u}{3}\).`, af: "Þrír eins gormar í röð skipta færslunni jafnt á milli sín. Myndin segir það sama, svo jöfnurnar standast prófið." }
      ],
      svar: r`\[ m_1\,z'' + c\,z' + 2k\,z = c\,y' + k\,y \] \[ m_2\,y'' + c\,y' + 2k\,y = c\,z' + k\,z + k\,u \]` },
    { t: "spurn", q: r`Tveir massar eru tengdir með gormi. \(m_1\) er í \(y_1\) vinstra megin og \(m_2\) í \(y_2\) hægra megin. Hver er krafturinn á \(m_2\)?`, mynd: D.mynd(640, 130, D.massi(120, 50, 100, 70, "m_1") + gl(220, 400, 85, "k") + D.massi(400, 50, 100, 70, "m_2") + st(220, 22, "y_1") + st(500, 22, "y_2")), o: [r`\(k(y_1 - y_2)\)`, r`\(k(y_2 - y_1)\)`, r`\(k\,y_2\)`, r`\(k(y_1 + y_2)\)`], a: 0, ut: r`Ég er \(y_2\), hinn er \(y_1\): hinn mínus ég. Ef \(m_2\) fer langt til hægri verður krafturinn neikvæður og togar til baka.`, ov: { 1: r`Þetta er krafturinn á \(m_1\). Prófaðu: ef \(y_2\) er stórt teygist gormurinn. Hvert togar hann \(m_2\)?`, 2: r`Þetta gildir aðeins ef hinn endinn er fastur í vegg. Hér hreyfist hann.`, 3: "Ef báðir massar færast jafn langt til hægri teygist gormurinn ekki neitt. Þá á krafturinn að vera núll." } },
    { t: "leid", id: "tm1", make() {
      const m1 = P([1, 2, 3]), m2 = P([1, 2, 4]), k = P([20, 50, 100]), c = P([4, 6, 10]), u = P([0.3, 0.6, 0.9]);
      return { t: "Settu upp jöfnurnar tvær (dæmi 5.3.5 í hefti)", s: `Allir gormar eru eins, k. Demparinn c er á milli m₁ og veggjar. Inntakið er u og úttakið z. Við setjum upp jöfnurnar hér og leysum þær saman í næstu lexíu. Í lokin er k = ${k} N/m og u = ${nf(u)} m.`, mynd: tveir("kc", "k"),
        skref: [
          { q: r`Byrjum á \(m_1\) sem er í \(z\). Hver er krafturinn á hann frá <b>miðgorminum</b>?`, vars: ["k", "y", "z"], uttr: "k*(y-z)", fyrir: r`\(F =\)`, h: ["Hinn mínus ég.", r`Hinn endinn er í \(y\).`], ut: r`\(k(y - z)\). Ef \(m_2\) fer til hægri togast \(m_1\) með.` },
          { q: r`Hvaða fleiri kraftar verka á \(m_1\)?`, o: [r`\(-k\,z\)`, r`\(-c\,z'\)`, r`\(-c\,(y' - z')\)`, r`\(k(u - z)\)`], a: [0, 1], h: r`Skoðaðu hvað snertir \(m_1\) vinstra megin og í hverju það er fast.`, ut: r`Vegggormurinn og demparinn. Hvorugur þeirra veit af \(y\) eða \(u\).`, mynd: tvoK(["kz", "cz′"], ["k(y−z)"], ["?"], ["?"]) },
          { q: r`Safnaðu \(z\)-liðunum: \(m_1 z'' + c\,z' + (\;?\;)\,z = k\,y\). Hvað á að standa í sviganum?`, vars: ["k"], uttr: "2*k", fyrir: "Stuðull við z", h: r`\(k\,y - k\,z - k\,z - c\,z' = m_1 z''\).`, ut: r`Jafna 1: \(m_1 z'' + c\,z' + 2k\,z = k\,y\).` },
          { q: r`Nú \(m_2\) sem er í \(y\). Hver er <b>summa</b> krafta á hann?`, vars: ["k", "u", "y", "z"], uttr: "k*(u-y)-k*(y-z)", fyrir: r`\(\sum F =\)`, h: [r`Tveir gormar snerta \(m_2\). Skrifaðu „hinn mínus ég“ fyrir hvorn.`, r`Hægri gormur: \(k(u - y)\). Miðgormur: \(k(z - y)\).`], ut: r`\(k(u - y) + k(z - y)\). Miðkrafturinn er sá sami og áður með öfugu formerki.`, mynd: tvoK(["kz", "cz′"], ["k(y−z)"], ["k(y−z)"], ["k(u−y)"]) },
          { q: "Hver er jafna 2 þegar búið er að safna?", o: [r`\(m_2 y'' + 2k\,y = k\,z + k\,u\)`, r`\(m_2 y'' - 2k\,y = k\,z + k\,u\)`, r`\(m_2 y'' + 2k\,y = k\,u - k\,z\)`], a: 0, ov: { 1: "Eigin liður massans á að fá plús vinstra megin. Hér hefur hann ekki skipt um formerki við flutninginn.", 2: r`\(+k\,z\) stendur þegar hægra megin við margföldun úr sviganum. Þá er það óbreytt.` }, h: r`\(k\,u - 2k\,y + k\,z = m_2 y''\).`, ut: "Eigin liðir vinstra megin með plús, hinir hægra megin með plús." },
          { q: `Endinn er færður í u = ${nf(u)} m og beðið þar til allt stoppar. Hvar endar m₁?`, l: r`\(z_\infty\)`, a: u / 3, u: "m", h: [r`Settu allar afleiður núll: \(2z = y\) og \(2y = z + u\).`, r`Settu \(y = 2z\) í seinni jöfnuna: \(4z = z + u\).`], ut: r`\(z_\infty = \frac{u}{3} = ${nf(u / 3)}\) m og \(y_\infty = \frac{2u}{3} = ${nf(2 * u / 3)}\) m.` }
        ],
        lok: r`\[ m_1\,z'' + c\,z' + 2k\,z = k\,y \] \[ m_2\,y'' + 2k\,y = k\,z + k\,u \] Hér sérðu hreyfingu beggja massa með \(m_1 = ${m1}\) kg, \(m_2 = ${m2}\) kg og \(c = ${c}\) N·s/m.`,
        pl: (() => { const q = { m1, m2, k, c, u }; return { ferlar: [{ f: t => tveirSv(q)(t)[0], l: "z (m₁)" }, { f: t => tveirSv(q)(t)[2], l: "y (m₂)" }], xmax: 6, yl: "[m]" }; })() };
    } },
    { t: "herma", n: "Hreyfðu endann", s: "Kerfið er úr dæmi 5.3.5. Endinn u er færður snöggt við t = 0. Fylgstu með hvernig massarnir hreyfast hvor með öðrum og hvor á móti öðrum.", w: 700, h: 190,
      breytur: [{ k: "m1", n: r`\(m_1\)`, min: 0.5, max: 5, step: 0.5, v: 1, u: "kg" }, { k: "m2", n: r`\(m_2\)`, min: 0.5, max: 5, step: 0.5, v: 1, u: "kg" }, { k: "k", n: r`Gormar \(k\)`, min: 10, max: 100, step: 5, v: 30, u: "N/m" }, { k: "c", n: r`Dempari \(c\)`, min: 0, max: 40, step: 1, v: 2, u: "N·s/m" }, { k: "u", n: r`Færsla \(u\)`, min: 0.1, max: 0.6, step: 0.1, v: 0.6, u: "m" }],
      tmax: 12, sek: 12, svorun: p => { const f = tveirSv(p); return t => { const s = f(t); return [s[0], s[2]]; }; }, ferlar: [{ l: "z (m₁)" }, { l: "y (m₂)" }],
      teikna: (p, t, v) => { const a = 150 + 130 * v[0], b = 340 + 130 * v[1], e = 530 + 130 * p.u; return D.veggur(40, 50, 120, "v") + gl(40, a, 88, "k") + (p.c ? dl(40, a, 138, "c") : "") + D.massi(a, 62, 76, 100, "m_1") + gl(a + 76, b, 112, "k") + D.massi(b, 62, 76, 100, "m_2") + gl(b + 76, e, 112, "k") + hond(e, 112, "u") + st(226, 28, "z") + st(416, 28, "y"); },
      jafna: p => r`\(${co(p.m1, "z''")} ${p.c ? sg(p.c, "z'") : ""} + ${2 * p.k}\,z = ${p.k}\,y\) og \(\;${co(p.m2, "y''")} + ${2 * p.k}\,y = ${p.k}\,z + ${p.k}\,u\)`,
      graf: p => ({ yl: "[m]", hmarks: [{ y: p.u / 3, l: "u/3" }, { y: 2 * p.u / 3, l: "2u/3" }] }),
      maelar: p => [{ l: r`Lokastaða \(z = u/3\)`, v: p.u / 3, u: "m" }, { l: r`Lokastaða \(y = 2u/3\)`, v: 2 * p.u / 3, u: "m" }, { l: r`Mesta \(z\)`, v: mesta(tveirSv(p), 12, 0), u: "m" }],
      verkefni: [
        { q: r`Láttu \(m_1\) enda í 0,1 m.`, ok: p => Math.abs(p.u - 0.3) < 1e-9, ut: r`Lokastaðan er \(\frac{u}{3}\), óháð massa, dempun og jafnvel \(k\), því allir gormarnir eru eins.` },
        { q: r`Láttu \(m_1\) fara mest 15% fram úr lokastöðu sinni.`, ok: p => mesta(tveirSv(p), 12, 0) < 1.15 * p.u / 3, ut: r`Demparinn situr á \(m_1\) en deyfir líka \(m_2\) í gegnum miðgorminn.` }
      ] },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p>Kraftur á mig frá hlut á milli:</p>\[ k(\text{hinn} - \text{ég}) \]<p>Ein jafna fyrir hvern massa.</p><p>Eftir söfnun: eigin liðir vinstra megin, allir með plús.</p>`, gen: [
      { id: "milli", n: "Kraftur á milli", make() { const k = P([20, 50, 100]), c = P([2, 5, 10]), z = P([-0.1, 0.1, 0.2, 0.3]), y = P([-0.2, 0, 0.4, 0.5]), vz = P([-1, 0.5, 1]), vy = P([-0.5, 0, 2]), a = k * (y - z) + c * (vy - vz); return { t: "Kraftur á báða massa", s: `Á milli m₁ (í z) og m₂ (í y) eru gormur k = ${k} N/m og dempari c = ${c} N·s/m. Nú er z = ${nf(z)} m, y = ${nf(y)} m, z′ = ${nf(vz)} m/s og y′ = ${nf(vy)} m/s. Finndu heildarkraftinn frá gormi og dempara saman á hvorn massa. Plús er til hægri.`, mynd: D.mynd(640, 150, D.massi(120, 50, 100, 90, "m_1") + gl(220, 400, 72, "k") + dl(220, 400, 112, "c") + D.massi(400, 50, 100, 90, "m_2") + st(220, 22, "z") + st(500, 22, "y")), f: [{ l: r`Á \(m_1\)`, a, u: "N" }, { l: r`Á \(m_2\)`, a: -a, u: "N" }], h: [r`Á \(m_1\): \(k(y - z) + c(y' - z')\).`, r`Á \(m_2\) er krafturinn jafn stór í hina áttina.`], sol: [`Gormur á \\(m_1\\): \\(${k} \\cdot (${nf(y)} - (${nf(z)})) = ${nf(k * (y - z))}\\) N.`, `Dempari á \\(m_1\\): \\(${c} \\cdot (${nf(vy)} - (${nf(vz)})) = ${nf(c * (vy - vz))}\\) N.`, `Samtals á \\(m_1\\): \\(${nf(a)}\\) N og á \\(m_2\\): \\(${nf(-a)}\\) N.`] }; } },
      { id: "kyrr", n: "Kyrrstaða", make() { const [a, b, c] = P([[20, 20, 20], [60, 30, 20], [100, 50, 100], [40, 20, 40], [30, 60, 20], [100, 100, 50]]), u = P([0.2, 0.5, 0.6, 1]), K = 1 / (1 / a + 1 / b + 1 / c), F = K * u, z = F / a, y = z + F / b; return { t: "Hvar stoppa massarnir?", s: `Gormarnir á myndinni eru, frá vinstri, k₁ = ${a} N/m, k₂ = ${b} N/m og k₃ = ${c} N/m. Endanum er haldið í u = ${nf(u)} m. Finndu stöðu beggja massa þegar allt er kyrrt.`, mynd: D.mynd(680, 170, D.veggur(40, 50, 105, "v") + gl(40, 150, 105, "k_1") + D.massi(150, 62, 90, 86, "m_1") + gl(240, 370, 105, "k_2") + D.massi(370, 62, 90, 86, "m_2") + gl(460, 570, 105, "k_3") + hond(570, 105, "u") + st(240, 28, "z") + st(460, 28, "y")), f: [{ l: "z", a: z, u: "m" }, { l: "y", a: y, u: "m" }], h: [r`Í kyrrstöðu: \(k_2(y - z) = k_1 z\) og \(k_3(u - y) = k_2(y - z)\).`, "Allir gormarnir bera þá sama kraft, eins og í raðtengingu."], sol: [`Sami kraftur í öllum: \\(\\frac{1}{k_{eq}} = \\frac{1}{${a}} + \\frac{1}{${b}} + \\frac{1}{${c}}\\), svo \\(k_{eq} = ${nf(K)}\\) N/m og \\(F = k_{eq}u = ${nf(F)}\\) N.`, `\\(z = \\frac{F}{k_1} = \\frac{${nf(F)}}{${a}} = ${nf(z)}\\) m.`, `\\(y = z + \\frac{F}{k_2} = ${nf(z)} + \\frac{${nf(F)}}{${b}} = ${nf(y)}\\) m.`] }; } },
      { id: "jafna", n: "Rétta jafnan", make() { const eitt = Math.random() < 0.5, k1 = P([10, 20, 30]), k2 = P([40, 50, 70]), m = R(2, 9); const E = eitt ? "z" : "y", H = eitt ? "y" : "z", F = P([5, 8, 12]), o = eitt ? [`\\(${m}\\,z'' + ${k1 + k2}\\,z = ${k2}\\,y\\)`, `\\(${m}\\,z'' + ${k1}\\,z = ${k2}\\,y\\)`, `\\(${m}\\,z'' + ${k1 - k2}\\,z = ${k2}\\,y\\)`.replace("+ -", "- "), `\\(${m}\\,z'' + ${k1 + k2}\\,z = -${k2}\\,y\\)`] : [`\\(${m}\\,y'' + ${k2}\\,y = ${k2}\\,z + ${F}\\)`, `\\(${m}\\,y'' + ${k2}\\,y = ${F}\\)`, `\\(${m}\\,y'' - ${k2}\\,y = ${k2}\\,z + ${F}\\)`, `\\(${m}\\,y'' + ${k2}\\,y = ${F} - ${k2}\\,z\\)`]; return { t: `Jafna fyrir ${eitt ? "m₁" : "m₂"}`, s: `Gormurinn við vegginn er k₁ = ${k1} N/m og miðgormurinn k₂ = ${k2} N/m. Krafturinn á m₂ er F = ${F} N. ${eitt ? "m₁" : "m₂"} er ${m} kg. Hver er hreyfijafna ${eitt ? "m₁" : "m₂"}?`, mynd: D.mynd(640, 160, D.veggur(40, 50, 95, "v") + gl(40, 160, 100, "k_1") + D.massi(160, 60, 90, 80, "m_1") + gl(250, 380, 100, "k_2") + D.massi(380, 60, 90, 80, "m_2") + kr(470, 100, 60, "F") + st(250, 26, "z") + st(470, 26, "y")), f: [], mc: { q: "Veldu rétta jöfnu.", o, a: 0 }, h: [`Teiknaðu kraftana á ${eitt ? "m₁" : "m₂"} og notaðu „hinn mínus ég“.`, `Safnaðu ${E}-liðum vinstra megin. Þeir eiga að fá plús.`], sol: [eitt ? `Kraftar á m₁: \\(${k2}(y - z) - ${k1}\\,z = ${m}\\,z''\\).` : `Kraftar á m₂: \\(${F} - ${k2}(y - z) = ${m}\\,y''\\).`, `${E}-liðirnir fara vinstra megin, ${H}-liðurinn verður eftir: ${o[0]}.`] }; } }
    ] }
  ]
};

const L8 = {
  id: "utiloka", n: "Leysa jöfnur saman", titill: "Tvær jöfnur verða að einni, eða að ástandslíkani", inn: "Tvær hreyfijöfnur með tveimur óþekktum færslum. Þú getur eytt annarri með Laplace, eða skrifað allt á ástandsformi.",
  blokkir: [
    { t: "txt", h: r`<h2>Leið 1: útiloka eina breytu</h2>
<p>Dæmið spyr yfirleitt um samband inntaks og <b>eins</b> úttaks. Hin færslan er aukastærð sem þarf að hverfa. Með diffurjöfnum er það snúið, en eftir Laplace er \(s\) bara tákn og jöfnurnar leysast eins og venjulegar jöfnur með tveimur óþekktum.</p>
<ol><li>Laplace á báðar jöfnur. Taktu hverja færslu út fyrir sviga.</li><li>Einangraðu <b>óþörfu</b> breytuna í þeirri jöfnu þar sem hún er ein sér.</li><li>Settu hana inn í hina jöfnuna.</li><li>Losaðu brot, safnaðu og deildu.</li></ol>` },
    { t: "syni", n: "Dæmi 5.3.5 klárað", s: r`Úr síðustu lexíu höfum við \(m_1 z'' + c\,z' + 2k\,z = k\,y\) og \(m_2 y'' + 2k\,y = k\,z + k\,u\). Finndu eina jöfnu með \(u\) (inntak) og \(z\) (úttak).`, mynd: tveir("kc", "k"),
      skref: [
        { h: "Laplace á báðar", e: r`\[ (m_1 s^2 + c\,s + 2k)\,Z = k\,Y \qquad (1) \] \[ (m_2 s^2 + 2k)\,Y = k\,Z + k\,U \qquad (2) \]` },
        { h: "Hvaða breyta á að hverfa?", e: r`Við viljum \(Z\) og \(U\). \(Y\) á að hverfa. Hún er ein hægra megin í (1), svo deildu þar með \(k\): \[ Y = \frac{m_1 s^2 + c\,s + 2k}{k}\,Z \]`, af: r`Ef þú einangrar \(Z\) í staðinn sitja eftir \(Y\) og \(U\), sem er ekki það sem spurt var um.` },
        { h: "Settu inn í (2)", e: r`\[ (m_2 s^2 + 2k)\,\frac{m_1 s^2 + c\,s + 2k}{k}\,Z = k\,Z + k\,U \]` },
        { h: "Losaðu brotið", e: r`Margfaldaðu alla liði með \(k\): \[ (m_2 s^2 + 2k)(m_1 s^2 + c\,s + 2k)\,Z = k^2 Z + k^2 U \]` },
        { h: "Safnaðu Z vinstra megin", e: r`Dragðu \(k^2 Z\) frá báðum megin: \[ \left[(m_2 s^2 + 2k)(m_1 s^2 + c\,s + 2k) - k^2\right] Z = k^2 U \]` },
        { h: "Margfaldaðu svigana saman", e: r`\(m_2 s^2\) sinnum hver liður: \(m_1 m_2 s^4 + m_2 c\,s^3 + 2k m_2 s^2\).<br>\(2k\) sinnum hver liður: \(2k m_1 s^2 + 2k c\,s + 4k^2\).<br>Samtals, að frádregnu \(k^2\): \[ m_1 m_2 s^4 + m_2 c\,s^3 + 2k(m_1 + m_2)s^2 + 2kc\,s + 3k^2 \]`, af: r`Raðaðu eftir veldum á \(s\). \(4k^2 - k^2 = 3k^2\).` },
        { h: "Yfirfærslufall eða diffurjafna", e: r`\[ \frac{Z}{U} = \frac{k^2}{m_1 m_2 s^4 + m_2 c\,s^3 + 2k(m_1 + m_2)s^2 + 2kc\,s + 3k^2} \] Hvert \(s\) er ein afleiða, svo til baka fæst \[ m_1 m_2\,z'''' + m_2 c\,z''' + 2k(m_1 + m_2)\,z'' + 2kc\,z' + 3k^2 z = k^2 u \]`, af: "Tvær jöfnur annarrar raðar verða að einni jöfnu fjórðu raðar." }
      ],
      svar: r`Athugun: \(G(0) = \frac{k^2}{3k^2} = \frac{1}{3}\). Það er sama lokastaða, \(z_\infty = \frac{u}{3}\), og við fundum beint úr jöfnunum.` },
    { t: "leid", id: "ut1", make() {
      const c = P([20, 25, 50, 100]), v = P([2, 4, 5, 10]), F = 2 * c * v;
      return { t: "Bíll dregur bíl (dæmi 5.3.9 í hefti)", s: `Fremri bíllinn m₂ (staða x) er knúinn með kraftinum F og dregur vélarvana bíl m₁ (staða y). Bandið á milli er eins og gormur k og loftmótstaðan er c·hraði á hvorn bíl. Finndu samband F og hraða aftari bílsins. Í lokin er c = ${c} N·s/m og F = ${nf(F)} N. (Nöfnin fylgja myndinni í heftinu. Í textanum þar er m₁ og m₂ víxlað.)`, mynd: bilm,
        skref: [
          { q: "Hver er krafturinn á <b>aftari</b> bílinn frá bandinu?", vars: ["k", "x", "y"], uttr: "k*(x-y)", fyrir: r`\(F =\)`, h: r`Hinn mínus ég. Aftari bíllinn er í \(y\).`, ut: r`\(k(x - y)\). Þegar fremri bíllinn er á undan er þetta plús og aftari bíllinn dregst áfram.`, },
          { q: "Hvaða par af jöfnum er rétt?", mynd: tvoK(["cy′"], ["k(x−y)"], ["k(x−y)", "cx′"], ["F"]), o: [r`\(k(x-y) - c\,y' = m_1 y''\) og \(F - k(x-y) - c\,x' = m_2 x''\)`, r`\(k(x-y) - c\,y' = m_1 y''\) og \(F + k(x-y) - c\,x' = m_2 x''\)`, r`\(F + k(x-y) - c\,y' = m_1 y''\) og \(F - k(x-y) - c\,x' = m_2 x''\)`], a: 0, ov: { 1: "Bandið togar fremri bílinn aftur á bak þegar það er strekkt. Formerkið þar á að vera öfugt við það sem aftari bíllinn fær.", 2: "Krafturinn F verkar bara á fremri bílinn. Aftari bíllinn finnur aðeins fyrir bandinu og loftinu." }, h: "Bandkrafturinn kemur fyrir í báðum með gagnstæðu formerki. F verkar á annan bílinn.", ut: "Mótvindurinn fær mínus hjá báðum." },
          { q: r`Laplace á jöfnu aftari bílsins, með öllum \(Y\)-liðum vinstra megin: \((\;?\;)\,Y = k\,X\). Hvað er í sviganum?`, vars: ["m1", "c", "k", "s"], uttr: "m1*s^2+c*s+k", fyrir: "Sviginn", h: [r`\(k\,X - k\,Y - c\,s\,Y = m_1 s^2\,Y\).`, r`Færðu alla \(Y\)-liði á sama stað. Þeir eiga allir að fá plús.`], ut: r`(1): \((m_1 s^2 + c\,s + k)\,Y = k\,X\). Á sama hátt fæst (2): \((m_2 s^2 + c\,s + k)\,X = F + k\,Y\).` },
          { q: "Hvaða breytu á að útiloka?", o: [r`\(X\), stöðu fremri bílsins`, r`\(Y\), stöðu aftari bílsins`, r`\(F\), kraftinn`], a: 0, ov: { 1: "Spurt er um hraða aftari bílsins, svo Y þarf að vera eftir.", 2: "F er inntakið. Það þarf að standa eftir í svarinu." }, h: "Hvað var spurt um?", ut: r`Úr (1): \(X = \frac{m_1 s^2 + c\,s + k}{k}\,Y\).` },
          { q: r`Settu \(X\) inn í (2) og margfaldaðu með \(k\): \(\left[(m_2 s^2 + cs + k)(m_1 s^2 + cs + k) - k^2\right] Y = k\,F\). Margfaldaðu út. Hver er stuðullinn framan við \(s^2\)?`, vars: ["m1", "m2", "c", "k"], uttr: "k*(m1+m2)+c^2", fyrir: r`Stuðull við \(s^2\)`, h: ["Þrjár leiðir gefa s²: s²-liður sinnum fasti (tvisvar) og s-liður sinnum s-liður.", r`\(m_2 \cdot k + c \cdot c + k \cdot m_1\).`], ut: r`\(k(m_1 + m_2) + c^2\).` },
          { q: r`Hver er stuðullinn framan við \(s\)?`, vars: ["c", "k"], uttr: "2*c*k", fyrir: r`Stuðull við \(s\)`, h: r`\(c\,s \cdot k\) kemur tvisvar.`, ut: r`\(2ck\). Fasti liðurinn er \(k^2 - k^2 = 0\).` },
          { q: r`Fasti liðurinn hverfur, svo \(s\) gengur upp í alla liði vinstra megin. Hvernig nýtist það?`, o: [r`Hraðinn er \(V = s\,Y\), svo jafnan lækkar um eina röð`, r`Deila má með \(s\) báðum megin og sleppa því`, "Það þýðir að kerfið hreyfist ekki"], a: 0, ov: { 1: r`Hægri hliðin \(k\,F\) hefur ekkert \(s\) til að deila með. En hvað er \(s\,Y\)?`, 2: "Þvert á móti. Enginn gormur heldur bílunum við vegg, svo þeir geta farið eins langt og þeir vilja." }, h: "Margföldun með s er afleiða. Hver er afleiða stöðunnar?", ut: r`\(\left[m_1 m_2 s^3 + c(m_1 + m_2)s^2 + (k(m_1 + m_2) + c^2)s + 2ck\right] V = k\,F\).` },
          { q: "Hver verður lokahraði bílanna?", l: r`\(v_\infty\)`, a: v, u: "m/s", h: [r`Í lokin eru allar afleiður núll, sem sagt \(s = 0\): \(2ck\,V = k\,F\).`, `${nf(F)}/(2·${c})`], ut: r`\(v_\infty = \frac{F}{2c} = \frac{${nf(F)}}{${2 * c}} = ${v}\) m/s. Vélin þarf að yfirvinna loftmótstöðu á tvo bíla.` }
        ],
        lok: r`Deilt með \(m_1 m_2\): \[ v''' + \frac{c(m_1 + m_2)}{m_1 m_2}\,v'' + \frac{k(m_1 + m_2) + c^2}{m_1 m_2}\,v' + \frac{2ck}{m_1 m_2}\,v = \frac{k}{m_1 m_2}\,F \] Gættu að stuðlinum \(\frac{k}{m_1 m_2}\) hægra megin. Hann vantar í handskrifuðu lausnina í námsefninu.` };
    } },
    { t: "txt", h: r`<h2>Leið 2: ástandsform</h2>
<p>Stundum er beðið um [[ástandsform|Sama líkan, skrifað sem margar jöfnur þar sem hver inniheldur aðeins eina fyrstu afleiðu.]]. Þá þarf ekki að útiloka neitt. Þú býrð til nýja breytu fyrir hverja færslu og hvern hraða og skrifar</p>
\[ \dot x = A\,x + B\,u \qquad y = C\,x \]
<p>Fyrir einn massa, \(m\,y'' + c\,y' + k\,y = F\), veljum við \(x_1 = y\) og \(x_2 = y'\).</p>
<ul><li>Fyrri jafnan er skilgreiningin sjálf: \(\dot x_1 = y' = x_2\).</li><li>Seinni jafnan er Newton með \(y''\) einangrað: \(\dot x_2 = y'' = -\frac{k}{m}x_1 - \frac{c}{m}x_2 + \frac{1}{m}F\).</li></ul>
\[ \begin{bmatrix} \dot x_1 \\ \dot x_2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -\frac{k}{m} & -\frac{c}{m} \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} + \begin{bmatrix} 0 \\ \frac{1}{m} \end{bmatrix} F \]
<p>Hver lína í fylkinu er ein jafna. Tölurnar í línunni eru stuðlarnir framan við \(x_1\), \(x_2\) og svo framvegis, í réttri röð. Með tvo massa verða breyturnar fjórar.</p>` },
    { t: "syni", n: "Fjöðrun bíls (dæmi 5.3.10 í hefti)", s: r`Dekkið er gormur \(k_1\) undir hjóli \(m_1\) (staða \(x\)). Þar ofan á eru gormur \(k_2\) og dempari \(c\) undir fjórðungi yfirbyggingarinnar, \(m_2\) (staða \(y\)). Inntakið er hæð vegarins \(u\). Skrifaðu jöfnurnar á ástandsformi með úttakið \(y\).`, mynd: d5310,
      skref: [
        { h: "Stefna", e: r`Jákvætt er upp. Kerfið er í stöðujafnvægi í byrjun, svo \(m\,g\) er sleppt.` },
        { h: "Kraftamyndir", mynd: d5310k, e: r`Hinn mínus ég. Á \(m_1\): \(k_2(y - x)\), \(c(y' - x')\) og \(k_1(u - x)\). Á \(m_2\): \(k_2(x - y)\) og \(c(x' - y')\). Á myndinni er \(k_1(x - u)\) teiknað niður, sem er það sama.` },
        { h: "Newton fyrir hjólið", e: r`\[ k_2(y - x) + c(y' - x') - k_1(x - u) = m_1 x'' \]` },
        { h: "Newton fyrir yfirbygginguna", e: r`\[ -k_2(y - x) - c(y' - x') = m_2 y'' \]` },
        { h: "Einangraðu hröðunina í báðum", e: r`Margfaldaðu út og deildu með massanum: \[ x'' = -\frac{k_1 + k_2}{m_1}x - \frac{c}{m_1}x' + \frac{k_2}{m_1}y + \frac{c}{m_1}y' + \frac{k_1}{m_1}u \] \[ y'' = \frac{k_2}{m_2}x + \frac{c}{m_2}x' - \frac{k_2}{m_2}y - \frac{c}{m_2}y' \]`, af: "Ástandsform vill eina fyrstu afleiðu vinstra megin í hverri línu. Hröðun er fyrsta afleiða hraðans." },
        { h: "Veldu ástandsbreytur", e: r`\(x_1 = x\), \(x_2 = x'\), \(x_3 = y\), \(x_4 = y'\). Þá er \(\dot x_1 = x_2\) og \(\dot x_3 = x_4\).`, af: "Tveir massar, færsla og hraði fyrir hvorn: fjórar breytur. Röðin er frjáls en verður að vera sú sama alls staðar." },
        { h: "Lestu stuðlana inn í fylkin", e: r`\[ A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ -\frac{k_1 + k_2}{m_1} & -\frac{c}{m_1} & \frac{k_2}{m_1} & \frac{c}{m_1} \\ 0 & 0 & 0 & 1 \\ \frac{k_2}{m_2} & \frac{c}{m_2} & -\frac{k_2}{m_2} & -\frac{c}{m_2} \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ \frac{k_1}{m_1} \\ 0 \\ 0 \end{bmatrix} \] \[ C = \begin{bmatrix} 0 & 0 & 1 & 0 \end{bmatrix} \]`, af: r`\(u\) kemur aðeins fyrir í jöfnu hjólsins, svo \(B\) hefur eina tölu. \(C\) velur \(x_3 = y\) sem úttak.` }
      ],
      svar: r`Athugun: ef allt er kyrrt í sömu hæð, \(x = y = u\), á hröðunin að vera núll. Í línu 2: \(-\frac{k_1 + k_2}{m_1} + \frac{k_2}{m_1} + \frac{k_1}{m_1} = 0\). Í línu 4: \(\frac{k_2}{m_2} - \frac{k_2}{m_2} = 0\). Það stemmir.` },
    { t: "herma", n: "Fjöðrunin í heild", s: "Dæmi 5.3.10 með 40 kg hjóli, 300 kg yfirbyggingu og dekki sem er 160 kN/m. Hindrunin er 10 cm há og 4 m löng.", w: 640, h: 365,
      breytur: [{ k: "k2", n: r`Fjöðrun \(k_2\)`, min: 5, max: 60, step: 1, v: 40, u: "kN/m" }, { k: "c", n: r`Dempari \(c\)`, min: 0, max: 6000, step: 200, v: 400, u: "N·s/m" }, { k: "V", n: "Hraði bílsins", min: 1, max: 15, step: 0.5, v: 3, u: "m/s" }],
      tmax: bt, svorun: bill2, ferlar: [{ l: "yfirbygging y" }, { l: "hjól x" }, { l: "vegur u" }],
      teikna: (p, t, v) => { const y0 = 330, Y = 80 - 400 * v[0], X = 190 - 400 * v[1], U = y0 - 400 * v[2]; return vegmynd(p.V * t, y0) + D.massi(230, Y, 180, 46, "m_2") + D.gormur(280, Y + 46, 280, X) + D.dempari(360, Y + 46, 360, X) + D.massi(255, X, 130, 40, "m_1") + D.gormur(320, X + 40, 320, U) + D.txt(258, (Y + 46 + X) / 2 + 5, "k_2", { a: "end" }) + D.txt(382, (Y + 46 + X) / 2 + 5, "c", { a: "start" }) + D.txt(300, (X + 40 + U) / 2 + 5, "k_1", { a: "end" }); },
      graf: () => ({ yl: "hæð [m]" }),
      maelar: p => [{ l: "Mesta hæð yfirbyggingar", v: 100 * mesta(bill2(p), bt(p), 0), u: "cm" }, { l: "Mesta hæð hjóls", v: 100 * mesta(bill2(p), bt(p), 1), u: "cm" }],
      verkefni: [
        { q: "Láttu hjólið fara yfir 9 cm en yfirbygginguna undir 6 cm.", ok: p => mesta(bill2(p), bt(p), 1) > 0.09 && mesta(bill2(p), bt(p), 0) < 0.06, ut: "Þetta er einmitt hlutverk fjöðrunar. Létt hjólið eltir veginn á stífu dekkinu en þung yfirbyggingin situr nærri kyrr á mjúkum gormi." }
      ] },
    { t: "leid", id: "ut2", make() {
      const m1 = P([1, 2, 4]), m2 = P([1, 2, 5]), k = m2 * P([10, 20, 30]), b = m2 * P([1, 2, 3]);
      return { t: "Ástandsform fyrir tvo massa (dæmi 5.3.6 í hefti)", s: `Allir gormar eru k og demparinn á milli massanna er b. Inntakið er færslan á endanum, sem við köllum u (heftið kallar hana x). Úttakið er z. Veldu ástandsbreytur x₁ = y, x₂ = y′, x₃ = z og x₄ = z′. Í lokin er m₂ = ${m2} kg, k = ${k} N/m og b = ${b} N·s/m.`, mynd: tveir("k", "kc", "b"),
        skref: [
          { q: r`Hver er <b>summa gormkrafta</b> á \(m_1\) (staða \(z\))?`, vars: ["k", "y", "z"], uttr: "k*(y-z)-k*z", fyrir: r`\(F =\)`, h: r`Miðgormur: hinn er í \(y\). Vegggormur: hinn er í 0.`, ut: r`\(k(y - z) - k\,z = k\,y - 2k\,z\). Demparinn bætir við \(b(y' - z')\).` },
          { q: r`Einangraðu hröðun \(m_1\): \(z'' = \frac{k}{m_1}y + \frac{b}{m_1}y' + (\;?\;)z - \frac{b}{m_1}z'\). Hvað á að standa í sviganum?`, vars: ["k", "m1"], uttr: "-2*k/m1", fyrir: r`Stuðull við \(z\)`, mynd: tvoK(["kz"], ["k(y−z)", "b(y′−z′)"], ["k(y−z)", "b(y′−z′)"], ["k(u−y)"]), h: r`Deildu \(k\,y - 2k\,z\) með \(m_1\).`, ut: r`\(-\frac{2k}{m_1}\). Eigin staða fær alltaf mínus í hröðunarjöfnunni.` },
          { q: r`Og fyrir \(m_2\): \(y'' = (\;?\;)y - \frac{b}{m_2}y' + \frac{k}{m_2}z + \frac{b}{m_2}z' + \frac{k}{m_2}u\). Hvað á að standa í sviganum?`, vars: ["k", "m2"], uttr: "-2*k/m2", fyrir: r`Stuðull við \(y\)`, h: r`Kraftar með \(y\): \(k(u - y)\) og \(-k(y - z)\).`, ut: r`\(-\frac{2k}{m_2}\).` },
          { q: r`Hver er <b>þriðja</b> línan í \(A\), sú sem lýsir \(\dot x_3\)?`, o: [r`\(0 \;\; 0 \;\; 0 \;\; 1\)`, r`\(0 \;\; 0 \;\; 1 \;\; 0\)`, r`\(0 \;\; 1 \;\; 0 \;\; 0\)`], a: 0, ov: { 1: r`Þetta segir \(\dot x_3 = x_3\). En \(\dot x_3 = z'\). Hvaða ástandsbreyta er það?`, 2: r`Þetta er fyrsta línan, \(\dot x_1 = x_2\).` }, h: r`\(x_3 = z\), svo \(\dot x_3 = z' = x_4\).`, ut: r`\(\dot x_3 = x_4\).` },
          { q: r`Hver er talan í \(A\) í annarri línu, fyrsta dálki, með gefnum tölum?`, l: r`\(A_{21}\)`, a: -2 * k / m2, u: "1/s²", h: r`Önnur lína er \(y''\) og fyrsti dálkur er stuðullinn við \(x_1 = y\).`, ut: r`\(-\frac{2 \cdot ${k}}{${m2}} = ${nf(-2 * k / m2)}\).` },
          { q: r`Í hvaða línu í \(B\) stendur talan \(\frac{k}{m_2}\)?`, o: ["Línu 1", "Línu 2", "Línu 3", "Línu 4"], a: 1, h: r`\(u\) togar í \(m_2\). Hvaða lína lýsir hröðun \(m_2\)?`, ov: { 0: r`Lína 1 segir bara \(\dot x_1 = x_2\). Þar er enginn kraftur.`, 2: r`Lína 3 segir bara \(\dot x_3 = x_4\).`, 3: r`Lína 4 er hröðun \(m_1\), sem snertir ekki endann \(u\).` }, ut: r`\(\dot x_2 = y''\) og þar kemur \(\frac{k}{m_2}u\) fyrir.` },
          { q: r`Hvert er \(C\) ef úttakið er \(z\)?`, o: [r`\([\,0 \;\; 0 \;\; 1 \;\; 0\,]\)`, r`\([\,1 \;\; 0 \;\; 0 \;\; 0\,]\)`, r`\([\,0 \;\; 0 \;\; 0 \;\; 1\,]\)`], a: 0, h: r`Hvaða ástandsbreyta er \(z\)?`, ov: { 1: r`Þetta velur \(x_1 = y\).`, 2: r`Þetta velur hraðann \(z'\).` }, ut: r`\(z = x_3\).` }
        ],
        lok: r`\[ A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ -\frac{2k}{m_2} & -\frac{b}{m_2} & \frac{k}{m_2} & \frac{b}{m_2} \\ 0 & 0 & 0 & 1 \\ \frac{k}{m_1} & \frac{b}{m_1} & -\frac{2k}{m_1} & -\frac{b}{m_1} \end{bmatrix} \quad B = \begin{bmatrix} 0 \\ \frac{k}{m_2} \\ 0 \\ 0 \end{bmatrix} \] \[ C = \begin{bmatrix} 0 & 0 & 1 & 0 \end{bmatrix} \] Með leið 1 fæst í staðinn \[ \frac{Z}{U} = \frac{k(b\,s + k)}{(m_1 s^2 + b\,s + 2k)(m_2 s^2 + b\,s + 2k) - (b\,s + k)^2} \]` };
    } },
    { t: "spurn", q: r`Kerfi hefur þrjá massa sem allir geta hreyfst og eru tengdir saman og við vegg með gormum. Hversu margar ástandsbreytur þarf?`, o: ["6", "3", "9"], a: 0, ut: "Færsla og hraði fyrir hvern massa, 2 · 3 = 6. Ef breytan væri útilokuð í staðinn yrði ein jafna af 6. röð.", ov: { 1: "Færslurnar eru þrjár, en jafna Newtons inniheldur aðra afleiðu. Hvaða stærð þarf að bæta við fyrir hvern massa?", 2: "Hröðunin er ekki ástandsbreyta. Hún reiknast úr færslum og hröðum." } },
    { t: "aefing", minnis: r`<h3>Minnisblað</h3><p><b>Útiloka:</b> Laplace, einangra óþörfu breytuna, setja inn, losa brot, safna.</p><p><b>Ástandsform:</b></p>\[ \dot x = A x + B u,\quad y = C x \]<p>Breytur: færsla og hraði hvers massa. Einangraðu hröðunina.</p>`, gen: [
      { id: "ast", n: "Ástandsform", make() { const m = P([2, 4, 5, 10]), a = P([2, 5, 10, 20]), b = P([1, 3, 4, 6]), k = m * a, c = m * b; return { t: "Einn massi á ástandsformi", s: `Kerfinu \\(${m}\\,y'' + ${c}\\,y' + ${k}\\,y = F\\) er lýst með \\(x_1 = y\\) og \\(x_2 = y'\\). Finndu tölurnar í seinni línunni: \\[ \\dot x_2 = A_{21}\\,x_1 + A_{22}\\,x_2 + B_2\\,F \\]`, f: [{ l: r`\(A_{21}\)`, a: -a }, { l: r`\(A_{22}\)`, a: -b }, { l: r`\(B_2\)`, a: 1 / m }], h: [r`\(\dot x_2 = y''\). Einangraðu \(y''\) í jöfnunni.`, `Færðu \\(y'\\)- og \\(y\\)-liðina hægra megin og deildu öllu með ${m}.`], sol: [`\\(${m}\\,y'' = -${k}\\,y - ${c}\\,y' + F\\).`, `Deildu með ${m}: \\(y'' = -${a}\\,y ${sg(-b, "y'")} + ${nf(1 / m)}\\,F\\).`, `\\(A_{21} = -${a}\\), \\(A_{22} = -${b}\\) og \\(B_2 = ${nf(1 / m)}\\).`] }; } },
      { id: "util", n: "Útilokaðu X", make() { const a = R(1, 3), b = R(2, 5), c = R(1, 3), d = R(4, 7), e = R(1, 3); return { t: "Tvær jöfnur, ein aukabreyta", s: `Útilokaðu X og finndu G(s) = Y(s)/U(s): \\[ (${co(a, "s")} + ${b})\\,Y = X \\] \\[ (${co(c, "s")} + ${d})\\,X = U + ${co(e, "Y")} \\]`, f: [{ l: r`\(G(s) =\)`, uttr: `1/((${c}*s+${d})*(${a}*s+${b})-${e})`, vars: ["s"] }], h: ["X er þegar einangrað í fyrri jöfnunni. Settu það inn í þá seinni.", "Færðu Y-liðinn hægra megin yfir og taktu Y út fyrir sviga."], sol: [`\\((${co(c, "s")} + ${d})(${co(a, "s")} + ${b})\\,Y = U + ${co(e, "Y")}\\).`, `Dragðu \\(${co(e, "Y")}\\) frá báðum megin: \\([(${co(c, "s")} + ${d})(${co(a, "s")} + ${b}) - ${e}]\\,Y = U\\).`, `Margfaldaðu út: \\(${co(a * c, "s^2")} + ${co(b * c + a * d, "s")} + ${b * d} - ${e}\\).`, `\\(G(s) = \\frac{1}{${co(a * c, "s^2")} + ${co(b * c + a * d, "s")} + ${b * d - e}}\\).`] }; } },
      { id: "nefn", n: "Nefnari 5.3.5", make() { const m1 = R(1, 3), m2 = R(1, 3), k = P([10, 20]), c = R(1, 5); return { t: "Settu tölur í dæmi 5.3.5", s: `Notaðu \\[ (${co(m1, "s^2")} ${sg(c, "s")} + ${2 * k})\\,Z = ${k}\\,Y \\qquad (${co(m2, "s^2")} + ${2 * k})\\,Y = ${k}\\,Z + ${k}\\,U \\] Útilokaðu Y. Eftir margföldun með ${k} verður jafnan (nefnari)·Z = ${k * k}·U. Finndu stuðlana í nefnaranum.`, mynd: tveir("kc", "k"), f: [{ l: r`Við \(s^4\)`, a: m1 * m2 }, { l: r`Við \(s^3\)`, a: m2 * c }, { l: r`Við \(s^2\)`, a: 2 * k * (m1 + m2) }, { l: r`Við \(s\)`, a: 2 * k * c }, { l: "Fasti", a: 3 * k * k }], h: [`Nefnarinn er \\((${co(m1, "s^2")} ${sg(c, "s")} + ${2 * k})(${co(m2, "s^2")} + ${2 * k}) - ${k * k}\\).`, "Margfaldaðu hvern lið í fyrri sviganum með hvorum lið í þeim seinni og safnaðu eftir veldum á s."], sol: [`\\(s^4\\): \\(${m1} \\cdot ${m2} = ${m1 * m2}\\) og \\(s^3\\): \\(${c} \\cdot ${m2} = ${c * m2}\\).`, `\\(s^2\\): \\(${m1} \\cdot ${2 * k} + ${2 * k} \\cdot ${m2} = ${2 * k * (m1 + m2)}\\).`, `\\(s\\): \\(${c} \\cdot ${2 * k} = ${2 * k * c}\\).`, `Fasti: \\(${2 * k} \\cdot ${2 * k} - ${k * k} = ${3 * k * k}\\).`] }; } }
    ] }
  ]
};

TK.kafli({
  id: "gormar", hluti: "li", n: "Gormar og massar", stutt: "Frá mynd af gormi, dempara og massa að diffurjöfnu og yfirfærslufalli.",
  formulur: [
    { n: "Gormkraftur", tex: r`F = k\,x`, ut: "k er gormstuðull í N/m. Krafturinn vinnur gegn færslunni." },
    { n: "Dempunarkraftur", tex: r`F = c\,x' = c\,v`, ut: "c er dempunarstuðull í N·s/m. Krafturinn vinnur gegn hraðanum. Núningur og loftmótstaða eru eins." },
    { n: "Massi, gormur og dempari", tex: r`m\,y'' + c\,y' + k\,y = f(t)`, ut: "Newton: summa krafta er massi sinnum hröðun." },
    { n: "Kraftur á mig úr gormi eða dempara", tex: r`k(\text{hinn} - \text{ég}), \quad c(\text{hinn}' - \text{ég}')`, ut: "Gildir alltaf þegar allar færslur eru mældar í sömu stefnu. Veggur: hinn = 0." },
    { n: "Raðtenging gorma", tex: r`\frac{1}{k_{eq}} = \frac{1}{k_1} + \frac{1}{k_2}, \quad k_{eq} = \frac{k_1 k_2}{k_1 + k_2}`, ut: "Sami kraftur, færslurnar leggjast saman. Demparar eins." },
    { n: "Hliðtenging gorma", tex: r`k_{eq} = k_1 + k_2`, ut: "Sama færsla, kraftarnir leggjast saman. Demparar eins." },
    { n: "Teygja í hvíldarstöðu", tex: r`\delta = \frac{m g}{k}`, ut: "Ef y er mælt frá hvíldarstöðu dettur þyngdin út úr jöfnunni." },
    { n: "Án gorms", tex: r`m\,v' + c\,v = F, \quad v_\infty = \frac{F}{c}, \quad \tau = \frac{m}{c}`, ut: "Bíll í mótvindi eða sleði með núningi." },
    { n: "Án massa", tex: r`c\,y' + k\,y = F, \quad \tau = \frac{c}{k}`, ut: "Summa krafta er núll á hverju augnabliki." },
    { n: "Inntak er færsla á gormenda", tex: r`m\,y'' + c\,y' + k\,y = k\,u, \quad G(s) = \frac{k}{m s^2 + c s + k}`, ut: "Dæmi 5.3.3 og próf haustið 2026." },
    { n: "Náttúruleg tíðni og dempunarhlutfall", tex: r`\omega_n = \sqrt{\frac{k}{m}}, \quad \xi = \frac{c}{2\sqrt{m k}}`, ut: "Úr samanburði við staðlaða formið. Sveifla ef ξ er minna en 1." },
    { n: "Orka og afl", tex: r`E = \tfrac12 k x^2, \quad E = \tfrac12 m v^2, \quad P = c v^2`, ut: "Gormur og massi geyma orku, dempari tapar henni." },
    { n: "Ástandsform fyrir einn massa", tex: r`A = \begin{bmatrix} 0 & 1 \\ -\frac{k}{m} & -\frac{c}{m} \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ \frac{1}{m} \end{bmatrix}`, ut: "Ástandsbreytur eru færsla og hraði." }
  ],
  lexiur: [L1, L2, L3, L4, L5, L6, L7, L8]
});
})();
