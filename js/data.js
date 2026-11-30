/* ==========================================================
   CONTENU DU SITE — c'est le seul fichier à modifier au quotidien.
   - Remplacez les images dans /images (gardez les mêmes noms
     ou changez le chemin "src" ci-dessous).
   - Pour la boutique : collez un lien de paiement Stripe
     (ou PayPal, SumUp…) dans "lienPaiement". Laissé vide,
     le bouton ouvre un e-mail de commande pré-rempli.
   ========================================================== */

const SITE = {
  email: "contact@exemple.com",       // ← votre adresse e-mail
  instagram: "medusa.raw",
};

/* Portfolio — "serie" sert aux filtres au-dessus de la galerie */
const PORTFOLIO = [
  { src: "images/portfolio/photo-01.svg", titre: "Sans titre I",   serie: "Portraits" },
  { src: "images/portfolio/photo-02.svg", titre: "Sans titre II",  serie: "Paysages" },
  { src: "images/portfolio/photo-03.svg", titre: "Sans titre III", serie: "Rue" },
  { src: "images/portfolio/photo-04.svg", titre: "Sans titre IV",  serie: "Portraits" },
  { src: "images/portfolio/photo-05.svg", titre: "Sans titre V",   serie: "Paysages" },
  { src: "images/portfolio/photo-06.svg", titre: "Sans titre VI",  serie: "Rue" },
  { src: "images/portfolio/photo-07.svg", titre: "Sans titre VII", serie: "Paysages" },
  { src: "images/portfolio/photo-08.svg", titre: "Sans titre VIII",serie: "Portraits" },
  { src: "images/portfolio/photo-09.svg", titre: "Sans titre IX",  serie: "Rue" },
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
