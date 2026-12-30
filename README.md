# Portfolio de Séverin von Allmen

Site statique, sans installation : ouvrir `index.html` dans un navigateur suffit.
Le site est une carte en relief. Chaque lieu est un projet, le sentier va du plus récent au plus ancien, et l'altitude donne le niveau dans les compétences.

## Modifier le site

- Tous les textes sont dans `contenu.js`, et nulle part ailleurs.
- Capture d'un projet : la mettre dans `images/`, puis remplir `image` et `legende` du projet. `role` ajoute une ligne « Mon rôle précis ».
- CV : mettre le PDF dans `cv/`, puis ajouter une ligne dans `cv: [ ]`. Attention aux majuscules : GitHub Pages distingue `CV.pdf` et `cv.pdf`.
- Nouveau projet : l'ajouter dans `contenu.js`, puis lui donner un lieu du même `id` dans `js/carte.js` (`LIEUX`, `SENTIER`, `dessins`).

## Mettre en ligne avec GitHub Pages

1. Remplacer le contenu du dépôt par celui de ce dossier, sous-dossiers `css`, `cv`, `fonts`, `images` et `js` compris.
2. Dans le dépôt : Settings, Pages, « Deploy from a branch », branche `main`, dossier `/ (root)`.

Police : Overpass, licence SIL OFL (voir `fonts/`). 3D : three.js, licence MIT (voir `js/lib/`).
