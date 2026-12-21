// ============================================================
//  Les questions du quiz
//  photo   : fichier dans le dossier photos/ (portrait 480x640 conseillé)
//  answer  : la bonne réponse
//  decoys  : les 3 mauvaises propositions
//  L'ordre des questions et des propositions est mélangé à chaque partie.
// ============================================================
window.QUIZ = {
  duration: 20,     // secondes par photo
  sharpAt: 15,      // seconde à laquelle la photo devient quasi nette
  questions: [
    { photo: "photos/1.jpg", answer: "Zinédine Zidane",     decoys: ["Jason Statham", "Vin Diesel", "Fabien Barthez"] },
    { photo: "photos/2.jpg", answer: "Jean-Luc Mélenchon",  decoys: ["François Hollande", "Michel Barnier", "François Bayrou"] },
    { photo: "photos/3.jpg", answer: "Taylor Swift",        decoys: ["Sabrina Carpenter", "Blake Lively", "Gigi Hadid"] },
    { photo: "photos/4.jpg", answer: "Squeezie",            decoys: ["Cyprien", "Michou", "Amixem"] },
    { photo: "photos/5.jpg", answer: "Philippe Etchebest",  decoys: ["Thierry Marx", "Cyril Lignac", "Jean-François Piège"] },
    { photo: "photos/6.jpg", answer: "Teddy Riner",         decoys: ["Omar Sy", "Lilian Thuram", "Marcel Desailly"] },
    { photo: "photos/7.jpg", answer: "Yann Barthès",        decoys: ["Laurent Delahousse", "Nikos Aliagas", "Thomas Sotto"] },
    { photo: "photos/8.jpg", answer: "Antoine Dupont",      decoys: ["Romain Ntamack", "Thomas Ramos", "Grégory Alldritt"] },
    { photo: "photos/9.jpg", answer: "Angèle",              decoys: ["Clara Luciani", "Louane", "Pomme"] },
    { photo: "photos/10.jpg", answer: "Christian Clavier",  decoys: ["Gérard Jugnot", "Thierry Lhermitte", "Jean Reno"] },
    { photo: "photos/11.jpg", answer: "Jul",                decoys: ["Naps", "SCH", "Soprano"] },
    { photo: "photos/12.jpg", answer: "Elon Musk",          decoys: ["Jeff Bezos", "Mark Zuckerberg", "Bill Gates"] },
    { photo: "photos/13.jpg", answer: "Johnny Hallyday",    decoys: ["Eddy Mitchell", "Michel Sardou", "Jacques Dutronc"] },
    { photo: "photos/14.jpg", answer: "Dark Vador",         decoys: ["Kylo Ren", "RoboCop", "Le Mandalorien"] },
    { photo: "photos/15.jpg", answer: "Jack Sparrow",       decoys: ["Barbe Noire", "Capitaine Crochet", "Aragorn"] },
  ],
};

// Connexion Supabase (clé publique : faite pour être dans une page web)
window.SUPABASE_URL = "https://ehyzgopphafdcmiyqusr.supabase.co";
window.SUPABASE_KEY = "sb_publishable_e-2ZpI4MiVD4HPgmExBLLg_fgL9D7U5";
