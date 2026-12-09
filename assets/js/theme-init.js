/* Thème et profil enregistrés, appliqués avant l'affichage */
(function () {
  var r = document.documentElement, t, a;
  try { t = localStorage.getItem('bp-theme'); a = localStorage.getItem('bp-aud'); } catch (e) {}
  if (!t) t = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  if (location.hash === '#partenaire') a = 'partenaire';
  if (location.hash === '#client') a = 'client';
  r.setAttribute('data-bs-theme', t);
  if (r.hasAttribute('data-audience')) r.setAttribute('data-audience', a === 'partenaire' ? 'partenaire' : 'client');
  r.classList.add('js');
})();
