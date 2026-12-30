// Anciennes adresses de HomeSoon -> nouvelle adresse (30 déc. 2026).
// Garde la page demandée, les paramètres et le « # » (liens de connexion reçus par e-mail).
(function () {
  var N = 'https://homesoon-app.github.io', p = location.pathname, m, cible;
  if ((m = p.match(/^\/App-travaux-Maison(?:\/(.*))?$/i))) cible = N + '/app/' + (m[1] || '');
  else if ((m = p.match(/^\/homesoon(?:\/(.*))?$/i))) cible = N + '/' + (m[1] || '');
  else cible = N + '/';
  cible += location.search + location.hash;
  function aller() { location.replace(cible); }
  // L'ancienne app ne doit plus envoyer de notifications en double : on la débranche avant de partir (1,5 s au plus).
  if (/^\/App-travaux-Maison/i.test(p) && navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
    setTimeout(aller, 1500);
    navigator.serviceWorker.getRegistrations().then(function (l) {
      return Promise.all(l.map(function (r) {
        return (r.pushManager ? r.pushManager.getSubscription() : Promise.resolve(null))
          .then(function (s) { return s && s.unsubscribe(); }).catch(function () {})
          .then(function () { return r.unregister(); });
      }));
    }).then(aller, aller);
  } else aller();
})();
