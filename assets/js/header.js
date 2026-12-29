(function () {
  const root = document.documentElement;
  const accueil = document.body.dataset.page === 'accueil';

  const profils = (classe) => `
    <div class="aud-switch ${classe}" role="group" aria-label="Je suis">
      <button type="button" data-aud-set="client"><i class="bi bi-buildings" aria-hidden="true"></i> Client</button>
      <button type="button" data-aud-set="partenaire"><i class="bi bi-people-fill" aria-hidden="true"></i> Partenaire</button>
    </div>`;

  const nav = `
    <nav class="show-lg" aria-label="Navigation principale">
      <ul class="bp-nav">
        <li data-for="client"><a href="#location">Location financière</a></li>
        <li data-for="partenaire"><a href="#levier">Levier commercial</a></li>
        <li><a href="#secteurs">Secteurs</a></li>
        <li data-for="client"><a href="#pourquoi">Pourquoi nous</a></li>
        <li data-for="partenaire"><a href="#relation">Relation partenaire</a></li>
        <li data-for="client"><a href="#parcours">Votre parcours</a></li>
        <li data-for="partenaire"><a href="#fonctionnement">Fonctionnement</a></li>
      </ul>
    </nav>`;

  const tabbar = `
    <nav class="tabbar" aria-label="Navigation rapide">
      <a href="#top" data-spy="hero"><i class="bi bi-house" aria-hidden="true"></i><span>Accueil</span></a>
      <a href="#location" data-for="client"><i class="bi bi-stars" aria-hidden="true"></i><span>Solution</span></a>
      <a href="#levier" data-for="partenaire"><i class="bi bi-stars" aria-hidden="true"></i><span>Levier</span></a>
      <a href="#secteurs" data-spy="secteurs pourquoi relation"><i class="bi bi-grid" aria-hidden="true"></i><span>Secteurs</span></a>
      <a href="#parcours" data-for="client"><i class="bi bi-list-ol" aria-hidden="true"></i><span>Étapes</span></a>
      <a href="#fonctionnement" data-for="partenaire"><i class="bi bi-list-ol" aria-hidden="true"></i><span>Étapes</span></a>
      <a href="#contact"><i class="bi bi-chat-dots" aria-hidden="true"></i><span>Contact</span></a>
    </nav>`;

  document.getElementById('header').outerHTML = `
    <header class="bp-header" id="bp-header">
      <div class="container bp-header__inner">
        <a class="brand" href="${accueil ? '#top' : './index.html'}" aria-label="Business Partners, accueil">
          <img class="logo-color" src="./assets/img/logo.svg" alt="Business Partners" width="125" height="36">
          <img class="logo-white" src="./assets/img/logo-blanc.svg" alt="Business Partners" width="125" height="36">
        </a>
        ${accueil ? nav : ''}
        <div class="bp-actions">
          ${accueil ? profils('show-lg') : ''}
          <button id="theme-btn" class="theme-switch" type="button" role="switch">
            <span class="thumb"><i class="bi bi-moon-stars-fill" aria-hidden="true"></i><i class="bi bi-sun-fill" aria-hidden="true"></i></span>
          </button>
          <a class="btn-header ${accueil ? 'show-lg' : ''}" href="${accueil ? '' : './index.html'}#contact">Contact</a>
        </div>
      </div>
      ${accueil ? `<div class="container bp-subbar">${profils('')}</div>` : ''}
    </header>`;

  document.getElementById('year').textContent = new Date().getFullYear();

  // Thème
  const themeBtn = document.getElementById('theme-btn');

  function majBouton() {
    const clair = root.dataset.bsTheme === 'light';
    themeBtn.setAttribute('aria-checked', clair);
    themeBtn.setAttribute('aria-label', clair ? 'Passer en mode sombre' : 'Passer en mode clair');
  }

  themeBtn.addEventListener('click', () => {
    root.dataset.bsTheme = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('bp-theme', root.dataset.bsTheme); } catch (e) {}
    majBouton();
  });
  majBouton();

  // Lien actif
  const header = document.getElementById('bp-header');
  if (accueil) document.body.insertAdjacentHTML('beforeend', tabbar);
  const sections = document.querySelectorAll('main section[id]');
  const liens = document.querySelectorAll('.bp-nav a, .tabbar a');

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);

    let active = '';
    sections.forEach((s) => {
      if (s.offsetParent && s.getBoundingClientRect().top <= header.offsetHeight + 60) active = s.id;
    });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 6) active = 'contact';

    liens.forEach((a) => {
      const cibles = (a.dataset.spy || a.hash.slice(1)).split(' ');
      const on = cibles.includes(active);
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
