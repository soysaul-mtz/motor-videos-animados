// 02 · La tiendita de Claude · parte 2 (pantallas 3 y 4)
// El refrigerador se llena de cubos de metal hasta reventar → etiqueta cortada con tijeras → cupones → el saco vacío camina a entregar pedidos.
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
        const { k = 1, e = 1, dx = 0, dy = 0, rot = 0, tipo = TIPO[r] } = it; if (k <= .01) continue;
        const p = P(-.64 + i * .32 + dx, y + .015 + dy, -.32); if (p) producto(tipo, p.x, p.y, p.s * e, k, rot, hash(r, i, 3));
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

  // ---------- cubo de metal pulido (3D, gira en dos ejes) ----------
  const LUZ3 = (() => { const v = [-.45, .8, -.4], n = Math.hypot(...v); return v.map(x => x / n); })();
  function cubo(P, cx, cy, cz, h, ry, rx, a, t, lw = 2) {
    if (a <= .01 || h <= .002) return;
    const cr = Math.cos(ry), sr = Math.sin(ry), cq = Math.cos(rx), sq = Math.sin(rx);
    const X = (x, y, z) => { const y1 = y * cq - z * sq, z1 = y * sq + z * cq; return [cx + x * cr + z1 * sr, cy + y1, cz - x * sr + z1 * cr]; };
    const V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => X(x * h, y * h, z * h));
    const Pv = V.map(p => P(...p)); if (Pv.some(p => !p)) return;
    const F = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]];
    const caras = F.map(f => ({ f, z: f.reduce((s, i) => s + Pv[i].z, 0) })).sort((p, q) => q.z - p.z);
    ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
    caras.forEach(({ f }, n) => {
      const A = V[f[0]], B = V[f[1]], D = V[f[3]], u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [D[0] - A[0], D[1] - A[1], D[2] - A[2]];
      const nx = u[1] * w[2] - u[2] * w[1], ny = u[2] * w[0] - u[0] * w[2], nz = u[0] * w[1] - u[1] * w[0], nl = Math.hypot(nx, ny, nz) || 1;
      const lum = .18 + .82 * Math.abs((nx * LUZ3[0] + ny * LUZ3[1] + nz * LUZ3[2]) / nl);
      ctx.beginPath(); f.forEach((i, k) => k ? ctx.lineTo(Pv[i].x, Pv[i].y) : ctx.moveTo(Pv[i].x, Pv[i].y)); ctx.closePath();
      ctx.fillStyle = G(16 + 105 * lum); ctx.fill(); ctx.strokeStyle = fg(.9); ctx.lineWidth = lw; ctx.stroke();
      if (n >= 3) { // reflejo pulido
        const Bl = (s, v) => { const p0 = Pv[f[0]], p1 = Pv[f[1]], p2 = Pv[f[2]], p3 = Pv[f[3]]; return [lerp(lerp(p0.x, p1.x, s), lerp(p3.x, p2.x, s), v), lerp(lerp(p0.y, p1.y, s), lerp(p3.y, p2.y, s), v)]; };
        const b = .3 + .25 * Math.sin(t * 1.3 + n + cx * 3);
        ctx.beginPath(); [[b, 0], [b + .16, 0], [0, b + .16], [0, b]].forEach(([s, v], k) => { const [x, y] = Bl(s, v); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fillStyle = fg(.14 + .2 * lum); ctx.fill();
        ctx.beginPath(); [[b + .26, 0], [b + .31, 0], [0, b + .31], [0, b + .26]].forEach(([s, v], k) => { const [x, y] = Bl(s, v); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fillStyle = fg(.15); ctx.fill();
      }
    });
    ctx.restore();
  }

  // ---------- 2D: empleado, globo, etiqueta, tijeras, cupones ----------
  function empleado(x, y, a, t) {
    if (a <= .01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineWidth = 3.5; ctx.strokeStyle = fg(1); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.arc(x, y + 150, 105, Math.PI, 0); ctx.lineTo(x + 105, y + 175); ctx.lineTo(x - 105, y + 175); ctx.closePath(); ctx.fillStyle = G(30); ctx.fill(); ctx.stroke();
    disco(x, y, 58, 1, G(40)); aro(x, y, 58, 1, 3.5);
    linea(x - 22, y - 6, x - 10, y - 6, 1, 4); linea(x + 10, y - 6, x + 22, y - 6, 1, 4);
    ctx.beginPath(); ctx.arc(x, y + 14, 22, .15, Math.PI - .15); ctx.stroke();
    linea(x - 40, y + 80, x, y + 140, .7, 2.5); linea(x + 40, y + 80, x, y + 140, .7, 2.5); rr(x - 18, y + 130, 36, 44, 6); ctx.fillStyle = fg(.85); ctx.fill();
    for (let k = 0; k < 3; k++) { const an = -2.2 + k * .35, r0 = 78 + 6 * Math.sin(t * 9 + k); linea(x + Math.cos(an) * r0, y + Math.sin(an) * r0, x + Math.cos(an) * (r0 + 22), y + Math.sin(an) * (r0 + 22), .8, 3); }
    ctx.restore();
  }
  function cuboIcono(x, y, s, a, g) {
    const P = camara({ yaw: g, pitch: -.5, dist: 6, f: s * 6 / 1.2, cx: x, cy: y });
    const V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(v => P(...v));
    for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) linea(V[i].x, V[i].y, V[j].x, V[j].y, a, 3.5);
  }
  function globo(x, y, w, h, a, k) {
    if (a <= .01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= a;
    rr(-w / 2, -h / 2, w, h, 44); ctx.fillStyle = G(14); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w / 2 + 50, h / 2 - 2); ctx.lineTo(-w / 2 - 30, h / 2 + 50); ctx.lineTo(-w / 2 + 110, h / 2 - 2); ctx.fillStyle = G(14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = G(14); ctx.fillRect(-w / 2 + 52, h / 2 - 6, 56, 8);
    ctx.restore();
  }
  const ETQ = [[-235, 0], [-165, -135], [235, -135], [235, 135], [-165, 135]];
  function etiquetaPrecio(x, y, rot, a, corte, cae, t) {
    if (a <= .01) return;
    const caminar = (fn) => { ctx.beginPath(); ETQ.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fn(); };
    const cuerpo = () => {
      caminar(() => { ctx.fillStyle = G(16); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 4; ctx.stroke(); });
      aro(-160, 0, 20, 1, 3.5); disco(-160, 0, 20, 1, bg(1)); aro(-160, 0, 20, 1, 3.5);
      ctx.save(); ctx.translate(-50, -10); cuboIcono(0, 0, 62, 1, t * .9); ctx.restore();
      for (let k = 0; k < 22; k++) { const bw = 2 + Math.floor(hash(k, 4) * 3) * 2.5; ctx.fillStyle = fg(.95); ctx.fillRect(70 + k * 6.6, -80, bw, 125); }
      linea(70, 70, 215, 70, .6, 3); linea(70, 95, 180, 95, .6, 3);
    };
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
    if (corte < 1) { cuerpo(); }
    else {
      ctx.save(); ctx.beginPath(); ctx.rect(-300, -200, 340, 400); ctx.clip(); cuerpo(); ctx.restore();
      ctx.save(); const dy = cae * cae * 1600; ctx.translate(40 + cae * 120, dy); ctx.rotate(cae * 1.4); ctx.translate(-40, 0); ctx.beginPath(); ctx.rect(40, -200, 260, 400); ctx.clip(); cuerpo(); ctx.restore();
    }
    if (corte > 0 && corte < 1) { linea(40, -135, 40, 135, .9, 2.5, [10, 9]); linea(40, 135, 40, lerp(135, -135, corte), 1, 4); }
    else if (corte <= 0) linea(40, -135, 40, 135, .45, 2, [10, 9]);
    ctx.restore();
  }
  function tijeras(x, y, rot, abre, a) {
    if (a <= .01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
    for (const s of [-1, 1]) {
      ctx.save(); ctx.rotate(s * abre);
      ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(s * 14, 0); ctx.lineTo(s * 4, -175); ctx.lineTo(-s * 8, -60); ctx.closePath(); ctx.fillStyle = G(200); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-s * 6, 14); ctx.lineTo(-s * 26, 60); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-s * 36, 96, 30, 38, s * .3, 0, 6.2832); ctx.fillStyle = G(20); ctx.fill(); ctx.lineWidth = 8; ctx.stroke(); ctx.lineWidth = 3;
      ctx.restore();
    }
    disco(0, 0, 9, 1, fg(1)); disco(0, 0, 4, 1, bg(1));
    ctx.restore();
  }
  function porciento(x, y, r, a) { linea(x - r, y + r, x + r, y - r, a, 3.5); aro(x - r * .65, y - r * .6, r * .32, a, 3); aro(x + r * .65, y + r * .6, r * .32, a, 3); }
  function cupon(x, y, k, rot, a, grande = 0) {
    if (a <= .01 || k <= .01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= a;
    const w = grande ? 620 : 180, h = grande ? 300 : 96, st = grande ? 120 : 44;
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, -h * .12); ctx.arc(w / 2, 0, h * .12, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.lineTo(-w / 2, h * .12); ctx.arc(-w / 2, 0, h * .12, Math.PI / 2, -Math.PI / 2, true); ctx.closePath();
    ctx.fillStyle = grande ? G(18) : G(30); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = grande ? 4 : 3; ctx.stroke();
    linea(-w / 2 + st, -h / 2 + 10, -w / 2 + st, h / 2 - 10, .8, grande ? 3 : 2, grande ? [6, 10] : [4, 6]);
    if (grande) { rr(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, 26); ctx.setLineDash([14, 12]); ctx.strokeStyle = fg(.45); ctx.lineWidth = 2.5; ctx.stroke(); ctx.setLineDash([]); porciento(-w / 2 + st / 2, 0, 26, 1); }
    else { porciento(-w / 2 + st / 2, 0, 12, 1); linea(-w / 2 + st + 18, -14, w / 2 - 26, -14, .7, 5); linea(-w / 2 + st + 18, 10, w / 2 - 60, 10, .45, 5); }
    ctx.restore();
  }

  // ---------- saco en su gancho (3D extruido) ----------
  const TORSO = [[-.22, 0], [-.9, -.24], [-.84, -.72], [-.76, -1.5], [-.8, -2.36], [0, -2.44], [.8, -2.36], [.76, -1.5], [.84, -.72], [.9, -.24], [.22, 0], [0, -.12]];
  const MANGA = [[0, 0], [.17, -.12], [.24, -1.62], [-.09, -1.68], [-.13, -.56]];
  function extruir(P, pts, d, X, tonos, lw = 2) {
    const fr = pts.map(([x, y]) => P(...X(x, y, -d))), bk = pts.map(([x, y]) => P(...X(x, y, d)));
    if (fr.some(p => !p) || bk.some(p => !p)) return null;
    const av = v => v.reduce((s, p) => s + p.z, 0) / v.length, caras = [{ v: bk, z: av(bk) + 9, c: tonos[2] }];
    for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length, v = [fr[i], fr[j], bk[j], bk[i]]; caras.push({ v, z: av(v), c: tonos[1] }); }
    caras.push({ v: fr, z: av(fr) - 9, c: tonos[0] });
    caras.sort((p, q) => q.z - p.z);
    ctx.save(); ctx.lineJoin = 'round';
    for (const { v, c } of caras) { ctx.beginPath(); v.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = fg(.9); ctx.lineWidth = lw; ctx.stroke(); }
    ctx.restore(); return fr;
  }
  function saco(P, t, o) {
    const { x, y, ry, lean, k, swing, corbata, brillo, a, paquete } = o; if (a <= .01) return;
    const cl = Math.cos(lean), sl = Math.sin(lean), cr = Math.cos(ry), sr = Math.sin(ry);
    const X = (lx, ly, lz) => { lx *= k; ly *= k; lz *= k; const x1 = lx * cl - ly * sl, y1 = lx * sl + ly * cl; return [x + x1 * cr + lz * sr, y + y1, -x1 * sr + lz * cr]; };
    const mangaX = (lado, sw) => { const cs = Math.cos(sw * lado), sn = Math.sin(sw * lado), sx = .86 * lado, sy = -.24; return (lx, ly, lz) => { const mx = lx * lado; return X(sx + mx * cs - ly * sn, sy + mx * sn + ly * cs, lz); }; };
    const tonos = [G(58), G(30), G(20)];
    ctx.save(); ctx.globalAlpha *= a;
    const cerca = sr > 0 ? 1 : -1; // la manga que queda más cerca de la cámara se dibuja al final
    extruir(P, MANGA, .14, mangaX(-cerca, swing), [G(48), G(26), G(18)]);
    const fr = extruir(P, TORSO, .17, X, tonos, 2.2);
    if (fr) {
      const Z = -.175, Fp = pts => pts.map(([px, py]) => X(px, py, Z));
      poli3(P, Fp([[-.13, -.06], [.13, -.06], [0, -1.12]]), { relleno: G(200), a: .9, lw: 1.5 });
      if (corbata > .01) { // corbata: nudo y hoja
        const sw = Math.sin(t * 5) * .07 * corbata, tk = corbata, T2 = ([px, py]) => { const yy = py * tk, xx = px + (py + .14) * sw; return [xx, yy]; };
        poli3(P, Fp([[-.07, -.08], [.07, -.08], [.05, -.2], [-.05, -.2]].map(T2)), { relleno: G(25), a: 1, lw: 1.8 });
        poli3(P, Fp([[-.05, -.2], [.05, -.2], [.12, -.86], [0, -1.0], [-.12, -.86]].map(T2)), { relleno: G(25), a: 1, lw: 1.8 });
        for (let s = 0; s < 5; s++) poli3(P, Fp([[-.1, -.34 - s * .13], [.1, -.28 - s * .13], [.1, -.32 - s * .13], [-.1, -.38 - s * .13]].map(T2)), { relleno: G(150, .8), a: 0 });
      }
      for (const s of [-1, 1]) poli3(P, Fp([[-.22 * s, 0], [-.5 * s, -.38], [-.37 * s, -.46], [-.43 * s, -.6], [-.02 * s, -1.2], [-.13 * s, -.06]]), { relleno: G(38), a: .95, lw: 1.8 });
      linea3(P, X(0, -1.2, Z), X(.02, -2.43, Z), .8, 2);
      for (const by of [-1.38, -1.66]) { const p = P(...X(.07, by, Z)); if (p) { disco(p.x, p.y, p.s * .035, 1, G(200)); aro(p.x, p.y, p.s * .035, 1, 1.5); } }
      for (const s of [-1, 1]) linea3(P, X(s * .62, -1.86, Z), X(s * .26, -1.9, Z), .8, 2.5);
      poli3(P, Fp([[.38, -.78], [.62, -.76], [.62, -.84], [.38, -.86]]), { relleno: G(62), a: .9, lw: 1.5 });
      poli3(P, Fp([[.43, -.78], [.5, -.66], [.56, -.77]]), { relleno: G(235), a: .9, lw: 1.2 });
      if (brillo > 0 && brillo < 1) { ctx.save(); ctx.beginPath(); fr.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.clip(); const c0 = P(...X(lerp(-1.6, 1.6, brillo), -1.2, Z)); if (c0) { ctx.translate(c0.x, c0.y); ctx.rotate(.5); const g = ctx.createLinearGradient(-c0.s * .3, 0, c0.s * .3, 0); g.addColorStop(0, fg(0)); g.addColorStop(.5, fg(.45)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(-c0.s * .3, -1500, c0.s * .6, 3000); } ctx.restore(); }
    }
    extruir(P, MANGA, .14, mangaX(cerca, swing), [G(48), G(26), G(18)]);
    for (const lado of [-1, 1]) { const M = mangaX(lado, swing); for (const s of [-.2, -.26]) linea3(P, M(-.07, -1.5 + s * 0, -.15), M(.22, -1.46, -.15), 0, 1); const b = P(...M(.12, -1.5, -.145)); if (b) disco(b.x, b.y, b.s * .025, .9); }
    // gancho
    ctx.save(); ctx.strokeStyle = fg(1); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
    const gp = [[0, -.04], [0, .22]]; for (let i = 0; i <= 14; i++) { const an = Math.PI - i / 14 * 4.2; gp.push([.11 + Math.cos(an) * .11, .32 + Math.sin(an) * .11]); }
    gp.map(([px, py]) => P(...X(px, py, 0))).forEach((p, i) => { if (p) i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.stroke(); ctx.restore();
    linea3(P, X(-.2, .01, -.02), X(.2, .01, -.02), .9, 5);
    // el paquete que va a entregar
    if (paquete > .01) { const M = mangaX(1, swing), c = M(.07, -1.72, 0), e = back(paquete); caja(P, c[0] + .05, c[1] - .46 * e, c[2] - .1, .3 * e, .46 * e, .24 * e, { tono: .35, lw: 2.2 }); const q0 = P(c[0] + .05, c[1] - .46 * e + .46 * e + .001, c[2] - .1 - .24 * e), q1 = P(c[0] + .05, c[1] - .46 * e, c[2] - .1 - .24 * e - .001); if (q0 && q1) linea(q0.x, q0.y, q1.x, q1.y, .9, 5); const l0 = P(c[0] - .2 * e, c[1] - .18 * e, c[2] - .1 - .245 * e), l1 = P(c[0] - .02 * e, c[1] - .32 * e, c[2] - .1 - .245 * e); if (l0 && l1) { ctx.fillStyle = fg(.8); ctx.fillRect(Math.min(l0.x, l1.x), Math.min(l0.y, l1.y), Math.abs(l1.x - l0.x), Math.abs(l1.y - l0.y)); } }
    ctx.restore();
  }
  function puertaSalida(P, t, a) {
    if (a <= .01) return; ctx.save(); ctx.globalAlpha *= a;
    const x0 = 5.7, x1 = 7.1, zz = .6, hh = 3.1;
    poli3(P, [[x0, 0, zz], [x1, 0, zz], [x1, hh, zz], [x0, hh, zz]], { relleno: fg(.75 + .1 * Math.sin(t * 2)), a: 1, lw: 2 });
    for (let k = 0; k < 6; k++) { const yy = .3 + k * .48; linea3(P, [x0 + .05, yy, zz + .01], [x1 - .05, yy + .2, zz + .01], .15, 2); }
    // luz que sale al piso
    poli3(P, [[x0, .005, zz], [x1, .005, zz], [x1 + .9, .005, zz - 3.2], [x0 - 1.4, .005, zz - 3.2]], { relleno: fg(.08), a: 0 });
    // hoja de la puerta abierta hacia afuera
    const an = .95 + .04 * Math.sin(t * 1.5), L = x1 - x0, H = (u, y) => [x1 - Math.cos(an) * u, y, zz - Math.sin(an) * u];
    poli3(P, [H(0, 0), H(L, 0), H(L, hh - .05), H(0, hh - .05)], { relleno: G(38), a: 1, lw: 2.5 });
    for (const [y0, y1] of [[.3, 1.35], [1.65, 2.8]]) poli3(P, [H(.18, y0), H(L - .18, y0), H(L - .18, y1), H(.18, y1)], { relleno: G(55), a: .7, lw: 1.5 });
    const pm = P(...H(L - .15, 1.5)); if (pm) { disco(pm.x, pm.y, pm.s * .05, 1); }
    caja(P, x0 - .09, 0, zz, .09, hh + .15, .14, { tono: .5 }); caja(P, x1 + .09, 0, zz, .09, hh + .15, .14, { tono: .5 }); caja(P, (x0 + x1) / 2, hh, zz, (x1 - x0) / 2 + .18, .15, .14, { tono: .5 });
    ctx.restore();
  }

  PARTE(2, {
    cues: q => {
      const C = { hizo: q.ini(3), empleado: q(3, 'empleado'), pidio: q(3, 'pidió'), broma: q(3, 'broma'), cubo: q(3, 'cubo'), metal: q(3, 'metal'), compro: q(3, 'compró'), monton: q(3, 'montón'), vendio: q(3, 'vendió'), baratos: q(3, 'baratos'), costaron: q(3, 'costaron'), tambien: q(3, 'También'), repartio: q(3, 'repartió'), descuentos: q(3, 'descuentos'), pidiera: q(3, 'pidiera'),
        s4: q.ini(4), mismo: q(4, 'mismo'), entregar: q(4, 'entregar'), persona: q(4, 'persona'), saco: q(4, 'saco'), corbata: q(4, 'corbata') };
      C.reventar = C.monton + .55; return C;
    },
    sfx: C => [
      ['whoosh', C.hizo - .1, .4], ['notificacion', C.pidio, .45], ['golpe_grave', C.cubo + .15, .55], ['caida', C.compro, .5], ['cristal', C.reventar - .05, .55],
      ['papel', C.vendio - .05, .4], ['rasgar', C.baratos + .1, .5], ['viento', C.repartio, .45], ['pop', C.descuentos - .05, .5],
      ['whoosh', C.s4 - .1, .4], ['golpe', C.s4 + .35, .4], ['pop', C.entregar, .45], ['campanilla', C.corbata, .4],
    ],
    dibuja(t, C) {
      // --- cámara ---
      const zc = eio(pr(t, C.cubo - .2, C.cubo + .4)) * (1 - eio(pr(t, C.compro - .1, C.compro + .5)));
      const af = eio(pr(t, C.compro, C.reventar + .3)), pan = eio(pr(t, C.s4 - .15, C.s4 + .8));
      const t0 = C.persona, hopP = Math.max(0, t - t0) * 2.3, hopF = hopP % 1, salta = t > t0 ? 1 : 0;
      const jx = lerp(3.15, 5.0, eio(pr(t, t0, C.b + .3))), jy = 3.35 + 5.5 * Math.pow(1 - eo(pr(t, C.s4, C.s4 + .4)), 2) + .36 * Math.sin(hopF * Math.PI) * salta;
      let tg = [.3, 2.0, 0], dist = 7.9 - .4 * pr(t, C.a, C.cubo);
      tg = tg.map((v, i) => lerp(v, [0, 1.9, -1.6][i], zc)); dist = lerp(dist, 6.8, zc) + 1.3 * af;
      tg = tg.map((v, i) => lerp(v, [jx + .5, 2.15, 0][i], pan)); dist = lerp(dist, 6.6, pan);
      const P = camara({ yaw: lerp(-.34 + Math.sin(t * .45) * .08, -.12 + Math.sin(t * .5) * .06, pan), pitch: lerp(-.1 - .08 * af, -.06, pan), dist, tx: tg[0], ty: tg[1], tz: tg[2], f: 1500, cx: 540, cy: lerp(1200, 1110, pan) });
      // --- piso ---
      for (let i = -5; i <= 12; i++) linea3(P, [i * .8 - 1, 0, -5], [i * .8 - 1, 0, 3], .08, 1.2);
      for (let j = -7; j <= 4; j++) linea3(P, [-5, 0, j * .66], [9, 0, j * .66], .08, 1.2);
      puertaSalida(P, t, ap(t, C.s4 + .2, .5));
      // --- refrigerador: lo que quedó de la parte 1 y luego los cubos ---
      const ORD = Array.from({ length: 20 }, (_, n) => n).sort((x, y) => hash(x, 1, 9) - hash(y, 1, 9)), queda = new Set(ORD.slice(18));
      const item = (r, i) => queda.has(r * 5 + i) ? { k: sal(t, C.compro, .25) } : null;
      const ORDC = Array.from({ length: 40 }, (_, n) => n).sort((x, y) => hash(x, 3, 5) - hash(y, 3, 5)), tC = {}; ORDC.forEach((n, j) => tC[n] = lerp(C.compro + .1, C.reventar - .1, j / 39));
      const hC = .125;
      const repisa = (r, y) => { for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) { const n = r * 10 + j * 5 + i, tc = tC[n], u = pr(t, tc, tc + .16); if (u <= 0) continue; const temb = pr(t, C.reventar - .3, C.reventar) * (1 - pr(t, C.reventar, C.reventar + .3)) * Math.sin(t * 60 + n) * .02; cubo(P, -.64 + i * .32 + temb, y + hC + j * 2 * hC + (1 - eo(u)) * .35, -.28, hC * (.6 + .4 * back(u)), (hash(n, 2) - .5) * .5, 0, 1, t, 1.4); } };
      const vibra = pr(t, C.compro + .4, C.reventar) * (1 - pr(t, C.reventar, C.reventar + .15));
      const puerta = clamp(Math.sin(t * 50) * .015 * vibra + back(pr(t, C.reventar, C.reventar + .4)) * .82, 0, 1);
      nevera(P, t, { item, repisa, puerta, grieta: eo(pr(t, C.reventar - .25, C.reventar + .1)), piso: 0, luz: .15 });
      // cubos que se salen al reventar
      const sal7 = [];
      for (let i = 0; i < 7; i++) { const u = pr(t, C.reventar + i * .04, C.reventar + .55 + i * .04); if (u <= 0) continue; const x0 = -.6 + hash(i, 1) * 1.2, y0 = REP[i % 4] + .2, z0 = -.5, x1 = -1.7 + hash(i, 2) * 3.2, z1 = -1.1 - hash(i, 3) * 1.6, b = u < 1 ? 0 : 0; sal7.push({ x: lerp(x0, x1, u), y: lerp(y0, hC, u * u) + 1.1 * u * (1 - u), z: lerp(z0, z1, u), r: u * (2 + hash(i, 4) * 3) + hash(i, 5), q: u * 3 * (hash(i, 6) - .5) + b }); }
      sal7.sort((p, q) => q.z - p.z).forEach(c => cubo(P, c.x, c.y, c.z, hC, c.r, c.q, 1, t, 1.6));
      // el cubo grande que pidió el empleado
      const ag = ap(t, C.cubo - .12, .1) * (1 - pr(t, C.compro + .3, C.compro + .4));
      if (ag > 0) {
        const u = pr(t, C.cubo - .12, C.cubo + .2), v = eio(pr(t, C.compro - .1, C.compro + .38));
        const y = 1.9 + 5.5 * Math.pow(1 - u, 2), cx = lerp(0, -.64, v), cy = lerp(y, REP[0] + hC, v), cz = lerp(-2.4, -.28, v), h = lerp(.62, hC, v);
        if (u >= 1 && v <= 0) { const p = P(0, 1.28, -2.4); if (p) { const r = pr(t, C.cubo + .2, C.cubo + .8); aro(p.x, p.y + 40, 120 + r * 260, .5 * (1 - r), 3); } }
        cubo(P, cx, cy, cz, h, t * .8 + .4, .3 + Math.sin(t * .9) * .12, ag, t, 2.4);
      }
      // --- el saco que va a entregar pedidos ---
      if (t > C.s4 - .05) {
        const swing = .32 * Math.sin(hopP * Math.PI * 2) * salta + .05 * Math.sin(t * 2.2), lean = -.1 * Math.sin(hopP * Math.PI * 2) * salta + .03 * Math.sin(t * 1.4);
        const pul = 1 + .07 * Math.sin(pr(t, C.mismo - .05, C.mismo + .35) * Math.PI);
        saco(P, t, { x: jx, y: jy, ry: lerp(.3 * Math.sin(t * .9), -.38, eio(pr(t, t0 - .2, t0 + .3))), lean, k: pul, swing, corbata: back(pr(t, C.corbata - .05, C.corbata + .3)), brillo: pr(t, C.saco - .05, C.saco + .6), a: ap(t, C.s4, .15), paquete: pr(t, C.entregar - .05, C.entregar + .3) });
        if (salta) { const p = P(jx, .01, 0); if (p && hopF < .2) { const r = hopF / .2; aro(p.x, p.y, 40 + r * 120, .5 * (1 - r), 2.5); } }
      }
      // --- 2D: el empleado y su globo ---
      const fuera = sal(t, C.cubo + .15, .25);
      empleado(250, 500, ap(t, C.empleado - .1, .25) * fuera, t);
      const ab = ap(t, C.pidio - .05, .25) * fuera; globo(660, 420, 400, 250, ab, back(ab) * .98 + .02);
      if (ab > 0) cuboIcono(660, 420, 78 * back(pr(t, C.broma - .05, C.broma + .3)), ab * ap(t, C.broma - .05, .2), t * 1.4);
      etiqueta('CUBOS DE TUNGSTENO', 540, 330, { a: ap(t, C.metal - .05, .25) * sal(t, C.vendio - .25, .2), solida: true, z: 32 });
      // --- la etiqueta de precio que se corta ---
      const ae = ap(t, C.vendio - .1, .3) * sal(t, C.tambien - .1, .3);
      if (ae > 0) {
        const ey = 560 - (1 - ae) * 140, rot = Math.sin(t * 2.1) * .05, corte = eio(pr(t, C.baratos + .05, C.baratos + .55)), cae = pr(t, C.costaron - .1, C.costaron + .7);
        linea(540 - 160 * Math.cos(rot), 250, 540 - 160 * Math.cos(rot), ey - 160 * Math.sin(rot), ae * .8, 3);
        etiquetaPrecio(540, ey, rot, ae, corte >= 1 ? 1 : corte, cae, t);
        const at = ap(t, C.baratos - .3, .25) * sal(t, C.costaron + .1, .25);
        if (at > 0) { const ty = lerp(ey + 330, ey - 120, corte), tx = 540 + 40 + (1 - at) * 300; tijeras(tx, ty, 0, corte > 0 && corte < 1 ? .22 * Math.abs(Math.sin(t * 22)) : .2, at); }
      }
      // --- cupones que salen volando ---
      if (t > C.repartio - .05 && t < C.s4 + .6) {
        const o = P(0, 1.7, -.8) || { x: 540, y: 1200 }, fin = sal(t, C.s4 - .1, .45);
        for (let i = 0; i < 18; i++) { const ti = C.repartio + i * .085, u = pr(t, ti, ti + 1.3); if (u <= 0) continue; const an = -Math.PI / 2 + (hash(i, 1) - .5) * 2.9, d = 1100 * eo(u), x = o.x + Math.cos(an) * d, y = o.y + Math.sin(an) * d * .9 + 300 * u * u; cupon(x, y, .5 + 1.0 * eo(u), (hash(i, 2) - .5) * 1.5 + u * (hash(i, 3) - .5) * 5, fin * (1 - pr(u, .8, 1)), 0); }
        const gk = ap(t, C.descuentos - .08, .3) * sal(t, C.s4 - .15, .3);
        if (gk > 0) { const rot = Math.sin(t * 1.7) * .04 - .03; cupon(540, 560, back(gk) * .95, rot, gk, 1); ctx.save(); ctx.translate(540, 560); ctx.rotate(rot); ctx.scale(back(gk) * .95, back(gk) * .95); T('−25 %', 70, 6, { z: 140, w: 800, a: gk }); ctx.restore(); }
      }
    },
  });
})();
