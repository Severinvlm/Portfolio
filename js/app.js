/* La page : écrit le contenu de contenu.js et relie le défilement à la carte */
(() => {
  "use strict";
  const D = window.PORTFOLIO, C = window.CARTE;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const e = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const reduit = matchMedia("(prefers-reduced-motion: reduce)");
  const comp = Object.fromEntries(D.competences.map(c => [c.id, c]));
  const projets = C.ordre.map(id => D.projets.find(p => p.id === id)).filter(Boolean);
  const ANNEES = ["1re année", "2e année", "3e année"];
  const ligne = (t, v) => v ? `<div><dt>${t}</dt><dd>${e(v)}</dd></div>` : "";

  $("#barre").innerHTML = `<a class="marque" href="#accueil">${e(D.nom)}</a>
    <nav aria-label="Menu principal"><a href="#projets">Projets</a><a href="#competences">Compétences</a><a href="#parcours">Parcours</a><a href="#cv">CV</a><a href="#contact">Contact</a></nav>`;

  /* ---------- Profil du sentier (bas de l'écran) ---------- */
  const pr = C.profil(160), PX = x => (x * 1000).toFixed(1), PY = y => (62 - y * 2).toFixed(1);
  const lignePr = pr.pts.map(([x, y], i) => (i ? "L" : "M") + PX(x) + " " + PY(y)).join("");
  const profil = `<nav class="profil" id="profil" aria-label="Lieux du sentier">
    <svg viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true"><path class="aire" d="${lignePr}L1000 70L0 70Z"/><path class="trait" d="${lignePr}"/></svg>
    ${projets.map(p => { const [x, y] = pr.lieux[C.ordre.indexOf(p.id)]; return `<a href="#projet-${p.id}" data-id="${p.id}" style="left:${(x * 100).toFixed(2)}%;top:${(PY(y) / 70 * 100).toFixed(1)}%"><span>${e(p.surLaCarte)}</span></a>`; }).join("")}
  </nav>`;

  /* ---------- Pages ---------- */
  const projet = (p, i) => `<article class="etape projet" id="projet-${p.id}" aria-labelledby="t-${p.id}">
    <div class="fiche">
      <p class="periode">${e(p.periode)}</p>
      <h3 id="t-${p.id}">${e(p.titre)}</h3>
      ${p.image ? `<figure><img src="${e(p.image)}" alt="${e(p.legende)}" loading="lazy"><figcaption>${e(p.legende)}</figcaption></figure>` : ""}
      <dl>${ligne("Contexte", p.contexte)}${ligne("Besoin", p.besoin)}${ligne("Ma solution", p.solution)}${ligne("Résultat", p.resultat)}${ligne("Mon rôle précis", p.role)}</dl>
      ${p.id === "war" ? `<ul class="couverture" aria-label="Couleurs de la carte, de la meilleure à la moins bonne qualité">${[["#12803e", "excellent"], ["#7ecd4a", ""], ["#ffd614", ""], ["#f78c14", ""], ["#de2c24", "mauvais"]].map(([c, t]) => `<li style="--w:${c}">${t}</li>`).join("")}</ul>` : ""}
      <p class="liens"><span>Compétences</span>${p.competences.map(k => `<a href="#competence-${k}">${e(comp[k].titre)}</a>`).join("")}</p>
    </div></article>`;

  /* Profil d'altitude d'une compétence : la hauteur est le niveau */
  const AX = [70, 190, 310], AY = n => 128 - n * 23;
  function relief(c) {
    const p = [[0, AY(0)], ...c.niveaux.map((n, i) => [AX[i], AY(n)]), [360, AY(c.niveaux[2])]];
    let d = `M${p[0]}`;
    for (let i = 1; i < p.length; i++) { const m = (p[i - 1][0] + p[i][0]) / 2; d += `C${m} ${p[i - 1][1]} ${m} ${p[i][1]} ${p[i]}`; }
    return `<svg class="relief" viewBox="0 0 360 158" role="img" aria-label="Niveau sur 5 : ${c.niveaux.map((n, i) => `${ANNEES[i]} ${n}`).join(", ")}">
      <path class="sol" d="${d}L360 128L0 128Z"/>
      ${[0, 1, 2, 3, 4, 5].map(n => `<path class="courbe${n ? "" : " base"}" d="M0 ${AY(n)}H360"/>`).join("")}
      <path class="arete" d="${d}"/>
      ${c.niveaux.map((n, i) => `<g class="point" data-a="${i}"><path class="aplomb" d="M${AX[i]} ${AY(n)}V128"/><circle cx="${AX[i]}" cy="${AY(n)}" r="13"/><text x="${AX[i]}" y="${AY(n) + 5.5}">${n}</text><text class="an" x="${AX[i]}" y="150">${ANNEES[i]}</text></g>`).join("")}
    </svg>`;
  }

  $("#contenu").innerHTML = `
  <div class="voyage" id="voyage">
    <div class="scene" id="scene"><canvas aria-hidden="true"></canvas><div class="noms" id="noms">${projets.map(p => `<a href="#projet-${p.id}" data-id="${p.id}" tabindex="-1" aria-hidden="true">${e(p.surLaCarte)}</a>`).join("")}</div>${profil}</div>
    <div class="etapes">
      <section class="etape accueil" id="accueil">
        <div class="accueil-texte">
          <h1>${e(D.nom)}</h1>
          <p>${e(D.accroche)}</p>
          <div class="panneaux"><a class="panneau" href="#projets">Voir mes projets</a><a class="panneau blanc" href="#cv">Mon CV</a></div>
        </div>
        <dl class="bref">${D.enBref.map(([t, v]) => ligne(t, v)).join("")}</dl>
      </section>
      <section class="etape index" id="projets" aria-labelledby="t-projets">
        <div class="fiche">
          <h2 id="t-projets">Mes projets</h2>
          <p>${e(D.projetsIntro)}</p>
          <label class="choix">Montrer les projets où j’ai travaillé cette compétence
            <select id="filtre"><option value="">Toutes les compétences</option>${D.competences.map(c => `<option value="${c.id}">${e(c.titre)}</option>`).join("")}</select></label>
          <ul class="liste" id="liste">${projets.map(p => `<li data-id="${p.id}"><a href="#projet-${p.id}">${e(p.titre)}</a><span>${e(p.periode)}</span></li>`).join("")}</ul>
          <p class="lecteur" id="compte" aria-live="polite"></p>
        </div>
      </section>
      ${projets.map(projet).join("")}
    </div>
  </div>

  <section class="bande competences" id="competences" aria-labelledby="t-comp">
    <div class="large">
      <div class="tete"><h2 id="t-comp">Mes compétences</h2><p>${e(D.competencesIntro)}</p>
        <p class="echelle"><b>L’altitude donne le niveau.</b> ${D.echelle.map((t, i) => `${i} ${e(t)}`).join(", ")}.</p></div>
      <fieldset class="annees"><legend class="lecteur">Année affichée</legend>${ANNEES.map((a, i) => `<label><input type="radio" name="annee" value="${i}"${i === 2 ? " checked" : ""}><span>${a}</span></label>`).join("")}</fieldset>
      ${D.competences.map(c => `<article class="competence" id="competence-${c.id}">
        <div><h3>${e(c.titre)}</h3><p>${e(c.description)}</p></div>
        ${relief(c)}
        <div class="preuve"><p class="fait"></p><p><b>Pour vous :</b> ${e(c.pourVous)}</p>
          <p class="liens"><span>Projets liés</span>${projets.filter(p => p.competences.includes(c.id)).map(p => `<a href="#projet-${p.id}">${e(p.titre)}</a>`).join("")}</p></div>
      </article>`).join("")}
    </div>
  </section>

  <section class="bande parcours" id="parcours" aria-labelledby="t-parc">
    <div class="large"><h2 id="t-parc">Mon parcours</h2>
      <ol class="poteau">${D.parcours.map(p => `<li><h3><span class="panneau">${e(p.panneau)}</span>${e(p.titre)}</h3><p>${e(p.texte)}</p></li>`).join("")}</ol>
      <div class="bilan"><h3>${e(D.parcoursBilan.titre)}</h3><p>${e(D.parcoursBilan.texte)}</p></div>
    </div>
  </section>

  <section class="bande fin"><div class="large">
    <div id="cv"><h2>Mon CV</h2><p>${e(D.cvIntro)}</p><div class="panneaux">${D.cv.map(c => `<a class="panneau" href="${e(c.fichier)}" download>${e(c.titre)}</a>`).join("")}</div></div>
    <div id="contact"><h2>Me contacter</h2><p><a href="mailto:${e(D.email)}">${e(D.email)}</a><br><a href="${e(D.github)}">${e(D.github.replace("https://", ""))}</a></p>
      <div class="panneaux"><a class="panneau blanc" href="mailto:${e(D.email)}">M’envoyer un e-mail</a></div></div>
  </div></section>`;
  $("#pied").innerHTML = `<p class="large">© 2026 ${e(D.nom)}</p>`;

  /* ---------- Années ---------- */
  const annee = a => {
    D.competences.forEach(c => { $(`#competence-${c.id} .fait`).textContent = c.annees[a]; });
    $$(".point").forEach(p => p.classList.toggle("choisi", +p.dataset.a === a));
    $$(".annees input").forEach(i => { i.checked = +i.value === a; });
  };
  $$(".annees input").forEach(i => i.addEventListener("change", () => annee(+i.value)));
  $$(".point").forEach(p => p.addEventListener("click", () => annee(+p.dataset.a)));
  annee(2);

  /* ---------- Filtre par compétence ---------- */
  $("#filtre").addEventListener("change", ev => {
    const k = ev.target.value; let n = 0;
    projets.forEach(p => {
      const oui = !k || p.competences.includes(k); n += oui;
      $(`#liste [data-id=${p.id}]`).classList.toggle("eteint", !oui);
      $(`#noms [data-id=${p.id}]`).classList.toggle("eteint", !oui);
    });
    $("#compte").textContent = `${n} projet${n > 1 ? "s" : ""}`;
  });
  $$("#liste li").forEach(li => {
    const nom = $(`#noms [data-id=${li.dataset.id}]`), f = o => () => nom.classList.toggle("vise", o);
    li.addEventListener("pointerenter", f(true)); li.addEventListener("pointerleave", f(false));
    li.addEventListener("focusin", f(true)); li.addEventListener("focusout", f(false));
  });

  /* ---------- Défilement et carte ---------- */
  const etapes = $$(".etape"), scene = $("#scene"), noms = $$("#noms a"), points = $$("#profil a");
  let carte = null;
  function position() {
    const vh = innerHeight, milieu = vh * (innerWidth < 900 ? .72 : .5);
    /* on compare le milieu de l'écran au milieu de chaque étape */
    const m = etapes.map(x => { const r = x.getBoundingClientRect(); return r.top + (innerWidth < 900 ? Math.min(r.height / 2, vh * .6) : r.height / 2); });
    let i = 0; while (i < m.length - 1 && m[i + 1] <= milieu) i++;
    let t = i;
    if (i < m.length - 1 && m[i] <= milieu) { const u = (milieu - m[i]) / (m[i + 1] - m[i]), v = Math.min(1, Math.max(0, (u - .22) / .56)); t = i + v; }
    const pres = Math.round(t);
    points.forEach((p, k) => p.toggleAttribute("aria-current", k === pres - 2));
    $("#profil").classList.toggle("visible", t > 1.4);
    if (carte) carte.aller(t);
  }
  let prevu = 0;
  const planifier = () => { prevu ||= requestAnimationFrame(() => { prevu = 0; position(); }); };
  addEventListener("scroll", planifier, { passive: true }); addEventListener("resize", planifier);
  position();
  /* la page est écrite après son chargement : on rejoint l'ancre de l'adresse nous-mêmes */
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

  C.creer($("canvas", scene), {
    calme: () => reduit.matches,
    surPlaces(places, t) {
      const o = Math.max(0, Math.min(1, (1.45 - t) / .3)); $("#noms").style.opacity = o; $("#noms").style.visibility = o ? "" : "hidden";
      if (o) noms.forEach(n => { const [x, y, ok] = places[n.dataset.id]; n.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; n.hidden = !ok; });
    }
  }).then(c => { carte = c; scene.classList.add("prete"); position();  })
    .catch(err => { console.warn("Carte 3D indisponible, image fixe affichée.", err); scene.classList.add("fixe"); });
})();
