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

/* Portfolio — "serie" = le projet ; chaque projet devient un filtre au-dessus de la galerie.
   Pour ajouter une photo à un projet, copiez une ligne et écrivez le nom du projet à l'identique. */
const P1 = "Porsche club Francorchamps days 2026";
const P2 = "Duathlon Thiennes 2026";
const P3 = "Tri-Du Ardres 2026";
const P4 = "Focus on Youn";

const PORTFOLIO = [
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

  // Photos d'exemple, à remplacer par vos images
  { src: "images/portfolio/photo-01.svg", titre: "Sans titre I",    serie: P1 },
  { src: "images/portfolio/photo-02.svg", titre: "Sans titre II",   serie: P1 },
  { src: "images/portfolio/photo-03.svg", titre: "Sans titre III",  serie: P1 },
  { src: "images/portfolio/photo-04.svg", titre: "Sans titre IV",   serie: P2 },
  { src: "images/portfolio/photo-05.svg", titre: "Sans titre V",    serie: P2 },
  { src: "images/portfolio/photo-08.svg", titre: "Sans titre VIII", serie: P4 },
  { src: "images/portfolio/photo-09.svg", titre: "Sans titre IX",   serie: P4 },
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
