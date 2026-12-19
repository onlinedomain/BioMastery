// Schémas illustrés (SVG dessinés à la main) — Parties 1 et 2.
// Les outils de dessin (window.SVGK) sont définis ici et réutilisés par schemas-2.js et schemas-3.js.
(function () {
  'use strict';
  const C = {
    bleu: '#2563eb', rouge: '#dc2626', vert: '#16a34a', teal: '#0f766e', orange: '#ea580c',
    violet: '#7c3aed', jaune: '#ca8a04', gris: '#64748b', noir: '#1e293b', rose: '#db2777',
    bleuC: '#dbeafe', rougeC: '#fee2e2', vertC: '#dcfce7', tealC: '#ccfbf1', orangeC: '#ffedd5',
    violetC: '#ede9fe', jauneC: '#fef9c3', grisC: '#f1f5f9', roseC: '#fce7f3'
  };
  const r1 = (n) => Math.round(n * 10) / 10;

  function svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif" font-size="15" fill="${C.noir}"><style>text{paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round}</style><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  }
  // Texte ; « \n » = retour à la ligne. o : a (ancre start|middle|end), s (taille), c (couleur), b (gras), i (italique)
  function t(x, y, s, o = {}) {
    const lines = String(s).split('\n');
    const size = o.s || 15;
    const attrs = ` text-anchor="${o.a || 'middle'}" font-size="${size}"${o.c ? ` fill="${o.c}"` : ''}${o.b ? ' font-weight="700"' : ''}${o.i ? ' font-style="italic"' : ''}${o.c === '#fff' || o.nh ? ' style="stroke:none"' : ''}`;
    if (lines.length === 1) return `<text x="${x}" y="${y}"${attrs}>${s}</text>`;
    return `<text x="${x}" y="${y}"${attrs}>` + lines.map((l, i) => `<tspan x="${x}" dy="${i ? r1(size * 1.2) : 0}">${l}</tspan>`).join('') + '</text>';
  }
  const dash = (o) => (o.d ? ` stroke-dasharray="${o.d === true ? '5 4' : o.d}"` : '') + (o.op ? ` opacity="${o.op}"` : '');
  function circ(x, y, r, fill = 'none', stroke = 'none', o = {}) {
    return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${o.w || 2}"${dash(o)}/>`;
  }
  function ell(x, y, rx, ry, fill = 'none', stroke = 'none', o = {}) {
    return `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${o.w || 2}"${o.rot ? ` transform="rotate(${o.rot} ${r1(x)} ${r1(y)})"` : ''}${dash(o)}/>`;
  }
  function rect(x, y, w, h, fill = 'none', stroke = 'none', rr = 8, o = {}) {
    return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rr}" fill="${fill}" stroke="${stroke}" stroke-width="${o.w || 2}"${dash(o)}/>`;
  }
  function line(x1, y1, x2, y2, c = C.noir, w = 2, o = {}) {
    return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash(o)}/>`;
  }
  function path(d, fill = 'none', stroke = C.noir, w = 2, o = {}) {
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash(o)}/>`;
  }
  function poly(pts, fill = 'none', stroke = C.noir, w = 2, o = {}) {
    return `<polygon points="${pts.map((p) => r1(p[0]) + ',' + r1(p[1])).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash(o)}/>`;
  }
  function tete(x, y, ang, c, taille) {
    const a = 0.45;
    return poly([[x, y], [x - taille * Math.cos(ang - a), y - taille * Math.sin(ang - a)], [x - taille * Math.cos(ang + a), y - taille * Math.sin(ang + a)]], c, c, 1);
  }
  // Flèche droite
  function fl(x1, y1, x2, y2, c = C.noir, w = 2.5, o = {}) {
    const ang = Math.atan2(y2 - y1, x2 - x1), k = o.k || 11;
    let out = line(x1, y1, x2 - (k * 0.7) * Math.cos(ang), y2 - (k * 0.7) * Math.sin(ang), c, w, o) + tete(x2, y2, ang, c, k);
    if (o.double) out += tete(x1, y1, ang + Math.PI, c, k);
    return out;
  }
  // Flèche courbe (quadratique) : départ, point de contrôle, arrivée
  function courbe(x1, y1, cx, cy, x2, y2, c = C.noir, w = 2.5, o = {}) {
    const ang = Math.atan2(y2 - cy, x2 - cx), k = o.k || 11;
    const ex = x2 - (k * 0.7) * Math.cos(ang), ey = y2 - (k * 0.7) * Math.sin(ang);
    return path(`M${r1(x1)} ${r1(y1)} Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}`, 'none', c, w, o) + tete(x2, y2, ang, c, k);
  }
  function hex(x, y, r, fill = C.jauneC, stroke = C.jaune, w = 2) {
    const pts = [];
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; pts.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
    return poly(pts, fill, stroke, w);
  }
  // Ligne brisée en zigzag (chaîne carbonée)
  function zig(x, y, n, dx, dy, c = C.noir, w = 3) {
    const pts = [];
    for (let i = 0; i <= n; i++) pts.push(r1(x + i * dx) + ',' + r1(y + (i % 2 ? dy : 0)));
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  // Molécule d'eau : O en (x,y), les deux H dans la direction « dir » (degrés), écartés de 104,5°
  function eau(x, y, dir = -90, o = {}) {
    const R = o.R || 13, rh = o.rh || 8, L = o.L || 19;
    const hs = [-52.25, 52.25].map((d) => {
      const a = (dir + d) * Math.PI / 180;
      return [x + L * Math.cos(a), y + L * Math.sin(a)];
    });
    let s = hs.map((h) => line(x, y, h[0], h[1], C.gris, 3)).join('');
    s += circ(x, y, R, '#fca5a5', C.rouge, { w: 1.5 });
    s += hs.map((h) => circ(h[0], h[1], rh, '#f8fafc', C.gris, { w: 1.5 })).join('');
    if (o.lab) s += t(x, y + 5, 'O', { s: 12, b: true, c: '#7f1d1d' }) + hs.map((h) => t(h[0], h[1] + 4, 'H', { s: 10 })).join('');
    return { svg: s, H: hs };
  }
  // Phospholipide : tête en (x,y), queues vers le bas (sens=1) ou le haut (sens=-1)
  function phospho(x, y, sens = 1, r = 7, L = 30, fill = C.bleuC, stroke = C.bleu) {
    return line(x - 3, y + sens * r, x - 3, y + sens * (r + L), C.jaune, 2) + line(x + 3, y + sens * r, x + 3, y + sens * (r + L), C.jaune, 2) + circ(x, y, r, fill, stroke, { w: 1.5 });
  }
  // Bicouche de phospholipides de x1 à x2 ; yh = ligne des têtes du haut
  function bicouche(x1, x2, yh, pas = 16, o = {}) {
    const r = o.r || 6, L = o.L || 22, saut = o.saut || [];
    let s = '';
    for (let x = x1; x <= x2; x += pas) {
      if (saut.some((z) => x > z[0] && x < z[1])) continue;
      s += phospho(x, yh, 1, r, L) + phospho(x, yh + 2 * (r + L) + 4, -1, r, L);
    }
    return s;
  }
  function etiquette(x, y, tx, ty, s, o = {}) { // trait de rappel + texte
    return line(x, y, tx, ty, o.lc || C.gris, 1.2) + t(tx + (o.a === 'end' ? -4 : o.a === 'middle' ? 0 : 4), ty + (o.dy || 5), s, { a: o.a || 'start', s: o.s || 14, c: o.c, b: o.b });
  }
  function fig(key, titre, legende, contenu) {
    window.SCHEMAS[key] = { titre, legende, svg: contenu };
  }
  window.SCHEMAS = window.SCHEMAS || {};
  window.SVGK = { C, r1, svg, t, circ, ell, rect, line, path, poly, fl, courbe, hex, zig, eau, phospho, bicouche, etiquette, fig };
})();

