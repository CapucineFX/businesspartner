/* Business Partners — script unique (remplace header.js, carousel.js, nav.js).
   Thème clair/sombre, profil client/partenaire, secteurs, formulaire, apparition au scroll. */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }

  /* ---------- Thème ---------- */
  function setTheme(t) {
    root.setAttribute('data-bs-theme', t);
    store('bp-theme', t);
    var b = $('#theme-btn');
    if (b) { b.setAttribute('aria-checked', String(t === 'light')); b.setAttribute('aria-label', t === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'); }
  }
  var themeBtn = $('#theme-btn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
  });
  setTheme(root.getAttribute('data-bs-theme') || 'light');

  /* ---------- Profil client / partenaire ---------- */
  var form = $('#contact-form');
  function setAudience(a) {
    root.setAttribute('data-audience', a);
    store('bp-aud', a);
    $$('button[data-aud-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-aud-set') === a));
    });
    $$('[data-ph-client]').forEach(function (el) {
      el.placeholder = el.getAttribute(a === 'client' ? 'data-ph-client' : 'data-ph-partenaire');
    });
    if (form) {
      form.elements.profil.value = a;
      form.elements.subject.value = 'Nouvelle demande Business Partners — ' + a;
    }
  }
  // Changer de profil ne fait plus défiler la page : on garde le bouton cliqué à la même place à l'écran
  $$('[data-aud-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var before = b.getBoundingClientRect().top;
      setAudience(b.getAttribute('data-aud-set'));
      var delta = b.getBoundingClientRect().top - before;
      if (delta && b.tagName === 'BUTTON') {
        var prevB = root.style.scrollBehavior; root.style.scrollBehavior = 'auto';
        window.scrollBy(0, delta);
        root.style.scrollBehavior = prevB;
      }
    });
  });
  setAudience(root.getAttribute('data-audience') || 'client');

  /* ---------- Mot qui change dans le titre du hero ---------- */
  var rot = $('#rot');
  var rotIdx = 0;
  function words() { return rot.getAttribute('data-words-' + root.getAttribute('data-audience')).split('|'); }
  if (rot && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    setInterval(function () {
      var w = words();
      rotIdx = (rotIdx + 1) % w.length;
      rot.classList.add('out');
      setTimeout(function () {
        rot.textContent = w[rotIdx];
        rot.classList.remove('out'); rot.classList.add('pre');
        void rot.offsetWidth;
        rot.classList.remove('pre');
      }, 350);
    }, 2600);
  }

  /* ---------- Header : ombre, menu latéral, lien actif au scroll ---------- */
  var header = $('#bp-header');
  var burger = $('#burger');
  function setDrawer(open) {
    root.classList.toggle('drawer-open', open);
    burger.setAttribute('aria-expanded', String(open));
    $('#drawer').setAttribute('aria-hidden', String(!open));
    if (open) $('#drawer [data-close]').focus(); else burger.focus({ preventScroll: true });
  }
  burger.addEventListener('click', function () { setDrawer(true); });
  $$('[data-close]').forEach(function (el) { el.addEventListener('click', function () { setDrawer(false); }); });
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('drawer-open')) setDrawer(false); });

  var heroEl = $('#hero');
  var sections = $$('main section[id]');
  var spyLinks = $$('[data-spy]');
  function spy() {
    var cur = null, off = header.offsetHeight + 60;
    sections.forEach(function (s) { if (s.offsetParent !== null && s.getBoundingClientRect().top <= off) cur = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) cur = 'contact';
    spyLinks.forEach(function (a) {
      var on = !!cur && a.getAttribute('data-spy').split(' ').indexOf(cur) > -1;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { header.classList.toggle('scrolled', window.scrollY > 8); header.classList.toggle('show-aud', heroEl.getBoundingClientRect().bottom < 120); spy(); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- Cartes à faire glisser (mobile) : points de position ---------- */
  $$('.swipe-m').forEach(function (row) {
    var dots = document.createElement('div');
    dots.className = 'swipe-dots'; dots.setAttribute('aria-hidden', 'true');
    var f = row.getAttribute('data-for'); if (f) dots.setAttribute('data-for', f);
    row.parentNode.insertBefore(dots, row.nextSibling);
    var kids = [].slice.call(row.children);
    kids.forEach(function () { dots.appendChild(document.createElement('i')); });
    function upd() {
      if (!row.offsetParent) return;
      var k = kids[0], step = k.offsetWidth + 12;
      var i = Math.min(kids.length - 1, Math.max(0, Math.round(row.scrollLeft / step)));
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) i = kids.length - 1;
      [].forEach.call(dots.children, function (d, n) { d.classList.toggle('on', n === i); });
    }
    row.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd, { passive: true });
    upd();
  });

  /* ---------- Secteurs ---------- */
  var tiles = $$('.tile');
  var panels = $$('.sector-panel');
  var dotsBox = $('#sector-dots');
  var current = -1;
  tiles.forEach(function () { if (dotsBox) dotsBox.appendChild(document.createElement('i')); });
  function openSector(i) {
    current = (i + tiles.length) % tiles.length;
    tiles.forEach(function (t, k) { t.setAttribute('aria-expanded', String(k === current)); });
    panels.forEach(function (p, k) { p.hidden = k !== current; });
    if (dotsBox) $$('i', dotsBox).forEach(function (d, k) { d.classList.toggle('on', k === current); });
  }
  tiles.forEach(function (t, i) { t.addEventListener('click', function () { openSector(i); }); });
  var prev = $('#sector-prev'), next = $('#sector-next');
  if (prev) prev.addEventListener('click', function () { openSector(current - 1); });
  if (next) next.addEventListener('click', function () { openSector(current + 1); });
  if (tiles.length) openSector(0);

  // « Étudier mon projet » : pré-remplit le secteur du formulaire
  $$('[data-pick-sector]').forEach(function (a) {
    a.addEventListener('click', function () {
      var sel = $('#secteur');
      if (sel) sel.value = a.getAttribute('data-pick-sector');
    });
  });

  /* ---------- Formulaire (Web3Forms) ---------- */
  var err = $('#form-error'), okBox = $('#form-success'), submit = form && $('button[type="submit"]', form);
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.classList.remove('show');
      if (!form.checkValidity()) { err.textContent = 'Veuillez renseigner tous les champs obligatoires (*).'; err.classList.add('show'); form.reportValidity(); return; }
      submit.disabled = true;
      fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d.success) throw new Error(d.message || 'Erreur');
          form.hidden = true; $('#profil-tabs').hidden = true; okBox.hidden = false; form.reset(); setAudience(root.getAttribute('data-audience'));
        })
        .catch(function () { err.textContent = "L'envoi a échoué. Réessayez dans un instant ou écrivez-nous directement."; err.classList.add('show'); })
        .then(function () { submit.disabled = false; });
    });
    var again = $('#reset-form-btn');
    if (again) again.addEventListener('click', function () { okBox.hidden = true; form.hidden = false; $('#profil-tabs').hidden = false; });
  }

  /* ---------- Apparition au scroll ---------- */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  var items = $$('.reveal');
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduced) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  function countUp(el) {
    var end = +el.getAttribute('data-count'), t0 = null;
    (function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min((t - t0) / 1100, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
      $$('[data-count]', en.target).forEach(countUp);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  items.forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    io.observe(el);
  });
})();
