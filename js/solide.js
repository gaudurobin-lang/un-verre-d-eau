// OBJETS SOLIDES : chaque modèle est rempli de petits cubes. On ne passe plus à travers, et on peut monter dessus
import * as THREE from 'three';
const PAS = .2, MARCHE = .5, TAILLE = 1.7, CER = Array.from({ length: 10 }, (_, i) => [Math.cos(i * .6283), Math.sin(i * .6283)]);
// Remplit une grille à partir des triangles du modèle (repère du modèle : y vers le haut)
export function remplir(groupe, demi, haut, bas = .36, garde = () => true) {
  const n = Math.ceil(demi * 2 / PAS), m = Math.ceil(haut / PAS), g = new Uint8Array(n * n * m), inv = new THREE.Matrix4(), M = new THREE.Matrix4(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(); groupe.updateMatrixWorld(true); inv.copy(groupe.matrixWorld).invert();
  groupe.traverse(o => {
    if (!o.isMesh || !o.geometry.attributes.position || !garde(o)) return; const p = o.geometry.attributes.position, ix = o.geometry.index, nt = (ix ? ix.count : p.count) / 3; M.multiplyMatrices(inv, o.matrixWorld);
    for (let t = 0; t < nt; t++) { const i = k => ix ? ix.getX(t * 3 + k) : t * 3 + k; a.fromBufferAttribute(p, i(0)).applyMatrix4(M); b.fromBufferAttribute(p, i(1)).applyMatrix4(M); c.fromBufferAttribute(p, i(2)).applyMatrix4(M); if (Math.max(a.y, b.y, c.y) < bas) continue;
      const k = Math.min(400, Math.max(1, Math.ceil(Math.max(a.distanceTo(b), a.distanceTo(c), b.distanceTo(c)) / (PAS * .6)))); for (let u = 0; u <= k; u++) for (let v = 0; v <= k - u; v++) { const x = a.x + (b.x - a.x) * u / k + (c.x - a.x) * v / k, y = a.y + (b.y - a.y) * u / k + (c.y - a.y) * v / k, z = a.z + (b.z - a.z) * u / k + (c.z - a.z) * v / k; if (y < bas) continue; const X = Math.floor((x + demi) / PAS), Y = Math.floor(y / PAS), Z = Math.floor((z + demi) / PAS); if (X >= 0 && Z >= 0 && Y >= 0 && X < n && Z < n && Y < m) g[(Z * n + X) * m + Y] = 1; } }
  });
  const plein = (x, z, y0, y1) => { const X = Math.floor((x + demi) / PAS), Z = Math.floor((z + demi) / PAS); if (X < 0 || Z < 0 || X >= n || Z >= n) return false; const q = (Z * n + X) * m; for (let y = Math.max(0, Math.floor(y0 / PAS)), f = Math.min(m - 1, Math.floor(y1 / PAS)); y <= f; y++) if (g[q + y]) return true; return false; };
  return {
    demi, haut,
    bloque(x, y, z, r) { const y0 = y + MARCHE, y1 = y + TAILLE; if (y > haut) return false; if (plein(x, z, y0, y1)) return true; for (const [c, s] of CER) if (plein(x + c * r, z + s * r, y0, y1) || r > .6 && plein(x + c * r * .5, z + s * r * .5, y0, y1)) return true; return false; },
    // Plus haute surface sous les pieds, ou -1
    dessus(x, y, z, r) { let h = -1; const lim = Math.min(m - 1, Math.floor((y + MARCHE) / PAS)), col = (x, z) => { const X = Math.floor((x + demi) / PAS), Z = Math.floor((z + demi) / PAS); if (X < 0 || Z < 0 || X >= n || Z >= n) return; const q = (Z * n + X) * m; for (let y = lim; y >= 0; y--) if (g[q + y]) { h = Math.max(h, (y + 1) * PAS); return; } }; col(x, z); for (const [c, s] of CER) col(x + c * r, z + s * r); return h; }
  };
}
