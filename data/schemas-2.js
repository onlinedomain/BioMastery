// Schémas illustrés (SVG dessinés à la main) — Parties 3 et 4. Outils : window.SVGK (schemas-1.js).
(function () {
  'use strict';
  const { C, svg, t, circ, ell, rect, line, path, poly, fl, courbe, hex, bicouche, etiquette, fig } = window.SVGK;
  const BASE = { A: ['#bbf7d0', C.vert], T: ['#fecaca', C.rouge], G: ['#fde68a', C.jaune], C: ['#bfdbfe', C.bleu], U: ['#fbcfe8', C.rose] };
  const PAIRE = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const sinus = (x0, x1, yc, amp, periode, phase, c, w) => {
    const pts = [];
    for (let x = x0; x <= x1; x += 2) pts.push(x + ',' + (yc + amp * Math.sin((x - x0) / periode * 2 * Math.PI + phase)).toFixed(1));
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  };

  /* ============================ PARTIE 3 ============================ */

  // c9 — La double hélice
  (function () {
    const seq = ['A', 'G', 'T', 'C', 'G'];
    const yT = 62, yB = 222;
    let s = '';
    // montants (sucre-phosphate)
    s += line(28, yT, 330, yT, C.gris, 6) + line(28, yB, 330, yB, C.gris, 6);
    seq.forEach((b, i) => {
      const x = 60 + i * 62, b2 = PAIRE[b], n = (b === 'G' || b === 'C') ? 3 : 2;
      s += circ(x - 31, yT, 7, C.orangeC, C.orange, { w: 1.5 }) + circ(x - 31, yB, 7, C.orangeC, C.orange, { w: 1.5 });
      s += poly([[x - 11, yT - 9], [x + 11, yT - 9], [x + 13, yT + 6], [x, yT + 13], [x - 13, yT + 6]], '#e2e8f0', C.gris, 1.5);
      s += poly([[x - 11, yB + 9], [x + 11, yB + 9], [x + 13, yB - 6], [x, yB - 13], [x - 13, yB - 6]], '#e2e8f0', C.gris, 1.5);
      s += rect(x - 16, yT + 14, 32, 58, BASE[b][0], BASE[b][1], 5) + t(x, yT + 50, b, { b: true, s: 18 });
      s += rect(x - 16, yB - 72, 32, 58, BASE[b2][0], BASE[b2][1], 5) + t(x, yB - 36, b2, { b: true, s: 18 });
      for (let k = 0; k < n; k++) { const xx = x - (n - 1) * 6 + k * 12; s += line(xx, yT + 74, xx, yB - 74, C.teal, 2, { d: '2 2' }); }
    });
    s += circ(339, yT, 7, C.orangeC, C.orange, { w: 1.5 }) + circ(339, yB, 7, C.orangeC, C.orange, { w: 1.5 });
    s += fl(40, 30, 140, 30, C.gris, 2, { k: 9 }) + t(150, 35, "brin 1 (5'→3')", { a: 'start', s: 12, c: C.gris });
    s += fl(140, 256, 40, 256, C.gris, 2, { k: 9 }) + t(150, 261, "brin 2 (sens inverse)", { a: 'start', s: 12, c: C.gris });
    // hélice
    for (let y = 40; y <= 240; y += 20) {
      const ph = (y - 40) / 100 * Math.PI;
      s += line(425 + 36 * Math.sin(ph), y, 425 - 36 * Math.sin(ph), y, ['#86efac', '#fca5a5', '#fde68a', '#93c5fd'][(y / 20) % 4], 4);
    }
    const hl = (ph0, c) => { const pts = []; for (let y = 30; y <= 250; y += 3) pts.push((425 + 36 * Math.sin((y - 40) / 100 * Math.PI + ph0)).toFixed(1) + ',' + y); return `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`; };
    s += hl(0, C.gris) + hl(Math.PI, '#94a3b8');
    s += t(425, 272, 'vue réelle : torsadée', { s: 12, c: C.gris });
    s += rect(8, 278, 340, 54, C.grisC, 'none', 8);
    s += t(18, 298, 'A–T : 2 liaisons H · G–C : 3 liaisons H', { a: 'start', s: 13, b: true, c: C.teal });
    s += circ(24, 318, 6, C.orangeC, C.orange, { w: 1.5 }) + t(34, 323, 'phosphate', { a: 'start', s: 12 }) + poly([[115, 312], [131, 312], [133, 322], [123, 328], [113, 322]], '#e2e8f0', C.gris, 1.5) + t(140, 323, 'sucre : le « montant » de l’échelle', { a: 'start', s: 12 });
    fig('double-helice', "L'échelle de l'ADN", "Les montants sont faits d'une alternance sucre-phosphate. Les barreaux sont des paires de bases, toujours A en face de T et G en face de C, tenues par des liaisons hydrogène (pointillés). Chaque brin contient donc l'information pour reconstruire l'autre : c'est le secret de la copie de l'ADN.", svg(490, 340, s));
  })();

  // c9 — Ranger l'ADN dans le noyau
  (function () {
    let s = '';
    const xs = [42, 135, 240, 345, 438];
    // 1. double hélice
    s += sinus(18, 66, 95, 10, 24, 0, C.gris, 3) + sinus(18, 66, 95, 10, 24, Math.PI, '#94a3b8', 3);
    // 2. collier de perles
    s += path('M95 95 C 105 80, 112 110, 122 95 S 140 80, 150 95 S 168 110, 178 95', 'none', C.gris, 2);
    [108, 136, 164].forEach((x) => { s += circ(x, 95, 10, '#ddd6fe', C.violet, { w: 1.5 }) + path(`M${x - 10} 92 q 10 10 20 0`, 'none', C.gris, 2); });
    // 3. fibre
    for (let i = 0; i < 7; i++) s += circ(212 + i * 9, 95 + (i % 2 ? -9 : 9), 8, '#ddd6fe', C.violet, { w: 1.2 });
    // 4. boucles
    s += line(345, 60, 345, 130, C.noir, 3);
    for (let i = 0; i < 4; i++) { const y = 66 + i * 18; s += path(`M345 ${y} C 305 ${y - 14}, 305 ${y + 20}, 345 ${y + 8} M345 ${y} C 385 ${y - 14}, 385 ${y + 20}, 345 ${y + 8}`, 'none', C.violet, 2); }
    // 5. chromosome
    s += path('M418 58 Q 436 95 418 132 L 428 132 Q 442 95 428 58 Z', '#c4b5fd', C.violet, 2) + path('M458 58 Q 440 95 458 132 L 448 132 Q 434 95 448 58 Z', '#c4b5fd', C.violet, 2);
    for (let i = 0; i < 4; i++) s += fl(xs[i] + 38, 95, xs[i + 1] - 40, 95, C.noir, 2, { k: 8 });
    const lab = [['ADN', '2 nm'], ['« collier de', 'perles »'], ['fibre', 'enroulée'], ['boucles', ''], ['chromosome', '(division)']];
    lab.forEach(([a, b], i) => { s += t(xs[i], 160, a, { s: 13, b: true }) + t(xs[i], 176, b, { s: 12, c: C.gris }); });
    s += t(136, 38, 'histones', { s: 12, c: C.violet }) + line(136, 42, 136, 82, C.violet, 1, { d: '2 2' });
    s += rect(30, 196, 430, 50, C.violetC, 'none', 8);
    s += t(245, 216, '2 mètres d’ADN dans un noyau de 6 µm', { s: 14, b: true, c: C.violet });
    s += t(245, 236, '= 40 km de fil fin rangés dans une balle de tennis', { s: 13 });
    fig('compaction', "Comment l'ADN est rangé", "L'ADN s'enroule autour de petites bobines de protéines (les histones), puis se replie en fibres et en boucles. Il n'est condensé au maximum, sous la forme de chromosomes en X bien visibles, qu'au moment où la cellule se divise.", svg(490, 255, s));
  })();

  // c10 — De l'ADN à la protéine : vue d'ensemble
  (function () {
    let s = circ(140, 160, 118, '#ede9fe', C.violet, { w: 3 });
    s = s.replace('/>', ` stroke-dasharray="680 18 60 0"/>`);
    s += t(140, 262, 'NOYAU', { s: 13, b: true, c: C.violet });
    // ADN avec gène ouvert
    s += line(45, 150, 235, 150, C.gris, 4) + line(45, 172, 95, 172, C.gris, 4) + line(185, 172, 235, 172, C.gris, 4);
    s += path('M95 172 Q 140 205 185 172', 'none', C.gris, 4);
    s += rect(95, 140, 90, 6, '#fde68a', 'none', 2) + t(140, 132, 'un gène', { s: 12, c: C.jaune, b: true });
    s += ell(165, 180, 20, 14, '#a7f3d0', C.teal) + line(148, 186, 95, 205, C.teal, 1.2) + t(80, 220, 'ARN polymérase', { s: 11, c: C.teal, b: true });
    // ARNm qui sort
    s += path('M150 188 C 160 240, 220 240, 258 180', 'none', C.rose, 4);
    s += t(140, 82, '1. Transcription', { s: 13, b: true }) + t(140, 98, 'on copie le gène', { s: 12, c: C.gris }) + t(140, 113, 'en ARN messager', { s: 12, c: C.gris });
    // cytoplasme
    s += path('M258 180 C 290 150, 300 220, 470 210', 'none', C.rose, 4);
    s += t(300, 150, 'pore', { s: 11, c: C.gris }) + t(410, 235, 'ARNm', { s: 12, c: C.rose, b: true });
    // ribosome
    s += ell(378, 200, 34, 18, '#bfdbfe', C.bleu) + ell(378, 176, 26, 14, '#dbeafe', C.bleu);
    const chaine = [[372, 158], [366, 140], [374, 124], [388, 112], [404, 106], [420, 108]];
    const cc = ['#f87171', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#f472b6'];
    chaine.forEach(([x, y], i) => { s += circ(x, y, 7, cc[i], '#334155', { w: 1 }); });
    s += t(378, 70, '2. Traduction', { s: 13, b: true }) + t(378, 86, 'le ribosome lit l’ARNm', { s: 12, c: C.gris });
    s += t(450, 135, 'protéine', { s: 12, b: true }) + t(450, 150, 'en cours', { s: 12, c: C.gris });
    s += t(378, 266, 'ribosome', { s: 12, c: C.bleu, b: true }) + line(378, 252, 378, 220, C.bleu, 1, { d: '2 2' });
    s += t(378, 300, 'CYTOPLASME', { s: 13, b: true, c: C.teal });
    fig('transcription-traduction', "De l'ADN à la protéine", "L'ADN ne sort jamais du noyau. Le gène est d'abord recopié en ARN messager (transcription), qui sort par un pore. Dans le cytoplasme, un ribosome lit l'ARNm et assemble les acides aminés dans le bon ordre (traduction).", svg(490, 315, s));
  })();

  // c10 — Le ribosome lit les codons
  (function () {
    const codons = ['AUG', 'GCU', 'UUC', 'AAA', 'UGA'];
    let s = '';
    s += ell(232, 158, 135, 42, '#dbeafe', C.bleu, { w: 2 }) + ell(232, 98, 110, 44, '#eff6ff', C.bleu, { w: 2, op: 0.9 });
    s += t(352, 70, 'ribosome', { s: 13, b: true, c: C.bleu, a: 'start' });
    // ARNm
    s += line(20, 178, 470, 178, C.rose, 4);
    codons.forEach((c, i) => {
      const x = 70 + i * 90;
      s += rect(x - 36, 182, 72, 26, i === 4 ? '#fee2e2' : '#fce7f3', C.rose, 4, { w: 1.5 });
      s += t(x, 201, c, { s: 15, b: true, c: '#9d174d' });
    });
    s += t(478, 200, '→', { s: 18, a: 'end', c: C.rose });
    s += t(70, 230, 'Met (départ)', { s: 12, c: C.gris }) + t(160, 230, 'Ala', { s: 12, c: C.gris }) + t(250, 230, 'Phe', { s: 12, c: C.gris }) + t(340, 230, 'Lys', { s: 12, c: C.gris }) + t(430, 230, 'STOP', { s: 12, c: C.rouge, b: true });
    // ARNt 1 (sur GCU), porte la chaîne
    const arnt = (x, anti, aa, col) => rect(x - 26, 120, 52, 30, '#fef3c7', C.jaune, 6, { w: 1.5 }) + line(x, 120, x, 92, C.jaune, 3) + t(x, 141, anti, { s: 13, b: true, c: '#92400e' }) + circ(x, 82, 11, col, '#334155', { w: 1.2 }) + t(x, 86, aa, { s: 9, b: true });
    s += arnt(160, 'CGA', 'Ala', '#60a5fa');
    s += circ(140, 62, 11, '#f87171', '#334155', { w: 1.2 }) + t(140, 66, 'Met', { s: 9, b: true }) + line(149, 68, 152, 74, C.noir, 2);
    s += arnt(250, 'AAG', 'Phe', '#34d399');
    s += line(171, 80, 239, 80, C.noir, 1.5, { d: '3 3' }) + t(205, 72, 'liaison', { s: 11, c: C.gris });
    s += fl(395, 120, 300, 120, C.jaune, 2, { k: 8 }) + t(405, 114, 'l’ARNt suivant', { a: 'start', s: 12, c: '#92400e' }) + t(405, 130, 'apporte son', { a: 'start', s: 12, c: '#92400e' }) + t(405, 146, 'acide aminé', { a: 'start', s: 12, c: '#92400e' });
    s += t(20, 30, 'Chaque mot de 3 lettres (codon) = 1 acide aminé', { a: 'start', s: 14, b: true });
    s += t(245, 262, 'Les ARN de transfert (ARNt) font la traduction : leur « anticodon » s’apparie au codon', { s: 12, c: C.gris });
    fig('ribosome', 'La traduction, codon par codon', "Le ribosome avance le long de l'ARNm trois lettres à la fois. Pour chaque codon, l'ARN de transfert qui porte l'anticodon complémentaire apporte le bon acide aminé, qui est accroché à la chaîne. Un codon STOP termine la protéine.", svg(490, 275, s));
  })();

  // c11 — Tableau de croisement (mucoviscidose)
  (function () {
    const chr = (x, y, a) => rect(x - 6, y - 14, 12, 28, a === 'N' ? '#bfdbfe' : '#fecaca', a === 'N' ? C.bleu : C.rouge, 5, { w: 1.5 }) + t(x + 16, y + 6, a, { s: 16, b: true, c: a === 'N' ? C.bleu : C.rouge, a: 'start' });
    let s = '';
    s += t(300, 26, 'Père porteur sain (N m)', { s: 14, b: true }) + t(80, 140, 'Mère', { s: 14, b: true }) + t(80, 158, 'porteuse', { s: 13 }) + t(80, 174, '(N m)', { s: 13 });
    s += chr(240, 56, 'N') + chr(350, 56, 'm');
    s += chr(150, 115, 'N') + chr(150, 195, 'm');
    const cell = (x, y, g, fill, stroke, txt) => rect(x, y, 100, 70, fill, stroke, 8) + t(x + 50, y + 32, g, { s: 18, b: true }) + t(x + 50, y + 54, txt, { s: 12 });
    s += cell(190, 80, 'NN', C.vertC, C.vert, 'sain');
    s += cell(300, 80, 'Nm', C.jauneC, C.jaune, 'porteur sain');
    s += cell(190, 160, 'Nm', C.jauneC, C.jaune, 'porteur sain');
    s += cell(300, 160, 'mm', C.rougeC, C.rouge, 'malade');
    s += rect(10, 246, 470, 30, C.grisC, 'none', 8);
    s += t(245, 266, 'À chaque grossesse : 1 risque sur 4 malade · 1 sur 2 porteur · 1 sur 4 sain', { s: 13, b: true });
    fig('punnett', 'Le tableau de croisement', "Chaque parent donne au hasard un seul de ses deux allèles. N = allèle normal (dominant), m = allèle muté (récessif). Il faut deux m pour être malade. Les probabilités s'appliquent à chaque enfant, indépendamment des autres.", svg(490, 285, s));
  })();

  // c11 — Le brassage (crossing-over)
  (function () {
    const ch = (x, y, haut, bas) => rect(x, y, 22, 70, haut, 'none', 10) + rect(x, y + 70, 22, 70, bas, 'none', 10) + rect(x, y, 22, 140, 'none', '#334155', 10, { w: 1.5 }) + line(x - 2, y + 40, x + 24, y + 40, '#fff', 3);
    const B = '#93c5fd', R = '#fca5a5';
    let s = t(80, 24, '1. Les deux chromosomes', { s: 13, b: true }) + t(80, 40, 'de la paire s’accolent', { s: 13, b: true });
    s += ch(52, 60, B, B) + ch(86, 60, R, R);
    s += t(69, 225, 'du père', { s: 12, c: C.bleu, a: 'end' }) + t(97, 225, 'de la mère', { s: 12, c: C.rouge, a: 'start' });
    s += fl(140, 130, 185, 130, C.noir, 2.5);
    s += t(245, 24, '2. Ils échangent', { s: 13, b: true }) + t(245, 40, 'un morceau', { s: 13, b: true });
    s += path('M222 60 h 22 v 62 l 34 24 v 54 h -22 v -46 l -34 -24 z', B, '#334155', 1.5) + path('M278 60 h -22 v 62 l -34 24 v 54 h 22 v -46 l 34 -24 z', R, '#334155', 1.5, { op: 0.85 });
    s += fl(300, 130, 345, 130, C.noir, 2.5);
    s += t(410, 24, '3. Deux chromosomes', { s: 13, b: true }) + t(410, 40, 'nouveaux, uniques', { s: 13, b: true });
    s += ch(382, 60, B, R) + ch(416, 60, R, B);
    s += rect(20, 240, 450, 46, C.violetC, 'none', 8);
    s += t(245, 260, 'Avec 23 paires mélangées au hasard + les échanges :', { s: 13 }) + t(245, 278, 'chaque ovule, chaque spermatozoïde est unique', { s: 13, b: true, c: C.violet });
    fig('crossing-over', 'Le brassage des chromosomes', "Lors de la fabrication des ovules et des spermatozoïdes, les deux chromosomes d'une même paire (l'un hérité du père, l'autre de la mère) s'échangent des morceaux. C'est pourquoi frères et sœurs (hors vrais jumeaux) sont tous différents.", svg(490, 295, s));
  })();

  // c11 — Sélection naturelle : la résistance aux antibiotiques
  (function () {
    const bact = (x, y, res, mort, rot = 0) => ell(x, y, 13, 7, mort ? '#f1f5f9' : res ? '#fdba74' : '#86efac', mort ? '#cbd5e1' : res ? C.orange : C.vert, { w: 1.5, rot });
    const pos = [[30, 70], [60, 60], [88, 78], [40, 100], [72, 108], [100, 112], [28, 135], [60, 140], [95, 145], [120, 92]];
    let s = '';
    const panneau = (x0, titre1, titre2, f) => { let o = rect(x0, 46, 145, 125, C.grisC, 'none', 10) + t(x0 + 72, 22, titre1, { s: 13, b: true }) + t(x0 + 72, 38, titre2, { s: 12, c: C.gris }); pos.forEach(([x, y], i) => { o += f(x0 + x, y + 4, i); }); return o; };
    s += panneau(8, '1. Population', 'variée par hasard', (x, y, i) => bact(x, y, i === 4, false, i * 25));
    s += panneau(172, '2. Antibiotique', 'les sensibles meurent', (x, y, i) => bact(x, y, i === 4, i !== 4, i * 25));
    s += panneau(336, '3. La survivante', 'se multiplie', (x, y, i) => bact(x, y, true, false, i * 25));
    s += fl(155, 110, 170, 110, C.noir, 2, { k: 8 }) + fl(319, 110, 334, 110, C.noir, 2, { k: 8 });
    s += ell(30, 210, 13, 7, '#86efac', C.vert, { w: 1.5 }) + t(50, 215, 'sensible', { a: 'start', s: 12 }) + ell(130, 210, 13, 7, '#fdba74', C.orange, { w: 1.5 }) + t(150, 215, 'résistante (mutation)', { a: 'start', s: 12 });
    s += rect(10, 230, 470, 46, C.orangeC, 'none', 8);
    s += t(245, 250, 'L’antibiotique ne crée pas la résistance : il la SÉLECTIONNE.', { s: 13, b: true, c: '#9a3412' });
    s += t(245, 268, 'D’où l’importance de ne pas en prendre « pour rien ».', { s: 13 });
    fig('selection', "La sélection naturelle en direct", "Dans une population, des mutations au hasard rendent quelques individus différents. Si l'environnement change (ici, un antibiotique), ceux qui portent la variation utile survivent et se reproduisent : leur proportion augmente. C'est l'évolution par sélection naturelle, observable en quelques jours chez les bactéries.", svg(490, 285, s));
  })();

  // c12 — La PCR
  (function () {
    let s = '';
    const brin = (x, y, w, c) => line(x, y, x + w, y, c, 5);
    // étape 1
    s += t(80, 24, '1. 95 °C', { s: 14, b: true, c: C.rouge }) + t(80, 40, 'les brins se séparent', { s: 12 });
    s += brin(20, 80, 120, C.bleu) + brin(20, 120, 120, C.violet);
    s += fl(80, 88, 80, 74, C.rouge, 1.5, { k: 6 }) + fl(80, 112, 80, 126, C.rouge, 1.5, { k: 6 });
    // étape 2
    s += t(245, 24, '2. ~55 °C', { s: 14, b: true, c: C.bleu }) + t(245, 40, 'les amorces s’accrochent', { s: 12 });
    s += brin(185, 80, 120, C.bleu) + brin(185, 120, 120, C.violet);
    s += line(275, 92, 300, 92, C.orange, 6) + line(190, 108, 215, 108, C.orange, 6);
    // étape 3
    s += t(410, 24, '3. 72 °C', { s: 14, b: true, c: C.orange }) + t(410, 40, 'la polymérase recopie', { s: 12 });
    s += brin(350, 80, 120, C.bleu) + brin(350, 120, 120, C.violet);
    s += line(445, 92, 470, 92, C.orange, 6) + line(370, 92, 445, 92, '#93c5fd', 5) + fl(395, 100, 370, 100, C.teal, 1.5, { k: 6 });
    s += line(355, 108, 380, 108, C.orange, 6) + line(380, 108, 455, 108, '#c4b5fd', 5) + fl(430, 116, 455, 116, C.teal, 1.5, { k: 6 });
    s += fl(150, 100, 178, 100, C.noir, 2, { k: 8 }) + fl(315, 100, 343, 100, C.noir, 2, { k: 8 });
    s += courbe(410, 140, 245, 172, 80, 140, C.gris, 2, { d: '5 4' }) + t(245, 180, 'on recommence (≈ 30 fois)', { s: 12, c: C.gris });
    // doublement
    s += t(245, 204, 'Chaque cycle DOUBLE le nombre de copies', { s: 14, b: true });
    const n = [1, 2, 4, 8, 16];
    n.forEach((k, i) => { const x = 40 + i * 78; for (let j = 0; j < k; j++) s += line(x - 22, 222 + j * 4, x + 22, 222 + j * 4, j % 2 ? C.violet : C.bleu, 2.5); s += t(x, 300, k, { s: 13, b: true }); });
    s += t(440, 250, '…', { s: 22, b: true }) + t(440, 300, '≈ 1 milliard', { s: 13, b: true, c: C.rouge });
    s += t(440, 316, 'après 30 cycles', { s: 11, c: C.gris });
    fig('pcr', 'La PCR : la photocopieuse à ADN', "En jouant sur la température, on sépare les deux brins, on y accroche de courtes amorces qui délimitent la zone voulue, puis une ADN polymérase résistante à la chaleur recopie chaque brin. Le nombre de copies double à chaque cycle : 2³⁰ ≈ un milliard en une heure environ. C'est le principe des tests PCR du Covid.", svg(490, 325, s));
  })();

  // c12 — CRISPR-Cas9
  (function () {
    let s = '';
    s += ell(245, 110, 150, 72, '#e0f2fe', '#0284c7', { w: 2.5 }) + t(108, 58, 'Cas9', { s: 16, b: true, c: '#0369a1' });
    // ADN
    s += line(20, 100, 470, 100, C.gris, 5) + line(20, 142, 470, 142, C.gris, 5);
    for (let x = 30; x <= 460; x += 18) if (x < 165 || x > 345) s += line(x, 104, x, 138, '#cbd5e1', 3);
    // brins séparés dans la zone cible
    s += path('M165 100 Q 255 70 345 100', 'none', C.gris, 5).replace('stroke="#64748b"', 'stroke="#64748b"');
    s += rect(178, 128, 150, 10, '#fde68a', 'none', 3);
    s += path('M178 118 H 328', 'none', C.violet, 5) + path('M328 118 C 360 118, 375 175, 410 190', 'none', C.violet, 4);
    s += t(420, 205, 'ARN guide', { s: 13, b: true, c: C.violet });
    s += t(253, 165, 'séquence cible (20 lettres)', { s: 12, c: '#92400e' });
    s += rect(332, 138, 30, 10, '#fecaca', C.rouge, 2, { w: 1 }) + t(347, 180, 'PAM', { s: 11, c: C.rouge, b: true });
    s += t(320, 96, '✂', { s: 22, c: C.rouge }) + t(320, 158, '✂', { s: 22, c: C.rouge });
    s += t(390, 72, 'coupe les', { s: 12, c: C.rouge, b: true, a: 'start' }) + t(390, 87, '2 brins', { s: 12, c: C.rouge, b: true, a: 'start' });
    s += line(10, 215, 480, 215, '#e2e8f0', 1.5);
    s += t(245, 238, 'La cellule répare la coupure :', { s: 13, b: true });
    s += rect(20, 250, 215, 52, C.grisC, 'none', 8) + t(127, 270, 'réparation imprécise', { s: 13, b: true }) + t(127, 288, '→ gène éteint', { s: 12 });
    s += rect(255, 250, 215, 52, C.vertC, 'none', 8) + t(362, 270, 'avec un modèle fourni', { s: 13, b: true, c: C.vert }) + t(362, 288, '→ gène corrigé ou modifié', { s: 12 });
    fig('crispr', 'CRISPR-Cas9 : les ciseaux programmables', "L'ARN guide est une « adresse » de 20 lettres que l'on choisit. Il s'apparie à la séquence complémentaire de l'ADN, et la protéine Cas9 coupe les deux brins à cet endroit précis (à côté d'un court motif appelé PAM). On profite ensuite de la réparation de la cellule pour éteindre ou corriger le gène.", svg(490, 312, s));
  })();

  /* ============================ PARTIE 4 ============================ */

  // c13 — Les grands types de récepteurs
  (function () {
    const yh = 110;
    let s = rect(0, 26, 490, 78, '#eff6ff', 'none', 0) + rect(0, 168, 490, 140, '#f0fdf4', 'none', 0);
    s += t(6, 42, 'DEHORS', { a: 'start', s: 11, b: true, c: C.bleu }) + t(6, 300, 'DEDANS', { a: 'start', s: 11, b: true, c: C.vert });
    s += bicouche(6, 484, yh, 14, { r: 5, L: 20, saut: [[44, 104], [150, 236], [270, 344]] });
    const bas = yh + 2 * 25 + 4;
    // 1. canal ionique
    s += t(74, 18, '1. Canal', { s: 13, b: true });
    s += rect(48, yh - 10, 18, bas - yh + 20, '#c4b5fd', C.violet, 6, { w: 1.5 }) + rect(82, yh - 10, 18, bas - yh + 20, '#c4b5fd', C.violet, 6, { w: 1.5 });
    s += rect(66, yh - 18, 16, 12, '#bbf7d0', C.vert, 3, { w: 1.2 });
    s += [70, 140, 190].map((y) => circ(74, y, 5, '#fde68a', C.jaune, { w: 1 })).join('') + fl(74, 56, 74, 206, C.jaune, 1.5, { k: 7 });
    s += t(74, 230, 'les ions entrent', { s: 11 }) + t(74, 244, 'en 1 ms', { s: 11 });
    s += t(74, 270, 'acétylcholine', { s: 11, c: C.gris, i: true }) + t(74, 284, '(muscles)', { s: 11, c: C.gris, i: true });
    // 2. récepteur couplé aux protéines G
    s += t(193, 18, '2. Récepteur à protéine G', { s: 13, b: true });
    let d = 'M158 ' + (yh - 14);
    for (let i = 0; i < 7; i++) d += ` v ${(i % 2 ? -1 : 1) * (bas - yh + 28)} h ${i < 6 ? 11 : 0}`;
    s += path(d, 'none', C.teal, 4);
    s += circ(194, yh - 24, 9, '#bbf7d0', C.vert, { w: 1.5 });
    s += ell(215, bas + 30, 22, 13, '#fed7aa', C.orange) + t(215, bas + 34, 'G', { s: 12, b: true });
    s += fl(237, bas + 32, 252, bas + 50, C.orange, 2, { k: 8 }) + t(235, bas + 68, 'messager', { s: 11, c: C.orange }) + t(235, bas + 81, 'interne', { s: 11, c: C.orange });
    s += t(193, 270, 'adrénaline, odeurs,', { s: 11, c: C.gris, i: true }) + t(193, 284, 'opioïdes, histamine…', { s: 11, c: C.gris, i: true });
    // 3. récepteur-enzyme
    s += t(310, 38, '3. Récepteur-enzyme', { s: 13, b: true });
    s += rect(282, yh - 30, 18, bas - yh + 60, '#a7f3d0', C.teal, 6, { w: 1.5 }) + rect(314, yh - 30, 18, bas - yh + 60, '#a7f3d0', C.teal, 6, { w: 1.5 });
    s += circ(307, yh - 40, 9, '#bbf7d0', C.vert, { w: 1.5 });
    s += circ(276, bas + 36, 9, C.jauneC, C.jaune, { w: 1.2 }) + t(276, bas + 40, 'P', { s: 10, b: true }) + circ(338, bas + 36, 9, C.jauneC, C.jaune, { w: 1.2 }) + t(338, bas + 40, 'P', { s: 10, b: true });
    s += t(318, 232, 'active', { s: 11 }) + t(318, 245, 'des enzymes', { s: 11 });
    s += t(310, 270, 'insuline', { s: 11, c: C.gris, i: true });
    // 4. récepteur intracellulaire
    s += t(420, 18, '4. Dans la cellule', { s: 13, b: true });
    s += poly([[400, 52], [414, 52], [418, 62], [407, 68], [396, 62]], '#fde68a', C.jaune, 1.5);
    s += fl(407, 72, 407, 200, C.jaune, 2, { k: 8 }) + t(400, 70, 'traverse', { s: 11, a: 'end', c: '#92400e' }) + t(400, 83, 'la membrane', { s: 11, a: 'end', c: '#92400e' });
    s += path('M440 290 a 60 60 0 0 1 50 -80', 'none', C.violet, 3) + t(470, 270, 'noyau', { s: 11, c: C.violet, b: true });
    s += ell(420, 214, 16, 11, '#c4b5fd', C.violet) + fl(436, 222, 452, 240, C.violet, 2, { k: 7 });
    s += t(390, 250, 'agit sur', { s: 11 }) + t(390, 263, 'les gènes', { s: 11 });
    s += t(425, 284, 'cortisol, œstrogènes', { s: 11, c: C.gris, i: true });
    fig('recepteurs', 'Les grands types de récepteurs', "Les messagers qui ne traversent pas la membrane se fixent sur des récepteurs à la surface : canaux qui s'ouvrent (1), récepteurs qui activent une protéine G à l'intérieur (2) ou une enzyme (3). Les hormones grasses, comme le cortisol, traversent la membrane et agissent directement sur les gènes (4).", svg(490, 300, s));
  })();

  // c13 — L'amplification en cascade
  (function () {
    let s = '';
    const rangs = [[1, '1 molécule d’adrénaline', C.rouge], [3, '→ quelques protéines G', C.orange], [9, '→ des centaines de messagers (AMPc)', C.jaune], [27, '→ des milliers d’enzymes activées', C.teal], [60, '→ des millions de glucoses libérés', C.bleu]];
    rangs.forEach(([n, txt, c], i) => {
      const y = 36 + i * 46, w = Math.min(n, 30) * 8;
      for (let j = 0; j < Math.min(n, 30); j++) s += circ(110 - w / 2 + j * 8 + 4, y, n > 30 ? 3.2 : 3.5, c);
      if (n > 30) for (let j = 0; j < 30; j++) s += circ(110 - w / 2 + j * 8 + 4, y + 9, 3.2, c);
      s += t(240, y + 5, txt, { a: 'start', s: 13, b: i === 0 || i === 4, c: i === 4 ? C.bleu : C.noir });
      if (i < 4) s += fl(110, y + 10, 110, y + 32, C.gris, 1.5, { k: 7 });
    });
    s += rect(20, 262, 450, 30, C.grisC, 'none', 8) + t(245, 282, 'Chaque étape multiplie le signal : quelques molécules suffisent', { s: 13 });
    fig('cascade', "L'amplification en cascade", "Une seule hormone fixée sur son récepteur active plusieurs relais, qui en activent chacun beaucoup d'autres. C'est pourquoi les hormones agissent à des concentrations infimes, et pourquoi une poussée d'adrénaline libère très vite du sucre dans le sang (foie et muscles).", svg(490, 300, s));
  })();

  // c13 — Agoniste et antagoniste
  (function () {
    const rec = (x) => path(`M${x - 40} 150 V 120 H ${x - 14} V 100 H ${x + 14} V 120 H ${x + 40} V 150`, '#a7f3d0', C.teal, 2.5) + line(x - 60, 150, x + 60, 150, C.gris, 6);
    let s = '';
    const xs = [85, 245, 405];
    s += t(xs[0], 22, 'Messager naturel', { s: 14, b: true, c: C.vert }) + t(xs[0], 40, 'ex. : endorphine', { s: 12, c: C.gris });
    s += rec(xs[0]) + rect(xs[0] - 13, 101, 26, 22, '#bbf7d0', C.vert, 4);
    s += t(xs[0], 190, '⚡ réponse', { s: 14, b: true, c: C.vert });
    s += t(xs[1], 22, 'Agoniste', { s: 14, b: true, c: C.bleu }) + t(xs[1], 40, 'ex. : morphine', { s: 12, c: C.gris });
    s += rec(xs[1]) + path(`M${xs[1] - 13} 123 V 101 H ${xs[1] + 13} V 123 Z M ${xs[1] - 13} 101 l -10 -18 h 46 l -10 18`, '#bfdbfe', C.bleu, 2);
    s += t(xs[1], 190, '⚡ même réponse', { s: 14, b: true, c: C.bleu });
    s += t(xs[2], 22, 'Antagoniste', { s: 14, b: true, c: C.rouge }) + t(xs[2], 40, 'ex. : naloxone', { s: 12, c: C.gris });
    s += rec(xs[2]) + path(`M${xs[2] - 13} 123 V 101 H ${xs[2] + 13} V 123 Z M ${xs[2] - 22} 101 h 44 v -12 h -44 z`, '#fecaca', C.rouge, 2);
    s += rect(xs[2] + 34, 60, 22, 18, '#bbf7d0', C.vert, 4) + line(xs[2] + 32, 82, xs[2] + 58, 56, C.rouge, 2.5);
    s += t(xs[2], 190, '✖ rien, et il bloque', { s: 14, b: true, c: C.rouge }) + t(xs[2], 208, 'la place', { s: 14, b: true, c: C.rouge });
    s += rect(10, 226, 470, 50, C.grisC, 'none', 8);
    s += t(245, 246, 'Antihistaminiques (cétirizine), bêtabloquants, naloxone : des antagonistes', { s: 12 });
    s += t(245, 264, 'Morphine, salbutamol (asthme), nicotine : des agonistes', { s: 12 });
    fig('agoniste-antagoniste', 'Agoniste ou antagoniste ?', "Un <b>agoniste</b> imite le messager naturel : il se fixe et active le récepteur. Un <b>antagoniste</b> se fixe sans l'activer et occupe la place : le messager naturel ne peut plus agir. La naloxone, antagoniste des récepteurs opioïdes, sauve ainsi la vie lors d'une overdose de morphine ou d'héroïne.", svg(490, 285, s));
  })();

  // c14 — Le neurone
  (function () {
    let s = '';
    // dendrites
    [[-160, 40], [-130, 70], [160, 40], [130, 70], [200, 55], [-200, 55], [180, 30]].forEach(([a, L], i) => {
      const r = a * Math.PI / 180, x2 = 75 + (L + 20) * Math.cos(r), y2 = 120 + (L + 20) * Math.sin(r);
      s += line(75, 120, x2, y2, C.violet, 4) + line(x2, y2, x2 + 14 * Math.cos(r + 0.6), y2 + 14 * Math.sin(r + 0.6), C.violet, 2.5) + line(x2, y2, x2 + 14 * Math.cos(r - 0.6), y2 + 14 * Math.sin(r - 0.6), C.violet, 2.5);
      void i;
    });
    s += circ(75, 120, 30, '#ddd6fe', C.violet, { w: 2.5 }) + circ(72, 118, 11, '#a78bfa', 'none');
    // axone + myéline
    s += line(105, 120, 425, 120, C.violet, 4);
    for (let i = 0; i < 5; i++) s += rect(128 + i * 58, 109, 46, 22, '#fef3c7', C.jaune, 11, { w: 1.5 });
    // terminaisons
    [[-35], [0], [35]].forEach(([a]) => {
      const r = a * Math.PI / 180, x2 = 425 + 40 * Math.cos(r), y2 = 120 + 40 * Math.sin(r);
      s += line(425, 120, x2, y2, C.violet, 3) + circ(x2 + 5, y2, 7, '#c4b5fd', C.violet, { w: 1.5 });
    });
    s += line(52, 80, 96, 36, C.gris, 1.2) + t(100, 30, 'Dendrites', { a: 'start', s: 14, b: true, c: C.violet }) + t(100, 46, 'reçoivent les signaux', { a: 'start', s: 12, c: C.gris });
    s += etiquette(75, 150, 75, 200, '', {}) + t(75, 215, 'Corps cellulaire', { s: 13, b: true }) + t(75, 231, '(noyau)', { s: 12, c: C.gris });
    s += etiquette(300, 108, 300, 62, 'Gaine de myéline', { b: true, c: C.jaune }) + t(304, 84, '(isolant : accélère)', { a: 'start', s: 12, c: C.gris });
    s += etiquette(240, 124, 250, 175, 'Axone', { b: true, c: C.violet }) + t(254, 197, 'jusqu’à 1 m de long !', { a: 'start', s: 12, c: C.gris });
    s += etiquette(472, 145, 430, 200, '', {}) + t(430, 215, 'Terminaisons', { s: 13, b: true }) + t(430, 231, '(vers la synapse)', { s: 12, c: C.gris });
    s += fl(130, 262, 400, 262, C.rouge, 3) + t(265, 254, 'sens du message électrique', { s: 13, b: true, c: C.rouge });
    fig('neurone', 'Le neurone', "Le neurone reçoit les signaux par ses dendrites, les additionne dans le corps cellulaire et, si le seuil est atteint, envoie un message électrique le long de son axone. La myéline, entrecoupée de petits espaces, fait « sauter » le signal et l'accélère jusqu'à environ 100 m/s.", svg(490, 280, s));
  })();

  // c14 — Le potentiel d'action
  (function () {
    const X0 = 70, Y = (mv) => 130 - mv * 1.6, T = (ms) => X0 + ms * 70;
    let s = fl(X0, 280, X0, 30, C.noir, 2) + fl(X0, 280, 470, 280, C.noir, 2);
    s += t(X0 - 6, 24, 'Tension (mV)', { a: 'start', s: 12, b: true }) + t(468, 300, 'temps (ms) →', { a: 'end', s: 12 });
    [[30, '+30'], [0, '0'], [-55, '–55'], [-70, '–70']].forEach(([v, l]) => { s += line(X0 - 5, Y(v), X0, Y(v), C.noir, 1.5) + t(X0 - 9, Y(v) + 4, l, { a: 'end', s: 12 }); });
    s += line(X0, Y(-55), 465, Y(-55), C.orange, 1.5, { d: '5 4' }) + t(465, Y(-55) - 6, 'seuil', { a: 'end', s: 12, c: C.orange, b: true });
    s += line(X0, Y(0), 465, Y(0), '#e2e8f0', 1);
    const d = `M${T(0)} ${Y(-70)} L ${T(0.8)} ${Y(-70)} C ${T(1.0)} ${Y(-70)}, ${T(1.1)} ${Y(-58)}, ${T(1.2)} ${Y(-55)} C ${T(1.35)} ${Y(-40)}, ${T(1.45)} ${Y(25)}, ${T(1.6)} ${Y(30)} C ${T(1.75)} ${Y(35)}, ${T(1.9)} ${Y(0)}, ${T(2.2)} ${Y(-50)} C ${T(2.4)} ${Y(-80)}, ${T(2.6)} ${Y(-82)}, ${T(3.1)} ${Y(-78)} C ${T(3.6)} ${Y(-74)}, ${T(4.2)} ${Y(-70)}, ${T(5.6)} ${Y(-70)}`;
    s += path(d, 'none', C.violet, 3.5);
    s += fl(T(0.85), Y(5), T(1.33), Y(5), C.bleu, 2, { k: 8 }) + t(T(0.8), Y(5) - 26, 'Na⁺ entre', { s: 13, b: true, c: C.bleu, a: 'middle' }) + t(T(0.8), Y(5) - 10, '(canaux ouverts)', { s: 11, c: C.bleu });
    s += fl(T(2.35), Y(10), T(1.95), Y(10), C.orange, 2, { k: 8 }) + t(T(2.95), Y(10) - 4, 'K⁺ sort', { s: 13, b: true, c: C.orange });
    s += t(T(0.4), Y(-70) + 22, 'repos', { s: 12, c: C.gris }) + t(T(3.6), Y(-62), 'brève hyperpolarisation', { s: 11, c: C.gris });
    s += line(T(1.2), 48, T(2.6), 48, C.gris, 1.5) + t(T(1.9), 42, '≈ 1 à 2 ms', { s: 12, c: C.gris });
    fig('potentiel-action', "Le potentiel d'action", "Au repos, l'intérieur du neurone est négatif (–70 mV). Si une stimulation atteint le seuil (–55 mV), des canaux à sodium s'ouvrent : Na⁺ entre en masse et l'intérieur devient positif. Puis les canaux à potassium s'ouvrent : K⁺ sort et la tension redescend. Tout ou rien : l'intensité d'un message est codée par la fréquence des potentiels, pas par leur hauteur.", svg(490, 310, s));
  })();

  // c14 — La synapse
  (function () {
    let s = '';
    // terminaison présynaptique
    s += path('M120 20 V 110 C 120 150, 160 168, 245 168 C 330 168, 370 150, 370 110 V 20', '#ede9fe', C.violet, 3);
    s += t(245, 40, 'Neurone qui envoie', { s: 13, b: true, c: C.violet });
    s += fl(245, 4, 245, 30, C.rouge, 2.5, { k: 8 }).replace(/<line[^>]*>/, (m) => m) + t(262, 18, 'signal électrique', { a: 'start', s: 11, c: C.rouge });
    // vésicules
    [[180, 80], [215, 100], [260, 78], [300, 102], [230, 135]].forEach(([x, y]) => {
      s += circ(x, y, 15, '#fef3c7', C.jaune, { w: 1.5 });
      for (let k = 0; k < 4; k++) s += circ(x - 6 + (k % 2) * 12, y - 4 + Math.floor(k / 2) * 8, 2.5, C.teal);
    });
    // exocytose
    s += path('M270 168 q 10 -18 20 0', '#fef3c7', C.jaune, 1.5);
    s += circ(140, 120, 6, C.grisC, C.gris, { w: 1 }) + t(140, 124, '', { s: 1 }) + fl(110, 120, 132, 120, C.gris, 1.5, { k: 6 }) + t(100, 105, 'Ca²⁺', { a: 'end', s: 11, c: C.gris, b: true });
    // fente
    [[260, 182], [280, 190], [300, 180], [230, 186], [318, 192], [250, 196]].forEach(([x, y]) => { s += circ(x, y, 3, C.teal); });
    s += t(470, 190, 'fente', { a: 'end', s: 12, c: C.gris }) + t(470, 204, '(20 nm)', { a: 'end', s: 11, c: C.gris });
    // postsynaptique
    s += path('M110 290 V 230 C 110 215, 140 208, 245 208 C 350 208, 380 215, 380 230 V 290', '#ccfbf1', C.teal, 3);
    s += t(245, 280, 'Neurone qui reçoit', { s: 13, b: true, c: C.teal });
    [215, 262, 309].forEach((x, i) => { s += path(`M${x - 11} 216 v -10 h 6 v 6 h 10 v -6 h 6 v 10`, '#5eead4', C.teal, 2); if (i < 2) s += circ(x, 207, 3, C.teal); });
    s += fl(245, 232, 245, 262, C.teal, 2, { k: 8 }) + t(256, 252, 'nouveau signal', { a: 'start', s: 11, c: C.teal });
    // recapture
    s += rect(330, 150, 20, 22, '#fed7aa', C.orange, 4, { w: 1.5 }) + courbe(330, 190, 335, 185, 340, 154, C.orange, 2, { k: 7 });
    s += etiquette(352, 158, 395, 125, 'Recapture', { b: true, c: C.orange });
    s += t(399, 141, '(bloquée par les', { a: 'start', s: 11, c: C.gris }) + t(399, 154, 'ISRS et par', { a: 'start', s: 11, c: C.gris }) + t(399, 167, 'la cocaïne)', { a: 'start', s: 11, c: C.gris });
    // dégradation
    s += ell(175, 196, 14, 8, '#fecaca', C.rouge, { w: 1.5 }) + line(161, 199, 70, 228, C.gris, 1.2);
    s += t(8, 242, 'Enzyme qui', { a: 'start', s: 12, c: C.rouge, b: true }) + t(8, 258, 'détruit le', { a: 'start', s: 12, c: C.rouge, b: true }) + t(8, 274, 'messager', { a: 'start', s: 12, c: C.rouge, b: true });
    s += circ(14, 40, 5, C.teal) + t(24, 44, 'neurotransmetteur', { a: 'start', s: 11 });
    fig('synapse', 'La synapse', "Le signal électrique fait entrer du calcium, qui provoque la fusion des vésicules avec la membrane : les neurotransmetteurs sont libérés dans la fente et se fixent sur les récepteurs du neurone suivant. Ils sont ensuite recapturés ou détruits, ce qui arrête le message. Beaucoup de médicaments et de drogues agissent à l'une de ces étapes.", svg(490, 300, s));
  })();

  // c15 — Le code combinatoire de l'odorat
  (function () {
    const odeurs = ['Citron', 'Rose', 'Café'];
    const motif = [[1, 0, 1, 0, 0], [0, 1, 1, 0, 1], [1, 1, 0, 1, 0]];
    const cols = [C.jaune, C.rose, '#92400e'];
    let s = t(265, 24, 'Récepteurs olfactifs', { s: 13, b: true });
    for (let j = 0; j < 5; j++) s += path(`M${151 + j * 50} 58 v -14 h 8 v 8 h 12 v -8 h 8 v 14`, '#a7f3d0', C.teal, 1.8) + t(165 + j * 50, 76, 'R' + (j + 1), { s: 12, b: true, c: C.teal });
    odeurs.forEach((o, i) => {
      const y = 112 + i * 52;
      s += t(110, y + 5, o, { a: 'end', s: 14, b: true, c: cols[i] });
      motif[i].forEach((m, j) => { s += circ(165 + j * 50, y, 15, m ? cols[i] : '#f1f5f9', m ? cols[i] : '#cbd5e1', { w: 1.5, op: m ? 0.9 : 1 }); });
    });
    s += t(437, 112, 'chaque odeur', { s: 12 }) + t(437, 127, 'allume une', { s: 12 }) + t(437, 142, 'combinaison', { s: 12, b: true }) + t(437, 162, '→ le cerveau', { s: 12 }) + t(437, 177, 'la reconnaît', { s: 12 });
    s += rect(20, 252, 450, 46, C.tealC, 'none', 8);
    s += t(245, 272, 'Environ 400 types de récepteurs → des milliards de combinaisons', { s: 13, b: true, c: C.teal });
    s += t(245, 290, 'comme 26 lettres suffisent à écrire tous les mots', { s: 12 });
    fig('odorat-code', "L'alphabet des odeurs", "Il n'existe pas un récepteur par odeur. Chaque molécule odorante active plusieurs récepteurs, et chaque récepteur répond à plusieurs molécules. C'est la combinaison activée (ici, les ronds pleins) qui forme le « mot » que le cerveau reconnaît.", svg(490, 305, s));
  })();

  // c15 — Les capteurs de température (canaux TRP)
  (function () {
    const X = (deg) => 30 + deg * 8;
    let s = `<defs><linearGradient id="g-temp" x1="0" x2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="0.45" stop-color="#a5f3fc"/><stop offset="0.65" stop-color="#fde68a"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs>`;
    s += rect(X(0), 180, X(55) - X(0), 18, 'url(#g-temp)', 'none', 9);
    for (let d = 0; d <= 55; d += 10) s += t(X(d), 218, d + ' °C', { s: 12 });
    s += line(X(37), 170, X(37), 204, C.noir, 2) + t(X(37), 234, '37 °C (corps)', { s: 11, c: C.gris });
    const barre = (d1, d2, y, c, nom, sens, mol) => rect(X(d1), y, X(d2) - X(d1), 26, c + '33', c, 8, { w: 2 }) + t((X(d1) + X(d2)) / 2, y + 18, nom, { s: 13, b: true, c }) + t((X(d1) + X(d2)) / 2, y - 26, sens, { s: 12 }) + t((X(d1) + X(d2)) / 2, y - 10, mol, { s: 12, b: true, c });
    s += barre(0, 17, 130, '#1d4ed8', 'TRPA1', 'froid douloureux', 'wasabi, moutarde');
    s += barre(8, 26, 60, '#0891b2', 'TRPM8', 'frais', '🌿 menthol');
    s += barre(43, 55, 100, '#dc2626', 'TRPV1', 'brûlure (> 43 °C)', '🌶 capsaïcine');
    s += rect(20, 246, 450, 46, C.grisC, 'none', 8);
    s += t(245, 266, 'Une molécule qui ouvre le capteur donne la même sensation', { s: 13, b: true });
    s += t(245, 284, 'que la température : le piment « brûle », la menthe « rafraîchit »', { s: 12 });
    fig('trp-thermometre', 'Les thermomètres moléculaires', "Nos nerfs portent des canaux (de la famille TRP) qui s'ouvrent chacun dans une plage de température. Certaines molécules les ouvrent aussi, sans aucun changement de température : le cerveau ne fait pas la différence. Les plages indiquées sont approximatives.", svg(490, 300, s));
  })();
})();
