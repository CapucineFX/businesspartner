(function () {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => c.querySelectorAll(s);

  // Profil client / partenaire
  const form = $('#contact-form');
  const description = $('meta[name="description"]');
  const meta = {
    client: { titre: document.title, description: description.content },
    partenaire: {
      titre: 'Financement locatif pour fournisseurs | Business Partners',
      description: 'Fournisseurs et distributeurs : développez vos ventes grâce au financement locatif. Découvrez les solutions et l’accompagnement de Business Partners.'
    }
  };

  function setProfil(profil) {
    root.dataset.audience = profil;
    try { localStorage.setItem('bp-aud', profil); } catch (e) {}

    document.title = meta[profil].titre;
    description.content = meta[profil].description;
    $$('[data-aud-set]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.audSet === profil));

    $$('[data-for] input, [data-for] select', form).forEach((champ) => {
      champ.disabled = champ.closest('[data-for]').dataset.for !== profil;
    });
    const message = form.elements.description;
    message.placeholder = profil === 'client' ? message.dataset.phClient : message.dataset.phPartenaire;
    form.elements.profil.value = profil;
    form.elements.subject.value = 'Nouvelle demande Business Partners — ' + profil;

    window.dispatchEvent(new Event('resize'));
  }

  $$('[data-aud-set]').forEach((b) => {
    b.addEventListener('click', () => {
      const avant = b.getBoundingClientRect().top;
      setProfil(b.dataset.audSet);
      window.scrollBy({ top: b.getBoundingClientRect().top - avant, behavior: 'instant' });
    });
  });

  // Cartes mobile
  $$('.swipe-m').forEach((row) => {
    const cartes = [...row.children];
    const points = document.createElement('div');
    points.className = 'swipe-dots';
    points.setAttribute('aria-hidden', 'true');
    points.innerHTML = '<i></i>'.repeat(cartes.length);
    row.after(points);

    const maj = () => {
      const fin = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      const i = fin ? cartes.length - 1 : Math.round(row.scrollLeft / (cartes[0].offsetWidth + 12));
      [...points.children].forEach((p, n) => p.classList.toggle('on', n === i));
    };
    row.addEventListener('scroll', maj, { passive: true });
    window.addEventListener('resize', maj);
  });

  // Secteurs
  const tiles = $$('.tile');
  const panels = $$('.sector-panel');
  const dots = $('#sector-dots');
  const rangee = $('.tiles');
  const detail = $('#sector-detail');
  let secteur = 0;
  dots.innerHTML = '<i></i>'.repeat(tiles.length);

  function ouvrir(i) {
    secteur = (i + tiles.length) % tiles.length;
    tiles.forEach((t, k) => {
      const actif = k === secteur;
      t.classList.toggle('is-open', actif);
      $('.tile-btn', t).setAttribute('aria-expanded', actif);
      panels[k].hidden = !actif;
      dots.children[k].classList.toggle('on', actif);
    });
  }

  function choisir(i) {
    ouvrir(i);
    const carte = tiles[secteur].parentNode;
    rangee.scrollTo({ left: carte.offsetLeft - rangee.offsetLeft - (rangee.clientWidth - carte.offsetWidth) / 2, behavior: 'smooth' });
  }

  tiles.forEach((t, i) => t.addEventListener('click', () => choisir(i)));
  $('#sector-prev').addEventListener('click', () => choisir(secteur - 1));
  $('#sector-next').addEventListener('click', () => choisir(secteur + 1));
  ouvrir(0);

  let depart;
  detail.addEventListener('touchstart', (e) => { depart = e.touches[0]; }, { passive: true });
  detail.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - depart.clientX;
    const dy = e.changedTouches[0].clientY - depart.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) choisir(secteur + (dx < 0 ? 1 : -1));
  });

  $$('[data-pick-sector]').forEach((a) => {
    a.addEventListener('click', () => {
      $('select:enabled', form).value = a.dataset.pickSector;
    });
  });

  // Formulaire
  const erreur = $('#form-error');
  const succes = $('#form-success');
  const envoyer = $('button[type="submit"]', form);

  function afficherSucces(ok) {
    succes.hidden = !ok;
    form.hidden = ok;
    $('#profil-tabs').hidden = ok;
  }

  function afficherErreur(texte) {
    erreur.textContent = texte;
    erreur.classList.add('show');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    erreur.classList.remove('show');
    if (!form.reportValidity()) {
      afficherErreur('Veuillez renseigner tous les champs obligatoires (*).');
      return;
    }

    envoyer.disabled = true;
    try {
      const reponse = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const { success } = await reponse.json();
      if (!success) throw new Error();
      form.reset();
      setProfil(root.dataset.audience);
      afficherSucces(true);
    } catch {
      afficherErreur("L'envoi a échoué. Réessayez dans un instant ou écrivez-nous directement.");
    }
    envoyer.disabled = false;
  });
  $('#reset-form-btn').addEventListener('click', () => afficherSucces(false));

  // Apparition au scroll
  const observer = new IntersectionObserver((entrees) => {
    entrees.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      observer.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    observer.observe(el);
  });

  setProfil(root.dataset.audience);
})();
