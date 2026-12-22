/* Header : construction (menus de chaque page), thème, menu mobile, lien actif */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Menus de chaque page ----------
     page = attribut data-page du <body> (accueil par défaut)
     spy  = id des sections qui allument le lien (séparés par un espace)
     pour = client ou partenaire : lien affiché pour ce profil seulement
     onglets = barre de navigation en bas de l'écran sur mobile (5 maximum) */
  var MENUS = {
    accueil: {
      accueil: '#top',
      profils: 'boutons',
      cta: '<span data-for="client">Parlons de votre projet</span><span data-for="partenaire">Devenir partenaire</span>',
      liens: [
        { href: '#location', spy: 'location', texte: 'Location financière', pour: 'client' },
        { href: '#levier', spy: 'levier', texte: 'Levier commercial', pour: 'partenaire' },
        { href: '#secteurs', spy: 'secteurs', texte: 'Secteurs' },
        { href: '#pourquoi', spy: 'pourquoi', texte: 'Pourquoi nous', pour: 'client' },
        { href: '#relation', spy: 'relation', texte: 'Relation partenaire', pour: 'partenaire' },
        { href: '#parcours', spy: 'parcours', texte: 'Votre parcours', pour: 'client' },
        { href: '#fonctionnement', spy: 'fonctionnement', texte: 'Fonctionnement', pour: 'partenaire' }
      ],
      onglets: [
        { href: '#top', spy: 'hero', icone: 'house', texte: 'Accueil' },
        { href: '#location', spy: 'location', icone: 'stars', texte: 'Solution', pour: 'client' },
        { href: '#levier', spy: 'levier', icone: 'stars', texte: 'Levier', pour: 'partenaire' },
        { href: '#secteurs', spy: 'secteurs pourquoi relation', icone: 'grid', texte: 'Secteurs' },
        { href: '#parcours', spy: 'parcours', icone: 'list-ol', texte: 'Étapes', pour: 'client' },
        { href: '#fonctionnement', spy: 'fonctionnement', icone: 'list-ol', texte: 'Étapes', pour: 'partenaire' },
        { href: '#contact', spy: 'contact', icone: 'chat-dots', texte: 'Contact' }
      ]
    },
    entreprises: {
      accueil: './index.html',
      profils: 'liens',
      cta: 'Parlons de votre projet',
      liens: [
        { href: '#location', spy: 'location', texte: 'Location financière' },
        { href: '#secteurs', spy: 'secteurs', texte: 'Secteurs' },
        { href: '#pourquoi', spy: 'pourquoi', texte: 'Pourquoi nous' },
        { href: '#parcours', spy: 'parcours', texte: 'Votre parcours' }
      ],
      onglets: [
        { href: '#top', spy: 'hero', icone: 'house', texte: 'Accueil' },
        { href: '#location', spy: 'location', icone: 'stars', texte: 'Solution' },
        { href: '#secteurs', spy: 'secteurs pourquoi', icone: 'grid', texte: 'Secteurs' },
        { href: '#parcours', spy: 'parcours', icone: 'list-ol', texte: 'Étapes' },
        { href: '#contact', spy: 'contact', icone: 'chat-dots', texte: 'Contact' }
      ]
    },
    partenaires: {
      accueil: './index.html',
      profils: 'liens',
      cta: 'Devenir partenaire',
      liens: [
        { href: '#levier', spy: 'levier', texte: 'Levier commercial' },
        { href: '#secteurs', spy: 'secteurs', texte: 'Secteurs' },
        { href: '#relation', spy: 'relation', texte: 'Relation partenaire' },
        { href: '#fonctionnement', spy: 'fonctionnement', texte: 'Fonctionnement' }
      ],
      onglets: [
        { href: '#top', spy: 'hero levier', icone: 'house', texte: 'Accueil' },
        { href: '#secteurs', spy: 'secteurs', icone: 'grid', texte: 'Secteurs' },
        { href: '#relation', spy: 'relation', icone: 'people', texte: 'Relation' },
        { href: '#fonctionnement', spy: 'fonctionnement', icone: 'list-ol', texte: 'Étapes' },
        { href: '#contact', spy: 'contact', icone: 'chat-dots', texte: 'Contact' }
      ]
    }
  };

  var page = document.body.getAttribute('data-page') || 'accueil';
  var menu = MENUS[page] || MENUS.accueil;

  /* ---------- Construction du HTML ---------- */
  function pour(l) { return l.pour ? ' data-for="' + l.pour + '"' : ''; }

  var navDesktop = menu.liens.map(function (l) {
    return '<li' + pour(l) + '><a href="' + l.href + '" data-spy="' + l.spy + '">' + l.texte + '</a></li>';
  }).join('');

  var navMobile = menu.liens.map(function (l) {
    return '<a class="bp-drawer__link"' + pour(l) + ' href="' + l.href + '" data-spy="' + l.spy + '">' + l.texte + '</a>';
  }).join('');

  function profils(icones) {
    var ico = function (nom) { return icones ? '<i class="bi bi-' + nom + '" aria-hidden="true"></i> ' : ''; };
    if (menu.profils === 'boutons') {
      return '<button type="button" data-aud-set="client" aria-pressed="true">' + ico('buildings') + 'Client</button>' +
             '<button type="button" data-aud-set="partenaire" aria-pressed="false">' + ico('people-fill') + 'Partenaire</button>';
    }
    return '<a href="./entreprises.html"' + (page === 'entreprises' ? ' aria-current="page"' : '') + '>' + ico('buildings') + 'Client</a>' +
           '<a href="./partenaires.html"' + (page === 'partenaires' ? ' aria-current="page"' : '') + '>' + ico('people-fill') + 'Partenaire</a>';
  }

  var html =
    '<header class="bp-header" id="bp-header">' +
      '<div class="container bp-header__inner">' +
        '<a class="brand" href="' + menu.accueil + '" aria-label="Business Partners, accueil">' +
          '<img class="logo-color" src="./assets/img/logo.svg" alt="Business Partners" width="150" height="43">' +
          '<img class="logo-white" src="./assets/img/logo-blanc.svg" alt="" width="150" height="43" aria-hidden="true">' +
        '</a>' +
        '<nav aria-label="Navigation principale" class="show-lg"><ul class="bp-nav">' + navDesktop + '</ul></nav>' +
        '<div class="bp-actions">' +
          '<div class="aud-switch show-lg" role="group" aria-label="Je suis">' + profils(false) + '</div>' +
          '<button id="theme-btn" class="theme-switch" type="button" role="switch" aria-checked="false" aria-label="Changer de thème">' +
            '<span class="thumb"><i class="bi bi-moon-stars-fill" aria-hidden="true"></i><i class="bi bi-sun-fill" aria-hidden="true"></i></span>' +
          '</button>' +
          '<a class="btn-header show-lg" href="#contact" data-spy="contact">Contact</a>' +
          '<button class="nav-toggle" id="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="drawer"><i class="bi bi-list" aria-hidden="true"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="container bp-subbar">' +
        '<div class="aud-switch" role="group" aria-label="Je suis">' + profils(true) + '</div>' +
      '</div>' +
    '</header>' +
    '<div class="bp-backdrop" data-close></div>' +
    '<aside class="bp-drawer" id="drawer" aria-label="Menu" aria-hidden="true">' +
      '<div class="bp-drawer__head">' +
        '<span>Menu</span>' +
        '<button type="button" class="nav-toggle" data-close aria-label="Fermer le menu"><i class="bi bi-x-lg" aria-hidden="true"></i></button>' +
      '</div>' +
      '<nav aria-label="Menu mobile">' + navMobile + '</nav>' +
      '<a class="btn-bp" href="#contact">' + menu.cta + ' <i class="bi bi-arrow-right" aria-hidden="true"></i></a>' +
    '</aside>';

  var slot = $('#header');
  if (slot) slot.outerHTML = html;
  else document.body.insertAdjacentHTML('afterbegin', html);

  /* Barre d'onglets mobile, en fin de page */
  var onglets = menu.onglets.map(function (o) {
    return '<a href="' + o.href + '"' + pour(o) + ' data-spy="' + o.spy + '"><i class="bi bi-' + o.icone + '" aria-hidden="true"></i><span>' + o.texte + '</span></a>';
  }).join('');
  document.body.insertAdjacentHTML('beforeend', '<nav class="tabbar" aria-label="Navigation rapide">' + onglets + '</nav>');

  /* ---------- Thème clair / sombre ---------- */
  var themeBtn = $('#theme-btn');
  function setTheme(t) {
    root.setAttribute('data-bs-theme', t);
    try { localStorage.setItem('bp-theme', t); } catch (e) {}
    if (themeBtn) {
      themeBtn.setAttribute('aria-checked', String(t === 'light'));
      themeBtn.setAttribute('aria-label', t === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre');
    }
  }
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
  });
  setTheme(root.getAttribute('data-bs-theme') || 'light');

  /* ---------- Menu latéral (mobile) ---------- */
  var burger = $('#burger');
  var drawer = $('#drawer');
  function setDrawer(open) {
    if (!burger || !drawer) return;
    root.classList.toggle('drawer-open', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    if (open) $('[data-close]', drawer).focus(); else burger.focus({ preventScroll: true });
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () { setDrawer(true); });
    $$('[data-close]').forEach(function (el) { el.addEventListener('click', function () { setDrawer(false); }); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('drawer-open')) setDrawer(false);
    });
  }

  /* ---------- Défilement ---------- */
  var header = $('#bp-header');
  if (!header) return;
  var heroEl = $('#hero');
  var sections = $$('main section[id]');
  var spyLinks = $$('[data-spy]');

  function spy() {
    var cur = null, off = header.offsetHeight + 60;
    sections.forEach(function (s) {
      if (s.offsetParent !== null && s.getBoundingClientRect().top <= off) cur = s.id;
    });
    if (sections.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) cur = 'contact';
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
      header.classList.toggle('scrolled', window.scrollY > 8);
      if (heroEl) header.classList.toggle('show-aud', heroEl.getBoundingClientRect().bottom < 120);
      spy();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  document.addEventListener('bp:audience', onScroll);
  onScroll();
})();
