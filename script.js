const C = [
  {
    id: "dev",
    n: [2, 2, 3],
    ev: [
      "J’apprends Java et Python.",
      "Je développe une application qui affiche en temps réel la qualité des réseaux Wi-Fi sur une carte quadrillée.",
      "Avec Flying Wizards, je construis un éditeur de niveaux avec Godot pour un vrai client.",
    ],
    v: "Je transforme votre besoin en un outil utilisable et documenté.",
    t: "Développer des applications",
    d: "Concevoir, coder et tester une solution à partir du besoin d’un client.",
  },
  {
    id: "opt",
    n: [1, 2, 3],
    ev: [
      "Je découvre les scripts de mise en place.",
      "Au support, un technicien pour 400 utilisateurs ne suffisait pas.",
      "Je documente et je répartis la charge pour aller plus vite.",
    ],
    v: "Je repère ce qui ralentit l’équipe et je le simplifie.",
    t: "Rendre les solutions plus performantes",
    d: "Repérer ce qui ralentit ou complique, puis le simplifier : organisation, automatisation, documentation.",
  },
  {
    id: "adm",
    n: [1, 2, 2],
    ev: [
      "J’installe un serveur Linux en binôme.",
      "En alternance, je participe à l’administration du réseau de l’école.",
      "Je gère un serveur virtuel et un switch Cisco sous supervision.",
    ],
    v: "J’installe, je maintiens et je laisse une procédure claire.",
    t: "Gérer des serveurs et des réseaux",
    d: "Installer, configurer et maintenir des serveurs, des postes et des équipements réseau.",
  },
  {
    id: "data",
    n: [2, 2, 3],
    ev: [
      "Je conçois une base Oracle pour un client.",
      "Je tiens à jour l’inventaire du parc informatique.",
      "Je définis le format d’export et d’import des niveaux.",
    ],
    v: "Vos informations restent structurées et exploitables.",
    t: "Organiser et exploiter les données",
    d: "Structurer l’information (bases de données, formats de fichiers) pour qu’elle soit fiable et utile.",
  },
  {
    id: "proj",
    n: [1, 2, 3],
    ev: [
      "Je recueille un premier besoin en équipe.",
      "Pendant l’inspection, j’organise le planning et les interventions.",
      "Je mène la relation avec le client de Flying Wizards.",
    ],
    v: "Je clarifie la demande avant de développer.",
    t: "Piloter un projet et comprendre le besoin client",
    d: "Dialoguer avec le client, formaliser sa demande, planifier et suivre le travail.",
  },
  {
    id: "team",
    n: [2, 3, 3],
    ev: [
      "Je travaille en binôme et en équipe de 4.",
      "Au support, je gagne en autonomie et je sais quand demander de l’aide.",
      "Je partage les tâches et je communique avec les utilisateurs.",
    ],
    v: "Je m’intègre vite et je tiens l’équipe informée.",
    t: "Travailler en équipe",
    d: "Communiquer, se répartir les tâches, demander de l’aide au bon moment.",
  },
];
const P = [
  {
    id: "fw",
    t: "Flying Wizards : éditeur de niveaux",
    s: "En cours",
    c: "Société Anderon, éditeur du jeu vidéo Flying Wizards",
    b: "Un outil simple pour créer des niveaux du jeu, sans accéder à son code.",
    sol: "Éditeur développé avec Godot : génération du terrain, réglage du décor (biome, mer, dangerosité), ajout d’éléments (maisons, arbres, château) classés par groupes. Export et import des niveaux dans un format documenté. Cahier des charges rédigé après réunion avec le client.",
    r: "Base fonctionnelle livrée. Reste à ajouter d’autres types d’éléments, à fiabiliser l’export et à écrire les tests.",
    k: ["dev", "data", "proj"],
  },
  {
    id: "war",
    t: "Application de wardriving",
    s: "2e année",
    c: "Projet de formation de 2e année.",
    b: "Repérer les réseaux Wi-Fi rencontrés en se déplaçant.",
    sol: "Montage avec un ESP32 pour capter les réseaux Wi-Fi et un module GPS pour localiser les relevés. L’application affiche les résultats en temps réel sur une carte quadrillée, avec une couleur par plage de qualité : vert foncé, vert clair, jaune, orange ou rouge.",
    r: "La qualité de connexion de chaque zone est affichée en temps réel sur la carte, du vert foncé (excellent) au rouge.",
    k: ["dev"],
  },
  {
    id: "sup",
    t: "Support informatique d’une école",
    s: "Alternance",
    c: "École franco-allemande de Toulouse, 400 élèves, 80 employés",
    b: "Un technicien pour 400 utilisateurs : délais de résolution trop longs.",
    sol: "Traitement des demandes avec l’outil de tickets GLPI : mots de passe, imprimantes, wifi. Réinitialisation de 185 iPads, mise à jour d’une centaine de PC sur deux sites.",
    r: "400 à 500 demandes résolues, autonome en 5-6 semaines, charge répartie dans l’équipe.",
    k: ["adm", "team", "opt"],
  },
  {
    id: "res",
    t: "Serveur et réseau de l’école",
    s: "Alternance",
    c: "Service informatique de l’école",
    b: "Moderniser une infrastructure réseau vieillissante.",
    sol: "Création d’un serveur virtuel Windows Server (VMware), configuration d’un switch Cisco avec séparation des flux (VLAN), prise en main des sauvegardes, rédaction d’un guide pas à pas.",
    r: "Serveur de test opérationnel, procédure documentée, infrastructure mieux comprise.",
    k: ["adm"],
  },
  {
    id: "bli",
    t: "Inspection de qualité de l’école",
    s: "Alternance",
    c: "Inspecteurs allemands évaluant l’excellence de l’école",
    b: "Garantir le bon fonctionnement informatique pendant une évaluation exigeante.",
    sol: "Planning de la semaine, répartition des interventions, présence quotidienne auprès des inspecteurs, disponibilité sur les deux sites.",
    r: "Inspection sans incident informatique bloquant.",
    k: ["proj", "team"],
  },
  {
    id: "bd",
    t: "Base de données pour un client",
    s: "1re année",
    c: "Projet réalisé en binôme",
    b: "Livrer une base de données répondant à la demande d’un client.",
    sol: "Entretien avec le client, diagramme de classes et schéma logique, dictionnaire de données, base Oracle SQL.",
    r: "Projet livré, avec retour du client.",
    k: ["data", "dev"],
  },
  {
    id: "lin",
    t: "Serveur Linux",
    s: "1re année",
    c: "Projet réalisé en binôme",
    b: "Mettre en place un environnement de travail Linux.",
    sol: "Installation et configuration du serveur, scripts de mise en place.",
    r: "Environnement opérationnel.",
    k: ["adm"],
  },
  {
    id: "bes",
    t: "Recueil d’un besoin client",
    s: "1re année",
    c: "Projet réalisé en équipe de 4",
    b: "Comprendre une demande floue et la formaliser.",
    sol: "Questions au client, reformulation, présentation du besoin.",
    r: "Besoin validé par le client.",
    k: ["proj", "team"],
  },
];
// Pour chaque projet ci-dessus, tu peux ajouter : img:"editeur.jpg", leg:"Ce qu’on voit", moi:"Ce que j’ai fait"
const cn = Object.fromEntries(C.map((c) => [c.id, c.t]));
const tag = (h, x) => `<a class="tag" href="#${h}">${x}</a>`;
document.getElementById("compGrid").innerHTML = C.map(
  (c) =>
    `<article class="card" id="comp-${c.id}"><h3>${c.t}</h3><p>${c.d}</p><div class="niv"><span>Niveau</span><div class="bar" aria-hidden="true"><i></i></div><span class="val"></span></div><p class="ev" aria-live="polite"></p><p><b>Pour vous :</b> ${c.v}</p><p><b>Projets liés :</b><br>${P.filter(
      (p) => p.k.includes(c.id),
    )
      .map((p) => tag("proj-" + p.id, p.t))
      .join("")}</p></article>`,
).join("");
document.getElementById("projGrid").innerHTML = P.map(
  (p) =>
    `<article class="card" id="proj-${p.id}"><h3>${p.t}<span class="status">${p.s}</span></h3>${p.img ? `<figure><img src="${p.img}" alt="${p.leg}"><figcaption>${p.leg}</figcaption></figure>` : ""}<details><summary>Voir le détail</summary><dl><dt>Client</dt><dd>${p.c}</dd><dt>Besoin</dt><dd>${p.b}</dd><dt>Ma solution</dt><dd>${p.sol}</dd><dt>Résultat</dt><dd>${p.r}</dd>${p.moi ? `<dt>Mon rôle précis</dt><dd>${p.moi}</dd>` : ""}</dl></details><p>${p.k.map((k) => tag("comp-" + k, cn[k])).join("")}</p></article>`,
).join("");