(function () {
  'use strict';
  const { C, svg, t, circ, ell, rect, line, path, poly, fl, courbe, hex, zig, eau, phospho, bicouche, etiquette, fig } = window.SVGK;

  /* ============================ PARTIE 1 ============================ */

  // c1 — L'atome de carbone
  (function () {
    const cx = 140, cy = 140;
    const noyau = [[0, 0, 'p'], [-9, -6, 'n'], [9, -6, 'p'], [-9, 7, 'p'], [9, 7, 'n'], [0, -13, 'n'], [0, 13, 'p'], [-15, 0, 'n'], [15, 0, 'p'], [-6, -2, 'n'], [6, 2, 'p'], [0, 4, 'n']];
    let s = circ(cx, cy, 48, 'none', C.bleu, { w: 1.5, d: '4 4' }) + circ(cx, cy, 95, 'none', C.bleu, { w: 1.5, d: '4 4' });
    s += noyau.map(([dx, dy, k]) => circ(cx + dx, cy + dy, 7.5, k === 'p' ? '#fca5a5' : '#cbd5e1', k === 'p' ? C.rouge : C.gris, { w: 1.2 })).join('');
    const el = [[48, 200], [48, 20], [95, 250], [95, 160], [95, 70], [95, 340]];
    s += el.map(([r, a]) => { const x = cx + r * Math.cos(a * Math.PI / 180), y = cy + r * Math.sin(a * Math.PI / 180); return circ(x, y, 8, C.bleu, '#1e40af', { w: 1.5 }) + t(x, y + 4.5, '–', { s: 14, c: '#fff', b: true }); }).join('');
    s += t(cx, 262, 'Atome de carbone (C)', { b: true, s: 16 });
    const X = 270;
    s += circ(X + 8, 42, 7.5, '#fca5a5', C.rouge, { w: 1.2 }) + t(X + 24, 47, '6 protons (+)', { a: 'start' });
    s += circ(X + 8, 70, 7.5, '#cbd5e1', C.gris, { w: 1.2 }) + t(X + 24, 75, '6 neutrons (neutres)', { a: 'start' });
    s += t(X, 100, '→ le noyau : minuscule', { a: 'start', s: 13, c: C.gris }) + t(X, 117, 'mais presque toute la masse', { a: 'start', s: 13, c: C.gris });
    s += circ(X + 8, 148, 8, C.bleu, '#1e40af', { w: 1.5 }) + t(X + 24, 153, '6 électrons (–)', { a: 'start' });
    s += t(X, 178, '1ʳᵉ couche : 2 (pleine)', { a: 'start', s: 14 });
    s += t(X, 198, '2ᵉ couche : 4 sur 8 places', { a: 'start', s: 14 });
    s += rect(X - 6, 212, 212, 52, C.tealC, C.teal, 8, { w: 1.5 });
    s += t(X + 100, 234, '4 places libres → le carbone', { s: 14, c: C.teal, b: true }) + t(X + 100, 254, 'forme 4 liaisons', { s: 14, c: C.teal, b: true });
    fig('atome', "L'atome de carbone", "Un noyau (protons + neutrons) entouré d'électrons rangés en couches. Ce sont les électrons de la <b>dernière couche</b> qui font les liaisons. Attention : le dessin n'est pas à l'échelle ; si le noyau était une bille, l'atome serait grand comme un stade.", svg(490, 275, s));
  })();

  // c1 — Liaison covalente / ionique
  (function () {
    let s = t(245, 24, '1. Liaison covalente : les atomes PARTAGENT des électrons', { b: true, s: 15, c: C.bleu });
    // H–H
    s += circ(80, 85, 34, C.bleuC, C.bleu, { w: 1.5, op: 0.9 }) + circ(122, 85, 34, C.bleuC, C.bleu, { w: 1.5, op: 0.9 });
    s += t(62, 91, 'H', { b: true, s: 18 }) + t(140, 91, 'H', { b: true, s: 18 });
    s += circ(101, 76, 5, C.bleu) + circ(101, 94, 5, C.bleu);
    s += t(101, 144, 'H₂ : partage égal', { s: 14 });
    // O–H polaire
    s += circ(300, 85, 40, C.rougeC, C.rouge, { w: 1.5 }) + circ(352, 85, 26, C.grisC, C.gris, { w: 1.5 });
    s += t(290, 91, 'O', { b: true, s: 18 }) + t(362, 91, 'H', { b: true, s: 18 });
    s += circ(322, 77, 5, C.bleu) + circ(322, 93, 5, C.bleu);
    s += t(300, 36 + 8, 'δ–', { c: C.rouge, b: true, s: 16 }) + t(362, 52, 'δ+', { c: C.bleu, b: true, s: 16 });
    s += t(330, 144, 'O–H : O tire plus fort sur la paire', { s: 14 }) + t(330, 162, '→ liaison « polaire »', { s: 14, c: C.gris });
    s += line(20, 182, 470, 182, '#e2e8f0', 1.5);
    s += t(245, 208, "2. Liaison ionique : un atome DONNE un électron à l'autre", { b: true, s: 15, c: C.orange });
    s += circ(70, 270, 30, '#e9d5ff', C.violet, { w: 1.5 }) + t(70, 276, 'Na', { b: true, s: 17 });
    s += circ(170, 270, 38, C.vertC, C.vert, { w: 1.5 }) + t(170, 276, 'Cl', { b: true, s: 17 });
    s += circ(100, 252, 5, C.bleu) + courbe(100, 246, 118, 225, 136, 248, C.bleu, 2, { k: 8 });
    s += fl(220, 270, 262, 270, C.noir, 2.5);
    s += circ(310, 270, 24, '#e9d5ff', C.violet, { w: 1.5 }) + t(310, 276, 'Na⁺', { b: true, s: 16 });
    s += circ(400, 270, 42, C.vertC, C.vert, { w: 1.5 }) + t(400, 276, 'Cl⁻', { b: true, s: 16 });
    s += fl(338, 270, 352, 270, C.rouge, 2, { double: true, k: 8 });
    s += t(355, 332, '+ et – s’attirent : le sel de cuisine (NaCl)', { s: 14 });
    fig('liaisons', 'Les deux grandes façons de se lier', "<b>Covalente</b> : deux atomes mettent en commun une paire d'électrons (c'est la liaison solide des molécules du vivant). Si l'un tire plus fort, la liaison devient <b>polaire</b> (charges partielles δ+ et δ–). <b>Ionique</b> : un électron passe d'un atome à l'autre ; les deux ions de charges opposées s'attirent.", svg(490, 345, s));
  })();

  // c1 — Liaisons hydrogène entre molécules d'eau
  (function () {
    let s = '';
    const centre = eau(240, 150, -90, { lab: true, R: 16, rh: 10, L: 24 });
    // voisins : deux accepteurs (reçoivent les H du centre), deux donneurs (pointent un H vers l'O du centre)
    const v1 = eau(158, 64, 180, { lab: true, R: 16, rh: 10, L: 24 });
    const v2 = eau(322, 64, 0, { lab: true, R: 16, rh: 10, L: 24 });
    const v3 = eau(170, 240, -30, { lab: true, R: 16, rh: 10, L: 24 });
    const v4 = eau(315, 238, 215, { lab: true, R: 16, rh: 10, L: 24 });
    s += line(centre.H[0][0], centre.H[0][1], 170, 74, C.teal, 2.5, { d: '4 4' }) + line(centre.H[1][0], centre.H[1][1], 310, 74, C.teal, 2.5, { d: '4 4' });
    s += line(v3.H[0][0], v3.H[0][1], 233, 162, C.teal, 2.5, { d: '4 4' });
    s += line(v4.H[1][0], v4.H[1][1], 248, 163, C.teal, 2.5, { d: '4 4' });
    s += centre.svg + v1.svg + v2.svg + v3.svg + v4.svg;
    s += t(240, 292, 'Chaque molécule d’eau peut faire jusqu’à 4 liaisons H', { s: 14 });
    s += line(380, 40, 380, 270, '#e2e8f0', 1.5);
    s += t(430, 52, 'Liaison', { s: 14, b: true }) + t(430, 70, 'covalente', { s: 14, b: true });
    s += line(410, 88, 450, 88, C.gris, 4) + t(430, 110, 'solide', { s: 13, c: C.gris });
    s += t(430, 150, 'Liaison H', { s: 14, b: true, c: C.teal });
    s += line(410, 170, 450, 170, C.teal, 2.5, { d: '4 4' }) + t(430, 192, '~20 fois', { s: 13, c: C.gris }) + t(430, 208, 'plus faible', { s: 13, c: C.gris });
    s += t(430, 236, 'mais des', { s: 13, c: C.teal }) + t(430, 252, 'milliards !', { s: 13, c: C.teal, b: true });
    fig('liaison-h', 'Les liaisons hydrogène', "Le H (δ+) d'une molécule est attiré par le O (δ–) d'une voisine : c'est une <b>liaison hydrogène</b> (pointillés). Chacune est faible, se fait et se défait sans cesse, mais leur nombre donne à l'eau sa cohésion. Ce sont les mêmes liaisons qui tiennent les deux brins de l'ADN et la forme des protéines.", svg(490, 305, s));
  })();

  // c2 — La molécule d'eau polaire
  (function () {
    let s = `<defs><radialGradient id="g-eau-nuage" cx="0.5" cy="0.7" r="0.65"><stop offset="0" stop-color="#fca5a5" stop-opacity="0.8"/><stop offset="1" stop-color="#bfdbfe" stop-opacity="0.5"/></radialGradient></defs>`;
    s += ell(170, 140, 128, 92, 'url(#g-eau-nuage)', 'none');
    const O = [170, 175], L = 92;
    const H1 = [O[0] - L * Math.sin(52.25 * Math.PI / 180), O[1] - L * Math.cos(52.25 * Math.PI / 180)];
    const H2 = [O[0] + L * Math.sin(52.25 * Math.PI / 180), O[1] - L * Math.cos(52.25 * Math.PI / 180)];
    s += line(O[0], O[1], H1[0], H1[1], C.gris, 7) + line(O[0], O[1], H2[0], H2[1], C.gris, 7);
    s += circ(O[0], O[1], 40, '#f87171', C.rouge) + t(O[0], O[1] + 8, 'O', { s: 24, b: true, c: '#fff' });
    s += circ(H1[0], H1[1], 26, '#f8fafc', C.gris) + t(H1[0], H1[1] + 7, 'H', { s: 20, b: true });
    s += circ(H2[0], H2[1], 26, '#f8fafc', C.gris) + t(H2[0], H2[1] + 7, 'H', { s: 20, b: true });
    s += path(`M${O[0] - 22} ${O[1] - 60} A 34 34 0 0 1 ${O[0] + 22} ${O[1] - 60}`, 'none', C.noir, 1.5) + t(O[0], O[1] - 72, '104,5°', { s: 13 });
    s += t(O[0], O[1] + 68, 'δ–', { s: 22, b: true, c: C.rouge });
    s += t(H1[0] - 34, H1[1] - 16, 'δ+', { s: 22, b: true, c: C.bleu }) + t(H2[0] + 34, H2[1] - 16, 'δ+', { s: 22, b: true, c: C.bleu });
    const X = 330;
    s += t(X, 50, 'L’oxygène attire', { a: 'start', s: 14 }) + t(X, 68, 'les électrons partagés', { a: 'start', s: 14 });
    s += t(X, 100, '→ côté O : un peu –', { a: 'start', s: 14, c: C.rouge, b: true });
    s += t(X, 122, '→ côtés H : un peu +', { a: 'start', s: 14, c: C.bleu, b: true });
    s += t(X, 160, 'La forme en V fait que', { a: 'start', s: 14 }) + t(X, 178, 'les charges ne se', { a: 'start', s: 14 }) + t(X, 196, 'compensent pas :', { a: 'start', s: 14 });
    s += t(X, 220, 'l’eau est un', { a: 'start', s: 14, b: true, c: C.teal }) + t(X, 238, 'petit aimant', { a: 'start', s: 14, b: true, c: C.teal }) + t(X, 256, '(molécule polaire)', { a: 'start', s: 13, c: C.teal });
    fig('eau-polaire', "La molécule d'eau, un petit aimant", "Le nuage d'électrons (en couleur) est déplacé vers l'oxygène. Résultat : un pôle légèrement négatif (δ–) et deux pôles légèrement positifs (δ+). Presque toutes les propriétés de l'eau viennent de là.", svg(490, 270, s));
  })();

  // c2 — Dissolution du sel (hydratation des ions)
  (function () {
    let s = '';
    const ion = (x, y, r, fill, stroke, txt) => circ(x, y, r, fill, stroke) + t(x, y + 6, txt, { s: 17, b: true });
    // Na+ : les O (δ–) tournés vers l'ion, les H vers l'extérieur
    const cxA = 125, cyA = 140;
    for (let i = 0; i < 6; i++) {
      const a = i * 60 + 15, ar = a * Math.PI / 180;
      s += eau(cxA + 62 * Math.cos(ar), cyA + 62 * Math.sin(ar), a).svg;
    }
    s += ion(cxA, cyA, 24, '#e9d5ff', C.violet, 'Na⁺');
    // Cl- : les H (δ+) tournés vers l'ion
    const cxB = 365, cyB = 140;
    for (let i = 0; i < 6; i++) {
      const a = i * 60, ar = a * Math.PI / 180;
      s += eau(cxB + 78 * Math.cos(ar), cyB + 78 * Math.sin(ar), a + 180).svg;
    }
    s += ion(cxB, cyB, 34, C.vertC, C.vert, 'Cl⁻');
    s += t(cxA, 245, 'Les O (–) se tournent', { s: 14 }) + t(cxA, 263, 'vers l’ion positif', { s: 14 });
    s += t(cxB, 245, 'Les H (+) se tournent', { s: 14 }) + t(cxB, 263, 'vers l’ion négatif', { s: 14 });
    fig('hydratation', "Comment l'eau dissout le sel", "Chaque ion se retrouve entouré d'une « coquille » de molécules d'eau orientées selon les charges. Les ions sont arrachés au cristal et dispersés : le sel est dissous. Ce qui est chargé ou polaire se dissout dans l'eau (hydrophile) ; ce qui ne l'est pas, comme l'huile, reste à l'écart (hydrophobe).", svg(490, 280, s));
  })();

  // c2 — Échelle de pH
  (function () {
    const x0 = 35, u = 30, y = 120;
    let s = `<defs><linearGradient id="g-ph" x1="0" x2="1"><stop offset="0" stop-color="#dc2626"/><stop offset="0.25" stop-color="#f97316"/><stop offset="0.4" stop-color="#facc15"/><stop offset="0.5" stop-color="#22c55e"/><stop offset="0.65" stop-color="#14b8a6"/><stop offset="0.8" stop-color="#3b82f6"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>`;
    s += rect(x0, y, 14 * u, 26, 'url(#g-ph)', 'none', 6);
    for (let i = 0; i <= 14; i++) s += t(x0 + i * u, y + 45, i, { s: 13, b: i === 7 });
    s += t(x0 + 2 * u, y + 70, '← ACIDE', { s: 15, b: true, c: C.rouge }) + t(x0 + 7 * u, y + 70, 'neutre', { s: 14, c: C.vert, b: true }) + t(x0 + 12 * u, y + 70, 'BASIQUE →', { s: 15, b: true, c: C.violet });
    const haut = [[1.5, 'Estomac', '1,5 – 2'], [2.5, 'Citron, soda', '2 – 3'], [5, 'Café', '5'], [7, 'Eau pure', '7'], [8.2, 'Intestin', '8'], [12.5, 'Javel', '12 – 13']];
    const bas = [[4.5, 'Peau', '4,5 – 5,5'], [7.4, 'Sang', '7,4 (!)'], [9.5, 'Savon', '9 – 10'], [14, 'Déboucheur', '14']];
    haut.forEach(([v, n, p], i) => {
      const x = x0 + v * u, yy = i % 2 ? 62 : 26;
      s += line(x, yy + 20, x, y - 2, C.gris, 1.2) + t(x, yy, n, { s: 13, b: true }) + t(x, yy + 15, p, { s: 12, c: C.gris });
    });
    bas.forEach(([v, n, p], i) => {
      const x = x0 + v * u, yy = 222 + (i % 2 ? 0 : 0);
      const tx = Math.min(x, 448);
      s += line(x, y + 28, x, yy - 18, C.gris, 1.2, { d: '2 3' }) + t(tx, yy, n, { s: 13, b: true }) + t(tx, yy + 15, p, { s: 12, c: C.gris });
    });
    s += rect(40, 262, 410, 48, C.grisC, 'none', 8);
    s += t(245, 282, 'Chaque cran = 10 fois plus (ou moins) d’ions H⁺', { s: 14, b: true });
    s += t(245, 300, 'pH 2 = 100 000 fois plus acide que pH 7', { s: 13, c: C.gris });
    fig('echelle-ph', "L'échelle de pH, de 0 à 14", "Plus le pH est bas, plus il y a d'ions H⁺ (acide). Le corps tient des pH très différents selon les endroits (estomac très acide, intestin légèrement basique), mais le sang doit rester entre 7,35 et 7,45.", svg(490, 320, s));
  })();

  // c3 — Amidon et cellulose
  (function () {
    let s = t(245, 22, 'Même brique (le glucose), deux assemblages', { b: true, s: 15 });
    // Amidon : chaîne qui s'enroule
    s += t(120, 50, 'AMIDON', { b: true, s: 15, c: C.orange });
    const ptsA = [];
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + i * 0.75; ptsA.push([120 + 58 * Math.cos(a) + i * 2, 125 + 52 * Math.sin(a)]); }
    for (let i = 0; i < ptsA.length - 1; i++) s += line(ptsA[i][0], ptsA[i][1], ptsA[i + 1][0], ptsA[i + 1][1], C.orange, 3);
    s += ptsA.map((p) => hex(p[0], p[1], 13, C.jauneC, C.jaune)).join('');
    s += t(120, 205, 'liaisons « α » → la chaîne', { s: 13 }) + t(120, 222, 's’enroule en hélice', { s: 13 });
    s += t(120, 246, 'Nos enzymes (amylase)', { s: 13, c: C.teal, b: true }) + t(120, 263, 'la découpent → glucose', { s: 13, c: C.teal, b: true });
    s += t(120, 284, 'pain, pâtes, pomme de terre', { s: 12, c: C.gris, i: true });
    s += line(245, 45, 245, 285, '#e2e8f0', 1.5);
    // Cellulose : chaînes droites parallèles reliées par liaisons H
    s += t(370, 50, 'CELLULOSE', { b: true, s: 15, c: C.vert });
    for (let r = 0; r < 3; r++) {
      const y = 85 + r * 44;
      s += line(272, y, 470, y, C.vert, 3);
      for (let i = 0; i < 6; i++) s += hex(282 + i * 36, y, 13, C.vertC, C.vert);
      if (r < 2) for (let i = 0; i < 6; i++) s += line(282 + i * 36, y + 13, 282 + i * 36, y + 31, C.teal, 2, { d: '3 3' });
    }
    s += t(370, 205, 'liaisons « β » → chaînes droites', { s: 13 }) + t(370, 222, 'collées par des liaisons H', { s: 13 });
    s += t(370, 246, 'Fibres solides : nous n’avons', { s: 13, c: C.rouge, b: true }) + t(370, 263, 'pas l’enzyme pour les couper', { s: 13, c: C.rouge, b: true });
    s += t(370, 284, 'bois, coton, fibres des légumes', { s: 12, c: C.gris, i: true });
    fig('amidon-cellulose', 'Amidon et cellulose', "Chaque hexagone est un glucose. Un simple changement d'orientation de la liaison entre deux glucoses change tout : l'amidon est une réserve d'énergie que nous digérons, la cellulose une fibre de structure que seuls certains microbes savent découper (ceux de notre côlon en fermentent une partie).", svg(490, 295, s));
  })();

  // c3 — Triglycéride, graisses saturées / insaturées
  (function () {
    let s = rect(20, 40, 60, 150, C.bleuC, C.bleu, 8) + t(50, 112, 'Gly', { b: true, s: 14 }) + t(50, 130, 'cérol', { b: true, s: 14 });
    s += t(50, 30, 'tête', { s: 12, c: C.gris });
    // zigzag le long d'une direction (degrés), avec un coude optionnel après « coude » segments
    const chaine = (x, y, n, ang, c, w = 3, coude = -1, ang2 = 0, pas = 16) => {
      const pts = [[x, y]]; let a = ang * Math.PI / 180;
      for (let i = 0; i < n; i++) {
        if (i === coude) a = ang2 * Math.PI / 180;
        const z = (i % 2 ? 1 : -1) * 0.52;
        const [px, py] = pts[pts.length - 1];
        pts.push([px + pas * Math.cos(a + z), py + pas * Math.sin(a + z)]);
      }
      return `<polyline points="${pts.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
    };
    const ys = [65, 115, 165];
    ys.forEach((y, i) => {
      s += line(80, y, 96, y, C.noir, 3);
      if (i === 2) {
        s += chaine(96, y, 10, 0, C.orange, 3, 5, 40);
        s += t(168, y - 16, 'double liaison → coude', { a: 'start', s: 11.5, c: C.orange });
      } else s += chaine(96, y, 10, 0, C.jaune, 3);
    });
    s += t(140, 222, '3 acides gras', { s: 14, b: true }) + t(140, 240, '(longues chaînes de C et H)', { s: 12, c: C.gris });
    s += line(300, 20, 300, 250, '#e2e8f0', 1.5);
    s += t(395, 30, 'Saturés : droits', { s: 14, b: true, c: C.jaune });
    for (let i = 0; i < 5; i++) s += chaine(330, 52 + i * 11, 9, 0, C.jaune, 2.5, -1, 0, 14);
    s += t(395, 118, 's’empilent serré → SOLIDE', { s: 12 }) + t(395, 134, 'beurre, graisse animale', { s: 12, c: C.gris, i: true });
    s += t(395, 166, 'Insaturés : coudés', { s: 14, b: true, c: C.orange });
    s += chaine(316, 190, 8, 0, C.orange, 2.5, 4, 40, 13) + chaine(352, 204, 8, 0, C.orange, 2.5, 4, -40, 13) + chaine(384, 190, 8, 0, C.orange, 2.5, 4, 40, 13);
    s += t(395, 245, 'empilement lâche → LIQUIDE', { s: 12 }) + t(395, 261, 'huile d’olive, de colza', { s: 12, c: C.gris, i: true });
    fig('triglyceride', 'Une graisse (triglycéride)', "Une graisse = un glycérol + trois acides gras. Une double liaison dans la chaîne crée un coude : les molécules s'empilent mal et la graisse reste liquide (huile). Sans double liaison (saturée), les chaînes droites se serrent et la graisse est solide (beurre).", svg(490, 275, s));
  })();

  // c3 — Phospholipide et bicouche
  (function () {
    let s = circ(70, 70, 22, C.bleuC, C.bleu) + line(62, 92, 62, 190, C.jaune, 4) + line(78, 92, 78, 190, C.jaune, 4);
    s += etiquette(92, 66, 120, 50, 'Tête', { b: true, c: C.bleu }) + t(124, 74, 'chargée : aime l’eau', { a: 'start', s: 13, c: C.bleu }) + t(124, 90, '(hydrophile)', { a: 'start', s: 13, c: C.bleu });
    s += etiquette(82, 150, 120, 140, 'Deux queues', { b: true, c: C.jaune }) + t(124, 164, 'grasses : fuient l’eau', { a: 'start', s: 13, c: C.jaune }) + t(124, 180, '(hydrophobes)', { a: 'start', s: 13, c: C.jaune });
    s += t(110, 225, 'UN PHOSPHOLIPIDE', { s: 13, b: true, c: C.gris });
    s += line(275, 20, 275, 250, '#e2e8f0', 1.5);
    s += rect(285, 25, 200, 40, C.bleuC, 'none', 6) + t(385, 50, 'eau (dehors)', { s: 13, c: C.bleu });
    s += rect(285, 190, 200, 36, C.bleuC, 'none', 6) + t(385, 213, 'eau (dedans)', { s: 13, c: C.bleu });
    s += bicouche(296, 476, 74, 15, { r: 6, L: 22 });
    s += line(478, 104, 478, 128, C.jaune, 1.5) + t(385, 160, '↑ cœur gras : l’eau et les ions', { s: 12, b: true, c: '#92400e' }) + t(385, 176, 'ne le traversent pas', { s: 12, b: true, c: '#92400e' });
    s += t(385, 248, 'LA BICOUCHE (membrane)', { s: 13, b: true, c: C.gris });
    fig('phospholipide', 'Du phospholipide à la membrane', "Dans l'eau, les phospholipides se rangent tout seuls en double couche : les têtes vers l'eau, les queues cachées au milieu. C'est la structure de base de toutes les membranes de nos cellules, épaisse d'environ 5 nanomètres.", svg(490, 260, s));
  })();

  // c4 — Les 4 niveaux de structure
  (function () {
    const cols = ['#f87171', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#f472b6', '#2dd4bf', '#fb923c'];
    let s = '';
    // 1. primaire
    s += t(120, 24, '1. Primaire', { b: true }) + t(120, 42, 'l’ordre des acides aminés', { s: 12, c: C.gris });
    for (let i = 0; i < 8; i++) { const x = 30 + i * 26; s += (i ? line(x - 26, 85, x, 85, C.gris, 2) : '') + circ(x, 85, 10, cols[i], '#334155', { w: 1.2 }); }
    s += t(120, 122, 'comme les lettres d’un mot', { s: 12, i: true, c: C.gris });
    // 2. secondaire : hélice + feuillet
    s += t(365, 24, '2. Secondaire', { b: true }) + t(365, 42, 'hélices et feuillets', { s: 12, c: C.gris });
    const hel = [];
    for (let th = 0; th <= 10 * Math.PI; th += 0.2) hel.push((262 + th * 2.6 + 9 * Math.cos(th)).toFixed(1) + ',' + (88 + 24 * Math.sin(th)).toFixed(1));
    s += `<polyline points="${hel.join(' ')}" fill="none" stroke="${C.violet}" stroke-width="3" stroke-linejoin="round"/>`;
    s += t(305, 130, 'hélice α', { s: 12, c: C.violet });
    s += fl(385, 62, 465, 62, C.orange, 7, { k: 16 }) + fl(465, 82, 385, 82, C.orange, 7, { k: 16 }) + fl(385, 102, 465, 102, C.orange, 7, { k: 16 });
    s += line(410, 66, 410, 78, C.teal, 1.5, { d: '2 2' }) + line(440, 66, 440, 78, C.teal, 1.5, { d: '2 2' }) + line(410, 86, 410, 98, C.teal, 1.5, { d: '2 2' }) + line(440, 86, 440, 98, C.teal, 1.5, { d: '2 2' });
    s += t(425, 130, 'feuillet β', { s: 12, c: C.orange });
    s += line(10, 140, 480, 140, '#e2e8f0', 1.5) + line(245, 10, 245, 300, '#e2e8f0', 1.5);
    // 3. tertiaire
    s += t(120, 164, '3. Tertiaire', { b: true }) + t(120, 182, 'le repliement en 3D', { s: 12, c: C.gris });
    s += path('M45 240 C 40 195, 95 190, 100 215 S 70 265, 110 260 S 160 205, 140 200 S 105 230, 150 250 S 200 250, 190 215 S 160 190, 175 200', 'none', C.violet, 4);
    s += t(120, 290, 'la forme = la fonction', { s: 12, i: true, c: C.gris });
    // 4. quaternaire : 4 sous-unités (hémoglobine)
    s += t(365, 164, '4. Quaternaire', { b: true }) + t(365, 182, 'plusieurs chaînes assemblées', { s: 12, c: C.gris });
    [[335, 215, '#fecaca', C.rouge], [395, 215, '#bfdbfe', C.bleu], [335, 262, '#bfdbfe', C.bleu], [395, 262, '#fecaca', C.rouge]].forEach(([x, y, f, c]) => { s += ell(x, y, 30, 23, f, c); });
    s += t(365, 300, 'ex. : l’hémoglobine (4 chaînes)', { s: 12, i: true, c: C.gris });
    fig('niveaux-proteine', "Les 4 niveaux d'une protéine", "La séquence (1) détermine les hélices et feuillets locaux, tenus par des liaisons H (2), qui se replient en une forme 3D précise (3). Certaines protéines associent plusieurs chaînes (4). Une seule « lettre » changée en (1) peut tout dérégler, comme dans la drépanocytose.", svg(490, 310, s));
  })();

  // c4 — Clé-serrure et ajustement induit
  (function () {
    let s = '';
    // Enzyme avec un site en creux (carré) ; substrat qui s'emboîte
    const E = (x, y) => path(`M${x} ${y + 75} V ${y} H ${x + 50} V ${y + 26} H ${x + 80} V ${y} H ${x + 130} V ${y + 75} Z`, C.tealC, C.teal, 2.5);
    s += t(120, 24, 'La bonne molécule s’emboîte', { b: true, s: 14, c: C.vert });
    s += E(55, 120) + t(120, 172, 'ENZYME', { b: true, c: C.teal, s: 13 });
    s += rect(105, 60, 30, 30, '#bbf7d0', C.vert, 3) + t(120, 52, 'substrat', { s: 12, c: C.vert });
    s += fl(120, 94, 120, 116, C.vert, 2.5, { k: 9 });
    s += t(120, 216, '→ site actif occupé :', { s: 13 }) + t(120, 232, 'la réaction a lieu', { s: 13 });
    s += line(245, 20, 245, 240, '#e2e8f0', 1.5);
    s += t(370, 24, 'Une autre forme ne rentre pas', { b: true, s: 14, c: C.rouge });
    s += E(305, 120) + t(370, 172, 'ENZYME', { b: true, c: C.teal, s: 13 });
    s += circ(370, 74, 18, '#fecaca', C.rouge) + t(370, 48, 'autre molécule', { s: 12, c: C.rouge });
    s += line(355, 102, 385, 116, C.rouge, 3) + line(385, 102, 355, 116, C.rouge, 3);
    s += t(370, 216, '→ rien ne se passe :', { s: 13 }) + t(370, 232, 'l’enzyme est spécifique', { s: 13 });
    s += rect(30, 250, 430, 36, C.grisC, 'none', 8) + t(245, 273, 'En vrai, le site se resserre un peu autour du substrat (« main dans le gant »)', { s: 12.5 });
    fig('cle-serrure', 'Clé et serrure', "Le site actif d'une enzyme (ou le site d'un récepteur) a une forme et des charges précises : seules les molécules complémentaires s'y fixent. C'est la base de la spécificité des enzymes… et de l'action des médicaments.", svg(490, 298, s));
  })();

  // c4 — Dénaturation
  (function () {
    let s = path('M50 150 C 45 100, 110 95, 115 125 S 80 175, 125 170 S 175 110, 155 105 S 120 135, 165 155 S 215 155, 205 120', 'none', C.violet, 4);
    s += line(85, 128, 120, 150, C.teal, 1.5, { d: '3 3' }) + line(140, 120, 150, 150, C.teal, 1.5, { d: '3 3' });
    s += t(130, 40, 'Protéine repliée', { b: true }) + t(130, 58, '= active', { s: 13, c: C.vert, b: true });
    s += t(130, 205, 'tenue par des liaisons faibles', { s: 12, c: C.gris }) + t(130, 221, '(liaisons H, attractions…)', { s: 12, c: C.gris });
    s += fl(225, 130, 290, 130, C.orange, 3);
    s += t(257, 100, '🔥 chaleur', { s: 13 }) + t(257, 160, 'acide, alcool', { s: 12 });
    s += path('M300 140 C 320 100, 335 170, 355 130 S 380 100, 395 150 S 420 170, 430 120 S 455 110, 470 150', 'none', C.violet, 4);
    s += t(385, 40, 'Protéine dénaturée', { b: true }) + t(385, 58, '= inactive', { s: 13, c: C.rouge, b: true });
    s += t(385, 205, 'les liaisons faibles cassent,', { s: 12, c: C.gris }) + t(385, 221, 'la chaîne reste entière', { s: 12, c: C.gris });
    s += rect(40, 238, 410, 34, C.orangeC, 'none', 8) + t(245, 260, '🍳 Le blanc d’œuf qui devient blanc et dur à la cuisson', { s: 13 });
    fig('denaturation', 'La dénaturation', "La chaleur, un pH extrême ou l'alcool cassent les liaisons faibles qui tiennent la forme 3D. La séquence d'acides aminés est intacte, mais la protéine a perdu sa forme… donc sa fonction. C'est pourquoi une forte fièvre est dangereuse et pourquoi l'alcool désinfecte.", svg(490, 285, s));
  })();

  /* ============================ PARTIE 2 ============================ */

  // c5 — La cellule animale
  (function () {
    let s = ell(205, 175, 172, 145, '#f0fdfa', C.teal, { w: 4 });
    // cytosquelette
    s += path('M60 120 L 120 160 L 90 240 M 330 90 L 300 160 L 360 240 M 150 300 L 210 260 L 290 300', 'none', '#cbd5e1', 1.5);
    // noyau
    s += circ(205, 170, 62, '#e0e7ff', C.violet, { w: 3 }) + circ(222, 160, 18, '#c4b5fd', 'none');
    s += path('M175 150 q 10 -10 20 0 t 20 0 M180 190 q 10 -8 20 0 t 18 2', 'none', '#7c3aed', 1.2);
    // RE rugueux
    s += path('M120 120 q -18 50 0 100 M108 128 q -16 45 0 84 M96 138 q -12 36 0 66', 'none', C.bleu, 6, { op: 0.5 });
    for (let i = 0; i < 8; i++) s += circ(127 - Math.abs(i - 3.5) * 2.5, 128 + i * 12, 2.6, C.noir);
    // Golgi
    s += [0, 1, 2, 3].map((i) => path(`M${290 + i * 8} ${205 - i * 3} q 22 -38 44 0`, 'none', C.orange, 5)).join('');
    s += circ(345, 180, 6, C.orangeC, C.orange, { w: 1.5 }) + circ(356, 196, 5, C.orangeC, C.orange, { w: 1.5 });
    // mitochondries
    const mito = (x, y, rot) => ell(x, y, 26, 12, '#fecaca', C.rouge, { w: 2, rot }) + path(`M${x - 18} ${y} q 6 -8 9 0 t 9 0 t 9 0 t 9 0`, 'none', C.rouge, 1.3).replace('/>', ` transform="rotate(${rot} ${x} ${y})"/>`);
    s += mito(95, 270, 20) + mito(305, 105, -25) + mito(290, 270, 10);
    // lysosome, ribosomes libres, vésicule
    s += circ(150, 285, 12, '#fef08a', C.jaune) ;
    [[260, 240], [250, 255], [230, 285], [330, 235], [70, 200]].forEach(([x, y]) => { s += circ(x, y, 2.6, C.noir); });
    s += circ(358, 140, 7, C.orangeC, C.orange, { w: 1.5 });
    // étiquettes
    s = '<g transform="translate(-22 0)">' + s + '</g>';
    s += etiquette(210, 155, 366, 30, 'Noyau (ADN)', { b: true, c: C.violet });
    s += etiquette(200, 166, 366, 52, 'nucléole', { s: 12, c: C.violet });
    s += etiquette(296, 108, 366, 82, 'Mitochondrie', { b: true, c: C.rouge });
    s += t(370, 101, '(énergie, ATP)', { a: 'start', s: 12, c: C.gris });
    s += etiquette(343, 140, 366, 128, 'Vésicule', { s: 13, c: C.orange });
    s += etiquette(312, 196, 366, 170, 'Golgi', { b: true, c: C.orange });
    s += t(370, 188, '(trie, emballe,', { a: 'start', s: 12, c: C.orange }) + t(370, 203, 'expédie)', { a: 'start', s: 12, c: C.orange });
    s += etiquette(352, 238, 366, 236, 'Membrane', { b: true, c: C.teal });
    s += line(88, 140, 40, 72, C.gris, 1.2) + t(4, 30, 'Réticulum', { a: 'start', s: 14, b: true, c: C.bleu });
    s += t(4, 48, 'endoplasmique', { a: 'start', s: 13, c: C.bleu, b: true }) + t(4, 64, '+ ribosomes', { a: 'start', s: 12, c: C.gris });
    s += line(128, 297, 128, 336, C.gris, 1.2) + t(128, 352, 'Lysosome (recyclage)', { s: 13, c: C.jaune, b: true });
    s += t(330, 352, '• ribosome : fabrique les protéines', { s: 12, c: C.gris });
    // bactérie à l'échelle (≈ 10 fois plus petite)
    s += rect(400, 280, 18, 9, C.vertC, C.vert, 4, { w: 1.5 }) + t(424, 289, 'bactérie', { a: 'start', s: 12, c: C.vert }) + t(400, 306, 'à la même', { a: 'start', s: 11, c: C.gris }) + t(400, 320, 'échelle', { a: 'start', s: 11, c: C.gris });
    fig('cellule', 'Une cellule humaine et ses organites', "Taille réelle : environ 10 à 30 micromètres (un centième de millimètre). Le noyau garde l'ADN ; les ribosomes et le réticulum fabriquent les protéines ; le Golgi les trie et les expédie ; les mitochondries produisent l'énergie ; les lysosomes recyclent. Une bactérie (en bas à droite) est environ 10 fois plus petite et n'a pas de noyau.", svg(490, 365, s));
  })();

  // c6 — Les façons de traverser la membrane
  (function () {
    const yh = 110;
    let s = rect(0, 30, 490, 70, '#eff6ff', 'none', 0) + rect(0, 178, 490, 72, '#f0fdf4', 'none', 0);
    s += t(8, 50, 'DEHORS', { a: 'start', s: 12, b: true, c: C.bleu }) + t(8, 242, 'DEDANS (cytoplasme)', { a: 'start', s: 12, b: true, c: C.vert });
    s += bicouche(10, 480, yh, 14, { r: 5, L: 26, saut: [[78, 112], [178, 216], [282, 336], [388, 446]] });
    const bas = yh + 2 * 31 + 4;
    // 1. diffusion simple
    s += t(46, 16, '1. Diffusion', { s: 12.5, b: true }) ;
    s += circ(40, 70, 7, '#fca5a5', C.rouge, { w: 1.2 }) + circ(52, 70, 7, '#fca5a5', C.rouge, { w: 1.2 }) + fl(46, 82, 46, 200, C.rouge, 2, { k: 9 });
    s += t(46, 264, 'O₂, CO₂', { s: 12 }) + t(46, 279, '(petits,', { s: 11, c: C.gris }) + t(46, 292, 'non chargés)', { s: 11, c: C.gris });
    // 2. canal
    s += t(112, 34, '2. Canal', { s: 12.5, b: true });
    s += rect(82, yh - 8, 20, bas - yh + 16, '#c4b5fd', C.violet, 6, { w: 1.5 }) + rect(122, yh - 8, 20, bas - yh + 16, '#c4b5fd', C.violet, 6, { w: 1.5 });
    s += [60, 110, 150, 200].map((y) => circ(112, y, 6, '#fde68a', C.jaune, { w: 1.2 })).join('') + fl(112, 70, 112, 210, C.jaune, 1.5, { k: 8, op: 0.6 });
    s += t(112, 264, 'ions, eau', { s: 12 }) + t(112, 279, '(aquaporine)', { s: 11, c: C.gris });
    // 3. transporteur
    s += t(198, 16, '3. Transporteur', { s: 12.5, b: true });
    s += path(`M180 ${yh - 6} h 36 v ${bas - yh + 12} h -36 z M 189 ${yh - 6} v 30 h 18 v -30`, '#a7f3d0', C.teal, 1.5);
    s += hex(198, 70, 10, C.jauneC, C.jaune) + fl(198, 84, 198, 210, C.teal, 1.5, { k: 8 });
    s += t(198, 264, 'glucose', { s: 12 }) + t(198, 279, '(change de forme)', { s: 11, c: C.gris });
    // 4. pompe
    s += t(310, 34, '4. Pompe (actif)', { s: 12.5, b: true, c: C.orange });
    s += rect(285, yh - 10, 48, bas - yh + 20, '#fed7aa', C.orange, 10, { w: 2 });
    s += fl(300, bas + 8, 300, 60, C.orange, 2, { k: 9 }) + fl(320, 60, 320, bas + 30, C.violet, 2, { k: 9 });
    s += t(300, 52, '3 Na⁺', { s: 11, c: C.orange, b: true }) + t(340, 52, '2 K⁺', { s: 11, c: C.violet, b: true });
    s += circ(270, 208, 14, C.jauneC, C.jaune, { w: 1.5 }) + t(270, 212, 'ATP', { s: 10, b: true }) + fl(283, 204, 292, bas - 2, C.jaune, 1.5, { k: 7 });
    s += t(310, 264, 'contre le courant,', { s: 12 }) + t(310, 279, 'coûte de l’ATP', { s: 11, c: C.gris });
    // 5. endocytose
    s += t(425, 16, '5. Endocytose', { s: 12.5, b: true });
    s += path(`M388 ${yh} q 0 60 29 64 q 29 -4 29 -64`, 'none', C.bleu, 3);
    s += path(`M392 ${bas} q 0 32 25 34 q 25 -2 25 -34`, 'none', C.bleu, 3);
    s += circ(417, yh + 30, 10, '#fecaca', C.rouge, { w: 1.5 });
    s += circ(458, 208, 16, 'none', C.bleu, { w: 3 }) + circ(458, 208, 7, '#fecaca', C.rouge, { w: 1.2 });
    s += t(430, 264, 'gros colis', { s: 12 }) + t(430, 279, 'emballés', { s: 11, c: C.gris });
    fig('membrane-transports', 'Comment traverser une membrane', "La bicouche laisse passer seules les petites molécules non chargées (1). Les ions, l'eau et le glucose ont besoin de protéines-portes : canaux (2) ou transporteurs (3), toujours dans le sens de la pente (du plus concentré au moins concentré). Pour remonter la pente, il faut une pompe qui consomme de l'ATP (4). Les gros objets entrent dans une bulle de membrane (5).", svg(490, 300, s));
  })();

  // c6 — Osmose sur des globules rouges
  (function () {
    let s = '';
    const pan = (x, titre, sous, c) => rect(x, 30, 150, 170, c, 'none', 10) + t(x + 75, 22, titre, { b: true, s: 14 }) + t(x + 75, 222, sous, { s: 12 });
    s += pan(8, 'Eau pure', '', '#eff6ff') + pan(170, 'Sérum physiologique', '', '#f0fdf4') + pan(332, 'Eau très salée', '', '#fff7ed');
    // gonflé / éclaté
    s += circ(83, 115, 52, '#fecaca', C.rouge, { w: 2.5 }) + path('M100 70 l 6 -10 l 4 12', 'none', C.rouge, 2);
    for (let a = 0; a < 360; a += 60) { const r = a * Math.PI / 180; s += fl(83 + 78 * Math.cos(r), 115 + 78 * Math.sin(r), 83 + 58 * Math.cos(r), 115 + 58 * Math.sin(r), C.bleu, 2, { k: 8 }); }
    s += t(83, 238, 'l’eau ENTRE :', { s: 12, b: true, c: C.bleu }) + t(83, 254, 'la cellule gonfle et éclate', { s: 12 });
    // normal (disque biconcave vu de face)
    s += ell(245, 115, 50, 44, '#fecaca', C.rouge, { w: 2.5 }) + ell(245, 115, 22, 18, '#fca5a5', 'none');
    s += fl(305, 95, 290, 95, C.bleu, 2, { k: 8 }) + fl(290, 135, 305, 135, C.bleu, 2, { k: 8 });
    s += t(245, 238, 'autant d’eau entre que sort', { s: 12, b: true, c: C.vert }) + t(245, 254, '(0,9 % de sel = comme le sang)', { s: 12 });
    // ratatiné (crénelé)
    let d = '';
    for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * Math.PI, r = 30 + (i % 2 ? 6 : 0); d += (i ? 'L' : 'M') + (407 + r * Math.cos(a)).toFixed(1) + ' ' + (115 + r * Math.sin(a)).toFixed(1) + ' '; }
    s += path(d + 'Z', '#fecaca', C.rouge, 2.5);
    for (let a = 30; a < 360; a += 90) { const r = a * Math.PI / 180; s += fl(407 + 44 * Math.cos(r), 115 + 44 * Math.sin(r), 407 + 68 * Math.cos(r), 115 + 68 * Math.sin(r), C.bleu, 2, { k: 8 }); }
    s += t(407, 238, 'l’eau SORT :', { s: 12, b: true, c: C.orange }) + t(407, 254, 'la cellule se ratatine', { s: 12 });
    fig('osmose', "L'osmose : l'eau suit le sel", "La membrane laisse passer l'eau mais pas le sel. L'eau se déplace toujours vers le côté le plus concentré en particules dissoutes. C'est pourquoi les perfusions sont salées à 0,9 % et pourquoi la salade « rend son eau » quand on la sale.", svg(490, 268, s));
  })();

  // c7 — Énergie d'activation
  (function () {
    const X0 = 60, Y0 = 250;
    let s = fl(X0, Y0, X0, 25, C.noir, 2) + fl(X0, Y0, 465, Y0, C.noir, 2);
    s += t(X0 - 8, 22, 'Énergie', { a: 'start', s: 13, b: true }) + t(460, Y0 + 22, 'déroulement de la réaction →', { a: 'end', s: 12 });
    s += path(`M${X0 + 10} 150 C 150 150, 180 40, 240 40 S 330 200, 450 205`, 'none', C.gris, 3, { d: '7 5' });
    s += path(`M${X0 + 10} 150 C 150 150, 190 105, 240 105 S 320 200, 450 205`, 'none', C.teal, 3.5);
    s += t(X0 + 10, 140, 'Réactifs', { a: 'start', s: 13, b: true }) + t(452, 228, 'Produits', { a: 'end', s: 13, b: true });
    s += fl(160, 150, 160, 44, C.gris, 1.8, { double: true, k: 8 });
    s += line(330, 52, 365, 52, C.gris, 3, { d: '7 5' }) + t(372, 57, 'sans enzyme', { a: 'start', s: 13, c: C.gris });
    s += line(330, 76, 365, 76, C.teal, 3.5) + t(372, 81, 'avec enzyme', { a: 'start', s: 13, c: C.teal, b: true });
    s += line(X0 + 10, 150, 330, 150, '#cbd5e1', 1, { d: '3 3' });
    s += fl(290, 150, 290, 108, C.teal, 2, { double: true, k: 8 });
    s += t(240, 30, 'barrière haute : réaction très lente', { s: 12, c: C.gris });
    s += line(395, 150, 395, 204, C.orange, 1.5) + t(402, 150, 'énergie libérée', { a: 'start', s: 11, c: C.orange });
    fig('energie-activation', "L'enzyme abaisse la barrière", "Pour réagir, les molécules doivent franchir une « bosse » d'énergie (l'énergie d'activation). L'enzyme offre un chemin plus facile : la bosse est plus basse, la réaction va des millions de fois plus vite. Le point de départ et d'arrivée, eux, ne changent pas.", svg(490, 280, s));
  })();

  // c7 — Le cycle d'une enzyme
  (function () {
    const E = (x, y) => path(`M${x - 40} ${y + 50} V ${y} H ${x - 14} V ${y + 20} H ${x + 14} V ${y} H ${x + 40} V ${y + 50} Z`, C.tealC, C.teal, 2.5);
    let s = '';
    const xs = [65, 190, 315, 430];
    s += E(xs[0], 130) + rect(xs[0] - 14, 70, 14, 22, '#bbf7d0', C.vert, 3, { w: 1.5 }) + rect(xs[0], 70, 14, 22, '#bfdbfe', C.bleu, 3, { w: 1.5 });
    s += t(xs[0], 40, '1. Le substrat', { s: 13, b: true }) + t(xs[0], 56, 'arrive', { s: 13, b: true });
    s += E(xs[1], 130) + rect(xs[1] - 14, 130, 14, 20, '#bbf7d0', C.vert, 3, { w: 1.5 }) + rect(xs[1], 130, 14, 20, '#bfdbfe', C.bleu, 3, { w: 1.5 });
    s += t(xs[1], 40, '2. Il se fixe', { s: 13, b: true }) + t(xs[1], 56, 'au site actif', { s: 13, b: true });
    s += E(xs[2], 130) + rect(xs[2] - 14, 130, 13, 20, '#bbf7d0', C.vert, 3, { w: 1.5 }) + rect(xs[2] + 1, 130, 13, 20, '#bfdbfe', C.bleu, 3, { w: 1.5 }) + t(xs[2], 118, '⚡', { s: 18 });
    s += t(xs[2], 40, '3. La liaison', { s: 13, b: true }) + t(xs[2], 56, 'est coupée', { s: 13, b: true });
    s += E(xs[3], 130) + rect(xs[3] - 38, 82, 14, 20, '#bbf7d0', C.vert, 3, { w: 1.5 }) + rect(xs[3] + 22, 76, 14, 20, '#bfdbfe', C.bleu, 3, { w: 1.5 });
    s += t(xs[3], 40, '4. Produits', { s: 13, b: true }) + t(xs[3], 56, 'libérés', { s: 13, b: true });
    for (let i = 0; i < 3; i++) s += fl(xs[i] + 46, 155, xs[i + 1] - 46, 155, C.noir, 2, { k: 9 });
    s += courbe(xs[3], 190, 250, 232, xs[0], 190, C.teal, 2.5);
    s += t(250, 248, 'l’enzyme ressort intacte et recommence', { s: 13, c: C.teal, b: true }) + t(250, 266, '(jusqu’à des milliers de fois par seconde)', { s: 12, c: C.gris });
    fig('cycle-enzyme', "Le travail d'une enzyme", "L'enzyme n'est pas consommée : elle sert encore et encore. Ici, elle coupe une molécule en deux (comme la lactase coupe le lactose en glucose + galactose), mais d'autres enzymes assemblent.", svg(490, 280, s));
  })();

  // c7 — Inhibition compétitive / non compétitive
  (function () {
    const E = (x, y, def) => def
      ? path(`M${x - 50} ${y + 60} V ${y} H ${x - 18} L ${x - 8} ${y + 18} L ${x + 8} ${y + 10} H ${x + 18} V ${y} H ${x + 50} V ${y + 60} Z`, C.tealC, C.teal, 2.5)
      : path(`M${x - 50} ${y + 60} V ${y} H ${x - 18} V ${y + 24} H ${x + 18} V ${y} H ${x + 50} V ${y + 60} Z`, C.tealC, C.teal, 2.5);
    let s = t(120, 24, 'Compétitive', { b: true, s: 15, c: C.rouge }) + t(120, 42, 'l’intrus prend la place', { s: 12, c: C.gris });
    s += E(120, 120) + rect(103, 116, 34, 28, '#fecaca', C.rouge, 4) + t(120, 136, 'I', { s: 14, b: true, c: C.rouge });
    s += rect(150, 64, 34, 24, '#bbf7d0', C.vert, 4) + t(167, 81, 'S', { s: 13, b: true }) + line(150, 92, 184, 60, C.rouge, 2.5);
    s += t(120, 212, 'ex. : les statines miment', { s: 12 }) + t(120, 228, 'le substrat d’une enzyme', { s: 12 }) + t(120, 244, 'du cholestérol', { s: 12 });
    s += line(245, 15, 245, 250, '#e2e8f0', 1.5);
    s += t(370, 24, 'Non compétitive', { b: true, s: 15, c: C.violet }) + t(370, 42, 'il se fixe ailleurs et déforme', { s: 12, c: C.gris });
    s += E(370, 120, true) + circ(420, 186, 14, '#ddd6fe', C.violet) + t(420, 191, 'I', { s: 14, b: true, c: C.violet });
    s += rect(353, 66, 34, 24, '#bbf7d0', C.vert, 4) + t(370, 83, 'S', { s: 13, b: true }) + line(353, 94, 387, 62, C.rouge, 2.5);
    s += t(370, 212, 'le site actif est déformé :', { s: 12 }) + t(370, 228, 'le substrat ne rentre plus', { s: 12 });
    s += t(245, 270, 'Irréversible : l’aspirine se fixe définitivement à son enzyme (COX)', { s: 12, c: C.gris, i: true });
    fig('inhibitions', 'Deux façons de bloquer une enzyme', "S = substrat, I = inhibiteur. Beaucoup de médicaments sont des inhibiteurs d'enzymes : statines, ibuprofène, aspirine, oméprazole (qui bloque une pompe), certains antibiotiques…", svg(490, 285, s));
  })();

  // c8 — Vue d'ensemble de la respiration cellulaire
  (function () {
    let s = rect(10, 30, 470, 260, '#f0fdfa', C.teal, 14, { w: 1.5 }) + t(20, 52, 'CELLULE (cytoplasme)', { a: 'start', s: 12, b: true, c: C.teal });
    s += hex(52, 115, 22, C.jauneC, C.jaune) + t(52, 120, '6 C', { s: 11, b: true }) + t(52, 155, 'glucose', { s: 12, b: true });
    s += fl(80, 115, 140, 115, C.noir, 2.5) + t(108, 92, '1. Glycolyse', { s: 12, b: true });
    s += circ(158, 105, 9, C.jauneC, C.jaune) + circ(158, 127, 9, C.jauneC, C.jaune) + t(158, 155, '2 pyruvates', { s: 11, c: C.gris });
    s += circ(110, 145, 13, C.orangeC, C.orange, { w: 1.5 }) + t(110, 149, '2', { s: 11, b: true }) + t(110, 172, 'ATP', { s: 11, c: C.orange, b: true });
    // mitochondrie
    s += ell(340, 160, 128, 100, '#fee2e2', C.rouge, { w: 3 });
    s += path('M230 160 q 14 -50 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0', 'none', C.rouge, 2, { op: 0.2 });
    s += t(340, 75, 'MITOCHONDRIE', { s: 12, b: true, c: C.rouge });
    s += fl(172, 115, 240, 115, C.noir, 2.5);
    s += t(300, 112, '2. Cycle de Krebs', { s: 12, b: true }) + t(300, 128, 'le carbone part en CO₂', { s: 11, c: C.gris });
    s += t(300, 205, '3. Chaîne respiratoire', { s: 12, b: true }) + t(300, 221, 'les électrons → O₂', { s: 11, c: C.gris });
    s += circ(410, 120, 13, C.orangeC, C.orange, { w: 1.5 }) + t(410, 124, '2', { s: 11, b: true });
    s += circ(410, 205, 20, C.orange, '#9a3412', { w: 1.5 }) + t(410, 202, '~30', { s: 12, b: true, c: '#fff' }) + t(410, 216, 'ATP', { s: 10, b: true, c: '#fff' });
    s += fl(320, 145, 320, 180, C.violet, 2, { k: 8 }) + t(328, 168, 'NADH', { a: 'start', s: 11, c: C.violet, b: true });
    // entrées / sorties
    s += fl(175, 250, 250, 220, C.bleu, 2, { k: 9 }) + t(120, 248, 'O₂ (respiré)', { s: 12, c: C.bleu, b: true });
    s += fl(420, 85, 450, 22, C.gris, 2, { k: 9 }) + t(444, 16, 'CO₂ (expiré)', { a: 'end', s: 12, c: C.gris, b: true });
    s += fl(390, 250, 410, 300, C.bleu, 2, { k: 9 }) + t(418, 300, 'H₂O', { a: 'start', s: 12, c: C.bleu, b: true });
    s += t(25, 318, 'Bilan : glucose + O₂ → CO₂ + H₂O + environ 30 à 32 ATP', { a: 'start', s: 13, b: true });
    fig('respiration-vue', "La respiration cellulaire d'un coup d'œil", "Le glucose est d'abord coupé en deux dans le cytoplasme (peu d'ATP). Dans la mitochondrie, ses carbones partent en CO₂ (celui que l'on expire) et ses électrons sont transmis à l'oxygène (celui que l'on respire) : c'est là que se fait presque tout l'ATP.", svg(490, 330, s));
  })();

  // c8 — Chaîne respiratoire et ATP synthase
  (function () {
    let s = rect(0, 20, 490, 75, '#fef2f2', 'none', 0) + t(8, 38, 'espace entre les 2 membranes : beaucoup de H⁺', { a: 'start', s: 12, b: true, c: C.rouge });
    s += rect(0, 150, 490, 135, '#fff7ed', 'none', 0) + t(482, 278, 'intérieur de la mitochondrie', { a: 'end', s: 12, b: true, c: C.orange });
    s += bicouche(8, 482, 100, 14, { r: 5, L: 14, saut: [[40, 110], [130, 200], [300, 390]] });
    const bas = 100 + 2 * 19 + 4;
    // complexes de la chaîne
    [[75, 'I'], [165, 'III'], ].forEach(([x, n]) => { s += rect(x - 30, 88, 60, bas - 88 + 14, '#ddd6fe', C.violet, 12) + t(x, 128, n, { b: true, s: 14, c: C.violet }); });
    s += courbe(30, 200, 75, 230, 125, 205, C.violet, 2, { k: 8 }) + t(30, 222, 'NADH', { s: 12, b: true, c: C.violet });
    s += path('M95 180 C 120 165, 140 165, 155 175', 'none', C.bleu, 2, { d: '4 3' }) + t(118, 196, 'e⁻', { s: 12, c: C.bleu, b: true });
    s += path(`M190 175 C 210 205, 220 220, 228 236`, 'none', C.bleu, 2, { d: '4 3' });
    s += t(150, 256, '½ O₂ + 2 e⁻ + 2 H⁺ → H₂O', { a: 'start', s: 12, c: C.bleu, b: true });
    s += fl(75, 160, 75, 55, C.rouge, 2.5, { k: 9 }) + fl(165, 160, 165, 55, C.rouge, 2.5, { k: 9 });
    s += t(120, 60, 'pompent', { s: 12, c: C.rouge, b: true }) + t(120, 76, 'les H⁺', { s: 12, c: C.rouge, b: true });
    [[30, 62], [215, 60], [250, 78], [285, 55], [30, 84], [220, 84]].forEach(([x, y]) => { s += circ(x, y, 9, '#fecaca', C.rouge, { w: 1.2 }) + t(x, y + 4, 'H⁺', { s: 9, b: true }); });
    // ATP synthase
    s += rect(322, 82, 46, bas - 82 + 18, '#fed7aa', C.orange, 10);
    s += circ(345, 205, 30, C.orange, '#9a3412') + path('M330 195 l 15 10 l 15 -10 M330 215 l 15 -10 l 15 10', 'none', '#fff', 2);
    s += fl(345, 50, 345, 165, C.rouge, 3, { k: 11 }) + t(372, 60, 'les H⁺', { a: 'start', s: 12, b: true, c: C.rouge }) + t(372, 76, 'redescendent', { a: 'start', s: 12, b: true, c: C.rouge });
    s += t(345, 255, 'ATP synthase', { s: 13, b: true, c: C.orange }) + t(390, 205, '⟳ tourne', { a: 'start', s: 12, c: C.orange });
    s += t(412, 238, 'ADP + P → ATP', { s: 12, b: true });
    fig('chaine-atp-synthase', 'Le barrage de la mitochondrie', "Les électrons apportés par le NADH passent de protéine en protéine jusqu'à l'oxygène. Leur énergie sert à pomper des H⁺ de l'autre côté de la membrane, comme on remplit un barrage. En redescendant par l'ATP synthase, les H⁺ la font tourner comme une turbine, et elle fabrique l'ATP. Le cyanure bloque cette chaîne : plus d'ATP, la mort en quelques minutes.", svg(490, 290, s));
  })();
})();
