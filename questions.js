// ============================================================
//  Les questions du quiz
//  q       : la question affichée
//  photo   : (facultatif) fichier dans le dossier photos/
//  local   : (facultatif) nom d'une photo que l'organisateur charge depuis son ordi, jamais publiée
//  last    : (facultatif) 1, 2… = posée à la fin, dans cet ordre
//  answer  : la bonne réponse
//  decoys  : les 3 mauvaises propositions
//  L'ordre des questions et des propositions est mélangé à chaque partie.
// ============================================================
window.QUIZ = {
  duration: 20,     // secondes par question
  questions: [
    { q: "Dans une battle d'aura, lequel de ces moves n'existe pas ?", photo: "photos/aura.jpg", answer: "Le floss fantôme", decoys: ["Le six seven", "Le griddy six seven", "Le scuba dab"] },
    { q: "Quel est le hit d'Adkin, le boys band français façon K-pop ?", photo: "photos/adkin.jpg", local: "Adkin", answer: "Rococo", decoys: ["Baroque", "Versailles", "Croissant"] },
    { q: "À quel concert un PDG et sa DRH se sont-ils fait griller par la kiss cam ?", photo: "photos/kisscam.jpg", answer: "Coldplay", decoys: ["Taylor Swift", "Beyoncé", "Ed Sheeran"] },
    { q: "« Allô, non mais allô quoi ! T'es une fille, t'as pas de… »", photo: "photos/nabilla.jpg", answer: "Shampoing", decoys: ["Mascara", "Sac à main", "Copines"] },
    { q: "Quel prénom a lancé la carrière de Wejdene ?", photo: "photos/wejdene.jpg", answer: "Anissa", decoys: ["Sabrina", "Inès", "Jessica"] },
    { q: "Qui est cette personne, qui a inventé la « congolexicomatisation » ?", photo: "photos/malou.jpg", answer: "Eddy Malou", decoys: ["Koffi Olomidé", "Fally Ipupa", "Eddy Kenzo"] },
    { q: "Qui a gagné la backyard organisée par Clem Qui Court ?", photo: "photos/clem.jpg", answer: "Théo Detienne", decoys: ["Tibo InShape", "Blandine L'Hirondel", "Mathieu Blanchard"] },
    { q: "Lequel ne s'est jamais déclaré candidat à la présidentielle de 2027 ?", photo: "photos/presidentielle.jpg", answer: "Zinédine Zidane", decoys: ["Teddy Riner", "Sylvain Durif", "Francis Lalanne"] },
    { q: "Un ado te répond « quoicoubeh ». Qu'est-ce que tu viens de dire ?", photo: "photos/quoicoubeh.jpg", answer: "Quoi ?", decoys: ["Hein ?", "Comment ?", "Pardon ?"] },
    { q: "Un ado te dit « t'as tout whippin ». Ça veut dire quoi ?", photo: "photos/whippin.jpg", answer: "T'as tout mélangé", decoys: ["T'as tout déchiré", "T'as tout dépensé", "T'as tout mangé"] },
    { q: "« In this town, everybody goes out partying except me… » Qu'est-ce qu'on entend ensuite ?", photo: "photos/in-this-town.jpg", answer: "Huss, huss, huss", decoys: ["Six seven, six seven", "Bing bong", "Skibidi dop dop"] },
    { q: "De quel plat est inspiré l'emblématique Tasty Crousty ?", photo: "photos/crousty.jpg", answer: "Le Krousty Sabaïdi", decoys: ["Le Crispy Pattaya", "Le Golden Mékong", "Le Tasty Bangkok"] },
    { q: "Dans le mème GTA 6 « Lucia will appreciate this », que doit faire Jason ?", photo: "photos/lucia.jpg", answer: "Des tâches domestiques", decoys: ["Un braquage", "Un tatouage à son nom", "Une demande en mariage"] },
    { q: "Sur quelle lettre du clavier doit-on appuyer pour rendre hommage à quelqu'un ?", photo: "photos/hommage.jpg", answer: "F", decoys: ["R", "H", "X"] },
    { q: "Que va-t-il se passer dans ce live culte de Domingo ?", photo: "photos/live-cuisine.jpg", local: "Live de Domingo", answer: "Jiraya perd son bonnet", decoys: ["Jiraya se coupe un doigt", "Domingo met le feu à la cuisine", "La caméra tombe dans la casserole"] },
    { q: "Laquelle de ces marques lancées avec des youtubeurs n'existe pas ?", photo: "photos/marques.jpg", answer: "Wesh Cola", decoys: ["Pop's", "Ciao Energy", "Plesh"] },
    { q: "Quel candidat n'existe pas dans L'île de la Skibidi Tentafruit ?", photo: "photos/tentafruit.jpg", answer: "Brocolito", decoys: ["Citronello", "Pastéquo", "Marronito"] },
    { q: "Quel personnage n'apparaît pas dans la série Arcane ?", photo: "photos/arcane.jpg", last: 1, answer: "Garen", decoys: ["Jinx", "Vi", "Ekko"] },
    { q: "Quel département porte le numéro 64 ?", photo: "photos/plaque64.jpg", last: 2, answer: "Pyrénées-Atlantiques", decoys: ["Hautes-Pyrénées", "Pyrénées-Orientales", "Landes"] },
    { q: "En 2026, Hugo a parcouru 1 900 km à pied sur Strava. Ça représente à peu près quel trajet ?", photo: "photos/strava-hugo.jpg", last: 3, answer: "Rennes – Naples", decoys: ["Rennes – Barcelone", "Rennes – Berlin", "Rennes – Athènes"] },
  ],
};

// Connexion Supabase (clé publique : faite pour être dans une page web)
window.SUPABASE_URL = "https://ehyzgopphafdcmiyqusr.supabase.co";
window.SUPABASE_KEY = "sb_publishable_e-2ZpI4MiVD4HPgmExBLLg_fgL9D7U5";
