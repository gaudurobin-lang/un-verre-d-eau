# Un Verre d'Eau

Jeu incrémental 3D : la Terre brûle, on t'envoie éteindre le Soleil avec un verre d'eau. De 1 à 4 joueurs.

![Écran titre](apercu.jpg)

## Mettre en ligne

Dans **Settings → Pages**, source « Deploy from a branch », branche `main`, dossier `/ (root)`. Avec un compte GitHub gratuit, le dépôt doit être public. Le jeu arrive ensuite sur https://gaudurobin-lang.github.io/un-verre-d-eau/.

## Jouer à plusieurs

1. Ouvre le jeu, clique sur « À plusieurs », choisis un des 15 serveurs, public ou privé (code à 4 chiffres).
2. Envoie le lien d'invitation à tes amis (3 au maximum).
3. Ils ouvrent le lien et rejoignent la partie. Pas de compte à créer.

Le monde est chez celui qui a créé la partie : il garde sa page ouverte. Chacun garde son argent, ses armes et ses cartes.

Les navigateurs se parlent directement (WebRTC, avec PeerJS pour la mise en relation).

## Lancer sur son ordinateur

Aucune compilation. Il faut juste un petit serveur de fichiers :

```
npx serve .
```

## Où est quoi

- `js/donnees.js` : prix, puissance, textes, objectifs. Tout l'équilibrage est là.
- `js/jeu.js` : la boucle du jeu, le joueur, les armes, la boutique, le mode à plusieurs.
- `js/soleil.js` : le terrain et la lave. `js/lieux.js` : les monuments et les épaves.
- `js/batiments.js`, `js/meteo.js`, `js/surprises.js`, `js/collection.js`, `js/physique.js` : un système par fichier.
- `js/baleine.js`, `js/minis.js` : le boss final et les mini-boss. `js/gaillards.js` : la physique de l'équipe et des compagnons. `js/histoire.js` : les dialogues.
- `js/pubs.js` : les publicités, éteintes tant qu'aucun identifiant n'y est rempli.
- `js/armes.js`, `js/machines.js`, `js/decors.js`, `js/sculptures.js`, `js/modeles.js`, `js/forge.js` : les modèles 3D.
- `js/liaison.js`, `js/reseau.js` : l'invitation par lien et la synchronisation.
- `js/sons.js` : tous les sons sont fabriqués par le code.

`lib/` contient three.js et PeerJS (licence MIT).
