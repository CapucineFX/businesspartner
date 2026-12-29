(function () {
  const root = document.documentElement;
  let theme, profil;
  try {
    theme = localStorage.getItem('bp-theme');
    profil = localStorage.getItem('bp-aud');
  } catch (e) {}

  if (location.hash === '#client' || location.hash === '#partenaire') profil = location.hash.slice(1);

  root.dataset.bsTheme = theme || 'light';
  root.dataset.audience = profil === 'partenaire' ? 'partenaire' : 'client';
  root.classList.add('js');
})();