// LA FORGE : assemble des pièces biseautées et les peint (dégradé du haut vers le bas, arêtes éclaircies) avant de les fondre en un seul objet
// Préfixe de couleur = matière : m: métal, g: brillant, c: tissu, l: lumineux, v: verre, rien: mat
import * as THREE from 'three';
import { matV, matL } from './modeles.js'; import { teinte, facettes } from './da.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), YY = V(0, 1, 0), verres = {};
const sens = L => { let a = 0; for (let i = 0; i < L.length; i++) { const p = L[i], q = L[(i + 1) % L.length]; a += p[0] * q[1] - q[0] * p[1]; } return a < 0 ? [...L].reverse() : L; };
const matVerre = (c, o) => verres[c + o] ||= new THREE.MeshStandardMaterial({ color: teinte(c), transparent: true, opacity: o > .7 ? o : .42, roughness: .3, flatShading: true, ...(o > .7 ? { emissive: c, emissiveIntensity: .12 } : { side: THREE.DoubleSide }), depthWrite: false });
// Normales adoucies entre faces voisines, franches aux vraies arêtes
function lisse(g0) { const g = g0.index ? g0.toNonIndexed() : g0; g.computeVertexNormals(); return g; }
const cache = new Map(), garde = (k, f) => cache.get(k) || (cache.set(k, f()), cache.get(k));
// Profil vu de côté (avant, haut), coins arrondis, épaissi avec un biseau
function profil(P, w, b, r) {
  return garde('p' + JSON.stringify([P, w, b, r]), () => { const s = new THREE.Shape(), n = P.length; for (let i = 0; i < n; i++) { const p = P[i], a = P[(i + n - 1) % n], q = P[(i + 1) % n], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lq = Math.hypot(q[0] - p[0], q[1] - p[1]), rr = p[2] ?? r, ka = Math.min(.48, rr / la), kq = Math.min(.48, rr / lq), x0 = p[0] + (a[0] - p[0]) * ka, y0 = p[1] + (a[1] - p[1]) * ka; i ? s.lineTo(x0, y0) : s.moveTo(x0, y0); s.quadraticCurveTo(p[0], p[1], p[0] + (q[0] - p[0]) * kq, p[1] + (q[1] - p[1]) * kq); }
    s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(.0005, w - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, -(w - 2 * b) / 2); g.rotateY(Math.PI / 2); return lisse(g); });
}
export class Forge {
  constructor() { this.g = new THREE.Group(); this.L = {}; this.t = null; }
  // Pose une géométrie. o : arete (éclaircir les biseaux), ombre (force du dégradé), nom
  pose(geo, coul, x, s = 1, r, o = {}) {
    let k = 'd', c = coul; if (c[1] === ':') { k = c[0]; c = c.slice(2); } const m = new THREE.Matrix4().compose(V(...x), r ? r.isQuaternion ? r : new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)) : new THREE.Quaternion(), typeof s === 'number' ? V(s, s, s) : V(...s)); if (this.t) m.premultiply(this.t);
    if (k === 'v') { const e = new THREE.Mesh(geo, matVerre(c, o.op ?? .34)); e.applyMatrix4(m); e.renderOrder = 6; this.g.add(e); return e; }
    (this.L[k] ||= []).push({ geo, c, m, o }); return null;
  }
  prof(P, w, coul, x = [0, 0, 0], b = .012, r = .02, o = {}) { return this.pose(profil(P, w, Math.min(b, w * .45), r), coul, x, 1, o.r, { arete: 1, ...o }); }
  bloc(w, h, d, coul, x, r, b, o = {}) { const q = Math.min(w, h, d), bb = b ?? q * .24; return this.pose(profil([[-d / 2, -h / 2], [d / 2, -h / 2], [d / 2, h / 2], [-d / 2, h / 2]], w, bb, Math.min(h, d) * .2), coul, x, 1, r, { arete: 1, ...o }); }
  // Pièce tournée : liste de [rayon, position], axe vers l'avant
  tour(L, coul, x, o = {}) { L = sens(L); const s = Math.min(o.seg || 10, 12); return this.pose(garde('t' + s + JSON.stringify(L), () => lisse(new THREE.LatheGeometry(L.map(p => new THREE.Vector2(Math.max(.0001, p[0]), p[1])), s).rotateX(-Math.PI / 2), .6)), coul, x, o.s || 1, o.r, o); }
  tourV(L, coul, x, o = {}) { L = sens(L); const s = Math.min(o.seg || 10, 14); return this.pose(garde('tv' + s + JSON.stringify(L), () => lisse(new THREE.LatheGeometry(L.map(p => new THREE.Vector2(Math.max(.0001, p[0]), p[1])), s), .6)), coul, x, o.s || 1, o.r, o); }
  boule(r, coul, x, rot, o = {}) { return this.pose(garde('b', () => new THREE.IcosahedronGeometry(1, 1)), coul, x, r, rot, o); }
  anneau(R, r, coul, x, rot, arc = 6.2832, o = {}) { return this.pose(garde('a' + [R, r, arc], () => new THREE.TorusGeometry(R, r, 4, Math.max(5, Math.ceil(12 * arc / 6.28)), arc)), coul, x, 1, rot, o); }
  // Membre arrondi de a vers b, rayons r0 → r1
  seg(a, b, r0, r1 = r0, coul = '#ffffff', o = {}) { const A = V(...a), B = V(...b), d = B.clone().sub(A), l = d.length(), n = 2, L = []; for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + i / n * Math.PI / 2; L.push([Math.cos(t) * r0, Math.sin(t) * r0]); } for (let i = 0; i <= n; i++) { const t = i / n * Math.PI / 2; L.push([Math.cos(t) * r1, l + Math.sin(t) * r1]); } const g = garde('s' + [r0, r1, l].map(v => v.toFixed(4)), () => new THREE.LatheGeometry(L.map(p => new THREE.Vector2(Math.max(.00005, p[0]), p[1])), 7)); return this.pose(g, coul, a, 1, new THREE.Quaternion().setFromUnitVectors(YY, d.normalize()), o); }
  tube(P, r, coul, o = {}) { return this.pose(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p => V(...p))), P.length * 3, r, 6), coul, [0, 0, 0], 1, null, o); }
  // Fond tout : une maille par matière, couleurs peintes aux sommets
  fin(bout) {
    for (const k in this.L) { let n = 0; const T = this.L[k].map(e => { const q = e.geo.index ? e.geo.toNonIndexed() : e.geo; n += q.attributes.position.count; return { ...e, q }; }), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), v = V(), nm = new THREE.Matrix3(), c = new THREE.Color(); let i = 0;
      for (const { q, m, c: co, o } of T) { nm.getNormalMatrix(m); const p = q.attributes.position, no = q.attributes.normal, i0 = i; let y0 = 1e9, y1 = -1e9; c.copy(teinte(co, k)); if (k === 'l') c.multiplyScalar(o.lum ?? 1.7); for (let j = 0; j < p.count; j++, i++) { v.fromBufferAttribute(p, j).applyMatrix4(m); P.set([v.x, v.y, v.z], i * 3); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); const nx = no.getX(j), ny = no.getY(j), nz = no.getZ(j), ar = o.arete && Math.max(Math.abs(nx), Math.abs(ny) * 1.02, Math.abs(nz)) < .93 && Math.abs(nx) > .25 ? 1 : 0; v.fromBufferAttribute(no, j).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], i * 3); C[i * 3] = ar; }
        const e = o.ombre ?? 1, h = Math.max(.001, y1 - y0); for (let j = i0; j < i; j++) { const ar = C[j * 3], t = (P[j * 3 + 1] - y0) / h, f = k === 'l' ? 1 : 1 + e * ((t - .5) * .3 + N[j * 3 + 1] * .07), a = ar * .12; C[j * 3] = Math.min(2, c.r * f * (1 + a) + a * .1); C[j * 3 + 1] = Math.min(2, c.g * f * (1 + a) + a * .1); C[j * 3 + 2] = Math.min(2, c.b * (f + (1 - f) * .35) * (1 + a) + a * .1); } }
      facettes(C, 0, C.length); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); const e = new THREE.Mesh(g, k === 'l' ? matL : matV(k)); e.castShadow = e.receiveShadow = k !== 'l'; this.g.add(e); }
    this.L = {}; if (bout) this.g.userData.bout = V(...bout); return this.g;
  }
}
// ─── MAINS NUES : de vrais doigts qui serrent la poignée, une manche de pull marine, une vieille montre
const CUIR = 'c:#d9a27c', PEAU = 'c:#2f4358', OR = 'c:#26384a';
export function mainD(f, x, y, z, inc = .22) { // main droite sur une poignée verticale
  const T = f.t; f.t = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationX(inc)); f.bloc(.052, .108, .078, CUIR, [.034, -.002, .016], null, .018); 
  for (let i = 0; i < 4; i++) { const h = .04 - i * .0265, e = i === 3 ? .0125 : .0148; f.seg([.046, h, -.012], [.028, h, -.052], e, e, CUIR); f.seg([.028, h, -.052], [-.026, h - .002, -.05], e, e * .97, CUIR); f.seg([-.026, h - .002, -.05], [-.04, h - .004, -.014], e * .97, e * .86, 'c:#cf9670'); f.bloc(.006, .013, .012, 'c:#e9c0a2', [-.043, h - .003, -.012], null, .002); }
  f.seg([.03, .046, .036], [-.018, .057, .026], .019, .0175, CUIR); f.seg([-.018, .057, .026], [-.04, .05, -.022], .0175, .014, 'c:#cf9670'); f.t = f.t.clone().multiply(new THREE.Matrix4().makeRotationX(-inc)); bras(f, [.034, -.022, .055], [.13, -.27, .62]); f.t = T;
}
export function mainG(f, x, y, z, r = .05, inc = 0) { // main gauche sous le canon, r = demi-largeur de ce qu'elle tient
  const T = f.t; f.t = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationZ(inc)); f.bloc(r * 1.5, .042, .108, CUIR, [-.012, -.03, .004], null, .016);
  for (let i = 0; i < 4; i++) { const q = -.041 + i * .0268, e = i === 3 ? .0125 : .0148; f.seg([.01, -.034, q], [r + .012, -.018, q], e, e, CUIR); f.seg([r + .012, -.018, q], [r + .017, .024, q], e, e * .95, CUIR); f.seg([r + .017, .024, q], [r * .72, .046, q], e * .95, e * .85, 'c:#cf9670'); }
  f.seg([-.03, -.028, .026], [-r - .014, .002, .006], .019, .0165, CUIR); f.seg([-r - .014, .002, .006], [-r * .86, .046, -.016], .0165, .0135, 'c:#cf9670'); f.t = f.t.clone().multiply(new THREE.Matrix4().makeRotationZ(-inc)); bras(f, [-.022, -.05, .05], [-.24, -.4, .62], 1); f.t = T;
}
function bras(f, a, b, montre) { const A = V(...a), B = V(...b), p = k => A.clone().lerp(B, k).toArray(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), B.clone().sub(A).normalize()); f.seg(p(0), p(.12), .036, .04, CUIR); f.anneau(.043, .0135, OR, p(.12), q); f.anneau(.047, .011, PEAU, p(.17), q); f.seg(p(.17), p(.5), .046, .062, PEAU, { ombre: .6 }); for (let i = 0; i < 4; i++) f.anneau(.047 + i * .0045, .0085, 'c:#35506a', p(.225 + i * .062), q, 6.2832, { ombre: .5 }); f.anneau(.0625, .013, OR, p(.47), q); f.seg(p(.49), p(1), .062, .09, PEAU, { ombre: .6 }); if (montre) { const m = V(...p(.33)).addScaledVector(V(.05, 1, .3).normalize(), .058).toArray(); f.anneau(.0565, .009, 'd:#23283a', p(.33), q); f.tourV([[.0001, 0], [.027, 0], [.029, .006], [.026, .013], [.0001, .013]], 'd:#23283a', m, { r: [.35, 0, 0] }); f.tourV([[.0001, 0], [.021, 0], [.0001, .002]], 'd:#f2ead8', V(...m).add(V(0, .0125, .005)).toArray(), { r: [.35, 0, 0], lum: 1.1 }); } }
