# Qui est-ce ? Le quiz pixellisé

Quiz de soirée : une photo de personnalité s'affine petit à petit sur le téléphone de chaque joueur.
Tout le monde répond en même temps parmi 4 propositions ; plus on trouve vite, plus on marque.
Classement final à la fin.

## Jouer
1. L'organisateur ouvre le site sur un ordi ou une télé et clique sur **Ouvrir une salle**.
2. Les joueurs scannent le QR code (ou entrent le code à 4 lettres) et choisissent un pseudo.
3. L'organisateur lance la partie et passe d'une photo à l'autre.

## Modifier les questions
Tout se passe dans `questions.js` : photo, bonne réponse, 3 leurres, durée par photo.
Les photos vont dans `photos/` (portrait 480×640 conseillé).

## Technique
Site statique (GitHub Pages). La partie en direct passe par Supabase Realtime (canal broadcast + présence),
sans table : rien n'est enregistré. La clé dans `questions.js` est la clé publique Supabase.

## Crédits photos
| Photo | Auteur | Licence |
|---|---|---|
| photos/1.jpg (Zinédine Zidane) | Антон Зайцев, via Wikimedia Commons | CC BY-SA 3.0 |
| photos/2.jpg (Jean-Luc Mélenchon) | jlm2017.fr, via Wikimedia Commons | CC BY 4.0 |
| photos/3.jpg (Taylor Swift) | iHeartRadioCA, via Wikimedia Commons | CC BY 3.0 |
| photos/4.jpg (Squeezie) | Zack Nani, via Wikimedia Commons | CC BY-SA 3.0 |
| photos/5.jpg (Philippe Etchebest) | Station Ausone, via Wikimedia Commons | CC BY 3.0 |
| photos/6.jpg (Teddy Riner) | Georges Biard, via Wikimedia Commons | CC BY-SA 3.0 |
| photos/7.jpg (Yann Barthès) | Anipamal, via Wikimedia Commons | CC BY-SA 4.0 |
| photos/8.jpg (Antoine Dupont) | stede64, via Wikimedia Commons | CC BY-SA 2.0 |
| photos/9.jpg (Angèle) | Selbymay, via Wikimedia Commons | CC BY-SA 4.0 |
| photos/10.jpg (Christian Clavier) | Georges Biard, via Wikimedia Commons | CC BY-SA 3.0 |
| photos/11.jpg (Jul) | Tigrouas135, via Wikimedia Commons | CC BY-SA 4.0 |
| photos/12.jpg (Elon Musk) | Gage Skidmore, via Wikimedia Commons | CC BY-SA 4.0 |
| photos/13.jpg (Johnny Hallyday) | Georges Biard, via Wikimedia Commons | CC BY-SA 3.0 |
| photos/14.jpg (cosplay de Dark Vador) | Chongkian, via Wikimedia Commons | CC BY-SA 4.0 |
| photos/15.jpg (cosplay de Jack Sparrow) | Super Festivals, via Wikimedia Commons | CC BY 2.0 |

Photos recadrées et pixellisées pour le jeu.
