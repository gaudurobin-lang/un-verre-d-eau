// PUBLICITÉS : le jeu reste gratuit. Trois cas, choisis tout seuls :
// 1. sur CrazyGames, leur régie (rien à configurer) ; 2. ailleurs, Google AdSense « H5 Games Ads » si ADSENSE est rempli ; 3. sinon, aucune pub.
// Deux emplacements : une pause de temps en temps à l'ouverture du terminal, et une vidéo que le joueur choisit de regarder contre un bonus.
export const ADSENSE = ''; // ton identifiant d'éditeur, par exemple 'ca-pub-1234567890123456'
const PAUSE = 6 * 60e3, DEBUT = 8 * 60e3; // jamais deux coupures à moins de 6 min, aucune pendant les 8 premières
const crazy = /(^|\.)crazygames\.[a-z.]+$/.test(location.hostname), essai = location.hostname === 'localhost' && new URLSearchParams(location.search).get('pub') === 'test';
let sdk = null, pret = false, derniere = Date.now() - PAUSE + DEBUT, joue = null; const ecoute = { avant() { }, apres() { } };
const script = (src, a = {}) => new Promise((ok, non) => { const s = document.createElement('script'); s.src = src; s.async = true; for (const k in a) s.setAttribute(k, a[k]); s.onload = ok; s.onerror = non; document.head.append(s); });
export const PUB = {
  on: false, get dispo() { return pret; },
  async demarre(o) { Object.assign(ecoute, o); try {
    if (crazy) { await script('https://sdk.crazygames.com/crazygames-sdk-v3.js'); await window.CrazyGames.SDK.init(); sdk = window.CrazyGames.SDK; pret = true; }
    else if (ADSENSE && !window.claude?.use) { window.adsbygoogle = window.adsbygoogle || []; window.adBreak = window.adConfig = x => window.adsbygoogle.push(x); await script('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADSENSE, { crossorigin: 'anonymous', 'data-ad-frequency-hint': '300s' }); window.adConfig({ preloadAdBreaks: 'on', sound: 'on', onReady() { pret = true; } }); }
    else if (essai) pret = true;
  } catch { pret = false; } },
  // CrazyGames veut savoir quand on joue vraiment
  jeu(v) { if (!sdk || v === joue) return; joue = v; try { v ? sdk.game.gameplayStart() : sdk.game.gameplayStop(); } catch { } },
  fete() { try { sdk?.game.happytime(); } catch { } },
  // Rend vrai si la vidéo a été vue jusqu'au bout
  montre(type) { if (!pret || PUB.on) return Promise.resolve(false); return new Promise(ok => { let fini = false; const debut = () => { PUB.on = true; ecoute.avant(); }, fin = vu => { if (fini) return; fini = true; if (PUB.on) { PUB.on = false; ecoute.apres(); } if (vu) derniere = Date.now(); ok(vu); };
    if (sdk) { try { sdk.ad.requestAd(type, { adStarted: debut, adFinished: () => fin(true), adError: () => fin(false) }); } catch { fin(false); } }
    else if (essai) { debut(); setTimeout(() => fin(true), 300); }
    else if (type === 'rewarded') { let vu = false; window.adBreak({ type: 'reward', name: 'gains-doubles', beforeAd: debut, afterAd() { }, beforeReward: f => f(), adDismissed() { vu = false; }, adViewed() { vu = true; }, adBreakDone: () => fin(vu) }); }
    else window.adBreak({ type: 'next', name: 'terminal', beforeAd: debut, afterAd() { }, adBreakDone: i => fin(i?.breakStatus === 'viewed') }); }); },
  pause() { if (!pret || Date.now() - derniere < PAUSE) return; derniere = Date.now(); PUB.montre('midgame'); }
};
