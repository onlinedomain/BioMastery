window.MOLECULES = window.MOLECULES || [];
window.MOLECULES.push(

/* ============================ MÉDICAMENTS ============================ */

{
  id: 'paracetamol', nom: 'Paracétamol', emoji: '💊', categorie: 'medicament',
  classe: 'Antalgique et antipyrétique (contre la douleur et la fièvre)',
  enBref: "L'antidouleur le plus utilisé au monde, qui agit surtout dans le cerveau, mais dangereux pour le foie à forte dose.",
  formule: 'C₈H₉NO₂', cible: 'Enzymes COX dans le cerveau, et système endocannabinoïde (via un métabolite)',
  produits: ['Doliprane', 'Efferalgan', 'Dafalgan', 'Dolko', 'Médicaments contre le rhume (Fervex, Actifed rhume…)', 'Codoliprane (associé à la codéine)'],
  chapitres: ['c7', 'c13', 'c18'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>Étonnamment, plus de 130 ans après sa découverte, son mécanisme n'est pas totalement élucidé. On sait que :</p>
<ul>
  <li>il <strong>freine les enzymes COX</strong> (celles qui fabriquent les prostaglandines, chapitre 18), mais surtout <strong>dans le cerveau</strong>. Dans les tissus enflammés, il y a beaucoup de molécules oxydantes qui empêchent le paracétamol d'agir sur la COX. C'est pour cela qu'il fait baisser la <strong>fièvre</strong> (qui est réglée dans l'hypothalamus) et calme la <strong>douleur</strong>, mais n'a quasiment <strong>pas d'effet anti-inflammatoire</strong> : une cheville gonflée ne dégonfle pas sous paracétamol ;</li>
  <li>dans le cerveau, il est transformé en une autre molécule (l'AM404) qui agit sur le système <strong>endocannabinoïde</strong> et sur le récepteur TRPV1 (celui du piment, chapitre 15), ce qui renforce les voies naturelles qui atténuent la douleur.</li>
</ul>

<h3>Pourquoi il est dangereux pour le foie</h3>
<p>Le foie élimine la plus grande partie du paracétamol en lui accrochant des « étiquettes » (sucre ou sulfate) qui le rendent soluble et éliminable par les urines. Mais une petite fraction (5 à 10 %) est transformée par d'autres enzymes du foie en une molécule très <strong>toxique</strong>, la <strong>NAPQI</strong>, qui attaque les protéines des cellules du foie.</p>
<p>Normalement, la NAPQI est immédiatement neutralisée par le <strong>glutathion</strong>, un antioxydant naturel du foie. En cas de surdose, les stocks de glutathion s'épuisent : la NAPQI s'accumule et détruit les cellules du foie. C'est la première cause de greffe de foie en urgence dans plusieurs pays. Les premiers symptômes n'apparaissent souvent qu'après 24 à 48 heures, quand il est déjà tard.</p>
<p>L'antidote, la <strong>N-acétylcystéine</strong>, aide le foie à refabriquer du glutathion. Elle est très efficace si elle est donnée tôt.</p>
<p>Le risque augmente en cas de consommation régulière d'alcool (qui augmente les enzymes produisant la NAPQI et diminue le glutathion), de jeûne prolongé, de dénutrition ou de maladie du foie.</p>

<div class="box attention"><span class="box-title">⚠️ Le piège des doublons</span>Le paracétamol est présent dans <strong>des centaines de médicaments</strong> (rhume, grippe, associations avec la codéine…). Prendre un Doliprane + un médicament contre le rhume, c'est souvent prendre deux fois du paracétamol sans le savoir. Chez l'adulte, on recommande en général 1 g par prise maximum, au moins 4 heures entre deux prises, et ne pas dépasser 3 g par jour sans avis médical (4 g maximum). Toujours vérifier la composition. Depuis 2019, les boîtes portent un message d'alerte sur le foie.</div>

<h3>Bon à savoir</h3>
<ul>
  <li>C'est souvent l'antalgique de premier choix, car il n'abîme pas l'estomac et ne gêne pas la coagulation (contrairement à l'aspirine et à l'ibuprofène).</li>
  <li>C'est en général l'antalgique privilégié pendant la grossesse, à la dose efficace la plus faible et le moins longtemps possible.</li>
  <li>Il est inutile, et même risqué, de dépasser les doses : au-delà d'un certain seuil, l'effet antidouleur n'augmente plus, mais la toxicité, si.</li>
</ul>
`,
  cartes: [
    { q: "Pourquoi le paracétamol ne dégonfle-t-il pas une entorse ?", r: "Il agit surtout dans le cerveau (fièvre, douleur) et n'a quasiment pas d'effet anti-inflammatoire dans les tissus enflammés." },
    { q: "Pourquoi le paracétamol est-il toxique pour le foie en surdose ?", r: "Une petite partie est transformée en NAPQI, toxique. Normalement neutralisée par le glutathion, elle s'accumule quand les stocks de glutathion s'épuisent." },
    { q: "Quel est l'antidote du paracétamol ?", r: "La N-acétylcystéine, qui permet de refabriquer du glutathion. Efficace si elle est donnée tôt." },
    { q: "Paracétamol : dose maximale habituelle chez l'adulte ?", r: "1 g par prise, au moins 4 h entre les prises, 3 g par jour conseillés (4 g max). Attention aux doublons dans les médicaments contre le rhume." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Pourquoi une personne qui boit beaucoup d'alcool régulièrement, ou qui n'a presque pas mangé depuis plusieurs jours, est-elle plus vulnérable à la toxicité du paracétamol, même à des doses habituelles ?</p>",
      reponse: "<ul><li>L'alcool chronique <b>augmente</b> la quantité de certaines enzymes du foie (notamment le CYP2E1) qui transforment le paracétamol en <b>NAPQI</b> : il s'en forme plus.</li><li>L'alcool et le jeûne <b>diminuent les réserves de glutathion</b>, qui neutralise la NAPQI. Le jeûne réduit aussi les « étiquettes » (sulfate, sucre) disponibles pour éliminer le paracétamol par la voie sûre.</li><li>Résultat : plus de molécule toxique et moins de défenses. Le seuil de toxicité est plus bas. C'est pour ça qu'on recommande des doses réduites dans ces situations.</li></ul>" }
  ]
},

{
  id: 'ibuprofene', nom: 'Ibuprofène', emoji: '💊', categorie: 'medicament',
  classe: 'Anti-inflammatoire non stéroïdien (AINS)',
  enBref: "Bloque la fabrication des prostaglandines : il agit contre l'inflammation, la douleur et la fièvre, mais fragilise l'estomac.",
  formule: 'C₁₃H₁₈O₂', cible: 'Enzymes COX-1 et COX-2 (inhibition réversible)',
  produits: ['Advil', 'Nurofen', 'Spedifen', 'Antarène', 'Upfen', 'Gels anti-inflammatoires (pour certains)'],
  chapitres: ['c7', 'c16', 'c18', 'c20'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>Quand un tissu est agressé, une enzyme libère un acide gras particulier des membranes, l'<strong>acide arachidonique</strong>. Les enzymes <strong>COX</strong> (cyclo-oxygénases) le transforment ensuite en <strong>prostaglandines</strong>, des messagers qui provoquent (chapitre 18) :</p>
<ul>
  <li>l'<strong>inflammation</strong> (vasodilatation, gonflement) ;</li>
  <li>la <strong>douleur</strong> (elles rendent les terminaisons nerveuses plus sensibles) ;</li>
  <li>la <strong>fièvre</strong> (elles agissent sur le thermostat de l'hypothalamus) ;</li>
  <li>les <strong>contractions de l'utérus</strong> lors des règles (chapitre 20).</li>
</ul>
<p>L'ibuprofène se glisse dans le canal où l'acide arachidonique doit entrer dans la COX, et le bouche. C'est une <strong>inhibition réversible</strong> (chapitre 7) : quand l'ibuprofène est éliminé (sa demi-vie est d'environ 2 heures), l'enzyme refonctionne. D'où des prises toutes les 6 à 8 heures.</p>
<div class="schema">Phospholipides des membranes
        ↓
Acide arachidonique
        ↓  COX-1 / COX-2   ⛔ ← ibuprofène, aspirine
Prostaglandines → inflammation, douleur, fièvre, crampes
                → MAIS AUSSI : protection de l'estomac, reins</div>

<h3>Les effets secondaires s'expliquent par le mécanisme</h3>
<p>Il existe deux enzymes COX :</p>
<ul>
  <li><strong>COX-2</strong> : surtout produite dans les zones inflammées. La bloquer, c'est l'effet recherché.</li>
  <li><strong>COX-1</strong> : présente en permanence, elle fabrique des prostaglandines <strong>utiles</strong>, qui protègent l'estomac (production de mucus et de bicarbonate, chapitre 16), maintiennent l'irrigation des reins et aident les plaquettes.</li>
</ul>
<p>L'ibuprofène bloque les deux. D'où ses risques : <strong>brûlures d'estomac, ulcères</strong> (surtout en prise prolongée, à jeun, ou associé à l'alcool), <strong>atteinte des reins</strong> (surtout en cas de déshydratation : gastro, fortes chaleurs, sport intense), légère augmentation du risque cardiovasculaire à forte dose prolongée.</p>
<div class="box attention"><span class="box-title">⚠️ Situations où l'éviter (sans avis médical)</span>
<ul>
<li><strong>Grossesse</strong> : formellement contre-indiqué à partir du début du 6ᵉ mois (risques graves pour le cœur et les reins du fœtus), et déconseillé avant.</li>
<li><strong>Varicelle</strong> et certaines infections : il est associé à des complications infectieuses graves de la peau. On lui préfère le paracétamol.</li>
<li>Ulcère, insuffisance rénale, prise d'anticoagulants, déshydratation.</li>
</ul></div>

<h3>Bon à savoir</h3>
<ul>
  <li>Contre les douleurs de règles, il est souvent plus efficace que le paracétamol, car il bloque directement la cause (les prostaglandines de l'utérus).</li>
  <li>Le prendre <strong>pendant un repas</strong> limite l'irritation de l'estomac.</li>
  <li>L'ibuprofène vendu est un mélange de deux formes « miroir » (chapitre 4) : une seule est active, mais le corps convertit une partie de l'autre.</li>
  <li>Les « coxibs » (célécoxib) ont été conçus pour bloquer surtout la COX-2 et épargner l'estomac, mais certains ont augmenté le risque cardiovasculaire : un équilibre délicat.</li>
</ul>
`,
  cartes: [
    { q: "Comment agit l'ibuprofène ?", r: "Il bloque de façon réversible les enzymes COX qui fabriquent les prostaglandines (inflammation, douleur, fièvre)." },
    { q: "Pourquoi l'ibuprofène peut-il donner des ulcères ?", r: "Il bloque aussi la COX-1, qui produit des prostaglandines protectrices de l'estomac (mucus, bicarbonate)." },
    { q: "COX-1 vs COX-2 ?", r: "COX-1 : permanente, prostaglandines utiles (estomac, reins, plaquettes). COX-2 : surtout dans les zones enflammées." },
    { q: "Situations où éviter l'ibuprofène sans avis médical ?", r: "Grossesse (contre-indiqué dès le 6ᵉ mois), varicelle, ulcère, insuffisance rénale, déshydratation, anticoagulants." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Un coureur prend de l'ibuprofène avant un marathon par une journée très chaude « pour ne pas avoir mal ». Pourquoi est-ce une mauvaise idée, en dehors même de l'estomac ?</p>",
      indice: "Penser au rôle des prostaglandines de la COX-1 dans les reins.",
      reponse: "<ul><li>Pendant un effort long et chaud, on se <b>déshydrate</b>, et le flux de sang vers les reins diminue (il est redirigé vers les muscles et la peau).</li><li>Dans ces conditions, les reins comptent sur les <b>prostaglandines</b> (produites par la COX) pour dilater leurs vaisseaux et maintenir leur irrigation.</li><li>L'ibuprofène bloque cette protection : risque d'<b>insuffisance rénale aiguë</b>.</li><li>En plus, il peut masquer des signaux de douleur utiles (une blessure), et favoriser les troubles digestifs, déjà fréquents chez les coureurs de fond.</li></ul>" }
  ]
},

{
  id: 'aspirine', nom: 'Aspirine (acide acétylsalicylique)', emoji: '💊', categorie: 'medicament',
  classe: 'AINS et antiagrégant plaquettaire',
  enBref: "Bloque définitivement l'enzyme COX : anti-inflammatoire à forte dose, et fluidifiant du sang à petite dose pendant plusieurs jours.",
  formule: 'C₉H₈O₄', cible: 'Enzymes COX-1 et COX-2 (inhibition irréversible par acétylation)',
  produits: ['Aspirine du Rhône', 'Aspégic', 'Kardégic (petite dose, cœur)', 'Alka-Seltzer', 'Écorce de saule (salicine, ancêtre naturel)'],
  chapitres: ['c7', 'c17', 'c18'],
  contenu: `
<h3>Une histoire de saule</h3>
<p>Depuis l'Antiquité, on utilise l'écorce de saule contre la fièvre et la douleur. Elle contient de la <strong>salicine</strong>, transformée dans le corps en acide salicylique, efficace mais très irritant pour l'estomac. En 1897, chez Bayer, on ajoute un petit groupe « acétyle » à l'acide salicylique : l'<strong>acide acétylsalicylique</strong> est né. Ce petit groupe va s'avérer être la clé de son action unique.</p>

<h3>Comment ça marche ?</h3>
<p>Comme l'ibuprofène, l'aspirine bloque les enzymes <strong>COX</strong>, et donc la production de prostaglandines (inflammation, douleur, fièvre). Mais elle le fait d'une manière très particulière : elle <strong>transfère son groupe acétyle</strong> sur un acide aminé du site actif de la COX (une sérine). C'est une liaison <strong>covalente</strong> : l'enzyme est bloquée <strong>définitivement</strong> (inhibition irréversible, chapitre 7).</p>
<p>Pour la plupart des cellules, ce n'est pas grave : elles fabriquent de nouvelles enzymes en quelques heures.</p>

<h3>L'effet unique sur les plaquettes</h3>
<p>Les <strong>plaquettes</strong> sont des fragments de cellules <strong>sans noyau</strong> (chapitre 17). Elles ne peuvent donc pas fabriquer de nouvelles enzymes. Une plaquette dont la COX-1 a été bloquée reste bloquée toute sa vie, soit environ <strong>7 à 10 jours</strong>.</p>
<p>Or les plaquettes utilisent la COX-1 pour fabriquer le <strong>thromboxane A2</strong>, un signal qui dit aux autres plaquettes : « Venez vous coller ici ! ». Sans thromboxane, les plaquettes s'agrègent moins bien, et le sang coagule moins facilement.</p>
<p>C'est pourquoi on utilise de <strong>petites doses</strong> quotidiennes (75 à 160 mg) chez les personnes qui ont déjà eu un infarctus ou un AVC, pour éviter la formation de caillots dans les artères. À cette dose, l'effet sur les plaquettes est complet, alors que l'effet anti-inflammatoire est faible.</p>

<h3>Effets secondaires</h3>
<ul>
  <li><strong>Saignements</strong> : plus de saignements de nez ou de gencives, et risque de saignements digestifs. On demande souvent d'arrêter l'aspirine quelques jours avant une opération (le temps que de nouvelles plaquettes soient fabriquées).</li>
  <li><strong>Estomac</strong> : ulcères (blocage de la COX-1 protectrice, comme l'ibuprofène).</li>
  <li><strong>Enfants</strong> : on l'évite chez l'enfant et l'adolescent en cas d'infection virale (grippe, varicelle), à cause du rare mais grave syndrome de Reye (atteinte du foie et du cerveau).</li>
  <li><strong>Asthme</strong> : chez certaines personnes, en bloquant les COX, l'acide arachidonique est dévié vers d'autres molécules (les leucotriènes) qui contractent les bronches.</li>
</ul>
<div class="box attention"><span class="box-title">⚠️ À ne pas faire</span>Ne pas prendre d'aspirine « préventive » au quotidien sans avis médical : chez une personne sans maladie cardiovasculaire, le risque de saignement dépasse souvent le bénéfice. Et éviter de l'associer à d'autres anti-inflammatoires ou anticoagulants sans avis.</div>
`,
  cartes: [
    { q: "Différence d'action entre l'aspirine et l'ibuprofène ?", r: "Les deux bloquent les COX, mais l'aspirine le fait de façon irréversible (en acétylant l'enzyme), l'ibuprofène de façon réversible." },
    { q: "Pourquoi l'effet de l'aspirine sur les plaquettes dure-t-il 7 à 10 jours ?", r: "Les plaquettes n'ont pas de noyau : elles ne peuvent pas refabriquer la COX bloquée. L'effet dure toute leur vie." },
    { q: "Quel signal des plaquettes l'aspirine bloque-t-elle ?", r: "Le thromboxane A2, qui recrute et fait s'agréger d'autres plaquettes." },
    { q: "Pourquoi éviter l'aspirine chez l'enfant avec une infection virale ?", r: "Risque de syndrome de Reye, rare mais grave (foie et cerveau)." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Un chirurgien demande d'arrêter l'aspirine environ 7 jours avant une opération, alors que l'aspirine elle-même est éliminée du sang en quelques heures. Expliquer ce délai.</p>",
      reponse: "<ul><li>L'aspirine disparaît vite du sang, mais son <b>effet persiste</b> : elle a modifié de façon covalente la COX-1 de toutes les plaquettes en circulation.</li><li>Ces plaquettes, sans noyau, ne peuvent pas fabriquer de nouvelle enzyme : elles restent incapables de produire du thromboxane jusqu'à leur mort (durée de vie de 7 à 10 jours).</li><li>Il faut donc attendre que la moelle osseuse ait produit suffisamment de <b>nouvelles plaquettes</b> non bloquées (environ 10 % sont renouvelées chaque jour) pour retrouver une coagulation proche de la normale.</li><li>(Dans certains cas, le chirurgien préfère au contraire maintenir l'aspirine si le risque de caillot est plus grave que celui de saignement : c'est une décision médicale.)</li></ul>" }
  ]
},

{
  id: 'omeprazole', nom: 'Oméprazole (IPP)', emoji: '💊', categorie: 'medicament',
  classe: 'Inhibiteur de la pompe à protons (IPP)',
  enBref: "Coupe la production d'acide de l'estomac en bloquant définitivement les pompes à protons.",
  formule: 'C₁₇H₁₉N₃O₃S', cible: 'Pompe H⁺/K⁺-ATPase des cellules de l\'estomac',
  produits: ['Mopral (oméprazole)', 'Inexium (ésoméprazole)', 'Lanzor, Ogast (lansoprazole)', 'Inipomp, Eupantol (pantoprazole)', 'Versions sans ordonnance pour les brûlures d\'estomac'],
  chapitres: ['c2', 'c6', 'c16'],
  contenu: `
<h3>La cible : la pompe à protons</h3>
<p>Les cellules de l'estomac sécrètent l'acide chlorhydrique grâce à une <strong>pompe</strong> (H⁺/K⁺-ATPase) qui utilise de l'ATP pour expulser des ions H⁺ dans l'estomac en échange d'ions K⁺ (transport actif, chapitre 6). C'est l'étape finale et obligatoire de la production d'acide, quelle que soit la raison (repas, stress, histamine…). En la bloquant, on coupe le robinet à la source.</p>

<h3>Une molécule « cheval de Troie »</h3>
<p>L'oméprazole est un <strong>promédicament</strong> : il est inactif quand on l'avale. Voilà son astuce :</p>
<ol>
  <li>Il est enrobé (gélule gastro-résistante) pour ne pas être détruit par l'acide de l'estomac en passant. Il est absorbé dans l'intestin et rejoint le sang.</li>
  <li>Il arrive aux cellules de l'estomac et s'accumule dans les petits canaux très acides où les pompes déversent l'acide.</li>
  <li>Là, l'<strong>acidité l'active</strong> : il se transforme en une molécule réactive qui se lie de façon <strong>covalente</strong> à la pompe (sur un acide aminé contenant du soufre, une cystéine). La pompe est bloquée <strong>définitivement</strong>.</li>
</ol>
<p>Il n'est donc activé que là où il doit agir : c'est un ciblage très élégant.</p>

<h3>Pourquoi le prendre avant le petit-déjeuner ?</h3>
<p>L'oméprazole ne peut bloquer que les pompes <strong>actives</strong>. Or les pompes s'activent quand on mange. En le prenant <strong>environ 30 minutes avant le premier repas</strong>, il arrive dans le sang au moment où un maximum de pompes se mettent en route. Une prise par jour suffit, même si l'oméprazole est éliminé en environ 1 heure, car les pompes bloquées le restent : la cellule doit en fabriquer de nouvelles (environ 1 à 2 jours).</p>

<h3>Effets secondaires et précautions</h3>
<ul>
  <li><strong>Effet rebond</strong> : après un traitement prolongé, l'estomac s'est adapté (il fabrique plus de pompes et plus de gastrine, l'hormone qui stimule l'acide). À l'arrêt brutal, l'acidité peut revenir plus forte pendant quelques semaines. D'où l'intérêt d'un arrêt progressif.</li>
  <li><strong>À long terme</strong> : moins bonne absorption de la vitamine B12, du magnésium, du fer et du calcium (l'acidité aide à leur absorption), et léger surrisque de certaines infections digestives (l'acide est aussi une barrière contre les microbes, chapitre 16).</li>
  <li>Les IPP sont parmi les médicaments les plus prescrits, et souvent pris trop longtemps sans réévaluation.</li>
</ul>
<div class="box vie"><span class="box-title">🌍 À comparer</span>Les <strong>antiacides</strong> (Gaviscon, Rennie, Maalox) neutralisent l'acide déjà présent avec des bases (bicarbonate, carbonate de calcium) : effet immédiat mais court. Les IPP empêchent la production d'acide : effet lent à s'installer (quelques jours pour l'effet maximal), mais puissant et durable.</div>
`,
  cartes: [
    { q: "Comment agit l'oméprazole ?", r: "Il bloque de façon irréversible (liaison covalente) la pompe H⁺/K⁺-ATPase qui sécrète l'acide de l'estomac." },
    { q: "Pourquoi l'oméprazole est-il un « promédicament » ?", r: "Il est inactif à l'absorption et n'est activé que par l'acidité, au plus près des pompes qu'il doit bloquer." },
    { q: "Pourquoi prendre un IPP 30 min avant le petit-déjeuner ?", r: "Il ne bloque que les pompes actives, qui s'activent au moment du repas." },
    { q: "IPP vs antiacide ?", r: "Antiacide : neutralise l'acide présent (rapide, court). IPP : empêche la production d'acide (lent à s'installer, puissant, durable)." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>L'oméprazole est éliminé du sang en environ 1 heure. Comment une seule prise par jour peut-elle suffire à réduire l'acidité pendant 24 heures ?</p>",
      reponse: "<ul><li>L'effet ne dépend pas de la présence du médicament dans le sang, mais du nombre de pompes <b>bloquées</b>.</li><li>Le blocage est <b>covalent et irréversible</b> : une pompe touchée reste inactive jusqu'à ce que la cellule la remplace par une nouvelle.</li><li>Le renouvellement des pompes prend environ 1 à 2 jours. L'effet dure donc bien plus longtemps que le médicament.</li><li>Avec des prises quotidiennes, on bloque à chaque fois les nouvelles pompes : l'effet maximal est atteint en quelques jours.</li></ul>" }
  ]
},

{
  id: 'cetirizine', nom: 'Cétirizine (antihistaminique)', emoji: '🤧', categorie: 'medicament',
  classe: 'Antihistaminique H1 de 2ᵉ génération',
  enBref: "Bloque le récepteur de l'histamine pour calmer les allergies, en entrant peu dans le cerveau (donc moins de somnolence).",
  formule: 'C₂₁H₂₅ClN₂O₃', cible: 'Récepteur H1 de l\'histamine (RCPG)',
  produits: ['Zyrtec', 'Virlix', 'Cétirizine générique (sans ordonnance)', 'Cousins : loratadine (Clarityne), desloratadine (Aerius)', '1ʳᵉ génération : doxylamine (Donormyl), utilisée comme somnifère !'],
  chapitres: ['c13', 'c18'],
  contenu: `
<h3>Le problème : l'histamine</h3>
<p>Lors d'une allergie (rhume des foins, piqûre, urticaire), les <strong>mastocytes</strong> libèrent massivement de l'<strong>histamine</strong> (chapitre 18). Elle se fixe sur les <strong>récepteurs H1</strong> (des récepteurs couplés aux protéines G, chapitre 13) et provoque :</p>
<ul>
  <li>la dilatation et la perméabilité des vaisseaux : nez qui coule, yeux qui pleurent, gonflements, plaques rouges ;</li>
  <li>la stimulation des nerfs : démangeaisons, éternuements.</li>
</ul>

<h3>Comment ça marche ?</h3>
<p>La cétirizine se fixe sur le récepteur H1 et le maintient dans sa forme inactive (on parle d'agoniste inverse, une forme renforcée d'<strong>antagoniste</strong>). L'histamine ne peut plus l'activer. Les symptômes diminuent, même si l'histamine est toujours libérée. C'est pour ça qu'elle est plus efficace prise <strong>avant</strong> l'exposition (par exemple en saison pollinique).</p>

<h3>Pourquoi les anciens antihistaminiques faisaient dormir</h3>
<p>Dans le cerveau, l'histamine est un neurotransmetteur de l'<strong>éveil</strong>. Les antihistaminiques de <strong>1ʳᵉ génération</strong> (diphenhydramine, doxylamine, prométhazine) sont petits et liposolubles : ils traversent facilement la barrière qui protège le cerveau, bloquent l'histamine cérébrale… et font dormir. Ils bloquent aussi d'autres récepteurs (acétylcholine), d'où bouche sèche, constipation, troubles de la vision.</p>
<p>Fait amusant : c'est justement cet « effet secondaire » qui est utilisé dans certains somnifères vendus sans ordonnance, comme la doxylamine (Donormyl).</p>
<p>La cétirizine (2ᵉ génération) a été conçue pour être plus <strong>polaire</strong> (elle porte des charges) et elle est reconnue par des pompes (la P-glycoprotéine) qui la rejettent hors du cerveau. Elle y entre donc peu : beaucoup moins de somnolence, même si certaines personnes y restent sensibles (attention à la conduite au début du traitement, et avec l'alcool).</p>

<h3>Bon à savoir</h3>
<ul>
  <li>Elle n'est d'aucune aide en cas de <strong>choc anaphylactique</strong> (urgence) : il faut de l'adrénaline, qui agit sur de nombreux récepteurs pour remonter la tension et ouvrir les bronches.</li>
  <li>Les antihistaminiques <strong>H2</strong> (famotidine, par exemple) sont une autre famille : ils réduisent l'acidité de l'estomac, où l'histamine stimule la sécrétion d'acide via d'autres récepteurs. Même messager, récepteur différent, effet différent !</li>
</ul>
`,
  cartes: [
    { q: "Comment agit la cétirizine ?", r: "Elle bloque le récepteur H1 de l'histamine (antagoniste / agoniste inverse), ce qui empêche les symptômes allergiques." },
    { q: "Pourquoi les antihistaminiques de 1ʳᵉ génération font-ils dormir ?", r: "Ils entrent dans le cerveau, où l'histamine est un signal d'éveil, et la bloquent." },
    { q: "Pourquoi la cétirizine fait-elle moins dormir ?", r: "Plus polaire, elle traverse mal la barrière du cerveau, et des pompes (P-glycoprotéine) l'en rejettent." },
    { q: "Antihistaminique H1 vs H2 ?", r: "H1 : allergies (nez, peau, yeux). H2 : réduisent l'acidité de l'estomac. Même messager, récepteurs et effets différents." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Pourquoi est-il conseillé de commencer un antihistaminique quelques jours avant le pic de pollen, plutôt que d'attendre d'être en pleine crise ?</p>",
      reponse: "<ul><li>La cétirizine ne détruit pas l'histamine et n'empêche pas sa libération : elle <b>occupe les récepteurs</b> pour que l'histamine ne puisse pas les activer.</li><li>Si les récepteurs sont déjà occupés au moment où l'allergène arrive, l'histamine libérée n'a presque pas d'effet : on <b>prévient</b> la cascade de symptômes.</li><li>En pleine crise, l'inflammation s'est déjà installée avec d'autres médiateurs (leucotriènes, cytokines) et des cellules recrutées : l'antihistaminique ne suffit plus à tout calmer.</li></ul>" }
  ]
},

{
  id: 'penicilline', nom: 'Pénicilline et amoxicilline', emoji: '🦠', categorie: 'medicament',
  classe: 'Antibiotiques de la famille des bêta-lactamines',
  enBref: "Empêchent les bactéries de construire leur paroi : elles éclatent sous la pression de l'eau.",
  formule: 'Amoxicilline : C₁₆H₁₉N₃O₅S', cible: 'Enzymes qui construisent la paroi bactérienne (PLP / transpeptidases)',
  produits: ['Clamoxyl, amoxicilline générique', 'Augmentin (amoxicilline + acide clavulanique)', 'Oracilline (pénicilline V)', 'Extencilline (pénicilline injectable)'],
  chapitres: ['c5', 'c6', 'c7', 'c11', 'c19'],
  contenu: `
<h3>Une découverte par hasard</h3>
<p>En 1928, Alexander Fleming revient de vacances et remarque qu'une moisissure (<em>Penicillium</em>) a contaminé une de ses boîtes de bactéries : autour d'elle, les bactéries ont disparu. La moisissure fabrique une arme chimique contre ses concurrentes. Purifiée et produite en masse pendant la Seconde Guerre mondiale, la pénicilline a sauvé des millions de vies.</p>

<h3>La cible : la paroi bactérienne</h3>
<p>Les bactéries ont une <strong>paroi</strong> rigide autour de leur membrane, faite de <strong>peptidoglycane</strong> : de longues chaînes de sucres reliées entre elles par de petits ponts de peptides, comme un filet. Nos cellules n'en ont pas (chapitre 5) : c'est une cible idéale.</p>
<p>L'intérieur d'une bactérie est très concentré en molécules. Par <strong>osmose</strong> (chapitre 6), l'eau a tendance à y entrer en permanence. C'est la paroi qui l'empêche d'éclater, comme le pneu autour d'une chambre à air.</p>

<h3>Comment ça marche ?</h3>
<p>Les enzymes qui tissent les ponts du filet (les transpeptidases, aussi appelées <strong>PLP</strong>, protéines liant la pénicilline) reconnaissent la fin d'un petit peptide. La pénicilline possède un anneau particulier, le <strong>cycle bêta-lactame</strong>, dont la forme <strong>imite</strong> cette extrémité. L'enzyme la prend pour son substrat… et l'anneau, sous tension, s'ouvre et se fixe de façon <strong>covalente</strong> sur le site actif. L'enzyme est bloquée définitivement (inhibition irréversible, chapitre 7).</p>
<p>La bactérie qui grandit et se divise continue de découper sa paroi pour l'agrandir, mais ne peut plus la recoudre. La paroi s'affaiblit, l'eau entre, et la bactérie <strong>éclate</strong>. C'est pourquoi les bêta-lactamines sont efficaces surtout sur les bactéries <strong>en croissance</strong>.</p>
<p>L'<strong>amoxicilline</strong> est une version modifiée, mieux absorbée par l'intestin et active sur plus de bactéries.</p>

<h3>La riposte des bactéries : les bêta-lactamases</h3>
<p>Certaines bactéries ont acquis (par mutation ou en échangeant des gènes, chapitre 11) des enzymes, les <strong>bêta-lactamases</strong>, qui coupent l'anneau bêta-lactame avant qu'il n'atteigne sa cible. Parade : l'<strong>Augmentin</strong> associe à l'amoxicilline l'<strong>acide clavulanique</strong>, un « leurre » qui bloque les bêta-lactamases et protège l'antibiotique. C'est la course aux armements évolutive en direct.</p>

<h3>Effets secondaires</h3>
<ul>
  <li><strong>Diarrhée</strong> : l'antibiotique touche aussi les bonnes bactéries de l'intestin (chapitre 19). Particulièrement fréquent avec l'Augmentin.</li>
  <li><strong>Allergie</strong> : la pénicilline est l'une des allergies médicamenteuses les plus déclarées. L'anneau ouvert peut se fixer sur nos propres protéines, que le système immunitaire prend alors pour des ennemis. Mais beaucoup de personnes se croient allergiques à tort (une éruption pendant une infection virale est souvent due au virus) : un bilan allergologique peut lever l'étiquette.</li>
  <li>Aucune efficacité contre les <strong>virus</strong> (rhume, grippe, la plupart des angines de l'adulte et des bronchites) : ils n'ont pas de paroi.</li>
</ul>
<div class="box retenir"><span class="box-title">🎯 Les antibiotiques, c'est pas automatique</span>Chaque prise inutile sélectionne des bactéries résistantes (chapitre 11). Un test rapide (le TROD angine en pharmacie) permet souvent de savoir si une angine est bactérienne.</div>
`,
  cartes: [
    { q: "Comment la pénicilline tue-t-elle les bactéries ?", r: "Son cycle bêta-lactame imite le substrat des enzymes qui construisent la paroi et les bloque définitivement. La paroi s'affaiblit et la bactérie éclate sous la pression osmotique." },
    { q: "Pourquoi la pénicilline n'attaque-t-elle pas nos cellules ?", r: "Nos cellules n'ont pas de paroi de peptidoglycane, la cible de l'antibiotique." },
    { q: "Qu'est-ce qu'une bêta-lactamase ?", r: "Une enzyme bactérienne qui coupe le cycle bêta-lactame et rend la bactérie résistante." },
    { q: "Rôle de l'acide clavulanique dans l'Augmentin ?", r: "Il bloque les bêta-lactamases et protège l'amoxicilline." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Pourquoi la pénicilline tue-t-elle surtout les bactéries qui se multiplient activement, et beaucoup moins celles qui sont « en dormance » ? Établir le lien avec l'osmose.</p>",
      reponse: "<ul><li>La pénicilline ne détruit pas la paroi existante : elle empêche de <b>construire</b> de nouveaux ponts.</li><li>Une bactérie qui grandit et se divise doit en permanence <b>ouvrir</b> sa paroi (grâce à d'autres enzymes) pour insérer du nouveau matériel, puis la refermer. Sous pénicilline, elle ouvre mais ne peut plus refermer : des zones fragiles apparaissent.</li><li>La pression osmotique (l'eau qui entre dans le cytoplasme très concentré) fait alors gonfler et éclater la bactérie à ces endroits.</li><li>Une bactérie en dormance ne remanie presque pas sa paroi : elle reste intacte et survit. C'est l'une des raisons de certains échecs de traitement et des infections chroniques.</li></ul>" }
  ]
},

{
  id: 'sertraline', nom: 'Sertraline (antidépresseur ISRS)', emoji: '🧠', categorie: 'medicament',
  classe: 'Inhibiteur sélectif de la recapture de la sérotonine (ISRS)',
  enBref: "Bloque le recyclage de la sérotonine dans les synapses. Son effet thérapeutique vient des adaptations du cerveau, en quelques semaines.",
  formule: 'C₁₇H₁₇Cl₂N', cible: 'Transporteur de la sérotonine (SERT)',
  produits: ['Zoloft', 'Sertraline générique', 'Même famille : fluoxétine (Prozac), escitalopram (Seroplex), paroxétine (Deroxat)'],
  chapitres: ['c13', 'c14'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>Après avoir été libérée dans la synapse, la <strong>sérotonine</strong> est normalement ré-aspirée par le neurone qui l'a libérée, grâce à un transporteur appelé <strong>SERT</strong> (chapitre 14). La sertraline bloque ce transporteur. La sérotonine reste donc plus longtemps dans la fente synaptique et stimule davantage ses récepteurs.</p>
<p>« Sélectif » signifie qu'elle agit beaucoup plus sur la sérotonine que sur la noradrénaline ou la dopamine, contrairement aux anciens antidépresseurs (tricycliques), qui touchaient beaucoup de récepteurs et avaient plus d'effets secondaires.</p>

<h3>Le mystère du délai</h3>
<p>Le blocage de la recapture est <strong>immédiat</strong> (dès les premières heures). Pourtant, l'amélioration de l'humeur ou de l'anxiété prend en général <strong>2 à 6 semaines</strong>. Pourquoi ?</p>
<ul>
  <li>Au début, l'excès de sérotonine active aussi des « autorécepteurs » (5-HT1A) qui freinent les neurones à sérotonine eux-mêmes : un rétrocontrôle qui limite l'effet.</li>
  <li>Avec le temps, ces autorécepteurs se <strong>désensibilisent</strong> (chapitre 13), et les neurones libèrent plus de sérotonine.</li>
  <li>Surtout, le traitement favorise des changements de <strong>plasticité</strong> : production de facteurs de croissance des neurones (comme le BDNF), nouvelles connexions, voire nouveaux neurones dans l'hippocampe. Ces remodelages prennent des semaines.</li>
</ul>
<p>C'est pourquoi l'idée simpliste « la dépression = un manque de sérotonine » est aujourd'hui considérée comme incomplète. L'antidépresseur semble plutôt « débloquer » la capacité du cerveau à se remodeler, ce qui explique aussi pourquoi l'association avec une psychothérapie est souvent plus efficace.</p>

<h3>Effets secondaires expliqués</h3>
<ul>
  <li><strong>Nausées, troubles digestifs</strong> au début : environ 90 % de la sérotonine du corps est dans l'intestin (chapitre 19), qui possède aussi des récepteurs.</li>
  <li><strong>Augmentation transitoire de l'anxiété</strong> les premières semaines, avant les adaptations.</li>
  <li><strong>Troubles sexuels</strong> (baisse du désir, retard d'orgasme) : la sérotonine freine certaines voies impliquées.</li>
  <li><strong>Syndrome d'arrêt</strong> si on arrête brutalement (vertiges, sensations de « décharges électriques », irritabilité) : les récepteurs se sont adaptés à la présence du médicament. Toujours arrêter progressivement, avec un médecin.</li>
</ul>
<div class="box attention"><span class="box-title">⚠️ Syndrome sérotoninergique</span>Associer plusieurs substances qui augmentent la sérotonine (autres antidépresseurs, tramadol, certains antimigraineux, millepertuis, MDMA…) peut provoquer un excès dangereux : agitation, fièvre, tremblements, transpiration, diarrhée. C'est une urgence médicale. Toujours signaler son traitement à un médecin ou un pharmacien.</div>
`,
  cartes: [
    { q: "Comment agit la sertraline ?", r: "Elle bloque le transporteur SERT qui recapture la sérotonine : la sérotonine reste plus longtemps dans la synapse." },
    { q: "Pourquoi un antidépresseur ISRS met-il 2 à 6 semaines à agir ?", r: "Le bénéfice vient d'adaptations lentes : désensibilisation des autorécepteurs, et surtout plasticité (BDNF, nouvelles connexions)." },
    { q: "Pourquoi les ISRS donnent-ils souvent des nausées au début ?", r: "Environ 90 % de la sérotonine du corps est dans l'intestin, qui a ses propres récepteurs." },
    { q: "Qu'est-ce que le syndrome sérotoninergique ?", r: "Un excès dangereux de sérotonine dû à l'association de plusieurs substances (antidépresseurs, tramadol, millepertuis, MDMA…). C'est une urgence." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Si le blocage de la recapture est immédiat, pourquoi ne voit-on pas d'amélioration de l'humeur dès le premier jour ? Que nous apprend ce délai sur ce qu'est vraiment la dépression à l'échelle du cerveau ?</p>",
      reponse: "<ul><li>Le simple fait d'avoir plus de sérotonine dans les synapses ne suffit pas : sinon l'effet serait immédiat.</li><li>Au début, des autorécepteurs freinent les neurones à sérotonine (rétrocontrôle). Ils mettent des semaines à se désensibiliser.</li><li>Le bénéfice semble surtout venir de <b>remodelages</b> : facteurs de croissance (BDNF), nouvelles synapses, neurogenèse dans l'hippocampe. Ces changements de structure prennent du temps.</li><li>Cela suggère que la dépression n'est pas seulement un « déséquilibre chimique », mais implique des circuits et des connexions qui ont perdu leur capacité d'adaptation. Le médicament aide à rouvrir cette plasticité, et l'environnement (thérapie, activité, liens sociaux) aide à orienter les nouveaux circuits.</li></ul>" }
  ]
},

{
  id: 'statines', nom: 'Statines', emoji: '❤️', categorie: 'medicament',
  classe: 'Hypocholestérolémiants',
  enBref: "Freinent la fabrication du cholestérol par le foie, qui en capte alors davantage dans le sang.",
  formule: 'Atorvastatine : C₃₃H₃₅FN₂O₅', cible: 'Enzyme HMG-CoA réductase (inhibition compétitive)',
  produits: ['Tahor (atorvastatine)', 'Crestor (rosuvastatine)', 'Zocor (simvastatine)', 'Levure de riz rouge (contient de la monacoline K, identique à la lovastatine)'],
  chapitres: ['c3', 'c7', 'c17'],
  contenu: `
<h3>D'où vient le cholestérol ?</h3>
<p>Contrairement à une idée reçue, la majeure partie du cholestérol (environ 70-80 %) est <strong>fabriquée par l'organisme lui-même</strong>, surtout par le foie, et non apportée par l'alimentation. Le cholestérol est indispensable : membranes des cellules, hormones stéroïdes, vitamine D, bile (chapitres 3 et 16). Le problème, c'est son excès dans les LDL, qui favorise les plaques dans les artères (chapitre 17).</p>

<h3>Comment ça marche ?</h3>
<p>La fabrication du cholestérol est une longue chaîne d'environ 30 réactions. L'étape qui limite la vitesse de toute la chaîne est réalisée par l'enzyme <strong>HMG-CoA réductase</strong>. Les statines ont une partie qui <strong>imite</strong> le substrat de cette enzyme : elles occupent son site actif (inhibition <strong>compétitive</strong>, chapitre 7), et le foie fabrique moins de cholestérol.</p>
<p>Et voici la partie élégante : quand le foie manque de cholestérol, il réagit en <strong>fabriquant plus de récepteurs aux LDL</strong> à sa surface. Il « aspire » alors davantage de LDL depuis le sang (par endocytose, chapitre 6). Résultat : le taux de LDL-cholestérol dans le sang baisse de 30 à 50 % ou plus selon la statine et la dose.</p>
<p>Les statines ont aussi d'autres effets bénéfiques : elles stabilisent les plaques et réduisent l'inflammation des artères.</p>
<div class="box vie"><span class="box-title">🌍 Le saviez-vous ?</span>La première statine a été découverte dans un champignon (<em>Penicillium citrinum</em>) par le Japonais Akira Endo dans les années 1970. La <strong>levure de riz rouge</strong>, vendue comme complément « naturel », contient de la monacoline K, une molécule <strong>identique</strong> à la lovastatine. Elle a donc les mêmes effets et les mêmes effets secondaires, mais avec des doses non contrôlées.</div>

<h3>Effets secondaires</h3>
<ul>
  <li><strong>Douleurs musculaires</strong> : c'est la plainte la plus fréquente. Le mécanisme est discuté (la chaîne bloquée sert aussi à fabriquer d'autres molécules, comme la coenzyme Q10 utilisée par les mitochondries). Dans des essais où les patients ne savaient pas s'ils prenaient une statine ou un placebo, une grande partie des douleurs survenait aussi sous placebo (effet « nocebo »). Les atteintes musculaires graves sont rares.</li>
  <li><strong>Pamplemousse</strong> : il bloque une enzyme de l'intestin et du foie (CYP3A4) qui détruit certaines statines (simvastatine, atorvastatine). Leur concentration peut fortement augmenter, et le risque musculaire avec. D'où la mention sur la notice.</li>
  <li>Légère augmentation du risque de diabète chez les personnes déjà à risque, largement compensée par la baisse du risque cardiovasculaire quand le traitement est indiqué.</li>
</ul>
<p>Le foie fabriquant surtout du cholestérol la nuit, les statines à courte durée d'action (simvastatine) se prennent de préférence le soir.</p>
`,
  cartes: [
    { q: "D'où vient la majorité du cholestérol du corps ?", r: "De la fabrication par le corps lui-même (surtout le foie), environ 70-80 %, plutôt que de l'alimentation." },
    { q: "Comment agissent les statines ?", r: "Elles inhibent de façon compétitive l'HMG-CoA réductase, l'enzyme qui limite la vitesse de fabrication du cholestérol." },
    { q: "Pourquoi les statines font-elles baisser le LDL dans le sang ?", r: "Le foie, en manque de cholestérol, fabrique plus de récepteurs aux LDL et les capte dans le sang." },
    { q: "Pourquoi éviter le pamplemousse avec certaines statines ?", r: "Il bloque l'enzyme CYP3A4 qui les détruit : leur concentration augmente, et le risque d'effets musculaires aussi." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Une personne dit : « Je mange très peu de graisses et d'œufs, donc mon cholestérol ne peut pas être élevé. » Pourtant son LDL est haut. Comment est-ce possible, et pourquoi une statine peut-elle l'aider alors que son régime ne suffit pas ?</p>",
      reponse: "<ul><li>La majorité du cholestérol est <b>fabriquée par le foie</b>. Le taux sanguin dépend beaucoup de la génétique : vitesse de fabrication, nombre de récepteurs aux LDL (certaines personnes ont une hypercholestérolémie familiale, avec des récepteurs défectueux).</li><li>Le cholestérol alimentaire a un effet modéré chez la plupart des gens (les graisses saturées et trans influencent plus le LDL que le cholestérol des œufs).</li><li>La statine agit sur la <b>source principale</b> : elle freine la fabrication par le foie, qui compense en captant plus de LDL dans le sang.</li><li>Le mode de vie reste important (alimentation, activité, tabac), mais il ne suffit pas toujours face à une prédisposition génétique.</li></ul>" }
  ]
},

{
  id: 'cortisone', nom: 'Cortisone et corticoïdes', emoji: '🔥', categorie: 'medicament',
  classe: 'Anti-inflammatoires stéroïdiens (glucocorticoïdes)',
  enBref: "Imitent le cortisol, entrent dans le noyau des cellules et éteignent les gènes de l'inflammation. Très puissants, avec des effets secondaires à long terme.",
  formule: 'Prednisolone : C₂₁H₂₈O₅', cible: 'Récepteur des glucocorticoïdes (récepteur nucléaire)',
  produits: ['Solupred (prednisolone)', 'Cortancyl (prednisone)', 'Crèmes à l\'hydrocortisone', 'Sprays nasaux (Nasonex…)', 'Inhalateurs pour l\'asthme (béclométasone…)', 'Infiltrations'],
  chapitres: ['c10', 'c13', 'c18'],
  contenu: `
<h3>Le cortisol, hormone naturelle</h3>
<p>Les glandes surrénales (au-dessus des reins) produisent le <strong>cortisol</strong>, une hormone <strong>stéroïde</strong> dérivée du cholestérol. Il augmente le matin et lors des stress. Il mobilise l'énergie (fait monter la glycémie) et <strong>freine l'inflammation et le système immunitaire</strong>, pour éviter qu'ils ne s'emballent. Les médicaments corticoïdes (prednisone, prednisolone, dexaméthasone…) sont des versions plus puissantes et plus durables du cortisol.</p>

<h3>Comment ça marche ?</h3>
<p>Étant hydrophobe, le corticoïde <strong>traverse la membrane</strong> des cellules (chapitre 13). Dans le cytoplasme, il se fixe sur son <strong>récepteur</strong>. Le couple entre dans le <strong>noyau</strong> et agit directement sur la lecture des gènes (chapitre 10) :</p>
<ul>
  <li>il <strong>éteint</strong> les gènes de l'inflammation, notamment en bloquant les facteurs de transcription qui commandent la production des cytokines inflammatoires ;</li>
  <li>il <strong>allume</strong> des gènes anti-inflammatoires, dont une protéine (l'annexine A1) qui freine la libération de l'acide arachidonique. Moins d'acide arachidonique, c'est moins de prostaglandines <em>et</em> moins de leucotriènes : un blocage plus en amont que l'ibuprofène.</li>
</ul>
<p>Comme l'effet passe par la modification des gènes, il met quelques heures à apparaître, mais il est très puissant et large : allergies sévères, asthme, poussées de maladies auto-immunes, eczéma, œdèmes.</p>

<h3>Les effets secondaires expliqués par le mécanisme</h3>
<p>Les corticoïdes agissent sur les gènes de presque toutes les cellules. En traitement <strong>prolongé</strong> par voie générale (comprimés), on retrouve donc des effets exagérés du cortisol :</p>
<ul>
  <li><strong>Glycémie</strong> qui monte (risque de diabète), appétit augmenté, prise de poids et redistribution des graisses (visage arrondi, ventre) ;</li>
  <li><strong>os</strong> fragilisés (ostéoporose) et muscles affaiblis ;</li>
  <li><strong>peau</strong> amincie (moins de collagène), bleus faciles, cicatrisation plus lente ;</li>
  <li><strong>défenses immunitaires</strong> réduites, donc plus d'infections ;</li>
  <li>rétention de sel et d'eau, tension qui monte ; troubles du sommeil et de l'humeur.</li>
</ul>
<p>Les formes <strong>locales</strong> (crème, spray nasal, inhalateur) agissent là où il faut, avec très peu de passage dans le sang, donc beaucoup moins d'effets généraux. Les cures courtes (quelques jours) sont en général bien tolérées.</p>
<div class="box attention"><span class="box-title">⚠️ Ne jamais arrêter brutalement un traitement long</span>Les corticoïdes exercent un <strong>rétrocontrôle négatif</strong> sur l'hypothalamus et l'hypophyse (le même principe qu'au chapitre 20) : le cerveau « croit » qu'il y a assez de cortisol et arrête de stimuler les surrénales, qui se mettent au repos et s'atrophient. Si on arrête brutalement après plusieurs semaines, les surrénales ne peuvent pas redémarrer tout de suite : on manque de cortisol (fatigue extrême, chute de tension, malaise), ce qui peut être grave. D'où une diminution progressive des doses.</div>
`,
  cartes: [
    { q: "Comment agissent les corticoïdes ?", r: "Ils traversent la membrane, se fixent sur un récepteur dans le cytoplasme, entrent dans le noyau et éteignent les gènes de l'inflammation (et en allument d'autres anti-inflammatoires)." },
    { q: "Pourquoi les corticoïdes sont-ils plus « larges » que l'ibuprofène ?", r: "Ils freinent l'inflammation en amont (moins d'acide arachidonique, moins de cytokines), et bloquent donc prostaglandines ET leucotriènes." },
    { q: "Effets secondaires d'un traitement corticoïde prolongé par voie générale ?", r: "Hyperglycémie, prise de poids, ostéoporose, peau fine, infections, hypertension, troubles du sommeil et de l'humeur." },
    { q: "Pourquoi ne faut-il pas arrêter brutalement un traitement corticoïde long ?", r: "Par rétrocontrôle négatif, les surrénales se sont mises au repos : elles ne peuvent pas produire tout de suite assez de cortisol." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Pourquoi un asthmatique peut-il utiliser un inhalateur de corticoïde tous les jours pendant des années, alors qu'un traitement en comprimés aussi long pose beaucoup plus de problèmes ?</p>",
      reponse: "<ul><li>L'inhalateur dépose le corticoïde <b>directement sur la cible</b> (les bronches), à une dose environ 100 fois plus faible que les comprimés (en microgrammes et non en milligrammes).</li><li>La petite partie avalée est en grande partie détruite par le foie lors du premier passage, avant d'atteindre le reste du corps (les molécules inhalées sont choisies pour ça).</li><li>Le corps entier n'est donc quasiment pas exposé : peu d'effets sur la glycémie, les os, la peau ou les surrénales.</li><li>Seuls des effets locaux sont possibles (mycose de la bouche, voix enrouée), évités en se rinçant la bouche après chaque prise.</li></ul>" }
  ]
},

{
  id: 'insuline', nom: 'Insuline', emoji: '💉', categorie: 'medicament',
  classe: 'Hormone hypoglycémiante (traitement du diabète)',
  enBref: "L'hormone qui fait entrer le glucose dans les cellules. Comme c'est une protéine, elle doit être injectée.",
  formule: '51 acides aminés en 2 chaînes, reliées par des ponts disulfure', cible: 'Récepteur à l\'insuline (récepteur-enzyme)',
  produits: ['Insulines rapides : NovoRapid, Humalog, Fiasp', 'Insulines lentes : Lantus, Toujeo (glargine), Tresiba', 'Stylos injecteurs, pompes à insuline'],
  chapitres: ['c4', 'c12', 'c13', 'c16'],
  contenu: `
<h3>Comment agit l'insuline naturelle ?</h3>
<p>Après un repas, la glycémie monte, et les cellules β du pancréas libèrent de l'insuline (chapitre 16). L'insuline se fixe sur son <strong>récepteur</strong>, un récepteur-enzyme qui traverse la membrane (chapitre 13). Le récepteur s'active (il ajoute des phosphates sur lui-même et sur des protéines relais), et déclenche une cascade de signaux :</p>
<ul>
  <li>dans les <strong>muscles</strong> et le <strong>tissu adipeux</strong> : des transporteurs de glucose (<strong>GLUT4</strong>), stockés dans des vésicules à l'intérieur de la cellule, sont envoyés vers la membrane et s'y insèrent (exocytose, chapitre 6). Le glucose peut alors entrer massivement ;</li>
  <li>dans le <strong>foie</strong> : stockage du glucose en glycogène, arrêt de la production de glucose ;</li>
  <li>partout : stockage des graisses, synthèse de protéines.</li>
</ul>

<h3>Pourquoi faut-il l'injecter ?</h3>
<p>L'insuline est une <strong>protéine</strong> (51 acides aminés). Avalée, elle serait découpée par les enzymes digestives (chapitre 16) comme n'importe quelle protéine de steak, et elle est de toute façon trop grosse pour traverser la paroi de l'intestin. On l'injecte donc sous la peau, d'où elle passe dans le sang.</p>

<h3>Insulines modifiées : jouer sur la structure</h3>
<p>Aujourd'hui, l'insuline est produite par des bactéries ou des levures génétiquement modifiées (chapitre 12). Et on a appris à modifier sa séquence pour changer sa vitesse d'action :</p>
<ul>
  <li><strong>Naturellement</strong>, les molécules d'insuline s'associent par 6 (des hexamères) dans le flacon et sous la peau. Elles doivent se séparer avant de passer dans le sang, ce qui ralentit l'action.</li>
  <li><strong>Insulines rapides</strong> (NovoRapid, Humalog) : on a échangé ou remplacé un ou deux acides aminés à un endroit clé, ce qui empêche les molécules de bien s'associer. Elles passent plus vite dans le sang : on les injecte juste avant le repas.</li>
  <li><strong>Insulines lentes</strong> (glargine / Lantus) : on a modifié la séquence pour qu'elle soit soluble à pH acide (dans le flacon), mais qu'elle <strong>précipite</strong> en micro-cristaux au pH neutre de la peau (chapitre 2). Ces cristaux se dissolvent lentement, ce qui libère l'insuline en continu pendant environ 24 heures.</li>
</ul>
<p>C'est une magnifique application de « la forme fait la fonction » (chapitre 4) : quelques acides aminés changés suffisent à transformer la pharmacologie.</p>

<h3>Le principal risque : l'hypoglycémie</h3>
<p>Trop d'insuline par rapport au sucre disponible (repas sauté, effort imprévu, erreur de dose), et la glycémie chute. Le cerveau, très dépendant du glucose, est le premier touché : tremblements, sueurs, faim, confusion, voire malaise et perte de connaissance. Le traitement immédiat : 15 g de sucre rapide (3 morceaux de sucre, un verre de jus), puis un contrôle. Le glucagon injectable ou nasal existe pour les hypoglycémies sévères.</p>
<p>Autre conseil : <strong>changer de site d'injection</strong>, car injecter toujours au même endroit crée des boules de graisse (lipohypertrophies) où l'insuline est mal absorbée.</p>
`,
  cartes: [
    { q: "Comment l'insuline fait-elle entrer le glucose dans les muscles ?", r: "Son récepteur déclenche une cascade qui envoie des transporteurs GLUT4, stockés dans des vésicules, vers la membrane." },
    { q: "Pourquoi l'insuline ne peut-elle pas être prise en comprimé ?", r: "C'est une protéine : elle serait digérée par les enzymes, et elle est trop grosse pour traverser l'intestin." },
    { q: "Comment fonctionne une insuline lente comme la glargine ?", r: "Soluble à pH acide dans le flacon, elle précipite en micro-cristaux au pH neutre sous la peau, qui se dissolvent lentement." },
    { q: "Que faire face à une hypoglycémie ?", r: "Prendre 15 g de sucre rapide (3 sucres, un verre de jus), puis recontrôler. Glucagon en cas d'hypoglycémie sévère." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Pourquoi un effort physique peut-il provoquer une hypoglycémie chez un diabétique sous insuline, parfois plusieurs heures après le sport ?</p>",
      indice: "Pendant l'effort, les muscles peuvent faire entrer du glucose même sans insuline. Et après ?",
      reponse: "<ul><li>Pendant l'effort, la contraction musculaire envoie à elle seule des transporteurs <b>GLUT4</b> vers la membrane, <b>indépendamment de l'insuline</b>. Les muscles captent beaucoup de glucose. Si l'insuline injectée continue d'agir en plus, la glycémie chute.</li><li>Après l'effort, les muscles reconstituent leurs réserves de <b>glycogène</b> et restent plus <b>sensibles à l'insuline</b> pendant plusieurs heures (jusqu'à 24 heures) : ils continuent à « pomper » du glucose, même la nuit.</li><li>D'où les conseils : ajuster les doses d'insuline avant et après le sport, prendre une collation, et surveiller la glycémie, y compris le soir.</li></ul>" }
  ]
},

{
  id: 'lidocaine', nom: 'Lidocaïne (anesthésique local)', emoji: '🦷', categorie: 'medicament',
  classe: 'Anesthésique local',
  enBref: "Bouche les canaux à sodium des nerfs : le message de douleur ne part jamais vers le cerveau.",
  formule: 'C₁₄H₂₂N₂O', cible: 'Canaux sodium voltage-dépendants des neurones',
  produits: ['Xylocaïne (dentiste, petites chirurgies)', 'Crème EMLA (avant une prise de sang, un vaccin, un tatouage)', 'Gels pour les gencives et les aphtes', 'Patchs contre certaines douleurs nerveuses'],
  chapitres: ['c2', 'c6', 'c14'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>Un message de douleur voyage dans le nerf sous forme de <strong>potentiels d'action</strong>, qui dépendent de l'ouverture des <strong>canaux à sodium</strong> (chapitre 14). La lidocaïne se loge <strong>à l'intérieur</strong> de ces canaux et les bouche. Sans entrée de Na⁺, pas de dépolarisation, pas de potentiel d'action : le message ne part pas. La pression reste perçue (certaines fibres sont plus résistantes), mais pas la douleur.</p>
<p>Elle agit en priorité sur les canaux qui s'ouvrent souvent (les nerfs très actifs, comme les fibres de la douleur) et sur les fibres fines, qui sont bloquées en premier.</p>

<h3>Une histoire de pH : la molécule à deux visages</h3>
<p>La lidocaïne existe sous deux formes, selon le pH (chapitre 2) :</p>
<ul>
  <li>une forme <strong>neutre</strong> (sans charge), liposoluble, qui peut <strong>traverser la membrane</strong> du nerf ;</li>
  <li>une forme <strong>chargée</strong> (+), qui ne traverse pas, mais qui est celle qui <strong>bloque le canal</strong> de l'intérieur.</li>
</ul>
<p>La molécule doit donc d'abord entrer sous forme neutre, puis se recharger à l'intérieur pour agir.</p>
<div class="box vie"><span class="box-title">🦷 Pourquoi l'anesthésie marche mal sur une dent infectée</span>Un tissu infecté ou enflammé est <strong>plus acide</strong>. En milieu acide, la lidocaïne capte des H⁺ et se retrouve surtout sous forme chargée, qui ne peut pas traverser la membrane du nerf. Elle reste dehors et agit beaucoup moins. C'est pourquoi le dentiste a parfois du mal à endormir un abcès, et doit injecter plus loin, là où le tissu est sain.</div>

<h3>Pourquoi ajoute-t-on de l'adrénaline ?</h3>
<p>Souvent, l'anesthésique est associé à de l'<strong>adrénaline</strong>, qui contracte les petits vaisseaux sanguins (récepteurs α, chapitre 13). L'anesthésique est alors moins vite emporté par le sang : il agit <strong>plus longtemps</strong>, à plus faible dose, et il y a moins de saignements. C'est aussi pour ça qu'on peut sentir le cœur battre un peu plus vite après une piqûre chez le dentiste.</p>

<h3>Précautions</h3>
<ul>
  <li>À forte dose dans le sang, la lidocaïne bloque aussi les canaux à sodium du <strong>cœur</strong> et du <strong>cerveau</strong> : troubles du rythme, convulsions. C'est pour ça que les doses sont limitées (et elle sert d'ailleurs aussi de médicament contre certaines arythmies).</li>
  <li>Après une anesthésie dentaire, attendre la fin de l'engourdissement avant de manger : on peut se mordre la joue ou la langue sans le sentir.</li>
</ul>
`,
  cartes: [
    { q: "Comment agit la lidocaïne ?", r: "Elle bloque de l'intérieur les canaux à sodium des nerfs : pas de potentiel d'action, donc pas de message de douleur." },
    { q: "Pourquoi la lidocaïne a-t-elle besoin de deux formes (neutre et chargée) ?", r: "La forme neutre traverse la membrane du nerf ; la forme chargée bloque le canal de l'intérieur." },
    { q: "Pourquoi l'anesthésie locale marche-t-elle mal sur un tissu infecté ?", r: "Le tissu est acide : la lidocaïne reste surtout sous forme chargée et ne peut pas traverser la membrane du nerf." },
    { q: "Pourquoi associe-t-on souvent de l'adrénaline aux anesthésiques locaux ?", r: "Elle contracte les vaisseaux : l'anesthésique reste plus longtemps sur place et il y a moins de saignement." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>En s'aidant de la notion de pH et de la forme chargée ou neutre, expliquer pourquoi un dentiste a parfois besoin de plusieurs injections pour endormir une dent avec un abcès.</p>",
      reponse: "<ul><li>Un abcès est un foyer d'infection et d'inflammation : le tissu est plus <b>acide</b> (pH plus bas) que la normale.</li><li>En milieu acide, la lidocaïne capte des H⁺ : la majorité des molécules sont sous forme <b>chargée</b>.</li><li>La forme chargée ne traverse pas la membrane lipidique du nerf (cœur hydrophobe, chapitre 6) : elle ne peut pas atteindre le canal à sodium par l'intérieur.</li><li>Résultat : moins de molécules actives arrivent à destination, l'effet est faible. Le dentiste peut injecter plus de produit, ou injecter <b>à distance</b>, sur le trajet du nerf, dans un tissu sain au pH normal (anesthésie « tronculaire »).</li></ul>" }
  ]
},

{
  id: 'morphine', nom: 'Morphine et opioïdes', emoji: '🌺', categorie: 'medicament',
  classe: 'Antalgiques opioïdes',
  enBref: "Imitent les endorphines sur leurs récepteurs : très efficaces contre la douleur, mais avec constipation, tolérance, dépendance et risque respiratoire.",
  formule: 'Morphine : C₁₇H₁₉NO₃', cible: 'Récepteurs opioïdes μ (mu), des RCPG',
  produits: ['Morphine (Skenan, Actiskenan)', 'Codéine (Codoliprane, Dafalgan codéiné)', 'Tramadol (Topalgic, Contramal)', 'Lopéramide (Imodium) : un opioïde qui ne va pas au cerveau !', 'Naloxone (Nalscue, Prenoxad) : l\'antidote'],
  chapitres: ['c13', 'c14'],
  contenu: `
<h3>Un système antidouleur naturel</h3>
<p>L'organisme fabrique ses propres « morphines » : les <strong>endorphines</strong> et enképhalines. Elles sont libérées lors d'un stress intense, d'une blessure, ou d'un effort prolongé. Elles se fixent sur les <strong>récepteurs opioïdes</strong>, présents dans la moelle épinière, le cerveau et l'intestin. La morphine, extraite du pavot, est un <strong>agoniste</strong> de ces récepteurs (chapitre 13) : une fausse clé qui active la serrure.</p>

<h3>Comment ça marche ?</h3>
<p>Les récepteurs opioïdes (surtout le type μ, « mu ») sont des RCPG. Une fois activés, ils freinent les neurones de deux façons :</p>
<ul>
  <li>ils <strong>ferment des canaux à calcium</strong> dans les terminaisons des neurones de la douleur. Moins de calcium, c'est moins de neurotransmetteurs libérés (chapitre 14) : le message de douleur est moins bien transmis dans la moelle épinière ;</li>
  <li>ils <strong>ouvrent des canaux à potassium</strong> : le K⁺ sort, l'intérieur devient plus négatif, et le neurone est plus loin du seuil de déclenchement.</li>
</ul>
<p>Dans le cerveau, ils modifient aussi la <strong>perception</strong> de la douleur : on la sent, mais elle « dérange » moins. Et ils activent indirectement le circuit de la dopamine (récompense), d'où l'euphorie et le risque d'addiction.</p>

<h3>Les effets secondaires viennent des récepteurs ailleurs</h3>
<ul>
  <li><strong>Constipation</strong> (très fréquente, sans tolérance) : l'intestin est plein de récepteurs opioïdes qui ralentissent ses mouvements. Le <strong>lopéramide</strong> (Imodium) exploite exactement cet effet pour stopper les diarrhées : c'est un opioïde que des pompes (la P-glycoprotéine) rejettent hors du cerveau, donc il agit seulement sur l'intestin.</li>
  <li><strong>Dépression respiratoire</strong> : le centre de commande de la respiration (dans le tronc cérébral) porte des récepteurs μ. Une dose trop forte ralentit la respiration jusqu'à l'arrêt : c'est la cause de décès des overdoses.</li>
  <li><strong>Pupilles en tête d'épingle</strong> (myosis), nausées, somnolence, démangeaisons.</li>
  <li><strong>Tolérance et dépendance</strong> : les récepteurs se désensibilisent (chapitre 13), il en faut plus pour le même effet, et l'arrêt brutal provoque un sevrage.</li>
</ul>

<h3>La codéine : un promédicament imprévisible</h3>
<p>La codéine est peu active en elle-même : une enzyme du foie (le CYP2D6) en transforme une partie en <strong>morphine</strong>. Or, selon leurs gènes, certaines personnes ont une enzyme très peu active (la codéine ne les soulage presque pas), et d'autres une enzyme ultra-rapide (elles produisent beaucoup de morphine, avec un risque d'intoxication). Des décès d'enfants ont conduit à interdire la codéine avant 12 ans. C'est un exemple concret de <strong>pharmacogénétique</strong> (chapitre 12).</p>

<div class="box attention"><span class="box-title">⚠️ L'antidote : la naloxone</span>La <strong>naloxone</strong> est un <strong>antagoniste</strong> à forte affinité : elle déloge les opioïdes de leurs récepteurs sans les activer. Injectée ou en spray nasal, elle fait revenir la respiration en quelques minutes en cas d'overdose. Son effet est parfois plus court que celui de l'opioïde, donc il faut toujours appeler les secours. Elle est disponible en pharmacie, et recommandée aux personnes traitées par opioïdes et à leur entourage.</div>
`,
  cartes: [
    { q: "Comment agit la morphine ?", r: "C'est un agoniste des récepteurs opioïdes μ (RCPG) : elle ferme des canaux Ca²⁺ et ouvre des canaux K⁺, ce qui freine la transmission de la douleur." },
    { q: "Pourquoi les opioïdes constipent-ils ?", r: "L'intestin a des récepteurs opioïdes qui ralentissent ses mouvements. (Le lopéramide/Imodium exploite cet effet sans aller au cerveau.)" },
    { q: "Pourquoi une overdose d'opioïdes peut-elle tuer ?", r: "Les récepteurs μ du tronc cérébral ralentissent la respiration jusqu'à l'arrêt (dépression respiratoire)." },
    { q: "Pourquoi l'effet de la codéine varie-t-il beaucoup d'une personne à l'autre ?", r: "Elle doit être transformée en morphine par l'enzyme CYP2D6, dont l'activité dépend des gènes (lente ou ultra-rapide)." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Le lopéramide (Imodium) est un opioïde, et pourtant il ne soulage pas la douleur, ne crée pas d'euphorie et n'est pas classé comme stupéfiant aux doses normales. Comment est-ce possible ?</p>",
      reponse: "<ul><li>Le lopéramide active bien les récepteurs opioïdes, mais il est reconnu par des <b>pompes</b> (P-glycoprotéine) dans la barrière qui protège le cerveau, qui le rejettent dehors. Il est aussi en grande partie détruit par le foie après absorption.</li><li>Il agit donc presque uniquement sur les récepteurs opioïdes de l'<b>intestin</b> : il ralentit les mouvements intestinaux et stoppe la diarrhée.</li><li>Sans accès au cerveau : pas d'effet sur la douleur, pas d'euphorie, pas de dépression respiratoire aux doses normales.</li><li>Attention : à des doses massives (mésusage), il peut saturer ces protections et devenir dangereux, notamment pour le cœur.</li></ul>" }
  ]
}
);
