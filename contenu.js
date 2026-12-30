/* ------------------------------------------------------------------
   TOUS LES TEXTES DU SITE SONT ICI. C'est le seul fichier à modifier.

   - Chaque projet est un lieu de la carte. Son id relie le texte au lieu
     dessiné dans js/carte.js : ne pas changer les id.
   - Pour montrer une capture d'un projet : la mettre dans images/, puis
     écrire image: "images/editeur.webp" et legende: "Ce qu'on voit".
   - role: "Ce que j'ai fait moi-même" ajoute une ligne « Mon rôle précis ».
   - Une ligne vide ("") ne s'affiche pas.
   ------------------------------------------------------------------ */
window.PORTFOLIO = {
  nom: "Séverin von Allmen",
  accroche: "Étudiant en informatique en alternance dans une école franco-allemande de Toulouse. Je développe des applications, j’assure le support et j’administre des serveurs et réseaux.",

  enBref: [
    ["Je recherche", "Un poste de technicien support niveau 2 ou d’administrateur systèmes junior, idéalement dans une entreprise de services du numérique"],
    ["Disponible", "À partir de l’été 2027"],
    ["Où", "Toulouse, avec une ouverture à l’international"],
    ["Formation", "BUT Informatique, en alternance"],
    ["Langues", "Français et allemand (bilingue), anglais courant (B2)"]
  ],

  projetsIntro: "Chaque lieu de la carte est un projet. Le sentier part du sommet, mon projet en cours, et redescend jusqu’à la 1re année.",

  /* Dans l'ordre du sentier, du plus récent au plus ancien */
  projets: [
    {
      id: "fw",
      titre: "Flying Wizards : éditeur de niveaux",
      surLaCarte: "Flying Wizards",
      periode: "En cours",
      contexte: "Société Anderon, éditeur du jeu vidéo Flying Wizards",
      besoin: "Un outil simple pour créer des niveaux du jeu, sans accéder à son code.",
      solution: "Éditeur développé avec Godot : génération du terrain, réglage du décor (biome, mer, dangerosité), ajout d’éléments (maisons, arbres, château) classés par groupes. Export et import des niveaux dans un format documenté. Cahier des charges rédigé après réunion avec le client.",
      resultat: "Base fonctionnelle livrée. Reste à ajouter d’autres types d’éléments, à fiabiliser l’export et à écrire les tests.",
      role: "",
      image: "", legende: "",
      competences: ["dev", "data", "proj"]
    },
    {
      id: "war",
      titre: "Application de wardriving",
      surLaCarte: "Wardriving",
      periode: "2e année",
      contexte: "Projet de formation de 2e année.",
      besoin: "Repérer les réseaux Wi-Fi rencontrés en se déplaçant.",
      solution: "Montage avec un ESP32 pour capter les réseaux Wi-Fi et un module GPS pour localiser les relevés. L’application affiche les résultats en temps réel sur une carte quadrillée, avec une couleur par plage de qualité : vert foncé, vert clair, jaune, orange ou rouge.",
      resultat: "La qualité de connexion de chaque zone est affichée en temps réel sur la carte, du vert foncé (excellent) au rouge.",
      role: "",
      image: "", legende: "",
      competences: ["dev"]
    },
    {
      id: "sup",
      titre: "Support informatique d’une école",
      surLaCarte: "Support",
      periode: "Alternance",
      contexte: "École franco-allemande de Toulouse, 400 élèves, 80 employés",
      besoin: "Un technicien pour 400 utilisateurs : délais de résolution trop longs.",
      solution: "Traitement des demandes avec l’outil de tickets GLPI : mots de passe, imprimantes, wifi. Réinitialisation de 185 iPads, mise à jour d’une centaine de PC sur deux sites.",
      resultat: "400 à 500 demandes résolues, autonome en 5-6 semaines, charge répartie dans l’équipe.",
      role: "",
      image: "", legende: "",
      competences: ["adm", "team", "opt"]
    },
    {
      id: "res",
      titre: "Serveur et réseau de l’école",
      surLaCarte: "Serveur et réseau",
      periode: "Alternance",
      contexte: "Service informatique de l’école",
      besoin: "Moderniser une infrastructure réseau vieillissante.",
      solution: "Création d’un serveur virtuel Windows Server (VMware), configuration d’un switch Cisco avec séparation des flux (VLAN), prise en main des sauvegardes, rédaction d’un guide pas à pas.",
      resultat: "Serveur de test opérationnel, procédure documentée, infrastructure mieux comprise.",
      role: "",
      image: "", legende: "",
      competences: ["adm"]
    },
    {
      id: "bli",
      titre: "Inspection de qualité de l’école",
      surLaCarte: "Inspection",
      periode: "Alternance",
      contexte: "Inspecteurs allemands évaluant l’excellence de l’école",
      besoin: "Garantir le bon fonctionnement informatique pendant une évaluation exigeante.",
      solution: "Planning de la semaine, répartition des interventions, présence quotidienne auprès des inspecteurs, disponibilité sur les deux sites.",
      resultat: "Inspection sans incident informatique bloquant.",
      role: "",
      image: "", legende: "",
      competences: ["proj", "team"]
    },
    {
      id: "bd",
      titre: "Base de données pour un client",
      surLaCarte: "Base de données",
      periode: "1re année",
      contexte: "Projet réalisé en binôme",
      besoin: "Livrer une base de données répondant à la demande d’un client.",
      solution: "Entretien avec le client, diagramme de classes et schéma logique, dictionnaire de données, base Oracle SQL.",
      resultat: "Projet livré, avec retour du client.",
      role: "",
      image: "", legende: "",
      competences: ["data", "dev"]
    },
    {
      id: "lin",
      titre: "Serveur Linux",
      surLaCarte: "Serveur Linux",
      periode: "1re année",
      contexte: "Projet réalisé en binôme",
      besoin: "Mettre en place un environnement de travail Linux.",
      solution: "Installation et configuration du serveur, scripts de mise en place.",
      resultat: "Environnement opérationnel.",
      role: "",
      image: "", legende: "",
      competences: ["adm"]
    },
    {
      id: "bes",
      titre: "Recueil d’un besoin client",
      surLaCarte: "Besoin client",
      periode: "1re année",
      contexte: "Projet réalisé en équipe de 4",
      besoin: "Comprendre une demande floue et la formaliser.",
      solution: "Questions au client, reformulation, présentation du besoin.",
      resultat: "Besoin validé par le client.",
      role: "",
      image: "", legende: "",
      competences: ["proj", "team"]
    }
  ],

  competencesIntro: "Six domaines dans lesquels j’ai progressé depuis la 1re année. Chacun renvoie aux projets qui le prouvent.",
  echelle: ["pas abordé", "découverte", "avec aide", "autonome", "à l’aise", "capable de former"],

  /* niveaux : 1re, 2e et 3e année, de 0 à 5 */
  competences: [
    {
      id: "dev",
      titre: "Développer des applications",
      description: "Concevoir, coder et tester une solution à partir du besoin d’un client.",
      niveaux: [2, 2, 3],
      annees: [
        "J’apprends Java et Python.",
        "Je développe une application qui affiche en temps réel la qualité des réseaux Wi-Fi sur une carte quadrillée.",
        "Avec Flying Wizards, je construis un éditeur de niveaux avec Godot pour un vrai client."
      ],
      pourVous: "Je transforme votre besoin en un outil utilisable et documenté."
    },
    {
      id: "opt",
      titre: "Rendre les solutions plus performantes",
      description: "Repérer ce qui ralentit ou complique, puis le simplifier : organisation, automatisation, documentation.",
      niveaux: [1, 2, 3],
      annees: [
        "Je découvre les scripts de mise en place.",
        "Au support, un technicien pour 400 utilisateurs ne suffisait pas.",
        "Je documente et je répartis la charge pour aller plus vite."
      ],
      pourVous: "Je repère ce qui ralentit l’équipe et je le simplifie."
    },
    {
      id: "adm",
      titre: "Gérer des serveurs et des réseaux",
      description: "Installer, configurer et maintenir des serveurs, des postes et des équipements réseau.",
      niveaux: [1, 2, 2],
      annees: [
        "J’installe un serveur Linux en binôme.",
        "En alternance, je participe à l’administration du réseau de l’école.",
        "Je gère un serveur virtuel et un switch Cisco sous supervision."
      ],
      pourVous: "J’installe, je maintiens et je laisse une procédure claire."
    },
    {
      id: "data",
      titre: "Organiser et exploiter les données",
      description: "Structurer l’information (bases de données, formats de fichiers) pour qu’elle soit fiable et utile.",
      niveaux: [2, 2, 3],
      annees: [
        "Je conçois une base Oracle pour un client.",
        "Je tiens à jour l’inventaire du parc informatique.",
        "Je définis le format d’export et d’import des niveaux."
      ],
      pourVous: "Vos informations restent structurées et exploitables."
    },
    {
      id: "proj",
      titre: "Piloter un projet et comprendre le besoin client",
      description: "Dialoguer avec le client, formaliser sa demande, planifier et suivre le travail.",
      niveaux: [1, 2, 3],
      annees: [
        "Je recueille un premier besoin en équipe.",
        "Pendant l’inspection, j’organise le planning et les interventions.",
        "Je mène la relation avec le client de Flying Wizards."
      ],
      pourVous: "Je clarifie la demande avant de développer."
    },
    {
      id: "team",
      titre: "Travailler en équipe",
      description: "Communiquer, se répartir les tâches, demander de l’aide au bon moment.",
      niveaux: [2, 3, 3],
      annees: [
        "Je travaille en binôme et en équipe de 4.",
        "Au support, je gagne en autonomie et je sais quand demander de l’aide.",
        "Je partage les tâches et je communique avec les utilisateurs."
      ],
      pourVous: "Je m’intègre vite et je tiens l’équipe informée."
    }
  ],

  parcours: [
    { panneau: "1re année", titre: "Les bases", texte: "Programmation (Java, Python), bases de données Oracle, administration d’un serveur Linux, premiers échanges avec un client." },
    { panneau: "2e année", titre: "Le monde professionnel", texte: "Alternance depuis la rentrée 2025 au service informatique d’une école de 400 élèves : support utilisateurs, inventaire du parc, serveur virtuel, réseau." },
    { panneau: "3e année", titre: "Des projets plus ambitieux", texte: "Développement d’un éditeur de niveaux pour un éditeur de jeu vidéo, avec un vrai client, un cahier des charges et un rendu documenté." }
  ],
  parcoursBilan: { titre: "Ce qui a changé pour moi", texte: "Je suis passé de l’exécution de consignes à la prise d’initiative : autonome sur le support en 5-6 semaines, puis en charge de tâches d’administration sous supervision, puis responsable de la relation avec un client sur un projet." },

  /* On peut ajouter d'autres CV : une ligne par fichier du dossier cv/ */
  cvIntro: "Disponible en PDF, mis à jour avec mon alternance.",
  cv: [
    { titre: "Télécharger mon CV", fichier: "cv/cv-severin-von-allmen.pdf" }
  ],

  email: "severinvonallmen@gmail.com",
  github: "https://github.com/Severinvlm"
};
