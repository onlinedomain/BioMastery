window.MOLECULES = window.MOLECULES || [];
window.MOLECULES.push(

/* ============================ MOLÉCULES DU QUOTIDIEN ============================ */

{
  id: 'cafeine', nom: 'Caféine', emoji: '☕', categorie: 'quotidien',
  classe: 'Stimulant (méthylxanthine)',
  enBref: "Se fait passer pour l'adénosine, la molécule de la fatigue, et bloque ses récepteurs.",
  formule: 'C₈H₁₀N₄O₂', cible: 'Récepteurs de l\'adénosine (A1 et A2A)',
  produits: ['Café (expresso ≈ 60-80 mg, tasse de filtre ≈ 80-120 mg)', 'Thé (≈ 30-50 mg la tasse)', 'Red Bull, Monster (≈ 80 mg / 250 mL)', 'Coca-Cola (≈ 30-35 mg / canette)', 'Chocolat noir (un peu)', 'Certains antalgiques'],
  chapitres: ['c13', 'c14'],
  contenu: `
<h3>L'adénosine, le compteur de fatigue</h3>
<p>Lorsque les neurones travaillent, ils consomment de l'<strong>ATP</strong> (chapitre 8). Un des produits de cette consommation est l'<strong>adénosine</strong>, qui s'accumule dans le cerveau au fil de la journée. En se fixant sur ses récepteurs, elle freine l'activité des neurones et crée la <strong>pression de sommeil</strong> : plus l'éveil se prolonge, plus l'adénosine s'accumule et plus le besoin de sommeil augmente. Pendant le sommeil, elle est éliminée.</p>

<h3>Comment agit la caféine ?</h3>
<p>La caféine a une forme proche de l'adénosine. Elle se fixe sur ses récepteurs <strong>sans les activer</strong> : c'est un <strong>antagoniste</strong> (chapitre 13). L'adénosine ne peut plus faire son travail de frein : les neurones restent plus actifs. La caféine ne donne donc pas d'énergie : elle <strong>masque</strong> la fatigue. Elle augmente aussi indirectement la libération de dopamine et de noradrénaline (vigilance, humeur).</p>
<p>Elle atteint le cerveau en 15 à 45 minutes, et sa <strong>demi-vie</strong> est d'environ 5 heures (de 3 à 7 selon les personnes). Autrement dit, la moitié d'un café de 16 h est encore là à 21 h. Elle est plus longue pendant la grossesse ou sous pilule, plus courte chez les fumeurs. La vitesse d'élimination dépend aussi des gènes (enzyme CYP1A2) : certains dorment comme des bébés après un expresso, d'autres non.</p>
<div class="box vie"><span class="box-title">🌍 Le « coup de barre » de fin d'effet</span>Pendant que la caféine occupe les récepteurs, l'adénosine continue de s'accumuler. Quand la caféine est éliminée, toute cette adénosine accumulée se fixe d'un coup : la fatigue revient d'autant plus fort.</div>

<h3>Tolérance et sevrage</h3>
<p>Avec une consommation régulière, le cerveau fabrique <strong>plus de récepteurs</strong> à l'adénosine pour compenser. Il faut plus de café pour le même effet. À l'arrêt, tous ces récepteurs captent l'adénosine : fatigue, irritabilité, et <strong>maux de tête</strong> (l'adénosine dilate les vaisseaux du cerveau, alors que la caféine les contractait). Ces symptômes durent 2 à 9 jours. C'est aussi pourquoi certains antalgiques contiennent de la caféine : elle renforce leur effet sur certains maux de tête.</p>

<h3>Bon à savoir</h3>
<ul>
  <li>Repère pour un adulte en bonne santé : jusqu'à environ <strong>400 mg par jour</strong> (EFSA), et environ 200 mg pendant la grossesse.</li>
  <li>Pour protéger le sommeil, éviter la caféine environ <strong>6 à 8 heures</strong> avant de se coucher. Même si on s'endort, elle peut réduire le sommeil profond.</li>
  <li>Les plantes fabriquent la caféine comme <strong>insecticide naturel</strong> : elle est toxique pour beaucoup d'insectes.</li>
</ul>
`,
  cartes: [
    { q: "Comment la caféine réduit-elle la fatigue ?", r: "Elle bloque (antagoniste) les récepteurs de l'adénosine, une molécule qui s'accumule pendant l'éveil et freine les neurones." },
    { q: "Quelle est la demi-vie de la caféine ?", r: "Environ 5 heures (3 à 7) : la moitié d'un café de 16 h est encore présente à 21 h." },
    { q: "Pourquoi l'arrêt du café donne-t-il mal à la tête ?", r: "Le cerveau a fabriqué plus de récepteurs à l'adénosine. Sans caféine, l'adénosine agit fortement et dilate les vaisseaux cérébraux." },
    { q: "Dose de caféine maximale conseillée pour un adulte ?", r: "Environ 400 mg/jour (200 mg pendant la grossesse)." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Pourquoi une sieste de 20 minutes juste après avoir bu un café (la « sieste-café ») peut-elle être plus efficace qu'un café seul ou une sieste seule ?</p>",
      reponse: "<ul><li>La caféine met environ 20 à 30 minutes à atteindre le cerveau.</li><li>Pendant la courte sieste, le cerveau <b>élimine une partie de l'adénosine</b> accumulée, ce qui libère des récepteurs.</li><li>Au réveil, la caféine arrive et bloque les récepteurs restants : on cumule une baisse réelle de l'adénosine et un blocage de ce qui reste.</li><li>La sieste doit rester courte (environ 20 minutes) pour ne pas entrer en sommeil profond, dont on se réveille groggy.</li></ul>" }
  ]
},

{
  id: 'capsaicine', nom: 'Capsaïcine', emoji: '🌶️', categorie: 'quotidien',
  classe: 'Alcaloïde du piment (agoniste de TRPV1)',
  enBref: "Active le capteur de brûlure de la bouche et de la peau : le cerveau croit que ça brûle.",
  formule: 'C₁₈H₂₇NO₃', cible: 'Canal TRPV1 (capteur de chaleur douloureuse)',
  produits: ['Piments (jalapeño, cayenne, habanero…)', 'Tabasco, sauce sriracha, harissa', 'Patchs et crèmes contre certaines douleurs (Qutenza)', 'Sprays au poivre (gaz poivre)'],
  chapitres: ['c2', 'c15'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>Le canal <strong>TRPV1</strong>, présent sur les terminaisons nerveuses de la bouche et de la peau, s'ouvre normalement au-delà de 43 °C environ pour signaler une brûlure (chapitre 15). La capsaïcine se fixe sur une poche de ce canal et l'<strong>ouvre</strong> à température normale. Des ions Na⁺ et Ca²⁺ entrent, le neurone se dépolarise et envoie un message identique à celui d'une vraie brûlure.</p>
<p>Le cerveau réagit comme s'il avait chaud : sueur, rougeur, nez qui coule, larmes. Et il libère des endorphines, ce qui expliquerait en partie le plaisir (presque addictif) des amateurs de piment.</p>
<p>La force d'un piment se mesure en <strong>unités Scoville</strong>, qui correspondent à la quantité de capsaïcine (et de molécules cousines) : environ 5 000 pour un jalapeño, 100 000 à 350 000 pour un habanero, plus de 2 millions pour les piments les plus forts.</p>

<h3>Pourquoi l'eau n'aide pas</h3>
<p>La capsaïcine est une molécule <strong>hydrophobe</strong> (longue queue carbonée, chapitre 2). L'eau ne la dissout pas, elle l'étale. Ce qui marche : le <strong>lait</strong>, le yaourt ou un aliment gras (les graisses la dissolvent, et la caséine du lait l'entoure et l'emporte), ou un morceau de pain qui frotte.</p>

<h3>Le paradoxe : un antidouleur</h3>
<p>Une exposition prolongée ou très concentrée fait entrer beaucoup de calcium dans les terminaisons nerveuses, qui finissent par se <strong>désensibiliser</strong>, voire se rétracter temporairement (chapitre 13). Des patchs très concentrés (8 %), appliqués à l'hôpital, sont utilisés contre certaines douleurs nerveuses chroniques, avec un effet qui peut durer plusieurs semaines. C'est aussi pourquoi les grands amateurs de piment deviennent moins sensibles.</p>
<div class="box vie"><span class="box-title">🐦 Un piment pour les oiseaux</span>Les oiseaux ont un TRPV1 insensible à la capsaïcine : ils mangent les piments sans souffrir et dispersent les graines intactes. Les mammifères, eux, broient les graines avec leurs dents. La capsaïcine serait donc une arme évolutive pour choisir ses « transporteurs » de graines ! Les éleveurs en mettent d'ailleurs dans les graines des mangeoires pour décourager les écureuils.</div>
`,
  cartes: [
    { q: "Comment la capsaïcine donne-t-elle une sensation de brûlure ?", r: "Elle ouvre le canal TRPV1, le capteur de chaleur douloureuse (> 43 °C), à température normale." },
    { q: "Pourquoi le lait calme-t-il mieux le piment que l'eau ?", r: "La capsaïcine est hydrophobe : les graisses et la caséine du lait la dissolvent et l'emportent, alors que l'eau l'étale." },
    { q: "Comment la capsaïcine peut-elle soulager la douleur ?", r: "Une exposition forte ou prolongée désensibilise les terminaisons nerveuses porteuses de TRPV1." },
    { q: "Pourquoi les oiseaux mangent-ils les piments sans problème ?", r: "Leur TRPV1 est insensible à la capsaïcine." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Pourquoi se frotter les yeux après avoir coupé des piments est-il si douloureux, même plusieurs heures après, et même après s'être lavé les mains à l'eau ?</p>",
      reponse: "<ul><li>Les yeux et les muqueuses sont riches en terminaisons nerveuses porteuses de <b>TRPV1</b>, et ne sont pas protégés par une couche cornée comme la peau des mains.</li><li>La capsaïcine est <b>hydrophobe</b> : un lavage à l'eau seule la retire mal. Elle reste sur les doigts, dans les lipides de la peau.</li><li>Il faut se laver les mains avec du savon (tensioactif qui emballe les molécules hydrophobes), voire les frotter d'abord avec un peu d'huile, ou porter des gants.</li></ul>" }
  ]
},

{
  id: 'menthol', nom: 'Menthol', emoji: '🌿', categorie: 'quotidien',
  classe: 'Terpène de la menthe (agoniste de TRPM8)',
  enBref: "Active le capteur du froid : sensation de fraîcheur sans aucun changement de température.",
  formule: 'C₁₀H₂₀O', cible: 'Canal TRPM8 (capteur du frais)',
  produits: ['Chewing-gums, bonbons à la menthe', 'Dentifrices, bains de bouche', 'Vicks VapoRub, baume du tigre', 'Gels « effet froid » pour les muscles', 'Sirops et pastilles pour la gorge'],
  chapitres: ['c15'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>Le canal <strong>TRPM8</strong> s'ouvre quand la température descend sous environ 25 °C (chapitre 15). Le <strong>menthol</strong> s'y fixe et l'ouvre à température normale. Le neurone envoie le message « froid ». Il rend aussi TRPM8 plus sensible : c'est pour ça qu'un verre d'eau après un chewing-gum à la menthe paraît glacé.</p>
<p>Le menthol existe sous plusieurs formes « miroir » (chapitre 4) : la forme naturelle de la menthe (le L-menthol) est de loin la plus rafraîchissante, ce qui montre encore une fois à quel point les récepteurs sont sensibles à la forme 3D.</p>

<h3>L'illusion du nez débouché</h3>
<p>Le Vicks ou les pastilles mentholées donnent l'impression de mieux respirer. Mais les mesures montrent qu'ils ne <strong>débouchent pas</strong> réellement le nez. Le menthol active les capteurs de froid du nez, qui signalent normalement un flux d'air frais. Le cerveau interprète : « l'air passe bien ». C'est une sensation réelle, mais un effet sur le confort, pas sur l'obstruction.</p>

<h3>Contre la douleur ?</h3>
<p>Les gels « effet froid » et le baume du tigre soulagent un peu certaines douleurs musculaires : l'activation des voies du froid peut atténuer les signaux de douleur au niveau de la moelle épinière (contre-irritation), sans refroidir réellement le muscle.</p>

<div class="box attention"><span class="box-title">⚠️ Précautions</span>
<ul>
<li>Les produits à base de menthol, de camphre ou d'huiles essentielles sont <strong>contre-indiqués chez les jeunes enfants</strong> (en dessous de 30 mois, voire plus selon les produits) : ils peuvent provoquer des spasmes du larynx ou des convulsions.</li>
<li>Les cigarettes mentholées sont interdites dans l'Union européenne depuis 2020 : la fraîcheur du menthol masque l'irritation de la fumée et facilite l'initiation au tabac, notamment chez les jeunes.</li>
</ul></div>
`,
  cartes: [
    { q: "Comment le menthol donne-t-il une sensation de froid ?", r: "Il active le canal TRPM8, le capteur du frais, sans changer la température." },
    { q: "Le menthol débouche-t-il vraiment le nez ?", r: "Non : il active les capteurs de froid du nez, ce que le cerveau interprète comme un bon flux d'air." },
    { q: "Pourquoi l'eau paraît-elle glacée après un chewing-gum à la menthe ?", r: "Le menthol rend TRPM8 plus sensible : la même eau active plus fortement le capteur du froid." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Pourquoi les fabricants de tabac ajoutaient-ils du menthol dans certaines cigarettes, et pourquoi les autorités de santé ont-elles jugé cela particulièrement problématique pour les jeunes ?</p>",
      reponse: "<ul><li>La fumée irrite la gorge et les voies respiratoires : c'est un signal d'alarme naturel qui rend les premières cigarettes désagréables.</li><li>Le menthol active TRPM8 et produit une sensation de fraîcheur qui <b>masque l'irritation</b> (et a un léger effet anesthésiant).</li><li>Les premières cigarettes deviennent plus faciles à fumer, on inhale plus profondément, et la dépendance à la nicotine s'installe plus facilement.</li><li>Les jeunes qui commencent sont donc les plus concernés, d'où l'interdiction dans l'UE depuis 2020.</li></ul>" }
  ]
},

{
  id: 'ethanol', nom: 'Éthanol (alcool)', emoji: '🍷', categorie: 'quotidien',
  classe: 'Dépresseur du système nerveux central',
  enBref: "Renforce le frein GABA et bloque l'accélérateur glutamate. Son produit de dégradation, l'acétaldéhyde, est toxique.",
  formule: 'C₂H₅OH', cible: 'Récepteurs GABA-A (renforce), récepteurs NMDA du glutamate (bloque), circuit de la dopamine',
  produits: ['Bière (≈ 5 %), vin (≈ 12-14 %), spiritueux (≈ 40 %)', 'Gels hydroalcooliques (60-70 %)', 'Parfums, certains bains de bouche', 'Pain (traces avant cuisson), kéfir, kombucha (traces)'],
  chapitres: ['c4', 'c7', 'c8', 'c14'],
  contenu: `
<h3>Une petite molécule qui passe partout</h3>
<p>L'éthanol est petit et à la fois soluble dans l'eau et dans les graisses : il traverse toutes les membranes, y compris la barrière du cerveau, et se répartit dans toute l'eau du corps. Il est absorbé en partie dans l'estomac, surtout dans l'intestin. Un repas ralentit la vidange de l'estomac, donc l'absorption : le pic d'alcool dans le sang est plus faible.</p>

<h3>Ce qu'il fait au cerveau</h3>
<ul>
  <li>Il <strong>renforce les récepteurs GABA-A</strong>, le frein principal du cerveau (chapitre 14) : détente, désinhibition, puis sédation, troubles de l'équilibre.</li>
  <li>Il <strong>bloque les récepteurs NMDA du glutamate</strong>, l'accélérateur : ralentissement, et à forte dose « trous noirs » de mémoire (le glutamate et ces récepteurs sont indispensables pour enregistrer de nouveaux souvenirs).</li>
  <li>Il libère de la <strong>dopamine</strong> et des endorphines : sensation de plaisir et renforcement (risque de dépendance).</li>
</ul>
<p>Avec une consommation régulière, le cerveau compense : moins de sensibilité au GABA, plus de récepteurs au glutamate. À l'arrêt brutal chez une personne dépendante, c'est l'emballement : tremblements, anxiété, voire convulsions et <em>delirium tremens</em>. Un sevrage d'alcool important doit être médicalement accompagné.</p>

<h3>Comment le foie l'élimine</h3>
<div class="schema">Éthanol ──(alcool déshydrogénase)──▶ Acétaldéhyde ──(ALDH)──▶ Acétate → CO₂ + eau
                                     (TOXIQUE)</div>
<ul>
  <li>Le foie élimine environ <strong>0,10 à 0,15 g/L de sang par heure</strong>, et rien ne l'accélère : ni le café, ni la douche froide, ni le sport.</li>
  <li>L'<strong>acétaldéhyde</strong> intermédiaire est toxique et <strong>cancérogène</strong> : il abîme l'ADN. L'alcool est classé cancérogène certain (bouche, gorge, œsophage, foie, sein, côlon), même à faible dose.</li>
  <li>Chez beaucoup de personnes d'origine est-asiatique, une variante génétique rend l'enzyme ALDH2 peu active : l'acétaldéhyde s'accumule, et provoque rougeur du visage, nausées, palpitations (le « flush »). Le médicament disulfirame (Espéral), utilisé contre la dépendance, bloque cette même enzyme volontairement.</li>
</ul>

<h3>La gueule de bois, c'est quoi ?</h3>
<p>Elle est multifactorielle :</p>
<ul>
  <li><strong>Déshydratation</strong> : l'alcool bloque l'hormone antidiurétique (ADH), et les reins éliminent plus d'eau.</li>
  <li>Résidus d'<strong>acétaldéhyde</strong> et inflammation.</li>
  <li><strong>Sommeil</strong> de mauvaise qualité (l'alcool endort, mais fragmente le sommeil en deuxième partie de nuit).</li>
  <li><strong>Hypoglycémie</strong> (le foie, occupé à éliminer l'alcool, produit moins de glucose).</li>
  <li>Effet « rebond » du cerveau qui a compensé pendant la nuit, et autres molécules des boissons (les alcools foncés en contiennent plus).</li>
</ul>
<div class="box retenir"><span class="box-title">🎯 Repères de consommation (Santé publique France)</span>Pas plus de 10 verres standard par semaine, pas plus de 2 par jour, et des jours sans alcool dans la semaine. Un verre standard contient environ 10 g d'alcool pur (25 cL de bière à 5 %, 10 cL de vin à 12 %, 3 cL d'alcool fort à 40 %). Pendant la grossesse : zéro alcool (l'éthanol traverse le placenta).</div>
`,
  cartes: [
    { q: "Comment l'alcool agit-il sur le cerveau ?", r: "Il renforce le frein GABA-A, bloque les récepteurs NMDA du glutamate (mémoire), et libère de la dopamine." },
    { q: "Quelle est la molécule toxique produite par la dégradation de l'alcool ?", r: "L'acétaldéhyde (cancérogène), transformé ensuite en acétate par l'enzyme ALDH." },
    { q: "Peut-on accélérer l'élimination de l'alcool ?", r: "Non : environ 0,10-0,15 g/L/h, rien ne l'accélère (ni café, ni douche, ni sport)." },
    { q: "Pourquoi l'alcool fait-il uriner et déshydrate-t-il ?", r: "Il bloque l'hormone antidiurétique (ADH) : les reins éliminent plus d'eau." },
    { q: "Pourquoi le sevrage d'alcool peut-il être dangereux ?", r: "Le cerveau a compensé (moins de sensibilité au GABA, plus de glutamate). À l'arrêt brutal, il s'emballe : convulsions, delirium tremens." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>On dit que l'alcool « aide à dormir ». En utilisant ses effets sur le GABA et le phénomène de rebond, expliquer pourquoi c'est vrai au début de la nuit, mais faux pour la nuit entière.</p>",
      reponse: "<ul><li><b>Début de nuit</b> : en renforçant le GABA (frein) et en bloquant le glutamate (accélérateur), l'alcool a un effet sédatif. On s'endort plus vite.</li><li><b>Deuxième partie de nuit</b> : l'alcool est éliminé. Le cerveau, qui avait compensé en diminuant ses freins et en renforçant ses accélérateurs, se retrouve en <b>rebond d'excitation</b> : réveils fréquents, sommeil léger, cauchemars.</li><li>L'alcool réduit aussi le <b>sommeil paradoxal</b> (important pour la mémoire et les émotions), relâche les muscles de la gorge (ronflements, apnées), et fait uriner.</li><li>Résultat : on dort plus vite, mais moins bien. Et avec une consommation régulière, la tolérance réduit même l'effet d'endormissement.</li></ul>" }
  ]
},

{
  id: 'nicotine', nom: 'Nicotine', emoji: '🚬', categorie: 'quotidien',
  classe: 'Alcaloïde du tabac (agoniste cholinergique)',
  enBref: "Imite l'acétylcholine et active le circuit de la récompense en quelques secondes : c'est elle qui rend le tabac si addictif.",
  formule: 'C₁₀H₁₄N₂', cible: 'Récepteurs nicotiniques de l\'acétylcholine (récepteurs-canaux)',
  produits: ['Cigarettes, tabac à rouler, tabac chauffé', 'Cigarettes électroniques (e-liquides)', 'Substituts : patchs (Nicopatch, Nicorette), gommes, pastilles, sprays', 'Sachets de nicotine (« snus », « pouches »)', 'Traces dans les tomates et aubergines'],
  chapitres: ['c13', 'c14'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>La nicotine a une forme qui imite l'<strong>acétylcholine</strong>, un neurotransmetteur. Elle active les <strong>récepteurs nicotiniques</strong> (qui tiennent leur nom… de la nicotine), des <strong>récepteurs-canaux</strong> : quand ils s'ouvrent, des ions entrent et le neurone s'active (chapitre 13).</p>
<p>Dans le cerveau, ces récepteurs se trouvent notamment sur les neurones à <strong>dopamine</strong> du circuit de la récompense. La nicotine provoque donc une libération de dopamine : sensation de satisfaction, et surtout <strong>apprentissage</strong> que fumer est « important ». Elle augmente aussi la vigilance et la concentration, et diminue un peu l'appétit.</p>

<h3>Pourquoi la cigarette est-elle si addictive ?</h3>
<ul>
  <li><strong>Vitesse</strong> : inhalée, la nicotine passe par les poumons et atteint le cerveau en environ <strong>10 secondes</strong>. Plus un produit agit vite, plus il est addictif (l'association geste → récompense est immédiate).</li>
  <li><strong>Répétition</strong> : chaque bouffée est une petite dose. Un paquet par jour, c'est environ 200 « récompenses » quotidiennes.</li>
  <li><strong>Demi-vie courte</strong> (environ 2 heures) : le manque revient vite, et la cigarette suivante le soulage. Une partie du « plaisir » de fumer est simplement le soulagement du manque.</li>
  <li><strong>Adaptation</strong> : le cerveau fabrique plus de récepteurs nicotiniques, qui se désensibilisent. Sans nicotine : irritabilité, anxiété, difficultés de concentration, envie intense.</li>
</ul>

<h3>Ce qui tue, ce n'est (presque) pas la nicotine</h3>
<p>La <strong>combustion</strong> du tabac produit plus de 7 000 substances, dont environ 70 cancérogènes (goudrons, benzène, formaldéhyde…) et du <strong>monoxyde de carbone</strong> (chapitre 17). Ce sont elles les principales responsables des cancers, des maladies du cœur et des poumons. La nicotine a des effets sur le cœur (elle accélère le rythme et resserre les vaisseaux) mais, aux doses des substituts, elle est beaucoup moins dangereuse que la fumée.</p>
<p>C'est tout l'intérêt des <strong>substituts nicotiniques</strong> : apporter la nicotine sans la fumée, et <strong>lentement</strong> (un patch libère la nicotine en continu, sans pic), ce qui soulage le manque sans entretenir le circuit de la récompense. Ils doublent environ les chances d'arrêt, surtout bien dosés et associés à un accompagnement.</p>
<div class="box vie"><span class="box-title">🌱 Le saviez-vous ?</span>Comme la caféine, la nicotine est un <strong>insecticide</strong> naturel produit par la plante de tabac pour se défendre. Les néonicotinoïdes, des insecticides de synthèse controversés (accusés de nuire aux abeilles), en sont inspirés.</div>
`,
  cartes: [
    { q: "Comment agit la nicotine ?", r: "Elle imite l'acétylcholine et active les récepteurs nicotiniques (récepteurs-canaux), notamment sur les neurones à dopamine de la récompense." },
    { q: "Pourquoi la cigarette est-elle plus addictive qu'un patch ?", r: "La nicotine fumée atteint le cerveau en ~10 s, en pics répétés. Le patch la libère lentement et en continu, sans pic." },
    { q: "Qu'est-ce qui cause la majorité des maladies du tabac ?", r: "Les produits de combustion (goudrons cancérogènes, monoxyde de carbone…), plus que la nicotine elle-même." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Un patch de nicotine et une cigarette apportent la même molécule. Pourquoi le patch aide-t-il à arrêter, alors que la cigarette entretient la dépendance ?</p>",
      reponse: "<ul><li><b>Vitesse et pics</b> : la cigarette envoie la nicotine au cerveau en quelques secondes, en pics répétés à chaque bouffée. Chaque pic libère de la dopamine juste après le geste, ce qui renforce l'apprentissage (geste → récompense). Le patch libère la nicotine lentement, en continu : pas de pic, peu de renforcement.</li><li><b>Manque</b> : le patch maintient un niveau stable qui soulage les symptômes de manque (irritabilité, envie), le temps que les habitudes et les récepteurs s'adaptent.</li><li><b>Sans fumée</b> : on supprime les goudrons et le monoxyde de carbone, les vrais responsables des maladies.</li><li>On peut ensuite diminuer progressivement les doses pour laisser le cerveau revenir à l'équilibre.</li></ul>" }
  ]
},

{
  id: 'theobromine', nom: 'Théobromine', emoji: '🍫', categorie: 'quotidien',
  classe: 'Méthylxanthine (cousine de la caféine)',
  enBref: "Le stimulant doux du chocolat, sans danger pour nous, mais toxique pour les chiens qui l'éliminent très lentement.",
  formule: 'C₇H₈N₄O₂', cible: 'Récepteurs de l\'adénosine (bloque), enzymes phosphodiestérases',
  produits: ['Chocolat noir (le plus riche)', 'Chocolat au lait (moins)', 'Cacao en poudre', 'Thé (un peu)', 'Chocolat blanc : quasiment pas (il ne contient pas de cacao sec)'],
  chapitres: ['c7', 'c13'],
  contenu: `
<h3>Une cousine de la caféine</h3>
<p>La théobromine (« nourriture des dieux », du nom latin du cacaoyer) ressemble beaucoup à la caféine : il lui manque juste un petit groupe méthyle. Elle agit de la même façon, en bloquant les récepteurs de l'<strong>adénosine</strong> (voir <a data-mol="cafeine">caféine</a>), mais beaucoup plus <strong>faiblement</strong>, et elle entre moins bien dans le cerveau. Elle a donc un effet stimulant doux, plutôt sur le cœur, et dilate légèrement les vaisseaux et les bronches.</p>
<p>Le chocolat contient aussi un peu de caféine, ce qui contribue à son effet.</p>

<h3>Pourquoi le chocolat est toxique pour les chiens</h3>
<p>Chez l'humain, la théobromine est éliminée en quelques heures (demi-vie d'environ 7 à 12 heures). Chez le chien, les enzymes du foie qui la dégradent sont très lentes : sa demi-vie est d'environ <strong>17 heures</strong>. Elle s'accumule et atteint des concentrations toxiques :</p>
<ul>
  <li>vomissements, agitation, cœur qui s'emballe ;</li>
  <li>à forte dose, troubles du rythme cardiaque et convulsions, potentiellement mortels.</li>
</ul>
<p>Le danger dépend de la dose par kilo : un petit chien qui mange une tablette de chocolat noir est en danger, un grand chien qui avale un carré de chocolat au lait l'est beaucoup moins. Les chats sont aussi sensibles (mais ils n'aiment pas le sucré : ils n'ont pas de récepteur du goût sucré fonctionnel !). En cas d'ingestion, il faut contacter un vétérinaire.</p>
<div class="box retenir"><span class="box-title">🎯 La leçon de pharmacologie</span>La toxicité d'une molécule dépend non seulement de sa cible, mais aussi de la vitesse à laquelle l'organisme l'<strong>élimine</strong>. Même molécule, même cible, mais un foie différent, et ce qui est un plaisir pour l'un devient un poison pour l'autre. C'est pour la même raison que beaucoup de médicaments humains (paracétamol, ibuprofène) sont dangereux pour les chats et les chiens.</div>
`,
  cartes: [
    { q: "Comment agit la théobromine ?", r: "Comme la caféine (dont elle est cousine), elle bloque les récepteurs de l'adénosine, mais plus faiblement." },
    { q: "Pourquoi le chocolat est-il toxique pour les chiens ?", r: "Leur foie élimine la théobromine très lentement (demi-vie d'environ 17 h) : elle s'accumule jusqu'à des doses toxiques pour le cœur et le système nerveux." },
    { q: "Quel chocolat est le plus dangereux pour un chien ?", r: "Le chocolat noir et le cacao en poudre (les plus riches en théobromine). Le chocolat blanc en contient très peu." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>La même quantité de théobromine (par kilo) est inoffensive pour un humain et dangereuse pour un chien. Que nous apprend ce constat sur la notion de « dose toxique » ?</p>",
      reponse: "<ul><li>La toxicité dépend de la <b>concentration</b> qui s'accumule dans le corps, et cette concentration dépend de l'équilibre entre l'apport et l'<b>élimination</b>.</li><li>Le chien élimine la théobromine beaucoup plus lentement (enzymes du foie moins efficaces) : pour une même dose, la concentration reste élevée beaucoup plus longtemps, et s'accumule si on en redonne.</li><li>Une dose « toxique » n'est donc pas une propriété de la molécule seule : elle dépend aussi de l'espèce, du poids, de l'âge, des gènes (comme pour la codéine chez l'humain), de l'état du foie et des reins. C'est le célèbre principe : « C'est la dose qui fait le poison ».</li></ul>" }
  ]
},

{
  id: 'fluor', nom: 'Fluor (fluorure)', emoji: '🦷', categorie: 'quotidien',
  classe: 'Ion minéral protecteur de l\'émail',
  enBref: "Remplace une partie de l'émail par un minéral plus résistant à l'acide, et aide à réparer les débuts de caries.",
  formule: 'F⁻ (souvent sous forme de fluorure de sodium NaF ou de monofluorophosphate)', cible: 'Cristaux d\'hydroxyapatite de l\'émail, enzymes des bactéries de la plaque',
  produits: ['Dentifrices (1 000 à 1 450 ppm de fluor pour adultes)', 'Bains de bouche fluorés', 'Vernis fluorés chez le dentiste', 'Sel de cuisine fluoré', 'Thé, certaines eaux minérales'],
  chapitres: ['c2', 'c7'],
  contenu: `
<h3>L'émail, un minéral attaqué par les acides</h3>
<p>L'émail des dents est le tissu le plus dur du corps. Il est fait à 96 % de cristaux d'<strong>hydroxyapatite</strong>, un minéral de calcium et de phosphate. Problème : ce minéral se dissout en milieu <strong>acide</strong>, en dessous d'un pH d'environ 5,5.</p>
<p>Les bactéries de la plaque dentaire (surtout <em>Streptococcus mutans</em>) se nourrissent des sucres consommés et les <strong>fermentent</strong> en acide lactique (chapitre 8). Après chaque prise sucrée, le pH à la surface des dents chute pendant 20 à 30 minutes : l'émail perd des minéraux (<strong>déminéralisation</strong>). Entre les repas, la salive neutralise l'acide (bicarbonate, chapitre 2) et apporte du calcium et du phosphate qui reconstruisent l'émail (<strong>reminéralisation</strong>). La carie, c'est quand la balance penche trop longtemps du côté de la perte.</p>

<h3>Comment agit le fluor ?</h3>
<ul>
  <li><strong>Il renforce le minéral</strong> : lors de la reminéralisation, l'ion fluorure (F⁻) prend la place de groupes OH⁻ dans le cristal. On obtient de la <strong>fluorapatite</strong>, plus stable, qui ne commence à se dissoudre que vers un pH d'environ 4,5. L'émail résiste donc mieux aux attaques acides.</li>
  <li><strong>Il accélère la réparation</strong> : présent dans la salive et la plaque, il aide à reconstruire les cristaux et peut stopper les toutes premières caries (les taches blanches).</li>
  <li><strong>Il gêne les bactéries</strong> : il bloque certaines de leurs enzymes de la glycolyse (comme l'énolase, chapitre 7), et elles produisent moins d'acide.</li>
</ul>
<p>Son effet est surtout <strong>local et répété</strong> : c'est sa présence fréquente à la surface des dents qui compte, plus que son ingestion.</p>

<h3>Bonnes pratiques</h3>
<ul>
  <li>Se brosser les dents 2 fois par jour, 2 minutes, avec un dentifrice fluoré adapté à l'âge (dentifrice adulte vers 1 450 ppm ; pour les enfants, quantité et dosage adaptés, à demander au dentiste).</li>
  <li><strong>Cracher sans rincer</strong> abondamment : rincer à l'eau élimine le fluor qui devait rester au contact des dents.</li>
  <li>Le <strong>grignotage sucré</strong> est plus nocif que la même quantité de sucre en une fois : chaque prise relance une attaque acide de 20 à 30 minutes.</li>
  <li>Attendre environ 30 minutes avant de se brosser après un aliment très acide (soda, jus d'agrumes) : l'émail est temporairement ramolli.</li>
</ul>
<div class="box attention"><span class="box-title">⚠️ La dose fait le poison</span>Un excès de fluor pendant la formation des dents (avant 8 ans environ) peut provoquer une <strong>fluorose</strong> : des taches blanches ou brunes sur l'émail. C'est pourquoi on adapte les doses chez l'enfant et qu'on évite qu'il avale le dentifrice. Aux doses recommandées, le bénéfice contre les caries est largement démontré.</div>
`,
  cartes: [
    { q: "Pourquoi le sucre cause-t-il des caries ?", r: "Les bactéries de la plaque le fermentent en acide lactique. En dessous de pH 5,5, l'hydroxyapatite de l'émail se dissout." },
    { q: "Comment le fluor protège-t-il l'émail ?", r: "Il remplace des OH⁻ dans le cristal : la fluorapatite résiste à un pH plus bas (~4,5). Il aide aussi à reminéraliser et freine les enzymes bactériennes." },
    { q: "Pourquoi cracher sans rincer après le brossage ?", r: "Pour laisser le fluor au contact des dents : son effet est surtout local." },
    { q: "Pourquoi le grignotage sucré est-il pire pour les dents ?", r: "Chaque prise relance une attaque acide de 20 à 30 min. Les attaques répétées empêchent la reminéralisation par la salive." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Deux personnes consomment la même quantité de sucre par jour : l'une boit un soda au repas de midi, l'autre boit la même quantité par petites gorgées toute l'après-midi. Laquelle risque le plus de caries, et pourquoi ?</p>",
      reponse: "<ul><li>La seconde. Ce qui compte n'est pas seulement la quantité de sucre, mais la <b>durée</b> pendant laquelle le pH à la surface des dents reste sous le seuil critique (~5,5).</li><li>Une prise unique : une attaque acide de 20 à 30 minutes, puis la salive neutralise et reminéralise le reste de l'après-midi.</li><li>Des gorgées répétées : chaque gorgée relance la production d'acide par les bactéries. Le pH reste bas presque tout l'après-midi, et la reminéralisation n'a jamais le temps de se faire.</li><li>En plus, le soda est lui-même acide (pH ~2,5), ce qui ajoute une érosion directe.</li></ul>" }
  ]
},

{
  id: 'sls', nom: 'SLS / SLES (tensioactifs)', emoji: '🧼', categorie: 'quotidien',
  classe: 'Tensioactifs anioniques (détergents)',
  enBref: "Des molécules amphiphiles qui emballent le gras dans des micelles pour qu'il parte à l'eau. Efficaces, mais parfois irritants.",
  formule: 'SLS : C₁₂H₂₅SO₄⁻ Na⁺', cible: 'Graisses, sébum… et lipides de la barrière cutanée',
  produits: ['Gels douche, shampoings (Sodium Laureth Sulfate = SLES)', 'Dentifrices (Sodium Lauryl Sulfate = SLS)', 'Liquide vaisselle, lessives', 'Mousses à raser'],
  chapitres: ['c2', 'c6', 'c21', 'c22'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>Le SLS (laurylsulfate de sodium) est une molécule <strong>amphiphile</strong> (chapitre 2) : une longue queue de 12 carbones hydrophobe, et une tête « sulfate » chargée négativement, très hydrophile. Dans l'eau, au-dessus d'une certaine concentration, ces molécules s'assemblent en <strong>micelles</strong> : de petites sphères, queues vers l'intérieur, têtes vers l'eau (chapitre 22). Le gras se retrouve piégé au cœur des micelles, et le rinçage l'emporte.</p>
<p>Il produit aussi beaucoup de <strong>mousse</strong> : les molécules se placent à la surface entre l'eau et l'air et stabilisent les bulles. La mousse n'est pourtant pas un signe d'efficacité de lavage, c'est surtout un signal pour le consommateur.</p>

<h3>SLS vs SLES</h3>
<p>Le <strong>SLES</strong> (laureth sulfate) est un SLS auquel on a ajouté quelques unités « éthoxy » entre la queue et la tête. Cette tête plus grosse le rend <strong>moins irritant</strong> : il pénètre moins dans la couche cornée et interagit moins avec les protéines de la peau. C'est pourquoi on trouve plutôt du SLES dans les gels douche et shampoings, et du SLS dans les dentifrices ou les produits ménagers.</p>

<h3>Pourquoi il peut irriter</h3>
<ul>
  <li>Il ne fait pas la différence entre le gras « sale » et les <strong>lipides de la barrière</strong> cutanée (chapitre 21) : il les dissout aussi, ce qui dessèche la peau.</li>
  <li>Ses molécules isolées peuvent se fixer sur la <strong>kératine</strong> et les protéines de la peau, les déplier en partie (dénaturation, chapitre 4) et les faire gonfler, ce qui augmente l'irritation.</li>
  <li>Le SLS est d'ailleurs utilisé en laboratoire comme <strong>référence d'irritant</strong> pour tester les crèmes apaisantes, et pour dénaturer les protéines (technique d'analyse « SDS-PAGE »).</li>
</ul>
<p>Pour les peaux sensibles, sèches ou à tendance eczémateuse, on préfère des tensioactifs plus doux (bétaïnes, glucosides, iséthionates) ou des nettoyants sans savon (« syndets »).</p>

<div class="box vie"><span class="box-title">🍊 Le mystère du jus d'orange après le brossage</span>Le jus d'orange a un goût affreux juste après s'être brossé les dents. La faute au SLS du dentifrice : il <strong>freine les récepteurs du sucré</strong>, et il dissout des lipides de la langue (des phospholipides) qui atténuent normalement l'amertume. Résultat : moins de sucré, plus d'amer et d'acide. L'effet disparaît en environ une demi-heure.</div>
`,
  cartes: [
    { q: "Comment le SLS nettoie-t-il ?", r: "Molécule amphiphile : il forme des micelles qui emprisonnent le gras dans leur cœur hydrophobe, puis le rinçage les emporte." },
    { q: "SLS vs SLES ?", r: "Le SLES (laureth) a une tête plus grosse (unités éthoxy) : il est moins irritant que le SLS (lauryl)." },
    { q: "Pourquoi le SLS peut-il irriter la peau ?", r: "Il dissout les lipides de la barrière cutanée et se fixe sur la kératine, qu'il dénature en partie." },
    { q: "Pourquoi le jus d'orange est-il mauvais après le brossage des dents ?", r: "Le SLS du dentifrice freine les récepteurs du sucré et supprime des lipides qui atténuent l'amertume." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Un shampoing qui mousse beaucoup lave-t-il forcément mieux ? Pourquoi les fabricants ajoutent-ils quand même des agents moussants ?</p>",
      reponse: "<ul><li>Non. Le nettoyage dépend de la formation de <b>micelles</b> qui emportent le gras, pas de la mousse. Certains tensioactifs très doux moussent peu et nettoient bien, et certains agents moussants ne nettoient presque pas.</li><li>La mousse est en partie un <b>signal psychologique</b> : les consommateurs associent mousse et propreté. Un shampoing qui mousse peu est souvent jugé « inefficace ».</li><li>Fait intéressant : le sébum et la saleté <b>cassent</b> la mousse. C'est pour ça qu'un deuxième shampoing mousse plus que le premier : il reste moins de gras à emballer.</li></ul>" }
  ]
},

{
  id: 'filtres-uv', nom: 'Filtres UV (crèmes solaires)', emoji: '☀️', categorie: 'quotidien',
  classe: 'Filtres organiques et minéraux',
  enBref: "Des molécules qui absorbent l'énergie des UV avant qu'elle n'atteigne l'ADN, et la dissipent en un peu de chaleur.",
  formule: 'Ex : avobenzone C₂₀H₂₂O₃ ; oxyde de zinc ZnO ; dioxyde de titane TiO₂', cible: 'Les photons UVA et UVB',
  produits: ['Crèmes solaires (toutes marques)', 'Crèmes de jour avec SPF', 'Fonds de teint avec SPF', 'Baumes à lèvres SPF', 'Certains plastiques et vernis (protection contre le jaunissement)'],
  chapitres: ['c11', 'c21', 'c22', 'c23'],
  contenu: `
<h3>Le principe : absorber l'énergie des photons</h3>
<p>Les UV sont des photons très énergétiques, capables d'abîmer l'ADN directement (UVB) ou en créant des radicaux libres (UVA) (chapitres 21 et 23). Un filtre doit intercepter cette énergie avant qu'elle n'atteigne les cellules.</p>

<h3>Les filtres organiques (« chimiques »)</h3>
<p>Ce sont des molécules qui contiennent des <strong>cycles et des doubles liaisons alternées</strong> (systèmes conjugués). Dans ces systèmes, les électrons sont partagés sur toute la molécule et peuvent absorber précisément l'énergie de certains photons UV. L'électron passe dans un état « excité », puis la molécule retombe à son état normal en relâchant l'énergie sous forme de <strong>vibrations</strong>, c'est-à-dire d'un peu de chaleur, et elle est prête à recommencer.</p>
<p>Chaque filtre absorbe une plage de longueurs d'onde, d'où l'association de plusieurs filtres :</p>
<ul>
  <li><strong>Avobenzone</strong> : un des meilleurs filtres <strong>UVA</strong>, mais <strong>photo-instable</strong> (elle se dégrade sous la lumière). On la stabilise en l'associant à d'autres filtres, comme l'<strong>octocrylène</strong>.</li>
  <li><strong>Octocrylène</strong>, octinoxate : filtres UVB.</li>
  <li><strong>Filtres récents</strong> (bémotrizinol / Tinosorb S, bisoctrizole / Tinosorb M, Uvinul A Plus…) : larges, très stables, peu de passage dans la peau. L'Europe en autorise beaucoup qui ne le sont pas aux États-Unis.</li>
</ul>

<h3>Les filtres minéraux</h3>
<p>L'<strong>oxyde de zinc</strong> et le <strong>dioxyde de titane</strong> sont des particules minérales. On a longtemps dit qu'elles « réfléchissent » les UV comme un miroir : en réalité, elles <strong>absorbent</strong> majoritairement les UV (grâce à leur structure électronique de semi-conducteurs) et n'en réfléchissent ou diffusent qu'une petite partie. L'oxyde de zinc couvre bien les UVA et les UVB. Inconvénient : un film blanc, d'où l'usage de particules très fines (nanoparticules), qui restent à la surface de la peau saine.</p>

<h3>Les controverses, avec nuance</h3>
<ul>
  <li><strong>Oxybenzone</strong> (benzophénone-3) : on la retrouve dans le sang et l'urine, et elle est suspectée d'effets hormonaux faibles et de toxicité pour les coraux. Son usage est restreint en Europe et elle est interdite à Hawaï.</li>
  <li><strong>Octocrylène</strong> : il peut se dégrader en benzophénone dans le flacon avec le temps. Ne pas garder une crème solaire plusieurs années.</li>
  <li>Le passage de certains filtres dans le sang ne signifie pas automatiquement un danger. Les autorités réévaluent régulièrement les filtres. En revanche, le bénéfice de la protection solaire contre les cancers de la peau et le photovieillissement est solidement démontré.</li>
</ul>
<div class="box retenir"><span class="box-title">🎯 En pratique</span>Bien choisir son filtre compte moins que d'en mettre <strong>assez</strong> (2 mg/cm², chapitre 22), de <strong>renouveler</strong> toutes les 2 heures et après la baignade, et de combiner avec l'ombre, les vêtements et le chapeau. Une crème solaire périmée ou restée au soleil toute la saison perd une partie de son efficacité.</div>
`,
  cartes: [
    { q: "Comment un filtre UV organique fonctionne-t-il ?", r: "Ses électrons, délocalisés dans des doubles liaisons alternées, absorbent l'énergie des UV, puis la molécule la relâche sous forme d'un peu de chaleur." },
    { q: "Les filtres minéraux réfléchissent-ils les UV comme un miroir ?", r: "Surtout non : l'oxyde de zinc et le dioxyde de titane absorbent majoritairement les UV et n'en réfléchissent qu'une petite partie." },
    { q: "Pourquoi associe-t-on l'avobenzone à l'octocrylène ?", r: "L'avobenzone (excellent filtre UVA) est photo-instable ; l'octocrylène la stabilise." },
    { q: "Qu'est-ce qui compte le plus pour l'efficacité d'une crème solaire ?", r: "La quantité appliquée (2 mg/cm²) et le renouvellement (toutes les 2 h et après la baignade)." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Pourquoi une crème solaire contient-elle presque toujours <b>plusieurs</b> filtres différents, plutôt qu'un seul filtre très concentré ?</p>",
      reponse: "<ul><li><b>Couverture du spectre</b> : chaque filtre organique absorbe une plage précise de longueurs d'onde (selon ses électrons). Il faut en associer plusieurs pour couvrir à la fois les UVB (290-320 nm) et les UVA (320-400 nm).</li><li><b>Stabilité</b> : certains filtres se dégradent sous la lumière (avobenzone). D'autres filtres les stabilisent en récupérant leur énergie excitée.</li><li><b>Limites réglementaires et tolérance</b> : chaque filtre a une concentration maximale autorisée. Utiliser plusieurs filtres à dose modérée permet d'atteindre un SPF élevé tout en limitant les risques d'irritation ou d'allergie liés à un seul ingrédient.</li><li><b>Texture</b> : combiner filtres organiques et minéraux permet un bon compromis entre protection et confort (moins de film blanc).</li></ul>" }
  ]
},

{
  id: 'aspartame', nom: 'Aspartame', emoji: '🥤', categorie: 'quotidien',
  classe: 'Édulcorant intense (E951)',
  enBref: "Un dipeptide environ 200 fois plus sucré que le sucre, qui active fortement le récepteur du sucré.",
  formule: 'C₁₄H₁₈N₂O₅ (aspartyl-phénylalanine méthyl ester)', cible: 'Récepteur du goût sucré T1R2/T1R3',
  produits: ['Sodas « light » et « zéro »', 'Chewing-gums sans sucre', 'Édulcorants de table (Canderel…)', 'Yaourts et desserts allégés', 'Certains médicaments en sachets ou comprimés à croquer'],
  chapitres: ['c3', 'c15'],
  contenu: `
<h3>Comment ça marche ?</h3>
<p>L'aspartame est un <strong>dipeptide</strong> : deux acides aminés (acide aspartique + phénylalanine) liés ensemble, avec un petit groupe méthyle. Sa forme lui permet de se fixer très efficacement dans le récepteur du sucré <strong>T1R2/T1R3</strong> (chapitre 15). Il est environ <strong>200 fois plus sucré</strong> que le saccharose : il en faut donc une quantité infime pour sucrer un soda, ce qui apporte presque zéro calorie (même s'il apporte, comme toute protéine, 4 kcal par gramme).</p>
<p>Le récepteur du sucré ne « reconnaît » donc pas les sucres en tant que tels, mais une <strong>forme</strong>. Beaucoup de molécules très différentes l'activent : sucralose, stévia (rébaudioside), saccharine, et même certaines protéines (thaumatine, brazzéine).</p>

<h3>Dans le corps</h3>
<p>Dans l'intestin, l'aspartame est découpé en ses éléments : acide aspartique, <strong>phénylalanine</strong> et une petite quantité de <strong>méthanol</strong>. Ces quantités sont faibles (un verre de jus de tomate ou de fruit apporte plus de méthanol qu'un soda light).</p>
<div class="box attention"><span class="box-title">⚠️ Phénylcétonurie</span>Les personnes atteintes de <strong>phénylcétonurie</strong>, une maladie génétique rare (dépistée à la naissance en France) où l'enzyme qui dégrade la phénylalanine est déficiente, doivent éviter l'aspartame. D'où la mention obligatoire « contient une source de phénylalanine ».</div>

<h3>Le débat sur la sécurité, avec nuance</h3>
<ul>
  <li>En 2023, le CIRC (OMS) a classé l'aspartame « peut-être cancérogène » (groupe 2B), sur la base de preuves <strong>limitées</strong>. Ce groupe indique un niveau de preuve, pas un niveau de risque, et il contient aussi par exemple l'aloe vera (extrait entier).</li>
  <li>Le même mois, le comité d'experts de l'OMS et de la FAO (JECFA) a <strong>maintenu la dose journalière admissible</strong> à 40 mg/kg/jour. Pour un adulte de 70 kg, cela représente environ 9 à 14 canettes de soda light par jour, tous les jours.</li>
  <li>D'autres questions restent étudiées : l'effet des édulcorants sur l'appétit, le microbiote et le métabolisme. En 2023, l'OMS a recommandé de ne pas compter sur les édulcorants pour perdre du poids à long terme.</li>
</ul>
<p>Bon à savoir : l'aspartame n'est pas stable à la chaleur prolongée, il ne convient donc pas pour la pâtisserie.</p>
`,
  cartes: [
    { q: "Qu'est-ce que l'aspartame, chimiquement ?", r: "Un dipeptide (acide aspartique + phénylalanine, avec un groupe méthyle), environ 200 fois plus sucré que le sucre." },
    { q: "Pourquoi des molécules très différentes du sucre ont-elles un goût sucré ?", r: "Le récepteur T1R2/T1R3 reconnaît une forme, pas une famille chimique : toute molécule qui s'y loge bien l'active." },
    { q: "Qui doit éviter l'aspartame ?", r: "Les personnes atteintes de phénylcétonurie (elles ne dégradent pas la phénylalanine)." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Le CIRC classe une substance selon la <b>force des preuves</b> qu'elle peut causer un cancer, alors que le JECFA évalue une <b>dose</b> sans risque. Expliquer pourquoi l'aspartame a pu être classé « peut-être cancérogène » tout en gardant la même dose journalière admissible. Quelle leçon en tirer pour lire ce genre de titres dans la presse ?</p>",
      reponse: "<ul><li>Le classement du CIRC répond à la question : « Cette substance <b>peut-elle</b>, dans certaines conditions, causer un cancer ? » Le groupe 2B signifie : preuves limitées. Il ne dit rien sur la dose ou sur l'importance du risque.</li><li>Le JECFA répond à une autre question : « <b>À quelle dose</b> une consommation quotidienne toute la vie est-elle sans risque appréciable ? » Il a jugé que les nouvelles données ne justifiaient pas de changer cette dose.</li><li>Les deux sont compatibles : une substance peut avoir un danger théorique faiblement prouvé, et être sans risque notable aux doses habituelles.</li><li>Pour lire la presse : distinguer <b>danger</b> (ce que la substance peut faire) et <b>risque</b> (la probabilité que ça arrive, compte tenu de l'exposition réelle). Et regarder la force des preuves, pas seulement le titre.</li></ul>" }
  ]
},

{
  id: 'glutamate', nom: 'Glutamate (umami)', emoji: '🍜', categorie: 'quotidien',
  classe: 'Acide aminé, exhausteur de goût (E621)',
  enBref: "Active le récepteur de l'umami, le goût « savoureux » qui signale les protéines.",
  formule: 'Glutamate monosodique : C₅H₈NO₄Na', cible: 'Récepteur du goût umami T1R1/T1R3',
  produits: ['Parmesan, tomates mûres, champignons, sauce soja, anchois', 'Bouillons cubes, sauces industrielles, chips aromatisées (E621)', 'Cuisine asiatique', 'Lait maternel (riche en glutamate libre)'],
  chapitres: ['c3', 'c14', 'c15'],
  contenu: `
<h3>Le cinquième goût</h3>
<p>Le glutamate est un des 20 acides aminés des protéines (chapitre 3). Quand il est <strong>libre</strong> (non accroché à une protéine), il active le récepteur <strong>T1R1/T1R3</strong> de la langue (chapitre 15), qui produit le goût <strong>umami</strong> (« savoureux » en japonais). C'est le chimiste japonais Kikunae Ikeda qui l'a identifié en 1908, dans un bouillon d'algue kombu.</p>
<p>Ce goût signale la présence de <strong>protéines</strong> en cours de dégradation, donc d'aliments nourrissants : viande cuite, fromage affiné, bouillon, tomate mûre. La maturation, la fermentation, la cuisson longue et le séchage libèrent du glutamate des protéines : c'est pourquoi le parmesan affiné, la sauce soja ou un bouillon mijoté sont si savoureux.</p>

<h3>La synergie umami</h3>
<p>D'autres molécules, les <strong>nucléotides</strong> inosinate (viande, poisson séché, E631) et guanylate (champignons shiitake séchés, E627), se fixent sur une autre partie du même récepteur et le <strong>maintiennent</strong> plus longtemps activé. Ensemble, glutamate et nucléotides donnent un goût jusqu'à <strong>plusieurs fois plus intense</strong> que chacun séparément. C'est le secret du dashi japonais (kombu + bonite séchée), du bouillon de pot-au-feu (légumes + viande), et des bouillons cubes industriels qui contiennent E621 + E627 + E631.</p>

<h3>Le glutamate, aussi un neurotransmetteur</h3>
<p>Dans le cerveau, le glutamate est le <strong>principal neurotransmetteur excitateur</strong> (chapitre 14). Faut-il craindre celui des aliments ? Non : le glutamate alimentaire est en grande partie utilisé comme <strong>carburant</strong> par les cellules de l'intestin, et le cerveau est protégé par une barrière qui régule strictement son entrée. Le glutamate d'un bouillon cube est chimiquement identique à celui d'une tomate.</p>
<div class="box vie"><span class="box-title">🥡 Le « syndrome du restaurant chinois »</span>Dans les années 1960, une lettre à une revue médicale a attribué des maux de tête et des palpitations au glutamate de la cuisine chinoise. Les études contrôlées en double aveugle n'ont pas réussi à reproduire ces symptômes de façon fiable aux doses alimentaires. Ce mythe tenace contenait d'ailleurs une bonne part de préjugés culturels. Certaines personnes peuvent rapporter une sensibilité à de très fortes doses prises à jeun, mais aucun effet nocif n'est démontré aux doses habituelles.</div>
`,
  cartes: [
    { q: "Qu'est-ce que le goût umami ?", r: "Le goût « savoureux » du glutamate libre, détecté par le récepteur T1R1/T1R3. Il signale les protéines." },
    { q: "Pourquoi le parmesan affiné et la sauce soja sont-ils riches en umami ?", r: "La maturation et la fermentation découpent les protéines et libèrent du glutamate." },
    { q: "Qu'est-ce que la synergie umami ?", r: "Les nucléotides (inosinate, guanylate) renforcent fortement l'effet du glutamate sur le même récepteur (ex : dashi, bouillons cubes)." },
    { q: "Le glutamate alimentaire agit-il sur le cerveau ?", r: "Non, aux doses alimentaires : il est surtout utilisé comme carburant par l'intestin, et le cerveau régule strictement son entrée." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Pourquoi un bouillon de légumes seul paraît-il « plat », alors qu'en ajoutant un morceau de parmesan, des champignons séchés ou un peu de viande, il devient beaucoup plus savoureux ? Utiliser la notion de synergie.</p>",
      reponse: "<ul><li>Un bouillon de légumes contient peu de glutamate libre (sauf avec de la tomate ou des champignons) et peu de nucléotides : le récepteur umami est faiblement activé.</li><li>Le <b>parmesan</b> apporte beaucoup de glutamate libre (libéré pendant l'affinage).</li><li>Les <b>champignons séchés</b> apportent du guanylate, la <b>viande</b> de l'inosinate : ces nucléotides se fixent sur une autre partie du récepteur et le stabilisent dans sa forme active.</li><li>Glutamate + nucléotide : l'effet est bien plus que l'addition des deux, c'est une <b>synergie</b>. C'est la base de nombreux fonds de cuisine traditionnels.</li></ul>" }
  ]
},

{
  id: 'melatonine', nom: 'Mélatonine', emoji: '🌙', categorie: 'quotidien',
  classe: 'Hormone de l\'obscurité (chronobiotique)',
  enBref: "Le signal « c'est la nuit » de l'horloge interne. Elle règle l'heure du sommeil, plus qu'elle ne fait dormir.",
  formule: 'C₁₃H₁₆N₂O₂', cible: 'Récepteurs MT1 et MT2 (des RCPG)',
  produits: ['Compléments alimentaires (en France, doses < 2 mg)', 'Médicament sur ordonnance (Circadin 2 mg à libération prolongée)', 'Produite naturellement par la glande pinéale'],
  chapitres: ['c13', 'c14'],
  contenu: `
<h3>L'hormone de l'obscurité</h3>
<p>La mélatonine est fabriquée par une petite glande au centre du cerveau, la <strong>glande pinéale</strong>, à partir de la <strong>sérotonine</strong> (elle-même issue d'un acide aminé, le tryptophane). Sa production est pilotée par l'<strong>horloge biologique</strong> centrale, située dans l'hypothalamus, qui est synchronisée par la lumière.</p>
<ul>
  <li>Le soir, quand la lumière baisse, la production commence (environ 2 heures avant l'heure habituelle de sommeil), et elle culmine au milieu de la nuit.</li>
  <li>Le matin, la lumière l'arrête.</li>
</ul>
<p>Ce sont des cellules spéciales de la rétine, qui contiennent un pigment appelé <strong>mélanopsine</strong>, qui informent l'horloge. Elles sont surtout sensibles à la <strong>lumière bleue</strong> (celle du ciel… et des écrans et LED blanches). La lumière intense le soir retarde et réduit la production de mélatonine.</p>

<h3>Comment agit-elle ?</h3>
<p>Elle se fixe sur des récepteurs (MT1 et MT2, des RCPG, chapitre 13), notamment dans l'horloge centrale. Son message : « C'est la nuit biologique. » Elle facilite l'endormissement en baissant légèrement la température du corps et la vigilance, et surtout elle <strong>recale l'horloge</strong>.</p>
<p>C'est un <strong>chronobiotique</strong> (qui règle l'heure) plus qu'un véritable somnifère. Son effet sur l'insomnie « classique » est modeste (quelques minutes gagnées à l'endormissement en moyenne).</p>

<h3>Quand est-elle utile ?</h3>
<ul>
  <li><strong>Décalage horaire</strong> (jet lag), surtout vers l'est : prise au moment du coucher local, elle aide l'horloge à se recaler plus vite.</li>
  <li><strong>Retard de phase</strong> (les « couche-tard » qui n'arrivent pas à s'endormir avant 2 h du matin) : prise à faible dose quelques heures avant le coucher souhaité.</li>
  <li>Certaines insomnies des personnes âgées (qui produisent moins de mélatonine), et certains troubles du neurodéveloppement chez l'enfant, sur avis médical.</li>
</ul>
<div class="box retenir"><span class="box-title">🎯 Bonnes pratiques</span>
<ul>
<li>Le <strong>moment</strong> de la prise compte plus que la dose. Des doses faibles (0,5 à 1 mg) sont souvent aussi efficaces que des doses fortes.</li>
<li>Le meilleur « traitement mélatonine » est gratuit : <strong>lumière forte le matin</strong> (dehors si possible), lumière tamisée et chaude le soir, horaires réguliers.</li>
<li>Les compléments ne sont pas anodins pour tout le monde (somnolence le lendemain, interactions avec certains médicaments, déconseillés pendant la grossesse et chez l'enfant sans avis médical). Demander conseil à un pharmacien.</li>
</ul></div>
`,
  cartes: [
    { q: "D'où vient la mélatonine et qu'est-ce qui la contrôle ?", r: "De la glande pinéale, fabriquée à partir de la sérotonine. Elle est pilotée par l'horloge biologique, synchronisée par la lumière." },
    { q: "Quelle lumière freine le plus la production de mélatonine ?", r: "La lumière bleue (ciel, écrans, LED blanches), captée par les cellules à mélanopsine de la rétine." },
    { q: "La mélatonine est-elle un somnifère ?", r: "Plutôt un chronobiotique : elle signale « c'est la nuit » et recale l'horloge. Son effet sur l'insomnie classique est modeste." },
    { q: "Dans quelles situations la mélatonine est-elle la plus utile ?", r: "Le décalage horaire et le retard de phase (couche-tard), à faible dose et au bon moment." }
  ],
  exercices: [
    { niveau: 'appliquer',
      question: "<p>Une personne regarde son téléphone au lit jusqu'à 1 h du matin, puis prend de la mélatonine pour s'endormir. Pourquoi cette stratégie est-elle peu efficace ? Que lui conseiller à la place, en s'appuyant sur le fonctionnement de l'horloge ?</p>",
      reponse: "<ul><li>La lumière de l'écran (riche en bleu) active les cellules à mélanopsine : l'horloge reçoit le message « c'est le jour ». La production naturelle de mélatonine est <b>retardée et réduite</b>, et l'horloge est décalée plus tard.</li><li>Le contenu stimulant (messages, vidéos) maintient aussi l'éveil.</li><li>La mélatonine prise au moment du coucher arrive trop tard pour recaler l'horloge, et son effet somnifère direct est faible.</li><li>Mieux : réduire les écrans et la lumière forte 1 à 2 heures avant de dormir ; s'exposer à une lumière vive le matin (qui avance l'horloge) ; garder des horaires réguliers. Si besoin, une faible dose de mélatonine prise quelques heures avant l'heure de coucher souhaitée (sur conseil) aide plus qu'une forte dose au coucher.</li></ul>" }
  ]
},

{
  id: 'acide-hyaluronique', nom: 'Acide hyaluronique', emoji: '💧', categorie: 'quotidien',
  classe: 'Glycosaminoglycane (long sucre naturel)',
  enBref: "Un très long sucre qui retient énormément d'eau, présent dans la peau, les articulations et les yeux.",
  formule: 'Chaîne de (C₁₄H₂₁NO₁₁)ₙ, jusqu\'à plusieurs millions de daltons', cible: 'L\'eau (il la retient par liaisons hydrogène)',
  produits: ['Sérums et crèmes hydratantes', 'Injections de comblement (fillers) en médecine esthétique', 'Collyres pour les yeux secs (larmes artificielles)', 'Injections dans le genou (arthrose)', 'Compléments alimentaires (efficacité peu démontrée)'],
  chapitres: ['c3', 'c21', 'c22'],
  contenu: `
<h3>Une éponge moléculaire</h3>
<p>L'acide hyaluronique est un <strong>glucide</strong> : une très longue chaîne faite de la répétition de deux sucres modifiés (chapitre 3). Il est couvert de groupes <strong>polaires</strong> (–OH, et des charges négatives) qui forment des <strong>liaisons hydrogène</strong> avec l'eau (chapitre 2). Une seule molécule, très longue et déployée, emprisonne une quantité énorme d'eau autour d'elle et forme un gel. On dit souvent qu'il peut retenir jusqu'à 1 000 fois son poids en eau.</p>
<p>Dans le corps, il est présent dans le <strong>derme</strong> (volume et hydratation de la peau), le <strong>liquide des articulations</strong> (lubrifiant et amortisseur), et l'<strong>œil</strong> (le corps vitré). Environ un tiers de l'acide hyaluronique du corps est renouvelé chaque jour. Sa quantité dans la peau diminue avec l'âge (chapitre 23).</p>

<h3>Dans les crèmes et sérums</h3>
<p>Ce que fait l'acide hyaluronique dépend beaucoup de sa <strong>taille</strong> :</p>
<ul>
  <li><strong>Haut poids moléculaire</strong> (le plus courant) : trop gros pour traverser la couche cornée (« règle des 500 », chapitre 21). Il reste à la surface et forme un <strong>film hydratant</strong> qui retient l'eau. La peau paraît plus repulpée et plus lisse, mais l'effet est temporaire et superficiel.</li>
  <li><strong>Bas poids moléculaire</strong> (fragmenté) : il pénètre un peu plus dans l'épiderme, mais pas jusqu'au derme en quantité notable.</li>
</ul>
<p>Un sérum à l'acide hyaluronique est donc un bon <strong>humectant</strong>, à associer à une crème plus riche par-dessus (chapitre 22, exercice sur la peau qui tiraille). Il ne « remplace » pas l'acide hyaluronique perdu dans le derme.</p>

<h3>Les injections</h3>
<p>En médecine esthétique, on injecte directement dans le derme ou plus profond un acide hyaluronique <strong>réticulé</strong> : des liaisons chimiques supplémentaires relient les chaînes entre elles pour former un gel plus solide et plus durable (6 à 18 mois), qui comble les rides ou redonne du volume. Avantage : il peut être dissous en urgence par une enzyme, la <strong>hyaluronidase</strong>. Ces injections ne sont pas anodines (risque rare mais grave d'injection dans un vaisseau) et doivent être réalisées par un médecin.</p>
<p>Dans les <strong>yeux secs</strong>, ses propriétés de rétention d'eau et de lubrification en font un composant fréquent des larmes artificielles. Dans le <strong>genou arthrosique</strong>, les injections visent à restaurer la lubrification, avec des résultats variables selon les études.</p>
`,
  cartes: [
    { q: "Pourquoi l'acide hyaluronique retient-il autant d'eau ?", r: "C'est une très longue chaîne de sucres couverte de groupes polaires et chargés qui forment des liaisons hydrogène avec l'eau." },
    { q: "L'acide hyaluronique d'une crème atteint-il le derme ?", r: "Non. Celui de haut poids moléculaire reste en surface et forme un film hydratant ; le bas poids pénètre un peu dans l'épiderme seulement." },
    { q: "Pourquoi les injections d'acide hyaluronique durent-elles plusieurs mois ?", r: "Il est réticulé (chaînes reliées entre elles), ce qui forme un gel plus résistant à la dégradation. Il peut être dissous par la hyaluronidase." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Un sérum affirme contenir « 3 tailles d'acide hyaluronique pour hydrater toutes les couches de la peau ». Que penser de cette promesse ?</p>",
      reponse: "<ul><li>L'idée de combiner plusieurs tailles a une logique : le haut poids forme un film à la surface qui retient l'eau ; le bas poids pénètre un peu dans les couches supérieures de l'épiderme.</li><li>Mais « toutes les couches de la peau » est exagéré : aucune de ces formes n'atteint le <b>derme</b> en quantité significative à travers une peau saine, à cause de la barrière cornée.</li><li>L'effet est réel mais <b>superficiel et temporaire</b> : peau plus hydratée et plus lisse tant que le produit est là.</li><li>Pour le derme, il faut soit l'injection, soit des actifs qui stimulent les cellules du derme (rétinoïdes), et surtout la protection solaire.</li></ul>" }
  ]
},

{
  id: 'retinol', nom: 'Rétinol et rétinoïdes', emoji: '🌟', categorie: 'quotidien',
  classe: 'Dérivés de la vitamine A',
  enBref: "Transformé en acide rétinoïque, il entre dans le noyau des cellules de la peau et modifie l'expression de leurs gènes : l'actif anti-âge le mieux prouvé.",
  formule: 'Rétinol : C₂₀H₃₀O', cible: 'Récepteurs nucléaires de l\'acide rétinoïque (RAR et RXR)',
  produits: ['Sérums et crèmes au rétinol (cosmétiques)', 'Rétinal, esters de rétinyle (formes plus douces)', 'Trétinoïne, adapalène (médicaments contre l\'acné)', 'Isotrétinoïne en comprimés (acné sévère, très encadrée)', 'Vitamine A alimentaire : foie, beurre, œufs ; bêta-carotène des carottes'],
  chapitres: ['c10', 'c13', 'c15', 'c21', 'c22', 'c23'],
  contenu: `
<h3>Une cascade de transformations</h3>
<p>Le rétinol (vitamine A) n'est pas actif tel quel. Dans les cellules de la peau, il est transformé en deux étapes :</p>
<div class="schema">Esters de rétinyle → Rétinol → Rétinal → ACIDE RÉTINOÏQUE (forme active)
   (doux, lent)                    (plus actif)       (= trétinoïne, médicament)</div>
<p>Plus on part de loin dans la chaîne, plus l'effet est doux… et plus il est lent et modéré. C'est pourquoi le rétinol cosmétique est moins irritant mais aussi moins puissant que la trétinoïne sur ordonnance.</p>
<p>La vitamine A sert aussi à la <strong>vision</strong> : le rétinal est le pigment qui capte les photons dans la rétine (chapitre 15).</p>

<h3>Comment agit l'acide rétinoïque ?</h3>
<p>Comme les hormones stéroïdes (chapitre 13), il entre dans le <strong>noyau</strong> et se fixe sur des <strong>récepteurs nucléaires</strong> (RAR et RXR), qui agissent comme des facteurs de transcription (chapitre 10). Il modifie l'expression de centaines de gènes. Résultats sur la peau :</p>
<ul>
  <li><strong>renouvellement accéléré</strong> de l'épiderme : les cellules montent plus vite, le teint est plus uniforme ;</li>
  <li><strong>pores désobstrués</strong> : moins de comédons, d'où son usage contre l'<strong>acné</strong> ;</li>
  <li><strong>plus de collagène</strong> produit par les fibroblastes du derme, et moins d'enzymes qui le dégradent : les ridules s'atténuent en quelques mois ;</li>
  <li>une répartition plus homogène de la mélanine (taches).</li>
</ul>
<p>C'est l'actif « anti-âge » topique le mieux documenté par des études sérieuses.</p>

<h3>Effets secondaires et précautions</h3>
<ul>
  <li><strong>Irritation au début</strong> (rougeurs, desquamation, sécheresse), surnommée « rétinisation » : commencer à faible dose, 2 à 3 soirs par semaine, puis augmenter progressivement. Bien hydrater.</li>
  <li><strong>Le soir uniquement</strong> : le rétinol est dégradé par la lumière, et la peau devient plus sensible au soleil. Protection solaire indispensable le jour.</li>
  <li>Éviter de le combiner le même soir avec des acides exfoliants (AHA/BHA) au début, pour limiter l'irritation.</li>
</ul>
<div class="box attention"><span class="box-title">⚠️ Grossesse</span>L'acide rétinoïque intervient dans le développement de l'embryon (il guide la formation des organes). Pris en comprimés, l'<strong>isotrétinoïne</strong> est fortement tératogène (risque de malformations graves) : elle n'est prescrite qu'avec une contraception efficace et des tests de grossesse. Par précaution, les rétinoïdes en crème sont aussi déconseillés pendant la grossesse et l'allaitement.</div>
`,
  cartes: [
    { q: "Quelle est la forme active du rétinol ?", r: "L'acide rétinoïque (rétinol → rétinal → acide rétinoïque)." },
    { q: "Comment agit l'acide rétinoïque sur la peau ?", r: "Il se fixe sur des récepteurs nucléaires (RAR/RXR) qui modifient l'expression des gènes : renouvellement de l'épiderme, plus de collagène, pores désobstrués." },
    { q: "Pourquoi appliquer le rétinol le soir ?", r: "Il est dégradé par la lumière et rend la peau plus sensible au soleil." },
    { q: "Pourquoi les rétinoïdes sont-ils contre-indiqués pendant la grossesse ?", r: "L'acide rétinoïque guide le développement de l'embryon : en excès, il peut causer des malformations (surtout l'isotrétinoïne orale)." }
  ],
  exercices: [
    { niveau: 'approfondir',
      question: "<p>Le rétinol, comme les corticoïdes et les hormones sexuelles, agit sur des récepteurs <b>nucléaires</b>. Qu'ont en commun ces molécules du point de vue chimique ? Et pourquoi leur effet sur la peau met-il des semaines à apparaître, alors qu'un antihistaminique agit en une heure ?</p>",
      reponse: "<ul><li><b>Point commun chimique</b> : ce sont des molécules plutôt <b>hydrophobes</b> (liposolubles), capables de traverser la membrane cellulaire. Leurs récepteurs sont donc à l'intérieur de la cellule, et agissent directement sur l'ADN comme facteurs de transcription.</li><li><b>Pourquoi c'est lent</b> : leur effet passe par la <b>modification de l'expression des gènes</b> : transcription, traduction, fabrication de nouvelles protéines, puis changements dans le comportement des cellules (division, production de collagène).</li><li>Pour la peau, il faut en plus attendre que l'épiderme se renouvelle (environ 4 semaines) et que le nouveau collagène s'accumule dans le derme (plusieurs mois).</li><li>À l'inverse, un antihistaminique bloque un récepteur <b>membranaire</b> déjà présent : l'effet est immédiat dès qu'il atteint sa cible.</li></ul>" }
  ]
}
);
