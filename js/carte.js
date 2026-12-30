/* La carte : un relief 3D avec courbes de niveau, un sentier et huit lieux.
   Un lieu = un projet. La caméra suit le défilement de la page.
   window.CARTE.creer(canvas, { surPlaces }) renvoie { aller, allumer, lieux } */
(() => {
  "use strict";

  /* ---------- Géographie (x : est, z : sud) ---------- */
  const L = 150, P = 104, EAU = 2.2;
  /* vue : angle de la caméra autour du lieu, hauteur, distance */
  const LIEUX = {
    fw:  { x: 26,  z: -22, h: 25.4, r: 5.5, vue: [0.5, 0.42, 34] },
    war: { x: -2,  z: 6,   h: 9.4, r: 9,   vue: [-0.35, 0.78, 38] },
    sup: { x: 32,  z: 15,  h: 8.4,  r: 8,   vue: [0.45, 0.5, 34] },
    res: { x: 58,  z: 4,   h: 9.4,  r: 6,   vue: [-0.5, 0.42, 30] },
    bli: { x: 48,  z: 34,  h: 6.4,  r: 6.5, vue: [0.35, 0.45, 30] },
    bd:  { x: 13,  z: 37,  h: 5.4,  r: 6,   vue: [-0.45, 0.45, 28] },
    lin: { x: -17, z: 26,  h: 4.6, r: 5,   vue: [0.55, 0.42, 26] },
    bes: { x: -53, z: 0,   h: 4.4, r: 5.5, vue: [0.2, 0.5, 27] }
  };
  const ORDRE = Object.keys(LIEUX);
  const SENTIER = [
    [26, -22], [21, -17], [27, -13.5], [16, -11], [20, -6], [9, -5], [-2, 6],
    [10, 13], [22, 13], [32, 15], [44, 10], [58, 4], [63, 14], [57, 26], [48, 34],
    [36, 34], [24, 32], [13, 37], [2, 33], [-8, 24], [-17, 26], [-22, 14], [-34, 5], [-44, 5], [-53, 0]
  ];

  const lisse = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const mix = (a, b, t) => a + (b - a) * t;
  const alea = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  function bruit(x, y) {
    const i = Math.floor(x), j = Math.floor(y), u = lisse(0, 1, x - i), v = lisse(0, 1, y - j);
    return mix(mix(alea(i, j), alea(i + 1, j), u), mix(alea(i, j + 1), alea(i + 1, j + 1), u), v);
  }
  const crete = (x, y) => { let s = 0, a = .55, f = 1; for (let k = 0; k < 4; k++) { s += a * (1 - Math.abs(2 * bruit(x * f + 7.3 * k, y * f) - 1)); a *= .48; f *= 2.05; } return s; };
  const bosse = (x, z, cx, cz, s) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (2 * s * s));

  function hauteurBrute(x, z) {
    const c = crete(x * .045 + 3, z * .045 + 9);
    const massif = 23 * bosse(x, z, 27, -26, 15) + 25 * bosse(x, z, -8, -42, 13) + 19 * bosse(x, z, 60, -42, 14) + 15 * bosse(x, z, -46, -40, 15) + 7 * bosse(x, z, -72, -14, 11);
    let h = 4.2 + 3.2 * bruit(x * .06, z * .06) + 1.1 * bruit(x * .19, z * .19) + massif * (.42 + .72 * c);
    /* le lac et la rivière qui en sort */
    h -= 9 * bosse(x, z, -46, 27, 12) + 6 * bosse(x, z, -30, 38, 9);
    return h;
  }
  function hauteur(x, z) {
    let h = hauteurBrute(x, z);
    for (const id of ORDRE) {
      const l = LIEUX[id], d = Math.hypot(x - l.x, z - l.z);
      if (d < l.r * 2.4) h = mix(l.h, h, lisse(l.r * .8, l.r * 2.4, d));
    }
    return Math.max(h, .3);
  }

  /* ---------- three.js, chargé une seule fois ---------- */
  let attente = null;
  const charger = () => attente ||= new Promise((ok, non) => {
    const s = document.createElement("script");
    s.src = "js/lib/three.min.js"; s.onload = ok; s.onerror = non;
    document.head.append(s);
  });

  async function creer(canvas, { surPlaces, calme }) {
    await charger();
    const T = window.THREE;
    const rendu = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    rendu.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    rendu.shadowMap.enabled = true;
    rendu.shadowMap.type = T.PCFSoftShadowMap;
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(30, 1, 2, 1400);

    /* Lumière du nord-ouest, comme sur une carte en relief */
    scene.add(new T.HemisphereLight("#ffffff", "#9fb39a", 1.75));
    const soleil = new T.DirectionalLight("#fff6e0", 2.5);
    soleil.position.set(-66, 84, 34);
    soleil.castShadow = true;
    soleil.shadow.mapSize.set(4096, 4096);
    Object.assign(soleil.shadow.camera, { left: -85, right: 85, top: 70, bottom: -70, near: 1, far: 240 });
    soleil.shadow.bias = -.0006; soleil.shadow.normalBias = .12; soleil.shadow.radius = 3;
    scene.add(soleil);

    /* ---------- Terrain ---------- */
    const nx = 300, nz = 208;
    const g = new T.PlaneGeometry(L, P, nx, nz); g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setY(i, hauteur(pos.getX(i), pos.getZ(i)));
    g.computeVertexNormals();
    const uniformes = { uReseau: { value: 0 }, uCentre: { value: new T.Vector2(LIEUX.war.x, LIEUX.war.z) } };
    const mTerrain = new T.MeshStandardMaterial({ roughness: 1 });
    mTerrain.onBeforeCompile = s => {
      Object.assign(s.uniforms, uniformes);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vM; varying vec3 vNo;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvM = position; vNo = normal;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 vM; varying vec3 vNo; uniform float uReseau; uniform vec2 uCentre;
        vec3 hex(float r, float g, float b){ return pow(vec3(r,g,b)/255., vec3(2.2)); }
        float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float trait(float v, float ep){ float f = fwidth(v); float d = abs(fract(v - .5) - .5); return 1. - smoothstep(f*ep*.5, f*(ep*.5+1.), d); }`)
        .replace("#include <color_fragment>", `
        float y = vM.y, pente = 1. - normalize(vNo).y;
        vec3 c = mix(hex(196.,222.,160.), hex(222.,232.,176.), smoothstep(4., 12., y));
        c = mix(c, hex(214.,214.,204.), smoothstep(11.5, 17., y + pente*5.));
        c = mix(c, hex(186.,190.,190.), smoothstep(.22, .5, pente) * smoothstep(8., 13., y));
        c = mix(c, hex(252.,254.,255.), smoothstep(18.2, 20.5, y - pente*5.));
        c = mix(hex(236.,226.,178.), c, smoothstep(${(EAU + .1).toFixed(2)}, ${(EAU + .75).toFixed(2)}, y));
        /* courbes de niveau, une sur cinq plus forte */
        vec3 brun = mix(hex(176.,112.,52.), hex(110.,124.,132.), smoothstep(12., 17., y));
        float dens = 1. - smoothstep(.25, .7, fwidth(y));
        c = mix(c, brun, .55 * trait(y, .7) * dens);
        c = mix(c, brun, .85 * trait(y/5., 1.5));
        /* couverture Wi-Fi : le quadrillage de l'application de wardriving */
        vec2 q = (vM.xz - uCentre) / 2.4, k = floor(q), f = fract(q);
        float d = length(k + .5) / 6.2;
        float n = clamp(d*.95 + (hh(k) - .5)*.34, 0., 1.);
        vec3 w = n < .28 ? hex(18.,128.,62.) : n < .48 ? hex(126.,205.,74.) : n < .66 ? hex(255.,214.,20.) : n < .84 ? hex(247.,140.,20.) : hex(222.,44.,36.);
        float cadre = step(.05, f.x)*step(.05, f.y)*step(f.x,.95)*step(f.y,.95);
        float dedans = step(d, 1.) * step(length(k+.5), uReseau * 7.);
        c = mix(c, w, dedans * mix(.35, .84, cadre));
        diffuseColor.rgb = c;`);
    };
    const terrain = new T.Mesh(g, mTerrain);
    terrain.receiveShadow = terrain.castShadow = true;
    scene.add(terrain);

    /* Tranche de la maquette */
    const mTranche = new T.MeshStandardMaterial({ color: "#a98a63", roughness: 1, side: T.DoubleSide });
    const bas = -5;
    const tranche = (n, f) => {
      const v = [], ix = [];
      for (let i = 0; i <= n; i++) { const [x, z] = f(i / n); v.push(x, hauteur(x, z), z, x, bas, z); if (i < n) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      const b = new T.BufferGeometry(); b.setAttribute("position", new T.Float32BufferAttribute(v, 3)); b.setIndex(ix); b.computeVertexNormals();
      scene.add(new T.Mesh(b, mTranche));
    };
    tranche(nx, t => [(t - .5) * L, P / 2]); tranche(nx, t => [(t - .5) * L, -P / 2]);
    tranche(nz, t => [L / 2, (t - .5) * P]); tranche(nz, t => [-L / 2, (t - .5) * P]);

    /* Eau */
    const eau = new T.Mesh(new T.BoxGeometry(L - .1, EAU - bas, P - .1), new T.MeshStandardMaterial({ color: "#5fb4e0", roughness: .25, metalness: .05 }));
    eau.position.y = (EAU + bas) / 2; eau.receiveShadow = true; scene.add(eau);

    /* ---------- Sentier rouge tireté ---------- */
    const courbe = new T.CatmullRomCurve3(SENTIER.map(([x, z]) => new T.Vector3(x, 0, z)), false, "centripetal");
    const pts = courbe.getSpacedPoints(900);
    {
      const v = [], ix = [], large = .22;
      for (let i = 0; i < pts.length - 1; i++) {
        if (i % 6 > 3) continue;
        const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz), px = -dz / l * large, pz = dx / l * large, o = v.length / 3;
        for (const [p, s] of [[a, 1], [a, -1], [b, 1], [b, -1]]) { const x = p.x + px * s, z = p.z + pz * s; v.push(x, Math.max(hauteur(x, z), EAU) + .16, z); }
        ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
      }
      const b = new T.BufferGeometry(); b.setAttribute("position", new T.Float32BufferAttribute(v, 3)); b.setIndex(ix); b.computeVertexNormals();
      const m = new T.Mesh(b, new T.MeshBasicMaterial({ color: "#e0201b", side: T.DoubleSide })); scene.add(m);
    }

    /* ---------- Petits objets ---------- */
    const mats = {}, mat = c => mats[c] ||= new T.MeshStandardMaterial({ color: c, roughness: .85, flatShading: true });
    const piece = (gr, geo, c, x, y, z, ry = 0) => { const m = new T.Mesh(geo, mat(c)); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; gr.add(m); return m; };
    const boite = (gr, l, h, p, c, x, y, z, ry) => piece(gr, new T.BoxGeometry(l, h, p), c, x, y + h / 2, z, ry);
    const cyl = (gr, r1, r2, h, c, x, y, z, n = 12) => piece(gr, new T.CylinderGeometry(r1, r2, h, n), c, x, y + h / 2, z);
    const toit = (gr, l, h, p, c, x, y, z) => {
      const s = new T.Shape(); s.moveTo(-p / 2 - .25, 0); s.lineTo(p / 2 + .25, 0); s.lineTo(0, h); s.closePath();
      const e = new T.ExtrudeGeometry(s, { depth: l + .4, bevelEnabled: false }); e.translate(0, 0, -(l + .4) / 2); e.rotateY(Math.PI / 2);
      return piece(gr, e, c, x, y, z);
    };
    const maison = (gr, x, z, l, h, p, c = "#d8432f", mur = "#fffaf0", y = 0) => { boite(gr, l, h, p, mur, x, y, z); toit(gr, l, p * .42, p, c, x, y + h, z); };
    const fenetres = (gr, l, p, y, n, x, z, c = "#3c6f8f") => { for (let i = 0; i < n; i++) boite(gr, l / n * .5, .55, .08, c, x - l / 2 + l / n * (i + .5), y, z + p / 2 + .02); };
    const drapeau = (gr, x, y, z, h, c) => { cyl(gr, .06, .06, h, "#33413f", x, y, z, 6); boite(gr, 1.3, .8, .06, c, x + .7, y + h - .85, z).material = new T.MeshBasicMaterial({ color: c }); };
    const bonhomme = (gr, x, z, c) => { cyl(gr, .16, .26, .75, c, x, 0, z, 8); piece(gr, new T.SphereGeometry(.2, 10, 8), "#f1c9a5", x, .93, z); };

    const dessins = {
      /* le château de l'éditeur de niveaux */
      fw(o) {
        boite(o, 5, 1.8, 4.2, "#ece7da", 0, 0, 0); boite(o, 2.4, 3.6, 2.2, "#f7f3e8", 0, 0, -.3);
        piece(o, new T.ConeGeometry(2, 2.1, 4), "#d8432f", 0, 4.65, -.3, Math.PI / 4);
        for (const [x, z, h] of [[-2.5, 2.1, 3], [2.5, 2.1, 3], [-2.5, -2.1, 3.9], [2.5, -2.1, 3.4]]) { cyl(o, .75, .85, h, "#f7f3e8", x, 0, z); piece(o, new T.ConeGeometry(1.05, 1.7, 12), "#d8432f", x, h + .85, z); }
        boite(o, 1.1, 1.3, .1, "#5b3b22", 0, 0, 2.12); drapeau(o, 0, 5.5, -.3, 1.8, "#ffcc00");
      },
      /* la voiture qui capte les réseaux */
      war(o) {
        boite(o, 3.2, .75, 1.6, "#1f6fd1", 0, .35, 0); boite(o, 1.8, .7, 1.4, "#dcefff", -.15, 1.1, 0); boite(o, 1.9, .12, 1.5, "#1f6fd1", -.15, 1.8, 0);
        for (const [x, z] of [[-1, .8], [1, .8], [-1, -.8], [1, -.8]]) { const r = cyl(o, .38, .38, .25, "#20292a", x, .15, z); r.rotation.x = Math.PI / 2; r.position.y = .38; }
        cyl(o, .05, .05, 2.4, "#20292a", .4, 1.9, 0, 6); piece(o, new T.SphereGeometry(.24, 12, 10), "#e0201b", .4, 4.4, 0);
      },
      /* l'école */
      sup(o) {
        maison(o, 0, -1.4, 9.5, 3.2, 3.4); fenetres(o, 9, 3.4, .7, 7, 0, -1.4); fenetres(o, 9, 3.4, 2, 7, 0, -1.4);
        maison(o, -3.6, 2.2, 2.8, 2, 3.4); boite(o, 1.5, 5.2, 1.5, "#fffaf0", 5.6, 0, -1.4); piece(o, new T.ConeGeometry(1.25, 1.6, 4), "#d8432f", 5.6, 6, -1.4, Math.PI / 4);
        boite(o, 5, .06, 3.6, "#e8c9a0", 1.8, .02, 2.6); drapeau(o, 4.9, 0, 2.6, 3.4, "#ffcc00");
        [["#1f6fd1", 0, 2], ["#e0201b", 1.4, 3], ["#20292a", 2.4, 1.9], ["#2f8f4e", 3.4, 3.4]].forEach(([c, x, z]) => bonhomme(o, x, z, c));
      },
      /* la baie de serveurs et son mât */
      res(o) {
        boite(o, 7, .3, 4.6, "#c9cfcc", 0, 0, 0);
        for (let i = 0; i < 3; i++) {
          const x = -2 + i * 1.75; boite(o, 1.5, 3.8, 1.7, "#2c3a3d", x, .3, -.3);
          for (let j = 0; j < 7; j++) { boite(o, 1.25, .3, .08, "#4b5c60", x, .6 + j * .48, .57); boite(o, .14, .12, .06, j % 3 === 1 ? "#ffcc00" : "#4ee07c", x + .45, .69 + j * .48, .63); }
        }
        cyl(o, .07, .16, 8, "#7d8a8a", 2.9, .3, -1, 8); for (const y of [5.6, 6.8]) { const d = piece(o, new T.CylinderGeometry(.6, .6, .25, 16), "#ffffff", 2.9, y, -.7); d.rotation.x = Math.PI / 2; }
        piece(o, new T.SphereGeometry(.2, 10, 8), "#e0201b", 2.9, 8.45, -1);
      },
      /* le deuxième site de l'école, prêt pour l'inspection */
      bli(o) {
        boite(o, 6.4, 3.4, 3.6, "#fffaf0", 0, 0, -.8); boite(o, 6.8, .3, 4, "#33413f", 0, 3.4, -.8); fenetres(o, 6, 3.6, .8, 5, 0, -.8); fenetres(o, 6, 3.6, 2.2, 5, 0, -.8);
        drapeau(o, -3.9, 0, 1.6, 4.2, "#e0201b"); drapeau(o, 3.6, 0, 1.6, 4.2, "#ffcc00");
        [["#20292a", -1, 2.4], ["#20292a", -.2, 2.8], ["#1f6fd1", 1, 2.5]].forEach(([c, x, z]) => bonhomme(o, x, z, c));
      },
      /* trois silos : le symbole d'une base de données */
      bd(o) {
        for (const [x, z, n] of [[-2.2, 0, 3], [.6, -1.2, 4], [2.6, 1, 2]]) for (let i = 0; i < n; i++) { cyl(o, 1.25, 1.25, .95, "#f4f7f8", x, i * 1.12, z, 28); cyl(o, 1.3, 1.3, .17, "#1f6fd1", x, i * 1.12 + .95, z, 28); }
      },
      /* le refuge : un premier serveur installé */
      lin(o) {
        maison(o, 0, 0, 3.4, 1.9, 2.8, "#33413f", "#a8693b"); boite(o, .8, 1.3, .1, "#ffcc00", -.6, 0, 1.42); boite(o, .8, .6, .1, "#dcefff", .8, .8, 1.42);
        boite(o, .5, 1.5, .5, "#c9cfcc", 1, 2, -.4);
        for (const [x, z] of [[2.6, 1.6], [3.3, 1.1]]) { cyl(o, .2, .3, .8, "#20292a", x, 0, z, 10); boite(o, .26, .45, .1, "#ffffff", x, .15, z + .24); piece(o, new T.SphereGeometry(.22, 10, 8), "#20292a", x, .92, z); const b = piece(o, new T.ConeGeometry(.08, .2, 6), "#ffcc00", x, .9, z + .28); b.rotation.x = Math.PI / 2; }
      },
      /* une table, quatre personnes, une demande à clarifier */
      bes(o) {
        cyl(o, 1.3, 1.3, .14, "#b97a45", 0, .7, 0, 24); cyl(o, .18, .3, .7, "#8a5a33", 0, 0, 0);
        boite(o, .7, .03, .5, "#ffffff", .2, .85, .1, .4);
        [["#1f6fd1", 0], ["#e0201b", 1], ["#2f8f4e", 2], ["#ffcc00", 3]].forEach(([c, i]) => bonhomme(o, Math.cos(i * 1.57 + .6) * 2, Math.sin(i * 1.57 + .6) * 2, c));
        maison(o, -3.4, -2.6, 2.6, 1.7, 2.2);
      }
    };
    for (const id of ORDRE) {
      const o = new T.Group(), l = LIEUX[id]; dessins[id](o);
      const k = { lin: 1.15, bes: 1.2, war: 1.15 }[id] || 1; o.scale.setScalar(k);
      o.position.set(l.x, l.h - .02, l.z); o.rotation.y = l.vue[0] * .6; scene.add(o);
    }

    /* Village autour de l'école */
    const village = new T.Group();
    for (const [x, z, l, p] of [[21, 20, 2.6, 2], [24, 24, 2.2, 2], [38, 24, 2.8, 2.2], [42, 18, 2.2, 2], [28, 27, 2.4, 2], [54, 38, 2.4, 2], [39, 39, 2.6, 2], [45, 26, 2.2, 1.8], [-10, 13, 2.2, 1.8], [-60, -7, 2.2, 2]]) maison(village, x, z, l, 1.5, p, alea(x, z) > .5 ? "#d8432f" : "#b5563c", "#fffaf0", hauteur(x, z) - .25);
    scene.add(village);

    /* Forêts */
    {
      const place = [];
      const pres = (x, z) => { for (let i = 0; i < pts.length; i += 5) if ((pts[i].x - x) ** 2 + (pts[i].z - z) ** 2 < 4) return true; return false; };
      for (let i = 0; i < 9000 && place.length < 1500; i++) {
        const x = (alea(i, 1) - .5) * (L - 3), z = (alea(i, 2) - .5) * (P - 3), h = hauteur(x, z);
        if (h < EAU + 1 || h > 14.5 || bruit(x * .075 + 20, z * .075 + 5) < .53) continue;
        if (ORDRE.some(id => Math.hypot(x - LIEUX[id].x, z - LIEUX[id].z) < LIEUX[id].r * 1.35 + ({ war: 5, lin: 3.5 }[id] || 0)) || pres(x, z)) continue;
        if (Math.abs(hauteur(x + .5, z) - h) > .7) continue;
        place.push([x, h, z, .7 + alea(i, 3) * .75]);
      }
      const cone = new T.ConeGeometry(.75, 2.4, 7); cone.translate(0, 1.5, 0);
      const arbres = new T.InstancedMesh(cone, new T.MeshStandardMaterial({ roughness: 1, flatShading: true }), place.length);
      const m = new T.Matrix4(), c = new T.Color();
      place.forEach(([x, h, z, s], i) => { m.makeScale(s, s, s).setPosition(x, h, z); arbres.setMatrixAt(i, m); arbres.setColorAt(i, c.set(["#3f8a4f", "#2f7544", "#5a9d52"][i % 3])); });
      arbres.castShadow = true; scene.add(arbres);
    }
    rendu.shadowMap.autoUpdate = false; rendu.shadowMap.needsUpdate = true;

    /* ---------- Caméra ---------- */
    let W = 1, H = 1, large = true;
    const vues = () => {
      const mobile = !large, k = mobile ? Math.max(1, 1.12 * Math.min(1.5, .8 / (W / H) * .62 + .35)) : Math.max(1, 1.5 / (W / H));
      const ens = mobile ? { x: 0, y: 3, z: 0, a: .95, e: .72, d: 400 * Math.max(.72, .52 / (W / H)), dx: 0, dy: -.2 } : { x: 3, y: 3, z: 0, a: -.42, e: .56, d: 280 * k, dx: .215, dy: -.02 };
      const index = mobile ? { ...ens, a: .75, e: .9, dy: .2 } : { ...ens, a: .1, e: .92, d: 262 * k, dx: .205, dy: 0 };
      return [ens, index, ...ORDRE.map(id => { const l = LIEUX[id]; return { x: l.x, y: l.h + 1.8, z: l.z, a: l.vue[0], e: l.vue[1], d: l.vue[2] * (mobile ? 1.25 : 1.12) * (mobile ? 1 : k), dx: mobile ? 0 : .19, dy: mobile ? .24 : 0 }; })];
    };
    let etapes = vues(), cible = 0, t = 0, reseau = 0, derniers = "", image = 0, tempsAvant = 0;
    const CLES = ["x", "y", "z", "a", "e", "d", "dx", "dy"];
    const v3 = new T.Vector3();

    function cadrer() {
      const n = etapes.length - 1, i = Math.min(n - 1, Math.floor(t)), u = lisse(0, 1, t - i), A = etapes[i], B = etapes[Math.min(n, i + 1)], c = {};
      for (const k of CLES) c[k] = mix(A[k], B[k], u);
      /* entre deux lieux, on prend un peu de hauteur pour voir le sentier */
      if (i >= 2) { const s = Math.sin(u * Math.PI); c.d += 26 * s; c.e += .2 * s; }
      camera.position.set(c.x + Math.sin(c.a) * Math.cos(c.e) * c.d, c.y + Math.sin(c.e) * c.d, c.z + Math.cos(c.a) * Math.cos(c.e) * c.d);
      const sol = Math.abs(camera.position.x) < L / 2 && Math.abs(camera.position.z) < P / 2 ? hauteur(camera.position.x, camera.position.z) + 3 : 0;
      if (camera.position.y < sol) camera.position.y = sol;
      camera.lookAt(c.x, c.y, c.z);
      camera.setViewOffset(W, H, -c.dx * W, c.dy * H, W, H);
      camera.updateMatrixWorld();
    }
    function dessiner(maintenant) {
      image = 0;
      const dt = Math.min(.05, (maintenant - tempsAvant) / 1000 || .016); tempsAvant = maintenant;
      const f = calme() ? 1 : 1 - Math.exp(-dt * 6);
      t += (cible - t) * f; if (Math.abs(cible - t) < .0008) t = cible;
      const veut = lisse(.55, .1, Math.abs(cible - 3)) > .5 ? 1 : 0;
      reseau = calme() ? veut : reseau + Math.sign(veut - reseau) * Math.min(Math.abs(veut - reseau), dt * .9);
      uniformes.uReseau.value = reseau;
      cadrer(); rendu.render(scene, camera);
      const places = {};
      for (const id of ORDRE) {
        const l = LIEUX[id]; v3.set(l.x, l.h + (id === "fw" || id === "res" ? 9 : 6), l.z).project(camera);
        places[id] = [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H, v3.z < 1];
      }
      surPlaces(places, t);
      if (t !== cible || reseau !== veut) demander();
    }
    const demander = () => { if (!image) { image = requestAnimationFrame(dessiner); } };
    const taille = () => {
      const r = canvas.getBoundingClientRect(); if (!r.width) return;
      W = r.width; H = r.height; large = W >= 900;
      rendu.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
      etapes = vues(); demander();
    };
    new ResizeObserver(taille).observe(canvas); taille();
    canvas.addEventListener("webglcontextrestored", () => { rendu.shadowMap.needsUpdate = true; demander(); });
    return { aller(n) { cible = Math.max(0, Math.min(etapes.length - 1, n)); demander(); } };
  }

  /* Altitudes le long du sentier, pour le profil en bas de l'écran */
  function profil(n) {
    const d = [0]; for (let i = 1; i < SENTIER.length; i++) d.push(d[i - 1] + Math.hypot(SENTIER[i][0] - SENTIER[i - 1][0], SENTIER[i][1] - SENTIER[i - 1][1]));
    const total = d[d.length - 1], pts = [];
    for (let k = 0; k <= n; k++) { const s = k / n * total; let i = 1; while (i < d.length - 1 && d[i] < s) i++; const u = (s - d[i - 1]) / (d[i] - d[i - 1]); pts.push([k / n, hauteur(mix(SENTIER[i - 1][0], SENTIER[i][0], u), mix(SENTIER[i - 1][1], SENTIER[i][1], u))]); }
    const lieux = ORDRE.map(id => { const i = SENTIER.findIndex(p => p[0] === LIEUX[id].x && p[1] === LIEUX[id].z); return [d[i] / total, LIEUX[id].h]; });
    return { pts, lieux };
  }
  window.CARTE = { creer, profil, ordre: ORDRE };
})();
