/* Business Partners */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

  var EN = root.lang === 'en';   // version anglaise (en.html)

  /* ---------- Profil client / partenaire ---------- */
  var form = $('#contact-form');
  // titre et description de la page d'accueil selon le profil (fiches SEO des deux documents)
  var META = {
    client: {
      titre: "Financement d'équipements professionnels | Business Partners",
      description: "Financez vos équipements professionnels avec Business Partners. Découvrez la location financière, nos secteurs d'intervention et présentez votre projet."
    },
    partenaire: {
      titre: 'Financement locatif pour fournisseurs | Business Partners',
      description: 'Fournisseurs et distributeurs : développez vos ventes grâce au financement locatif. Découvrez les solutions et l’accompagnement de Business Partners.'
    }
  };
  if (EN) META = {
    client: {
      titre: 'Business equipment financing | Business Partners',
      description: 'Finance your business equipment with Business Partners. Discover equipment leasing, the sectors we cover and tell us about your project.'
    },
    partenaire: {
      titre: 'Lease financing for suppliers | Business Partners',
      description: 'Suppliers and distributors: grow your sales with lease financing. Discover the solutions and support offered by Business Partners.'
    }
  };
  function setAudience(a) {
    root.setAttribute('data-audience', a);
    try { localStorage.setItem('bp-aud', a); } catch (e) {}
    $$('button[data-aud-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-aud-set') === a));
    });
    $$('[data-ph-client]').forEach(function (el) {
      el.placeholder = el.getAttribute(a === 'client' ? 'data-ph-client' : 'data-ph-partenaire');
    });
    if (form) {
      // les champs de l'autre profil sont désactivés : ni vérifiés, ni envoyés
      $$('[data-for] input, [data-for] select, [data-for] textarea', form).forEach(function (el) {
        el.disabled = el.closest('[data-for]').getAttribute('data-for') !== a;
      });
      form.elements.profil.value = a;
      form.elements.subject.value = (EN ? 'New Business Partners request (EN) — ' : 'Nouvelle demande Business Partners — ') + a;
    }
    if (META[a] && document.body.getAttribute('data-page') === 'accueil') {
      document.title = META[a].titre;
      var md = $('meta[name="description"]'); if (md) md.setAttribute('content', META[a].description);
    }
    document.dispatchEvent(new CustomEvent('bp:audience', { detail: a }));
  }
  $$('[data-aud-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var before = b.getBoundingClientRect().top;
      setAudience(b.getAttribute('data-aud-set'));
      var delta = b.getBoundingClientRect().top - before;
      if (delta && b.tagName === 'BUTTON' && b.offsetParent) {
        var prevB = root.style.scrollBehavior; root.style.scrollBehavior = 'auto';
        window.scrollBy(0, delta);
        root.style.scrollBehavior = prevB;
      }
    });
  });
  setAudience(root.getAttribute('data-audience') || 'client');

  /* ---------- Cartes mobile ---------- */
  $$('.swipe-m').forEach(function (row) {
    var dots = document.createElement('div');
    dots.className = 'swipe-dots'; dots.setAttribute('aria-hidden', 'true');
    var f = row.getAttribute('data-for'); if (f) dots.setAttribute('data-for', f);
    row.parentNode.insertBefore(dots, row.nextSibling);
    var kids = [].slice.call(row.children);
    kids.forEach(function () { dots.appendChild(document.createElement('i')); });
    function upd() {
      if (!row.offsetParent) return;
      var step = kids[0].offsetWidth + 12;
      var i = Math.min(kids.length - 1, Math.max(0, Math.round(row.scrollLeft / step)));
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) i = kids.length - 1;
      [].forEach.call(dots.children, function (d, n) { d.classList.toggle('on', n === i); });
    }
    row.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd, { passive: true });
    document.addEventListener('bp:audience', upd);
    upd();
  });

  /* ---------- Secteurs ---------- */
  var tiles = $$('.tile');
  var panels = $$('.sector-panel');
  var dotsBox = $('#sector-dots');
  var current = -1;
  tiles.forEach(function () { if (dotsBox) dotsBox.appendChild(document.createElement('i')); });

  function openSector(i, fromUser) {
    current = (i + tiles.length) % tiles.length;
    tiles.forEach(function (t, k) {
      t.classList.toggle('is-open', k === current);
      var b = $('.tile-btn', t); if (b) b.setAttribute('aria-expanded', String(k === current));
    });
    panels.forEach(function (p, k) { p.hidden = k !== current; });
    if (dotsBox) $$('i', dotsBox).forEach(function (d, k) { d.classList.toggle('on', k === current); });
    var row = tiles[0] && tiles[0].closest('.swipe-m');
    if (fromUser && row && row.scrollWidth > row.clientWidth) {
      var col = tiles[current].parentNode;
      row.scrollTo({ left: col.offsetLeft - row.offsetLeft - (row.clientWidth - col.offsetWidth) / 2, behavior: 'smooth' });
    }
  }
  tiles.forEach(function (t, i) { t.addEventListener('click', function () { openSector(i, true); }); });
  var prev = $('#sector-prev'), next = $('#sector-next');
  if (prev) prev.addEventListener('click', function () { openSector(current - 1, true); });
  if (next) next.addEventListener('click', function () { openSector(current + 1, true); });
  if (tiles.length) openSector(0, false);

  // swipe mobile
  var detail = $('#sector-detail'), startX = null, startY = 0;
  if (detail) {
    detail.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
    detail.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) openSector(dx < 0 ? current + 1 : current - 1, true);
    });
  }

  // pré-remplit le secteur dans le formulaire
  $$('[data-pick-sector]').forEach(function (a) {
    a.addEventListener('click', function () {
      $$('select[name="secteur"]').forEach(function (sel) {
        if (!sel.disabled) sel.value = a.getAttribute('data-pick-sector');
      });
    });
  });

  /* ---------- Formulaire (Web3Forms) ---------- */
  var err = $('#form-error'), okBox = $('#form-success'), submit = form && $('button[type="submit"]', form);
  var tabs = $('#profil-tabs');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.classList.remove('show');
      if (!form.checkValidity()) {
        err.textContent = EN ? 'Please fill in all required fields (*).' : 'Veuillez renseigner tous les champs obligatoires (*).';
        err.classList.add('show'); form.reportValidity(); return;
      }
      submit.disabled = true;
      fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d.success) throw new Error(d.message || 'Erreur');
          form.hidden = true; if (tabs) tabs.hidden = true; okBox.hidden = false;
          form.reset(); setAudience(root.getAttribute('data-audience'));
        })
        .catch(function () {
          err.textContent = EN ? 'Sending failed. Please try again in a moment or email us directly.' : "L'envoi a échoué. Réessayez dans un instant ou écrivez-nous directement.";
          err.classList.add('show');
        })
        .then(function () { submit.disabled = false; });
    });
    var again = $('#reset-form-btn');
    if (again) again.addEventListener('click', function () {
      okBox.hidden = true; form.hidden = false; if (tabs) tabs.hidden = false;
    });
  }

  /* ---------- Footer ---------- */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Apparition au défilement ---------- */
  var items = $$('.reveal');
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduced) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  items.forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    io.observe(el);
  });
})();
