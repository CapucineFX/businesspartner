/* Header : thème, menu mobile, lien actif */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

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
