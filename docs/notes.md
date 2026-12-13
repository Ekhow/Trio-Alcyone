# Notes internes, site Trio Alcyone

## Tarifs (donnés par le client)
- Formule duo classique : à partir de 650 €. Deux musiciens, 1 h à 1 h 15. Cérémonies, mariages, cocktails et événements privés.
- Formule trio classique : à partir de 900 €. Trois musiciens, 1 h à 1 h 15. Formation plus étoffée pour cérémonies et concerts.

## À compléter avec le client
- Options incluses (déplacement, programme sur mesure) : actuellement « à compléter » dans data.js.
- Photos : photo de groupe (assets/img/groupe.jpg) et photos des membres.
- Liens YouTube des trois vidéos du trio (data.js, liste videos).
- Validation de la FAQ (data.js, liste faq) : les réponses sont des propositions.
- Version anglaise : non incluse à ce stade.

## Structure reprise du projet Star Design
- index.html : structure de la page, fenêtres et chatbot.
- assets/css/style.css : styles, polices et animations.
- assets/js/data.js : contenus (membres, formules, FAQ, vidéos, morceaux).
- assets/js/ui.js : accordéons, filtres du catalogue, fenêtres, navigation, effets.
- assets/js/chatbot.js : ancien chatbot, non utilisé. À supprimer.
- assets/img/ : images locales.

Éléments du projet Star Design non repris : vérificateur de domaine et catalogue de sites, car ils concernent une agence web.

## Points techniques
- Le formulaire de devis est fictif : rien n'est envoyé. Brancher un vrai envoi demande un service côté serveur (voir la route /api/contact du VPS, déjà utilisée pour le site de Christophe Jeannin).
- Les liens YouTube sont des recherches, car les liens exacts des morceaux n'ont pas été fournis.
- Les images distantes ne s'affichent pas dans les pages publiées : utilisez des fichiers locaux dans assets/img/.
