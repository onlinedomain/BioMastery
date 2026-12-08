// Schémas illustrés (SVG dessinés à la main) — Parties 5 et 6 + quelques fiches molécules.
// Outils : window.SVGK (schemas-1.js).
(function () {
  'use strict';
  const { C, svg, t, circ, ell, rect, line, path, poly, fl, courbe, hex, zig, eau, phospho, etiquette, fig } = window.SVGK;
  // Courbe lisse passant par des points (Catmull-Rom → Bézier)
  function lisse(pts) {
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }
  const globule = (x, y, r = 9) => circ(x, y, r, '#f87171', '#b91c1c', { w: 1.2 }) + circ(x, y, r * 0.45, '#fca5a5', 'none');

  /* ============================ PARTIE 5 ============================ */

  // c16 — Le voyage d'un repas
  (function () {
    const etapes = [
      ['👄', 'Bouche', 'pH ≈ 7', 'mâcher + salive : l’amylase', 'commence à couper l’amidon', 'quelques secondes', C.rose, C.roseC],
      ['🫙', 'Estomac', 'pH 1,5 à 2', 'acide + pepsine : les protéines', 'sont coupées, les microbes tués', '2 à 4 heures', C.rouge, C.rougeC],
      ['🧪', 'Intestin grêle', 'pH 7 à 8', 'bile + enzymes du pancréas :', 'tout est découpé, puis absorbé', '3 à 5 h · 6 m', C.orange, C.orangeC],
      ['🦠', 'Côlon', 'pH 6 à 7', 'l’eau est récupérée, le microbiote', 'fermente les fibres', '1 à 2 jours', C.vert, C.vertC]
    ];
    let s = line(38, 40, 38, 330, '#fbcfe8', 14);
    etapes.forEach(([em, nom, ph, l1, l2, duree, c, f], i) => {
      const y = 46 + i * 84;
      s += circ(38, y + 16, 22, f, c, { w: 2.5 }) + t(38, y + 23, em, { s: 18 });
      s += t(72, y + 10, nom, { a: 'start', s: 15, b: true, c });
      s += rect(398, y - 6, 80, 22, f, 'none', 11) + t(438, y + 10, ph, { s: 12, b: true, c });
      s += t(72, y + 32, l1, { a: 'start', s: 13 }) + t(72, y + 49, l2, { a: 'start', s: 13 });
      s += t(478, y + 34, duree, { a: 'end', s: 11, c: C.gris, i: true });
      if (i < 3) s += fl(38, y + 42, 38, y + 74, '#db2777', 2.5, { k: 8 });
    });
    fig('tube-digestif', "Le voyage d'un repas", "La digestion est un découpage progressif : de grosses molécules (amidon, protéines, graisses) sont coupées en petites briques (glucose, acides aminés, acides gras) assez petites pour traverser la paroi de l'intestin. Chaque étape a son pH et ses enzymes.", svg(490, 360, s));
  })();

  // c16 — Les villosités
  (function () {
    let s = '';
    // 1. plis
    s += path('M15 150 Q 30 80 45 150 Q 60 80 75 150 Q 90 80 105 150 Q 120 80 135 150', C.roseC, C.rose, 2.5);
    s += t(75, 190, 'Plis', { s: 14, b: true }) + t(75, 207, '× 3', { s: 13, c: C.rose, b: true });
    s += fl(145, 120, 175, 120, C.noir, 2, { k: 8 });
    // 2. villosité
    s += path('M210 175 V 80 Q 210 50 240 50 Q 270 50 270 80 V 175', '#fce7f3', C.rose, 2.5);
    s += path('M228 175 V 85 Q 228 68 240 68 Q 252 68 252 85 V 175', 'none', C.rouge, 2) + path('M234 175 V 90 Q 240 80 246 90 V 175', 'none', C.bleu, 2);
    s += line(240, 175, 240, 100, '#fde68a', 3);
    s += t(240, 200, 'Villosité', { s: 14, b: true }) + t(240, 217, '× 10', { s: 13, c: C.rose, b: true }) + t(240, 233, 'vaisseaux sanguins', { s: 11, c: C.gris }) + t(240, 247, 'et lymphatiques', { s: 11, c: C.gris });
    s += fl(285, 120, 315, 120, C.noir, 2, { k: 8 });
    // 3. microvillosités
    s += rect(330, 95, 140, 80, '#fce7f3', C.rose, 6, { w: 2 });
    for (let i = 0; i < 14; i++) s += rect(334 + i * 10, 60, 6, 38, '#fbcfe8', C.rose, 3, { w: 1.2 });
    s += t(400, 140, 'une cellule', { s: 12, c: C.gris });
    s += t(400, 200, 'Microvillosités', { s: 14, b: true }) + t(400, 217, '× 20', { s: 13, c: C.rose, b: true }) + t(400, 233, '(la « bordure en brosse »)', { s: 11, c: C.gris });
    s += rect(30, 262, 430, 46, C.roseC, 'none', 8);
    s += t(245, 282, 'Surface totale ≈ 30 m² : celle d’un petit studio', { s: 14, b: true, c: '#9d174d' });
    s += t(245, 300, 'dans un tube de 2,5 cm de diamètre', { s: 12 });
    fig('villosites', "L'intestin, une immense surface repliée", "Pour absorber vite, l'intestin grêle multiplie sa surface par des replis emboîtés : des plis, couverts de villosités en forme de doigts, elles-mêmes couvertes de cellules hérissées de microvillosités. Les nutriments passent dans les vaisseaux de chaque villosité.", svg(490, 318, s));
  })();

  // c16 — La bile émulsionne les graisses
  (function () {
    let s = circ(85, 115, 62, '#fef08a', C.jaune, { w: 2.5 }) + t(85, 112, 'grosse goutte', { s: 13, b: true, c: '#854d0e' }) + t(85, 128, 'de graisse', { s: 13, b: true, c: '#854d0e' });
    s += t(85, 205, 'la lipase ne peut agir', { s: 12 }) + t(85, 220, 'qu’en surface : lent', { s: 12 });
    s += fl(160, 115, 215, 115, C.vert, 3) + t(188, 98, 'bile', { s: 13, b: true, c: C.vert });
    const goutte = (x, y, r) => {
      let o = circ(x, y, r, '#fef08a', C.jaune, { w: 1.5 });
      const n = Math.round(r / 2.5);
      for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; o += line(x + r * Math.cos(a), y + r * Math.sin(a), x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), C.vert, 1.5) + circ(x + (r + 9) * Math.cos(a), y + (r + 9) * Math.sin(a), 3, C.vertC, C.vert, { w: 1 }); }
      return o;
    };
    [[260, 70, 16], [320, 90, 20], [270, 140, 18], [340, 160, 14], [390, 110, 18], [430, 60, 14], [440, 165, 16]].forEach(([x, y, r]) => { s += goutte(x, y, r); });
    s += ell(395, 72, 10, 7, '#fecaca', C.rouge, { w: 1.5 }) + ell(300, 120, 10, 7, '#fecaca', C.rouge, { w: 1.5 });
    s += t(355, 210, 'beaucoup de petites gouttes :', { s: 12 }) + t(355, 225, 'énorme surface, digestion rapide', { s: 12 });
    s += circ(30, 254, 3, C.vertC, C.vert, { w: 1 }) + line(33, 254, 42, 254, C.vert, 1.5) + t(48, 258, 'sel biliaire (une tête qui aime l’eau, une partie grasse)', { a: 'start', s: 12 });
    s += ell(34, 276, 10, 7, '#fecaca', C.rouge, { w: 1.5 }) + t(48, 280, 'lipase (l’enzyme qui coupe les graisses)', { a: 'start', s: 12 });
    fig('bile-emulsion', 'La bile, un détergent naturel', "Les graisses ne se mélangent pas à l'eau. Les sels biliaires (fabriqués par le foie, stockés dans la vésicule) s'installent à leur surface et les fragmentent en minuscules gouttelettes, exactement comme le liquide vaisselle sur une poêle grasse. La lipase du pancréas a alors une surface énorme où travailler.", svg(490, 292, s));
  })();

  // c17 — L'hémoglobine
  (function () {
    let s = '';
    [[70, 80, '#fecaca', C.rouge], [140, 80, '#fee2e2', C.rose], [70, 150, '#fee2e2', C.rose], [140, 150, '#fecaca', C.rouge]].forEach(([x, y, f, c]) => {
      s += ell(x, y, 36, 31, f, c, { w: 2 }) + poly([[x, y - 10], [x + 10, y], [x, y + 10], [x - 10, y]], '#fbbf24', '#b45309', 1.5) + t(x, y + 4, 'Fe', { s: 9, b: true });
      s += circ(x + 14, y - 18, 7, '#bfdbfe', C.bleu, { w: 1.2 }) + circ(x + 24, y - 24, 7, '#bfdbfe', C.bleu, { w: 1.2 });
    });
    s += t(105, 205, '4 chaînes, 4 hèmes (avec du fer)', { s: 12, b: true }) + t(105, 221, '→ 4 O₂ par hémoglobine', { s: 12, c: C.bleu });
    s += circ(220, 40, 7, '#bfdbfe', C.bleu, { w: 1.2 }) + circ(230, 34, 7, '#bfdbfe', C.bleu, { w: 1.2 }) + t(242, 42, '= O₂', { a: 'start', s: 12, c: C.bleu, b: true });
    s += line(280, 20, 280, 240, '#e2e8f0', 1.5);
    s += rect(300, 30, 180, 56, '#dbeafe', 'none', 10) + t(390, 52, '🫁 Poumons', { s: 14, b: true }) + t(390, 72, 'beaucoup d’O₂ → se charge', { s: 12 });
    s += fl(375, 92, 375, 140, C.rouge, 3) + fl(405, 140, 405, 92, '#7c3aed', 3);
    s += rect(300, 146, 180, 56, '#fee2e2', 'none', 10) + t(390, 168, '💪 Muscles, organes', { s: 14, b: true }) + t(390, 188, 'peu d’O₂, acide → libère', { s: 12 });
    s += rect(10, 236, 470, 42, C.orangeC, 'none', 8);
    s += t(245, 254, '⚠ Le monoxyde de carbone (CO) prend la place de l’O₂', { s: 13, b: true, c: '#9a3412' }) + t(245, 271, 'et s’y accroche environ 200 fois plus fort', { s: 12 });
    fig('hemoglobine', "L'hémoglobine, le camion à oxygène", "Chaque globule rouge contient environ 270 millions d'hémoglobines. Chacune porte 4 molécules d'O₂, accrochées au fer de ses hèmes. Elle les prend là où l'oxygène abonde (poumons) et les lâche là où il manque, d'autant plus facilement que le tissu est acide et travaille (muscles à l'effort).", svg(490, 288, s));
  })();

  // c17 — Le cœur, une double pompe
  (function () {
    const B = '#2563eb', R = '#dc2626';
    let s = '';
    s += rect(165, 20, 160, 50, '#e0f2fe', '#0284c7', 12) + t(245, 50, '🫁 Poumons', { s: 15, b: true });
    s += rect(165, 300, 160, 48, '#fef3c7', C.jaune, 12) + t(245, 322, 'Corps', { s: 15, b: true }) + t(245, 339, '(organes, muscles)', { s: 11, c: C.gris });
    // cœur : 4 cavités
    s += rect(185, 130, 58, 48, '#dbeafe', B, 8) + t(214, 159, 'OD', { s: 13, b: true, c: B });
    s += rect(185, 182, 58, 70, '#bfdbfe', B, 8) + t(214, 222, 'VD', { s: 13, b: true, c: B });
    s += rect(247, 130, 58, 48, '#fee2e2', R, 8) + t(276, 159, 'OG', { s: 13, b: true, c: R });
    s += rect(247, 182, 58, 70, '#fecaca', R, 8) + t(276, 222, 'VG', { s: 13, b: true, c: R });
    // circulation pulmonaire
    s += path('M200 210 H 140 V 45 H 165', 'none', B, 5) + fl(140, 120, 140, 90, B, 3, { k: 11 });
    s += path('M325 45 H 350 V 154 H 305', 'none', R, 5) + fl(350, 80, 350, 115, R, 3, { k: 11 });
    // grande circulation
    s += path('M290 230 H 390 V 324 H 325', 'none', R, 5) + fl(390, 260, 390, 295, R, 3, { k: 11 });
    s += path('M165 324 H 95 V 154 H 185', 'none', B, 5) + fl(95, 290, 95, 255, B, 3, { k: 11 });
    s += t(130, 30, 'artère pulmonaire', { s: 11, c: B, a: 'end' }).replace('x="130"', 'x="135"');
    s += t(400, 32, 'veines', { s: 11, c: R, a: 'middle' }) + t(400, 45, 'pulmonaires', { s: 11, c: R });
    s += t(440, 240, 'aorte', { s: 12, c: R, b: true }) + t(440, 256, '(sang riche', { s: 11, c: R }) + t(440, 269, 'en O₂)', { s: 11, c: R });
    s += t(48, 200, 'veines', { s: 12, c: B, b: true }) + t(48, 216, 'caves', { s: 12, c: B, b: true }) + t(48, 232, '(sang pauvre', { s: 11, c: B }) + t(48, 245, 'en O₂)', { s: 11, c: B });
    s += t(214, 122, 'droit', { s: 12, b: true, c: B }) + t(276, 122, 'gauche', { s: 12, b: true, c: R });
    s += t(245, 100, '❤ CŒUR (vu de face)', { s: 13, b: true });
    fig('coeur-circulation', 'Le cœur : deux pompes côte à côte', "O = oreillette (elle reçoit), V = ventricule (il propulse). Le cœur droit envoie le sang pauvre en oxygène (bleu) vers les poumons ; le cœur gauche, plus musclé, propulse le sang rechargé (rouge) dans tout le corps. Attention : vu de face, le cœur droit est à gauche du dessin. En réalité, le sang n'est jamais bleu : il est rouge sombre.", svg(490, 360, s));
  })();

  // c17 — La coagulation
  (function () {
    let s = '';
    const paroi = (x0) => rect(x0, 40, 140, 34, '#fecdd3', C.rose, 4, { w: 1.5 }) + rect(x0, 150, 140, 34, '#fecdd3', C.rose, 4, { w: 1.5 });
    [8, 175, 342].forEach((x0, i) => {
      s += rect(x0, 74, 140, 76, '#fff1f2', 'none', 0) + paroi(x0);
      s += rect(x0 + 55, 150, 30, 34, '#fff', 'none', 0);
      if (i === 0) { s += globule(x0 + 70, 176) + globule(x0 + 62, 200) + globule(x0 + 82, 215); s += globule(x0 + 25, 100) + globule(x0 + 110, 120); }
      if (i === 1) {
        s += globule(x0 + 25, 100) + globule(x0 + 110, 115);
        [[60, 150], [72, 160], [84, 150], [66, 170], [78, 175], [60, 140], [86, 140]].forEach(([dx, dy]) => { s += ell(x0 + dx, dy, 8, 5, '#ddd6fe', C.violet, { w: 1.2 }); });
      }
      if (i === 2) {
        s += globule(x0 + 25, 100) + globule(x0 + 110, 115);
        [[60, 150], [72, 160], [84, 150], [66, 170], [78, 175]].forEach(([dx, dy]) => { s += ell(x0 + dx, dy, 8, 5, '#ddd6fe', C.violet, { w: 1.2 }); });
        s += globule(x0 + 70, 145, 7) + globule(x0 + 58, 165, 7);
        for (let k = 0; k < 7; k++) s += line(x0 + 45 + k * 7, 130, x0 + 95 - k * 6, 190, C.jaune, 1.8);
        for (let k = 0; k < 5; k++) s += line(x0 + 40, 140 + k * 11, x0 + 100, 135 + k * 12, C.jaune, 1.8);
      }
    });
    s += t(78, 24, '1. La paroi se déchire', { s: 13, b: true }) + t(245, 24, '2. Les plaquettes', { s: 13, b: true }) + t(412, 24, '3. Le filet de fibrine', { s: 13, b: true });
    s += t(78, 245, 'le sang s’échappe', { s: 12 }) + t(245, 222, 's’agglutinent :', { s: 12 }) + t(245, 237, 'un premier bouchon', { s: 12 }) + t(412, 222, 'des fibres collantes', { s: 12 }) + t(412, 237, 'solidifient : le caillot', { s: 12 });
    s += fl(150, 112, 172, 112, C.noir, 2, { k: 8 }) + fl(317, 112, 339, 112, C.noir, 2, { k: 8 });
    s += rect(10, 254, 470, 30, C.grisC, 'none', 8) + t(245, 274, 'L’aspirine freine l’étape 2 ; les anticoagulants freinent l’étape 3', { s: 12.5 });
    fig('coagulation', 'Comment le sang coagule', "En quelques secondes, les plaquettes s'accrochent à la brèche et forment un bouchon fragile. Puis une cascade de protéines du sang transforme le fibrinogène en fibrine : un filet qui emprisonne les globules et solidifie le caillot. Ce même mécanisme, mal placé dans une artère, provoque infarctus et AVC.", svg(490, 292, s));
  })();

  // c18 — L'anticorps
  (function () {
    let s = '';
    const Y = (x, y, sc = 1) => {
      let o = `<g transform="translate(${x} ${y}) scale(${sc})">`;
      o += line(-5, 0, -5, 70, '#1d4ed8', 9) + line(5, 0, 5, 70, '#1d4ed8', 9);
      o += line(-5, 0, -48, -50, '#1d4ed8', 9) + line(5, 0, 48, -50, '#1d4ed8', 9);
      o += line(-20, -2, -56, -38, '#93c5fd', 8) + line(20, -2, 56, -38, '#93c5fd', 8);
      o += circ(-56, -54, 8, C.orange, 'none') + circ(56, -54, 8, C.orange, 'none');
      return o + '</g>';
    };
    s += Y(125, 125, 1.1);
    s += poly([[40, 44], [58, 36], [66, 54], [48, 62]], '#fecaca', C.rouge, 2) + poly([[192, 36], [210, 44], [202, 62], [184, 54]], '#fecaca', C.rouge, 2);
    s += line(62, 70, 34, 112, C.gris, 1.2) + t(4, 126, 'Pointes variables', { a: 'start', s: 11.5, b: true, c: C.orange });
    s += t(4, 141, 'uniques à chaque', { a: 'start', s: 11, c: C.gris }) + t(4, 155, 'anticorps', { a: 'start', s: 11, c: C.gris });
    s += t(125, 24, 'antigène', { s: 12, c: C.rouge, b: true }) + t(125, 39, '(morceau de microbe)', { s: 11, c: C.gris }) + line(88, 32, 64, 42, C.rouge, 1.2) + line(162, 32, 186, 42, C.rouge, 1.2);
    s += etiquette(131, 190, 150, 228, 'Pied : appelle', { s: 12, c: '#1d4ed8', b: true }) + t(154, 249, 'les renforts', { a: 'start', s: 12, c: '#1d4ed8', b: true });
    s += line(270, 10, 270, 270, '#e2e8f0', 1.5);
    s += t(378, 28, 'Ce que font les anticorps', { s: 13, b: true });
    // neutraliser
    s += circ(305, 72, 16, '#fecaca', C.rouge) + [0, 90, 180, 270].map((a) => { const r = a * Math.PI / 180; return line(305 + 16 * Math.cos(r), 72 + 16 * Math.sin(r), 305 + 30 * Math.cos(r), 72 + 30 * Math.sin(r), '#1d4ed8', 3); }).join('');
    s += t(342, 68, 'neutraliser :', { a: 'start', s: 12, b: true }) + t(342, 83, 'le virus ne peut', { a: 'start', s: 11 }) + t(342, 97, 'plus entrer', { a: 'start', s: 11 });
    // agglutiner
    s += circ(296, 140, 10, '#fecaca', C.rouge) + circ(318, 160, 10, '#fecaca', C.rouge) + circ(296, 178, 10, '#fecaca', C.rouge) + line(300, 148, 312, 154, '#1d4ed8', 3) + line(310, 166, 302, 172, '#1d4ed8', 3);
    s += t(342, 152, 'agglutiner :', { a: 'start', s: 12, b: true }) + t(342, 167, 'les microbes forment', { a: 'start', s: 11 }) + t(342, 181, 'des amas', { a: 'start', s: 11 });
    // signaler
    s += circ(305, 232, 22, '#ddd6fe', C.violet) + circ(312, 228, 8, '#fecaca', C.rouge) + line(318, 222, 326, 212, '#1d4ed8', 3);
    s += t(342, 228, 'signaler :', { a: 'start', s: 12, b: true }) + t(342, 243, 'les globules blancs', { a: 'start', s: 11 }) + t(342, 257, 'dévorent ce qui est marqué', { a: 'start', s: 11 });
    fig('anticorps', "L'anticorps, un Y sur mesure", "Un anticorps est une protéine en forme de Y fabriquée par un lymphocyte B. Ses deux pointes ont une forme unique qui épouse un antigène précis. Il ne tue pas lui-même : il bloque, regroupe et marque les microbes pour que d'autres cellules les détruisent. Les tests de grossesse et certains médicaments utilisent aussi des anticorps.", svg(490, 280, s));
  })();

  // c18 — Réponse primaire et secondaire
  (function () {
    const X0 = 50, Y0 = 240;
    let s = fl(X0, Y0, X0, 30, C.noir, 2) + fl(X0, Y0, 470, Y0, C.noir, 2);
    s += t(X0 - 4, 22, 'Quantité d’anticorps', { a: 'start', s: 12, b: true }) + t(468, Y0 - 8, 'temps →', { a: 'end', s: 12 });
    s += path(lisse([[X0, Y0 - 2], [90, Y0 - 3], [120, Y0 - 12], [145, Y0 - 45], [165, Y0 - 52], [195, Y0 - 30], [240, Y0 - 12], [275, Y0 - 10]]), 'none', C.bleu, 3.5);
    s += path(lisse([[275, Y0 - 10], [290, Y0 - 14], [305, Y0 - 120], [325, Y0 - 185], [350, Y0 - 175], [390, Y0 - 130], [440, Y0 - 95], [465, Y0 - 88]]), 'none', C.violet, 3.5);
    s += fl(90, 70, 90, Y0 - 6, C.rouge, 2, { k: 8 }) + t(90, 48, '1ʳᵉ rencontre', { s: 12, b: true, c: C.rouge }) + t(90, 62, '(ou vaccin)', { s: 11, c: C.gris });
    s += fl(278, 70, 278, Y0 - 16, C.rouge, 2, { k: 8 }) + t(278, 48, '2ᵉ rencontre', { s: 12, b: true, c: C.rouge });
    s += t(165, 140, 'lente (1 à 2 semaines),', { s: 12, c: C.bleu }) + t(165, 155, 'faible', { s: 12, c: C.bleu });
    s += t(400, 190, 'rapide, forte, durable', { s: 12, c: C.violet, b: true }) + t(400, 205, 'grâce aux cellules mémoire', { s: 12, c: C.violet });
    s += t(160, 264, 'réponse primaire', { s: 12, b: true, c: C.bleu }) + t(370, 264, 'réponse secondaire', { s: 12, b: true, c: C.violet });
    fig('reponse-primaire-secondaire', 'La mémoire immunitaire', "À la première rencontre avec un microbe, il faut du temps pour sélectionner et multiplier les bons lymphocytes : on a souvent le temps d'être malade. À la deuxième, les cellules mémoire réagissent tout de suite et bien plus fort : on ne s'aperçoit souvent de rien. Un vaccin provoque la première rencontre sans la maladie.", svg(490, 275, s));
  })();

  // c19 — Que deviennent les fibres ?
  (function () {
    let s = '';
    s += rect(10, 30, 120, 70, C.vertC, C.vert, 10) + t(70, 58, '🥦 Fibres', { s: 14, b: true }) + t(70, 78, '(non digérées)', { s: 11, c: C.gris });
    s += fl(132, 65, 168, 65, C.noir, 2.5);
    s += rect(172, 20, 150, 92, '#fef3c7', C.jaune, 10) + t(247, 42, 'Bactéries du côlon', { s: 13, b: true });
    [[200, 70], [230, 85], [260, 66], [290, 84], [215, 96], [300, 60]].forEach(([x, y], i) => { s += ell(x, y, 10, 5.5, i % 2 ? '#86efac' : '#fdba74', i % 2 ? C.vert : C.orange, { w: 1.2, rot: i * 30 }); });
    s += t(247, 128, 'elles FERMENTENT', { s: 12, b: true, c: '#92400e' });
    s += fl(324, 65, 360, 65, C.noir, 2.5);
    s += rect(362, 18, 118, 96, '#ede9fe', C.violet, 10) + t(421, 40, 'Acides gras', { s: 13, b: true, c: C.violet }) + t(421, 56, 'à chaîne courte', { s: 12, c: C.violet }) + t(421, 78, 'butyrate,', { s: 12 }) + t(421, 93, 'propionate,', { s: 12 }) + t(421, 108, 'acétate', { s: 12 });
    s += t(470, 140, '+ des gaz', { a: 'end', s: 11, c: C.gris, i: true });
    const effets = [['🧱', 'Nourrissent les cellules du côlon', '(le butyrate est leur carburant préféré)'], ['🛡', 'Renforcent la barrière intestinale', 'et calment l’inflammation'], ['🧠', 'Envoient des signaux au corps', 'satiété, sucre dans le sang, cerveau…']];
    effets.forEach(([em, a, b], i) => {
      const y = 166 + i * 46;
      s += t(26, y + 6, em, { s: 18 }) + t(50, y, a, { a: 'start', s: 13, b: true }) + t(50, y + 16, b, { a: 'start', s: 12, c: C.gris });
    });
    s += courbe(421, 118, 400, 160, 330, 168, C.violet, 2, { k: 8 });
    fig('fermentation-fibres', 'Ce que deviennent les fibres', "Nous ne savons pas digérer les fibres, mais les bactéries de notre côlon, si. En les fermentant, elles produisent des acides gras à chaîne courte, de petites molécules aux effets très bénéfiques. Moins de fibres = des bactéries affamées… qui se rabattent sur le mucus protecteur de l'intestin.", svg(490, 300, s));
  })();

  // c20 — Les hormones du cycle
  (function () {
    const X = (j) => 62 + (j - 1) * 15;
    let s = '';
    // bandeau des phases
    s += rect(X(1), 22, X(5.5) - X(1), 22, '#fecaca', 'none', 4) + t((X(1) + X(5.5)) / 2, 37, 'Règles', { s: 11, b: true, c: C.rouge });
    s += rect(X(5.5), 22, X(13.5) - X(5.5), 22, '#dbeafe', 'none', 4) + t((X(5.5) + X(13.5)) / 2, 37, 'Phase folliculaire', { s: 11, b: true, c: C.bleu });
    s += rect(X(13.5), 22, X(14.5) - X(13.5), 22, '#fde68a', 'none', 4);
    s += rect(X(14.5), 22, X(28) - X(14.5), 22, '#ede9fe', 'none', 4) + t((X(14.5) + X(28)) / 2, 37, 'Phase lutéale', { s: 11, b: true, c: C.violet });
    s += line(X(14), 46, X(14), 338, C.jaune, 1.5, { d: '4 4' }) + t(X(14), 16, 'ovulation', { s: 11, b: true, c: C.jaune });
    // fenêtre de fertilité
    s += rect(X(9), 50, X(14.5) - X(9), 8, '#bbf7d0', 'none', 3) + t(X(9) - 4, 57, 'fertile', { a: 'end', s: 10, c: C.vert, b: true });
    // panneau 1 : hypophyse
    const p1 = (v) => 150 - v * 0.85;
    s += t(10, 78, 'Hypophyse', { a: 'start', s: 12, b: true });
    const fsh = [[1, 40], [3, 52], [5, 50], [8, 38], [11, 28], [13, 40], [14, 55], [15, 30], [18, 20], [24, 18], [26, 24], [28, 38]];
    const lh = [[1, 18], [5, 20], [10, 24], [12, 40], [13, 100], [14, 112], [15, 40], [17, 20], [28, 16]];
    s += path(lisse(fsh.map(([j, v]) => [X(j), p1(v)])), 'none', '#0891b2', 3) + path(lisse(lh.map(([j, v]) => [X(j), p1(v)])), 'none', C.orange, 3);
    s += t(X(4), p1(56) - 4, 'FSH', { s: 12, b: true, c: '#0891b2' }) + t(X(14) + 26, p1(100), 'LH', { s: 13, b: true, c: C.orange }) + t(X(14) + 26, p1(100) + 14, '(pic)', { s: 11, c: C.orange });
    s += line(55, 156, X(28), 156, '#e2e8f0', 1.5);
    // panneau 2 : ovaire
    const p2 = (v) => 262 - v * 0.9;
    s += t(10, 176, 'Ovaire', { a: 'start', s: 12, b: true });
    const oe = [[1, 15], [5, 18], [8, 35], [11, 70], [12.5, 90], [13.5, 70], [15, 35], [18, 45], [21, 58], [24, 45], [27, 20], [28, 15]];
    const pg = [[1, 4], [13, 5], [15, 15], [18, 60], [21, 85], [24, 60], [27, 15], [28, 5]];
    s += path(lisse(oe.map(([j, v]) => [X(j), p2(v)])), 'none', C.rose, 3) + path(lisse(pg.map(([j, v]) => [X(j), p2(v)])), 'none', C.violet, 3);
    s += t(X(11) - 6, p2(90) + 4, 'œstrogènes', { a: 'end', s: 12, b: true, c: C.rose }) + t(X(21), p2(85) - 8, 'progestérone', { s: 12, b: true, c: C.violet });
    s += line(55, 268, X(28), 268, '#e2e8f0', 1.5);
    // panneau 3 : endomètre
    s += t(10, 286, 'Endomètre', { a: 'start', s: 12, b: true });
    const ep = [[1, 26], [3, 14], [5, 6], [8, 12], [14, 24], [21, 36], [26, 38], [28, 34]];
    const top = ep.map(([j, v]) => [X(j), 330 - v]);
    s += path(lisse(top) + ` L ${X(28)} 332 L ${X(1)} 332 Z`, '#fecdd3', C.rose, 2);
    for (let j = 1.5; j < 5.5; j += 1) s += circ(X(j), 336, 2.5, C.rouge);
    s += t(X(21), 322, 'épais, nourricier', { s: 11, c: '#9d174d' });
    // axe
    [1, 7, 14, 21, 28].forEach((j) => { s += t(X(j), 356, 'J' + j, { s: 11, c: C.gris }); });
    fig('cycle-hormones', 'Le cycle menstruel en un coup d’œil', "Exemple d'un cycle de 28 jours (J1 = premier jour des règles). La FSH fait grandir un follicule, qui sécrète des œstrogènes : l'endomètre s'épaissit. Le pic d'œstrogènes déclenche le pic de LH, puis l'ovulation. Le corps jaune produit ensuite la progestérone ; s'il n'y a pas de grossesse, sa chute déclenche les règles. Les hauteurs des courbes sont indicatives.", svg(490, 366, s));
  })();

  /* ============================ PARTIE 6 ============================ */

  // c21 — Les couches de la peau
  (function () {
    let s = '';
    const W = 322;
    // couche cornée
    for (let i = 0; i < 3; i++) for (let k = 0; k < 8; k++) s += rect(10 + k * 37 + (i % 2) * 18, 22 + i * 8, 34, 6, '#fde68a', '#d97706', 2, { w: 0.8 });
    // épiderme vivant
    s += rect(10, 46, W, 52, '#fef3c7', 'none', 0);
    for (let k = 0; k < 14; k++) s += rect(12 + k * 22.5, 50, 20, 18, '#fde68a', '#f59e0b', 5, { w: 0.8 }) + rect(12 + k * 22.5, 72, 20, 22, '#fcd34d', '#f59e0b', 6, { w: 0.8 });
    s += path('M60 98 q -6 -14 6 -18 l 6 -6 M66 80 l 10 -2', 'none', '#78350f', 1.5) + circ(60, 92, 5, '#78350f', 'none');
    // derme
    s += rect(10, 98, W, 150, '#fde2e4', 'none', 0);
    for (let k = 0; k < 8; k++) s += path(`M${15 + k * 36} ${130 + (k % 3) * 30} q 15 -12 30 0 t 30 0`, 'none', '#f9a8d4', 2.5);
    s += path('M15 220 C 90 200, 160 240, 328 215', 'none', C.rouge, 3) + path('M15 232 C 90 212, 160 252, 328 227', 'none', C.bleu, 3);
    // poil + glande sébacée
    s += path('M250 10 L 262 180', 'none', '#44403c', 3) + path('M245 100 Q 240 175 262 190 Q 284 175 278 100', '#fff7ed', '#a16207', 1.5) + ell(290, 150, 14, 10, '#fef08a', C.jaune, { w: 1.5 });
    // glande sudoripare
    s += path('M140 30 C 135 60, 150 90, 140 120 S 150 170, 140 200', 'none', '#0ea5e9', 2) + circ(140, 205, 10, '#bae6fd', '#0ea5e9', { w: 1.5 });
    // hypoderme
    s += rect(10, 248, W, 62, '#fef9c3', 'none', 0);
    for (let k = 0; k < 9; k++) s += circ(26 + k * 34, 262 + (k % 2) * 22, 14, '#fef08a', '#eab308', { w: 1.2 });
    // étiquettes
    const X = 338;
    s += etiquette(W, 30, X, 26, 'Couche cornée', { b: true, c: '#b45309', s: 13 }) + t(X + 4, 47, 'cellules mortes : la barrière', { a: 'start', s: 10.5, c: C.gris });
    s += etiquette(W, 72, X, 66, 'Épiderme vivant', { b: true, c: '#b45309', s: 13 }) + t(X + 4, 87, 'renouvelé en ~1 mois', { a: 'start', s: 10.5, c: C.gris }) + t(X + 4, 101, '● mélanocyte (pigment)', { a: 'start', s: 10.5, c: '#78350f' });
    s += etiquette(W, 140, X, 128, 'Derme', { b: true, c: C.rose, s: 13 }) + t(X + 4, 149, 'collagène, élastine,', { a: 'start', s: 10.5, c: C.gris }) + t(X + 4, 162, 'vaisseaux, nerfs', { a: 'start', s: 10.5, c: C.gris });
    s += etiquette(292, 150, X, 186, 'Glande sébacée', { s: 11.5, c: C.jaune, b: true });
    s += etiquette(150, 205, X, 208, 'Glande sudoripare', { s: 11.5, c: '#0284c7', b: true });
    s += etiquette(W, 280, X, 270, 'Hypoderme', { b: true, c: '#a16207', s: 13 }) + t(X + 4, 291, 'graisse : isolant, réserve', { a: 'start', s: 10.5, c: C.gris });
    fig('peau-couches', 'Les couches de la peau', "L'épiderme (environ 0,1 mm) fabrique en continu des cellules qui montent, s'aplatissent et meurent pour former la couche cornée protectrice. Le derme, plus épais, donne à la peau sa solidité et son élasticité (collagène, élastine). L'hypoderme stocke la graisse. Schéma simplifié, pas à l'échelle.", svg(490, 318, s));
  })();

  // c21 — Briques et mortier
  (function () {
    let s = '';
    const mur = (x0, abime) => {
      let o = rect(x0, 50, 210, 120, '#fde68a', 'none', 6);
      for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) {
        const x = x0 + 6 + k * 52 + (i % 2) * 26 - 13, y = 54 + i * 19;
        if (x < x0 + 2 || x + 44 > x0 + 210) continue;
        if (abime && ((i === 1 && k === 2) || (i === 3 && k === 1) || (i === 2 && k === 3))) continue;
        o += rect(x, y, 44, 14, '#fff7ed', '#d97706', 3, { w: 1.2 });
      }
      return o;
    };
    s += mur(15, false) + mur(265, true);
    s += t(120, 24, 'Peau en bonne santé', { s: 14, b: true, c: C.vert }) + t(370, 24, 'Barrière abîmée', { s: 14, b: true, c: C.rouge });
    s += t(120, 196, '« briques » = cellules mortes', { s: 12 }) + t(120, 212, '« mortier » = lipides', { s: 12, c: '#b45309', b: true }) + t(120, 227, '(céramides, cholestérol, acides gras)', { s: 11, c: C.gris });
    s += fl(414, 100, 414, 34, '#0284c7', 2.5, { k: 9 }) + fl(388, 80, 384, 34, '#0284c7', 2.5, { k: 9 });
    s += fl(318, 34, 338, 112, C.rouge, 2.5, { k: 9 });
    s += t(370, 198, '↑ l’eau s’évapore', { s: 12, c: '#0284c7', b: true }) + t(370, 214, '↓ les irritants entrent', { s: 12, c: C.rouge, b: true });
    s += t(370, 232, 'causes : savons agressifs,', { s: 11, c: C.gris }) + t(370, 246, 'froid, frottements…', { s: 11, c: C.gris });
    s += fl(120, 36, 120, 50, '#0284c7', 1.5, { k: 6 }) + line(108, 43, 132, 43, C.rouge, 2);
    fig('briques-mortier', 'La barrière « briques et mortier »', "La couche cornée ressemble à un mur : des cellules mortes aplaties (les briques) cimentées par des lipides (le mortier). Ce mur retient l'eau de la peau et bloque l'entrée des irritants. Quand le mortier manque, la peau tiraille, rougit et réagit : c'est la peau sèche ou sensibilisée.", svg(490, 258, s));
  })();

  // c21 — Jusqu'où vont les UV ?
  (function () {
    let s = rect(150, 60, 330, 36, '#fef3c7', 'none', 0) + rect(150, 96, 330, 110, '#fde2e4', 'none', 0) + rect(150, 206, 330, 40, '#fef9c3', 'none', 0);
    s += t(472, 84, 'épiderme', { a: 'end', s: 12, b: true, c: '#b45309' }) + t(472, 140, 'derme', { a: 'end', s: 12, b: true, c: C.rose }) + t(472, 158, '(collagène)', { a: 'end', s: 11, c: C.gris }) + t(472, 232, 'hypoderme', { a: 'end', s: 12, b: true, c: '#a16207' });
    s += rect(150, 16, 330, 14, '#e0f2fe', 'none', 4) + t(470, 27, 'couche d’ozone', { s: 10, c: '#0369a1', a: 'end' });
    const uv = (x, yfin, c, nom, l1, l2) => fl(x, 2, x, yfin, c, 5, { k: 14 }) + t(x + 10, 50, nom, { a: 'start', s: 13, b: true, c }) + t(x - 14, yfin - 14, l1, { a: 'end', s: 11 }) + t(x - 14, yfin, l2, { a: 'end', s: 11 });
    s += fl(200, 2, 200, 22, C.violet, 5, { k: 12 }) + t(186, 22, 'UVC', { a: 'end', s: 13, b: true, c: C.violet }) + t(186, 36, 'arrêtés', { a: 'end', s: 11 });
    s += uv(280, 92, C.orange, 'UVB', 'coups de soleil,', 'ADN abîmé');
    s += uv(380, 196, '#dc2626', 'UVA', 'vieillissement,', 'taches, ADN');
    s += t(12, 120, 'UVB', { a: 'start', s: 13, b: true, c: C.orange }) + t(12, 136, '5 % des UV', { a: 'start', s: 11 }) + t(12, 150, 'forts à midi, l’été', { a: 'start', s: 11 }) + t(12, 164, 'bloqués par le verre', { a: 'start', s: 11 });
    s += t(12, 196, 'UVA', { a: 'start', s: 13, b: true, c: '#dc2626' }) + t(12, 212, '95 % des UV', { a: 'start', s: 11 }) + t(12, 226, 'toute l’année, même', { a: 'start', s: 11 }) + t(12, 240, 'par temps couvert', { a: 'start', s: 11 });
    fig('uv-penetration', "Jusqu'où vont les UV ?", "Les UVB, énergiques, s'arrêtent surtout dans l'épiderme : ils provoquent les coups de soleil et abîment directement l'ADN. Les UVA vont plus profond, jusqu'au derme, où ils dégradent le collagène : ils sont les grands responsables du vieillissement de la peau et participent aussi aux cancers. Un bon solaire protège des deux.", svg(490, 255, s));
  })();

  // c22 — La micelle : comment le savon enlève le gras
  (function () {
    let s = '';
    const tens = (x, y, ang, L = 26) => { const a = ang * Math.PI / 180; return line(x, y, x - L * Math.cos(a), y - L * Math.sin(a), C.jaune, 2.5) + circ(x, y, 5.5, '#bfdbfe', C.bleu, { w: 1.2 }); };
    // une molécule de tensioactif
    s += tens(70, 60, 180, 50) + t(70, 40, 'tête : aime l’eau', { s: 12, c: C.bleu, b: true }) + t(128, 64, 'queue : aime le gras', { a: 'start', s: 12, c: '#92400e', b: true });
    // peau + gras
    s += rect(10, 210, 200, 30, '#fde68a', '#d97706', 4) + t(110, 230, 'peau', { s: 12, c: '#92400e' });
    s += ell(110, 198, 60, 15, '#78350f', 'none', { op: 0.6 });
    for (let k = 0; k < 7; k++) s += tens(62 + k * 16, 176 - Math.sin(k / 6 * Math.PI) * 8, -90 + (k - 3) * 12);
    s += t(110, 258, 'gras + saleté collés à la peau', { s: 12, b: true, c: '#78350f' });
    s += fl(222, 160, 262, 160, C.noir, 2.5) + t(242, 148, 'on frotte', { s: 11 });
    // micelle
    const cx = 360, cy = 140;
    s += circ(cx, cy, 70, '#e0f2fe', 'none');
    s += circ(cx, cy, 30, '#a16207', 'none', { op: 0.7 }) + t(cx, cy + 4, 'gras', { s: 12, b: true, c: '#fff' });
    for (let k = 0; k < 16; k++) { const a = k / 16 * 360, r = a * Math.PI / 180; s += tens(cx + 56 * Math.cos(r), cy + 56 * Math.sin(r), a); }
    s += t(cx, 238, 'MICELLE', { s: 14, b: true, c: C.bleu }) + t(cx, 254, 'le gras, emprisonné, part au rinçage', { s: 12 });
    fig('micelle', 'Le savon piège le gras', "Les tensioactifs (savons, SLS…) ont une tête qui aime l'eau et une queue qui aime le gras. Leurs queues plongent dans le gras, les têtes restent tournées vers l'eau : le gras est découpé en petites boules (micelles) que l'eau emporte. Problème : ils emportent aussi une partie des lipides de la peau.", svg(490, 268, s));
  })();

  // c22 — Les trois façons d'hydrater
  (function () {
    let s = '';
    const peau = (x0) => { let o = ''; for (let i = 0; i < 2; i++) for (let k = 0; k < 4; k++) o += rect(x0 + 4 + k * 36 + (i % 2) * 14 - 7, 170 + i * 16, 32, 12, '#fde68a', '#d97706', 3, { w: 1 }); return o + rect(x0, 166, 150, 36, 'none', '#d97706', 4, { w: 0.5 }); };
    const goutte = (x, y) => path(`M${x} ${y - 7} Q ${x + 6} ${y + 1} ${x} ${y + 5} Q ${x - 6} ${y + 1} ${x} ${y - 7} Z`, '#60a5fa', 'none', 0);
    const titres = [['1. Humectants', 'attirent l’eau', 'glycérine, acide', 'hyaluronique, urée'], ['2. Émollients', 'lissent, comblent', 'huiles végétales,', 'céramides'], ['3. Occlusifs', 'font un film', 'vaseline, beurre', 'de karité, diméthicone']];
    [10, 170, 330].forEach((x0, i) => {
      const [a, b, c, d] = titres[i];
      s += peau(x0) + t(x0 + 75, 22, a, { s: 14, b: true, c: C.teal }) + t(x0 + 75, 40, b, { s: 12 });
      s += t(x0 + 75, 226, c, { s: 11, c: C.gris, i: true }) + t(x0 + 75, 240, d, { s: 11, c: C.gris, i: true });
    });
    // humectants : aimants à eau
    [[40, 110], [85, 120], [125, 105]].forEach(([x, y]) => { s += circ(x, y, 9, '#ccfbf1', C.teal, { w: 1.5 }); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.6; s += goutte(x + 19 * Math.cos(a), y + 19 * Math.sin(a)); } });
    s += fl(85, 162, 85, 140, '#60a5fa', 1.5, { k: 6 });
    // émollients : huile entre les cellules
    s += path('M178 164 Q 245 150 312 164', 'none', '#eab308', 5) + t(245, 140, 'comble les fissures', { s: 11, c: '#a16207' });
    [[200, 172], [236, 172], [272, 172], [218, 188], [254, 188], [290, 188]].forEach(([x, y]) => { s += rect(x - 2, y - 3, 4, 8, '#facc15', 'none', 1); });
    // occlusifs : film
    s += rect(330, 150, 150, 12, '#94a3b8', '#475569', 4, { w: 1.5 });
    s += fl(370, 166, 370, 120, '#60a5fa', 1.5, { k: 6 }) + line(358, 132, 382, 108, C.rouge, 2) + line(358, 108, 382, 132, C.rouge, 2);
    s += fl(440, 166, 440, 120, '#60a5fa', 1.5, { k: 6 }) + line(428, 132, 452, 108, C.rouge, 2) + line(428, 108, 452, 132, C.rouge, 2);
    s += t(405, 90, 'l’eau ne s’évapore plus', { s: 11, c: '#475569' });
    fig('hydratants', "Les trois façons d'hydrater", "Une bonne crème combine souvent les trois : des humectants qui attirent et retiennent l'eau, des émollients qui comblent les espaces entre les cellules et rendent la peau douce, et des occlusifs qui forment un film limitant l'évaporation (la vaseline réduit la perte d'eau de plus de 90 %).", svg(490, 250, s));
  })();

  // c23 — Les télomères
  (function () {
    let s = '';
    const chrom = (y, cap, label, c) => rect(60, y, 260, 26, '#c4b5fd', C.violet, 8) + rect(60 - cap, y, cap, 26, '#fbbf24', '#b45309', 6) + rect(320, y, cap, 26, '#fbbf24', '#b45309', 6) + t(480, y + 18, label, { a: 'end', s: 12, c: c || C.noir });
    s += t(210, 24, 'Les télomères = les embouts protecteurs', { s: 14, b: true });
    s += chrom(46, 40, 'jeune cellule', C.vert);
    s += chrom(96, 26, 'après des divisions', C.jaune);
    s += chrom(146, 12, 'très court', C.orange);
    s += rect(60, 196, 260, 26, '#c4b5fd', C.violet, 8) + rect(60, 196, 20, 26, '#fecaca', C.rouge, 6, { d: true });
    s += t(480, 214, 'STOP : sénescence', { a: 'end', s: 12, b: true, c: C.rouge });
    s += fl(30, 60, 30, 205, C.gris, 2, { k: 8 }) ;
    s += t(245, 250, 'À chaque division, le bout de l’ADN n’est pas tout à fait recopié :', { s: 12 }) + t(245, 266, 'le télomère raccourcit.', { s: 12, b: true });
    s += t(245, 286, 'La télomérase les rallonge dans les cellules souches… et dans la plupart des cancers.', { s: 11, c: C.gris });
    fig('telomeres', 'Les télomères, une horloge cellulaire', "Les extrémités des chromosomes sont protégées par des répétitions d'ADN sans gène, les télomères, comme les embouts d'un lacet. Ils raccourcissent à chaque division. Trop courts, la cellule cesse de se diviser : elle devient sénescente.", svg(490, 296, s));
  })();

  // c23 — Radicaux libres et antioxydants
  (function () {
    let s = '';
    const mol = (x, y, r, fill, stroke, n, txt, c) => {
      let o = circ(x, y, r, fill, stroke, { w: 2 });
      for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / Math.max(n, 1) + 0.4; o += circ(x + (r + 9) * Math.cos(a), y + (r + 9) * Math.sin(a), 4, C.bleu); }
      return o + t(x, y + 5, txt, { s: 12, b: true, c });
    };
    s += t(245, 22, '1. Un radical libre a un électron célibataire : il en vole un', { s: 13, b: true });
    s += mol(70, 80, 22, '#fee2e2', C.rouge, 1, 'R•', C.rouge);
    s += mol(200, 80, 24, '#e0e7ff', C.violet, 2, 'lipide', C.violet);
    s += courbe(178, 62, 130, 30, 96, 66, C.bleu, 2, { k: 8 });
    s += fl(240, 80, 285, 80, C.noir, 2.5);
    s += mol(330, 80, 22, '#f1f5f9', C.gris, 2, 'R', C.gris) + mol(430, 80, 24, '#fee2e2', C.rouge, 1, 'lipide•', C.rouge);
    s += t(415, 128, 'devient radical à son tour', { s: 10.5, c: C.rouge }) + t(415, 142, '→ réaction en chaîne', { s: 11, c: C.rouge, b: true });
    s += line(10, 158, 480, 158, '#e2e8f0', 1.5);
    s += t(245, 182, '2. Un antioxydant donne un électron… et reste stable', { s: 13, b: true, c: C.vert });
    s += mol(70, 230, 22, '#fee2e2', C.rouge, 1, 'R•', C.rouge);
    s += mol(200, 230, 26, '#dcfce7', C.vert, 2, 'vit. C', C.vert);
    s += courbe(178, 212, 130, 180, 96, 216, C.bleu, 2, { k: 8 });
    s += fl(240, 230, 285, 230, C.noir, 2.5);
    s += mol(330, 230, 22, '#f1f5f9', C.gris, 2, 'R', C.gris) + t(330, 276, 'neutralisé', { s: 11, c: C.vert, b: true });
    s += t(430, 226, 'la chaîne', { s: 12, b: true, c: C.vert }) + t(430, 242, 's’arrête', { s: 12, b: true, c: C.vert });
    fig('radical-libre', 'Radicaux libres et antioxydants', "Un radical libre (produit par la respiration, les UV, la fumée, la pollution) porte un électron non apparié : très réactif, il arrache un électron à une molécule voisine (lipide de membrane, protéine, ADN), qui devient radical à son tour. Les antioxydants (vitamines C et E, enzymes du corps…) cèdent un électron sans devenir dangereux et stoppent la chaîne.", svg(490, 290, s));
  })();

  // c23 — La glycation
  (function () {
    let s = '';
    const fibres = (x0, ponts) => {
      let o = '';
      for (let i = 0; i < 4; i++) o += path(`M${x0} ${60 + i * 34} q 25 -8 50 0 t 50 0 t 50 0 t 50 0`, 'none', '#f472b6', 6);
      if (ponts) [[30, 60, 94], [90, 94, 128], [150, 60, 94], [60, 128, 162], [170, 128, 162], [120, 94, 128]].forEach(([dx, y1, y2]) => { o += line(x0 + dx, y1 + 3, x0 + dx + 4, y2 - 3, '#a16207', 4) + circ(x0 + dx + 2, (y1 + y2) / 2, 4, '#fbbf24', '#a16207', { w: 1 }); });
      return o;
    };
    s += fibres(15, false) + fibres(270, true);
    s += t(115, 24, 'Collagène jeune', { s: 14, b: true, c: C.rose }) + t(115, 196, 'fibres souples, glissent', { s: 12 }) + t(115, 212, 'les unes sur les autres', { s: 12 });
    s += t(370, 24, 'Collagène glyqué', { s: 14, b: true, c: '#a16207' }) + t(370, 196, 'des « ponts » de sucre (AGE)', { s: 12 }) + t(370, 212, 'soudent les fibres : rigides', { s: 12 });
    s += fl(228, 110, 260, 110, C.noir, 2.5) + t(244, 96, '🍬 sucre', { s: 11 }) + t(244, 130, '+ années', { s: 11 });
    s += rect(10, 226, 470, 46, C.orangeC, 'none', 8);
    s += t(245, 246, 'Même réaction que la croûte dorée du pain (réaction de Maillard)', { s: 12.5, b: true, c: '#9a3412' });
    s += t(245, 264, 'Accélérée par un sucre sanguin élevé (diabète), les UV et le tabac', { s: 12 });
    fig('glycation', 'La glycation : le sucre qui rigidifie', "Le glucose peut se coller spontanément aux protéines à longue durée de vie comme le collagène, puis former des ponts entre elles. Ces produits de glycation (AGE) rendent les fibres raides et jaunâtres : la peau perd sa souplesse, les artères aussi.", svg(490, 280, s));
  })();

  /* ====================== FICHES MOLÉCULES ====================== */

  // Insuline
  (function () {
    let s = t(120, 22, 'La molécule : 51 acides aminés', { s: 13, b: true });
    for (let i = 0; i < 21; i++) s += circ(20 + i * 10, 56, 5, '#a7f3d0', C.teal, { w: 1 });
    for (let i = 0; i < 30; i++) s += circ(20 + i * 7.3, 106, 3.6, '#bfdbfe', C.bleu, { w: 1 });
    s += t(232, 60, 'A', { a: 'start', s: 13, b: true, c: C.teal }) + t(240, 110, 'B', { a: 'start', s: 13, b: true, c: C.bleu });
    [[70, 102, 'S–S'], [180, 102, 'S–S']].forEach(([x, y]) => { s += line(x, 62, x, 101, C.jaune, 3); });
    s += path('M60 50 q 25 -22 50 0', 'none', C.jaune, 3);
    s += t(120, 132, '2 chaînes reliées par 3 ponts', { s: 12 }) + t(120, 147, 'disulfure (soufre–soufre)', { s: 12, c: C.jaune, b: true });
    s += line(262, 10, 262, 270, '#e2e8f0', 1.5);
    // action
    s += t(375, 16, 'Son action sur une cellule', { s: 13, b: true });
    s += rect(275, 70, 205, 8, '#fde68a', '#d97706', 3, { w: 1 });
    s += path('M300 70 v -18 h -10 v -10 M310 70 v -18 h 10 v -10', 'none', C.teal, 4) + circ(305, 34, 7, '#a7f3d0', C.teal, { w: 1.5 });
    s += t(318, 42, 'insuline', { a: 'start', s: 11, c: C.teal, b: true });
    s += fl(305, 84, 330, 120, C.violet, 2, { k: 7 }) + t(316, 150, 'signal', { s: 11, c: C.violet });
    s += circ(395, 150, 14, '#e0f2fe', '#0284c7', { w: 1.5 }) + rect(390, 140, 10, 20, '#7dd3fc', 'none', 2) + fl(395, 132, 405, 90, '#0284c7', 2, { k: 7 });
    s += rect(400, 64, 14, 20, '#7dd3fc', '#0284c7', 3, { w: 1.5 });
    s += hex(450, 44, 9, C.jauneC, C.jaune) + fl(450, 56, 450, 108, C.jaune, 2, { k: 7 });
    s += t(410, 190, 'les transporteurs de glucose', { s: 11 }) + t(410, 204, '(GLUT4) montent à la surface', { s: 11 }) + t(410, 222, '→ le glucose entre', { s: 12, b: true, c: '#92400e' });
    s += t(375, 252, 'muscles, graisse, foie', { s: 11, c: C.gris, i: true });
    fig('mol-insuline', "L'insuline", "Petite protéine fabriquée par le pancréas après un repas. Fixée sur son récepteur (un récepteur-enzyme), elle déclenche une cascade qui envoie les transporteurs de glucose à la surface des cellules : le sucre quitte le sang. Étant une protéine, elle serait digérée dans l'estomac : c'est pourquoi on l'injecte.", svg(490, 270, s));
  })();

  // Fluor
  (function () {
    let s = '';
    const cristal = (x0, F, attaque) => {
      let o = '';
      for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) {
        const x = x0 + 14 + k * 26, y = 60 + i * 26;
        const manque = attaque && ((i === 0 && k % 2 === 0) || (i === 1 && k === 2));
        if (manque) continue;
        o += hex(x, y, 11, F && (i + k) % 3 === 0 ? '#bbf7d0' : '#f8fafc', F && (i + k) % 3 === 0 ? C.vert : '#94a3b8', 1.2);
      }
      return o;
    };
    s += cristal(10, false, false) + cristal(175, false, true) + cristal(340, true, false);
    s += t(80, 26, 'Émail sain', { s: 14, b: true }) + t(80, 172, 'hydroxyapatite', { s: 12, c: C.gris }) + t(80, 187, '(calcium + phosphate)', { s: 11, c: C.gris });
    s += t(245, 26, 'Attaque acide', { s: 14, b: true, c: C.rouge }) + t(245, 172, 'les bactéries transforment', { s: 11 }) + t(245, 186, 'le sucre en acide qui', { s: 11 }) + t(245, 200, 'dissout l’émail', { s: 11 });
    [[200, 40], [230, 34], [260, 42], [290, 36]].forEach(([x, y]) => { s += t(x, y + 6, 'H⁺', { s: 10, c: C.rouge, b: true }); });
    s += t(410, 26, 'Avec le fluor', { s: 14, b: true, c: C.vert }) + t(410, 172, 'fluorapatite :', { s: 12, c: C.vert, b: true }) + t(410, 187, 'plus résistante à l’acide', { s: 11 }) + t(410, 201, 'et reminéralisation', { s: 11 });
    s += fl(150, 100, 172, 100, C.noir, 2, { k: 8 }) + fl(316, 100, 338, 100, C.noir, 2, { k: 8 });
    s += hex(40, 232, 9, '#bbf7d0', C.vert, 1.2) + t(56, 237, 'le fluor remplace un groupe OH : le cristal se dissout moins vite', { a: 'start', s: 12 });
    fig('mol-fluor', 'Le fluor et l’émail des dents', "L'émail est un cristal minéral. Après chaque prise de sucre, l'acide produit par les bactéries de la plaque le dissout un peu ; la salive le reconstruit ensuite. Le fluor du dentifrice s'intègre au cristal (fluorapatite), qui résiste mieux à l'acide, et accélère la reconstruction.", svg(490, 250, s));
  })();

  // Acide hyaluronique
  (function () {
    let s = t(245, 22, 'Une très longue chaîne de sucres… qui s’entoure d’eau', { s: 13, b: true });
    for (let i = 0; i < 12; i++) {
      const x = 30 + i * 37, y = 90 + Math.sin(i * 0.9) * 14;
      if (i) s += line(x - 37, 90 + Math.sin((i - 1) * 0.9) * 14, x, y, C.gris, 3);
      s += hex(x, y, 12, i % 2 ? C.violetC : C.jauneC, i % 2 ? C.violet : C.jaune, 1.5);
      for (let k = 0; k < 3; k++) { const a = k * 2.1 + i; s += circ(x + 24 * Math.cos(a), y + 24 * Math.sin(a), 3.5, '#93c5fd', 'none'); }
    }
    s += t(245, 150, 'chaque unité porte des charges qui attirent l’eau (●)', { s: 12, c: '#0369a1' });
    s += line(10, 168, 480, 168, '#e2e8f0', 1.5);
    s += rect(20, 180, 210, 70, C.violetC, 'none', 10) + t(125, 200, 'Grosse molécule', { s: 13, b: true, c: C.violet }) + t(125, 218, 'reste en surface :', { s: 12 }) + t(125, 234, 'film hydratant, effet repulpant', { s: 12 });
    s += rect(260, 180, 210, 70, C.jauneC, 'none', 10) + t(365, 200, 'Petite molécule', { s: 13, b: true, c: '#a16207' }) + t(365, 218, 'pénètre un peu mieux', { s: 12 }) + t(365, 234, 'dans les couches superficielles', { s: 12 });
    fig('mol-acide-hyaluronique', "L'acide hyaluronique", "Présent naturellement dans le derme et les articulations, c'est une longue chaîne de deux sucres qui alternent. Ses charges attirent une quantité d'eau énorme : il forme un gel qui donne du volume et de la souplesse. En crème, il hydrate la surface ; en injection, il comble les rides.", svg(490, 260, s));
  })();
})();
