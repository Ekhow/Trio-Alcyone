/* Interface : rendu des sections, accordéons, filtres, fenêtres, navigation, effets, actualités et envoi du formulaire. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EVENEMENTS = { mariage: 'Mariage', ceremonie: 'Cérémonie', cocktail: 'Cocktail', concert: 'Concert', autre: 'Autre' };

  // Protège l'affichage des textes venant de l'API
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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

  // Formules : celles de data.js par défaut, remplacées par celles de l'API si elle répond
  function renderFormules(liste = SITE.formules) {
    $('#formules-list').innerHTML = liste.map(f => `
      <article class="card formule">
        <p class="label">${esc(f.musiciens)}</p>
        <h3>${esc(f.nom)}</h3>
        <p class="price"><small>${esc(f.prixLabel)}</small> ${esc(f.prix)}</p>
        <p class="ideal">${esc(f.usages)}</p>
        ${acc('f-' + f.id, 'Détails de la formule', `<ul>${(f.details || []).map(d => `<li>${esc(d)}</li>`).join('')}</ul>`)}
        <button class="btn" type="button" data-open="contact" data-formule="${esc(f.id)}">Demander un devis</button>
      </article>`).join('');
  }

  async function chargerFormulesApi() {
    try {
      const r = await fetch(SITE.api + '/formules');
      if (r.ok) renderFormules(await r.json());
    } catch (err) {
      // Pas de réseau : on garde les formules de data.js
    }
  }

  function renderFaq() {
    $('#faq-list').innerHTML = SITE.faq.map((f, i) => acc('faq-' + i, f.q, `<p>${f.r}</p>`)).join('');
  }

  // Actualités publiées depuis le dashboard
  function dateLongue(iso) {
    const d = new Date(iso + 'T00:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  async function renderActualites() {
    const zone = $('#actualites-list');
    try {
      const r = await fetch(SITE.api + '/news');
      if (!r.ok) throw new Error('indisponible');
      const liste = await r.json();
      if (!liste.length) {
        zone.innerHTML = '<p class="vide">Aucune actualité pour le moment.</p>';
        return;
      }
      const cartes = liste.map(a => `
        <article class="carte-actu">
          ${a.photo ? `<img class="actu-photo" src="${esc(a.photo)}" alt="" loading="lazy">` : ''}
          <div class="actu-corps">
            <p class="label">${esc(EVENEMENTS[a.categorie] || 'Actualité')} · ${esc(dateLongue(a.date))}</p>
            <h3>${esc(a.titre)}</h3>
            <p class="actu-texte">${esc(a.texte).replace(/\n/g, '<br>')}</p>
          </div>
        </article>`).join('');
      zone.innerHTML = `
        <div class="actu-slider">
          <button type="button" class="actu-fleche actu-prev" aria-label="Actualités précédentes">‹</button>
          <div class="actu-piste">${cartes}</div>
          <button type="button" class="actu-fleche actu-next" aria-label="Actualités suivantes">›</button>
        </div>`;
      // Flèches : on fait défiler d'une carte à la fois
      const piste = zone.querySelector('.actu-piste');
      const pas = () => (piste.querySelector('.carte-actu')?.offsetWidth || 240) + 18;
      zone.querySelector('.actu-prev').addEventListener('click', () => piste.scrollBy({ left: -pas(), behavior: reduit ? 'auto' : 'smooth' }));
      zone.querySelector('.actu-next').addEventListener('click', () => piste.scrollBy({ left: pas(), behavior: reduit ? 'auto' : 'smooth' }));
    } catch (err) {
      zone.innerHTML = '<p class="vide">Les actualités ne sont pas disponibles pour le moment.</p>';
    }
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
        <span class="t">${t}</span><span class="a">${a}</span></a></li>`;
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

  // Message affiché en bas de l'écran
  function afficherToast(message) {
    const t = document.createElement('p');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.textContent = message;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  }

  // Envoi de la demande à l'API : renvoie un message d'erreur, ou null si tout s'est bien passé
  async function envoyerDemande(form) {
    const f = new FormData(form);
    const corps = {
      formule: f.get('formule'), type: f.get('type'), date: f.get('date'), tel: f.get('tel'),
      nom: f.get('nom'), mail: f.get('mail'), msg: f.get('msg'),
      consentement: f.get('consentement') === 'on'
    };
    try {
      const r = await fetch(SITE.api + '/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(corps)
      });
      if (r.ok) return null;
      const data = await r.json().catch(() => ({}));
      return data.error || 'La demande n’a pas pu être envoyée. Réessayez plus tard.';
    } catch (err) {
      return 'Le service est indisponible pour le moment. Réessayez plus tard ou écrivez-nous directement.';
    }
  }

  // Envoi : la fenêtre devient une lettre, qui se plie en enveloppe, reçoit un tampon et part en haut à droite
  let envoiEnCours = false;
  $('#contact-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (envoiEnCours) return;
    envoiEnCours = true;
    const form = e.target;
    const dlg = $('#contact-dlg');
    const statut = $('#contact-status');
    statut.textContent = 'Envoi en cours…';

    const erreur = await envoyerDemande(form);
    if (erreur) {
      statut.textContent = erreur;
      envoiEnCours = false;
      return;
    }
    statut.textContent = '';
    const message = 'Votre demande a bien été envoyée. Le trio vous recontacte rapidement.';

    if (reduit) {
      form.reset();
      dlg.close();
      afficherToast(message);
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
    tampon.textContent = '𝄞';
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
    afficherToast(message);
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
  renderActualites();
  chargerFormulesApi();
  showView();
})();
