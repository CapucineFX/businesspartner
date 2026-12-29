(function () {
  const root = document.documentElement;
  const sombre = matchMedia('(prefers-color-scheme: dark)').matches;
  let theme, profil;
  try {
    theme = localStorage.getItem('bp-theme');
    profil = localStorage.getItem('bp-aud');
  } catch (e) {}

  if (location.hash === '#client' || location.hash === '#partenaire') profil = location.hash.slice(1);

  root.dataset.bsTheme = theme || (sombre ? 'dark' : 'light');
  root.dataset.audience = profil === 'partenaire' ? 'partenaire' : 'client';
  root.classList.add('js');
})();
