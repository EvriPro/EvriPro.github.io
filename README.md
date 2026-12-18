# evripro.github.io
\nDépôt public (rendu public le 18 déc. 2026) : GitHub Pages le publie depuis la branche `main`, à la racine.

Racine de `https://evripro.github.io/`. Ce dépôt ne sert qu'à :

- publier `/.well-known/assetlinks.json`, la preuve que l'app Android HomeSoon (`io.github.evripro.homesoon`) et le site vont ensemble. Ce fichier est généré par `python3 tools/android.py --empreinte …` dans le dépôt App-travaux-Maison (voir `android/LISEZMOI.md`), puis copié ici ;
- renvoyer `https://evripro.github.io/` vers le site vitrine.

L'app (`/App-travaux-Maison/`) et le site (`/homesoon/`) restent publiés par leurs propres dépôts.
`.nojekyll` est indispensable : sans lui, GitHub Pages ne publie pas le dossier `.well-known`.
Ne pas ajouter de `404.html` ici : il s'appliquerait aussi aux pages introuvables des autres sites.
