/* Bio Micro — logique de l'application
 * Tout est stocké sur l'appareil (localStorage). Penser à exporter une sauvegarde de temps en temps (Réglages).
 */
(function () {
  'use strict';

  const PARTIES = window.PARTIES || [];
  const CHAPITRES = (window.CHAPITRES || []).slice().sort((a, b) => a.num - b.num);
  const MOLECULES = window.MOLECULES || [];
  const CFG = window.APP_CONFIG || {};
  const STORE_KEY = 'biomicro.v1';
  const MIN = 60 * 1000, DAY = 24 * 60 * MIN;

  /* ======================= État ======================= */
  const defaultState = () => ({
    cards: {},
    chaptersDone: {},
    exercises: {},
    reviewLog: {},
    newLog: {},
    settings: { newPerDay: 10, maxReviews: 200 },
    pushSubscription: null,
    createdAt: Date.now()
  });

  let S;
  try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
  catch (e) { S = defaultState(); }
  S.settings = Object.assign(defaultState().settings, S.settings || {});

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { toast("⚠️ Impossible d'enregistrer (stockage plein ?)"); }
    updateBadge();
    publishStats();
  }

  /* ======================= Utilitaires ======================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stripHtml = (html) => { const d = document.createElement('div'); d.innerHTML = html; return (d.innerText || d.textContent || '').replace(/\n{3,}/g, '\n\n').trim(); };
  const dayStr = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
  const uid = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function fmtInterval(ms) {
    if (ms < 60 * MIN) return Math.max(1, Math.round(ms / MIN)) + ' min';
    if (ms < DAY) return Math.round(ms / (60 * MIN)) + ' h';
    const d = ms / DAY;
    if (d < 30) return Math.round(d) + ' j';
    if (d < 365) return (Math.round(d / 30 * 10) / 10).toString().replace('.', ',') + ' mois';
    return (Math.round(d / 365 * 10) / 10).toString().replace('.', ',') + ' an' + (d >= 730 ? 's' : '');
  }

  let toastTimer;
  function toast(msg, actionLabel, action, ms = 2600) {
    const t = $('#toast');
    t.innerHTML = '<span>' + esc(msg) + '</span>' + (actionLabel ? '<button type="button">' + esc(actionLabel) + '</button>' : '');
    if (actionLabel) t.querySelector('button').onclick = () => { t.classList.remove('show'); action(); };
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), actionLabel ? 9000 : ms);
  }

  /* ======================= Révision espacée (type Anki) =======================
   * États : new → learning (étapes 1 min, 10 min) → review (en jours)
   *         review + "À revoir" → relearning (10 min) → review
   */
  const LEARN_STEPS = [1 * MIN, 10 * MIN];
  const RELEARN_STEPS = [10 * MIN];
  const GRAD_INTERVAL = 1, EASY_INTERVAL = 4;

  function newCard(data) {
    return Object.assign({
      id: uid(), q: '', r: '', type: 'concept', source: '', sourceId: '',
      created: Date.now(), state: 'new', step: 0, due: 0, interval: 0, ease: 2.5, reps: 0, lapses: 0
    }, data);
  }

  function fuzz(days) {
    if (days < 3) return days;
    const f = days < 7 ? 1 : Math.max(1, Math.round(days * 0.05));
    return days + Math.round((Math.random() * 2 - 1) * f);
  }

  // Calcule le résultat d'une réponse SANS modifier la carte (pour l'aperçu des boutons)
  function schedule(card, grade, now = Date.now()) {
    const c = Object.assign({}, card);
    const learning = c.state === 'new' || c.state === 'learning';
    const steps = c.state === 'relearning' ? RELEARN_STEPS : LEARN_STEPS;
    let delay;

    if (learning || c.state === 'relearning') {
      const toReview = (days) => {
        c.state = 'review'; c.step = 0;
        c.interval = days; delay = days * DAY;
      };
      if (grade === 1) { c.state = c.state === 'relearning' ? 'relearning' : 'learning'; c.step = 0; delay = steps[0]; }
      else if (grade === 2) {
        c.state = c.state === 'relearning' ? 'relearning' : 'learning';
        const cur = steps[c.step] || steps[0];
        const nxt = steps[c.step + 1] || cur * 1.5;
        delay = c.step === 0 && steps.length > 1 ? (cur + nxt) / 2 : cur;
      }
      else if (grade === 3) {
        if (c.step + 1 < steps.length) { c.state = c.state === 'relearning' ? 'relearning' : 'learning'; c.step += 1; delay = steps[c.step]; }
        else toReview(c.state === 'relearning' ? Math.max(1, c.interval || 1) : GRAD_INTERVAL);
      }
      else { // facile
        if (c.state === 'relearning') toReview(Math.max(1, Math.round((c.interval || 1) * 1.5)));
        else { c.ease += 0.15; toReview(EASY_INTERVAL); }
      }
    } else { // review
      const iv = Math.max(1, c.interval || 1);
      const late = Math.max(0, (now - c.due) / DAY);
      if (grade === 1) {
        c.lapses += 1; c.ease = Math.max(1.3, c.ease - 0.2);
        c.interval = Math.max(1, Math.round(iv * 0.5));
        c.state = 'relearning'; c.step = 0; delay = RELEARN_STEPS[0];
      } else {
        let days;
        if (grade === 2) { c.ease = Math.max(1.3, c.ease - 0.15); days = Math.max(iv + 1, Math.round(iv * 1.2)); }
        else if (grade === 3) { days = Math.max(iv + 1, Math.round((iv + late / 2) * c.ease)); }
        else { c.ease += 0.15; days = Math.max(iv + 2, Math.round((iv + late) * c.ease * 1.3)); }
        days = Math.min(3650, fuzz(days));
        c.interval = days; delay = days * DAY;
      }
    }
    c.reps += 1;
    c.due = now + delay;
    // Une carte "en jours" est due au début de la journée concernée
    if (c.state === 'review') { const d = new Date(c.due); d.setHours(4, 0, 0, 0); c.due = d.getTime(); }
    return { card: c, delay };
  }

  function dueCards() {
    const eod = endOfToday();
    return Object.values(S.cards).filter((c) => c.state !== 'new' && c.due <= eod);
  }
  function newToday() { return S.newLog[dayStr()] || 0; }
  function newAvailable() {
    const left = Math.max(0, S.settings.newPerDay - newToday());
    return Math.min(left, Object.values(S.cards).filter((c) => c.state === 'new').length);
  }
  function totalDueCount() { return dueCards().length + newAvailable(); }

  function streak() {
    let n = 0; const d = new Date();
    if (!S.reviewLog[dayStr(d)]) d.setDate(d.getDate() - 1);
    while (S.reviewLog[dayStr(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function addCard(data, silent) {
    if (data.sourceId && Object.values(S.cards).some((c) => c.sourceId === data.sourceId)) {
      if (!silent) toast('Cette carte est déjà dans votre paquet');
      return null;
    }
    const c = newCard(data);
    S.cards[c.id] = c; save();
    if (!silent) toast('✅ Carte ajoutée à votre paquet');
    return c;
  }
  // Les notions des chapitres et des fiches sont parfois réécrites (explications plus détaillées) :
  // on met à jour le texte des cartes déjà ajoutées, sans toucher à leur planning de révision,
  // sauf si la carte a été modifiée à la main (perso).
  (function synchroniserNotions() {
    const txt = {};
    CHAPITRES.forEach((c) => (c.cartes || []).forEach((n, i) => { txt[c.id + '-k' + i] = n; }));
    MOLECULES.forEach((m) => (m.cartes || []).forEach((n, i) => { txt['mol-' + m.id + '-k' + i] = n; }));
    let modif = 0;
    Object.values(S.cards).forEach((c) => {
      const n = c.sourceId && txt[c.sourceId];
      if (n && !c.perso && (c.q !== n.q || c.r !== n.r)) { c.q = n.q; c.r = n.r; modif++; }
    });
    if (modif) save();
  })();
  const hasCard = (sourceId) => Object.values(S.cards).some((c) => c.sourceId === sourceId);

  /* ======================= Stats pour le service worker (notifications) ======================= */
  function publishStats() {
    if (!('caches' in window)) return;
    const reviewedToday = S.reviewLog[dayStr()] || 0;
    const lastReviewDate = Object.keys(S.reviewLog).sort().pop() || null;
    const stats = { dueCount: totalDueCount(), reviewedToday, lastReviewDate, streak: streak(), at: Date.now() };
    caches.open('biomicro-stats').then((c) => c.put('./__stats.json', new Response(JSON.stringify(stats), { headers: { 'Content-Type': 'application/json' } }))).catch(() => {});
  }

  function updateBadge() {
    const b = $('#due-badge'); if (!b) return;
    const n = totalDueCount();
    b.hidden = n === 0; b.textContent = n > 99 ? '99+' : n;
    if ('setAppBadge' in navigator) { (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {}); }
  }

  /* ======================= Icônes (dessinées en SVG par le code) ======================= */
  const ICONES = (() => {
    const R = (n) => Math.round(n * 100) / 100;
    const ouvre = (extra = '') => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>`;
    // Roue dentée : 8 dents calculées autour d'un cercle
    function engrenage() {
      const n = 8, rExt = 10, rInt = 7.4, pts = [];
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * 2 * Math.PI, d = Math.PI / n;
        [[a0 - d * 0.5, rInt], [a0 - d * 0.3, rExt], [a0 + d * 0.3, rExt], [a0 + d * 0.5, rInt]]
          .forEach(([a, r]) => pts.push(R(12 + r * Math.cos(a)) + ',' + R(12 + r * Math.sin(a))));
      }
      return ouvre() + `<polygon class="f" points="${pts.join(' ')}"/><circle cx="12" cy="12" r="3.1"/></svg>`;
    }
    // Molécule : 4 atomes et leurs liaisons, les traits s'arrêtent au bord des atomes
    function molecule() {
      const at = [[5.8, 6.8, 2.4], [17.6, 5.4, 2.4], [11.6, 14.8, 3.1], [18.6, 19.2, 2.4]];
      const liens = [[0, 2], [1, 2], [2, 3]];
      let s = ouvre();
      liens.forEach(([a, b]) => {
        const [x1, y1, r1] = at[a], [x2, y2, r2] = at[b], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
        s += `<line x1="${R(x1 + ux * r1)}" y1="${R(y1 + uy * r1)}" x2="${R(x2 - ux * r2)}" y2="${R(y2 - uy * r2)}"/>`;
      });
      at.forEach(([x, y, r]) => { s += `<circle class="f" cx="${x}" cy="${y}" r="${r}"/>`; });
      return s + '</svg>';
    }
    return {
      cours: ouvre() + '<path class="f" d="M12 6.5C9.5 4.8 6.3 4.5 3 5.6v13c3.3-1.1 6.5-.8 9 .9 2.5-1.7 5.7-2 9-.9v-13c-3.3-1.1-6.5-.8-9 .9z"/><path d="M12 6.5v13"/></svg>',
      molecules: molecule(),
      revision: ouvre() + '<rect x="7.5" y="2.5" width="13" height="15" rx="2.2" opacity=".55"/><rect class="f" x="3.5" y="6.5" width="13" height="15" rx="2.2"/><path d="M7 14.3l2.2 2.2 4-4.4"/></svg>',
      reglages: engrenage(),
      retour: ouvre() + '<path d="M15 5l-7 7 7 7"/></svg>',
      ajout: ouvre(' stroke-width="2.2"') + '<path d="M12 5v14M5 12h14"/></svg>'
    };
  })();
  function poserIcones() {
    $$('.tabbar a').forEach((a) => { const sp = a.querySelector('.ti'); if (sp && ICONES[a.dataset.tab]) sp.innerHTML = ICONES[a.dataset.tab]; });
    $('#btn-back').innerHTML = ICONES.retour;
    $('#btn-add-card').innerHTML = ICONES.ajout;
  }
  poserIcones();

  /* ======================= Routage ======================= */
  const app = $('#app');
  let busy = false; // vrai pendant une session de révision ou quand on écrit

  function setChrome(title, tab, back) {
    $('#topbar-title').textContent = title;
    $$('.tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
    const b = $('#btn-back'); b.hidden = !back;
    b.onclick = () => { if (history.length > 1) history.back(); else location.hash = back; };
  }

  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [a, b] = h.split('/');
    busy = false;
    window.scrollTo(0, 0);
    $('#toast').classList.remove('show');
    if (!a) return viewHome();
    if (a === 'chapitre') return viewChapter(b);
    if (a === 'molecules') return viewMolecules();
    if (a === 'molecule') return viewMolecule(b);
    if (a === 'revision' && b === 'session') return viewSession();
    if (a === 'revision' && b === 'cartes') return viewCardList();
    if (a === 'revision') return viewRevision();
    if (a === 'reglages') return viewSettings();
    if (a === 'glossaire') return viewGlossaire();
    viewHome();
  }
  window.addEventListener('hashchange', route);

  /* ======================= Accueil / Sommaire ======================= */
  function viewHome() {
    setChrome('Bio Micro', 'cours');
    const done = CHAPITRES.filter((c) => S.chaptersDone[c.id]).length;
    const pct = CHAPITRES.length ? Math.round(done / CHAPITRES.length * 100) : 0;
    const due = totalDueCount();
    const next = CHAPITRES.find((c) => !S.chaptersDone[c.id]);
    let html = `
      <section class="card hero">
        <h2>Comprendre le vivant, de l'atome à l'organisme 🔬</h2>
        <p>${done} chapitre${done > 1 ? 's' : ''} terminé${done > 1 ? 's' : ''} sur ${CHAPITRES.length}</p>
        <div class="progress" style="margin:10px 0 14px"><i style="width:${pct}%"></i></div>
        <div class="row">
          ${next ? `<a class="btn" href="#/chapitre/${next.id}">${done ? 'Continuer' : 'Commencer'} : ch. ${next.num}</a>` : '<span>🎉 Tous les chapitres sont terminés !</span>'}
          ${due ? `<a class="btn" style="background:rgba(255,255,255,.18);color:#fff" href="#/revision">🧠 ${due} à réviser</a>` : ''}
        </div>
      </section>
      <p class="muted small">Chaque chapitre explique, avec des exemples concrets, ce qui se passe vraiment à l'échelle microscopique. À la fin : des notions à transformer en cartes de révision et des exercices de réflexion.</p>`;
    for (const p of PARTIES) {
      const chs = CHAPITRES.filter((c) => c.partie === p.num);
      const pd = chs.filter((c) => S.chaptersDone[c.id]).length;
      html += `<div class="partie"><div class="partie-head"><span class="emo">${p.emoji}</span><div><h3>Partie ${p.num} · ${esc(p.titre)}</h3><p>${esc(p.desc)} · ${pd}/${chs.length}</p></div></div>`;
      for (const c of chs) {
        html += `<a class="chap-link ${S.chaptersDone[c.id] ? 'done' : ''}" href="#/chapitre/${c.id}">
          <span class="num">${S.chaptersDone[c.id] ? '✓' : c.num}</span>
          <span class="t"><b>${c.emoji} ${esc(c.titre)}</b><span>${esc(c.sousTitre)} · ${esc(c.duree)}</span></span>
          <span class="arrow">›</span></a>`;
      }
      html += '</div>';
    }
    html += `<a class="chap-link" href="#/glossaire"><span class="num">📖</span><span class="t"><b>Glossaire</b><span>${GLOSS.length} termes techniques expliqués en détail</span></span><span class="arrow">›</span></a>`;
    html += `<a class="chap-link" href="#/molecules"><span class="num">💊</span><span class="t"><b>Médicaments & molécules du quotidien</b><span>${MOLECULES.length} fiches : comment ça marche à l'échelle moléculaire</span></span><span class="arrow">›</span></a>`;
    app.innerHTML = html;
  }

  /* ======================= Chapitre ======================= */
  const LVL = { comprendre: '🟢 Comprendre', appliquer: '🟡 Appliquer', approfondir: '🔴 Approfondir' };

  function notionsHtml(list, prefix, sourceLabel) {
    if (!list || !list.length) return '';
    let h = `<h2 class="section">🃏 Notions clés à retenir</h2>
      <p class="muted small">Ajoutez à votre paquet les notions que vous souhaitez mémoriser durablement. Elles reviendront au bon moment dans l'onglet Révision.</p>`;
    list.forEach((n, i) => {
      const sid = prefix + '-k' + i;
      const added = hasCard(sid);
      h += `<div class="notion"><div class="grow"><div class="q">${esc(n.q)}</div><div class="r">${esc(n.r)}</div></div>
        <button class="btn small ${added ? 'secondary' : ''}" data-add-notion="${i}" ${added ? 'disabled' : ''}>${added ? '✓ Ajoutée' : '＋ Carte'}</button></div>`;
    });
    h += `<button class="btn ghost block" data-add-all>＋ Ajouter toutes les notions</button>`;
    return h;
  }

  function bindNotions(list, prefix, sourceLabel, type) {
    $$('[data-add-notion]').forEach((b) => b.onclick = () => {
      const i = +b.dataset.addNotion; const n = list[i];
      if (addCard({ q: n.q, r: n.r, type: type || 'concept', source: sourceLabel, sourceId: prefix + '-k' + i })) {
        b.textContent = '✓ Ajoutée'; b.disabled = true; b.classList.add('secondary');
      }
    });
    const all = $('[data-add-all]');
    if (all) all.onclick = () => {
      let n = 0;
      list.forEach((x, i) => { if (addCard({ q: x.q, r: x.r, type: type || 'concept', source: sourceLabel, sourceId: prefix + '-k' + i }, true)) n++; });
      $$('[data-add-notion]').forEach((b) => { b.textContent = '✓ Ajoutée'; b.disabled = true; b.classList.add('secondary'); });
      toast(n ? `✅ ${n} carte${n > 1 ? 's' : ''} ajoutée${n > 1 ? 's' : ''}` : 'Toutes ces notions sont déjà dans votre paquet');
    };
  }

  function exercicesHtml(list, prefix) {
    if (!list || !list.length) return '';
    let h = `<h2 class="section">✍️ Exercices de réflexion</h2>
      <p class="muted small">Pas de QCM ici : rédigez votre réponse avec vos propres mots (elle est enregistrée), même en cas de doute. C'est l'effort de formulation qui permet d'apprendre. Comparez ensuite seulement avec les éléments de réponse.</p>`;
    list.forEach((e, i) => {
      const key = prefix + '-e' + i;
      const st = S.exercises[key] || {};
      h += `<div class="exo" data-exo="${i}" data-key="${key}">
        <span class="lvl ${e.niveau}">${LVL[e.niveau] || e.niveau}</span>
        <div class="question">${e.question}</div>
        <textarea placeholder="Votre réponse, avec vos propres mots…" aria-label="Votre réponse">${esc(st.answer || '')}</textarea>
        <div class="row" style="justify-content:space-between"><span class="saved-flag"></span></div>
        <div class="actions">
          ${e.indice ? '<button class="btn secondary small" data-act="indice">💡 Indice</button>' : ''}
          <button class="btn small" data-act="reponse">Voir les éléments de réponse</button>
        </div>
        <div class="reveal indice" hidden><b>💡 Indice :</b> ${e.indice || ''}</div>
        <div class="reveal reponse" hidden><b>✅ Éléments de réponse</b>${e.reponse}</div>
        <div class="eval" hidden>
          <div class="small muted" style="margin-bottom:6px">Comparez honnêtement avec votre réponse :</div>
          <div class="row">
            <button class="btn secondary small" data-eval="ok">👍 J'avais l'essentiel</button>
            <button class="btn secondary small" data-eval="partiel">🤏 En partie</button>
            <button class="btn secondary small" data-eval="ko">🔁 À retravailler</button>
            <button class="btn ghost small" data-act="carte">＋ En faire une carte</button>
          </div>
        </div>
      </div>`;
    });
    return h;
  }

  function bindExercices(list, prefix, sourceLabel) {
    $$('.exo').forEach((box) => {
      const i = +box.dataset.exo, key = box.dataset.key, e = list[i];
      const ta = $('textarea', box), flag = $('.saved-flag', box);
      const st = () => (S.exercises[key] = S.exercises[key] || {});
      let t;
      ta.addEventListener('focus', () => { busy = true; });
      ta.addEventListener('blur', () => { busy = false; });
      ta.addEventListener('input', () => {
        clearTimeout(t); flag.textContent = '…';
        t = setTimeout(() => { st().answer = ta.value; st().at = Date.now(); save(); flag.textContent = 'Réponse enregistrée ✓'; }, 500);
      });
      const showEval = () => {
        $('.eval', box).hidden = false;
        const ev = (S.exercises[key] || {}).eval;
        $$('[data-eval]', box).forEach((b) => b.classList.toggle('sel', b.dataset.eval === ev));
      };
      if ((S.exercises[key] || {}).revealed) { $('.reveal.reponse', box).hidden = false; showEval(); }
      box.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.act === 'indice') $('.reveal.indice', box).hidden = !$('.reveal.indice', box).hidden;
        if (b.dataset.act === 'reponse') {
          if (!ta.value.trim() && !(S.exercises[key] || {}).revealed && !b.dataset.confirmed) {
            b.dataset.confirmed = '1'; b.textContent = 'Voir quand même';
            toast("Essayez d'abord d'écrire quelque chose, même incomplet");
            return;
          }
          $('.reveal.reponse', box).hidden = false; st().revealed = true; save(); showEval();
          b.textContent = 'Éléments de réponse affichés';
        }
        if (b.dataset.eval) {
          st().eval = b.dataset.eval; save(); showEval();
          if (b.dataset.eval === 'ko') toast('Conseil : transformez cet exercice en carte pour le revoir', 'Créer la carte', () => openExoCard());
          else toast('Noté !');
        }
        if (b.dataset.act === 'carte') openExoCard();
      });
      function openExoCard() {
        openCardEditor({ q: stripHtml(e.question), r: stripHtml(e.reponse), type: 'concept', source: sourceLabel, sourceId: key });
      }
    });
  }

  /* ---------- Schémas (figures SVG) ---------- */
  const SCHEMAS = window.SCHEMAS || {};
  function figureHtml(key) {
    const f = SCHEMAS[key];
    if (!f) return '';
    return `<div class="fig-img" role="img" aria-label="${esc(f.titre || '')}">${f.svg}</div>` +
      `<figcaption>${f.titre ? '<b>' + esc(f.titre) + '.</b> ' : ''}${f.legende || ''}<span class="fig-zoom">🔍 Toucher pour agrandir</span></figcaption>`;
  }
  function renderFigures(root) {
    $$('figure[data-schema]', root).forEach((fig) => {
      const key = fig.dataset.schema;
      if (!SCHEMAS[key]) { fig.remove(); return; }
      fig.classList.add('fig');
      fig.innerHTML = figureHtml(key);
      fig.onclick = () => openFigure(key);
    });
  }
  function openFigure(key) {
    const f = SCHEMAS[key]; if (!f) return;
    const root = $('#modal-root');
    root.innerHTML = `<div class="modal-backdrop fig-modal"><div class="modal" role="dialog" aria-modal="true">
      <div class="row" style="margin-bottom:8px"><b style="flex:1">${esc(f.titre || 'Schéma')}</b><button class="icon-btn" id="fig-close" aria-label="Fermer">✕</button></div>
      <div class="fig-big">${f.svg}</div>
      ${f.legende ? `<p class="small muted" style="margin:10px 0 0">${f.legende}</p>` : ''}
    </div></div>`;
    const close = () => { root.innerHTML = ''; };
    $('#fig-close').onclick = close;
    $('.modal-backdrop', root).onclick = (e) => { if (e.target.classList.contains('modal-backdrop')) close(); };
  }

  /* ======================= Vocabulaire (glossaire) ======================= */
  // Les termes techniques sont surlignés dans le texte ; un toucher ouvre une définition détaillée.
  const GLOSS = (window.GLOSSAIRE || []).slice().sort((a, b) => a.t.localeCompare(b.t, 'fr'));
  const GLOSS_BY_ID = {};
  GLOSS.forEach((g) => { GLOSS_BY_ID[g.id] = g; });
  const PETITS = new Set(['de', 'du', 'des', 'à', 'la', 'le', 'les', 'en', "d'", 'et', 'par', 'au', 'aux']);
  function pluriels(f) {
    const pl = (x) => {
      if (/[sxz]$/i.test(x) || PETITS.has(x.toLowerCase()) || /[⁺⁻₀-₉]$/.test(x) || (x.length > 1 && x === x.toUpperCase())) return x;
      if (/al$/.test(x)) return x.slice(0, -2) + 'aux';
      if (/eau$/.test(x)) return x + 'x';
      return x + 's';
    };
    const w = f.split(' ');
    return [f, [pl(w[0])].concat(w.slice(1)).join(' '), w.map(pl).join(' ')];
  }
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let glossRe = null, glossCsRe = null;
  const formToId = {}, formCsToId = {};
  function buildGlossRe() {
    const ci = [], cs = [];
    GLOSS.forEach((g) => (g.f || [g.t]).forEach((f) => {
      const forms = g.cs ? [f] : pluriels(f);
      forms.forEach((x) => {
        if (g.cs) { formCsToId[x] = g.id; cs.push(x); }
        else { formToId[x.toLowerCase()] = g.id; ci.push(x.toLowerCase()); }
      });
    }));
    const mk = (arr, fl) => arr.length ? new RegExp('(?<![\\p{L}\\p{N}_-])(' + [...new Set(arr)].sort((a, b) => b.length - a.length).map(escRe).join('|').replace(/'/g, "['’]") + ')(?![\\p{L}\\p{N}_])', fl) : null;
    glossRe = mk(ci, 'giu'); glossCsRe = mk(cs, 'gu');
  }
  function findTerms(text) {
    if (!glossRe) buildGlossRe();
    const hits = [];
    for (const [re, csmode] of [[glossRe, false], [glossCsRe, true]]) {
      if (!re) continue;
      re.lastIndex = 0; let m;
      while ((m = re.exec(text))) {
        const key = csmode ? m[1] : m[1].toLowerCase().replace(/’/g, "'");
        const id = csmode ? formCsToId[key] : formToId[key];
        if (id) hits.push({ i: m.index, n: m[1].length, id });
      }
    }
    hits.sort((a, b) => a.i - b.i || b.n - a.n);
    const out = []; let end = -1;
    hits.forEach((h) => { if (h.i >= end) { out.push(h); end = h.i + h.n; } });
    return out;
  }
  const GLOSS_SKIP = 'a, button, h1, h2, h3, h4, figure, .schema, dt, .box-title, code, th, .gloss, .objectifs, svg, textarea';
  // Surligne la première occurrence de chaque terme dans le texte (une seule fois par page).
  // ctx : identifiant de la page (ex. 'c14') ; certains termes ambigus ne sont surlignés que dans leurs chapitres (option ctx).
  function surlignerVocabulaire(root, exclure, ctx) {
    if (!root || !GLOSS.length) return [];
    const trouves = new Set();
    let vus = new Set();
    const traiterBloc = (bloc) => {
      const walker = document.createTreeWalker(bloc, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (n.parentElement && n.parentElement.closest(GLOSS_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
      });
      const nodes = []; let n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach((node) => {
        const text = node.nodeValue;
        const hits = findTerms(text).filter((h) => h.id !== exclure && !vus.has(h.id) && (!GLOSS_BY_ID[h.id].ctx || GLOSS_BY_ID[h.id].ctx.includes(ctx)));
        if (!hits.length) return;
        const frag = document.createDocumentFragment(); let pos = 0;
        hits.forEach((h) => {
          if (vus.has(h.id)) return;
          vus.add(h.id); trouves.add(h.id);
          frag.appendChild(document.createTextNode(text.slice(pos, h.i)));
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'gloss'; b.dataset.g = h.id;
          b.textContent = text.slice(h.i, h.i + h.n);
          frag.appendChild(b); pos = h.i + h.n;
        });
        frag.appendChild(document.createTextNode(text.slice(pos)));
        node.parentNode.replaceChild(frag, node);
      });
    };
    Array.from(root.children).forEach((child) => {
      if (child.matches('.objectifs, figure')) return;
      traiterBloc(child);
    });
    return GLOSS.filter((g) => trouves.has(g.id)).map((g) => g.id);
  }
  function lexiqueHtml(ids) {
    if (!ids.length) return '';
    return `<details class="card lexique"><summary><b>📖 Lexique du chapitre</b> <span class="muted small">(${ids.length} termes)</span></summary>
      <p class="small muted" style="margin:8px 0">Les mots surlignés dans le texte ouvrent leur définition. Ils sont tous rassemblés ici.</p>
      <div class="tags">${ids.map((id) => `<button type="button" class="gloss-chip" data-g="${id}">${esc(GLOSS_BY_ID[id].t)}</button>`).join('')}</div></details>`;
  }
  let glossPile = [];
  function ouvrirDefinition(id, depuisDefinition) {
    const g = GLOSS_BY_ID[id]; if (!g) return;
    if (!depuisDefinition) glossPile = [];
    glossPile.push(id);
    const root = $('#modal-root');
    const wiki = 'https://fr.wikipedia.org/w/index.php?title=Sp%C3%A9cial:Recherche&go=Go&search=' + encodeURIComponent(g.w || g.t);
    const web = 'https://www.google.com/search?q=' + encodeURIComponent((g.w || g.t) + ' biologie définition');
    const sid = 'g-' + g.id;
    root.innerHTML = `<div class="modal-backdrop"><div class="modal gloss-modal" role="dialog" aria-modal="true" aria-labelledby="gl-t">
      <div class="row" style="margin-bottom:6px">
        ${glossPile.length > 1 ? '<button class="icon-btn" id="gl-back" aria-label="Définition précédente">←</button>' : ''}
        <div style="flex:1"><div class="kicker">Vocabulaire</div><h3 id="gl-t" style="margin:0">${esc(g.t)}</h3></div>
        <button class="icon-btn" id="gl-close" aria-label="Fermer">✕</button></div>
      <div class="gloss-def content"><div>${g.d}</div></div>
      <div class="actions" style="justify-content:flex-start">
        <a class="btn small" href="${wiki}" target="_blank" rel="noopener">📚 Wikipédia</a>
        <a class="btn secondary small" href="${web}" target="_blank" rel="noopener">🔎 Rechercher sur Internet</a>
        <button class="btn ghost small" id="gl-card" ${hasCard(sid) ? 'disabled' : ''}>${hasCard(sid) ? '✓ Dans le paquet' : '＋ Carte'}</button>
      </div></div></div>`;
    surlignerVocabulaire($('.gloss-def', root), g.id);
    const close = () => { root.innerHTML = ''; glossPile = []; };
    $('#gl-close').onclick = close;
    $('.modal-backdrop', root).onclick = (e) => {
      if (e.target.classList.contains('modal-backdrop')) return close();
      const b = e.target.closest('.gloss'); if (b) ouvrirDefinition(b.dataset.g, true);
    };
    if ($('#gl-back')) $('#gl-back').onclick = (e) => { e.stopPropagation(); glossPile.pop(); const prev = glossPile.pop(); ouvrirDefinition(prev, true); };
    $('#gl-card').onclick = (e) => {
      e.stopPropagation();
      if (addCard({ q: `${g.t} : de quoi s'agit-il et comment cela fonctionne-t-il ?`, r: stripHtml(g.d), type: 'concept', source: '📖 Vocabulaire', sourceId: sid })) {
        e.target.textContent = '✓ Dans le paquet'; e.target.disabled = true; updateBadge();
      }
    };
  }
  function bindVocabulaire(root) {
    root.addEventListener('click', (e) => {
      const b = e.target.closest('.gloss, .gloss-chip');
      if (!b || !root.contains(b) || b.closest('.modal')) return;
      e.preventDefault(); e.stopPropagation();
      ouvrirDefinition(b.dataset.g);
    });
  }
  bindVocabulaire(document.getElementById('app'));

  let glossQuery = '';
  function viewGlossaire() {
    setChrome('Glossaire', 'cours', '#/');
    app.innerHTML = `<div class="chap-header"><h2>📖 Glossaire</h2><p>${GLOSS.length} termes techniques expliqués. Toucher un mot pour afficher sa définition.</p></div>
      <input type="search" id="gl-q" placeholder="Rechercher un terme…" value="${esc(glossQuery)}" style="margin-bottom:10px">
      <div id="gl-list"></div>`;
    const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const draw = () => {
      const q = norm(glossQuery.trim());
      const items = !q ? GLOSS : GLOSS.filter((g) => norm(g.t).includes(q)).concat(GLOSS.filter((g) => !norm(g.t).includes(q) && norm(stripHtml(g.d)).includes(q)));
      let h = '', lettre = '';
      items.forEach((g, k) => {
        const L = q ? (norm(g.t).includes(q) ? 'Termes' : 'Cités dans une définition') : norm(g.t)[0].toUpperCase();
        if (L !== lettre) { lettre = L; h += `<h3 class="section gl-lettre">${L.length > 1 || /[A-Z]/.test(L) ? L : '#'}</h3>`; }
        h += `<button type="button" class="gloss-row" data-g="${g.id}"><b>${esc(g.t)}</b><span>${esc(stripHtml(g.d).slice(0, 110))}…</span></button>`;
      });
      $('#gl-list').innerHTML = h || '<p class="empty">Aucun résultat.</p>';
    };
    draw();
    $('#gl-q').oninput = (e) => { glossQuery = e.target.value; draw(); };
    $('#gl-list').onclick = (e) => { const b = e.target.closest('.gloss-row'); if (b) ouvrirDefinition(b.dataset.g); };
  }

  function viewChapter(id) {
    const c = CHAPITRES.find((x) => x.id === id);
    if (!c) return viewHome();
    const p = PARTIES.find((x) => x.num === c.partie) || {};
    setChrome(`Ch. ${c.num} · ${c.titre}`, 'cours', '#/');
    const idx = CHAPITRES.indexOf(c);
    const prev = CHAPITRES[idx - 1], next = CHAPITRES[idx + 1];
    const label = `Ch. ${c.num} · ${c.titre}`;
    app.innerHTML = `
      <div class="chap-header">
        <div class="kicker">Partie ${p.num} · ${esc(p.titre || '')}</div>
        <h2>${c.emoji} ${esc(c.titre)}</h2>
        <p>${esc(c.sousTitre)} · ⏱ ${esc(c.duree)}</p>
      </div>
      <article class="content">${c.contenu}</article>
      <div id="lexique"></div>
      ${notionsHtml(c.cartes, c.id, label)}
      ${exercicesHtml(c.exercices, c.id)}
      <div class="card" style="margin-top:20px">
        <button class="btn block ${S.chaptersDone[c.id] ? 'secondary' : ''}" id="btn-done">${S.chaptersDone[c.id] ? '✓ Chapitre terminé (annuler)' : "✓ J'ai terminé ce chapitre"}</button>
      </div>
      <div class="pager">
        ${prev ? `<a href="#/chapitre/${prev.id}"><small>← Précédent</small>${esc(prev.titre)}</a>` : '<span style="flex:1"></span>'}
        ${next ? `<a class="next" href="#/chapitre/${next.id}"><small>Suivant →</small>${esc(next.titre)}</a>` : '<span style="flex:1"></span>'}
      </div>`;
    renderFigures(app);
    $('#lexique').outerHTML = lexiqueHtml(surlignerVocabulaire($('.content', app), null, c.id));
    bindNotions(c.cartes || [], c.id, label);
    bindExercices(c.exercices || [], c.id, label);
    $('#btn-done').onclick = () => {
      if (S.chaptersDone[c.id]) delete S.chaptersDone[c.id]; else S.chaptersDone[c.id] = Date.now();
      save(); viewChapter(id);
      if (S.chaptersDone[c.id]) toast('Bravo ! 🎉' + (next ? ' Prochain : ' + next.titre : ''));
    };
    // liens internes vers molécules et chapitres dans le contenu
    $$('.content a[data-mol]').forEach((a) => a.href = '#/molecule/' + a.dataset.mol);
    $$('.content a[data-chap]').forEach((a) => a.href = '#/chapitre/' + a.dataset.chap);
  }

  /* ======================= Molécules ======================= */
  let molFilter = 'tous', molQuery = '';
  function viewMolecules() {
    setChrome('Médicaments & molécules', 'molecules');
    const cats = [['tous', 'Toutes'], ['medicament', '💊 Médicaments'], ['quotidien', '☕ Quotidien']];
    app.innerHTML = `
      <p class="muted small" style="margin-top:0">Pour chaque molécule : sa cible dans le corps, ce qui se passe à l'échelle moléculaire, où on la trouve, et pourquoi elle a ces effets secondaires.</p>
      <div class="box attention small"><span class="box-title">⚠️ Contenu éducatif</span>Ces fiches expliquent des mécanismes. Elles ne remplacent ni un médecin ni un pharmacien, ni la notice du médicament.</div>
      <input type="search" id="mol-q" placeholder="Rechercher (ex : caféine, Doliprane, douleur…)" value="${esc(molQuery)}" style="margin-bottom:10px">
      <div class="filters">${cats.map(([k, l]) => `<button class="chip ${molFilter === k ? 'on' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
      <div class="mol-grid" id="mol-grid"></div>`;
    const render = () => {
      const q = molQuery.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      const list = MOLECULES.filter((m) => (molFilter === 'tous' || m.categorie === molFilter) &&
        (!q || [m.nom, m.classe, m.enBref, (m.produits || []).join(' ')].join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q)));
      $('#mol-grid').innerHTML = list.map((m) => `
        <a class="mol-link" href="#/molecule/${m.id}">
          <div class="top"><span class="emo">${m.emoji}</span><div><b>${esc(m.nom)}</b><div class="cls">${esc(m.classe)}</div></div></div>
          <div class="prod">${esc(m.enBref)}</div>
        </a>`).join('') || '<p class="empty">Aucun résultat.</p>';
    };
    render();
    $('#mol-q').oninput = (e) => { molQuery = e.target.value; render(); };
    $$('.chip').forEach((b) => b.onclick = () => { molFilter = b.dataset.f; $$('.chip').forEach((x) => x.classList.toggle('on', x === b)); render(); });
  }

  function viewMolecule(id) {
    const m = MOLECULES.find((x) => x.id === id);
    if (!m) return viewMolecules();
    setChrome(m.nom, 'molecules', '#/molecules');
    const label = '💊 ' + m.nom;
    app.innerHTML = `
      <div class="chap-header">
        <div class="kicker">${m.categorie === 'medicament' ? 'Médicament' : 'Molécule du quotidien'} · ${esc(m.classe)}</div>
        <h2>${m.emoji} ${esc(m.nom)}</h2>
        <p>${esc(m.enBref)}</p>
      </div>
      <div class="card">
        <dl class="idcard">
          ${m.formule ? `<dt>Formule</dt><dd><span class="formule">${m.formule}</span></dd>` : ''}
          ${m.cible ? `<dt>Cible</dt><dd>${m.cible}</dd>` : ''}
          ${m.chapitres ? `<dt>Voir aussi</dt><dd>${m.chapitres.map((cid) => { const c = CHAPITRES.find((x) => x.id === cid); return c ? `<a href="#/chapitre/${c.id}">Ch. ${c.num}</a>` : ''; }).join(', ')}</dd>` : ''}
        </dl>
        <div class="small muted" style="margin-top:10px">Où la trouver :</div>
        <div class="tags">${(m.produits || []).map((p) => `<span class="tag">${esc(p)}</span>`).join('')}</div>
      </div>
      ${SCHEMAS['mol-' + m.id] ? `<figure data-schema="mol-${m.id}"></figure>` : ''}
      <article class="content">${m.contenu}</article>
      ${notionsHtml(m.cartes, 'mol-' + m.id, label)}
      ${exercicesHtml(m.exercices, 'mol-' + m.id)}`;
    renderFigures(app);
    surlignerVocabulaire($('article.content', app));
    bindNotions(m.cartes || [], 'mol-' + m.id, label, 'molecule');
    bindExercices(m.exercices || [], 'mol-' + m.id, label);
    $$('.content a[data-mol]').forEach((a) => a.href = '#/molecule/' + a.dataset.mol);
    $$('.content a[data-chap]').forEach((a) => a.href = '#/chapitre/' + a.dataset.chap);
  }

  /* ======================= Révision ======================= */
  const TYPES = { concept: '🧩 Concept', pratique: '✅ Bonne pratique', molecule: '💊 Molécule', autre: '📝 Autre' };

  function viewRevision() {
    setChrome('Révision', 'revision');
    const all = Object.values(S.cards);
    const due = dueCards();
    const learn = due.filter((c) => c.state !== 'review').length;
    const rev = due.length - learn;
    const nNew = newAvailable();
    const total = due.length + nNew;
    const today = S.reviewLog[dayStr()] || 0;
    // heatmap 30 derniers jours (2 lignes de 15)
    let heat = '';
    for (let i = 29; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const n = S.reviewLog[dayStr(d)] || 0;
      heat += `<i class="${n === 0 ? '' : n < 10 ? 'l1' : n < 30 ? 'l2' : 'l3'}" title="${dayStr(d)} : ${n}"></i>`;
    }
    const notifOff = !('Notification' in window) || Notification.permission !== 'granted';
    app.innerHTML = `
      <section class="card hero">
        <h2>${total ? `${total} carte${total > 1 ? 's' : ''} à réviser` : 'Rien à réviser pour l\'instant ✨'}</h2>
        <p>${total ? `${nNew} nouvelle${nNew > 1 ? 's' : ''} · ${learn} en apprentissage · ${rev} à revoir` : (all.length ? 'Revenez demain, ou ajoutez de nouvelles notions depuis les chapitres.' : 'Votre paquet est vide : ouvrez un chapitre et ajoutez des notions clés.')}</p>
        ${total ? '<a class="btn" style="margin-top:14px" href="#/revision/session">▶ Commencer la révision</a>' : ''}
      </section>
      ${notifOff ? '<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/reglages">🔔 <b>Activer le rappel de 20h</b><div class="small muted">Pour ne jamais oublier la révision quotidienne →</div></a>' : ''}
      <div class="stats">
        <div class="stat"><b>${all.length}</b><span>cartes</span></div>
        <div class="stat"><b>${today}</b><span>révisées aujourd'hui</span></div>
        <div class="stat"><b>${streak()}🔥</b><span>jours d'affilée</span></div>
      </div>
      <div class="card"><div class="small muted">Activité des 30 derniers jours</div><div class="heat">${heat}</div></div>
      <div class="row" style="margin-bottom:14px">
        <button class="btn" id="rv-add">＋ Nouvelle carte</button>
        <a class="btn secondary" href="#/revision/cartes">📇 Gérer mes cartes</a>
      </div>
      <div class="card small">
        <b>Comment ça marche ?</b>
        <p style="margin:6px 0 0">C'est la <b>répétition espacée</b> (comme Anki). Chaque carte revient juste avant d'être oubliée. Lisez la question, <b>répondez mentalement</b>, puis retournez la carte et évaluez-vous honnêtement :</p>
        <ul style="margin:6px 0 0;padding-left:18px">
          <li><b>À revoir</b> : réponse inconnue, elle revient dans quelques minutes.</li>
          <li><b>Difficile</b> : trouvé mais avec effort, l'intervalle augmente peu.</li>
          <li><b>Bien</b> : trouvé correctement, l'intervalle est multiplié (≈ ×2,5).</li>
          <li><b>Facile</b> : évident, la carte part encore plus loin.</li>
        </ul>
        <p style="margin:6px 0 0">Mieux vaut <b>10 minutes chaque jour</b> qu'une heure par semaine.</p>
      </div>`;
    $('#rv-add').onclick = () => openCardEditor({});
  }

  function viewCardList() {
    setChrome('Mes cartes', 'revision', '#/revision');
    let q = '', type = 'tous';
    app.innerHTML = `
      <input type="search" id="cl-q" placeholder="Rechercher dans mes cartes…" style="margin-bottom:10px">
      <div class="filters">${[['tous', 'Toutes'], ...Object.entries(TYPES)].map(([k, l]) => `<button class="chip ${k === 'tous' ? 'on' : ''}" data-t="${k}">${l}</button>`).join('')}</div>
      <div id="cl"></div>`;
    const render = () => {
      const now = Date.now();
      const list = Object.values(S.cards)
        .filter((c) => (type === 'tous' || c.type === type) && (!q || (c.q + ' ' + c.r + ' ' + c.source).toLowerCase().includes(q)))
        .sort((a, b) => b.created - a.created);
      $('#cl').innerHTML = list.length ? list.map((c) => `
        <div class="card-list-item" data-id="${c.id}">
          <div class="q">${esc(c.q)}</div>
          <div class="meta">${TYPES[c.type] || ''} · ${esc(c.source || 'Perso')} · ${c.state === 'new' ? 'nouvelle' : c.due <= now ? 'à revoir' : 'dans ' + fmtInterval(c.due - now)}</div>
        </div>`).join('') : `<div class="empty"><div class="big">🃏</div>Aucune carte.<br>Ajoutez des notions depuis les chapitres ou créez vos propres cartes avec le bouton ＋ en haut.</div>`;
      $$('.card-list-item').forEach((el) => el.onclick = () => openCardEditor(S.cards[el.dataset.id], render));
    };
    render();
    $('#cl-q').oninput = (e) => { q = e.target.value.toLowerCase(); render(); };
    $$('.chip').forEach((b) => b.onclick = () => { type = b.dataset.t; $$('.chip').forEach((x) => x.classList.toggle('on', x === b)); render(); });
  }

  function viewSession() {
    setChrome('Session de révision', 'revision', '#/revision');
    busy = true;
    // Construction de la file : cartes dues + nouvelles du jour
    const due = dueCards().sort((a, b) => a.due - b.due);
    const fresh = Object.values(S.cards).filter((c) => c.state === 'new').sort((a, b) => a.created - b.created).slice(0, newAvailable());
    let queue = [];
    // on intercale les nouvelles parmi les révisions
    const revs = due.slice(0, S.settings.maxReviews);
    const step = fresh.length ? Math.max(1, Math.floor(revs.length / fresh.length)) : 0;
    let fi = 0;
    revs.forEach((c, i) => { queue.push(c.id); if (step && (i + 1) % step === 0 && fi < fresh.length) queue.push(fresh[fi++].id); });
    while (fi < fresh.length) queue.push(fresh[fi++].id);
    let doneCount = 0;
    const startedAt = Date.now();

    function counts() {
      let n = 0, l = 0, r = 0;
      queue.forEach((id) => { const c = S.cards[id]; if (!c) return; if (c.state === 'new') n++; else if (c.state === 'review') r++; else l++; });
      return `<span class="cnt"><b class="n">${n}</b><b class="l">${l}</b><b class="r">${r}</b></span>`;
    }

    function show() {
      queue = queue.filter((id) => S.cards[id]);
      if (!queue.length) {
        busy = false;
        const mins = Math.max(1, Math.round((Date.now() - startedAt) / MIN));
        app.innerHTML = `<div class="empty"><div class="big">🎉</div><h2>Session terminée !</h2>
          <p>${doneCount} réponse${doneCount > 1 ? 's' : ''} en ${mins} min. Série : ${streak()} jour${streak() > 1 ? 's' : ''} 🔥</p>
          <p>Le cerveau consolide les souvenirs pendant le sommeil : c'est précisément pour cette raison que réviser un peu chaque jour est efficace.</p>
          <a class="btn" href="#/revision">Retour</a></div>`;
        return;
      }
      // prochaine carte : la première dont l'échéance est passée, sinon la plus proche (apprentissage anticipé)
      const now = Date.now();
      let idx = queue.findIndex((id) => S.cards[id].state === 'new' || S.cards[id].due <= now || S.cards[id].state === 'review');
      if (idx < 0) { idx = 0; queue.sort((a, b) => S.cards[a].due - S.cards[b].due); }
      const id = queue[idx];
      const c = S.cards[id];
      app.innerHTML = `
        <div class="session-top"><span>${counts()}</span><span>${TYPES[c.type] || ''}</span></div>
        <div class="flash-wrap">
          <div class="flash">
            <div class="src">${esc(c.source || 'Carte perso')}</div>
            <div class="front">${esc(c.q)}</div>
            <div id="back" hidden><hr><div class="back">${esc(c.r)}</div></div>
          </div>
          <div id="actions" style="margin-top:14px">
            <button class="btn block" id="show">Afficher la réponse</button>
          </div>
        </div>
        <div class="row" style="margin-top:14px;justify-content:center">
          <button class="btn ghost small" id="edit">✏️ Modifier</button>
          <button class="btn ghost small" id="skip">⏭ Plus tard</button>
        </div>`;
      $('#show').onclick = reveal;
      $('#edit').onclick = () => openCardEditor(c, () => show());
      $('#skip').onclick = () => { queue.splice(idx, 1); queue.push(id); show(); };
      function reveal() {
        $('#back').hidden = false;
        const labels = [[1, 'À revoir', 'g-again'], [2, 'Difficile', 'g-hard'], [3, 'Bien', 'g-good'], [4, 'Facile', 'g-easy']];
        $('#actions').innerHTML = `<div class="grades">${labels.map(([g, l, cls]) =>
          `<button class="btn ${cls}" data-g="${g}">${l}<small>${fmtInterval(schedule(c, g).delay)}</small></button>`).join('')}</div>`;
        $$('[data-g]').forEach((b) => b.onclick = () => answer(+b.dataset.g));
      }
      function answer(g) {
        const wasNew = c.state === 'new';
        const res = schedule(c, g).card;
        S.cards[id] = res;
        const k = dayStr();
        S.reviewLog[k] = (S.reviewLog[k] || 0) + 1;
        if (wasNew) S.newLog[k] = (S.newLog[k] || 0) + 1;
        doneCount++;
        queue.splice(idx, 1);
        // la carte revient dans la session si elle est encore en apprentissage aujourd'hui
        if (res.state !== 'review' && res.due <= endOfToday()) queue.push(id);
        save();
        show();
      }
      // raccourcis clavier (ordinateur)
      document.onkeydown = (e) => {
        if (!location.hash.includes('session')) { document.onkeydown = null; return; }
        if (document.querySelector('.modal-backdrop')) return;
        if ((e.key === ' ' || e.key === 'Enter') && $('#show')) { e.preventDefault(); reveal(); }
        else if (['1', '2', '3', '4'].includes(e.key) && $('[data-g]')) answer(+e.key);
      };
    }
    show();
  }

  /* ======================= Éditeur de carte ======================= */
  function openCardEditor(card, onDone) {
    const editing = !!(card && card.id && S.cards[card.id]);
    const c = Object.assign({ q: '', r: '', type: 'concept', source: '' }, card || {});
    if (!editing && !c.source) {
      const h = location.hash;
      const m = h.match(/chapitre\/(\w+)/), mm = h.match(/molecule\/([\w-]+)/);
      if (m) { const ch = CHAPITRES.find((x) => x.id === m[1]); if (ch) c.source = `Ch. ${ch.num} · ${ch.titre}`; }
      if (mm) { const mo = MOLECULES.find((x) => x.id === mm[1]); if (mo) { c.source = '💊 ' + mo.nom; c.type = 'molecule'; } }
    }
    const root = $('#modal-root');
    root.innerHTML = `<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true">
      <h3>${editing ? 'Modifier la carte' : 'Nouvelle carte'}</h3>
      <label for="ce-q">Question (recto)</label>
      <textarea id="ce-q" placeholder="Ex : Pourquoi l'huile ne se mélange pas à l'eau ?">${esc(c.q)}</textarea>
      <label for="ce-r">Réponse (verso)</label>
      <textarea id="ce-r" placeholder="Réponse courte et précise">${esc(c.r)}</textarea>
      <label for="ce-t">Type</label>
      <select id="ce-t">${Object.entries(TYPES).map(([k, l]) => `<option value="${k}" ${c.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label for="ce-s">Source / thème (facultatif)</label>
      <input type="text" id="ce-s" value="${esc(c.source)}" placeholder="Ex : Ch. 2 · L'eau">
      <p class="small muted">💡 Une bonne carte = <b>une seule idée</b>, une question précise, une réponse courte. Préférez « Pourquoi… ? » et « Comment… ? » aux définitions par cœur.</p>
      <div class="actions">
        ${editing ? '<button class="btn danger" id="ce-del">Supprimer</button><button class="btn secondary" id="ce-reset">Réinitialiser</button><span class="spacer"></span>' : ''}
        <button class="btn secondary" id="ce-cancel">Annuler</button>
        <button class="btn" id="ce-save">${editing ? 'Enregistrer' : 'Ajouter'}</button>
      </div></div></div>`;
    const close = () => { root.innerHTML = ''; };
    $('.modal-backdrop', root).onclick = (e) => { if (e.target.classList.contains('modal-backdrop')) close(); };
    $('#ce-cancel').onclick = close;
    setTimeout(() => $('#ce-q').focus(), 50);
    $('#ce-save').onclick = () => {
      const q = $('#ce-q').value.trim(), r = $('#ce-r').value.trim();
      if (!q || !r) { toast('Il faut une question et une réponse'); return; }
      const data = { q, r, type: $('#ce-t').value, source: $('#ce-s').value.trim() };
      if (editing) { Object.assign(S.cards[c.id], data, { perso: true }); save(); toast('Carte enregistrée'); }
      else addCard(Object.assign(data, c.sourceId ? { sourceId: c.sourceId } : {}));
      close(); if (onDone) onDone();
    };
    if (editing) {
      $('#ce-del').onclick = () => { if (confirm('Supprimer définitivement cette carte ?')) { delete S.cards[c.id]; save(); close(); toast('Carte supprimée'); if (onDone) onDone(); } };
      $('#ce-reset').onclick = () => { if (confirm('Remettre cette carte à zéro (comme une nouvelle carte) ?')) { Object.assign(S.cards[c.id], { state: 'new', step: 0, due: 0, interval: 0, ease: 2.5, reps: 0, lapses: 0 }); save(); close(); toast('Carte réinitialisée'); if (onDone) onDone(); } };
    }
  }
  $('#btn-add-card').onclick = () => openCardEditor({});

  /* ======================= Réglages & notifications ======================= */
  function urlB64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const raw = atob(base64); const arr = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; ++i) arr[i] = raw.charCodeAt(i);
    return arr;
  }

  async function enableNotifications() {
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
      toast("Ce navigateur ne gère pas les notifications. Sur iPhone, installez d'abord l'application sur l'écran d'accueil.", null, null, 6000);
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') { toast('Notifications refusées. Elles peuvent être réactivées dans les réglages du téléphone.', null, null, 5000); return viewSettings(); }
    const reg = await navigator.serviceWorker.ready;
    // 1) Push (fiable, heure précise) via GitHub Actions
    try {
      if ('pushManager' in reg && CFG.VAPID_PUBLIC_KEY) {
        let sub = await reg.pushManager.getSubscription();
        if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8Array(CFG.VAPID_PUBLIC_KEY) });
        S.pushSubscription = sub.toJSON(); save();
      }
    } catch (e) { console.warn('push', e); toast("Abonnement push impossible ici : " + e.message, null, null, 5000); }
    // 2) Secours : synchronisation périodique (Android / Chrome, appli installée)
    try {
      if ('periodicSync' in reg) {
        const st = await navigator.permissions.query({ name: 'periodic-background-sync' });
        if (st.state === 'granted') await reg.periodicSync.register('rappel-revision', { minInterval: 6 * 60 * MIN });
      }
    } catch (e) { /* non supporté */ }
    viewSettings();
  }

  async function testNotification() {
    const reg = await navigator.serviceWorker.ready;
    const n = totalDueCount();
    reg.showNotification('Bio Micro · Test', {
      body: n ? `${n} carte${n > 1 ? 's' : ''} à réviser. Les notifications fonctionnent ✅` : 'Les notifications fonctionnent ✅',
      icon: './icons/icon-192.png', badge: './icons/icon-192.png', data: { url: './#/revision' }
    });
  }

  function viewSettings() {
    setChrome('Réglages', 'reglages');
    const perm = ('Notification' in window) ? Notification.permission : 'unsupported';
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const subJson = S.pushSubscription ? JSON.stringify(S.pushSubscription) : '';
    app.innerHTML = `
      <h2 class="section" style="margin-top:4px">🔔 Rappel quotidien à ${CFG.HEURE_RAPPEL || 20}h</h2>
      <div class="card stack">
        ${!standalone ? `<div class="box attention small" style="margin:0"><span class="box-title">Installer d'abord l'application</span>${isIOS ? "Sur iPhone, les notifications ne marchent que si l'appli est sur l'écran d'accueil : bouton Partager ⬆️ → « Sur l'écran d'accueil », puis ouvrir l'application depuis son icône." : "Menu du navigateur ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »), puis ouvrir l'application depuis son icône."}</div>` : ''}
        <div>État : <b>${perm === 'granted' ? '✅ autorisées' : perm === 'denied' ? '⛔ bloquées (à réactiver dans les réglages du téléphone)' : perm === 'unsupported' ? 'non disponibles sur ce navigateur' : 'pas encore activées'}</b>
        ${S.pushSubscription ? ' · abonnement push ✅' : ''}</div>
        <div class="row">
          <button class="btn" id="st-notif">${S.pushSubscription ? 'Renouveler l\'abonnement' : 'Activer les notifications'}</button>
          ${perm === 'granted' ? '<button class="btn secondary" id="st-test">Tester</button>' : ''}
        </div>
        ${subJson ? `
          <details ${localStorage.getItem('biomicro.subCopied') ? '' : 'open'}>
            <summary><b>Dernière étape (une seule fois) : relier le téléphone au rappel de 20h</b></summary>
            <ol class="steps small" style="margin-top:8px">
              <li>Copier le code ci-dessous.</li>
              <li>Sur GitHub, dans le dépôt : <b>Settings → Secrets and variables → Actions → New repository secret</b>.</li>
              <li>Nom : <code>PUSH_SUBSCRIPTION</code>, valeur : le code copié. Enregistrer.</li>
              <li>Onglet <b>Actions</b> → « Rappel de révision » → <b>Run workflow</b> avec l'option test, pour vérifier tout de suite.</li>
            </ol>
            <code class="copy" id="sub-json">${esc(subJson)}</code>
            <button class="btn secondary small" id="st-copy" style="margin-top:8px">📋 Copier</button>
            <p class="small muted">Ce code identifie le téléphone auprès du service de notifications. Il doit rester privé (il va dans un « Secret », jamais dans les fichiers du site).</p>
          </details>` : ''}
      </div>

      <h2 class="section">🃏 Révision</h2>
      <div class="card stack">
        <label class="small" for="st-new"><b>Nouvelles cartes par jour</b></label>
        <input type="number" id="st-new" min="0" max="100" value="${S.settings.newPerDay}">
        <p class="small muted" style="margin:0">10 est un bon début : chaque nouvelle carte génère ensuite quelques révisions les jours suivants.</p>
      </div>

      <h2 class="section">💾 Sauvegarde</h2>
      <div class="card stack">
        <p class="small" style="margin:0">Vos cartes et votre progression sont stockées <b>uniquement sur cet appareil</b>. Exportez régulièrement une sauvegarde (elle sert aussi à passer d'un appareil à l'autre).</p>
        <div class="row">
          <button class="btn secondary" id="st-export">⬇️ Exporter</button>
          <button class="btn secondary" id="st-import">⬆️ Importer</button>
          <input type="file" id="st-file" accept="application/json,.json" hidden>
        </div>
        <button class="btn danger small" id="st-reset">Tout effacer</button>
      </div>

      <h2 class="section">ℹ️ À propos</h2>
      <div class="card small">
        <p style="margin-top:0">Bio Micro : ${CHAPITRES.length} chapitres, ${MOLECULES.length} fiches molécules. L'appli se met à jour toute seule à chaque ouverture quand une nouvelle version est publiée.</p>
        <button class="btn ghost small" id="st-update">🔄 Vérifier les mises à jour</button>
      </div>`;

    $('#st-notif').onclick = enableNotifications;
    if ($('#st-test')) $('#st-test').onclick = testNotification;
    if ($('#st-copy')) $('#st-copy').onclick = async () => {
      try { await navigator.clipboard.writeText(subJson); toast('Copié ✅'); }
      catch (e) { const r = document.createRange(); r.selectNodeContents($('#sub-json')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast('Sélectionné : copiez-le manuellement'); }
      localStorage.setItem('biomicro.subCopied', '1');
    };
    $('#st-new').onchange = (e) => { S.settings.newPerDay = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0)); save(); toast('Enregistré'); };
    $('#st-export').onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `biomicro-sauvegarde-${dayStr()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
    };
    $('#st-import').onclick = () => $('#st-file').click();
    $('#st-file').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!data.cards) throw new Error('format');
        if (!confirm('Remplacer toutes vos données actuelles par cette sauvegarde ?')) return;
        S = Object.assign(defaultState(), data); save(); toast('Sauvegarde importée ✅'); viewSettings();
      } catch (err) { toast("Fichier invalide"); }
    };
    $('#st-reset').onclick = () => {
      if (confirm('Effacer TOUTES vos cartes, réponses et votre progression ? Action irréversible.') && confirm('Confirmer la suppression définitive ?')) {
        S = defaultState(); save(); toast('Tout a été effacé'); viewSettings();
      }
    };
    $('#st-update').onclick = async () => { toast('Vérification…'); await checkForUpdates(true); };
  }

  /* ======================= Service worker & mises à jour automatiques ======================= */
  let pendingReload = false;
  function safeReload() {
    if (busy || document.querySelector('.modal-backdrop') || (document.activeElement && document.activeElement.tagName === 'TEXTAREA')) {
      pendingReload = true;
      toast('Nouvelle version disponible', 'Mettre à jour', () => location.reload());
      return;
    }
    location.reload();
  }

  const WATCHED = ['./', './index.html', './style.css', './app.js', './config.js', './data/parties.js', './data/partie1.js', './data/partie2.js', './data/partie3.js', './data/partie4.js', './data/partie5.js', './data/partie6.js', './data/molecules.js', './data/molecules-quotidien.js', './data/schemas-1.js', './data/schemas-2.js', './data/schemas-3.js', './data/schemas-molecules.js', './data/glossaire-1.js', './data/glossaire-2.js', './data/glossaire-3.js'];
  let lastCheck = 0;
  async function checkForUpdates(manual) {
    if (!navigator.onLine) { if (manual) toast('Hors ligne'); return; }
    lastCheck = Date.now();
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) reg.update().catch(() => {});
      // On redemande chaque fichier : le service worker compare avec sa copie et nous prévient s'il y a du nouveau.
      await Promise.all(WATCHED.map((u) => fetch(u, { cache: 'no-cache', headers: { 'X-Update-Check': '1' } }).catch(() => {})));
      if (manual) setTimeout(() => { if (!pendingReload) toast('Vous disposez de la dernière version ✅'); }, 800);
    } catch (e) {}
  }

  if ('serviceWorker' in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch((e) => console.warn('SW', e));
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) safeReload(); });
    navigator.serviceWorker.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'CONTENT_UPDATED') safeReload();
    });
    // Quand on revient sur l'appli (elle reste parfois des jours en mémoire sur le téléphone)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        updateBadge(); publishStats();
        if (pendingReload && !busy) return location.reload();
        if (Date.now() - lastCheck > 5 * MIN) checkForUpdates();
      }
    });
    window.addEventListener('load', () => setTimeout(() => { lastCheck = Date.now(); }, 0));
  }

  /* ======================= Démarrage ======================= */
  route();
  updateBadge();
  publishStats();
  // Petit rappel dans l'appli si on l'ouvre après 20h sans avoir révisé
  const h = new Date().getHours();
  if (h >= (CFG.HEURE_RAPPEL || 20) && totalDueCount() > 0 && !S.reviewLog[dayStr()] && !location.hash.includes('revision')) {
    setTimeout(() => toast(`🧠 ${totalDueCount()} cartes à réviser aujourd'hui`, 'Réviser', () => { location.hash = '#/revision/session'; }), 1200);
  }
})();
