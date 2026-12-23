/* Header : construction, thème clair / sombre, onglets mobiles, lien actif */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Textes FR / EN (en.html a <html lang="en">) ----------
     spy  = id des sections qui allument le lien (séparés par un espace)
     pour = client ou partenaire : lien affiché pour ce profil seulement
     onglets = barre de navigation en bas de l'écran sur mobile */
  var EN = root.lang === 'en';
  var T = EN ? {
    accueil: 'Business Partners, home', langue: 'Language', nav: 'Main navigation', jeSuis: 'I am', partenaire: 'Partner',
    theme: 'Switch theme', clair: 'Switch to light mode', sombre: 'Switch to dark mode', rapide: 'Quick navigation',
    liens: ['Equipment leasing', 'Sales driver', 'Sectors', 'Why us', 'Partnership', 'How it works', 'How it works'],
    onglets: ['Home', 'Solution', 'Sales', 'Sectors', 'Steps', 'Steps']
  } : {
    accueil: 'Business Partners, accueil', langue: 'Langue', nav: 'Navigation principale', jeSuis: 'Je suis', partenaire: 'Partenaire',
    theme: 'Changer de thème', clair: 'Passer en mode clair', sombre: 'Passer en mode sombre', rapide: 'Navigation rapide',
    liens: ['Location financière', 'Levier commercial', 'Secteurs', 'Pourquoi nous', 'Relation partenaire', 'Votre parcours', 'Fonctionnement'],
    onglets: ['Accueil', 'Solution', 'Levier', 'Secteurs', 'Étapes', 'Étapes']
  };

  var LIENS = [
    { href: '#location', spy: 'location', pour: 'client' },
    { href: '#levier', spy: 'levier', pour: 'partenaire' },
    { href: '#secteurs', spy: 'secteurs' },
    { href: '#pourquoi', spy: 'pourquoi', pour: 'client' },
    { href: '#relation', spy: 'relation', pour: 'partenaire' },
    { href: '#parcours', spy: 'parcours', pour: 'client' },
    { href: '#fonctionnement', spy: 'fonctionnement', pour: 'partenaire' }
  ];
  var ONGLETS = [
    { href: '#top', spy: 'hero', icone: 'house' },
    { href: '#location', spy: 'location', icone: 'stars', pour: 'client' },
    { href: '#levier', spy: 'levier', icone: 'stars', pour: 'partenaire' },
    { href: '#secteurs', spy: 'secteurs pourquoi relation', icone: 'grid' },
    { href: '#parcours', spy: 'parcours', icone: 'list-ol', pour: 'client' },
    { href: '#fonctionnement', spy: 'fonctionnement', icone: 'list-ol', pour: 'partenaire' },
    { href: '#contact', spy: 'contact', icone: 'chat-dots', texte: 'Contact' }
  ];

  /* ---------- Construction du HTML ---------- */
  function pour(l) { return l.pour ? ' data-for="' + l.pour + '"' : ''; }

  function profils(icones) {
    var ico = function (nom) { return icones ? '<i class="bi bi-' + nom + '" aria-hidden="true"></i> ' : ''; };
    return '<div class="aud-switch' + (icones ? '' : ' show-lg') + '" role="group" aria-label="' + T.jeSuis + '">' +
      '<button type="button" data-aud-set="client" aria-pressed="true">' + ico('buildings') + 'Client</button>' +
      '<button type="button" data-aud-set="partenaire" aria-pressed="false">' + ico('people-fill') + T.partenaire + '</button>' +
    '</div>';
  }

  /* FR | EN : la langue de la page est allumée, l'autre mène à l'autre version */
  var langues = '<div class="lang-switch" role="group" aria-label="' + T.langue + '">' +
    '<a href="./index.html" hreflang="fr" lang="fr"' + (EN ? '' : ' aria-current="true"') + ' title="Version française">🇫🇷 FR</a>' +
    '<a href="./en.html" hreflang="en" lang="en"' + (EN ? ' aria-current="true"' : '') + ' title="English version">🇬🇧 EN</a>' +
  '</div>';

  var nav = LIENS.map(function (l, i) {
    return '<li' + pour(l) + '><a href="' + l.href + '" data-spy="' + l.spy + '">' + T.liens[i] + '</a></li>';
  }).join('');

  var header =
    '<header class="bp-header" id="bp-header">' +
      '<div class="container bp-header__inner">' +
        '<a class="brand" href="#top" aria-label="' + T.accueil + '">' +
          '<img class="logo-color" src="./assets/img/logo.svg" alt="Business Partners" height="36">' +
          '<img class="logo-white" src="./assets/img/logo-blanc.svg" alt="Business Partners" height="36">' +
        '</a>' +
        '<nav aria-label="' + T.nav + '" class="show-lg"><ul class="bp-nav">' + nav + '</ul></nav>' +
        '<div class="bp-actions">' +
          profils(false) +
          langues +
          '<button id="theme-btn" class="theme-switch" type="button" role="switch" aria-checked="false" aria-label="' + T.theme + '">' +
            '<span class="thumb"><i class="bi bi-moon-stars-fill" aria-hidden="true"></i><i class="bi bi-sun-fill" aria-hidden="true"></i></span>' +
          '</button>' +
          '<a class="btn-header show-lg" href="#contact" data-spy="contact">Contact</a>' +
        '</div>' +
      '</div>' +
      '<div class="container bp-subbar">' + profils(true) + '</div>' +
    '</header>';

  var slot = $('#header');
  if (slot) slot.outerHTML = header;
  else document.body.insertAdjacentHTML('afterbegin', header);

  /* Barre d'onglets mobile, en fin de page */
  var onglets = ONGLETS.map(function (o, i) {
    return '<a href="' + o.href + '"' + pour(o) + ' data-spy="' + o.spy + '"><i class="bi bi-' + o.icone + '" aria-hidden="true"></i><span>' + (o.texte || T.onglets[i]) + '</span></a>';
  }).join('');
  document.body.insertAdjacentHTML('beforeend', '<nav class="tabbar" aria-label="' + T.rapide + '">' + onglets + '</nav>');

  /* ---------- Thème clair / sombre ---------- */
  var themeBtn = $('#theme-btn');
  function setTheme(theme) {
    root.setAttribute('data-bs-theme', theme);
    try { localStorage.setItem('bp-theme', theme); } catch (e) {}
    themeBtn.setAttribute('aria-checked', String(theme === 'light'));
    themeBtn.setAttribute('aria-label', theme === 'dark' ? T.clair : T.sombre);
  }
  themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
  });
  setTheme(root.getAttribute('data-bs-theme') || 'light');

  /* ---------- Défilement : header compact, profil visible, lien actif ---------- */
  var bar = $('#bp-header');
  var heroEl = $('#hero');
  var sections = $$('main section[id]');
  var spyLinks = $$('[data-spy]');

  function spy() {
    var cur = null, off = bar.offsetHeight + 60;
    sections.forEach(function (s) {
      if (s.offsetParent !== null && s.getBoundingClientRect().top <= off) cur = s.id;
    });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 6) cur = 'contact';
    spyLinks.forEach(function (a) {
      var on = !!cur && a.getAttribute('data-spy').split(' ').indexOf(cur) > -1;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      bar.classList.toggle('scrolled', window.scrollY > 8);
      if (heroEl) bar.classList.toggle('show-aud', heroEl.getBoundingClientRect().bottom < 120);
      spy();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  document.addEventListener('bp:audience', onScroll);
  onScroll();
})();
