// 02 · La tiendita de Claude · parte 1 (pantallas 0, 1 y 2)
// Refrigerador 3D que se vacía + aguja que cae → planta de oficina 3D con foco y calendario → (mundo blanco) palancas y brazo robótico.
(() => {
  // gris que respeta el mundo: v = 0 es el fondo, v = 255 es la línea
  const G = (v, a = 1) => { const g = Math.round(INV ? 255 - v : v); return `rgba(${g},${g},${g},${clamp(a)})`; };

  // ---------- productos (2D, se dibujan en el punto proyectado de la repisa) ----------
  function producto(tipo, x, y, s, a = 1, rot = 0, v = 0) {
    if (a <= .01 || s <= 1) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= clamp(a); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const lw = Math.max(1.2, s * .011); ctx.lineWidth = lw; ctx.strokeStyle = fg(.95);
    if (tipo === 0) { // lata
      const w = .19 * s, h = .34 * s, e = w * .2;
      ctx.beginPath(); ctx.moveTo(-w / 2, -h + e); ctx.lineTo(-w / 2, -e); ctx.ellipse(0, -e, w / 2, e, 0, Math.PI, 0, true); ctx.lineTo(w / 2, -h + e); ctx.closePath();
      ctx.fillStyle = G(55 + v * 60); ctx.fill(); ctx.stroke();
      ctx.fillStyle = G(215, .9); ctx.fillRect(-w / 2 + lw, -h * .64, w - 2 * lw, h * .2);
      ctx.beginPath(); ctx.ellipse(0, -h + e, w / 2, e, 0, 0, 6.2832); ctx.fillStyle = G(150); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -h + e, w * .28, e * .5, 0, 0, 6.2832); ctx.stroke();
      linea(-w * .27, -h + e * 2.4, -w * .27, -e * 1.6, .5, lw * 1.4);
    } else if (tipo === 1) { // botella
      const w = .15 * s, h = .5 * s;
      ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2, -h * .55); ctx.quadraticCurveTo(-w / 2, -h * .7, -w * .2, -h * .76); ctx.lineTo(-w * .2, -h * .92); ctx.lineTo(w * .2, -h * .92); ctx.lineTo(w * .2, -h * .76); ctx.quadraticCurveTo(w / 2, -h * .7, w / 2, -h * .55); ctx.lineTo(w / 2, 0); ctx.closePath();
      ctx.fillStyle = G(30); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = G(90 + v * 50); ctx.fillRect(-w, -h * .52, 2 * w, h * .52); ctx.restore(); ctx.stroke();
      rr(-w / 2, -h * .44, w, h * .17, 2); ctx.fillStyle = G(215); ctx.fill();
      rr(-w * .27, -h, w * .54, h * .1, 2); ctx.fillStyle = G(170); ctx.fill(); ctx.stroke();
      linea(-w * .24, -h * .62, -w * .24, -h * .08, .55, lw * 1.3);
    } else if (tipo === 2) { // bolsa de botana
      const w = .27 * s, h = .38 * s, n = 6;
      ctx.beginPath(); ctx.moveTo(-w / 2, -h);
      for (let i = 1; i <= n; i++) ctx.lineTo(-w / 2 + w * i / n, -h + (i % 2 ? h * .05 : 0));
      ctx.quadraticCurveTo(w * .64, -h * .5, w / 2, 0);
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(-w / 2 + w * i / n, i % 2 ? -h * .05 : 0);
      ctx.quadraticCurveTo(-w * .64, -h * .5, -w / 2, -h); ctx.closePath();
      ctx.fillStyle = G(95 + v * 50); ctx.fill(); ctx.stroke();
      linea(-w * .48, -h * .86, w * .48, -h * .86, .6, lw); linea(-w * .48, -h * .12, w * .48, -h * .12, .6, lw);
      disco(0, -h * .5, w * .24, 1, G(235)); ctx.beginPath(); ctx.arc(0, -h * .5, w * .24, 0, 6.2832); ctx.stroke();
      ctx.save(); ctx.strokeStyle = G(30); ctx.lineWidth = lw * 1.5; ctx.beginPath(); ctx.moveTo(-w * .12, -h * .44); ctx.quadraticCurveTo(0, -h * .62, w * .12, -h * .5); ctx.stroke(); ctx.restore();
    } else { // caja de cereal
      const w = .23 * s, h = .4 * s, dx = w * .25, dy = w * .16;
      ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2 + dx, -dy); ctx.lineTo(w / 2 + dx, -h - dy); ctx.lineTo(w / 2, -h); ctx.closePath(); ctx.fillStyle = G(28); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + dx, -h - dy); ctx.lineTo(w / 2 + dx, -h - dy); ctx.lineTo(w / 2, -h); ctx.closePath(); ctx.fillStyle = G(120); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.fillStyle = G(70 + v * 50); ctx.fill(); ctx.stroke();
      disco(0, -h * .62, w * .26, 1, G(225)); disco(0, -h * .62, w * .1, 1, G(60));
      ctx.fillStyle = G(225); ctx.fillRect(-w * .35, -h * .27, w * .7, h * .06); ctx.fillRect(-w * .35, -h * .16, w * .45, h * .05);
    }
    ctx.restore();
  }

  // ---------- el refrigerador de la tiendita (3D) ----------
  const NW = 1, ND = .75, NH = 3.4, AX = .86, AY0 = .38, AY1 = 2.86, REP = [.42, 1.02, 1.62, 2.22], TIPO = [3, 1, 0, 2];
  function nevera(P, t, o = {}) {
    const { a = 1, item = null, luz = 0, puerta = 0, canasta = 1, tableta = 1, pantalla = null, piso = 1 } = o;
    if (a <= .01) return;
    ctx.save(); ctx.globalAlpha *= a;
    if (piso > .01) for (let i = -6; i <= 6; i++) { linea3(P, [i * .8, 0, -4], [i * .8, 0, 4], .09 * piso, 1.2); linea3(P, [-4.8, 0, i * .66], [4.8, 0, i * .66], .09 * piso, 1.2); }
    const tz = P(1.65, 1, -.2), nz = P(0, 1.7, 0), tabletaAtras = tz && nz && tz.z > nz.z;
    if (tableta > .01 && tabletaAtras) tpv(P, t, tableta, pantalla);
    caja(P, 0, 0, 0, NW, NH, ND, { tono: .5, lw: 2.5 });
    const zf = -ND - .004, zb = ND - .12, F3 = pts => pts.map(([x, y]) => [x, y, zf]);
    // rejilla de abajo y letrero de luz
    poli3(P, F3([[-AX, .07], [AX, .07], [AX, .3], [-AX, .3]]), { relleno: G(12), a: .6, lw: 1.6 });
    for (let i = 1; i < 4; i++) linea3(P, [-AX + .05, .07 + i * .058, zf], [AX - .05, .07 + i * .058, zf], .45, 1.4);
    poli3(P, F3([[-AX, 2.98], [AX, 2.98], [AX, 3.3], [-AX, 3.3]]), { relleno: G(12), a: .7, lw: 2 });
    poli3(P, F3([[-.56, 3.05], [.56, 3.05], [.56, 3.23], [-.56, 3.23]]), { relleno: fg(.7 + luz * .3), a: .9, lw: 1.5 });
    const cp = P(0, 3.14, zf); if (cp) { ctx.save(); ctx.strokeStyle = bg(.9); ctx.lineWidth = Math.max(1.5, cp.s * .018); ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { const an = k * 1.0472 + t * .3, r = cp.s * .07; ctx.beginPath(); ctx.moveTo(cp.x - Math.cos(an) * r, cp.y - Math.sin(an) * r); ctx.lineTo(cp.x + Math.cos(an) * r, cp.y + Math.sin(an) * r); ctx.stroke(); } ctx.restore(); }
    // hueco interior
    const hueco = F3([[-AX, AY0], [AX, AY0], [AX, AY1], [-AX, AY1]]);
    poli3(P, hueco, { relleno: G(7 + luz * 26), a: .9, lw: 2.5 });
    poli3(P, [[-AX * .96, AY0, zb], [AX * .96, AY0, zb], [AX * .96, AY1, zb], [-AX * .96, AY1, zb]], { relleno: G(4 + luz * 18), a: .25, lw: 1.2 });
    for (const [x, y] of [[-AX, AY0], [AX, AY0], [AX, AY1], [-AX, AY1]]) linea3(P, [x, y, zf], [x * .96, y, zb], .25, 1.2);
    if (luz > .01) { const c0 = P(0, AY1 - .15, 0), v = hueco.map(p => P(...p)); if (c0 && v.every(Boolean)) { ctx.save(); ctx.beginPath(); v.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.clip(); const g = ctx.createRadialGradient(c0.x, c0.y, 5, c0.x, c0.y, c0.s * 2.4); g.addColorStop(0, fg(.5 * luz)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
    for (let r = 0; r < 4; r++) {
      const y = REP[r];
      poli3(P, [[-AX, y, zf], [AX, y, zf], [AX * .96, y, zb], [-AX * .96, y, zb]], { relleno: G(38 + luz * 40, .95), a: .5, lw: 1.4 });
      linea3(P, [-AX, y, zf], [AX, y, zf], .9, 3);
      for (let i = 0; i < 5; i++) {
        const it = item ? item(r, i) : {}; if (!it) continue;
        const { k = 1, e = 1, dx = 0, dy = 0, rot = 0, tipo = TIPO[r] } = it; if (k <= .01) continue;
        const p = P(-.64 + i * .32 + dx, y + .015 + dy, -.32); if (p) producto(tipo, p.x, p.y, p.s * e, k, rot, hash(r, i, 3));
      }
    }
    // puerta de vidrio (cerrada)
    const D = (u, y, n = 0) => [-NW + .06 + u, y, zf - .02 - n], dw = 2 * NW - .12;
    const banda = (u0, y0, u1, y1) => poli3(P, [D(u0, y0), D(u1, y0), D(u1, y1), D(u0, y1)], { relleno: G(48), a: .9, lw: 1.6 });
    banda(0, .33, dw, .43); banda(0, 2.82, dw, 2.92); banda(0, .33, .07, 2.92); banda(dw - .07, .33, dw, 2.92);
    poli3(P, [D(.07, .43), D(dw - .07, .43), D(dw - .07, 2.82), D(.07, 2.82)], { relleno: fg(.04 + luz * .04), a: .4, lw: 1.2 });
    const br = ((t * .12) % 1) * .5 - .1;
    poli3(P, [D(.2 + br, .45), D(.5 + br, .45), D(1.0 + br, 2.8), D(.7 + br, 2.8)].filter(Boolean), { relleno: fg(.06), a: 0 });
    poli3(P, [D(.62 + br, .45), D(.7 + br, .45), D(1.2 + br, 2.8), D(1.12 + br, 2.8)], { relleno: fg(.05), a: 0 });
    linea3(P, D(dw - .17, 1.15, .1), D(dw - .17, 2.1, .1), .95, 8); linea3(P, D(dw - .17, 1.2, 0), D(dw - .17, 1.2, .1), .8, 3); linea3(P, D(dw - .17, 2.05, 0), D(dw - .17, 2.05, .1), .8, 3);
    // canasta encima
    if (canasta > .01) canastaArriba(P, canasta);
    if (tableta > .01 && !tabletaAtras) tpv(P, t, tableta, pantalla);
    ctx.restore();
  }
  function canastaArriba(P, a) {
    const y0 = NH + .01, y1 = NH + .44, b = (x, y, z) => [x, y, z];
    ctx.save(); ctx.globalAlpha *= a;
    const atras = [b(-.55, y0, .32), b(.55, y0, .32), b(.68, y1, .42), b(-.68, y1, .42)], izq = [b(-.55, y0, -.32), b(-.55, y0, .32), b(-.68, y1, .42), b(-.68, y1, -.42)], der = [b(.55, y0, -.32), b(.55, y0, .32), b(.68, y1, .42), b(.68, y1, -.42)];
    for (const c of [atras, izq, der]) poli3(P, c, { relleno: G(22), a: .8, lw: 2 });
    // lo que asoma: pan, manzana, botella, caja
    const pan = P(-.22, NH + .62, .1), man = P(.2, NH + .5, -.05), bot = P(.46, NH + .4, .12), cj = P(-.02, NH + .4, .18);
    if (cj) producto(3, cj.x, cj.y, cj.s * .9, 1, .1, .2);
    if (bot) producto(1, bot.x, bot.y, bot.s * .95, 1, .18, .7);
    if (pan) { ctx.save(); ctx.translate(pan.x, pan.y); ctx.rotate(-.55); const s = pan.s; rr(-.42 * s, -.07 * s, .84 * s, .14 * s, .07 * s); ctx.fillStyle = G(120); ctx.fill(); ctx.strokeStyle = fg(.95); ctx.lineWidth = Math.max(1.4, s * .012); ctx.stroke(); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo((k * .14 - .04) * s, .04 * s); ctx.lineTo((k * .14 + .04) * s, -.04 * s); ctx.stroke(); } ctx.restore(); }
    if (man) { const s = man.s, r = .12 * s; disco(man.x, man.y, r, 1, G(170)); aro(man.x, man.y, r, .95, Math.max(1.4, s * .012)); linea(man.x, man.y - r, man.x + r * .2, man.y - r * 1.5, .95, 2.5); ctx.save(); ctx.fillStyle = G(80); ctx.beginPath(); ctx.ellipse(man.x + r * .55, man.y - r * 1.25, r * .4, r * .18, -.5, 0, 6.2832); ctx.fill(); ctx.restore(); disco(man.x - r * .4, man.y - r * .35, r * .18, .5); }
    const fren = [b(-.55, y0, -.32), b(.55, y0, -.32), b(.68, y1, -.42), b(-.68, y1, -.42)];
    poli3(P, fren, { relleno: G(22, .82), a: .95, lw: 2.2 });
    for (let k = 1; k < 8; k++) { const u = k / 8; linea3(P, [lerp(-.55, .55, u), y0, -.32], [lerp(-.68, .68, u), y1, -.42], .35, 1.2); }
    linea3(P, [-.6, (y0 + y1) / 2, -.37], [.6, (y0 + y1) / 2, -.37], .35, 1.2);
    poli3(P, [b(-.68, y1, -.42), b(.68, y1, -.42), b(.68, y1, .42), b(-.68, y1, .42)], { a: .95, lw: 3 });
    ctx.save(); ctx.strokeStyle = fg(.95); ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const an = Math.PI * k / 20, p = P(-Math.cos(an) * .62, y1 + Math.sin(an) * .5, 0); if (p) k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  // terminal de cobro (tableta en su poste)
  function tpv(P, t, a, pantalla) {
    ctx.save(); ctx.globalAlpha *= a;
    const x = 1.65, z = -.2;
    caja(P, x, 0, z, .3, .07, .24, { tono: .4, lw: 2 });
    caja(P, x, .07, z, .035, 1.45, .035, { tono: .2, lw: 1.6 });
    caja(P, x + .16, 1.08, z - .06, .09, .2, .05, { tono: .3, lw: 1.6 });
    const ca = Math.cos(.62), sa = Math.sin(.62), S = (u, v, n = 0) => [x + u, 1.78 + v * ca - n * sa * 0, z + v * sa - n];
    poli3(P, [S(-.46, -.32), S(.46, -.32), S(.46, .32), S(-.46, .32)], { relleno: G(26), a: .95, lw: 2.4 });
    poli3(P, [S(-.4, -.26), S(.4, -.26), S(.4, .26), S(-.4, .26)], { relleno: G(14), a: .6, lw: 1.4 });
    const Q = (u, v) => P(...S(u, v, .001));
    if (pantalla) pantalla(Q); else {
      const c = Q(-.18, .02); if (c) { aro(c.x, c.y, c.s * .1, .8, 2); linea(c.x - c.s * .05, c.y, c.x + c.s * .05, c.y, .8, 2); }
      for (let k = 0; k < 3; k++) { const p0 = Q(.02, .12 - k * .1), p1 = Q(.3 - k * .06, .12 - k * .1); if (p0 && p1) linea(p0.x, p0.y, p1.x, p1.y, .55, 2.5); }
    }
    ctx.restore();
  }

  // ---------- aguja de caja registradora ----------
  function medidor(x, y, R, ang, a, neg) {
    if (a <= .01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
    rr(x - R - 60, y - R - 50, 2 * R + 120, R + 120, 34); ctx.fillStyle = G(10); ctx.fill(); ctx.strokeStyle = fg(.9); ctx.lineWidth = 3; ctx.stroke();
    rr(x - R - 40, y + 26, 2 * R + 80, 28, 10); ctx.strokeStyle = fg(.4); ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 9; k++) disco(x - R + 10 + k * (2 * R - 20) / 8, y + 40, 4, .5);
    // zona negativa rayada
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R - 8, Math.PI, Math.PI * 1.42); ctx.arc(x, y, R * .62, Math.PI * 1.42, Math.PI, true); ctx.closePath();
    ctx.fillStyle = fg(.08 + .5 * neg); ctx.fill(); ctx.clip(); ctx.strokeStyle = fg(.55); ctx.lineWidth = 3;
    for (let k = -12; k < 12; k++) { ctx.beginPath(); ctx.moveTo(x - R + k * 26, y); ctx.lineTo(x - R + k * 26 + 200, y - 200); ctx.stroke(); } ctx.restore();
    aro(x, y, R, .95, 4, Math.PI, 2 * Math.PI);
    for (let k = 0; k <= 24; k++) { const an = Math.PI + k / 24 * Math.PI, l = k % 6 ? 16 : 32; linea(x + Math.cos(an) * (R - 6), y + Math.sin(an) * (R - 6), x + Math.cos(an) * (R - 6 - l), y + Math.sin(an) * (R - 6 - l), k % 6 ? .5 : .95, k % 6 ? 2 : 3.5); }
    // + y −
    const mx = x + R * .78, my = y - 40; linea(mx - 16, my, mx + 16, my, .95, 5); linea(mx, my - 16, mx, my + 16, .95, 5);
    const nx = x - R * .78; linea(nx - 16, my, nx + 16, my, .95, 5);
    // aguja
    const L = R - 26; ctx.save(); ctx.shadowColor = fg(.8); ctx.shadowBlur = 18; linea(x, y, x + Math.cos(ang) * L, y + Math.sin(ang) * L, 1, 6); ctx.restore();
    linea(x, y, x - Math.cos(ang) * 30, y - Math.sin(ang) * 30, 1, 8);
    disco(x, y, 20, 1); disco(x, y, 8, 1, bg(1));
    ctx.restore();
  }

  // ---------- planta de oficina (3D) ----------
  const ESCR = []; for (const [cx, cz] of [[-9.6, 3.6], [-5, 3.6], [-9.6, 9.2], [-5, 9.2]]) for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ESCR.push({ x: cx + i * .82, z: cz + j * .47, j });
  const PLANTAS = [[-12.3, 18.2], [1.7, 18.2], [-12.3, -.9], [-7.1, 13.6], [-2.4, 13.4]];
  const GENTE = Array.from({ length: 8 }, (_, i) => ({ x0: -12 + hash(i, 1) * 11, z0: 1 + hash(i, 2) * 12, x1: -12 + hash(i, 3) * 11, z1: 1 + hash(i, 4) * 12, v: .25 + hash(i, 5) * .3, f: hash(i, 6) * 6 }));
  function oficina(P, t, a, nev) {
    if (a <= .01) return;
    ctx.save(); ctx.globalAlpha *= a;
    poli3(P, [[-13, 0, -1.6], [2.4, 0, -1.6], [2.4, 0, 19], [-13, 0, 19]], { relleno: G(9), a: .6, lw: 2 });
    for (let x = -12; x <= 2; x += 1.1) linea3(P, [x, .001, -1.6], [x, .001, 19], .07, 1);
    for (let z = -.5; z <= 19; z += 1.1) linea3(P, [-13, .001, z], [2.4, .001, z], .07, 1);
    // tapete de la sala de juntas
    const mesa = []; for (let k = 0; k < 28; k++) { const an = k / 28 * 6.2832; mesa.push([-9.8 + Math.cos(an) * 1.5, .74, 16.8 + Math.sin(an) * 1.0]); }
    const objs = [];
    const add = (x, z, f) => { const p = P(x, .4, z); if (p) objs.push({ z: p.z, f }); };
    add(-5.3, 19.2, () => caja(P, -5.3, 0, 19, 7.7, .8, .08, { tono: .35 }));
    add(-13.2, 8.7, () => caja(P, -13, 0, 8.7, .08, .8, 10.3, { tono: .35 }));
    add(2.6, 8.7, () => caja(P, 2.4, 0, 8.7, .08, .8, 10.3, { tono: .35 }));
    add(-9.75, 14.6, () => caja(P, -9.75, 0, 14.5, 3.25, .8, .06, { tono: .35 }));
    add(-6.4, 16.7, () => caja(P, -6.5, 0, 16.75, .06, .8, 2.25, { tono: .35 }));
    add(-9.8, 16.8, () => { for (let k = 0; k < 6; k++) { const an = k / 6 * 6.2832 + .3; caja(P, -9.8 + Math.cos(an) * 2.1, 0, 16.8 + Math.sin(an) * 1.45, .22, .5, .22, { tono: .3, lw: 1.5 }); } caja(P, -9.8, 0, 16.8, .12, .74, .12, { tono: .3 }); poli3(P, mesa, { relleno: G(45), a: .9, lw: 2 }); });
    for (const d of ESCR) {
      add(d.x, d.z, () => {
        caja(P, d.x, 0, d.z + d.j * .95, .24, .45, .24, { tono: .3, lw: 1.4 });
        caja(P, d.x, 0, d.z, .78, .72, .44, { tono: .55, lw: 1.6 });
        caja(P, d.x, .72, d.z - d.j * .3, .32, .32, .025, { tono: .1, lw: 1.6 });
        const p = P(d.x, .9, d.z - d.j * .3 - d.j * .03); if (p) disco(p.x, p.y, p.s * .06, .35 + .3 * Math.sin(t * 3 + d.x));
      });
    }
    add(-2.2, -.9, () => { caja(P, -2.3, 0, -.85, 1.2, .9, .55, { tono: .45 }); caja(P, -2.9, .9, -.85, .22, .4, .22, { tono: .2 }); caja(P, -1.9, .9, -.85, .3, .05, .2, { tono: .1 }); });
    add(1.0, 8.6, () => { caja(P, 1.4, 0, 8.6, .55, .45, 1.7, { tono: .4 }); caja(P, 1.85, 0, 8.6, .12, .95, 1.7, { tono: .4 }); caja(P, -.6, 0, 8.6, .5, .4, .8, { tono: .6 }); });
    for (const [x, z] of PLANTAS) add(x, z, () => {
      caja(P, x, 0, z, .26, .38, .26, { tono: .3, lw: 1.6 });
      for (let k = 0; k < 8; k++) { const an = k / 8 * 6.2832 + x, r = .75 + .15 * Math.sin(t * 1.3 + k), sw = Math.sin(t * 1.6 + k + z) * .05; poli3(P, [[x, .38, z], [x + Math.cos(an + .3) * r * .5, .9, z + Math.sin(an + .3) * r * .5], [x + Math.cos(an + sw) * r, 1.05, z + Math.sin(an + sw) * r], [x + Math.cos(an - .3) * r * .5, .9, z + Math.sin(an - .3) * r * .5]], { relleno: G(60), a: .8, lw: 1.4 }); }
    });
    for (const [i, g] of GENTE.entries()) { const u = .5 + .5 * Math.sin(t * g.v + g.f), x = lerp(g.x0, g.x1, u), z = lerp(g.z0, g.z1, u); add(x, z, () => { const p = P(x, 1.55, z); if (!p) return; ctx.save(); ctx.fillStyle = G(150); ctx.beginPath(); ctx.ellipse(p.x, p.y + p.s * .05, p.s * .3, p.s * .17, 0, 0, 6.2832); ctx.fill(); ctx.restore(); disco(p.x, p.y, p.s * .16, 1); }); }
    if (nev) { const p = P(0, 1.7, 0); if (p) objs.push({ z: p.z, f: nev }); }
    objs.sort((p, q) => q.z - p.z).forEach(o => o.f());
    ctx.restore();
  }

  // ---------- calendario de pared ----------
  function calendario(x, y, k, a, dias, t) {
    if (a <= .01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
    const w = 440, h = 330;
    for (let i = 3; i >= 1; i--) { rr(-w / 2 + i * 7, -h / 2 + 18 + i * 7, w, h, 18); ctx.fillStyle = G(10); ctx.fill(); ctx.strokeStyle = fg(.35); ctx.lineWidth = 2; ctx.stroke(); }
    rr(-w / 2, -h / 2 + 18, w, h, 18); ctx.fillStyle = G(14); ctx.fill(); ctx.strokeStyle = fg(.95); ctx.lineWidth = 3.5; ctx.stroke();
    rr(-w / 2, -h / 2 + 18, w, 86, 18); ctx.fillStyle = fg(.95); ctx.fill();
    for (const sx of [-130, 130]) { rr(sx - 12, -h / 2 - 8, 24, 52, 12); ctx.fillStyle = G(14); ctx.fill(); ctx.strokeStyle = fg(.95); ctx.lineWidth = 3; ctx.stroke(); }
    // hoja que se arranca (pasa el tiempo)
    const fl = (dias * 1.4) % 1; if (dias > 0 && dias < 30) { ctx.save(); ctx.translate(0, -h / 2 + 18); ctx.scale(1, Math.cos(fl * Math.PI)); ctx.globalAlpha *= .5 * (1 - fl); rr(-w / 2, 0, w, 86, 18); ctx.fillStyle = fg(.9); ctx.fill(); ctx.restore(); }
    T('2025', 0, -h / 2 + 64, { z: 58, w: 800, col: bg(1) });
    const cw = 54, ch = 40, x0 = -3 * cw, y0 = -h / 2 + 140;
    for (let d = 0; d < 35; d++) {
      const cx = x0 + (d % 7) * cw, cy = y0 + Math.floor(d / 7) * ch, n = d - 2;
      if (n < 0 || n >= 30) { disco(cx, cy, 3, .2); continue; }
      const p = clamp(dias - n);
      disco(cx, cy, 5, .45);
      if (p > 0) { linea(cx - 13, cy - 13, cx - 13 + 26 * clamp(p * 2), cy - 13 + 26 * clamp(p * 2), .95, 4); if (p > .5) linea(cx + 13, cy - 13, cx + 13 - 26 * clamp(p * 2 - 1), cy - 13 + 26 * clamp(p * 2 - 1), .95, 4); }
    }
    ctx.restore();
  }

  // ---------- mundo blanco: palancas, íconos y brazo robótico ----------
  const PIV = [270, 540, 810], PY = 1300, LL = 250, B0 = [540, 336], L1 = 430, L2 = 410;
  const perilla = (i, f) => [PIV[i] + Math.sin(f) * LL, PY - Math.cos(f) * LL];
  function icono(i, x, y, r, on, a) {
    ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.translate(x, y); const k = 1 + .18 * Math.sin(clamp(on * 1.6) * Math.PI); ctx.scale(k, k);
    disco(0, 0, r, 1, on > .5 ? fg(1) : bg(1)); aro(0, 0, r, 1, 3);
    const c = on > .5 ? bg(1) : fg(1); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 3.5;
    if (i === 0) { ctx.beginPath(); ctx.moveTo(-30, -18); ctx.lineTo(-20, -18); ctx.lineTo(-12, 10); ctx.lineTo(22, 10); ctx.lineTo(28, -10); ctx.lineTo(-16, -10); ctx.stroke(); ctx.beginPath(); ctx.arc(-8, 20, 5, 0, 6.3); ctx.arc(18, 20, 5, 0, 6.3); ctx.fill(); for (const x of [0, 10]) { ctx.beginPath(); ctx.moveTo(x - 4, -10); ctx.lineTo(x - 2, 10); ctx.stroke(); } }
    else if (i === 1) { ctx.rotate(-.6); ctx.beginPath(); ctx.moveTo(-26, -14); ctx.lineTo(14, -14); ctx.lineTo(30, 0); ctx.lineTo(14, 14); ctx.lineTo(-26, 14); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(12, 0, 4.5, 0, 6.3); ctx.stroke(); linea(-18, -4, 0, -4, 1, 3); linea(-18, 5, -6, 5, 1, 3); ctx.strokeStyle = c; }
    else { rr(-28, -22, 56, 36, 12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-12, 14); ctx.lineTo(-18, 26); ctx.lineTo(0, 14); ctx.stroke(); for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.arc(k * 12, -4, 3.5, 0, 6.3); ctx.fill(); } }
    ctx.restore();
  }
  function eslabon(x0, y0, x1, y1, w, a) {
    const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(an); rr(-w / 2, -w / 2, L + w, w, w / 2); ctx.fillStyle = bg(a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3; ctx.stroke();
    ctx.setLineDash([10, 8]); ctx.strokeStyle = fg(a * .35); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(w * .6, 0); ctx.lineTo(L - w * .6, 0); ctx.stroke(); ctx.setLineDash([]);
    for (const u of [.3, .7]) { rr(L * u - 22, -w * .26, 44, w * .52, 6); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 2; ctx.stroke(); }
    ctx.restore();
  }
  function articulacion(x, y, r, a, giro) { disco(x, y, r, 1, bg(a)); aro(x, y, r, a, 3); aro(x, y, r * .55, a * .7, 2); for (let k = 0; k < 4; k++) { const an = giro + k * 1.5708; disco(x + Math.cos(an) * r * .78, y + Math.sin(an) * r * .78, 3, a); } }
  function brazo(tx, ty, cierre, a, t) {
    if (a <= .01) return;
    const [bx, by] = B0, dx = tx - bx, dy = ty - by, d = clamp(Math.hypot(dx, dy), 60, L1 + L2 - 2), base = Math.atan2(dy, dx), ca = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), s = base - Math.acos(clamp(ca, -1, 1));
    const ex = bx + Math.cos(s) * L1, ey = by + Math.sin(s) * L1, wx = bx + Math.cos(base) * d, wy = by + Math.sin(base) * d;
    ctx.save(); ctx.globalAlpha *= a;
    // montaje al techo
    rr(bx - 120, 262, 240, 34, 8); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.stroke();
    for (const k of [-95, -45, 45, 95]) { aro(bx + k, 279, 7, .9, 2); linea(bx + k - 4, 279, bx + k + 4, 279, .9, 2); }
    // cable
    ctx.save(); ctx.strokeStyle = fg(.5); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx + 60, 296); ctx.bezierCurveTo(bx + 140, 420, ex + 60, ey - 60, ex + 20, ey); ctx.stroke(); ctx.restore();
    eslabon(bx, by, ex, ey, 58, 1); eslabon(ex, ey, wx, wy, 46, 1);
    // pistón
    const px0 = lerp(bx, ex, .18), py0 = lerp(by, ey, .18), nx = -Math.sin(s) * 46, ny = Math.cos(s) * 46; linea(px0 + nx, py0 + ny, lerp(bx, ex, .7) + nx, lerp(by, ey, .7) + ny, .8, 6); linea(px0 + nx, py0 + ny, px0, py0, .6, 2);
    articulacion(bx, by, 40, 1, t * .8); articulacion(ex, ey, 32, 1, -t);
    // pequeño destello tipo Claude en el hombro
    ctx.save(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.lineCap = 'round'; for (let k = 0; k < 8; k++) { const an = k * .785 + t * .6; ctx.beginPath(); ctx.moveTo(bx + Math.cos(an) * 5, by + Math.sin(an) * 5); ctx.lineTo(bx + Math.cos(an) * 14, by + Math.sin(an) * 14); ctx.stroke(); } ctx.restore();
    // muñeca y pinza (apunta hacia abajo)
    articulacion(wx, wy, 24, 1, t * 1.5);
    rr(wx - 52, wy + 18, 104, 18, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.stroke();
    const g = lerp(52, 38, cierre);
    for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(wx + sg * (g - 6), wy + 36); ctx.lineTo(wx + sg * g, wy + 70); ctx.lineTo(wx + sg * (g - 4), wy + 100); ctx.lineTo(wx + sg * (g - 18), wy + 106); ctx.lineWidth = 9; ctx.strokeStyle = fg(1); ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = bg(1); ctx.stroke(); }
    ctx.restore();
  }
  function marcas(a) { // esquinas de plano técnico
    for (const [x, y, sx, sy] of [[86, 250, 1, 1], [994, 250, -1, 1], [86, 1640, 1, -1], [994, 1640, -1, -1]]) { linea(x, y, x + sx * 50, y, a * .8, 2.5); linea(x, y, x, y + sy * 50, a * .8, 2.5); }
  }

  PARTE(1, {
    cues: q => ({
      claude: q(0, 'Claude'), manejara: q(0, 'manejara'), y0: q(0, 'Y'), dejo: q(0, 'dejó'), rojos: q(0, 'rojos'),
      broma: q.ini(1), anthropic: q(1, 'Anthropic'), empresa: q(1, 'empresa'), creo: q(1, 'creó'), oficina: q(1, 'oficina'), durante: q(1, 'durante'), mes: q(1, 'mes'),
      s2: q.ini(2), decidia: q(2, 'decidía'), comprar: q(2, 'comprar'), cuanto: q(2, 'cuánto'), vender: q(2, 'vender'), contestaba: q(2, 'contestaba'), clientes: q(2, 'clientes'),
    }),
    blanco: C => [[C.s2 - .08, C.b]],
    sfx: C => [
      ['encendido', 0, .35], ['caida', C.manejara, .4], ['pop', C.y0 - .05, .4], ['descenso', C.dejo + .05, .5], ['golpe', C.rojos + .3, .5],
      ['whoosh', C.broma - .1, .45], ['pop', C.anthropic, .45], ['tic', C.empresa, .4], ['encendido', C.oficina - .05, .45], ['pagina', C.durante - .1, .5],
      ['motor', C.decidia - .2, .4], ['clic', C.comprar + .3, .5], ['clic', C.vender + .3, .5], ['clic', C.clientes + .15, .5],
    ],
    dibuja(t, C) {
      // orden en que se vacían las repisas
      const ORD = Array.from({ length: 20 }, (_, n) => n).sort((x, y) => hash(x, 1, 9) - hash(y, 1, 9));
      const turno = Object.fromEntries(ORD.map((n, j) => [n, j]));
      if (!INV) {
        const u = eio(pr(t, C.broma - .1, C.anthropic + .35)), baja = eio(pr(t, C.durante - .3, C.durante + .3));
        const dist = 7.9 * Math.pow(30 / 7.9, u) - .3 * pr(t, 0, C.broma) * (1 - u) - .5 * eio(pr(t, C.anthropic, C.s2)) + 3 * baja;
        const P = camara({ yaw: lerp(-.34 + Math.sin(t * .45) * .08, -.1 + Math.sin(t * .3) * .05, u), pitch: lerp(-.1 - Math.sin(t * .37) * .02, -1.02, u), dist, tx: lerp(.3, -5.7, u), ty: lerp(2.0, 0, u), tz: lerp(0, 8.7, u), f: 1500, cx: 540, cy: lerp(1200, 1120, u) + baja * 70 });
        const item = (r, i) => { const j = turno[r * 5 + i]; if (j >= 18) return { k: 1 }; const tj = lerp(C.manejara, C.rojos + .15, j / 18), p = pr(t, tj, tj + .22); return { k: 1 - eo(p), e: 1 + .35 * Math.sin(p * Math.PI) }; };
        const pant = Q => { // la tableta: el saldo que va bajando
          const p0 = Q(-.32, .16), n = 7; ctx.save(); ctx.strokeStyle = fg(.9); ctx.lineWidth = 2.5; ctx.beginPath();
          for (let k = 0; k <= n; k++) { const x = -.32 + k * .64 / n, caida = eio(pr(t, C.manejara, C.rojos + .3)), y = lerp(.12 - k * .005, .12 - k * .06, caida), q = Q(x, y); if (q) k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke(); ctx.restore();
          const z0 = Q(-.34, 0), z1 = Q(.34, 0); if (z0 && z1) linea(z0.x, z0.y, z1.x, z1.y, .4, 1.5, [4, 5]);
          if (p0 && t > C.claude - .1 && t < C.manejara + .3) { const q = Q(.22, -.12); if (q) for (let k = 0; k < 8; k++) { const an = k * .785 + t, r = q.s * .07 * ap(t, C.claude - .1, .3); linea(q.x + Math.cos(an) * r * .3, q.y + Math.sin(an) * r * .3, q.x + Math.cos(an) * r, q.y + Math.sin(an) * r, .9, 2.5); } }
        };
        const dibNev = () => nevera(P, t, { item, piso: 1 - u, luz: .22 * (1 - eio(pr(t, C.manejara, C.rojos))), pantalla: pant, canasta: 1 });
        if (u > .01) oficina(P, t, ap(t, C.broma, .5), dibNev); else dibNev();
        // foco sobre la tiendita
        const fo = ap(t, C.oficina - .1, .3);
        if (fo > 0) {
          const ap0 = P(3.2, 10, -3); ctx.save(); ctx.globalCompositeOperation = 'lighter';
          const base = []; for (let k = 0; k < 32; k++) { const an = k / 32 * 6.2832, p = P(Math.cos(an) * 1.9, .02, Math.sin(an) * 1.9); if (p) base.push(p); }
          if (ap0 && base.length > 20) {
            const g = ctx.createLinearGradient(ap0.x, ap0.y, base[0].x, base[0].y); ctx.fillStyle = fg(.09 * fo); ctx.beginPath(); ctx.moveTo(ap0.x, ap0.y); base.forEach(p => ctx.lineTo(p.x, p.y)); ctx.closePath(); ctx.fill();
            ctx.beginPath(); base.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = fg(.16 * fo); ctx.fill();
          }
          ctx.restore();
          aro3(P, 0, .03, 0, 1.9, .8 * fo, 3); const pul = (t - C.oficina) * .9 % 1; aro3(P, 0, .03, 0, 1.9 + pul * 1.6, .6 * fo * (1 - pul), 2);
          if (ap0) { disco(ap0.x, ap0.y, 12 * fo, 1); aro(ap0.x, ap0.y, 24, .5 * fo, 2); }
        }
        // aguja de caja registradora
        const am = ap(t, C.y0 - .12, .3) * sal(t, C.broma - .05, .3), cae = pr(t, C.dejo, C.rojos + .5), ang = -.42 - (Math.PI - .7) * back(cae) - Math.sin(t * 7) * .01 * cae;
        ctx.save(); ctx.translate(0, -(1 - am) * 60 - (1 - sal(t, C.broma - .05, .3)) * 120); medidor(540, 560, 190, ang, am, eio(pr(t, C.rojos - .1, C.rojos + .4))); ctx.restore();
        // letreros de la oficina
        const la = ap(t, C.anthropic - .05, .25) * sal(t, C.durante - .25, .25);
        if (la > 0) { const w = P(-5.4, .8, 19); if (w) linea(540, 358, w.x, w.y, la * .5, 2, [4, 8]); etiqueta('ANTHROPIC', 540, 330, { a: la, solida: true, z: 32 }); }
        const an = ap(t, C.empresa - .05, .25) * sal(t, C.durante - .25, .25);
        if (an > 0) { const k = 1 + .08 * Math.sin(pr(t, C.empresa, C.empresa + .3) * Math.PI); ctx.save(); ctx.translate(540, 480 + (1 - an) * 24); ctx.scale(k, k); T('2025', 0, 0, { z: 150, w: 800, a: an }); ctx.restore(); }
        const ac = ap(t, C.durante - .2, .3);
        if (ac > 0) { calendario(540, 470, back(ac) * 1.12, ac, 30 * eio(pr(t, C.durante, C.s2 - .12)), t); etiqueta('1 MES', 540, 715, { a: ap(t, C.mes - .05, .22), solida: true }); }
      } else {
        // ---- mundo blanco: Claude mueve las palancas ----
        const ent = ap(t, C.s2 - .05, .35);
        ctx.save(); const dz = 1 + .02 * Math.sin(t * .6); ctx.translate(540 + Math.sin(t * .5) * 4, 960); ctx.scale(dz, dz); ctx.translate(-540, -960);
        marcas(ent);
        // cotas
        const cot = eio(pr(t, C.s2, C.s2 + .7));
        linea(110, 1560, lerp(110, 970, cot), 1560, .7 * ent, 2); for (const x of [110, 970]) linea(x, 1545, x, 1575, .7 * cot, 2);
        for (const x of PIV) linea(x, 1550, x, 1570, .5 * cot, 2);
        linea(1010, 1180, 1010, lerp(1180, 1440, cot), .6 * ent, 2); linea(995, 1180, 1025, 1180, .6 * cot, 2); linea(995, 1440, 1025, 1440, .6 * cot, 2);
        // consola
        const pk = ent;
        ctx.save(); ctx.globalAlpha *= pk; rr(110, 1180, 860, 260, 30); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3.5; ctx.stroke();
        rr(126, 1196, 828, 228, 22); ctx.strokeStyle = fg(.3); ctx.lineWidth = 1.5; ctx.stroke();
        for (const [x, y] of [[140, 1210], [940, 1210], [140, 1410], [940, 1410]]) { aro(x, y, 9, .8, 2); linea(x - 5, y - 5, x + 5, y + 5, .8, 2); }
        ctx.restore();
        const tiempos = [C.comprar, C.vender, C.clientes - .15], fi = tiempos.map(tc => lerp(-.42, .42, eio(pr(t, tc, tc + .35))));
        for (let i = 0; i < 3; i++) {
          const x = PIV[i], f = fi[i], [kx, ky] = perilla(i, f), on = pr(t, tiempos[i] + .2, tiempos[i] + .5), ai = ap(t, C.s2 + .05 + i * .1, .3);
          aro(x, PY, LL, .45 * ai, 2, -Math.PI / 2 - .48, -Math.PI / 2 + .48, [6, 8]);
          linea(x, PY, x, PY - LL - 40, .15 * ai, 1.5, [3, 6]);
          ctx.save(); ctx.globalAlpha *= ai; const an = Math.atan2(ky - PY, kx - x); ctx.translate(x, PY); ctx.rotate(an); rr(0, -11, LL, 22, 11); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.stroke(); linea(18, 0, LL - 30, 0, .3, 1.5); ctx.restore();
          ctx.save(); ctx.globalAlpha *= ai; disco(kx, ky, 34, 1, on > .5 ? fg(1) : bg(1)); aro(kx, ky, 34, 1, 3.5); disco(kx - 10, ky - 11, 7, 1, on > .5 ? bg(.9) : fg(.25)); ctx.restore();
          articulacion(x, PY, 28, ai, f * 2);
          icono(i, x, 1372, 52, on, ai);
          etiqueta(['COMPRAR', 'PRECIO', 'CLIENTES'][i], x, 1500, { a: ap(t, [C.comprar, C.cuanto, C.clientes][i] - .05, .22), solida: on > .5, z: 30 });
        }
        // brazo robótico
        const R0 = [540, 760 + Math.sin(t * 1.3) * 14], k1 = perilla(0, fi[0]), k2 = perilla(1, fi[1]), k3 = perilla(2, fi[2]);
        const off = ([x, y]) => [x, y - 70];
        const tramos = [[C.decidia - .1, C.comprar - .05, R0, off(perilla(0, -.42))], [C.comprar + .45, C.vender - .05, off(perilla(0, .42)), off(perilla(1, -.42))], [C.vender + .45, C.clientes - .2, off(perilla(1, .42)), off(perilla(2, -.42))], [C.clientes + .3, C.b + .4, off(perilla(2, .42)), [700, 820]]];
        let T0 = R0, cierre = 0;
        if (t < tramos[0][0]) T0 = R0;
        else if (t < tramos[0][1]) T0 = tramos[0][2].map((v, j) => lerp(v, tramos[0][3][j], eio(pr(t, tramos[0][0], tramos[0][1]))));
        else if (t < tramos[1][0]) { T0 = off(k1); cierre = 1; }
        else if (t < tramos[1][1]) T0 = tramos[1][2].map((v, j) => lerp(v, tramos[1][3][j], eio(pr(t, tramos[1][0], tramos[1][1]))));
        else if (t < tramos[2][0]) { T0 = off(k2); cierre = 1; }
        else if (t < tramos[2][1]) T0 = tramos[2][2].map((v, j) => lerp(v, tramos[2][3][j], eio(pr(t, tramos[2][0], tramos[2][1]))));
        else if (t < tramos[3][0]) { T0 = off(k3); cierre = 1; }
        else T0 = tramos[3][2].map((v, j) => lerp(v, tramos[3][3][j], eio(pr(t, tramos[3][0], tramos[3][1]))));
        if (cierre) { const tc = t < tramos[1][0] ? tramos[0][1] : t < tramos[2][0] ? tramos[1][1] : tramos[2][1]; cierre = eo(pr(t, tc, tc + .15)) * sal(t, [tramos[1][0], tramos[2][0], tramos[3][0]][t < tramos[1][0] ? 0 : t < tramos[2][0] ? 1 : 2] - .12, .12); }
        const sube = 1 - ap(t, C.s2 - .05, .45);
        brazo(T0[0], T0[1] - sube * 300, cierre, ent, t);
        ctx.restore();
      }
    },
  });
})();
