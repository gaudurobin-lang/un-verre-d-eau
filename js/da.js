// DIRECTION ARTISTIQUE : facettes franches, matières mates, couleurs délavées par l'air marin
import * as THREE from 'three';
const h = {}, cz = new Map();
// Toutes les couleurs du jeu passent par ici : moins criardes, jaunes tirés vers l'ocre, blancs vers la toile
// Laves : jamais fluo, toutes tirées un peu vers la braise
export const lave = c => { const r = new THREE.Color(c), b = new THREE.Color('#e0702c'), q = r.clone(); q.getHSL(h, THREE.SRGBColorSpace); return q.setHSL(h.h, h.s * .62, h.l * .92, THREE.SRGBColorSpace).lerp(b, .22); };
export function teinte(c, k = 'd') {
  const cl = k + c; let r = cz.get(cl); if (r) return r; r = new THREE.Color(c); r.getHSL(h, THREE.SRGBColorSpace); let { h: t, s, l } = h;
  if (t > .2 && t < .46) s *= .66; else if (t > .7 && t < .95) s *= .68; if (k === 'l') { s *= .78; } else { if (t > .12 && t < .19) t = .108 + (t - .12) * .35; if (t > .7 && t < .93) s *= .7; if (t > .5 && t < .7) t -= .03; s = Math.min(.64, s * .74); l = l > .86 ? .80 + (l - .86) * .6 : l * .9; if (l > .8 && s < .3) { t = .105; s = .22; } }
  r.setHSL(t, s, l, THREE.SRGBColorSpace); cz.set(cl, r); return r;
}
// Géométrie à facettes : chaque triangle a sa propre couleur, un rien différente de sa voisine
export function facettes(C, i0, i1, f = .05) { for (let i = i0; i < i1; i += 9) { const n = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, k = 1 + (n - .5) * 2 * f; for (let j = 0; j < 3; j++) { const m = (C[i + j] + C[i + 3 + j] + C[i + 6 + j]) / 3 * k; C[i + j] = C[i + 3 + j] = C[i + 6 + j] = m; } } }
// Sphère à facettes, un peu cabossée
export const caillou = (d = 1, f = .1, g = 7) => { const q = new THREE.IcosahedronGeometry(1, d), p = q.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + f * Math.sin(v.x * g + 1) * Math.cos(v.y * g * .9) + f * .6 * Math.sin(v.z * g * 1.3)); p.setXYZ(i, v.x, v.y, v.z); } q.computeVertexNormals(); return q; };
