// «Decir gracias cuesta millones» · escenas. Todo se cuadra con el segundo en que la voz dice cada palabra.
let C = {}, FIN = 0, SFX = [];
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ]/g, '');

window.init = async function (D) {
  await document.fonts.load('700 60px Inter'); await document.fonts.load('italic 400 60px "Instrument Serif"'); await document.fonts.load('600 26px "JetBrains Mono"'); await document.fonts.ready;
  const q = (p, pal, n = 0) => { const w = D.palabras.filter(x => x.pantalla === p && norm(x.texto) === pal)[n]; if (!w) throw new Error(`No encuentro «${pal}» #${n} en la pantalla ${p}`); return w.inicio; };
  C = {
    favor: q(0, 'por'), gracias: q(0, 'gracias'), chatgpt: q(0, 'chatgpt'), cuesta: q(0, 'cuesta'), decenas: q(0, 'decenas'), dolares: q(0, 'dolares'), nodigo: q(0, 'no'), sam: q(0, 'sam'), director: q(0, 'director'),
    s2: q(1, 'y'), dos: q(1, 'dos'),
    s3: q(2, 'porque'), nolee: q(2, 'no'), pedacitos: q(2, 'pedacitos'), cada: q(2, 'cada'), pone: q(2, 'pone'), compus: q(2, 'computadoras'), luz: q(2, 'gastan'),
    s4: q(3, 'un'), mensaje: q(3, 'mensaje'), horno: q(3, 'horno'), segundo: q(3, 'segundo'), suena: q(3, 'suena'), pero: q(3, 'pero'), dosmil: q(3, 'dos'), millones: q(3, 'millones'), mensajes: q(3, 'mensajes'),
    s5: q(4, 'y'), cuanto: q(4, 'cuanto'), dinero: q(4, 'dinero'), bien: q(4, 'bien'), gastado: q(4, 'gastado'), nunca: q(4, 'nunca'), se: q(4, 'se'), sabe: q(4, 'sabe'),
    s6: q(5, 'y'), nadie: q(5, 'nadie'), caro1: q(5, 'lo', 1), gracias5: q(5, 'gracias'), caro2: q(5, 'lo', 2), equipo: q(5, 'equipo'), hazme: q(5, 'hazme'), post: q(5, 'post'), sale: q(5, 'sale'), generico: q(5, 'generico'), vuelven: q(5, 'vuelven'), cinco: q(5, 'cinco'),
    s7: q(6, 'no'), contenido: q(6, 'contenido'), clientes: q(6, 'clientes'), negocio: q(6, 'negocio'), cada7: q(6, 'cada'), tiempo: q(6, 'tiempo'), nadie7: q(6, 'nadie'), regresa: q(6, 'regresa'),
    s8: q(7, 'ser'), amable: q(7, 'amable'), con: q(7, 'con'), ia: q(7, 'ia'), nosale: q(7, 'no', 0), caro8: q(7, 'caro'), nosaber: q(7, 'no', 1), pedirle: q(7, 'pedirle'), si: q(7, 'si'),
    s9: q(8, 'asi'), gracias9: q(8, 'gracias'), ysi: q(8, 'y'), usar: q(8, 'usar'), negocio9: q(8, 'negocio'), sigueme: q(8, 'sigueme'),
  };
  FIN = D.palabras.at(-1).fin + 1.1;
  C.blanco1 = C.pedacitos - .08; C.negro1 = C.pone - .05; C.blanco2 = C.caro1 - .12; C.negro2 = C.s8 - .1;
  C.vueltas = [0, 1, 2, 3].map(i => lerp(C.vuelven + .12, C.cinco + .3, i / 3));
  // efectos de sonido: [nombre, segundo, volumen]
  SFX = [
    ['pop', 0, .5], ['pop', C.favor - .06, .55], ['pop', C.chatgpt - .05, .4], ['contador', C.cuesta, .5], ['golpe', C.dolares + .25, .55], ['tic', C.sam - .05, .45], ['tic', C.director, .3],
    ['whoosh', C.s2 - .12, .4], ['tic', C.dos, .4],
    ['flash', C.blanco1 - .08, .5], ['pop', C.pedacitos + .08, .45], ['pop', C.pedacitos + .2, .4], ['pop', C.pedacitos + .32, .35],
    ['caida', C.cada, .45], ['flash', C.negro1 - .08, .45], ['encendido', C.compus - .1, .5], ['zumbido', C.luz - .05, .5],
    ['whoosh', C.s4 - .1, .4], ['pop', C.mensaje - .05, .4], ['horno', C.horno - .1, .5], ['tictac', C.segundo, .5], ['campana', C.suena - .12, .4], ['whoosh', C.suena + .1, .35],
    ['subida', C.pero, .5], ['contador', C.dosmil, .5], ['golpe', C.millones + .3, .55], ['tic', C.mensajes, .35],
    ['whoosh', C.s5 - .1, .4], ['teclear', C.s5 + .5, .35], ['pop', C.dinero - .05, .4], ['ojo', C.nunca - .08, .5],
    ['subida', C.nadie - .1, .45], ['flash', C.blanco2 - .1, .55], ['pop', C.caro1 + .15, .4], ['tachar', C.gracias5 + .05, .5],
    ['pop', C.equipo - .1, .4], ['teclear', C.hazme - .05, .45], ['papel', C.sale - .05, .5], ['sello', C.generico + .2, .5],
    ...C.vueltas.map((v, i) => ['vuelta', v - .08, .4 + i * .05]), ['golpe', C.cinco + .32, .5],
    ['whoosh', C.s7 - .1, .4], ['pop', C.contenido - .05, .4], ['pop', C.clientes - .05, .4], ['pop', C.negocio - .05, .4], ['tictac', C.cada7, .5], ['apagado', C.regresa + .1, .45],
    ['flash', C.negro2 - .1, .5], ['pop', C.amable - .08, .4], ...[0, 1, 2, 3, 4].map(i => ['sello', lerp(C.nosaber - .05, C.si - .05, i / 4) + .12, .4]), ['golpe_grave', C.si + .1, .6],
    ['whoosh', C.s9 - .1, .4], ['pop', C.gracias9 - .08, .5], ['tic', C.negocio9 - .1, .35], ['pop', C.sigueme - .08, .5], ['clic', C.sigueme + .5, .55],
  ].filter(x => x[1] >= 0 && x[1] < FIN).sort((a, b) => a[1] - b[1]);
  return { dur: FIN, sfx: SFX, cues: C };
};

