// BÂTIMENTS : six chantiers autour de la base, cinq niveaux chacun. Dans une partie à plusieurs, ils sont communs
import * as THREE from 'three';
import { batiment } from './decors.js';
const pc = x => Math.round(x * 100) + ' %';
export const BATIMENTS = [
  { id: 'chateau', nom: 'Château d’eau', prix: 2500, k: 17, d: 'Des arroseurs géants aident partout où tu vas.', e: n => n ? `Réservoir +${pc(n * .2)} · arrose tout seul à ${pc(n * .1)} de ta puissance` : 'Réservoir plus grand et arrosage automatique' },
  { id: 'raffinerie', nom: 'Raffinerie', prix: 6000, k: 18, d: 'Transforme un caillou à 3 € en caillou à 5 €. Même caillou.', e: n => n ? `Prix de vente +${pc(n * .18)}` : 'Tout se vend plus cher' },
  { id: 'musee', nom: 'Musée des cartes', prix: 15000, k: 16, d: 'Tes cartes sous verre. Interdit de lécher les vitrines.', e: n => n ? `Bonus de la collection +${pc(n * .25)} · cartes +${pc(n * .2)} plus fréquentes` : 'Renforce ta collection de cartes' },
  { id: 'station', nom: 'Station météo', prix: 40000, k: 16, d: 'Elle prévoit le temps. Souvent après.', e: n => n ? `Prévisions · beau temps utile +${pc(n * .15)} plus long` : 'Annonce la météo suivante, puis la commande' },
  { id: 'igloo', nom: 'Igloo-dortoir', prix: 150000, k: 15, d: 'L’équipe dort enfin. Au frais. Avec des coussins.', e: n => n ? `Puissance de l’équipe +${pc(n * .2)}` : 'Une équipe reposée travaille mieux' },
  { id: 'labo', nom: 'Laboratoire du froid', prix: 700000, k: 14, d: 'Ils ont inventé le froid qui a froid.', e: n => n ? `Puissance +${pc(n * .1)} · bonus trouvés +${pc(n * .2)} plus longs` : 'Augmente ta puissance' }
];
export const NMAX = 5;
// À l'intérieur : E pour s'en servir. r = recharge en secondes au niveau n
export const USAGE = {
  chateau: { nom: 'Prendre une douche glacée', d: n => `Vie et réservoir pleins, eau infinie ${15 + n * 5} s`, r: n => 100 - n * 12 }, raffinerie: { nom: 'Raffiner ton sac', d: n => `Matériaux du sac ×${2 + n}, livrés au dépôt`, r: n => 130 - n * 14 }, musee: { nom: 'Prendre la carte offerte', d: () => 'Une carte à collectionner', r: n => 780 - n * 110 },
  station: { nom: 'Changer la météo', d: () => '', r: n => 210 - n * 24 }, igloo: { nom: 'Faire la sieste', d: n => `Vie pleine, équipe ×3 pendant ${40 + n * 15} s`, r: n => 220 - n * 20 }, labo: { nom: 'Boire une fiole', d: () => 'Un bonus surprise', r: n => 150 - n * 18 }
};
for (const b of BATIMENTS) { const e = b.e; b.e = n => e(n) + (n ? ` · À l’intérieur : ${USAGE[b.id].nom.toLowerCase()}${USAGE[b.id].d(n) ? ' (' + USAGE[b.id].d(n).toLowerCase() + ')' : ''}` : ''); }
export function creerBatiments(G) {
  const ix = Object.fromEntries(BATIMENTS.map(b => [b.id, b])), sites = G.SITES.map((s, i) => ({ ...s, b: BATIMENTS.find(b => b.id === s.id), g: new THREE.Group(), n: -1, mur: null, an: 0 })), v = new THREE.Vector3(); let arT = 0, prochain = 0;
  for (const s of sites) { G.scene.add(s.g); s.p = new THREE.Vector3(s.x, s.y, s.z); s.p.setLength(G.sol(s.p) - .02); }
  const n = id => Math.min(NMAX, G.sv.Bt[id] || 0), prix = id => Math.ceil(ix[id].prix * ix[id].k ** n(id));
  function pose(s) { const k = n(s.id); if (s.n === k) return; s.n = k; while (s.g.children.length) s.g.remove(s.g.children[0]); const m = batiment(s.id, k); s.g.add(m); s.tourne = m.getObjectByName('tourne'); s.tourneZ = m.getObjectByName('tourneZ'); const e = G.panneau2(s.b.nom.toUpperCase(), k ? 'NIVEAU ' + k : 'À construire'); const [ey, ez] = !k ? [2.1, 2.35] : { chateau: [4.05, 2.75], raffinerie: [3.12, 2.5], musee: [3.76, 3.18], station: [3.05, 2.4], igloo: [3.25, 3.0 + k * .06], labo: [3.05, 2.5] }[s.id]; e.position.set(0, ey, ez); e.scale.setScalar(k ? .5 : .62); s.g.add(e); if (!k) for (const x of [-1, 1]) { const q = new THREE.Mesh(new THREE.BoxGeometry(.1, 2.6, .1), G.boisM); q.position.set(x * 1.35, 1.2, 2.27); s.g.add(q); } G.poser(s.g, s.p, v.set(-s.x, 0, -s.z)); s.g.updateMatrixWorld(true); s.mur = null; s.an = k ? 1 : 0; }
  function acheter(id, gratuit) { const k = n(id), c = prix(id); if (k >= NMAX) return false; if (!gratuit) { if (c > G.sv.argent) { G.SON.S.non(); return false; } G.sv.argent -= c; } G.sv.Bt[id] = k + 1; const s = sites.find(s => s.id === id); pose(s); G.plus('batiments'); if (!gratuit) G.MP.lien?.dit('ba', id, k + 1); G.fumee(v.copy(s.p).setLength(s.p.length() + 2).clone(), 50, 4, 2.6); if (s.p.distanceTo(G.P.p) < 80) { G.SON.S.construit(); G.secouer(.5); } G.gros(k ? ix[id].nom + ' niveau ' + (k + 1) : ix[id].nom + ' construit !', ix[id].e(k + 1)); G.sauver(); return true; }
  const reste = id => Math.max(0, Math.ceil((G.st('u_' + id) || 0) - Date.now() / 1000)), texte = s => { const r = reste(s.id), U = USAGE[s.id]; return r ? `${s.b.nom} : prêt dans ${r > 90 ? Math.ceil(r / 60) + ' min' : r + ' s'}` : U.nom; };
  function utilise(s) {
    const k = n(s.id), U = USAGE[s.id], r = reste(s.id), P = G.P, sv = G.sv; if (r) { G.toast('Pas encore prêt', `Reviens dans ${r > 90 ? Math.ceil(r / 60) + ' minutes' : r + ' secondes'}`); G.SON.S.non(); return; }
    if (s.id === 'raffinerie' && !sv.sac.some(x => x > 0)) { G.toast('Ton sac est vide', 'Ramasse des matériaux, la raffinerie les multiplie'); G.SON.S.non(); return; } if (s.id === 'station' && G.MP.invite) { G.toast('Station météo', 'C’est l’hôte qui tient la télécommande'); return; }
    sv.st['u_' + s.id] = Math.round(Date.now() / 1000 + U.r(k)); G.plus('usages'); G.fumee(v.copy(P.p).clone(), 16, 1.2, 1); G.SON.S.reussi(); if (s.id !== 'station' && s.id !== 'musee') G.toast(s.b.nom, U.d(k), 'glace');
    if (s.id === 'chateau') { P.pv = G.val('vie'); P.eau = G.val('reserve'); G.X.sup.W.bo.eau = Math.max(G.X.sup.W.bo.eau || 0, 15 + k * 5); G.eclab(P.p, 40, 6, .14); G.SON.S.plouf(.4); } else if (s.id === 'raffinerie') { for (let j = 0; j < 8; j++) sv.sac[j] = Math.round(sv.sac[j] * (2 + k)); G.deposer(true); } else if (s.id === 'musee') G.cartes.hasard(k); else if (s.id === 'station') G.X.tempsSuivant(); else if (s.id === 'igloo') { P.pv = G.val('vie'); P.sieste = G.t + 40 + k * 15; G.noir?.(); } else G.X.sup.bonus();
  }
  function maj(dt) {
    G.P.bat = null; let bd = 5.6; const base = G.P.p.y > 0 && Math.hypot(G.P.p.x, G.P.p.z) < 130; for (const s of sites) { s.g.visible = base; if (!base) continue; pose(s); if (s.an > 0) { s.an = Math.max(0, s.an - dt * 1.6); const e = 1 - s.an; s.g.scale.set(1, 1 + Math.sin(e * 9) * .22 * s.an, 1); } if (s.tourne) s.tourne.rotation.y += dt * 1.4; if (s.tourneZ) s.tourneZ.rotation.z += dt; const d = s.p.distanceTo(G.P.p) - 1.5; if (d < bd && !G.P.veh) { bd = d; G.P.bat = s; } }
    const s = G.P.bat; G.P.dedans = false; if (s && s.n > 0) { s.g.worldToLocal(v.copy(G.P.p)); const [mx, z0, z1] = { chateau: [1.7, -1.7, 1.7], igloo: [2.6, -3, 2.2], musee: [2.9, -3, 1.3] }[s.id] || [2.8, -2.7, 2.1]; G.P.dedans = Math.abs(v.x) < mx && v.z > z0 && v.z < z1 && v.y > -.5 && v.y < 3; }
    // Arroseurs du château d'eau : ils visent la lave autour du joueur
    const c = n('chateau'); if (c && G.sv.tuto >= 12 && (arT -= dt) < 0) { arT = .5; const i = G.cibleProche(G.P.p, 14); if (i >= 0) { G.S.point(i, v); if (v.distanceTo(G.P.p) < 60) { G.arroser(v.clone(), 2.2 + c * .25, G.froidJ() * .1 * c * .5, false); if (Math.random() < .6) for (let q = 0; q < 5; q++) G.goutteTombe(v); } } }
  }
  return { texte, utilise, sites, ix, n, prix, acheter, maj, murs: p => { const L = []; let neuf = 0; for (const s of sites) if (s.n >= 0 && s.p.distanceToSquared(p) < 900) { if (!s.mur && neuf++ && s.p.distanceToSquared(p) > 150) continue; if (!s.mur) s.mur = { g: s.g, v: G.remplir(s.g, 4.6, 13, .3), r: 7 }; L.push(s.mur); } return L; }, recharge() { for (const s of sites) pose(s); },
    bonus: id => id === 'reserve' ? 1 + .2 * n('chateau') : id === 'vente' ? 1 + .18 * n('raffinerie') : id === 'formation' ? (1 + .2 * n('igloo')) * (G.P.sieste > G.t ? 3 : 1) : id === 'force' ? 1 + .1 * n('labo') : 1 };
}
