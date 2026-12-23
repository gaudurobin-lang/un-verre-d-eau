// VÉHICULES : quatre roues sur ressorts, un moteur, des pneus qui glissent. L'engin garde son élan, avec ou sans conducteur
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), { abs, min, max, sign, sqrt, exp, tan, atan2, hypot } = Math, cl = (x, a, b) => x < a ? a : x > b ? b : x, GRAV = 14;
// mu = adhérence, acc = poussée, deb = débattement des ressorts, rl = résistance au roulement, bra = braquage, lx/lz = demi-voie et demi-empattement, cz = centre
const TYPES = {
  surfaceuse: { mu: .62, acc: 10, frein: 13, deb: .3, rl: .55, bra: .62, m: 1, lx: .98, lz: 1.05, cz: 0, R: .46, corps: 1.15, long: 1.9, cam: 8.5 },
  citerne: { mu: .85, acc: 11, frein: 16, deb: .55, rl: .75, bra: .55, m: 3, lx: 1.85, lz: 2.45, cz: .4, R: 1.3, corps: 2.2, long: 3.6, cam: 14 },
  brise: { mu: .8, acc: 13, frein: 17, deb: .5, rl: .6, bra: .5, m: 8, lx: 2, lz: 3, cz: -.4, R: .9, corps: 2.4, long: 5.4, cam: 21 }
};
export function creerVehicules(G) {
  const { P, S, scene } = G, u = V(), f = V(), r = V(), q = V(), a = V(), b = V(), n = V(), l = V(), roN = [], AIR = .13; let C = null, murs = [], roc = [];
  const inclus = p => { for (const o of murs) { o.g.worldToLocal(l.copy(p)); if (o.v.bloque(l.x, l.y + .2, l.z, .75)) return true; } if (p.y > 0) for (const [x, z, r0, ht] of G.COL) if (hypot(p.x - x, p.z - z) < r0 + .8 && p.y < G.R + .3 + ht) return true; return false; };
  // Hauteur du sol sous une roue : terrain, dalles, et rochers sur lesquels on grimpe
  function sol(p) { let h = G.sol(p); const h0 = p.length(); for (const o of murs) { o.g.worldToLocal(l.copy(p)); const y = o.v.dessus(l.x, l.y, l.z, .1); if (y > 0) { l.y = y; const k = o.g.localToWorld(l).length(); if (k < h0 + 1) h = max(h, k); } } for (const [x, y, z, k, ht] of roc) { const L = sqrt(x * x + y * y + z * z), d2 = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2 - (h0 - L) ** 2, k2 = (k * 1.5) ** 2; if (d2 < k2) h = max(h, L + min(1.1, ht * .7) * (1 - d2 / k2)); } return h; }
  function pose(c) { u.copy(c.p).normalize(); c.f.addScaledVector(u, -c.f.dot(u)).normalize(); G.poser(c.m, c.p, c.f); c.m.rotateX(-c.ta); c.m.rotateZ(-c.fi); c.m.scale.set(1 + c.ec * .1, 1 - c.ec * .16, 1 + c.ec * .1); for (const w of c.roues) { w.rotation.set(c.tour, w.userData.av ? -c.dir * .55 : 0, 0, 'YXZ'); w.position.y = w.userData.y + cl(c.comp[(w.userData.av ? 0 : 2) + (w.position.x < 0 ? 1 : 0)], -c.T.deb * .7, c.T.deb * .8); } }
  function place(id, p, dir, v) { retire(); const m = G.M.modele(id), T = TYPES[id], roues = []; m.traverse(o => { if (o.name === 'roue') { o.userData.y = o.position.y; o.userData.av = o.position.z > 0; roues.push(o); } }); scene.add(m); C = { id, T, D: G.VE[id], m, roues, p: p.clone(), f: dir.clone(), v: v ? v.clone() : V(), vy: 0, w: 0, ta: 0, vta: 0, fi: 0, vfi: 0, air: 0, vol: 0, rot: 0, dir: 0, tour: 0, ec: 0, arr: 0, dort: 0, comp: [0, 0, 0, 0], choc: 0, arT: 0, der: 0 }; C.p.setLength(max(C.p.length(), G.sol(C.p) + .1)); pose(C); return C; }
  function retire() { if (C) scene.remove(C.m); C = null; }
  // Un pas de simulation. av : accélérateur, dr : volant, bo : boost, fm : frein à main
  function pas(c, h, av, dr, bo, fm) {
    const T = c.T, D = c.D; u.copy(c.p).normalize(); c.f.addScaledVector(u, -c.f.dot(u)).normalize(); f.copy(c.f); r.crossVectors(f, u); c.v.addScaledVector(u, -c.v.dot(u)); let H = c.p.length(), F = 0, Mt = 0, Mf = 0, nc = 0, pen = 0; const k = GRAV / (4 * T.deb), am = 2 * .42 * sqrt(GRAV / T.deb) / 4, g = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) { const sz = T.cz + (i < 2 ? T.lz : -T.lz), sx = i % 2 ? T.lx : -T.lx; q.copy(c.p).addScaledVector(f, sz).addScaledVector(r, sx); const y = H + sz * c.ta + sx * c.fi; q.setLength(y); g[i] = sol(q); const e = g[i] - y; c.comp[i] = e; if (e > -T.deb) { nc++; const vr = c.vy + sz * c.vta + sx * c.vfi, vs = (g[i] - (c.g0?.[i] ?? g[i])) / h, N = max(0, k * (e + T.deb) + (e > T.deb * .5 ? k * 3 * (e - T.deb * .5) : 0) - am * (vr - cl(vs, -14, 14))); F += N; Mt += N * (sz - T.cz); Mf += N * sx; pen = max(pen, e - T.deb * .9); } } c.g0 = g;
    const co = nc / 4, vf0 = c.v.dot(f); c.vy = cl(c.vy + (min(F, GRAV * 7) - GRAV) * h, -45, 26); c.vta += Mt / (T.lz * T.lz * 1.1) * h; c.vfi += Mf / (T.lx * T.lx * 1.25) * h;
    if (nc) { const vm = (g[0] + g[1] - g[2] - g[3]) / (4 * T.lz); c.vta += (vm - c.ta) * 14 * h; c.vta *= exp(-h * 5); c.vfi *= exp(-h * 6); } else { const but = cl(c.vy / max(9, abs(vf0)), -.55, .45); c.vta += (but - c.ta) * 5 * h; c.vta *= exp(-h * 2.4); c.vfi += (dr * .16 - c.fi) * 5 * h; c.vfi *= exp(-h * 2.4); }
    c.ta = cl(c.ta + c.vta * h, -.85, .85); c.fi = cl(c.fi + c.vfi * h, -.42, .42); if (abs(c.ta) === .85) c.vta = 0; if (abs(c.fi) === .42) c.vfi = 0;
    // Sol : pente, moteur, freins, pneus
    let vf = vf0, vl = c.v.dot(r); if (co) {
      const px = cl((g[0] + g[1] - g[2] - g[3]) / (4 * T.lz), -1, 1), py = cl((g[1] + g[3] - g[0] - g[2]) / (4 * T.lx), -1, 1), vmax = D.v * G.vit() * (1 + .6 * bo); vf -= GRAV * px * .85 * co * h; vl -= GRAV * py * .6 * co * h;
      if (av > 0) { if (vf < vmax) vf += T.acc * (1 + bo * .9) * max(.12, 1 - max(0, vf / vmax) ** 2) * co * h; } else if (av < 0) { if (vf > .8) vf -= T.frein * co * h; else if (vf > -vmax * .4) vf -= T.acc * .7 * co * h; }
      const rl = (av ? .25 : T.rl) + (fm ? 6 : 0) + abs(vf) * .02 + vf * vf * .0016 + (vf > vmax * 1.05 && av > 0 ? 3 : 0); vf -= sign(vf) * min(abs(vf), rl * co * h); const lim = T.mu * (fm ? .38 : 1) * GRAV * co * h, dv = -vl * min(1, h * 13); vl += cl(dv, -lim, lim); c.der = abs(vl);
      const L = 2 * T.lz, br = dr * T.bra / (1 + abs(vf) * .034); let wt = vf * tan(br) / L; const wm = T.mu * GRAV * 1.5 / max(3, abs(vf)); wt = cl(wt, -wm, wm) * (fm ? 1.6 : 1); if (abs(vf) < .3) wt = 0; c.w += (wt - c.w) * min(1, h * 8) * co;
    } else { vf += bo * 6 * h; c.w += (dr * (2.5 - .35 * T.m ** .5) - c.w) * min(1, h * 2.6); c.rot += c.w * h; }
    c.dir += (dr - c.dir) * min(1, h * 9); c.v.copy(f).multiplyScalar(vf).addScaledVector(r, vl); c.vf = vf; c.tour = (c.tour + vf * h / T.R) % 6.2832; c.f.applyAxisAngle(u, -c.w * h);
    // Murs : on rebondit et on glisse le long
    a.copy(c.p); c.p.addScaledVector(c.v, h); if (murs.length || c.p.y > 0) { const bute = p => inclus(p) || inclus(b.copy(p).addScaledVector(c.f, T.long * .72)) || inclus(b.copy(p).addScaledVector(c.f, -T.long * .72)); if (bute(c.p) && !bute(a)) { n.set(0, 0, 0); for (let i = 0; i < 8; i++) { q.copy(f).applyAxisAngle(u, i * .7854); b.copy(a).addScaledVector(q, T.long * .72 + .9); if (inclus(b)) n.sub(q); } if (n.lengthSq() < .01) n.copy(c.v).negate(); n.normalize(); const vn = c.v.dot(n); if (vn < 0) { c.v.addScaledVector(n, -vn * 1.35); c.w += cl(r.dot(n) * vn * .12, -1.6, 1.6); if (vn < -4 && c.choc <= 0) { c.choc = .3; G.choc(c, -vn); } } c.p.copy(a); } }
    H += c.vy * h; if (pen > 0) { H += pen; if (c.vy < 0) c.vy *= -.12; } c.p.setLength(H); return nc;
  }
  function maj(dt, cmd) {
    if (!C) return null; const c = C, T = c.T, mene = !!cmd, d = c.p.distanceTo(P.p); c.m.visible = d < 320; if (!mene && d > 400) return null; if (c.dort && !mene) { if (c.v.lengthSq() < .01) { pose(c); return null; } c.dort = 0; } c.dort = 0; const { av = 0, dr = 0, bo = 0, fm = 0 } = cmd || {};
    murs = G.murs(c.p).filter(o => o.g.position.distanceToSquared(c.p) < (o.r + 7) ** 2); roc = S.rochers(c.p, 7, roN); const N = max(1, Math.ceil(dt / .0125)), h = dt / N; let sol2 = 0; const vy0 = c.vy; for (let i = 0; i < N; i++) sol2 = pas(c, h, av, dr, bo, fm);
    c.choc -= dt; c.ec *= exp(-dt * 7); const ev = {}; if (sol2) { if (c.air > AIR) { ev.pose = c.air; ev.k = cl(-min(vy0, c.vyMin || 0) / 14, .1, 1.3); ev.tours = c.rot; c.ec = ev.k * .9; } c.air = 0; c.rot = 0; c.vyMin = 0; } else { if (c.air <= AIR && c.air + dt > AIR) ev.decolle = 1; c.air += dt; c.vyMin = min(c.vyMin || 0, c.vy); }
    // Garé : il s'arrête pour de bon quand il ne bouge presque plus
    if (!mene) { if (sol2 > 2 && c.v.length() < .75) { c.arr += dt; c.v.multiplyScalar(exp(-dt * 3)); if (c.arr > .9) { c.dort = 1; c.v.set(0, 0, 0); c.w = c.vy = 0; } } else c.arr = 0; } pose(c); return ev;
  }
  return { get c() { return C; }, TYPES, place, retire, maj, pousse(J) { if (C) { C.v.addScaledVector(J, 1 / C.T.m); C.dort = 0; } } };
}