// ---------- piezas ----------
const ap = (t, t0, d = .28) => eo(pr(t, t0, t0 + d));           // aparece
const sal = (t, t0, d = .22) => 1 - eio(pr(t, t0, t0 + d));      // se va
const palabra = (s, x, y, t, t0, o = {}) => { const k = ap(t, t0, .22); T(s, x, y + (1 - k) * 16, { ...o, a: (o.a ?? 1) * k }); };

function tienda(x, y, k, a) { // iconito de negocio: toldo, puerta y ventana
  if (a <= 0.003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.rect(-110, -40, 220, 150); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-130, -40); ctx.lineTo(-110, -100); ctx.lineTo(110, -100); ctx.lineTo(130, -40); ctx.closePath(); ctx.stroke();
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-104 + i * 52, -40, 26, 0, Math.PI); ctx.stroke(); }
  ctx.beginPath(); ctx.rect(-80, 20, 60, 90); ctx.stroke(); ctx.beginPath(); ctx.rect(10, 20, 70, 50); ctx.stroke(); ctx.restore();
}
function persona(x, y, k, a) { if (a <= 0.003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -28, 20, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 44, 40, Math.PI, 0); ctx.stroke(); ctx.restore(); }
function tarjeta(x, y, k, a, lleno = 1, rot = 0, sello = 0) { // publicación genérica
  if (a <= 0.003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  rr(-220, -250, 440, 500, 28); ctx.fillStyle = bg(a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
  const p = lleno; if (p > 0) { rr(-180, -210, 360 * Math.min(1, p * 3), 210, 14); ctx.fillStyle = fg(a * .13); ctx.fill(); }
  for (let i = 0; i < 4; i++) { const q = clamp(p * 5 - 1.4 - i * .7); if (q > 0) { rr(-180, 36 + i * 46, [340, 300, 330, 200][i] * q, 18, 9); ctx.fillStyle = fg(a * .22); ctx.fill(); } }
  if (sello > 0) { ctx.rotate(-.14); const s = 1 + (1 - sello) * .6; ctx.scale(s, s); rr(-150, -40, 300, 80, 12); ctx.fillStyle = bg(a * sello); ctx.fill(); ctx.strokeStyle = fg(a * sello); ctx.lineWidth = 4; ctx.stroke(); T('GENÉRICO', 2, 2, { f: 'mono', z: 40, w: 700, ls: 6, a: a * sello }); }
  ctx.restore();
}
function horno(x, y, k, a, luz, traz = 1) {
  if (a <= 0.003 || k <= 0.003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round';
  const L = 1880; ctx.setLineDash([L * traz, L]); rr(-240, -210, 480, 420, 34); ctx.stroke(); ctx.setLineDash([]);
  const b = clamp(traz * 2 - 1); if (b > 0) {
    linea(-240, -130, 240, -130, a * b, 3); for (let i = 0; i < 3; i++) aro(-150 + i * 70, -170, 16, a * b, 3);
    rr(-180, -86, 360, 230, 18); if (luz > 0) { const g = ctx.createRadialGradient(0, 40, 10, 0, 40, 240); g.addColorStop(0, fg(luz)); g.addColorStop(1, fg(luz * .18)); ctx.fillStyle = g; ctx.fill(); } ctx.strokeStyle = fg(a * b); ctx.stroke();
    linea(-120, 172, 120, 172, a * b, 6);
  } ctx.restore();
}
function ojo(x, y, k, abre, a, mira = 0) {
  if (a <= 0.003 || k <= 0.003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.lineJoin = 'round';
  const h = 62 * abre; ctx.beginPath(); ctx.moveTo(-130, 0); ctx.quadraticCurveTo(0, -h * 2, 130, 0); ctx.quadraticCurveTo(0, h * 2, -130, 0); ctx.closePath(); ctx.stroke();
  if (abre > .3) { ctx.save(); ctx.clip(); disco(mira * 26, 0, 46, a); disco(mira * 26 + 12, -12, 13, 1, bg(a)); ctx.restore(); aro(0, 0, 150, a * .25 * abre, 2); }
  ctx.restore();
}

// ---------- escenas ----------
function s1(t) { // gancho + «¿dos palabras?» + pedacitos (hasta que caen)
  if (t > C.negro1 + .05) return;
  const hud = sal(t, C.s2 - .2, .35), zz = eio(pr(t, C.s2 - .15, C.dos + .5)), z = 1 + .5 * zz - .12 * eio(pr(t, C.pedacitos, C.cada)), cy = lerp(960, 920, zz);
  ctx.save(); ctx.translate(540 + Math.sin(t * .7) * 5, 960 + Math.cos(t * .5) * 6); ctx.scale(z, z); ctx.translate(-540, -cy);
  // nodo ChatGPT y cables
  const an = ap(t, C.chatgpt - .08, .3) * hud;
  if (an > 0) {
    linea(540, 500, 540, 740, an * .5, 2, [3, 12]);
    for (let i = 0; i < 4; i++) { const u = ((t * .9 + i * .25) % 1); disco(540, lerp(740, 500, u), 5, an * (1 - Math.abs(u - .5) * 1.6)); }
    aro(540, 430, 70 * back(pr(t, C.chatgpt - .08, C.chatgpt + .3)), an, 3); aro(540, 430, 96 + Math.sin(t * 3) * 5, an * .3, 2); disco(540, 430, 9 + Math.sin(t * 6) * 2, an);
    etiqueta('CHATGPT', 540, 300, { a: an });
  }
  // «Sam Altman»
  const as = ap(t, C.sam - .06, .25) * hud;
  if (as > 0) { linea(612, 412, lerp(612, 742, as), lerp(412, 372, as), as * .7, 2); etiqueta('SAM ALTMAN', 742, 372, { a: as, al: 'left', solida: true }); T('DIRECTOR DE OPENAI', 764, 428, { f: 'mono', z: 22, w: 500, ls: 3, al: 'left', a: ap(t, C.director, .25) * hud * .75 }); }
  // contador de dinero
  const ac = ap(t, C.cuesta - .05, .2) * hud;
  if (ac > 0) {
    const v = 10000000 * eoe(pr(t, C.cuesta, C.dolares + .25)), fin = pr(t, C.dolares + .25, C.dolares + .45), baja = lerp(1, .45, eio(pr(t, C.nodigo, C.nodigo + .4)));
    const s = 1 + .08 * Math.sin(fin * Math.PI);
    ctx.save(); ctx.translate(540, 1330); ctx.scale(s, s); T((fin > 0 ? '+$' : '$') + miles(v), 0, 0, { z: 118, w: 800, a: ac * baja }); ctx.restore();
    etiqueta('DECENAS DE MILLONES · USD', 540, 1222, { a: ap(t, C.decenas, .25) * hud * baja });
    // torres de billetes que crecen con el contador
    const P = camara({ yaw: -.5 + Math.sin(t * .4) * .08, pitch: .42, dist: 15, tx: 0, ty: 0, tz: 1, f: 1500, cy: 1740 }), cr = eoe(pr(t, C.cuesta, C.dolares + .3));
    for (let j = 3; j >= 0; j--) for (let i = -4; i <= 4; i++) {
      const hh = (.5 + hash(i + 9, j, 2) * 2.3) * clamp(cr * 1.5 - hash(i + 9, j, 4) * .5), x = i * 1.25, z = j * 1.15; if (hh <= 0.02) continue;
      const v = caja(P, x, 0, z, .5, hh, .26, { a: ac * baja, tono: .5, lw: 1.8 }); if (!v) continue;
      for (let k = 1; k < hh / .2; k++) linea3(P, [x - .5, k * .2, z - .26], [x + .5, k * .2, z - .26], ac * baja * .35, 1.2);
      const top = P(x, hh, z - .26); if (hash(i + 9, j, Math.floor(t * 10)) > .8 && cr < .98) disco(top.x, top.y - 14, 4, ac);
    }
  }
  // las dos pastillas (y luego sus pedacitos)
  const tok = pr(t, C.blanco1, C.blanco1 + .01), ptk = back(pr(t, C.pedacitos, C.pedacitos + .4));
  if (!tok) {
    const k1 = back(pr(t, C.favor - .08, C.favor + .22)), pul = 1 + .05 * Math.sin(pr(t, C.gracias - .05, C.gracias + .3) * Math.PI), tach = eio(pr(t, C.nolee, C.nolee + .35));
    pastilla('por favor', 540, 820, { k: k1, a: k1, brillo: .25, z: 84, alto: 156, px: 56 });
    pastilla('gracias', 540, 1010, { k: pul, brillo: .35 + .2 * Math.sin(t * 2.4) + (t < .5 ? .3 : 0), z: 84, alto: 156, px: 56 });
    aro(540, 1010, 290 + ((t * 70) % 160), .22 * (1 - ((t * 70) % 160) / 160) * hud, 2);
    const ad = ap(t, C.dos - .05, .2) * sal(t, C.nolee, .3);
    if (ad > 0) { for (const [n, y] of [['1', 820], ['2', 1010]]) { aro(222, y, 30, ad, 2); T(n, 222, y + 2, { f: 'mono', z: 28, w: 600, a: ad }); } }
    if (tach > 0) { linea(300, 820, lerp(300, 780, tach), 820, .9, 5); linea(330, 1010, lerp(330, 750, tach), 1010, .9, 5); }
  } else {
    etiqueta('• 01 · PEDACITOS (TOKENS)', 540, 560, { a: ap(t, C.pedacitos, .3) * sal(t, C.pone - .35, .25), marco: false });
    const filas = [[['por', 2197], [' fa', 813], ['vor', 4937]], [['gra', 1640], ['cias', 9038]]];
    let n = 0;
    filas.forEach((f, r) => {
      const y0 = 820 + r * 190, ws = f.map(([s]) => ancho(s.trim(), { z: 84, w: 600 }) + 96), hueco = 26 * ptk, tot = ws.reduce((a, b) => a + b, 0) + hueco * (f.length - 1);
      let x = 540 - tot / 2;
      f.forEach(([s, id], i) => {
        const tc = C.cada + n * .11, d = Math.max(0, t - tc), y = y0 + 2600 * d * d, cx = x + ws[i] / 2;
        if (d > 0) linea(cx, y0 - 50, cx, y - 70, .25 * clamp(1 - d * 1.5), 2);
        pastilla(s.trim(), cx, y, { px: 48, a: 1, lw: 3, z: 84, alto: 156 }); T(String(id), cx, y + 112, { f: 'mono', z: 24, w: 500, a: ap(t, C.pedacitos + .25 + n * .07, .2) * (d > 0 ? 0 : 1) * .7 });
        x += ws[i] + hueco; n++;
      });
    });
  }
  ctx.restore();
}

const RACKS = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) RACKS.push({ x: (i - 2) * 1.5, z: j * 1.9, i, j, h: hash(i, j, 5) });
function s3(t) { // centro de datos en 3D
  if (t < C.negro1 || t > C.mensaje + .5) return;
  const a = ap(t, C.negro1, .2) * sal(t, C.mensaje - .05, .4), zo = eio(pr(t, C.s4 - .15, C.s4 + .75));
  const P = camara({ yaw: Math.sin(t * .5) * .12 + lerp(-.25, .1, pr(t, C.negro1, C.s4)), pitch: lerp(.5, .32, zo), dist: lerp(lerp(13.5, 10.5, eo(pr(t, C.negro1, C.s4))), 4.6, zo), tx: 0, ty: lerp(.6, 1, zo), tz: lerp(3.4, 3.8, zo), f: 1500, cy: lerp(1120, 1000, zo) });
  // piso
  for (let i = -6; i <= 6; i++) { const p0 = P(i * 1.5, 0, -2.5), p1 = P(i * 1.5, 0, 12); if (p0 && p1) linea(p0.x, p0.y, p1.x, p1.y, a * .1, 1.5); }
  for (let j = -1; j <= 7; j++) { const p0 = P(-9, 0, j * 1.9), p1 = P(9, 0, j * 1.9); if (p0 && p1) linea(p0.x, p0.y, p1.x, p1.y, a * .1, 1.5); }
  const pulso = pr(t, C.luz - .05, C.luz + .9);
  if (pulso > 0 && pulso < 1) { ctx.save(); ctx.strokeStyle = fg(a * (1 - pulso) * .8); ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 48; k++) { const an = k / 48 * 6.2832, p = P(Math.cos(an) * pulso * 9, 0.02, 3.8 + Math.sin(an) * pulso * 9); if (p) k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.stroke(); ctx.restore(); }
  const orden = RACKS.slice().sort((p, q) => q.z - p.z);
  for (const r of orden) {
    const centro = r.i === 2 && r.j === 2, on = eo(pr(t, C.compus - .1 + r.h * .7, C.compus + .15 + r.h * .7)), fuerte = .55 + .45 * Math.sin(t * 9 + r.h * 30) * pr(t, C.luz, C.luz + .2);
    const al = a * (centro ? 1 : 1 - zo * .85), w = .46, d = .46, hh = 2;
    const v = [[-w, 0, -d], [w, 0, -d], [w, 0, d], [-w, 0, d], [-w, hh, -d], [w, hh, -d], [w, hh, d], [-w, hh, d]].map(([x, y, z]) => P(r.x + x, y, r.z + z));
    if (v.some(p => !p)) continue;
    const caras = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].map(f => ({ f, z: f.reduce((s, i) => s + v[i].z, 0) })).sort((p, q) => q.z - p.z);
    ctx.save(); ctx.lineWidth = 1.6 + on; ctx.lineJoin = 'round';
    for (const { f } of caras) { ctx.beginPath(); f.forEach((i, n) => n ? ctx.lineTo(v[i].x, v[i].y) : ctx.moveTo(v[i].x, v[i].y)); ctx.closePath(); ctx.fillStyle = `rgba(${Math.round(on * 16)},${Math.round(on * 16)},${Math.round(on * 16)},${al})`; ctx.fill(); ctx.strokeStyle = fg(al * (.3 + .55 * on)); ctx.stroke(); }
    ctx.restore();
    for (let k = 1; k < 8; k++) { const p0 = P(r.x - w, k * .25, r.z - d), p1 = P(r.x + w, k * .25, r.z - d); linea(p0.x, p0.y, p1.x, p1.y, al * on * .45 * (hash(r.i * 7 + r.j, k, Math.floor(t * 7)) > .35 ? fuerte : .2), 2.2); const l = P(r.x - w + .1, k * .25 + .05, r.z - d); disco(l.x, l.y, l.s * .02, al * on * (hash(r.i, r.j + k, Math.floor(t * 5)) > .5 ? 1 : .2)); }
  }
  // pedacitos que caen del cielo a los racks
  for (let k = 0; k < 5; k++) { const r = RACKS[[12, 6, 18, 8, 16][k]], u = pr(t, C.negro1 + k * .14, C.negro1 + .75 + k * .14); if (u > 0 && u < 1) { const p = P(r.x, lerp(9, 2, ei(u)), r.z), q = P(r.x, lerp(9, 2, ei(u)) + 1.2, r.z); if (p && q) { linea(q.x, q.y, p.x, p.y, a * .5, 2); disco(p.x, p.y, 7, a); } } }
  etiqueta('CENTRO DE DATOS', 540, 420, { a: ap(t, C.compus - .1, .3) * sal(t, C.s4 - .1, .25) });
  const kw = ap(t, C.luz - .05, .25) * sal(t, C.s4 - .1, .25); if (kw > 0) { T('▲ ' + miles(lerp(120, 4800, eo(pr(t, C.luz, C.s4)))) + ' kWh', 540, 1560, { f: 'mono', z: 44, w: 600, ls: 3, a: kw }); }
  // un solo mensaje: sale del rack del centro y sube al centro de la pantalla
  const um = pr(t, C.s4 + .15, C.mensaje + .15); if (um > 0) { const p = P(0, 2, 3.8); disco(lerp(p.x, 540, eio(um)), lerp(p.y, 960, eio(um)), lerp(7, 15, um), 1); }
}

function s4(t) { // horno 3D de un segundo → el planeta mandando 2,500 millones de mensajes
  if (t < C.mensaje + .1 || t > C.s5 + .8) return;
  const col = eio(pr(t, C.suena - .05, C.suena + .5));
  if (t < C.pero + .3) {
    const k0 = eio(pr(t, C.horno - .25, C.horno + .25)), k = Math.max(.012, k0 * (1 - col * .985));
    const on = t >= C.segundo && t < C.suena - .08, luz = on ? .8 + .2 * Math.sin(t * 30) : (t > C.segundo ? sal(t, C.suena - .08, .18) * .8 : 0), prend = pr(t, C.segundo, C.suena - .08);
    const P = camara({ yaw: -.55 + .3 * Math.sin((t - C.horno) * 1.1), pitch: .2, dist: 7.6 / k, tx: 0, ty: 1.05, tz: 0, f: 1500, cy: 960 });
    if (k0 < .15) disco(540, 960, 15 * (1 - k0 * 6), 1);
    if (k > .05) {
      if (luz > 0) { const c0 = P(0, .85, -1.02), g = ctx.createRadialGradient(c0.x, c0.y, 10, c0.x, c0.y, 520 * k); g.addColorStop(0, fg(luz * .5)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
      caja(P, 0, 0, 0, 1.3, 2.1, 1, { tono: .35, lw: 3 });
      const z = -1.005;
      poli3(P, [[-1.02, .3, z], [1.02, .3, z], [1.02, 1.4, z], [-1.02, 1.4, z]], { relleno: fg(.06 + luz * .9), lw: 2.5 });       // ventana
      for (let i = 0; i < 4; i++) linea3(P, [-.8, .52 + i * .22, z], [.8, .52 + i * .22, z], (INV ? .3 : .25) * (1 - luz), 1.5);              // parrillas
      linea3(P, [-1.3, 1.62, z], [1.3, 1.62, z], .8, 2); linea3(P, [-.85, 1.5, z - .08], [.85, 1.5, z - .08], 1, 5);                          // tablero y jaladera
      for (let i = 0; i < 4; i++) { const q = P(-.9 + i * .42, 1.86, z); if (q) aro(q.x, q.y, q.s * .1, 1, 2.5); }
      const q = P(.85, 1.86, z); if (q) disco(q.x, q.y, q.s * .06, on ? 1 : .3);
    } else disco(540, 960, 7, 1);
    if (prend > 0 && col < .2) aro(540, 960, 430, .9 * (1 - col * 5), 5, -Math.PI / 2, -Math.PI / 2 + prend * 6.2832);
    aro(540, 960, 430, .14 * k0 * (1 - col), 2);
    etiqueta('1 MENSAJE', 540, 440, { a: ap(t, C.mensaje, .25) * (1 - col) });
    const a2 = ap(t, C.segundo - .05, .2) * (1 - col * 2);
    T('1 s', 540, 1500, { z: 150, w: 800, a: a2 }); etiqueta('0.34 Wh', 540, 1620, { a: a2 });
  }
  // el planeta: cada punto es alguien mandando un mensaje
  const u = eio(pr(t, C.pero - .05, C.dosmil + .2)); if (u <= 0) return;
  const fuera = sal(t, C.s5 - .05, .55), R = 400 * u * lerp(.5, 1, fuera), cx = 540, cy = lerp(960, 1190, u), giro = t * .45, cg = Math.cos(giro), sg = Math.sin(giro), ci = Math.cos(.38), si = Math.sin(.38), paso = Math.floor(t * 7), frac = t * 7 - paso;
  aro(cx, cy, R, .25 * fuera, 2);
  ESFERA.forEach(([x0, y0, z0], i) => {
    const x = x0 * cg - z0 * sg, z1 = x0 * sg + z0 * cg, y = y0 * ci - z1 * si, z = y0 * si + z1 * ci, frente = z < 0;
    const px = cx + x * R, py = cy - y * R, manda = hash(i, 7, paso) > lerp(.97, .86, pr(t, C.dosmil, C.mensajes));
    disco(px, py, frente ? 3.2 : 2, (frente ? .85 : .16) * fuera);
    if (manda && frente) { const l0 = 1 + frac * .12, l1 = 1 + frac * .45; linea(cx + x * R * l0, cy - y * R * l0, cx + x * R * l1, cy - y * R * l1, (1 - frac) * fuera * .9, 2); disco(px, py, 6, (1 - frac) * fuera); }
  });
  const an = ap(t, C.dosmil - .08, .25) * sal(t, C.s5 - .1, .3);
  if (an > 0) {
    const fin = pr(t, C.millones + .3, C.millones + .5), s = 1 + .07 * Math.sin(fin * Math.PI);
    ctx.save(); ctx.translate(540, 520); ctx.scale(s, s); T(miles(2500000000 * eoe(pr(t, C.dosmil, C.millones + .3))), 0, 0, { z: 124, w: 800, a: an }); ctx.restore();
    etiqueta('MENSAJES AL DÍA', 540, 640, { a: ap(t, C.mensajes - .05, .25) * an });
  }
}

function s5(t) { // la respuesta de Altman y el ojo
  if (t < C.s5 - .05 || t > C.blanco2 + .05) return;
  const a = ap(t, C.s5 + .15, .35), entra = eio(pr(t, C.nadie - .15, C.blanco2)), fuera = sal(t, C.s6 - .05, .5);
  // burbuja
  ctx.save(); ctx.translate(540 + Math.sin(t * .8) * 6, 1010 + Math.cos(t * .6) * 5 + (1 - fuera) * 120); const k = lerp(.86, 1, a); ctx.scale(k, k);
  const L = 2700, traz = eio(pr(t, C.s5 + .1, C.s5 + .7));
  ctx.strokeStyle = fg(a * fuera); ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.setLineDash([L * traz, L]); rr(-430, -230, 860, 460, 70); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(-300, 228); ctx.lineTo(-330, 318); ctx.lineTo(-220, 228); ctx.stroke(); ctx.fillStyle = bg(1); ctx.fillRect(-296, 222, 72, 10);
  const pens = sal(t, C.dinero - .15, .15) * ap(t, C.s5 + .5, .2) * fuera;
  for (let i = 0; i < 3; i++) disco(-70 + i * 70, Math.sin(t * 9 - i * .9) * 14, 15, pens * (.5 + .5 * Math.sin(t * 9 - i * .9) ** 2));
  const o = { f: 'serif', z: 104, a: fuera };
  let x = -ancho('Dinero bien gastado.', o) / 2; for (const [s, tc] of [['Dinero ', C.dinero], ['bien ', C.bien], ['gastado.', C.gastado]]) { palabra(s, x, -60, t, tc - .04, { ...o, al: 'left' }); x += ancho(s, o); }
  x = -ancho('Nunca se sabe.', o) / 2; for (const [s, tc] of [['Nunca ', C.nunca], ['se ', C.se], ['sabe.', C.sabe]]) { palabra(s, x, 70, t, tc - .04, { ...o, al: 'left' }); x += ancho(s, o); }
  ctx.restore();
  etiqueta('SAM ALTMAN · ABRIL DE 2025', 540, 700 + (1 - fuera) * 80, { a: ap(t, C.s5 + .5, .3) * fuera });
  // el ojo: se abre con «nunca se sabe» y luego la cámara se mete en la pupila
  const ao = ap(t, C.nunca - .1, .2); if (ao > 0) {
    const abre = back(pr(t, C.nunca - .1, C.nunca + .3)) * (1 - .9 * Math.sin(pr(t, C.sabe + .25, C.sabe + .45) * Math.PI));
    const y = lerp(470, 960, entra), ko = lerp(1, 1.5, eio(pr(t, C.s6 - .05, C.nadie)));
    ojo(540, y, ko, abre, ao * (1 - pr(entra, .25, .6)), Math.sin(t * 2.2) * (1 - entra));
    if (entra > 0) disco(540, y, 46 * ko * (1 + Math.pow(entra, 2.2) * 60), 1);
  }
}

function s6(t) { // lo caro: la vuelta de «hazme un post»
  if (t < C.blanco2 || t > C.negro2 + .05) return;
  const s7 = eio(pr(t, C.s7 - .1, C.s7 + .5)), fuera = 1 - s7;
  etiqueta(t < C.s7 ? '• 02 · LO CARO' : '• 03 · NO IMPORTA SI ES PARA…', 540, 330, { a: ap(t, C.caro1, .3), marco: false });
  // «gracias» tachado
  const ag = ap(t, C.caro1 + .12, .22), sube = eio(pr(t, C.caro2 - .1, C.caro2 + .4)), tach = eio(pr(t, C.gracias5, C.gracias5 + .28));
  ctx.save(); ctx.translate(lerp(540, 540, sube), lerp(900, 470, sube)); const kg = back(ag) * lerp(1.25, .62, sube); ctx.scale(kg, kg);
  pastilla('gracias', 0, 0, { a: ag * lerp(1, .38, sube) * fuera }); if (tach > 0) linea(-190, 0, lerp(-190, 190, tach), 0, lerp(1, .5, sube) * fuera, 6); ctx.restore();
  // equipo → petición → publicación → otra vez
  const ae = ap(t, C.equipo - .12, .25) * fuera;
  for (let i = 0; i < 3; i++) persona(430 + i * 110, 660 - (1 - back(pr(t, C.equipo - .12 + i * .07, C.equipo + .15 + i * .07))) * 30, .8, ae);
  etiqueta('TU EQUIPO', 540, 745, { a: ae, z: 22 });
  const ah = ap(t, C.hazme - .1, .2) * fuera, txt = 'hazme un post', nl = Math.round(txt.length * pr(t, C.hazme - .05, C.post + .2));
  if (ah > 0) { linea(540, 780, 540, lerp(780, 812, ah), ah * .5, 2); pastilla(txt.slice(0, nl) + (nl < txt.length && Math.floor(t * 6) % 2 ? '|' : ''), 540, 880, { a: ah, z: 58, alto: 116, lw: 3 }); }
  const as = ap(t, C.sale - .08, .22); if (as > 0) {
    linea(540, 944, 540, lerp(944, 1000, as), as * .5 * fuera, 2); ctx.save(); ctx.strokeStyle = fg(as * .5 * fuera); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(528, 988); ctx.lineTo(540, 1002); ctx.lineTo(552, 988); ctx.stroke(); ctx.restore();
    const n = 1 + C.vueltas.filter(v => t >= v).length, ult = n > 1 ? C.vueltas[n - 2] : C.sale - .08;
    // en la escena 7 las 5 publicaciones se reparten en tres montones
    const destinos = [[215, 1005], [215, 1005], [540, 1005], [865, 1005], [865, 1005]];
    for (let i = 0; i < n; i++) {
      const actual = i === n - 1, viejo = n - 1 - i, kin = actual ? back(pr(t, ult, ult + .3)) : 1, corre = actual ? 0 : eo(pr(t, C.vueltas[i], C.vueltas[i] + .3));
      let x = 540 - (actual ? 0 : (18 + viejo * 16) * corre) - (actual ? 0 : 0), y = 1290 - (actual ? 0 : viejo * 10 * corre), rot = actual ? 0 : -(.03 + viejo * .025) * corre, k = .86 * kin;
      x = lerp(x, destinos[i][0] + (i % 2) * 26, s7); y = lerp(y, destinos[i][1] + (i % 2) * 22, s7); k = lerp(k, .36, s7); rot = lerp(rot, (i % 2 ? .06 : -.04), s7);
      tarjeta(x, y, k, as, actual ? pr(t, ult + .05, ult + .55) : 1, rot, i === 0 || !actual ? ap(t, i === 0 ? C.generico + .2 : C.vueltas[i - 1] + .25, .18) : ap(t, ult + .32, .18));
    }
    // la flecha de «otra vez»
    const av = ap(t, C.vuelven - .1, .3) * fuera; if (av > 0) {
      const gira = C.vueltas.reduce((s, v) => s + eio(pr(t, v - .1, v + .3)), 0);
      ctx.save(); ctx.strokeStyle = fg(av * .9); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(770, 1290); ctx.bezierCurveTo(1010, 1290, 1010, 880, 800, 880); ctx.stroke(); ctx.beginPath(); ctx.moveTo(826, 860); ctx.lineTo(800, 880); ctx.lineTo(826, 900); ctx.stroke(); ctx.restore();
      const u = gira % 1; if (u > 0.01) { const B = (a, b, c2, d, v) => (1 - v) ** 3 * a + 3 * (1 - v) ** 2 * v * b + 3 * (1 - v) * v * v * c2 + v ** 3 * d; disco(B(770, 1010, 1010, 800, u), B(1290, 1290, 880, 880, u), 11, av); }
      const sn = 1 + .35 * Math.sin(pr(t, ult, ult + .25) * Math.PI);
      ctx.save(); ctx.translate(880, 1085); ctx.scale(sn, sn); T('×' + n, 0, 0, { z: 128, w: 800, a: av }); ctx.restore();
    }
  }
  // escena 7: contenido, clientes, negocio + el reloj
  if (s7 > 0) {
    [['CONTENIDO', C.contenido, 228], ['CLIENTES', C.clientes, 553], ['NEGOCIO', C.negocio, 878]].forEach(([s, tc, x], i) => {
      const a = ap(t, tc - .08, .22); etiqueta(s, x, 780 - (1 - a) * 20, { a, z: 24, solida: true });
      if (a > 0) { const g = t * 3.2 + i * 2; aro(x, 1010, 150, a * .8, 3, g, g + 4.6); const hx = x + Math.cos(g + 4.6) * 150, hy = 1010 + Math.sin(g + 4.6) * 150; disco(hx, hy, 9, a); }
    });
    const ar = ap(t, C.cada7 - .12, .3); if (ar > 0) { // reloj de arena: el tiempo que se va
      const p = eio(pr(t, C.cada7, C.regresa + .5)), P = camara({ yaw: t * .7, pitch: .2, dist: 9.5, f: 1500, cx: 540, cy: 1545 }), prof = y => .1 + 1.02 * Math.pow(Math.abs(y), .85);
      for (const y of [-1.5, -1.2, -.9, -.6, -.3, 0, .3, .6, .9, 1.2, 1.5]) aro3(P, 0, y, 0, prof(y / 1.5) * 1, ar * (Math.abs(y) === 1.5 ? 1 : .32), Math.abs(y) === 1.5 ? 4 : 1.6);
      for (let k = 0; k < 6; k++) { const an = k / 6 * 6.2832; ctx.save(); ctx.strokeStyle = fg(ar * .55); ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 20; j++) { const y = -1.5 + j * .15, q = P(Math.cos(an) * prof(y / 1.5), y, Math.sin(an) * prof(y / 1.5)); j ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke(); ctx.restore(); }
      const nivel = lerp(1.35, .12, p), pila = lerp(-1.5, -.55, p);
      for (let i = 0; i < 260; i++) {
        const an = hash(i, 1) * 6.2832, rr0 = Math.sqrt(hash(i, 2)), ya = .08 + hash(i, 3) * 1.3, yb = -1.5 + hash(i, 4) * .95;
        if (ya < nivel) { const q = P(Math.cos(an) * rr0 * prof(ya / 1.5) * .9, ya, Math.sin(an) * rr0 * prof(ya / 1.5) * .9); disco(q.x, q.y, 3.4, ar * .9); }
        if (yb < pila) { const q = P(Math.cos(an) * rr0 * prof(yb / 1.5) * .9, yb, Math.sin(an) * rr0 * prof(yb / 1.5) * .9); disco(q.x, q.y, 3.4, ar * .9); }
      }
      if (p > 0 && p < 1) for (let k = 0; k < 9; k++) { const y = lerp(.05, pila, ((t * 2.4 + k / 9) % 1)), q = P(0, y, 0); disco(q.x, q.y, 3.2, ar); }
      etiqueta('TIEMPO', 540, 1840, { a: ap(t, C.tiempo - .05, .2), z: 24 });
    }
  }
}

function s8(t) { // golpe final: la báscula
  if (t < C.negro2 || t > C.s9 + .6) return;
  const fuera = sal(t, C.s9 - .05, .4), a = ap(t, C.s8 - .05, .3) * fuera, dy = -(1 - fuera) * 140;
  const caen = [0, 1, 2, 3, 4].map(i => lerp(C.nosaber - .05, C.si - .05, i / 4)), peso = caen.reduce((s, tc) => s + back(pr(t, tc + .12, tc + .42)), 0) / 5;
  const th = -.035 * ap(t, C.amable, .4) * (1 - peso) + .3 * peso + Math.sin(t * 2.2) * .008, cx = 540, cy = 760 + dy, L = 330;
  ctx.save(); ctx.lineCap = 'round';
  linea(cx, cy, cx, cy + 560, a, 5); linea(cx - 150, cy + 560, cx + 150, cy + 560, a, 5); disco(cx, cy, 13, a); aro(cx, cy, 30, a * .35, 2);
  const ex = Math.cos(th) * L, ey = Math.sin(th) * L; linea(cx - ex, cy - ey, cx + ex, cy + ey, a, 5);
  for (const lado of [-1, 1]) {
    const px = cx + lado * ex, py = cy + lado * ey, by = py + 250;
    linea(px, py, px - 115, by, a * .6, 2); linea(px, py, px + 115, by, a * .6, 2); disco(px, py, 7, a);
    ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(px, by, 135, 34, 0, 0, Math.PI); ctx.stroke(); linea(px - 135, by, px + 135, by, a, 3);
    if (lado < 0) { const kg = back(pr(t, C.amable - .1, C.amable + .25)); pastilla('gracias', px, by - 44, { k: kg * .62, a: a * kg, brillo: .3 }); etiqueta('NO SALE CARO', px, by + 96, { a: ap(t, C.caro8 - .05, .25) * fuera, z: 24 }); }
    else {
      caen.forEach((tc, i) => { const q = eo(pr(t, tc, tc + .16)); if (q <= 0) return; const y = lerp(by - 520, by - 20 - i * 26, q); ctx.save(); ctx.translate(px + (i % 2 ? 9 : -7), y); ctx.rotate((i % 2 ? .03 : -.04)); rr(-92, -11, 184, 22, 6); ctx.fillStyle = bg(a); ctx.fill(); ctx.strokeStyle = fg(a * q); ctx.lineWidth = 2.5; ctx.stroke(); rr(-78, -4, 60, 8, 4); ctx.fillStyle = fg(a * q * .4); ctx.fill(); ctx.restore(); });
      etiqueta('PEDIR MAL · ×5', px, by + 96, { a: ap(t, C.pedirle, .25) * fuera, z: 24, solida: true });
    }
  }
  ctx.restore();
  const o3 = { f: 'serif', z: 112, a: fuera }, f3 = [['No ', C.nosaber], ['saber ', C.nosaber + .16], ['pedirle, ', C.pedirle], ['sí.', C.si]];
  let x = 540 - ancho(f3.map(p => p[0]).join(''), o3) / 2; const gol = 1 + .06 * Math.sin(pr(t, C.si, C.si + .35) * Math.PI);
  ctx.save(); ctx.translate(540, 1560 + dy); ctx.scale(gol, gol); ctx.translate(-540, -(1560 + dy));
  for (const [s, tc] of f3) { palabra(s, x, 1560 + dy, t, tc - .04, { ...o3, al: 'left' }); x += ancho(s, o3); } ctx.restore();
}

function s9(t) { // cierre: regresa «gracias» y el botón de seguir
  if (t < C.s9) return;
  const a = ap(t, C.s9 + .1, .35), sube = eio(pr(t, C.ysi - .1, C.ysi + .45)), y = lerp(1010, 640, sube), pul = 1 + .07 * Math.sin(pr(t, C.gracias9 - .08, C.gracias9 + .3) * Math.PI);
  aro(540, y, 290 + ((t * 70) % 160), .22 * (1 - ((t * 70) % 160) / 160) * a, 2);
  pastilla('gracias', 540, y, { k: back(a) * pul, a, brillo: .35 + .2 * Math.sin(t * 2.4), z: 84, alto: 156, px: 56 });
  const an = ap(t, C.usar - .1, .3); if (an > 0) {
    linea(540, y + 70, 540, lerp(y + 70, 880, an), an * .5, 2, [3, 12]); for (let i = 0; i < 3; i++) { const u = (t * .9 + i * .33) % 1; disco(540, lerp(y + 70, 880, u), 5, an * (1 - Math.abs(u - .5) * 1.6)); }
    tienda(540, 1010, back(pr(t, C.negocio9 - .3, C.negocio9 + .05)), ap(t, C.negocio9 - .3, .2)); etiqueta('LA IA EN TU NEGOCIO', 540, 1180, { a: ap(t, C.negocio9 - .1, .25), z: 24 });
  }
  const ab = ap(t, C.sigueme - .1, .25); if (ab > 0) {
    const pres = pr(t, C.sigueme + .5, C.sigueme + .75), k = back(ab) * (1 - .07 * Math.sin(pres * Math.PI)), ya = pres > .5;
    T('@tu_usuario', 540, 1345, { f: 'mono', z: 40, w: 500, ls: 3, a: ab * .85 });
    ctx.save(); ctx.translate(540, 1490); ctx.scale(k * 1.25, k * 1.25); rr(-230, -66, 460, 132, 66); if (ya) { ctx.strokeStyle = fg(ab); ctx.lineWidth = 3; ctx.stroke(); } else { ctx.shadowColor = fg(.6); ctx.shadowBlur = 40; ctx.fillStyle = fg(ab); ctx.fill(); }
    ctx.shadowBlur = 0; T(ya ? 'Siguiendo ✓' : 'Seguir', 0, 3, { z: 54, w: 700, col: ya ? fg(ab) : bg(ab) }); ctx.restore();
  }
}

function portada(t) { // título de la portada: se ve en los primeros cuadros y se va
  const a = sal(t, .1, .25); if (a <= 0) return; const dy = -(1 - a) * 40;
  T('Decir gracias', 540, 520 + dy, { z: 116, w: 800, a }); T('cuesta millones.', 540, 660 + dy, { f: 'serif', z: 150, a });
}

window.render = function (t) {
  INV = (t >= C.blanco1 && t < C.negro1) || (t >= C.blanco2 && t < C.negro2) ? 1 : 0;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = bg(1); ctx.fillRect(0, 0, W, H);
  fondo(t, 1);
  s1(t); s3(t); s4(t); s5(t); s6(t); s8(t); s9(t); portada(t);
  resplandor(INV ? 0 : 1);
  // destellos al cambiar de mundo
  for (const [tc, blanco] of [[C.blanco1, 1], [C.negro1, 0], [C.negro2, 0]]) { const a = t < tc ? ei(pr(t, tc - .1, tc)) * .9 : 1 - eo(pr(t, tc, tc + .3)); if (a > 0.003) { ctx.fillStyle = blanco ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); } }
  // viñeta suave en el mundo negro
  if (!INV) { const g = ctx.createRadialGradient(540, 960, 600, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
};
