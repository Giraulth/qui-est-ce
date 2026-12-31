# Culture du vide : le quiz

Quiz de soirée sur les mèmes, la télé-réalité et tout ce qui ne sert à rien.
Tout le monde répond en même temps sur son téléphone parmi 4 propositions ; plus on répond vite, plus on marque.
Classement final à la fin, avec une note sur 20 pour chacun.

## Jouer
1. L'organisateur ouvre le site sur un ordi ou une télé et clique sur **Ouvrir une salle**.
2. Les joueurs scannent le QR code (ou entrent le code à 4 lettres) et choisissent un pseudo.
3. L'organisateur lance la partie et passe d'une question à l'autre.

## Modifier les questions
Tout se passe dans `questions.js` : question, photo (facultative), bonne réponse, 3 leurres, durée.
Les photos vont dans `photos/`.

## Technique
Site statique (GitHub Pages). La partie en direct passe par Supabase Realtime (canal broadcast + présence),
sans table : rien n'est enregistré. La clé dans `questions.js` est la clé publique Supabase.

## Crédits photos
| Photo | Auteur | Licence |
|---|---|---|
| photos/kisscam.jpg | mark6mauno, via Wikimedia Commons | CC BY-SA 2.0 |
| photos/nabilla.jpg | Gilzetbase, via Wikimedia Commons | CC BY-SA 4.0 |
| photos/adkin, algebre, aura, crousty, in-this-town, live-cuisine, marques, muscle, plaque64, presidentielle, quoicoubeh, strava-hugo, tentafruit, whippin (.jpg) | illustrations originales, faites pour le quiz | – |
| photos/lucia.jpg | illustration originale, faite pour le quiz | – |
| photos/wejdene.jpg (recadrée) | Annadeglo, via Wikimedia Commons | CC0 |
| photos/clem.jpg (réduite) | Mickaël Schauli, via Wikimedia Commons | CC BY-SA 4.0 |
| photos/hommage.jpg (réduite) | Alexander-design, via Wikimedia Commons | CC0 |
| photos/arcane.jpg (cosplay de Jinx, recadrée) | Super Festivals, via Wikimedia Commons | CC BY 2.0 |
| photos/malou.jpg | Maxime Hödl, via Wikimedia Commons | CC BY-SA 4.0 |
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

Photos redimensionnées pour le jeu. Les photos 1 à 15 viennent de l'ancienne version du quiz.
