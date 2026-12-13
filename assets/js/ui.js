/* Interface : rendu des sections, accordéons, filtres, fenêtres, navigation, effets. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Accordéon réutilisable (biographies, détails de formules, FAQ)
  function acc(id, titre, html) {
    return `<div class="acc">
      <button class="acc-head" type="button" aria-expanded="false" aria-controls="${id}">
        <span>${titre}</span><span class="chev" aria-hidden="true">↓</span>
      </button>
      <div class="acc-body" id="${id}"><div>${html}</div></div>
    </div>`;
  }

  function renderMembres() {
    $('#membres-grid').innerHTML = SITE.membres.map((m, i) => `
      <article class="card" data-index="${i}">
        <div class="portrait" aria-hidden="true">${m.ini}${m.photo ? `<img src="${m.photo}" alt="" onerror="this.remove()">` : ''}</div>
        <p class="label">${m.instrument}</p>
        <h3>${m.nom}</h3>
        <p class="resume">${m.resume}</p>
        ${acc('bio-' + i, 'Lire la suite', m.complet.map(p => `<p>${p}</p>`).join(''))}
      </article>`).join('');
  }

  function renderFormules() {
    $('#formules-list').innerHTML = SITE.formules.map(f => `
      <article class="card formule">
        <p class="label">${f.musiciens}</p>
        <h3>${f.nom}</h3>
        <p class="price"><small>${f.prixLabel}</small> ${f.prix}</p>
        <p class="ideal">${f.usages}</p>
        ${acc('f-' + f.id, 'Détails de la formule', `<ul>${f.details.map(d => `<li>${d}</li>`).join('')}</ul>`)}
        <button class="btn" type="button" data-open="contact" data-formule="${f.id}">Demander un devis</button>
      </article>`).join('');
  }

  function renderFaq() {
    $('#faq-list').innerHTML = SITE.faq.map((f, i) => acc('faq-' + i, f.q, `<p>${f.r}</p>`)).join('');
  }

  // Identifiant YouTube extrait de l'adresse (youtu.be/ID ou youtube.com/watch?v=ID)
  function idYoutube(url) {
    const m = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  // Lecteur intégré dans la carte ; sans adresse, l'emplacement reste en attente
  function renderVideos() {
    $('#videos-grid').innerHTML = SITE.videos.map(v => {
      const id = v.url ? idYoutube(v.url) : null;
      if (id) return `
        <article class="card vid">
          <p class="label">Vidéo</p>
          <h3>${v.titre}</h3>
          <div class="player">
            <iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${v.titre}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
        </article>`;
      return `<div class="card vid empty"><p class="label">Emplacement vidéo</p><p>Vidéo à venir</p></div>`;
    }).join('');
  }

  // Catalogue en liste compacte, regroupée par style
  function ligne([c, t, a]) {
    return `<li><a class="row" target="_blank" rel="noopener noreferrer"
        href="https://www.youtube.com/results?search_query=${encodeURIComponent((t + ' ' + a).trim())}">
        <span class="t">${t}</span><span class="a">${a}</span><span class="play">Écouter →</span></a></li>`;
  }

  function renderCatalogue(filtre) {
    const cats = Object.keys(SITE.categories).filter(c => filtre === 'tous' || c === filtre);
    $('#catalogue').innerHTML = cats.map(c => `
      <section class="cat-bloc">
        <h4 class="cat-titre">${SITE.categories[c]}</h4>
        <ul class="liste">${SITE.morceaux.filter(m => m[0] === c).map(ligne).join('')}</ul>
      </section>`).join('');
  }

  // Filtres du catalogue
  $$('.tab[data-cat]').forEach(btn => btn.addEventListener('click', () => {
    $$('.tab[data-cat]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    renderCatalogue(btn.dataset.cat);
  }));

  // Ouverture des fenêtres, accordéons, fermeture
  document.addEventListener('click', e => {
    const head = e.target.closest('.acc-head');
    if (head) {
      const open = head.parentElement.classList.toggle('open');
      head.setAttribute('aria-expanded', open);
      return;
    }
    const opener = e.target.closest('[data-open]');
    if (opener) {
      e.preventDefault();
      const dlgParent = opener.closest('dialog');
      if (dlgParent) dlgParent.close();
      const d = document.getElementById(opener.dataset.open === 'contact' ? 'contact-dlg' : opener.dataset.open);
      if (opener.dataset.formule) document.getElementById('c-formule').value = opener.dataset.formule;
      if (d && d.showModal) d.showModal();
      return;
    }
    const closer = e.target.closest('[data-close]');
    if (closer) closer.closest('dialog').close();
  });

  // Menu mobile : ouverture et fermeture de la liste des rubriques
  const menuBtn = $('.menu-btn');
  const nav = $('.nav');
  menuBtn.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', ouvert);
  });
  $$('.links [data-link], .links .btn').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  // Clic sur le fond d'une fenêtre : fermeture
  $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

  // Formulaire fictif
  // Affiche un message de démonstration après l'animation
  function afficherToast() {
    const t = document.createElement('p');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.textContent = 'Démonstration : aucune demande n’a été envoyée.';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3800);
  }

  // Envoi : la fenêtre devient une lettre, qui se plie en enveloppe, reçoit un tampon et part en haut à droite
  let envoiEnCours = false;
  $('#contact-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (envoiEnCours) return;
    envoiEnCours = true;
    const form = e.target;
    const dlg = $('#contact-dlg');

    if (reduit) {
      form.reset();
      dlg.close();
      afficherToast();
      envoiEnCours = false;
      return;
    }

    // La feuille prend la place de la fenêtre
    const r = dlg.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    dlg.close();
    const lettre = document.createElement('div');
    lettre.className = 'letter';
    Object.assign(lettre.style, {
      left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px'
    });
    document.body.appendChild(lettre);

    // 1. La feuille se plie en deux
    await lettre.animate([
      { transform: 'scale(1, 1)' },
      { transform: 'scale(1, .5)' }
    ], { duration: 420, easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'forwards' }).finished;

    // 2. Elle se referme en enveloppe
    const enveloppe = 'scale(.36, .3) rotate(-4deg)';
    await lettre.animate([
      { transform: 'scale(1, .5)' },
      { transform: enveloppe }
    ], { duration: 460, easing: 'cubic-bezier(.6, 0, .4, 1)', fill: 'forwards' }).finished;

    // 3. Le tampon en forme de clé de sol
    const tampon = document.createElement('div');
    tampon.className = 'stamp';
    tampon.setAttribute('aria-hidden', 'true');
    tampon.textContent = '\uD834\uDD1E';
    tampon.style.left = cx + 'px';
    tampon.style.top = cy + 'px';
    document.body.appendChild(tampon);
    await tampon.animate([
      { transform: 'scale(2.4) rotate(-20deg)', opacity: 0 },
      { transform: 'scale(1) rotate(0deg)', opacity: 1 }
    ], { duration: 320, easing: 'cubic-bezier(.3, 1.5, .6, 1)', fill: 'forwards' }).finished;
    await new Promise(res => setTimeout(res, 300));

    // 4. L'enveloppe part en haut à droite
    const dx = window.innerWidth - cx - 40;
    const dy = 40 - cy;
    // Enveloppe et tampon partent ensemble, sur la même trajectoire
    const vol = { duration: 650, easing: 'cubic-bezier(.5, 0, .8, .4)', fill: 'forwards' };
    await Promise.all([
      lettre.animate([
        { transform: enveloppe, opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(.08, .06) rotate(-4deg)`, opacity: 0 }
      ], vol).finished,
      tampon.animate([
        { transform: 'scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(.3) rotate(-4deg)`, opacity: 0 }
      ], vol).finished
    ]);

    tampon.remove();
    lettre.remove();
    form.reset();
    envoiEnCours = false;
    afficherToast();
  });

  // Navigation par rubriques (adresse en #nom)
  const views = $$('[data-view]');
  function showView() {
    const id = location.hash.slice(1) || 'accueil';
    const t = document.getElementById(id);
    const cible = t && t.matches('[data-view]') ? t : document.getElementById('accueil');
    views.forEach(v => v.classList.toggle('active', v === cible));
    $$('[data-link]').forEach(a => {
      if (a.getAttribute('href') === '#' + cible.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' });
  }
  window.addEventListener('hashchange', showView);

  // Effet au scroll sur la photo de groupe
  const heroPhoto = $('.hero-photo');
  if (heroPhoto && !reduit) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 1000) heroPhoto.style.transform = `translateY(${y * 0.4}px) scale(${1 + y * 0.0002})`;
    }, { passive: true });
  }

  // Lumière qui suit le curseur
  const glow = $('#glow');
  if (!reduit) {
    window.addEventListener('pointermove', e => {
      glow.style.transform = `translate(${e.clientX - 230}px, ${e.clientY - 230}px)`;
    });
  }

  renderMembres();
  renderFormules();
  renderFaq();
  renderVideos();
  renderCatalogue('tous');
  showView();
})();
