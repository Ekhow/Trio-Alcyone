/* Chatbot de demande de devis : formule -> jour -> créneau de 30 min -> canal -> coordonnées -> récapitulatif.
   Maquette : rien n’est envoyé. */
(function () {
  const panel = document.getElementById('chat');
  const body = document.getElementById('chat-body');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const FORMULES = SITE.formules;

  let etat = {};
  let attente = null; // fonction appelée à la prochaine saisie

  function ajouter(qui, texte) {
    const p = document.createElement('p');
    p.className = 'msg ' + qui;
    p.textContent = texte;
    body.appendChild(p);
    body.scrollTop = body.scrollHeight;
  }
  const bot = t => ajouter('bot', t);
  const user = t => ajouter('user', t);

  // Boutons de choix
  function choix(options, quand) {
    const zone = document.createElement('div');
    zone.className = 'choices';
    options.forEach(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = o.label;
      b.addEventListener('click', () => {
        zone.remove();
        user(o.label);
        quand(o.value);
      });
      zone.appendChild(b);
    });
    body.appendChild(zone);
    body.scrollTop = body.scrollHeight;
  }

  // Champ de saisie
  function demander(placeholder, type, suite) {
    input.placeholder = placeholder;
    input.type = type;
    form.hidden = false;
    attente = suite;
    input.focus();
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v || !attente) return;
    form.hidden = true;
    input.value = '';
    user(v);
    const suite = attente;
    attente = null;
    suite(v);
  });

  const pad = n => String(n).padStart(2, '0');
  function prochainsJours(nb) {
    const jours = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    while (jours.length < nb) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() === 0) continue; // pas le dimanche
      jours.push({
        label: d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
        value: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
        texte: d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
      });
    }
    return jours;
  }

  function etapeFormule() {
    bot('Bonjour, je vous aide à demander un devis pour le Trio Alcyone. Quelle formule vous intéresse ?');
    choix(FORMULES.map(f => ({ label: `${f.nom}, ${f.prix}`, value: f.id })), id => {
      etat.formule = FORMULES.find(f => f.id === id);
      etapeJour();
    });
  }

  function etapeJour() {
    bot('Quel jour vous conviendrait pour l’appel de présentation ?');
    choix(prochainsJours(7).map(j => ({ label: j.label, value: j }))
      .map(o => ({ label: o.label, value: o.value })), j => {
        etat.jour = j;
        etapeCreneau();
      });
  }

  function etapeCreneau() {
    bot('Choisissez un créneau de 30 minutes.');
    const creneaux = [];
    for (let h = 9; h < 18; h++) creneaux.push(`${h}:00`, `${h}:30`);
    choix(creneaux.map(c => ({ label: c, value: c })), c => {
      etat.creneau = c;
      etapeCanal();
    });
  }

  function etapeCanal() {
    bot('Par quel moyen souhaitez-vous être recontacté ?');
    choix([{ label: 'Téléphone', value: 'tel' }, { label: 'E-mail', value: 'mail' }], c => {
      etat.canal = c;
      etapeContact();
    });
  }

  function etapeContact() {
    if (etat.canal === 'tel') {
      bot('Quel numéro de téléphone ?');
      demander('06 00 00 00 00', 'tel', v => {
        if (!/^[0-9 +().-]{8,}$/.test(v)) {
          bot('Ce numéro semble incomplet. Pouvez-vous le ressaisir ?');
          return etapeContact();
        }
        etat.contact = v;
        etapeRecap();
      });
    } else {
      bot('Quelle adresse e-mail ?');
      demander('vous@exemple.fr', 'email', v => {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
          bot('Cette adresse ne semble pas valide. Pouvez-vous la ressaisir ?');
          return etapeContact();
        }
        etat.contact = v;
        etapeRecap();
      });
    }
  }

  function etapeRecap() {
    const canal = etat.canal === 'tel' ? 'téléphone' : 'e-mail';
    bot(`Récapitulatif : ${etat.formule.nom} (${etat.formule.prix}), appel le ${etat.jour.texte} à ${etat.creneau}, rappel par ${canal} au ${etat.contact}.`);
    choix([{ label: 'Confirmer la demande', value: 'ok' }, { label: 'Recommencer', value: 'reset' }], v => {
      if (v === 'reset') return demarrer(null);
      bot('Démonstration : votre demande n’a pas été envoyée. Sur le site final, elle sera transmise au trio.');
    });
  }

  function demarrer(formuleId) {
    body.innerHTML = '';
    etat = {};
    attente = null;
    form.hidden = true;
    const f = formuleId && FORMULES.find(x => x.id === formuleId);
    if (f) {
      etat.formule = f;
      bot(`Vous avez choisi ${f.nom}, ${f.prix}.`);
      etapeJour();
    } else {
      etapeFormule();
    }
  }

  function ouvrir(formuleId) {
    panel.hidden = false;
    demarrer(formuleId || null);
  }

  document.getElementById('chat-close').addEventListener('click', () => {
    panel.hidden = true;
    attente = null;
    form.hidden = true;
  });

  window.Chatbot = { open: ouvrir };
})();
