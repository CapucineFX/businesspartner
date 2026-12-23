# Business Partners : site complet

Dossier autonome : ouvrez `index.html` dans un navigateur ou déposez tout le dossier chez votre hébergeur (GitHub Pages, OVH…). Aucun fichier n'est chargé depuis une adresse externe : Bootstrap, les icônes et les polices sont dans le dossier.

La seule connexion externe est l'envoi du formulaire de contact au service Web3Forms (`api.web3forms.com`), indispensable pour recevoir les demandes par e-mail.

## Arborescence

```
business-partners/
├── index.html                 page d'accueil (profils client et partenaire)
├── mentions-legales.html      modèle à compléter
├── confidentialite.html       modèle à compléter
└── assets/
    ├── css/
    │   ├── fonts.css          polices Inter et Space Grotesk (locales)
    │   └── site.css           styles du site
    ├── js/
    │   ├── theme-init.js      thème et profil appliqués avant l'affichage (dans le <head>)
    │   ├── header.js          header : thème clair / sombre, menu mobile, lien actif
    │   └── site.js            profil client / partenaire, secteurs, formulaire, animations
    ├── img/
    │   ├── logo.svg           logo couleur (mode clair)
    │   ├── logo-blanc.svg     logo blanc (mode sombre), recadré à la même taille
    │   └── secteurs/          photos des 4 tuiles secteurs
    ├── fonts/                 fichiers .woff2 (licence SIL OFL)
    └── vendor/
        ├── bootstrap/         bootstrap.min.css 5.3.3 (licence MIT)
        └── bootstrap-icons/   bootstrap-icons.min.css 1.11.3 + fonts/ (licence MIT)
```

Le JavaScript de Bootstrap n'est pas inclus : le site ne l'utilise pas (menu, secteurs et formulaire sont gérés par `header.js` et `site.js`).

## À savoir

- **Liens des secteurs** : les boutons « Découvrir Logistique », « Découvrir Robotique », « Découvrir Santé & Défibrillateurs » et « Découvrir Informatique » pointent vers `logistique/`, `robotique/`, `sante-defibrillateurs/` et `informatique/`. Ces pages n'existent pas encore : créez un dossier par secteur avec un `index.html` dedans.
- **Logo** : le logo blanc avait une marge transparente autour du dessin, il paraissait plus petit en mode sombre. Il a été recadré pour s'afficher exactement à la même taille que le logo couleur.
- **Pages légales** : remplacez chaque `[crochet]` dans `mentions-legales.html` et `confidentialite.html`.
- **Formulaire** : la clé Web3Forms est celle de votre site actuel.
