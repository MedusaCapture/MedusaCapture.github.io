# Médusa, photographe

Site one-page : accueil, portfolio, boutique de tirages, à propos, contact.
HTML/CSS/JS sans dépendance, hébergé gratuitement avec GitHub Pages.

## Mettre vos photos

1. Déposez vos images (JPG, 2000 px de large max, ~300–500 Ko) dans `images/portfolio/` et `images/tirages/`.
   Sur GitHub : ouvrez le dossier, puis **Add file › Upload files**.
2. Ouvrez `js/data.js` et changez les chemins `src`, les titres et les séries.
3. Remplacez `images/hero.svg` (photo d'accueil) et `images/portrait.svg` (À propos), ou changez leur chemin dans `index.html`.
4. Dans `js/data.js`, remplacez `contact@exemple.com` par votre adresse.

## Vendre les tirages

Chaque format a un champ `lienPaiement` dans `js/data.js` :

- **Vide** : le bouton « Commander » ouvre un e-mail de commande pré-rempli. Vous envoyez ensuite un lien de paiement à la main.
- **Avec un lien** : créez un *Payment Link* sur Stripe (un par tirage et format, avec la collecte de l'adresse de livraison activée), puis collez-le. Le client paie directement en ligne.

## Mise en ligne (GitHub Pages)

Settings › Pages › Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
Le site est publié à l'adresse `https://<utilisateur>.github.io/<dépôt>/`.
Un nom de domaine (ex. `medusa-photo.fr`) peut être ajouté dans la même page.

## Police des titres (Elochia)

Les titres utilisent Elochia (Artiveko). Les fichiers `Elochia-Regular.otf` et `Elochia-Italic.otf` vont dans le dossier `fonts/`.
Assurez-vous que votre licence couvre l'usage web (licence « webfont »).
