// 02 · La tiendita de Claude · parte 3 (pantallas 5, 6 y 7)
// (mundo blanco) Prueba 1 cae en escalones; prueba 2 con manual y caja de herramientas sube → el refrigerador se quiebra y se vuelve a llenar ordenado → encendido + seguir.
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
    const { a = 1, item = null, luz = 0, puerta = 0, grieta = 0, repisa = null, canasta = 1, tableta = 1, pantalla = null, piso = 1 } = o;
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
        const { k = 1, e = 1, dx = 0, dy = 0, dz = 0, rot = 0, tipo = TIPO[r] } = it; if (k <= .01) continue;
        const p = P(-.64 + i * .32 + dx, y + .015 + dy, -.32 + dz); if (p) producto(tipo, p.x, p.y, p.s * e, k, rot, hash(r, i, 3));
      }
      if (repisa) repisa(r, y);
    }
    // puerta de vidrio (gira en la bisagra izquierda)
    const th = puerta * 1.85, cs = Math.cos(th), sn = Math.sin(th), D = (u, y, n = 0) => [-NW + .06 + u * cs - n * sn, y, zf - .02 - u * sn - n * cs], dw = 2 * NW - .12;
    const banda = (u0, y0, u1, y1) => poli3(P, [D(u0, y0), D(u1, y0), D(u1, y1), D(u0, y1)], { relleno: G(48), a: .9, lw: 1.6 });
    banda(0, .33, dw, .43); banda(0, 2.82, dw, 2.92); banda(0, .33, .07, 2.92); banda(dw - .07, .33, dw, 2.92);
    poli3(P, [D(.07, .43), D(dw - .07, .43), D(dw - .07, 2.82), D(.07, 2.82)], { relleno: fg(.04 + luz * .04), a: .4, lw: 1.2 });
    const br = ((t * .12) % 1) * .5 - .1;
    poli3(P, [D(.2 + br, .45), D(.5 + br, .45), D(1.0 + br, 2.8), D(.7 + br, 2.8)].filter(Boolean), { relleno: fg(.06), a: 0 });
    poli3(P, [D(.62 + br, .45), D(.7 + br, .45), D(1.2 + br, 2.8), D(1.12 + br, 2.8)], { relleno: fg(.05), a: 0 });
    if (grieta > .01) { // vidrio estrellado
      const c0 = [1.05, 1.75]; ctx.save(); ctx.globalAlpha *= clamp(grieta * 3);
      for (let k = 0; k < 11; k++) { let u = c0[0], y = c0[1]; const an0 = k / 11 * 6.2832 + hash(k, 2) * .4, pts = [D(u, y, .005)];
        for (let j = 1; j <= 5; j++) { const an = an0 + (hash(k, j, 7) - .5) * .7, l = (.12 + hash(k, j, 8) * .2) * grieta; u = clamp(u + Math.cos(an) * l, .08, dw - .08); y = clamp(y + Math.sin(an) * l * 1.3, .44, 2.81); pts.push(D(u, y, .005)); }
        const v = pts.map(p => P(...p)); if (v.every(Boolean)) { ctx.strokeStyle = fg(.95); ctx.lineWidth = 2; ctx.beginPath(); v.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); } }
      for (const rr0 of [.12, .26]) { const v = []; for (let k = 0; k <= 16; k++) { const an = k / 16 * 6.2832, r = rr0 * grieta * (1 + .25 * hash(k, 5)); v.push(P(...D(c0[0] + Math.cos(an) * r, c0[1] + Math.sin(an) * r * 1.2, .005))); } if (v.every(Boolean)) { ctx.strokeStyle = fg(.7); ctx.lineWidth = 1.5; ctx.beginPath(); v.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); } }
      const cc = P(...D(c0[0], c0[1], .005)); if (cc) disco(cc.x, cc.y, 5, 1);
      ctx.restore();
    }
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

  // ---------- mundo blanco: las dos pruebas ----------
  const F1 = { x0: 150, x1: 930, y0: 350, y1: 720 }, F2 = { x0: 150, x1: 930, y0: 860, y1: 1230 };
  const L1 = [[0, .7], [.14, .7], [.14, .48], [.28, .48], [.28, .3], [.42, .3], [.42, .08], [.56, .08], [.56, -.22], [.7, -.22], [.7, -.46], [.84, -.46], [.84, -.74], [1, -.74]];
  const L2 = [[0, 0], [.08, -.14], [.16, -.06], [.26, -.12], [.36, .02], [.46, -.02], [.56, .1], [.66, .2], [.76, .36], [.86, .52], [.94, .66], [1, .8]];
  const mapa = (F, [u, v]) => [lerp(F.x0 + 30, F.x1 - 30, u), (F.y0 + F.y1) / 2 - v * (F.y1 - F.y0) * .42];
  function marco(F, p, a, t) {
    if (a <= .01) return; ctx.save(); ctx.globalAlpha *= a;
    trazo([[F.x0, F.y0], [F.x0, F.y1], [F.x1, F.y1]], eio(p), 1, 3.5);
    const ym = (F.y0 + F.y1) / 2; linea(F.x0, ym, lerp(F.x0, F.x1, eio(p)), ym, .55, 2, [8, 8]);
    for (let k = 1; k <= 4; k++) { const x = lerp(F.x0, F.x1, k / 4.2); linea(x, F.y1 - 10, x, F.y1 + 10, .7 * clamp(p * 4 - k * .5), 2); linea(x, F.y0, x, F.y1, .08 * clamp(p * 4 - k * .5), 1.5); }
    for (let k = 0; k < 5; k++) { const y = lerp(F.y0 + 20, F.y1 - 20, k / 4); linea(F.x0 - 10, y, F.x0 + 10, y, .6 * clamp(p * 3 - k * .3), 2); }
    // flecha de tiempo
    const px = lerp(F.x0, F.x1, eio(p)); ctx.save(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 14, F.y1 - 9); ctx.lineTo(px, F.y1); ctx.lineTo(px - 14, F.y1 + 9); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function curva(F, pts, p, a, rayado, sube, t) {
    if (a <= .01 || p <= 0) return;
    const P2 = pts.map(q => mapa(F, q)), ym = (F.y0 + F.y1) / 2;
    if (rayado > 0) { ctx.save(); ctx.beginPath(); ctx.rect(F.x0, ym, F.x1 - F.x0, F.y1 - ym); ctx.clip(); ctx.beginPath(); ctx.moveTo(P2[0][0], ym); P2.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(P2.at(-1)[0], ym); ctx.closePath(); ctx.clip(); ctx.strokeStyle = fg(.35 * rayado * a); ctx.lineWidth = 2; for (let k = -30; k < 30; k++) { ctx.beginPath(); ctx.moveTo(F.x0 + k * 24, F.y1); ctx.lineTo(F.x0 + k * 24 + 260, F.y1 - 260); ctx.stroke(); } ctx.restore(); }
    trazo(P2, p, a, 6);
    // punta
    let total = 0; const L = []; for (let i = 1; i < P2.length; i++) { const d = Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1]); L.push(d); total += d; }
    let r = total * clamp(p), x = P2[0][0], y = P2[0][1]; for (let i = 1; i < P2.length && r > 0; i++) { const k = Math.min(1, r / L[i - 1]); x = lerp(P2[i - 1][0], P2[i][0], k); y = lerp(P2[i - 1][1], P2[i][1], k); r -= L[i - 1]; }
    disco(x, y, 12, a); disco(x, y, 5, 1, bg(a)); const pu = (t * 1.2) % 1; aro(x, y, 16 + pu * 30, a * .6 * (1 - pu), 2);
    if (p >= 1) { const ar = ap(t, 0, 0); const dir = sube ? -1 : 1; ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const ax = x + 46, ay = y + dir * 8; ctx.beginPath(); ctx.moveTo(ax, ay - dir * 34); ctx.lineTo(ax, ay + dir * 34); ctx.moveTo(ax - 16, ay + dir * 16); ctx.lineTo(ax, ay + dir * 34); ctx.lineTo(ax + 16, ay + dir * 16); ctx.stroke(); ctx.restore(); }
  }
  function manual(x, y, a, abre, lineas, t) {
    if (a <= .01) return; ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const w = 165, h = 220;
    // páginas (se ven al abrir)
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, -h / 2 + 10); ctx.quadraticCurveTo(s * w * .5, -h / 2 - 8, s * w, -h / 2 + 4); ctx.lineTo(s * w, h / 2 - 4); ctx.quadraticCurveTo(s * w * .5, h / 2 - 16, 0, h / 2 - 2); ctx.closePath();
      ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.stroke();
      for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(s * 6, h / 2 + k * 4); ctx.quadraticCurveTo(s * w * .5, h / 2 - 8 + k * 4, s * (w - 4), h / 2 + k * 3); ctx.strokeStyle = fg(.5); ctx.lineWidth = 1.5; ctx.stroke(); }
    }
    // contenido: pasos numerados con viñetas y un diagrama
    for (let k = 0; k < 5; k++) { const q = clamp(lineas * 5 - k); if (q <= 0) continue; const yy = -h / 2 + 40 + k * 36; disco(-w + 26, yy, 7, 1); linea(-w + 44, yy, -w + 44 + (w - 70) * q * (k % 2 ? .75 : 1), yy, .8, 4); }
    const q2 = clamp(lineas * 2 - .6); if (q2 > 0) { ctx.save(); ctx.globalAlpha *= q2; rr(26, -h / 2 + 30, 56, 40, 6); ctx.strokeStyle = fg(1); ctx.lineWidth = 2.5; ctx.stroke(); rr(w - 74, -h / 2 + 30, 56, 40, 6); ctx.stroke(); rr((w + 10) / 2 - 28, -h / 2 + 110, 56, 40, 6); ctx.stroke(); linea(82, -h / 2 + 50, w - 74, -h / 2 + 50, 1, 2); linea(54, -h / 2 + 70, (w + 10) / 2 - 10, -h / 2 + 110, 1, 2); linea(w - 46, -h / 2 + 70, (w + 10) / 2 + 10, -h / 2 + 110, 1, 2); for (let k = 0; k < 2; k++) linea(30, h / 2 - 60 + k * 26, w - 30 - k * 40, h / 2 - 60 + k * 26, .6, 3); ctx.restore(); }
    // tapa que se abre (gira sobre el lomo)
    const c = Math.cos(abre * Math.PI);
    if (c > -.98) { ctx.save(); ctx.scale(c, 1); rr(0, -h / 2 - 6, w + 8, h + 12, 10); ctx.fillStyle = c > 0 ? bg(1) : fg(.9); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3.5; ctx.stroke(); if (c > 0) { rr(26, -h / 2 + 30, w - 44, 56, 8); ctx.fillStyle = fg(1); ctx.fill(); linea(30, 20, w - 20, 20, .5, 3); linea(30, 44, w - 60, 44, .5, 3); aro(w / 2 + 4, 90, 18, 1, 3); } ctx.restore(); }
    linea(0, -h / 2 - 2, 0, h / 2 + 4, 1, 4);
    ctx.restore();
  }
  function herramientas(cx, cy, a, k, t, caida) {
    if (a <= .01) return;
    const P = camara({ yaw: -.5 + Math.sin(t * .8) * .35, pitch: -.32, dist: 9, ty: .7, f: 1500 * k, cx, cy: cy - caida });
    ctx.save(); ctx.globalAlpha *= a;
    const pared = (xx) => caja(P, 0, .1, 0, .04, .55, .4, { tono: .02, lw: 2.5 });
    // martillo y desarmador detrás
    linea3(P, [-.35, .6, .12], [-.75, 1.75, .12], 1, 9); linea3(P, [-.35, .6, .12], [-.75, 1.75, .12], 1, 9);
    caja(P, -.78, 1.62, .12, .34, .16, .1, { tono: .0, lw: 2.5 });
    linea3(P, [.2, .6, -.12], [.38, 1.55, -.12], 1, 4); caja(P, .17, .45, -.12, .07, .45, .07, { tono: .3, lw: 2 });
    // caja abierta (cajón con asa al centro)
    caja(P, 0, 0, 0, 1.0, .62, .45, { tono: .02, lw: 3 });
    poli3(P, [[-1, .62, -.45], [1, .62, -.45], [1, .62, .45], [-1, .62, .45]], { relleno: fg(.08), a: 1, lw: 3 });
    pared();
    caja(P, 0, .1, 0, .04, .55, .4, { tono: .02, lw: 2.5 });
    poli3(P, [[0, 1.0, -.38], [0, 1.0, .38], [0, 1.28, .3], [0, 1.28, -.3]], { relleno: bg(1), a: 1, lw: 2.5 });
    poli3(P, [[0, 1.1, -.24], [0, 1.1, .24], [0, 1.2, .2], [0, 1.2, -.2]], { relleno: fg(.15), a: 1, lw: 2 });
    linea3(P, [0, .62, -.38], [0, 1.0, -.38], 1, 2.5); linea3(P, [0, .62, .38], [0, 1.0, .38], 1, 2.5);
    // llave inglesa que asoma
    linea3(P, [.55, .5, .05], [.75, 1.5, .05], 1, 12); linea3(P, [.55, .5, .05], [.75, 1.5, .05], 1, 12);
    const wp = P(.78, 1.62, .05); if (wp) { const r = wp.s * .17; ctx.save(); ctx.strokeStyle = fg(1); ctx.lineWidth = r * .55; ctx.beginPath(); ctx.arc(wp.x, wp.y, r, -.5 * Math.PI + .9, 1.5 * Math.PI - .9); ctx.stroke(); ctx.restore(); }
    // pestillos al frente
    for (const xx of [-.6, .6]) caja(P, xx, .4, -.47, .1, .14, .02, { tono: .4, lw: 2 });
    // cotas
    const b0 = P(-1, 0, -.45), b1 = P(1, 0, -.45); if (b0 && b1) { linea(b0.x, b0.y + 26, b1.x, b1.y + 26, .6, 1.5); linea(b0.x, b0.y + 16, b0.x, b0.y + 36, .6, 1.5); linea(b1.x, b1.y + 16, b1.x, b1.y + 36, .6, 1.5); }
    ctx.restore();
  }

  PARTE(3, {
    cues: q => ({
      pero: q.ini(5), bueno: q(5, 'bueno'), repitieron: q(5, 'repitieron'), prueba: q(5, 'prueba'), instrucciones: q(5, 'instrucciones'), herramientas: q(5, 'herramientas'), tienda: q(5, 'tienda'), perder: q(5, 'perder'),
      s6: q.ini(6), leccion: q(6, 'lección'), negocio: q(6, 'negocio'), misma: q(6, 'misma'), suelta: q(6, 'suelta'), quiebra: q(6, 'quiebra'), con: q(6, 'Con'), estructura: q(6, 'estructura'), te: q(6, 'te', 1), la: q(6, 'la', 3), saca: q(6, 'saca'), adelante: q(6, 'adelante'),
      s7: q.ini(7), quieres: q(7, 'quieres'), ia: q(7, 'IA'), negocio7: q(7, 'negocio'), sigueme: q(7, 'sígueme'),
    }),
    blanco: C => [[C.a, C.s6 - .1]],
    sfx: C => [
      ['flash', C.a - .05, .45], ['descenso', C.pero + .3, .45], ['pop', C.repitieron, .4], ['pagina', C.instrucciones - .1, .5], ['golpe', C.herramientas + .1, .45], ['ascenso', C.tienda - .1, .5],
      ['flash', C.s6 - .15, .5], ['caida', C.suelta, .5], ['cristal', C.quiebra - .05, .55], ['escaner', C.con - .05, .45], ['encendido', C.quieres - .05, .5], ['pop', C.sigueme - .08, .5], ['clic', C.sigueme + .5, .55],
    ],
    dibuja(t, C) {
      if (INV) {
        const dz = 1 + .025 * Math.sin(t * .5); ctx.save(); ctx.translate(540 + Math.sin(t * .4) * 4, 960); ctx.scale(dz, dz); ctx.translate(-540, -960);
        // prueba 1: cae en escalones
        const a1 = ap(t, C.a - .1, .2), p1 = pr(t, C.pero, C.bueno + .5);
        marco(F1, pr(t, C.a - .1, C.pero + .2), a1, t);
        etiqueta('PRUEBA 1', F1.x0, F1.y0 - 38, { a: ap(t, C.pero, .25), al: 'left', solida: false, z: 28 });
        curva(F1, L1, p1, a1, ap(t, C.pero + .9, .4), false, t);
        // prueba 2
        const a2 = ap(t, C.repitieron - .05, .3);
        marco(F2, pr(t, C.repitieron - .05, C.prueba + .4), a2, t);
        etiqueta('PRUEBA 2', F2.x0, F2.y0 - 38, { a: ap(t, C.prueba - .05, .25), al: 'left', solida: true, z: 28 });
        curva(F2, L2, eio(pr(t, C.tienda - .25, C.perder + .45)), a2, 0, true, t);
        // manual y caja de herramientas
        const am = ap(t, C.instrucciones - .15, .25), ah = ap(t, C.herramientas - .15, .25);
        const ym = 1450 - (1 - eo(pr(t, C.instrucciones - .15, C.instrucciones + .2))) * 260;
        manual(320, ym, am, eio(pr(t, C.instrucciones + .15, C.instrucciones + .55)), pr(t, C.instrucciones + .4, C.herramientas + .3), t);
        herramientas(770, 1500, ah, .95, t, Math.pow(1 - eo(pr(t, C.herramientas - .15, C.herramientas + .2)), 2) * 300);
        // flujo hacia la gráfica 2
        const fl = ap(t, C.herramientas + .3, .4);
        if (fl > 0) for (const [x0, y0] of [[320, 1320], [770, 1320]]) {
          const c = [[x0, y0], [x0, 1270], [540, 1290], [540, 1236]], B = u => { const m = 1 - u; return [m * m * m * c[0][0] + 3 * m * m * u * c[1][0] + 3 * m * u * u * c[2][0] + u * u * u * c[3][0], m * m * m * c[0][1] + 3 * m * m * u * c[1][1] + 3 * m * u * u * c[2][1] + u * u * u * c[3][1]]; };
          ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = fg(.55 * fl); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(...c[0]); ctx.bezierCurveTo(...c[1], ...c[2], ...c[3]); ctx.stroke(); ctx.restore();
          for (let k = 0; k < 3; k++) { const u = (t * .8 + k / 3) % 1, [x, y] = B(u); disco(x, y, 6, fl * Math.sin(u * Math.PI)); }
        }
        // esquinas de plano
        for (const [x, y, sx, sy] of [[86, 260, 1, 1], [994, 260, -1, 1], [86, 1640, 1, -1], [994, 1640, -1, -1]]) { linea(x, y, x + sx * 50, y, a1 * .8, 2.5); linea(x, y, x, y + sy * 50, a1 * .8, 2.5); }
        ctx.restore();
        return;
      }
      // ---- mundo negro: la lección y el cierre ----
      const cierre = eio(pr(t, C.s7 - .1, C.s7 + .9)), sac = pr(t, C.quiebra - .05, C.quiebra + .5), sacude = Math.sin(sac * Math.PI * 9) * (1 - sac) * .12;
      const P = camara({ yaw: -.3 + Math.sin(t * .45) * .1 + sacude * .5, pitch: -.12 - .04 * Math.sin(t * .3), dist: lerp(lerp(12, 8.6, eo(pr(t, C.s6 - .1, C.leccion + .3))), 9.8, cierre), tx: .3 + sacude, ty: 2.05, tz: 0, f: 1500, cx: 540, cy: lerp(880, 790, cierre) });
      const abre = eo(pr(t, C.suelta - .15, C.suelta + .25)) * .26 * (1 - eio(pr(t, C.con - .05, C.con + .35)));
      const llena = r => C.con + .2 + r * .32;
      const item = (r, i) => {
        const n = r * 5 + i, h1 = hash(n, 2, 31), h2 = hash(n, 3, 31);
        const tr = llena(r) + i * .055, nuevo = pr(t, tr, tr + .22);
        if (t >= tr) return { k: nuevo, e: back(nuevo) };
        if (h1 < .3) return null;                          // huecos del desorden
        const fall = pr(t, C.suelta + h2 * .7, C.suelta + h2 * .7 + .65), g = fall * fall;
        const rot = (h2 - .5) * .9 + fall * (h1 - .5) * 8;
        return { k: 1 - pr(fall, .7, 1), dx: (h1 - .5) * .14 + fall * (h2 - .5) * 1.4, dy: -g * (REP[r] + .3), dz: -fall * 1.3, rot, tipo: Math.floor(h1 * 4) };
      };
      const luz = eio(pr(t, C.quieres - .05, C.quieres + .4)) + .15 * pr(t, C.adelante, C.adelante + .4);
      const pant = Q => { const p = Q(0, 0); if (!p) return; const u = eio(pr(t, C.ia - .1, C.ia + .4)); if (u > 0) { ctx.save(); ctx.strokeStyle = fg(.95); ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const q = Q(-.32 + k * .08, -.16 + Math.pow(k / 8, 1.6) * .3 * u); if (q) k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke(); ctx.restore(); } const c = Q(-.2, .08); if (c) for (let k = 0; k < 8; k++) { const an = k * .785 + t, r = c.s * .06 * (.6 + .4 * u); linea(c.x + Math.cos(an) * r * .3, c.y + Math.sin(an) * r * .3, c.x + Math.cos(an) * r, c.y + Math.sin(an) * r, .9, 2.5); } };
      const a0 = ap(t, C.s6 - .1, .3);
      if (luz > .01) { const b = P(0, .01, -.9); if (b) { const g = ctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, 430); g.addColorStop(0, fg(.13 * luz)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } }
      nevera(P, t, { a: a0, item, puerta: abre, grieta: eo(pr(t, C.quiebra - .05, C.quiebra + .3)) * (1 - pr(t, C.con, C.con + .3)), luz: .12 + luz * .75, pantalla: pant, piso: 1 });
      // la estructura: barrido de escáner y guías
      const sc = pr(t, C.con - .05, C.estructura + .5);
      if (sc > 0 && sc < 1) { const top = P(0, 3.4, -.76), bot = P(0, 0, -.76); if (top && bot) { const y = lerp(top.y - 30, bot.y + 30, eio(sc)); ctx.save(); ctx.shadowColor = fg(1); ctx.shadowBlur = 30; linea(220, y, 860, y, .95, 4); ctx.restore(); } }
      const gu = ap(t, C.con, .3) * sal(t, C.s7, .4);
      if (gu > 0) for (let i = 0; i < 5; i++) { const x = -.64 + i * .32, p0 = P(x, .4, -.8), p1 = P(x, 2.86, -.8); if (p0 && p1) linea(p0.x, p0.y, p1.x, p1.y, .35 * gu, 1.5, [5, 7]); }
      // golpe final en cursiva (una de dos permitidas)
      const fa = sal(t, C.s7 - .1, .3), o = { f: 'serif', z: 100, a: fa };
      if (fa > 0) {
        frase([['Con ', C.con], ['estructura,', C.estructura]], 540, 1450, t, o);
        frase([['te ', C.te], ['la ', C.la], ['saca ', C.saca], ['adelante.', C.adelante]], 540, 1560, t, o);
      }
      // rayos de luz al encender
      if (luz > .01) { const c0 = P(0, 1.6, -.8); if (c0) for (let k = 0; k < 14; k++) { const an = k / 14 * 6.2832 + t * .15, r0 = 300, r1 = 300 + 80 * luz + 30 * Math.sin(t * 3 + k); linea(c0.x + Math.cos(an) * r0, c0.y + Math.sin(an) * r0 * 1.15, c0.x + Math.cos(an) * r1, c0.y + Math.sin(an) * r1 * 1.15, .35 * luz, 2.5); } }
      seguir(t, C.sigueme);
    },
  });
})();
