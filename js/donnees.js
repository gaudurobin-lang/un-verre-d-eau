// CONTENU ET ÉQUILIBRAGE : tout ce qui se règle est ici (prix, puissance, textes)

// ─── MATÉRIAUX : prix = cours moyen en euros, t = taille de l'objet au sol
export const MAT = [
  { id: 'vapeur', nom: 'Vapeur', c: '#dff6ff', prix: 1.2, t: .8 }, { id: 'obsidienne', nom: 'Obsidienne', c: '#8f7bd6', prix: 3.5, t: .8 }, { id: 'plasma', nom: 'Plasma', c: '#ff5fc8', prix: 11, t: .8 }, { id: 'helium', nom: 'Hélium', c: '#ffe14a', prix: 48, t: .85 },
  { id: 'or', nom: 'Or stellaire', c: '#ffb52e', prix: 260, t: .85 }, { id: 'diamant', nom: 'Diamant', c: '#6ff2ff', prix: 1700, t: .85 }, { id: 'uranium', nom: 'Uranium', c: '#7dff5a', prix: 12500, t: .85 }, { id: 'anti', nom: 'Antimatière', c: '#b06bff', prix: 110000, t: .95 }
];
// ─── LES 12 RÉGIONS : même lave partout, mais plus on s'éloigne plus le butin est riche (en % de chaque matériau)
export const REGIONS = [
  { nom: 'La Plage', temp: 5500, butin: [72, 22, 6, 0, 0, 0, 0, 0], pal: ['#ff6a08', '#ffd34d'], roche: '#a9b46a', sable: 1 }, { nom: 'Les Merguez', temp: 6200, butin: [55, 30, 13, 2, 0, 0, 0, 0], pal: ['#ff3414', '#ffb04a'], roche: '#7fa05a', sable: 0.1 },
  { nom: 'Barbecue-sur-Mer', temp: 8000, butin: [38, 32, 23, 6.5, .5, 0, 0, 0], pal: ['#ff8400', '#ffd76a'], roche: '#8aa65f', sable: 0.6 }, { nom: 'Le Grille-pain', temp: 12000, butin: [22, 30, 30, 16, 2, 0, 0, 0], pal: ['#ff1236', '#ff9a7a'], roche: '#a79a58', sable: 0.2 },
  { nom: 'Dunes de Raclette', temp: 25000, butin: [10, 24, 32, 28, 5.8, .2, 0, 0], pal: ['#f5142a', '#ffb070'], roche: '#c2a25e', sable: 0.9 }, { nom: 'Sauna Central', temp: 60000, butin: [0, 15, 30, 36, 17.5, 1.5, 0, 0], pal: ['#ff1c5c', '#ffb0b8'], roche: '#6f9a6a', sable: 0 },
  { nom: 'Le Micro-ondes', temp: 150000, butin: [0, 6, 24, 36, 29, 5, 0, 0], pal: ['#d02cff', '#ffc0ff'], roche: '#9a8f7a', sable: 0.1 }, { nom: 'Vallée de l’Aubergine', temp: 400000, butin: [0, 0, 15, 32, 37, 15.6, .4, 0], pal: ['#a82cff', '#f0b8ff'], roche: '#8f8f86', sable: 0.0 },
  { nom: 'Plasma Beach', temp: 1e6, butin: [0, 0, 6, 24, 38, 30, 2, 0], pal: ['#7a3cff', '#dcc8ff'], roche: '#a3b07a', sable: 1 }, { nom: 'Néon-les-Bains', temp: 3e6, butin: [0, 0, 0, 15, 33, 43, 9, 0], pal: ['#10cfa0', '#ccffd8'], roche: '#6fa58c', sable: 0.3 },
  { nom: 'Piscine en Feu', temp: 8e6, butin: [0, 0, 0, 6, 26, 46, 21.5, .5], pal: ['#12bcd8', '#d0fff8'], roche: '#8fb08a', sable: 0.7 }, { nom: 'Le Cœur de Solange', temp: 15e6, butin: [0, 0, 0, 0, 15, 43, 38, 4], pal: ['#2f7dff', '#d8f6ff'], roche: '#dfe5e2', sable: 0 }
];
// Lave de plus en plus coriace : le froid est divisé par ce nombre dans chaque région
export const RESIST = [1, 1.2, 2.2, 4.5, 10, 21, 45, 95, 200, 400, 780, 1400];
// ─── OUTILS : f = cases éteintes par tir, cad = tirs par seconde, r = rayon, eau = litres par tir, p = portée, n = niveau de froid
// t = façon de tirer, v = vitesse du projectile, g = chute, k = [recul, montée, secousse]
export const OUTILS = [
  { id: 'verre', t: 'lob', n: 0, nom: 'Verre d’eau', prix: 0, f: 4.6, cad: 1.9, r: 1.75, eau: 1, p: 14, v: 13, g: 13, k: [1.2, .01, .02], s: 'Lancer', d: 'Un verre. Un Soleil. Bon courage.' },
  { id: 'seau', t: 'gerbe', n: 0, nom: 'Seau de plage', prix: 60, f: 14.5, cad: .95, r: 2.5, eau: 2.4, p: 8, v: 10, g: 10, k: [2.2, .035, .1], s: 'Grosse gerbe', d: 'Tout, tout de suite, juste devant toi. Pelle et râteau inclus.' },
  { id: 'pistolet', t: 'jet', n: 0, nom: 'Pistolet à eau', prix: 800, f: 1.35, cad: 16, r: 1.15, eau: .075, p: 26, v: 25, g: 10, k: [.22, .0012, .012], s: 'Jet qui retombe', d: 'Un jet précis qui retombe avec la distance. Vise un peu plus haut.' },
  { id: 'chantilly', t: 'creme', n: 1, nom: 'Canon à chantilly', prix: 4500, f: 11.7, cad: 2.3, r: 2.2, eau: .8, p: 30, v: 19, g: 15, k: [1.5, .022, .06], s: 'Tas de crème', d: 'Pschiiit. La crème colle, étouffe la lave et sert de trampoline. Sans sucre ajouté.' },
  { id: 'karcher', t: 'eventail', n: 1, nom: 'Nettoyeur haute pression', prix: 18000, f: 3.4, cad: 14, r: 1.35, eau: .17, p: 14, v: 21, g: 9, k: [.3, .0008, .03], s: 'Éventail', d: 'Balaie 7 mètres de large. Idéal pour les terrasses et les étoiles naines.' },
  { id: 'pois', t: 'pois', n: 2, nom: 'Sulfateuse à petits pois', prix: 100000, f: 3.8, cad: 20, r: 1.2, eau: 0.22, p: 60, v: 48, g: 13, k: [.5, .0035, .045], s: 'Rafale surgelée', d: 'Elle met une seconde à chauffer, puis elle finit ton assiette de légumes à ta place.' },
  { id: 'neige', t: 'roule', n: 2, nom: 'Canon à neige', prix: 480000, f: 190, cad: .7, r: 3, eau: 6, p: 42, v: 15, g: 0, k: [2.6, .045, .14], s: 'Boule qui roule', d: 'La boule roule, grossit et nettoie tout sur 40 mètres. Merci Courchevel.' },
  { id: 'glu', t: 'colle', n: 3, nom: 'Lance-glu', prix: 2.6e6, f: 77, cad: 3, r: 3.7, eau: 3.2, p: 45, v: 27, g: 12, k: [1.3, .018, .05], s: 'Pose, puis explose', d: 'Garde le clic pour coller jusqu’à 6 paquets. Relâche : tout saute en chaîne.' },
  { id: 'azote', t: 'gel', n: 3, nom: 'Lance-azote', prix: 20e6, f: 460, cad: .9, r: 9, eau: 18, p: 60, v: 40, g: 8, k: [2, .03, .1], s: 'Gel contagieux', d: 'Le froid s’étale tout seul autour de l’impact. Comme un rhume.' },
  { id: 'bazooka', t: 'iceberg', n: 3, nom: 'Bazooka à iceberg', prix: 90e6, f: 2700, cad: .22, r: 12, eau: 110, p: 110, v: 0, g: 0, k: [3.5, .09, .3], s: 'Frappe du ciel', d: 'Tu vises. Un iceberg tombe. Le Titanic avait raison d’avoir peur.' },
  { id: 'trounoir', t: 'trou', n: 4, nom: 'Trou noir de poche', prix: 1.6e9, f: 6400, cad: .19, r: 10.5, eau: 200, p: 60, v: 0, g: 0, k: [3, .07, .35], s: 'Aspirateur', d: 'Il avance tout seul, avale la chaleur et te rapporte le butin.' },
  { id: 'rayon', t: 'laser', n: 4, nom: 'Hydrolaser 9000', prix: 22e9, f: 170, cad: 30, r: 13, eau: 4, p: 170, v: 0, g: 0, k: [.35, .001, .1], s: 'Laser', d: 'De l’eau à la vitesse de la lumière. La lave disparaît. La physique aussi.' }
];
// ─── ATELIER : trois améliorations par arme. La troisième change la façon de tirer et donne +1 niveau de froid
export const ATELIER = { prix: 1500, cout: [.45, .65, 1.3], min: 180, puissance: 1.5, rapidite: 1.35, heritage: .6 };
export const SPECIAL = {
  verre: ['Plateau de serveur', 'Lance trois verres d’un coup'], seau: ['Seau sans fond', 'Une gerbe deux fois plus longue'], pistolet: ['Ricochet', 'Le jet rebondit et touche une deuxième fois plus loin'], chantilly: ['Cerise sur le gâteau', 'Chaque tas finit par exploser'], karcher: ['Buse XXL', 'L’éventail passe à 12 mètres de large'], pois: ['Pois sauteurs', 'Les pois rebondissent deux fois'],
  neige: ['Avalanche', 'Trois boules partent en même temps'], glu: ['Super glu', 'Jusqu’à 10 paquets, et des explosions plus larges'], azote: ['Rhume carabiné', 'Le gel contamine deux endroits de plus'], bazooka: ['Iceberg en morceaux', 'Quatre petits icebergs tombent autour'], trounoir: ['Trou jumeau', 'Un deuxième trou noir part sur le côté'], rayon: ['Double optique', 'Un faisceau presque deux fois plus large']
};
// Résistance de la lave : la couleur dit quel niveau de froid il faut
export const DURETE = [['Lave orange', '#ff7a1a'], ['Lave rouge vif', '#ff1236'], ['Lave violette', '#a03cff'], ['Lave turquoise', '#12d0b0'], ['Lave bleue', '#2f7dff'], ['Lave blanche', '#ffffff']];
// ─── VÉHICULES : V pour monter. Ils refroidissent tout ce qu'ils traversent, sans eau. f = cases par seconde
export const VEHICULES = [
  { id: 'surfaceuse', nom: 'Surfaceuse à glace', prix: 35000, n: 1, f: 30, r: 3.4, v: 14, d: 'Récupérée dans une patinoire. Le patineur est encore collé dessous.' },
  { id: 'citerne', nom: 'Camion-citerne monstre', prix: 25e6, n: 2, f: 220, r: 5.5, v: 20, d: 'Des roues de deux mètres pour un permis de trottinette.' },
  { id: 'brise', nom: 'Brise-glace terrestre', prix: 3e9, n: 4, f: 1500, r: 9, v: 28, d: 'C’est un bateau. Sur le Soleil. Ne pose pas de questions.' }
];
// ─── AMÉLIORATIONS : prix × k à chaque niveau, eff(n) = multiplicateur ou valeur
const U = (id, nom, prix, k, max, eff, txt) => ({ id, nom, prix, k, max, eff, txt });
const pc = n => Math.round(n * 100);
export const AMELIOS = [
  U('force', 'Eau plus froide', 60, 7, 10, n => 1.09 ** n, n => `Puissance ×${n}`), U('rayon', 'Éclaboussures', 150, 6, 10, n => 1 + n * .07, n => `Zone ×${n}`), U('cadence', 'Doigt musclé', 400, 18, 6, n => 1 + n * .05, n => `Cadence ×${n}`),
  U('reserve', 'Réservoir', 20, 2, 24, n => 30 * 1.42 ** n, n => `${n} litres`), U('recharge', 'Nuage de poche', 150, 4.2, 8, n => n * .004, n => n ? `Réservoir : +${(n * 100).toFixed(1).replace('.', ',')} % par seconde` : 'Remplit un peu le réservoir, partout'), U('sac', 'Sac à dos', 20, 2.1, 22, n => 120 * 1.6 ** n, n => `${n} places`), U('aimant', 'Aimant', 50, 2.8, 10, n => 7 * (1 + n * .3), n => `Ramasse à ${n} m`),
  U('combi', 'Combinaison ignifugée', 16000, 16, 4, n => n, n => n ? `Aucun dégât sur ${['', 'la lave rouge vif', 'la lave violette', 'la lave turquoise', 'la lave bleue'][n]}` : 'Sans elle, la lave rouge, violette, turquoise et bleue te brûle'), U('vie', 'Cœur de glace', 400, 3.6, 8, n => 100 + n * 30, n => `${n} points de vie`), U('vitesse', 'Baskets de l’espace', 90, 3.2, 9, n => 1 + n * .09, n => `Vitesse ×${n}`), U('jetpack', 'Jetpack à vapeur', 600, 4.2, 8, n => n * 1.2, n => n ? `${n} s de vol` : 'Maintiens Espace pour voler'), U('poulie', 'Poulie de course', 2500, 4.5, 6, n => 34 * 1.27 ** n, n => `Tyrolienne à ${Math.round(n * 3.6)} km/h`),
  U('bombe', 'Bombes à eau XXL', 300, 5.5, 10, n => 1.18 ** n, n => `Puissance des bombes ×${n}`), U('soute', 'Ceinture à bombes', 900, 6, 6, n => 2 + n, n => `${n} bombes en réserve`),
  U('vente', 'Bagout de vendeur', 100, 2.55, 20, n => 1 + n * .15, n => `Prix de vente ×${n}`), U('recolte', 'Double récolte', 1200, 4.2, 12, n => 1 + n * .2, n => `Matériaux ×${n}`), U('serie', 'Sang-froid', 2000, 6, 6, n => 1.5 + n * .15, n => `Série : jusqu’à ×${n} sur le butin`),
  U('critique', 'Glaçon critique', 900, 8.5, 8, n => n * .02, n => `${pc(n)} % de chance de frapper ×4`), U('chance', 'Trèfle gelé', 5000, 6.5, 8, n => n * .003, n => `${(n * 100).toFixed(1).replace('.', ',')} % de chance de trouver ×20`), U('primes', 'Avocat en primes', 9000, 4, 8, n => 1 + n * .15, n => `Primes, coffres et volcans ×${n}`),
  U('formation', 'Sifflet de chef', 2500, 3.8, 15, n => 1.08 ** n, n => `Puissance de l’équipe ×${n}`), U('moteur', 'Moteur gonflé', 30000, 3.8, 10, n => 1.1 ** n, n => `Puissance des véhicules ×${n}`), U('overclock', 'Ventilateur à LED', 4000, 3.5, 14, n => 1.2 ** n, n => `Revenus des ordis ×${n}`),
  U('tablette', 'Tablette pro', 6000, 1, 1, n => n, n => n ? 'Boutique et bourse partout (Tab)' : 'Ouvre la boutique n’importe où avec Tab'), U('trader', 'Trader automatique', 150000, 1, 1, n => n, () => 'Vend tout seul dès qu’un cours dépasse +15 %'), U('balise', 'Balise de téléportation', 30e6, 6, 5, n => n ? 150 / n : 0, n => n ? `T : retour à la base, une fois toutes les ${Math.round(n)} s` : 'T : retour à la base en un éclair')
];
// ─── TYROLIENNES : chaque pylône posé coûte plus cher que le précédent
export const PYLONE = { prix: 250, k: 1.8 };
// ─── CARTES BONUS : une à choisir parmi trois à chaque volcan bouché, région éteinte ou coffre rare
export const CARTES = [
  ['puissance', 'force', 'Biceps gelés', 'Puissance', .2], ['zone', 'rayon', 'Bras trop longs', 'Zone d’effet', .09], ['butin', 'recolte', 'Poches sans fond', 'Matériaux', .25], ['vente', 'vente', 'Sourire de vendeur', 'Prix de vente', .22], ['equipe', 'formation', 'Pause-café', 'Puissance de l’équipe', .2], ['vehicules', 'moteur', 'Autocollant flammes', 'Puissance des véhicules', .25],
  ['ordis', 'overclock', 'Wi-Fi du voisin', 'Revenus des ordis', .3], ['bombes', 'bombe', 'Ballon de baudruche', 'Puissance des bombes', .45], ['cadence', 'cadence', 'Café glacé', 'Cadence', .12], ['vitesse', 'vitesse', 'Lacets doubles', 'Vitesse', .08], ['reservoir', 'reserve', 'Gourde géante', 'Réservoir', .4], ['jet', 'jetpack', 'Haricots', 'Durée du jetpack', .3]
].map(([id, ic, nom, d, v]) => ({ id, ic, nom, d, v }));
export const RARETES = [['Commune', 1, 66], ['Rare', 2, 26], ['Légendaire', 4, 8]];
// ─── ÉQUIPE : travaille toute seule. f = froid par seconde et par unité
export const EQUIPE = [
  { id: 'pingouin', nom: 'Pingouin pompier', prix: 150, k: 1.2, f: 0.08, r: 1.6, d: 'Payé en sardines. Syndiqué.' }, { id: 'stagiaire', nom: 'Stagiaire à serpillière', prix: 3000, k: 1.2, f: 0.35, r: 2.2, d: 'Pas payé du tout. Il « découvre le métier ».' },
  { id: 'frigobot', nom: 'Frigo-bot', prix: 45000, k: 1.2, f: 1.2, r: 3, d: 'Un frigo sur roulettes. Ouvre sa porte par amour.' }, { id: 'canadair', nom: 'Canadair', prix: 700000, k: 1.21, f: 9, r: 4.5, d: 'Le pilote dit « on voit pas mal de fumée ».' },
  { id: 'yeti', nom: 'Yéti cracheur', prix: 10e6, k: 1.21, f: 30, r: 8, d: 'Il existe. Il cherchait juste du travail.' }, { id: 'comete', nom: 'Comète de glace', prix: 140e6, k: 1.22, f: 70, r: 13, d: 'Livraison en 8 minutes-lumière.' },
  { id: 'satellite', nom: 'Satellite frigo', prix: 1.6e9, k: 1.22, f: 200, r: 9, d: 'Un frigo ouvert, mais en orbite.' }, { id: 'baleine', nom: 'Baleine cosmique', prix: 8e9, k: 1.22, f: 800, r: 13, d: 'Elle éternue 40 tonnes d’eau et s’excuse à chaque fois.' }
];
// ─── ORDIS : font du trading pendant que tu arroses. e = euros par seconde et par unité
export const ORDIS = [
  { id: 'calculette', nom: 'Calculette solaire', prix: 120, k: 1.2, e: 0.15, d: 'Au moins, elle ne manque pas de batterie.' }, { id: 'portable', nom: 'PC portable qui chauffe', prix: 2500, k: 1.2, e: 1.8, d: 'Plus chaud que le sol. Onglet « 47 ways to get rich » ouvert.' },
  { id: 'gamer', nom: 'PC gamer à LED', prix: 40000, k: 1.2, e: 22, d: 'Les LED rouges ajoutent 40 % de performances. C’est prouvé.' }, { id: 'serveur', nom: 'Baie de serveurs', prix: 600000, k: 1.21, e: 260, d: 'Fait « bzzz ». C’est le bruit de l’argent.' },
  { id: 'quantique', nom: 'Ordi quantique', prix: 9e6, k: 1.21, e: 3300, d: 'Te rend riche et pauvre à la fois. Surtout riche.' }, { id: 'jeanmi', nom: 'IA Jean-Mi 3000', prix: 140e6, k: 1.22, e: 42000, d: 'Il dit que tout est sous contrôle. Il cligne d’un œil.' }
];
// ─── COMPAGNONS : uniques, ils te suivent ou vivent à la base
// Du petit coup de patte au colosse : prix et utilité montent ensemble. Chaque compagnon monte au niveau 5 (b = effet au niveau n)
export const NC = 5, prixC = (c, n) => c.prix * 8 ** n, NUAGE = [0, .2, .32, .45, .6, .8], OURS = [0, 1, 1.4, 1.9, 2.5, 3.3], MAMIE = [1, 1.5, 1.9, 2.4, 3, 4], PERRO = [1, 1.25, 1.4, 1.55, 1.75, 2], LIVRE = [99, 14, 10, 7, 4, 2];
export const COMPAGNONS = [
  { id: 'chien', nom: 'Glaçon, le chien', prix: 1000, d: 'Il ramasse les matériaux autour de toi et te les rapporte. Bon chien.', b: n => `Ramasse pour toi · récolte +${n * 10} %` },
  { id: 'livreur', nom: 'Edi, livreur en scooter', prix: 5000, d: 'Tourne autour de toi en scooter et porte ton sac au dépôt. Pourboire apprécié.', b: n => `Vide ton sac toutes les ${[0, 14, 10, 7, 4, 2][n]} s${n > 1 ? ` · matériaux +${n * 5 - 5} %` : ''}` },
  { id: 'nuage', nom: 'Cumulus, le nuage', prix: 40000, d: 'Il te suit et arrose ce qui brûle autour de toi. Timide avec les parapluies.', b: n => `Arrose tout seul avec ${[0, 20, 32, 45, 60, 80][n]} % de ta puissance` },
  { id: 'mamie', nom: 'Mamie Givre', prix: 900000, d: 'Tricote à la base. Personne n’ose être lent devant elle.', b: n => `Puissance de l’équipe ×${String([1, 1.5, 1.9, 2.4, 3, 4][n]).replace('.', ',')}` },
  { id: 'perroquet', nom: 'Wall Street, le perroquet', prix: 6e6, d: 'Répète les cours de la bourse et des gros mots en anglais.', b: n => `Cours moyens +${[0, 25, 40, 55, 75, 100][n]} %` },
  { id: 'ours', nom: 'Banquise, l’ours polaire', prix: 60e6, d: 'Marche derrière toi et gifle les flammes. Câlins sur rendez-vous.', b: n => `Frappe tout seul avec ${[0, 100, 140, 190, 250, 330][n]} % de ta puissance` }
];
// Paliers : à 10, 25, 50, 100… unités, tout le groupe gagne +50 % de puissance
export const PALIERS = [10, 25, 50, 75, 100, 150, 200, 300]; export const bonusP = n => 1.5 ** PALIERS.filter(p => n >= p).length; export const prochainP = n => PALIERS.find(p => p > n);
export const cout = (o, n) => Math.ceil(o.prix * o.k ** n);

