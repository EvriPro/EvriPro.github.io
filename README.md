# evripro.github.io

Ancienne adresse de HomeSoon. Depuis le changement d'adresse (décidé le 30 déc. 2026), ce dépôt ne sert qu'à renvoyer vers
`https://homesoon-app.github.io/` :

- `/homesoon/…` vers la racine du nouveau site, `/App-travaux-Maison/…` vers `/app/…` (`renvoi.js`, chargé par chaque page ; `404.html` rattrape toutes les autres pages) ;
- `App-travaux-Maison/sw.js` et `test/sw.js` : copies de l'ancien service worker, pour les téléphones qui l'ont encore. `renvoi.js` le débranche à la première ouverture ;
- `homesoon/img/icon-192.png` : logo affiché dans les e-mails déjà envoyés ;
- `.well-known/assetlinks.json` : gardé tant que l'app Android 1.0 (ancienne adresse) existe. La copie utile est dans le dépôt du site.

Ces dossiers ne sont servis que si aucun dépôt EvriPro/homesoon ou EvriPro/App-travaux-Maison ne publie de site : ne pas recréer de dépôt à ces noms.
