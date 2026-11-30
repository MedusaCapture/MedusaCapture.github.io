/* ==========================================================
   CONTENU DU SITE — c'est le seul fichier à modifier au quotidien.
   - Remplacez les images dans /images (gardez les mêmes noms
     ou changez le chemin "src" ci-dessous).
   - Pour la boutique : collez un lien de paiement Stripe
     (ou PayPal, SumUp…) dans "lienPaiement". Laissé vide,
     le bouton ouvre un e-mail de commande pré-rempli.
   ========================================================== */

const SITE = {
  email: "medusa.capture@gmail.com",
  instagram: "medusa.raw",
};

/* Photos de couverture (carrousel en haut de page).
   Ajoutez une ligne par photo, elles défilent dans cet ordre.
   "position" règle le cadrage : "50% 50%" = centre, "30% 50%" = décale vers la gauche… */
const COUVERTURES = [
  { src: "images/couverture/porsche-146.jpg", alt: "Porsche 911 grise en filé sur le circuit de Spa-Francorchamps, dossard 146", position: "50% 55%" },
];

/* Portfolio — "serie" = le projet ; chaque projet devient un filtre au-dessus de la galerie.
   Pour ajouter une photo à un projet, copiez une ligne et écrivez le nom du projet à l'identique. */
const P1 = "Porsche club Francorchamps days 2026";
const P2 = "Duathlon Thiennes 2026";
const P3 = "Tri-Du Ardres 2026";
const P4 = "Focus on Youn";
const P5 = "Hors-série : Roadtrip Islande";

/* Ordre des filtres au-dessus de la galerie. Un projet sans photo apparaît quand même,
   avec un message « photos à venir ». */
const PROJETS = [P1, P2, P3, P4, P5];

const PORTFOLIO = [
  // Porsche club Francorchamps days 2026
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-05.jpg", titre: "Filé, dossard 146", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-01.jpg", titre: "Casque et gants sur le toit", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-02.jpg", titre: "Vue plongeante sur la voie des stands", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-03.jpg", titre: "Phares allumés sous les sapins", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-04.jpg", titre: "Sortie des stands", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-06.jpg", titre: "GT3 RS, dossard 104", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-07.jpg", titre: "Trois 356 côte à côte", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-08.jpg", titre: "En file dans le virage", serie: P1 },
  { src: "images/portfolio/porsche-francorchamps-2026/porsche-09.jpg", titre: "Vue d'en haut, dossard 114", serie: P1 },

  // Duathlon Thiennes 2026
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-01.jpg", titre: "Passage de la ligne d'arrivée, dossard 398", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-02.jpg", titre: "Le souffle après l'effort", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-03.jpg", titre: "Sous l'arche, dossard 58", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-04.jpg", titre: "Dossard 104 en transition", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-05.jpg", titre: "Passage devant l'église", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-06.jpg", titre: "Dossard 017, à vélo", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-07.jpg", titre: "Flandre Lys dans la course", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-08.jpg", titre: "Coude à coude, dossards 204 et 135", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-09.jpg", titre: "Dans la foule", serie: P2 },
  { src: "images/portfolio/duathlon-thiennes-2026/thiennes-10.jpg", titre: "Sous la pluie, dossard 046", serie: P2 },

  // Tri-Du Ardres 2026
  { src: "images/portfolio/tri-du-ardres-2026/ardres-01.jpg", titre: "Concentration avant le départ", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-02.jpg", titre: "Rafraîchissement en zone de transition", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-03.jpg", titre: "Casque bouclé, dossard 83", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-04.jpg", titre: "Sur le vélo", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-05.jpg", titre: "Parc à vélos", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-06.jpg", titre: "L'arbitre", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-07.jpg", titre: "En tête de course", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-08.jpg", titre: "Au bord du parcours", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-09.jpg", titre: "Pouces levés", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-10.jpg", titre: "Dossard 213", serie: P3 },
  { src: "images/portfolio/tri-du-ardres-2026/ardres-11.jpg", titre: "Dossard 277, duathlon", serie: P3 },

  // Focus on Youn
  { src: "images/portfolio/focus-on-youn/youn-01.jpg", titre: "En pleine course", serie: P4 },
  { src: "images/portfolio/focus-on-youn/youn-02.jpg", titre: "Triptyque : le dos, la foulée, les lacets", serie: P4 },
  { src: "images/portfolio/focus-on-youn/youn-03.jpg", titre: "Filé sous le ciel", serie: P4 },
  { src: "images/portfolio/focus-on-youn/youn-04.jpg", titre: "Lacer ses pointes", serie: P4 },
  { src: "images/portfolio/focus-on-youn/youn-05.jpg", titre: "Face au stade", serie: P4 },
  { src: "images/portfolio/focus-on-youn/youn-06.jpg", titre: "La foulée", serie: P4 },
  { src: "images/portfolio/focus-on-youn/youn-08.jpg", titre: "Gorgée d'eau", serie: P4 },
  { src: "images/portfolio/focus-on-youn/youn-09.jpg", titre: "Pause sur la piste", serie: P4 },
];

/* Tirages en vente */
const TIRAGES = [
  {
    titre: "Sans titre I",
    src: "images/tirages/tirage-1.svg",
    description: "Tirage fine art sur papier Hahnemühle Photo Rag 308 g, signé et numéroté.",
    edition: 30,
    formats: [
      { nom: "A4 (21 × 29,7 cm)", prix: 45,  lienPaiement: "" },
      { nom: "A3 (29,7 × 42 cm)", prix: 75,  lienPaiement: "" },
      { nom: "A2 (42 × 59,4 cm)", prix: 130, lienPaiement: "" },
    ],
  },
  {
    titre: "Sans titre II",
    src: "images/tirages/tirage-2.svg",
    description: "Tirage fine art sur papier Hahnemühle Photo Rag 308 g, signé et numéroté.",
    edition: 30,
    formats: [
      { nom: "A4 (21 × 29,7 cm)", prix: 45,  lienPaiement: "" },
      { nom: "A3 (29,7 × 42 cm)", prix: 75,  lienPaiement: "" },
      { nom: "A2 (42 × 59,4 cm)", prix: 130, lienPaiement: "" },
    ],
  },
  {
    titre: "Sans titre III",
    src: "images/tirages/tirage-3.svg",
    description: "Tirage fine art sur papier baryté, signé et numéroté.",
    edition: 15,
    formats: [
      { nom: "A3 (29,7 × 42 cm)", prix: 90,  lienPaiement: "" },
      { nom: "A2 (42 × 59,4 cm)", prix: 160, lienPaiement: "" },
    ],
  },
  {
    titre: "Sans titre IV",
    src: "images/tirages/tirage-4.svg",
    description: "Tirage fine art sur papier Hahnemühle Photo Rag 308 g, signé et numéroté.",
    edition: 30,
    formats: [
      { nom: "A4 (21 × 29,7 cm)", prix: 45,  lienPaiement: "" },
      { nom: "A3 (29,7 × 42 cm)", prix: 75,  lienPaiement: "" },
    ],
  },
];
