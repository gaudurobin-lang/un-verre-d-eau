// LIAISON ENTRE JOUEURS : chaque joueur publie son état dix fois par seconde. Les messages importants
// restent affichés dans cet état jusqu'à ce que tout le monde les ait lus : aucun ne se perd, l'ordre est gardé.
const FENETRE = 2900, taille = o => new TextEncoder().encode(JSON.stringify(o)).length;
export class Lien {
  constructor(room, { recu, trou }) { this.room = room; this.recu = recu; this.trou = trou; this.file = []; this.seq = 0; this.lus = {}; this.avec = []; this.lent = {}; this.etat = {}; this.vuTrou = {}; }
  get moi() { return this.room.peers().find(p => p.sameTab)?.peer; }
  pairs() { return this.room.peers().filter(p => !p.sameTab && p.kind !== 'agent' && p.presence && p.presence.v === 1); }
  get attente() { return this.file.reduce((s, m) => s + m.o, 0); }
  dit(...m) { if (!this.avec.length) return; const o = taille(m) + 1; if (o > FENETRE) throw new Error('message trop long'); this.file.push({ s: ++this.seq, m, o, t: Date.now() }); }
  oublie() { this.file.length = 0; this.lus = {}; this.lent = {}; this.vuTrou = {}; }
  // Lit ce que les autres membres ont publié
  ecoute() {
    const moi = this.moi; for (const p of this.pairs()) { if (!this.avec.includes(p.peer)) continue; const d = p.presence, f = d.f | 0, q = Array.isArray(d.q) ? d.q : [];
      if (this.lus[p.peer] === undefined) this.lus[p.peer] = f - 1; if (f > this.lus[p.peer] + 1) { this.lus[p.peer] = f - 1; this.trou?.(p.peer); }
      for (let i = 0; i < q.length; i++) if (f + i > this.lus[p.peer]) { this.lus[p.peer] = f + i; if (Array.isArray(q[i])) try { this.recu(p.peer, q[i]); } catch (e) { console.warn('message ignoré', e); } }
    } return moi;
  }
  publie(etat) {
    const moi = this.moi, P = Object.fromEntries(this.pairs().map(p => [p.peer, p.presence])), m = Date.now(); if (!this.avec.length) this.file.length = 0; let lu = Infinity;
    for (const a of this.avec) { const k = P[a]?.a?.[moi]; if (k === undefined || k < (this.file[0]?.s ?? 0)) { const v = this.lent[a] ||= m; if (m - v > 15000 && this.file.length) continue; if (this.file.length) lu = Math.min(lu, k ?? -1); } else { this.lent[a] = 0; lu = Math.min(lu, k); } }
    while (this.file.length && this.file[0].s <= lu) this.file.shift();
    const q = []; let o = 0; for (const x of this.file) { if (o + x.o > FENETRE) break; o += x.o; q.push(x.m); }
    const a = {}; for (const x of this.avec) if (this.lus[x] !== undefined) a[x] = this.lus[x];
    return this.room.presence({ v: 1, ...etat, f: this.file[0]?.s ?? this.seq + 1, q, a });
  }
}
// Nombres → texte compact : les cases touchées se suivent souvent, on note des suites
export function code(L) { const b = []; let p = 0, i = 0; const v = n => { while (n > 127) { b.push(n & 127 | 128); n >>>= 7; } b.push(n); }; while (i < L.length) { let k = 1; while (i + k < L.length && L[i + k] === L[i] + k) k++; v(L[i] - p); v(k); p = L[i] + k; i += k; } return b64(Uint8Array.from(b)); }
export function decode(s, max, f) { const b = deb64(s); let i = 0, p = 0; const v = () => { let n = 0, d = 0, x; do { x = b[i++]; n |= (x & 127) << d; d += 7; } while (x & 128 && i < b.length); return n >>> 0; }; while (i < b.length) { p += v(); const k = v(); for (let j = 0; j < k; j++) { if (p >= max) return; f(p++); } } }
export function b64(u) { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }
export function deb64(s) { const t = atob(String(s)), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; }
const flux = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
export const serre = u => flux(u, new CompressionStream('deflate-raw')), desserre = u => flux(u, new DecompressionStream('deflate-raw'));