const $ = (id) => document.getElementById(id);
const btns = (box, labels, on, first) =>
  labels.forEach((l, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = l;
    b.setAttribute("aria-pressed", i === first);
    b.onclick = () => {
      [...box.children].forEach((x) => x.setAttribute("aria-pressed", x === b));
      on(i);
    };
    box.append(b);
  });
const year = (competencies, y) =>
  competencies.forEach((c) => {
    const el = $("comp-" + c.id);
    el.querySelector(".bar i").style.width = c.n[y] * 20 + "%";
    el.querySelector(".val").textContent = c.n[y] + "/5";
    el.querySelector(".ev").textContent = c.ev[y];
  });

const firstYearPicker = $("years");
const secondYearPicker = firstYearPicker.cloneNode();
secondYearPicker.id = "years2";
secondYearPicker.setAttribute(
  "aria-label",
  "Choisir une année pour les compétences 4 à 6",
);
secondYearPicker.style.marginTop = "2.5rem";

const firstGrid = $("compGrid");
const secondGrid = firstGrid.cloneNode();
secondGrid.id = "compGrid2";
firstGrid.after(secondYearPicker, secondGrid);

const competencyGroups = [
  [firstYearPicker, firstGrid, C.slice(0, 3)],
  [secondYearPicker, secondGrid, C.slice(3)],
];

const updateYear = (y) => {
  competencyGroups.forEach(([picker, , competencies]) => {
    year(competencies, y);
    [...picker.children].forEach((button, index) =>
      button.setAttribute("aria-pressed", index === y),
    );
  });
};

competencyGroups.forEach(([picker, grid, competencies]) => {
  competencies.forEach((c) => grid.append($("comp-" + c.id)));
  btns(picker, ["1re année", "2e année", "3e année"], updateYear, 2);
});
updateYear(2);

const filter = (i) =>
  P.forEach(
    (p) => ($("proj-" + p.id).hidden = i > 0 && !p.k.includes(C[i - 1].id)),
  );
btns($("filters"), ["Tous", ...C.map((c) => c.t)], filter, 0);
// un lien vers un projet le montre et l'ouvre, même s'il était filtré
addEventListener("click", (e) => {
  const h = e.target.closest('a[href^="#proj-"]');
  if (!h) return;
  $("filters").firstChild.click();
  $(h.hash.slice(1)).querySelector("details").open = true;
});