// ─── ACTUALITÉS DE LA BOURSE : [matériau, effet sur le cours, titre]
export const NEWS = [
  [0, 2.2, 'Les hammams manquent de vapeur, c’est la panique en serviette'], [0, .45, 'Quelqu’un a réinventé la bouilloire. La vapeur s’effondre'], [0, 1.8, 'Retour en force de la locomotive chez les hipsters'],
  [1, 2.3, 'Les volcans portent plainte pour contrefaçon : ruée sur l’obsidienne'], [1, .45, 'Obsidienne : « trop sombre pour mon salon », dit tout le monde'], [2, 2.4, 'Nouvelle télé plasma de 40 mètres : ruée sur le plasma'], [2, .4, 'Le plasma « donne mauvaise mine » selon une influenceuse'],
  [3, 2.6, 'Anniversaire géant à Dubaï : pénurie mondiale d’hélium'], [3, .4, 'Trop de voix aiguës au Parlement : l’hélium interdit en réunion'], [4, 2.3, 'Un rappeur veut des dents en or pour son poney'], [4, .5, 'Alchimie : un retraité transforme son plomb en or. Panique'],
  [5, 2.3, 'La reine d’un petit pays veut une couronne de 12 kg'], [5, .45, 'Les diamants seraient « un peu tape-à-l’œil »'], [6, 2.4, 'Une centrale a perdu ses clés et rachète de l’uranium'], [6, .4, 'L’uranium « déconseillé dans les tisanes », rappellent les médecins'], [7, 2.5, 'Un laboratoire a égaré son antimatière et en rachète discrètement'], [7, .4, 'Une fuite d’antimatière efface un parking. Les cours aussi']
];
// ─── OBJECTIFS : s = statistique, n = seuil, p = prime en euros
const O = (t, a, s, n, p) => ({ t, a, s, n, p });
export const OBJECTIFS = [
  O('Achète le seau de plage', 'Terminal, onglet Outils', 'o_seau', 1, 60), O('Éteins 1 000 m²', 'Le réservoir et le sac s’améliorent, au fait', 'm2', 1000, 150), O('Trouve un monument', 'Suis le repère violet, loin de la base', 'totems', 1, 200), O('Achète le pistolet à eau', 'Un vrai jet, enfin', 'o_pistolet', 1, 250), O('Fais une série de ×1,5', 'Éteins sans t’arrêter', 'series', 1, 250),
  O('Adopte Glaçon', 'Onglet Compagnons. Bon chien', 'c_chien', 1, 500), O('Lance un raz-de-marée', 'Remplis la jauge en éteignant, puis touche G', 'vagues', 1, 400), O('Allume un ordi', 'Onglet Ordis : il gagne de l’argent tout seul', 'q_calculette', 1, 200), O('10 pingouins', 'À 10, 25, 50… le groupe gagne +50 %', 'e_pingouin', 10, 800), O('Ouvre un colis parachuté', 'L’Agence en envoie toutes les 4 minutes', 'largages', 1, 900), O('Ouvre un coffre de mission', 'Des caisses dorées dorment sous la lave', 'coffres', 1, 1000),
  O('Éteins La Plage', 'La toute première région', 'regions', 1, 2500), O('Construis un bâtiment', 'Autour de la base, ou au terminal', 'batiments', 1, 3000), O('Bouche un volcan', 'Arrose le cratère sans t’arrêter', 'volcans', 1, 4000), O('Construis l’atelier', 'À côté de la base : il améliore tes armes', 'atelier', 1, 1500), O('Achète le canon à chantilly', 'Il éteint la lave rouge vif', 'o_chantilly', 1, 2000), O('Améliore une arme', 'À l’atelier', 'ameliorations', 1, 1500), O('Vends au plus haut', 'Vends un matériau quand son cours dépasse +50 %', 'hautes', 1, 4000), O('Achète la surfaceuse', 'Puis V pour monter', 'v_surfaceuse', 1, 5000),
  O('Éteins 2 régions', 'Regarde la carte (C)', 'regions', 2, 9000), O('Collectionne 12 cartes', 'Monuments, colis, coffres, géodes. Touche B pour l’album', 'collec', 12, 10000), O('Marque 3 buts', 'Le ballon t’attend derrière la base', 'buts', 3, 5000), O('Achète le canon à neige', 'Et lance-la dans une pente', 'o_neige', 1, 12000), O('Pose 3 pylônes', 'F pour poser, E pour s’accrocher', 'pylones', 3, 12000), O('Éteins 3 régions', 'Là-bas, il faut une combinaison', 'regions', 3, 40000), O('Bats le Colonel Merguez', 'Un gros morceau remonte à 25 % du Soleil', 'minis', 1, 60000), O('Survis à 3 événements', 'Ils arrivent quand ils veulent', 'evenements', 3, 50000), O('Saute avec un véhicule', 'Prends un volcan à pleine vitesse, Maj pour le boost', 'sauts', 1, 60000), O('Éteins 25 braises', 'Ces petites bêtes rallument tout', 'braises', 25, 90000), O('Achète le lance-glu', 'Garde, garde… relâche !', 'o_glu', 1, 300000),
  O('Éteins 4 régions', '', 'regions', 4, 200000), O('Bats le Roi des Braises', 'Il débarque quand il veut', 'rois', 1, 400000), O('Commande un canadair', 'Onglet Équipe', 'e_canadair', 1, 200000), O('Ouvre 10 coffres', 'Les anciennes missions avaient de l’humour', 'coffres', 10, 500000), O('Achète le lance-azote', 'Prends une petite laine', 'o_azote', 1, 900000), O('Éteins 6 régions', 'La moitié du Soleil !', 'regions', 6, 4e6), O('Bats le Grille-Pain 3000', 'Il se rebranche à 50 %. Saute par-dessus le cordon', 'minis', 2, 5e6), O('Bouche 6 volcans', '', 'volcans', 6, 5e6), O('Achète le bazooka à iceberg', 'Lève la tête, puis recule', 'o_bazooka', 1, 9e6),
  O('Appelle une comète', 'Baisse la tête', 'e_comete', 1, 25e6), O('Éteins 8 régions', '', 'regions', 8, 60e6), O('Achète le trou noir de poche', 'Ne le mets pas dans ta poche', 'o_trounoir', 1, 100e6), O('Bats Fernand', 'Un flamant flambé, à 75 %', 'minis', 3, 5e8), O('Éteins 10 régions', 'On y est presque', 'regions', 10, 700e6), O('Achète l’Hydrolaser 9000', 'Le vrai. Le beau. Le cher', 'o_rayon', 1, 1e9), O('Embauche une baleine', 'Prévois un grand bassin', 'e_baleine', 1, 3e9), O('Éteins le Cœur de Solange', 'La dernière région, de l’autre côté', 'regions', 12, 1e10)
];
// ─── ÉVÉNEMENTS RARES : p = poids dans le tirage
export const EVENTS = [
  { id: 'pluie', p: 20, nom: 'Averse de glaçons', d: 'Une comète s’est éparpillée. Il pleut du froid !', t: 25 }, { id: 'eclipse', p: 16, nom: 'Éclipse', d: 'La Lune passe devant tout le monde. Tout se vend ×2 pendant 60 s', t: 60 }, { id: 'tempete', p: 18, nom: 'Tempête solaire', d: 'Les matériaux tombent ×3 pendant 45 s', t: 45 },
  { id: 'ovni', p: 16, nom: 'Touristes extraterrestres', d: 'Ils veulent une photo avec toi. Rejoins la soucoupe !', t: 60 }, { id: 'soldes', p: 14, nom: 'Soldes stellaires', d: '–30 % sur toute la boutique pendant 60 s', t: 60 }, { id: 'phenix', p: 12, nom: 'Phénix égaré', d: 'Il brûle, il est perdu, il est riche. Arrose-le !', t: 50 }, { id: 'vache', p: 4, nom: 'La vache de l’espace', d: 'Personne ne sait. Touche-la, vite !', t: 45 }
];
const SUF = ['', ' k', ' M', ' Md', ' B', ' Bd', ' T', ' Td', ' Qa', ' Qd'];
export const fmt = (n, dec = 0) => { if (n < 1000) return (n < 10 && n % 1 ? n.toFixed(dec || 1) : dec && n < 100 ? n.toFixed(dec) : Math.floor(n).toString()).replace('.', ','); let i = 0; while (n >= 999.5 && i < SUF.length - 1) { n /= 1000; i++; } return n.toFixed(n < 10 ? 2 : n < 100 ? 1 : 0).replace('.', ',') + SUF[i]; };
