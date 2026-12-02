/**
 * header.js – Header / navigation Business Partners (autonome)
 * ---------------------------------------------------------------
 * - Aucune dépendance (ni Bootstrap, ni Tailwind, ni police d'icônes)
 * - Bouton dark / light intégré (mémorisé dans localStorage, clé "bp-theme")
 *   → il pilote l'attribut <html data-bs-theme="dark|light">
 * - Liens en ancres (#section) : le lien actif suit le scroll
 * - Usage : <script src="./assets/js/header.js" defer></script>
 *   Optionnel : <div id="site-header"></div> pour choisir l'emplacement,
 *   sinon le header est inséré tout en haut du <body>.
 */
(function () {
  'use strict';

  // ====== CONFIGURATION (à modifier ici uniquement) ======
  const CONFIG = {
    logo: { line1: 'BUSINESS', line2: 'PARTNERS', href: '#hero' },
    links: [
      { label: 'Entreprises',    href: '#pourquoi' },
      { label: 'Avantages',      href: '#avantages' },
      { label: 'Notre approche', href: '#fonctionnement' },
      { label: 'Partenaires',    href: '#partenaires' },
      { label: 'À propos',       href: '#promesse' }
    ],
    cta: { label: 'Nous contacter', href: '#contact' },
    breakpoint: 992,   // px : en dessous, les liens passent dans le burger
    overlay: false,    // true = le header se superpose au hero (transparent en haut de page)
                       // false = la page démarre sous le header
    spyOffset: 140     // px : distance du haut à partir de laquelle une section devient "active"
  };

  // ====== THÈME (dark / light) ======
  const THEME_KEY = 'bp-theme';
  const htmlEl = document.documentElement;

  // Appliqué tout de suite, sans attendre le DOM (évite le flash)
  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved === 'light' || saved === 'dark') {
      htmlEl.setAttribute('data-bs-theme', saved);
    } else if (!htmlEl.hasAttribute('data-bs-theme')) {
      const light = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches;
      htmlEl.setAttribute('data-bs-theme', light ? 'light' : 'dark');
    }
  })();
  const isLight = () => htmlEl.getAttribute('data-bs-theme') === 'light';

  // ====== ICÔNES SVG ======
  const svg = (path, size, cls) => `<svg${cls ? ` class="${cls}"` : ''} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const ICON_BURGER = svg('<path d="M4 7h16M4 12h16M4 17h16"/>', 22);
  const ICON_CLOSE  = svg('<path d="M6 6l12 12M18 6L6 18"/>', 22);
  const ICON_ARROW  = svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 16);
  const ICON_SUN    = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>', 14, 'bp-theme__sun');
  const ICON_MOON   = svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', 14, 'bp-theme__moon');

  // ====== STYLES ======
  const css = `
    #bp-header-root, #bp-header-root * { box-sizing: border-box; }
    #bp-header-root { --bp-header-h: 70px; color: var(--bp-fg); }

    /* Palette sombre (par défaut) */
    #bp-header-root {
      --bp-fg: #fff;
      --bp-scrolled: rgba(6, 13, 28, .94);
      --bp-line: rgba(255, 255, 255, .14);
      --bp-drawer: #0b1730;
      --bp-accent: #4f8cff;
      --bp-hover: #9dbcff;
      --bp-cta-bg: #fff;
      --bp-cta-fg: #0b1730;
      --bp-cta-hover: #dfe8ff;
      --bp-track: rgba(255, 255, 255, .08);
      --bp-thumb: #4f8cff;
    }
    /* Palette claire */
    html[data-bs-theme="light"] #bp-header-root {
      --bp-fg: #0f172a;
      --bp-scrolled: rgba(255, 255, 255, .94);
      --bp-line: rgba(15, 23, 42, .14);
      --bp-drawer: #fff;
      --bp-accent: #2563eb;
      --bp-hover: #2563eb;
      --bp-cta-bg: #0b1730;
      --bp-cta-fg: #fff;
      --bp-cta-hover: #1e3a8a;
      --bp-track: rgba(15, 23, 42, .06);
      --bp-thumb: #f59e0b;
    }

    /* Header fixe : "sticky" ne marche pas ici car le conteneur fait la hauteur du header */
    .bp-header { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; background: transparent; color: var(--bp-fg); transition: background .25s ease, box-shadow .25s ease; }
    .bp-header.is-scrolled { background: var(--bp-scrolled); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); box-shadow: 0 1px 0 var(--bp-line); }
    .bp-spacer { height: var(--bp-header-h); }
    .bp-header__inner { height: var(--bp-header-h); margin: 0 auto; padding: 0 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }

    .bp-logo { color: var(--bp-fg); font-weight: 800; line-height: .95; font-size: 1.2rem; letter-spacing: .5px; text-decoration: none; text-transform: uppercase; }
    .bp-logo span { display: block; }

    .bp-nav { display: none; list-style: none; margin: 0 auto; padding: 0; gap: 4px; }
    .bp-nav a { display: block; color: var(--bp-fg); font-size: .85rem; padding: 8px 14px; text-decoration: none; border-bottom: 2px solid transparent; transition: color .2s, border-color .2s; }
    .bp-nav a:hover { color: var(--bp-hover); }
    .bp-nav a.is-active { border-bottom-color: var(--bp-accent); }

    .bp-actions { display: flex; align-items: center; gap: 10px; }
    .bp-cta { display: inline-flex; align-items: center; gap: 8px; background: var(--bp-cta-bg); color: var(--bp-cta-fg); font-weight: 600; font-size: .85rem; border-radius: 10px; padding: 10px 18px; text-decoration: none; white-space: nowrap; transition: background .2s; }
    .bp-cta:hover { background: var(--bp-cta-hover); color: var(--bp-cta-fg); }
    html[data-bs-theme="light"] .bp-cta:hover { color: #fff; }
    .bp-cta svg { display: none; }
    .bp-burger, .bp-close { width: 42px; height: 42px; border-radius: 50%; background: transparent; color: var(--bp-fg); display: inline-flex; align-items: center; justify-content: center; padding: 0; cursor: pointer; }
    .bp-burger { border: 1px solid var(--bp-accent); transition: background .2s; }
    .bp-burger:hover { background: rgba(79, 140, 255, .2); }
    .bp-close { border: 1px solid var(--bp-line); }
    .bp-burger:focus-visible, .bp-close:focus-visible, .bp-theme:focus-visible { outline: 2px solid var(--bp-accent); outline-offset: 2px; }

    /* Bouton dark / light : interrupteur avec pastille qui glisse */
    .bp-theme { position: relative; width: 56px; height: 30px; flex-shrink: 0; padding: 0; border-radius: 999px; border: 1px solid var(--bp-line); background: var(--bp-track); cursor: pointer; transition: background .3s, border-color .3s; }
    .bp-theme:hover { border-color: var(--bp-accent); }
    .bp-theme__thumb { position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: var(--bp-thumb); color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(0, 0, 0, .25); transition: transform .35s cubic-bezier(.4, 0, .2, 1), background .3s; }
    .bp-theme__thumb svg { position: absolute; transition: opacity .25s ease, transform .35s ease; }
    .bp-theme__sun  { opacity: 0; transform: rotate(-90deg) scale(.5); }
    .bp-theme__moon { opacity: 1; transform: none; }
    html[data-bs-theme="light"] .bp-theme__thumb { transform: translateX(26px); }
    html[data-bs-theme="light"] .bp-theme__sun  { opacity: 1; transform: none; }
    html[data-bs-theme="light"] .bp-theme__moon { opacity: 0; transform: rotate(90deg) scale(.5); }

    /* Menu latéral */
    .bp-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.55); opacity: 0; visibility: hidden; transition: opacity .25s, visibility .25s; z-index: 1001; }
    .bp-drawer { position: fixed; top: 0; right: 0; height: 100%; width: min(360px, 88vw); background: var(--bp-drawer); color: var(--bp-fg); padding: 20px 24px; transform: translateX(100%); visibility: hidden; transition: transform .3s ease, visibility .3s, background .3s; z-index: 1002; overflow-y: auto; box-shadow: -12px 0 32px rgba(0,0,0,.18); }
    .bp-open .bp-backdrop { opacity: 1; visibility: visible; }
    .bp-open .bp-drawer { transform: translateX(0); visibility: visible; }
    .bp-drawer__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .bp-drawer__link { display: block; padding: 16px 0; color: var(--bp-fg); font-size: 1.1rem; text-decoration: none; border-bottom: 1px solid var(--bp-line); }
    .bp-drawer__link.is-active { color: var(--bp-accent); }
    .bp-drawer .bp-cta { margin-top: 24px; }
    .bp-drawer .bp-cta svg { display: block; }
    html.bp-lock { overflow: hidden; }

    @media (min-width: ${CONFIG.breakpoint}px) {
      .bp-nav { display: flex; }
      .bp-cta svg { display: block; }
    }
    @media (max-width: 460px) {
      .bp-actions > .bp-cta { display: none; } /* le CTA reste disponible dans le menu latéral */
      .bp-logo { font-size: 1.05rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .bp-header, .bp-backdrop, .bp-drawer, .bp-theme, .bp-theme__thumb, .bp-theme__thumb svg { transition: none; }
    }
  `;

  // ====== LIEN ACTIF ======
  function pageName(pathname) {
    const last = pathname.split('/').filter(Boolean).pop() || 'index.html';
    return last.includes('.') ? last : last + '.html';
  }
  const currentPage = pageName(location.pathname);
  // Liens en ancre (#section) : l'état actif est géré au scroll (voir plus bas)
  const isActive = (href) => !href.startsWith('#') && pageName(new URL(href, location.href).pathname) === currentPage;
  const activeCls = (h) => (isActive(h) ? ' is-active' : '');
  const activeAria = (h) => (isActive(h) ? ' aria-current="page"' : '');

  // ====== TEMPLATE ======
  const desktopLinks = CONFIG.links.map(l =>
    `<li><a class="${activeCls(l.href).trim()}" href="${l.href}"${activeAria(l.href)}>${l.label}</a></li>`
  ).join('');

  const drawerLinks = CONFIG.links.map(l =>
    `<a class="bp-drawer__link${activeCls(l.href)}" href="${l.href}"${activeAria(l.href)}>${l.label}</a>`
  ).join('');

  const html = `
    <header class="bp-header" id="bp-header">
      <div class="bp-header__inner">
        <a href="${CONFIG.logo.href}" class="bp-logo" aria-label="Accueil Business Partners"><span>${CONFIG.logo.line1}</span><span>${CONFIG.logo.line2}</span></a>
        <nav aria-label="Navigation principale"><ul class="bp-nav">${desktopLinks}</ul></nav>
        <div class="bp-actions">
          <button class="bp-theme" type="button" role="switch" aria-checked="false" aria-label="Mode clair">
            <span class="bp-theme__thumb">${ICON_SUN}${ICON_MOON}</span>
          </button>
          <a href="${CONFIG.cta.href}" class="bp-cta">${CONFIG.cta.label}${ICON_ARROW}</a>
          <button class="bp-burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="bpDrawer">${ICON_BURGER}</button>
        </div>
      </div>
    </header>
    ${CONFIG.overlay ? '' : '<div class="bp-spacer" aria-hidden="true"></div>'}
    <div class="bp-backdrop" data-bp-close></div>
    <aside class="bp-drawer" id="bpDrawer" aria-label="Menu" aria-hidden="true">
      <div class="bp-drawer__head">
        <span class="bp-logo">${CONFIG.logo.line1} ${CONFIG.logo.line2}</span>
        <button class="bp-close" type="button" aria-label="Fermer le menu" data-bp-close>${ICON_CLOSE}</button>
      </div>
      <nav aria-label="Menu mobile">${drawerLinks}</nav>
      <a href="${CONFIG.cta.href}" class="bp-cta">${CONFIG.cta.label}${ICON_ARROW}</a>
    </aside>
  `;

  // ====== INJECTION + COMPORTEMENT ======
  function mount() {
    if (document.getElementById('bp-header-root')) return; // évite le double chargement

    const style = document.createElement('style');
    style.id = 'bp-header-style';
    style.textContent = css;
    document.head.appendChild(style);

    const root = document.createElement('div');
    root.id = 'bp-header-root';
    root.innerHTML = html;

    const target = document.getElementById('site-header');
    if (target) target.appendChild(root);
    else document.body.insertBefore(root, document.body.firstChild);

    const header = root.querySelector('.bp-header');
    const burger = root.querySelector('.bp-burger');
    const drawer = root.querySelector('.bp-drawer');
    const themeBtn = root.querySelector('.bp-theme');

    // --- Dark / light ---
    function syncThemeBtn() { themeBtn.setAttribute('aria-checked', String(isLight())); }
    syncThemeBtn();
    themeBtn.addEventListener('click', () => {
      const next = isLight() ? 'dark' : 'light';
      htmlEl.setAttribute('data-bs-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      syncThemeBtn();
    });

    // --- Menu latéral ---
    function setOpen(open) {
      root.classList.toggle('bp-open', open);
      document.documentElement.classList.toggle('bp-lock', open);
      burger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) drawer.querySelector('.bp-close').focus();
      else burger.focus({ preventScroll: true });
    }
    burger.addEventListener('click', () => setOpen(true));
    root.querySelectorAll('[data-bp-close]').forEach(el => el.addEventListener('click', () => setOpen(false)));
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => root.classList.contains('bp-open') && setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('bp-open')) setOpen(false); });

    // --- Lien actif au scroll (pour les liens en #ancre) ---
    const spyLinks = Array.from(root.querySelectorAll('.bp-nav a[href^="#"], .bp-drawer__link[href^="#"]'));
    function updateActive() {
      spyLinks.forEach(a => {
        const el = document.getElementById(a.getAttribute('href').slice(1));
        let on = false;
        if (el) {
          const r = el.getBoundingClientRect();
          on = r.top <= CONFIG.spyOffset && r.bottom > CONFIG.spyOffset;
        }
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }

    // --- Couleur du header au scroll ---
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
        updateActive();
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    updateActive();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();