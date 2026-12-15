/* Catalogue des contenus du site Trio Alcyone.
   Modifiez ce fichier pour changer textes, tarifs, vidéos et morceaux. */
window.SITE = {
  // Adresse de l'API : même serveur que le site sur le VPS
  api: "/api",


  membres: [
    {
      nom: "Irma Barbutsa", instrument: "Violon", ini: "IB", photo: "assets/img/irma.jpg",
      resume: "Violoniste formée au Conservatoire supérieur de Tbilissi, lauréate de plusieurs concours, elle joue aujourd’hui dans l’Orchestre régional de Bourgogne et au sein du Trio Alcyone.",
      complet: [
        "Irma Barbutsa obtient en 1987 son diplôme du Conservatoire supérieur de Tbilissi. Pendant ses études, elle se distingue à plusieurs reprises lors de concours nationaux. En 1985, elle remporte le concours « Transcaucasie » et débute parallèlement une activité d’enseignante au CNR de Koutaïssi, sa ville natale.",
        "En 1991, elle poursuit sa carrière musicale à Moscou, où elle se produit avec un orchestre de chambre ainsi qu’avec diverses formations symphoniques.",
        "Installée ensuite en France, elle y obtient une médaille d’or au CNR de Dijon et est, en 1997, lauréate du Concours de musique de chambre d’Illzach. Aujourd’hui, elle est membre de l’Orchestre régional de Bourgogne et du Trio Alcyone, tout en enseignant au conservatoire de la ville du Bourget."
      ]
    },
    {
      nom: "Claire Rousset", instrument: "Alto", ini: "CR", photo: "assets/img/claire.jpg",
      resume: "Diplômée du CRR et du CNSMD de Paris, elle joue sur instruments modernes et baroques, a fondé plusieurs formations de chambre et enseigne l’alto à Vincennes depuis 2007.",
      complet: [
        "Diplômée du CRR de Paris en alto et du CNSMD de Paris en pédagogie (préparation au CA), Claire Rousset se produit régulièrement à l’alto, sur instrument moderne comme baroque, au sein de divers orchestres tels que l’Orchestre Lamoureux, La Concorde ou encore Les Muses galantes. Elle participe également à des festivals, notamment la Folle Journée de Nantes 2022 aux côtés de Jérôme Hantaï et Alessandro Moccia, ainsi que le Festival Oboe 2025 à Paris.",
        "Très engagée dans la musique de chambre, elle est à l’origine de plusieurs formations : le Trio Topaze (flûte, alto et harpe), le Trio Florestan (hautbois, alto et piano) et le Quatuor Erell (hautbois et trio à cordes).",
        "Titulaire du Certificat d’aptitude d’alto et membre du Trio Alcyone, elle enseigne l’alto au conservatoire de Vincennes depuis 2007."
      ]
    },
    {
      nom: "Christophe Jeannin", instrument: "Violoncelle", ini: "CJ", photo: "assets/img/christophe.jpg",
      resume: "Premier prix de violoncelle et de musique de chambre au CNR de Boulogne-Billancourt, ancien violoncelle solo de l’Orchestre Philharmonique International, il est aussi membre de l’Ensemble Aïda.",
      complet: [
        "Christophe Jeannin a suivi une formation musicale d’excellence au Conservatoire Supérieur de Paris auprès de Marcel Bardon, avant d’intégrer le Conservatoire National de Région de Boulogne-Billancourt. Il y obtient un premier prix de violoncelle ainsi qu’un premier prix de musique de chambre, puis poursuit son perfectionnement en troisième cycle.",
        "Il complète son parcours en se produisant au sein de l’Orchestre Français des Jeunes et de l’Orchestre de Paris-Sorbonne, et participe aux sessions de la Schola Cantorum sous la direction de Sergiu Celibidache.",
        "Par la suite, il est nommé violoncelle solo de l’Orchestre Philharmonique International. Au cours de sa carrière, il joue sous la direction de chefs renommés tels qu’Emanuel Krivin, Jane Latron et Myung-Whun Chung.",
        "Invité régulier de festivals, Christophe Jeannin est également membre du Trio Alcyone et de l’Ensemble Aïda, tout en exerçant une activité d’enseignant."
      ]
    }
  ],

  formules: [
    {
      id: "duo", nom: "Formule duo classique", prix: "650 €", prixLabel: "À partir de",
      musiciens: "Deux musiciens", usages: "Cérémonies, mariages, cocktails et événements privés",
      details: [
        "Deux musiciens du trio",
        "Durée : 1 h à 1 h 15",
        "Pour : cérémonies, mariages, cocktails, événements privés",
        "Options (déplacement, programme sur mesure) : à compléter"
      ]
    },
    {
      id: "trio", nom: "Formule trio classique", prix: "900 €", prixLabel: "À partir de",
      musiciens: "Trois musiciens", usages: "Une formation plus étoffée pour les cérémonies et concerts",
      details: [
        "Les trois musiciens du trio",
        "Durée : 1 h à 1 h 15",
        "Pour : cérémonies et concerts",
        "Options (déplacement, programme sur mesure) : à compléter"
      ]
    }
  ],

  faq: [
    { q: "Comment demander un devis ?", r: "Utilisez le bouton « Prendre rendez-vous » ou le formulaire « Nous contacter ». Le trio vous recontacte par le moyen de votre choix." },
    { q: "Peut-on choisir le programme ?", r: "Oui. Parcourez le répertoire pour repérer les morceaux qui vous plaisent, puis indiquez-les dans votre demande." },
    { q: "Dans quelles régions le trio se produit-il ?", r: "Le trio se produit à Paris comme en région." }
  ],

  // Vidéos du groupe. Collez l’adresse YouTube dans "url". Laissez "" tant qu’elle n’est pas prête.
  videos: [
    { titre: "Vidéo du trio 1", url: "https://youtu.be/bEbiBZBA9ok" },
    { titre: "Vidéo du trio 2", url: "https://youtu.be/9npNKOQNZiY" },
    { titre: "Vidéo du trio 3", url: "https://youtu.be/8TPF2j_0BV0" }
  ],

  categories: {
    classique: "Classique",
    actuelles: "Musiques actuelles",
    film: "Musiques de film",
    monde: "Musiques du monde"
  },

  // [catégorie, titre, artiste]
  morceaux: [
    ["classique", "Divertimento", "Mozart"], ["classique", "Canon", "Pachelbel"], ["classique", "Les quatre Saisons", "Vivaldi"],
    ["classique", "Boléro", "Ravel"], ["classique", "Danses polovtsiennes", "Borodine"], ["classique", "Valse", "Brahms"],
    ["classique", "Sarabande", "Haendel"], ["classique", "Water Music", "Haendel"], ["classique", "Valse des fleurs", "Tchaïkovski"],
    ["classique", "Le Cygne", "Saint-Saëns"], ["classique", "La donna è mobile", "Verdi"], ["classique", "Valse", "Strauss"],
    ["classique", "Valse", "Chopin"], ["classique", "Carmen", "Bizet"], ["classique", "Danse hongroise", "Brahms"],
    ["classique", "Trumpet Voluntary", "Clarke"], ["classique", "Lakmé", "Delibes"], ["classique", "Salut d’amour", "Elgar"],
    ["actuelles", "Dancing Queen", "ABBA"], ["actuelles", "Fernando", "ABBA"], ["actuelles", "Mamma Mia", "ABBA"],
    ["actuelles", "Stand By Me", "Ben E. King"], ["actuelles", "Halo", "Beyoncé"], ["actuelles", "Toxic", "Britney Spears"],
    ["actuelles", "Por una cabeza", "Carlos Gardel"], ["actuelles", "Grease Medley", "Casting Grease"],
    ["actuelles", "Beauty and the Beast", "Céline Dion"], ["actuelles", "Clocks", "Coldplay"], ["actuelles", "Fix You", "Coldplay"],
    ["actuelles", "Paradise", "Coldplay"], ["actuelles", "Perfect", "Ed Sheeran"], ["actuelles", "Shape of You", "Ed Sheeran"],
    ["actuelles", "Can You Feel the Love Tonight", "Elton John"], ["actuelles", "Sweet Dreams", "Eurythmics"],
    ["actuelles", "Danny Boy", "Eva Cassidy"], ["actuelles", "Over the Rainbow", "Standard"], ["actuelles", "Pirates des Caraïbes", "Klaus Badelt"],
    ["actuelles", "La Bamba", "Los Lobos et Gipsy Kings"], ["actuelles", "When You Wish Upon a Star", "Louis Armstrong"],
    ["actuelles", "Smooth Criminal", "Michael Jackson"], ["actuelles", "Entertainment", "Phoenix"],
    ["actuelles", "Bohemian Rhapsody", "Queen"], ["actuelles", "Don’t Stop Me Now", "Queen"], ["actuelles", "Game of Thrones", "Standard"],
    ["actuelles", "The Animals", "Standard"], ["actuelles", "Bomba de las tortugas", "Stefan Rott"],
    ["film", "Always Remember Us This Way", "Lady Gaga"], ["film", "Are You Gonna Be My Girl", "Jet"],
    ["film", "All Day and All of the Night", "The Kinks"], ["film", "I Gotta Feeling", "Black Eyed Peas"],
    ["film", "Libérée, délivrée", "Anaïs Delva"], ["film", "I Will Always Love You", "Whitney Houston"],
    ["film", "Le Bleu lumière", "Cerise Calixte"], ["film", "Take My Breath Away", "Berlin"], ["film", "My Heart Will Go On", "Céline Dion"],
    ["film", "Hakuna Matata", "Jimmy Cliff"], ["film", "The Show Must Go On", "Queen"], ["film", "Shallow", "Lady Gaga et Bradley Cooper"],
    ["film", "Streets of Philadelphia", "Bruce Springsteen"], ["film", "Can’t Stop the Feeling!", "Justin Timberlake"],
    ["film", "Skyfall", "Adele"], ["film", "You Can Leave Your Hat On", "Joe Cocker"], ["film", "The Power of Love", "Huey Lewis"],
    ["monde", "Klezmer Bulgar from Odessa", "Klezmer"], ["monde", "The Mountain Road", "Musique celtique"],
    ["monde", "Kalinka", "Musique russe"], ["monde", "Amor de loca juventud", "Musique cubaine"], ["monde", "O sole mio", "Airs napolitains"]
  ]
};
