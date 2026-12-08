window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push(

/* ============================ CHAPITRE 9 ============================ */
{
  id: 'c9', partie: 3, num: 9, emoji: '🧬',
  titre: 'ADN, gènes et chromosomes',
  sousTitre: "Le livre d'instructions de chaque cellule",
  duree: '25 min',
  contenu: `
<p>Chacune de tes cellules (ou presque) contient la totalité des instructions pour fabriquer un être humain entier. Ces instructions sont écrites dans une molécule : l'<strong>ADN</strong> (acide désoxyribonucléique).</p>

<h3>1. La structure de l'ADN : une échelle torsadée</h3>
<p>L'ADN est une <strong>double hélice</strong> : deux longs brins enroulés l'un autour de l'autre, comme une échelle tordue en spirale.</p>
<ul>
  <li>Les <strong>montants</strong> de l'échelle sont faits d'une alternance sucre (désoxyribose) - phosphate, reliés par des liaisons covalentes solides.</li>
  <li>Les <strong>barreaux</strong> sont des paires de <strong>bases</strong>, reliées par des liaisons hydrogène. Il y a 4 bases : <strong>A</strong> (adénine), <strong>T</strong> (thymine), <strong>G</strong> (guanine), <strong>C</strong> (cytosine).</li>
</ul>
<p>Règle d'or : <strong>A s'associe toujours avec T</strong> (2 liaisons hydrogène), et <strong>G toujours avec C</strong> (3 liaisons hydrogène). On dit que les brins sont <strong>complémentaires</strong> : si tu connais un brin, tu connais l'autre.</p>
<div class="schema">Brin 1 :  A – T – G – C – C – A – T – G
          |   |   |   |   |   |   |   |
Brin 2 :  T – A – C – G – G – T – A – C</div>
<p>Cette complémentarité est la clé de tout : elle permet de <strong>copier</strong> l'ADN (chaque brin sert de modèle pour reconstruire l'autre) et de <strong>réparer</strong> une erreur sur un brin grâce à l'autre.</p>

<figure data-schema="double-helice"></figure>

<h3>2. Le génome humain en chiffres</h3>
<ul>
  <li>Environ <strong>3,2 milliards</strong> de paires de bases dans un jeu complet. Imprimé, cela ferait environ 1 000 annuaires téléphoniques.</li>
  <li>Tu as <strong>2 jeux</strong> : un de ta mère, un de ton père. Soit environ 6,4 milliards de paires de bases par cellule.</li>
  <li>Déroulé, l'ADN d'une seule cellule mesure environ <strong>2 mètres</strong>. Bout à bout, l'ADN de toutes tes cellules ferait des dizaines de milliards de kilomètres, soit plusieurs fois la distance Terre-Soleil aller-retour.</li>
  <li>Environ <strong>20 000 gènes</strong> codent des protéines. Cela ne représente que 1 à 2 % de l'ADN ! Le reste contient des « interrupteurs » qui règlent les gènes, des gènes qui fabriquent des ARN utiles, des structures, et beaucoup de séquences dont le rôle est encore discuté.</li>
</ul>

<h3>3. Qu'est-ce qu'un gène ?</h3>
<p>Un <strong>gène</strong> est un segment d'ADN qui contient la recette d'un produit, le plus souvent d'une <strong>protéine</strong>. L'ordre des bases du gène détermine l'ordre des acides aminés de la protéine (chapitre 10).</p>
<p>Un même gène peut exister en plusieurs versions légèrement différentes dans la population : ce sont des <strong>allèles</strong>. Par exemple, le gène du groupe sanguin existe en allèles A, B et O. Comme tu as deux exemplaires de chaque gène (un par parent), tu peux avoir deux allèles identiques ou différents.</p>

<h3>4. Comment ranger 2 mètres dans 6 micromètres ?</h3>
<p>L'ADN s'enroule autour de bobines de protéines appelées <strong>histones</strong> (comme du fil autour de bobines), formant un « collier de perles » appelé <strong>chromatine</strong>. Ce collier se replie encore sur lui-même plusieurs fois.</p>
<ul>
  <li>Les zones peu compactées sont accessibles : leurs gènes peuvent être lus.</li>
  <li>Les zones très compactées sont « fermées » : leurs gènes sont silencieux.</li>
</ul>
<p>Juste avant la division cellulaire, l'ADN se compacte au maximum pour former les <strong>chromosomes</strong> en forme de X qu'on voit au microscope.</p>

<figure data-schema="compaction"></figure>

<h3>5. Les chromosomes</h3>
<p>Ton ADN est découpé en <strong>46 chromosomes</strong>, rangés en <strong>23 paires</strong> : 22 paires d'« autosomes » (numérotées de 1 à 22, du plus grand au plus petit) et 1 paire de <strong>chromosomes sexuels</strong> (XX en général chez la femme, XY chez l'homme). Le chromosome Y porte notamment le gène <em>SRY</em> qui déclenche le développement des testicules.</p>
<p>Une anomalie du nombre de chromosomes a souvent de grandes conséquences. La <strong>trisomie 21</strong>, par exemple, correspond à 3 exemplaires du chromosome 21 au lieu de 2 : tous les gènes de ce chromosome sont « surdosés ».</p>

<h3>6. La copie de l'ADN : la réplication</h3>
<p>Avant chaque division, la cellule doit copier ses 6,4 milliards de lettres. Des enzymes ouvrent la double hélice comme une fermeture éclair. L'<strong>ADN polymérase</strong> lit chaque brin et assemble en face le brin complémentaire (A en face de T, G en face de C). Chaque nouvelle molécule contient donc un brin ancien et un brin neuf (réplication <strong>semi-conservative</strong>).</p>
<p>La précision est vertigineuse : après relecture et correction, il reste environ <strong>1 erreur pour 1 milliard</strong> de lettres copiées.</p>

<h3>7. L'épigénétique : des « post-it » sur l'ADN</h3>
<p>Toutes tes cellules ont le même ADN. Alors pourquoi un neurone est-il si différent d'une cellule de peau ? Parce qu'elles n'utilisent pas les mêmes gènes. Des marques chimiques posées sur l'ADN (méthylation) ou sur les histones indiquent quels gènes lire ou ignorer, sans changer la séquence. C'est l'<strong>épigénétique</strong>, comme des post-it et des pages cornées dans un même livre de recettes. Ces marques sont influencées par l'environnement (alimentation, tabac, stress) et certaines se transmettent lors des divisions cellulaires.</p>

<div class="box vie"><span class="box-title">🌍 Dans la vraie vie</span>
<ul>
<li><strong>Les tests ADN de police scientifique</strong> comparent des régions très variables entre individus (des répétitions de courtes séquences). Une goutte de sang, de salive ou une racine de cheveu suffisent.</li>
<li><strong>Les vrais jumeaux</strong> ont le même ADN, mais leurs marques épigénétiques divergent avec l'âge : ils ne développent pas forcément les mêmes maladies.</li>
<li><strong>Extraire de l'ADN chez soi</strong> : fraise écrasée + liquide vaisselle (dissout les membranes) + sel (aide l'ADN à s'agréger) + alcool très froid versé doucement. Des filaments blancs apparaissent : c'est de l'ADN (des millions de brins agglomérés).</li>
</ul></div>
`,
  cartes: [
    { q: "Quelles sont les règles d'appariement des bases de l'ADN ?", r: "A avec T (2 liaisons H), G avec C (3 liaisons H). Les deux brins sont complémentaires." },
    { q: "Pourquoi la complémentarité des brins d'ADN est-elle essentielle ?", r: "Chaque brin sert de modèle pour recopier l'autre (réplication) et pour réparer les erreurs." },
    { q: "Combien de gènes codant des protéines chez l'humain ? Quelle part de l'ADN ?", r: "Environ 20 000, soit seulement 1 à 2 % de l'ADN." },
    { q: "Qu'est-ce qu'un allèle ?", r: "Une version d'un même gène (ex : allèles A, B, O du groupe sanguin)." },
    { q: "Comment l'ADN est-il compacté dans le noyau ?", r: "Il s'enroule autour de protéines (histones) pour former la chromatine, qui se replie encore. Compacté au maximum, il forme les chromosomes." },
    { q: "Combien de chromosomes dans une cellule humaine ?", r: "46, soit 23 paires : 22 paires d'autosomes + 1 paire sexuelle (XX ou XY)." },
    { q: "Qu'est-ce que la réplication semi-conservative ?", r: "Chaque nouvelle molécule d'ADN contient un brin ancien (modèle) et un brin nouvellement synthétisé." },
    { q: "Qu'est-ce que l'épigénétique ?", r: "Des marques chimiques sur l'ADN ou les histones qui activent ou éteignent des gènes sans changer leur séquence." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Voici un brin d'ADN : <span class='formule'>A T T G C G A C</span>. Écris le brin complémentaire, puis explique pourquoi un ADN riche en G et C est plus difficile à « ouvrir » qu'un ADN riche en A et T.</p>",
      reponse: "<ul><li>Brin complémentaire : <b>T A A C G C T G</b>.</li><li>Une paire G–C est tenue par <b>3</b> liaisons hydrogène, une paire A–T par seulement <b>2</b>. Il faut donc plus d'énergie (de chaleur par exemple) pour séparer les brins riches en G–C.</li><li>Les bactéries qui vivent dans des sources très chaudes ont souvent un ADN plus riche en G–C : c'est une adaptation à la chaleur.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Une cellule de ton foie et un de tes neurones ont exactement le même ADN. Comment expliquer qu'elles soient si différentes ? Fais une analogie avec quelque chose de ton quotidien.</p>",
      reponse: "<ul><li>Elles possèdent le même « livre », mais ne lisent pas les mêmes pages : chaque type de cellule <b>active</b> un ensemble de gènes et en <b>éteint</b> d'autres.</li><li>Cette sélection est assurée par la compaction de la chromatine, des marques épigénétiques, et des protéines régulatrices qui allument ou éteignent les gènes.</li><li>Analogie possible : une bibliothèque municipale identique dans deux villes, mais où un cuisinier n'emprunte que les livres de cuisine et un mécanicien que les manuels de moteurs. Ou une même playlist où chacun n'écoute que certains morceaux.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>La réplication fait environ 1 erreur par milliard de lettres. Combien d'erreurs cela fait-il à chaque division d'une cellule humaine ? Est-ce grave ? Qu'est-ce qui limite les dégâts ?</p>",
      indice: "6,4 milliards de lettres par cellule. Et souviens-toi que seuls 1 à 2 % de l'ADN codent des protéines.",
      reponse: "<ul><li>6,4 milliards × 1/1 milliard ≈ <b>6 erreurs</b> par division.</li><li>La plupart tombent dans des régions non codantes, ou changent une lettre sans changer l'acide aminé (le code génétique est redondant, chapitre 10), ou ont un effet négligeable.</li><li>De plus, des systèmes de réparation surveillent l'ADN en permanence, et une cellule trop abîmée peut s'autodétruire (apoptose).</li><li>Mais sur des milliards de divisions au cours d'une vie, ces erreurs s'accumulent : c'est une des raisons pour lesquelles le risque de cancer augmente avec l'âge. Et c'est aussi la source de la diversité génétique qui nourrit l'évolution.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 10 ============================ */
{
  id: 'c10', partie: 3, num: 10, emoji: '📜',
  titre: "De l'ADN à la protéine",
  sousTitre: 'Transcription, traduction et code génétique',
  duree: '30 min',
  contenu: `
<p>L'ADN est enfermé dans le noyau, mais les protéines sont fabriquées dehors, dans le cytoplasme, par les ribosomes. Comment l'information passe-t-elle de l'un à l'autre ? Par un messager : l'<strong>ARN</strong>.</p>
<div class="schema">ADN  ──transcription──▶  ARN messager  ──traduction──▶  Protéine
(noyau, archives)       (copie de travail)            (ribosome, usine)</div>
<p>On appelle cette chaîne le « dogme central » de la biologie moléculaire.</p>

<h3>1. L'ARN, le cousin de l'ADN</h3>
<p>L'ARN ressemble à l'ADN, avec trois différences :</p>
<ul>
  <li>il n'a qu'<strong>un seul brin</strong> ;</li>
  <li>son sucre est le ribose (un atome d'oxygène de plus) ;</li>
  <li>la base <strong>U</strong> (uracile) remplace le T.</li>
</ul>
<p>Il est aussi beaucoup moins stable : un ARN messager vit de quelques minutes à quelques heures, puis est détruit. C'est voulu : la cellule peut ainsi ajuster très vite la quantité de chaque protéine produite.</p>

<h3>2. La transcription : faire une photocopie du gène</h3>
<p>Dans le noyau, une enzyme, l'<strong>ARN polymérase</strong>, se fixe au début d'un gène (sur une région appelée <strong>promoteur</strong>). Elle ouvre localement la double hélice, lit un des deux brins et assemble un ARN complémentaire : en face d'un A elle place un U, en face d'un T un A, en face d'un G un C, et en face d'un C un G.</p>
<p>Chez les eucaryotes, cet ARN « brut » est ensuite <strong>retouché</strong> avant de sortir du noyau :</p>
<ul>
  <li>on ajoute une « coiffe » au début et une queue de A à la fin (protection et passeport de sortie) ;</li>
  <li>on coupe des morceaux non codants, les <strong>introns</strong>, et on recolle les morceaux utiles, les <strong>exons</strong>. C'est l'<strong>épissage</strong>.</li>
</ul>
<p>En recollant les exons de différentes façons (<strong>épissage alternatif</strong>), un même gène peut produire plusieurs protéines différentes. C'est une des raisons pour lesquelles 20 000 gènes suffisent à fabriquer bien plus de 20 000 protéines.</p>

<figure data-schema="transcription-traduction"></figure>

<h3>3. Le code génétique : un dictionnaire de 3 lettres</h3>
<p>Comment traduire une langue de 4 lettres (A, U, G, C) en une langue de 20 acides aminés ? Par mots de <strong>3 lettres</strong>, appelés <strong>codons</strong>. Avec 4 lettres, on peut faire 4 × 4 × 4 = <strong>64 codons</strong> possibles.</p>
<ul>
  <li><strong>AUG</strong> = méthionine, et c'est aussi le signal « <strong>START</strong> » : la traduction commence là.</li>
  <li><strong>UAA, UAG, UGA</strong> = signaux « <strong>STOP</strong> ».</li>
  <li>Les 61 autres codent les 20 acides aminés : la plupart des acides aminés ont donc <strong>plusieurs codons</strong> (le code est « redondant »). Par exemple GGU, GGC, GGA et GGG codent tous la glycine. Souvent, c'est la 3ᵉ lettre qui varie : une erreur sur cette lettre est donc souvent sans conséquence.</li>
</ul>
<p>Fait remarquable : ce code est <strong>quasi universel</strong>. Le même codon donne le même acide aminé chez la bactérie, le chêne, la méduse et toi. C'est l'une des preuves les plus fortes que tous les êtres vivants ont un ancêtre commun. Et c'est ce qui permet de faire fabriquer de l'insuline humaine par des bactéries (chapitre 12).</p>

<h3>4. La traduction : le ribosome à l'œuvre</h3>
<p>Dans le cytoplasme, le <strong>ribosome</strong> s'accroche à l'ARN messager et le lit, codon par codon, comme une tête de lecture sur une bande.</p>
<p>Les acides aminés sont apportés par des adaptateurs : les <strong>ARN de transfert</strong> (ARNt). Chaque ARNt porte un acide aminé précis d'un côté, et de l'autre un <strong>anticodon</strong> (3 bases) qui reconnaît par complémentarité le codon correspondant.</p>
<ol>
  <li>Le ribosome démarre au codon AUG.</li>
  <li>L'ARNt dont l'anticodon correspond au codon suivant vient se placer.</li>
  <li>Le ribosome relie le nouvel acide aminé à la chaîne en construction (liaison peptidique).</li>
  <li>Il avance de 3 lettres et recommence.</li>
  <li>Au codon STOP, la protéine est libérée. Elle se replie (chapitre 4), parfois aidée par des protéines « chaperonnes ».</li>
</ol>
<p>Un ribosome ajoute environ 5 à 20 acides aminés par seconde. Plusieurs ribosomes lisent le même ARN en même temps, à la queue leu leu.</p>
<div class="schema">ARNm :   5'- AUG  GCA  UUU  GGA  UAA -3'
          ↓    ↓    ↓    ↓    ↓
Protéine:  Met - Ala - Phe - Gly  STOP</div>

<figure data-schema="ribosome"></figure>

<h3>5. Allumer et éteindre les gènes</h3>
<p>La cellule ne fabrique pas toutes ses protéines en même temps. Des protéines appelées <strong>facteurs de transcription</strong> se fixent sur l'ADN près des gènes et favorisent (ou bloquent) le travail de l'ARN polymérase. Elles répondent à des signaux : hormones, stress, nutriments, lumière… C'est ainsi que les hormones stéroïdes (cortisol, œstrogènes) agissent : elles entrent dans la cellule, s'accrochent à un récepteur qui est lui-même un facteur de transcription, et modifient la lecture de certains gènes. C'est aussi le mode d'action de la <a data-mol="cortisone">cortisone</a>.</p>

<div class="box vie"><span class="box-title">🌍 Dans la vraie vie</span>
<ul>
<li><strong>Les vaccins à ARN messager</strong> (Covid-19) : on injecte un ARNm qui code une protéine du virus. Tes ribosomes le traduisent, fabriquent cette protéine, et ton système immunitaire apprend à la reconnaître. L'ARNm ne peut pas entrer dans le noyau pour modifier ton ADN, et il est détruit en quelques jours.</li>
<li><strong>Certains antibiotiques</strong> (tétracyclines, macrolides comme l'azithromycine) bloquent les ribosomes bactériens, qui diffèrent assez des nôtres.</li>
<li><strong>Le champignon amanite phalloïde</strong>, l'un des plus mortels, contient de l'amanitine, qui bloque l'ARN polymérase. Le foie ne peut plus produire ses protéines et finit par être détruit.</li>
</ul></div>
`,
  cartes: [
    { q: "Quel est le « dogme central » de la biologie moléculaire ?", r: "ADN → (transcription) → ARN messager → (traduction) → protéine." },
    { q: "Trois différences entre ARN et ADN ?", r: "L'ARN a un seul brin, le sucre ribose, et la base U à la place de T. Il est aussi beaucoup moins stable." },
    { q: "Qu'est-ce que la transcription ?", r: "La copie d'un gène en ARN messager par l'ARN polymérase, dans le noyau." },
    { q: "Qu'est-ce que l'épissage ?", r: "Retirer les introns de l'ARN et recoller les exons. L'épissage alternatif permet à un gène de produire plusieurs protéines." },
    { q: "Qu'est-ce qu'un codon ? Combien en existe-t-il ?", r: "Un mot de 3 bases sur l'ARNm qui code un acide aminé (ou STOP). Il en existe 4³ = 64." },
    { q: "Codon START et codons STOP ?", r: "START : AUG (méthionine). STOP : UAA, UAG, UGA." },
    { q: "Pourquoi dit-on que le code génétique est redondant ?", r: "Plusieurs codons codent le même acide aminé (61 codons pour 20 acides aminés). Une erreur sur la 3ᵉ lettre est donc souvent sans effet." },
    { q: "Pourquoi l'universalité du code génétique est-elle importante ?", r: "C'est une preuve d'un ancêtre commun à tous les êtres vivants, et cela permet de faire produire des protéines humaines par des bactéries." },
    { q: "Rôle des ARN de transfert ?", r: "Apporter le bon acide aminé au ribosome, en reconnaissant le codon grâce à leur anticodon complémentaire." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Voici un morceau d'ARN messager : <span class='formule'>AUG UUU GGC UAA</span>. Sachant que UUU = phénylalanine et GGC = glycine, quelle chaîne d'acides aminés sera produite ? Que se passe-t-il au 4ᵉ codon ?</p>",
      reponse: "<ul><li>AUG → méthionine (START), UUU → phénylalanine, GGC → glycine.</li><li>Chaîne : <b>Met – Phe – Gly</b>.</li><li>UAA est un codon <b>STOP</b> : aucun ARNt ne lui correspond. Un facteur de libération se fixe, et le ribosome libère la protéine et se détache de l'ARN.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Une mutation remplace une seule lettre dans un gène. Décris trois conséquences possibles très différentes selon l'endroit et la lettre touchés.</p>",
      indice: "Pense à la redondance du code, à un acide aminé différent, et aux codons STOP.",
      reponse: "<ul><li><b>Mutation silencieuse</b> : le nouveau codon code le même acide aminé (souvent un changement de la 3ᵉ lettre). La protéine est identique.</li><li><b>Mutation faux-sens</b> : un acide aminé est remplacé par un autre. Effet nul si les deux se ressemblent ou si la zone est peu importante, effet grave s'il touche une zone clé (exemple : la drépanocytose, chapitre 4).</li><li><b>Mutation non-sens</b> : le codon devient un STOP. La protéine est tronquée, en général non fonctionnelle (c'est le cas de certaines formes de mucoviscidose).</li><li>Bonus : si on ajoute ou retire une seule lettre, tout le « cadre de lecture » est décalé, et tous les codons suivants sont faux. C'est souvent catastrophique.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>Pourquoi la cellule utilise-t-elle un intermédiaire (l'ARN messager) au lieu de traduire directement l'ADN ? Donne au moins trois avantages de ce système.</p>",
      reponse: "<ul><li><b>Protection de l'original</b> : l'ADN reste à l'abri dans le noyau. On ne prête pas le manuscrit original, on en fait des photocopies.</li><li><b>Amplification</b> : un seul gène peut être transcrit en des centaines d'ARNm, chacun traduit par de nombreux ribosomes. On produit beaucoup de protéines rapidement.</li><li><b>Contrôle fin et réactivité</b> : l'ARNm étant de courte durée, la cellule ajuste très vite la production en transcrivant plus ou moins, puis en arrêtant.</li><li><b>Retouches</b> : l'épissage alternatif permet d'obtenir plusieurs protéines à partir d'un seul gène.</li><li>Les vaccins à ARNm exploitent justement ce système : ils fournissent une « photocopie » temporaire, sans toucher à l'original.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 11 ============================ */
{
  id: 'c11', partie: 3, num: 11, emoji: '🌳',
  titre: 'Mutations, hérédité et évolution',
  sousTitre: 'Pourquoi on ressemble à ses parents, sans être identique',
  duree: '30 min',
  contenu: `
<h3>1. Les mutations : les « fautes de frappe » de l'ADN</h3>
<p>Une <strong>mutation</strong> est un changement dans la séquence de l'ADN. Elle peut venir :</p>
<ul>
  <li>d'<strong>erreurs de copie</strong> lors de la réplication (spontanées, inévitables) ;</li>
  <li>d'agents <strong>mutagènes</strong> : rayons UV (soleil), rayons X, certaines substances chimiques (goudrons de la fumée de tabac, aflatoxines de moisissures, certains composés de la viande très grillée).</li>
</ul>
<p>Les UV, par exemple, peuvent souder entre elles deux bases T voisines sur un même brin, ce qui déforme l'ADN. Si la réparation échoue, une erreur s'installe : c'est l'une des causes principales des cancers de la peau.</p>
<p>Il faut distinguer deux types de mutations :</p>
<ul>
  <li><strong>Somatiques</strong> : dans une cellule du corps (peau, poumon…). Elles ne concernent que les descendantes de cette cellule et ne se transmettent pas aux enfants. Elles peuvent provoquer des cancers.</li>
  <li><strong>Germinales</strong> : dans un ovule ou un spermatozoïde. Elles se transmettent à l'enfant, et se retrouvent dans toutes ses cellules.</li>
</ul>
<p>La plupart des mutations sont neutres, certaines sont nuisibles, et très rarement une mutation est avantageuse dans un environnement donné.</p>

<h3>2. La reproduction sexuée : un grand mélange</h3>
<p>Pour fabriquer les ovules et les spermatozoïdes (les <strong>gamètes</strong>), une division spéciale, la <strong>méiose</strong>, fait passer les cellules de 46 à <strong>23 chromosomes</strong> (un seul exemplaire de chaque paire). À la fécondation, 23 + 23 = 46 : l'enfant reçoit la moitié de ses chromosomes de chaque parent.</p>
<p>Deux mécanismes garantissent que chaque gamète est unique :</p>
<ul>
  <li><strong>Le brassage des chromosomes</strong> : pour chaque paire, c'est le hasard qui décide si le gamète reçoit la version venue du grand-père ou celle de la grand-mère. Avec 23 paires : 2²³ ≈ 8 millions de combinaisons possibles.</li>
  <li><strong>Le crossing-over</strong> : avant de se séparer, les chromosomes d'une même paire échangent des morceaux. Chaque chromosome transmis est un patchwork inédit.</li>
</ul>
<p>Résultat : à part les vrais jumeaux, deux enfants des mêmes parents ne sont jamais génétiquement identiques.</p>

<figure data-schema="crossing-over"></figure>

<h3>3. Dominant, récessif : les règles de l'hérédité</h3>
<p>Pour chaque gène, tu as deux allèles (un par parent). Quand ils sont différents :</p>
<ul>
  <li>un allèle <strong>dominant</strong> s'exprime même en un seul exemplaire ;</li>
  <li>un allèle <strong>récessif</strong> ne s'exprime que s'il est présent en deux exemplaires.</li>
</ul>
<p>Souvent, un allèle « récessif » est une version cassée du gène. Avec un seul exemplaire fonctionnel, la cellule produit assez de protéine : le défaut ne se voit pas. On est alors <strong>porteur sain</strong>.</p>
<div class="schema">Deux parents porteurs sains de la mucoviscidose (N = normal, m = muté) :

              Père :  N        m
  Mère :  N         NN       Nm
          m         Nm       mm

→ 1/4 NN (sain), 1/2 Nm (porteur sain), 1/4 mm (malade)</div>
<p>Environ 1 personne sur 30 en France est porteuse saine de la mucoviscidose sans le savoir.</p>
<p>Le <strong>groupe sanguin</strong> donne un bel exemple : A et B sont codominants (les deux s'expriment, ce qui donne le groupe AB), et O est récessif. Un enfant de groupe O peut donc naître de deux parents A (s'ils sont tous deux AO).</p>
<p>Attention : la plupart des caractères (taille, couleur de peau, risque de diabète, intelligence…) dépendent de <strong>nombreux gènes</strong> et de l'<strong>environnement</strong>. Les règles simples ne s'appliquent qu'aux caractères gouvernés par un seul gène.</p>
<p>Cas particulier : les gènes situés sur le <strong>chromosome X</strong>. Les hommes (XY) n'en ont qu'un exemplaire : un allèle récessif s'exprime donc chez eux. C'est pourquoi le daltonisme et l'hémophilie touchent beaucoup plus les hommes.</p>

<figure data-schema="punnett"></figure>

<h3>4. L'évolution par sélection naturelle</h3>
<p>Le mécanisme proposé par Darwin repose sur trois constats simples :</p>
<ol>
  <li><strong>Variation</strong> : les individus d'une même espèce sont différents (grâce aux mutations et au brassage).</li>
  <li><strong>Hérédité</strong> : une partie de ces différences se transmet.</li>
  <li><strong>Sélection</strong> : dans un environnement donné, certaines variantes survivent ou se reproduisent mieux, et transmettent donc plus leurs gènes.</li>
</ol>
<p>Génération après génération, les variantes avantageuses deviennent plus fréquentes. L'évolution n'a pas de but : elle ne « cherche » rien. C'est le tri, par l'environnement, de variations apparues au hasard.</p>
<div class="box vie"><span class="box-title">🌍 L'évolution sous nos yeux</span>
<ul>
<li><strong>La résistance aux antibiotiques</strong> : parmi des milliards de bactéries, quelques-unes portent par hasard une mutation qui les protège. L'antibiotique tue les autres : les résistantes se multiplient sans concurrence. C'est pour ça qu'il faut prendre un antibiotique uniquement quand c'est nécessaire, et suivre la durée prescrite.</li>
<li><strong>La digestion du lait</strong> : chez la plupart des mammifères, la lactase s'éteint après le sevrage. Chez les populations d'éleveurs (Europe du Nord, certaines régions d'Afrique de l'Est), des mutations qui maintiennent la lactase à l'âge adulte se sont répandues en quelques milliers d'années, car boire du lait était un avantage.</li>
<li><strong>Drépanocytose et paludisme</strong> : être porteur d'un seul allèle de la drépanocytose protège en partie contre le paludisme. C'est pourquoi cet allèle est fréquent là où le paludisme sévit.</li>
</ul></div>

<figure data-schema="selection"></figure>

<h3>5. Tous cousins</h3>
<p>Le code génétique universel, les mêmes molécules (ATP, ribosomes, ADN), des gènes en commun : tout indique que tous les êtres vivants descendent d'un ancêtre commun ayant vécu il y a plus de 3,5 milliards d'années. Tu partages environ 98-99 % de ton ADN avec le chimpanzé, et une part étonnante de tes gènes a un équivalent chez la levure de boulanger.</p>
`,
  cartes: [
    { q: "Mutation somatique vs germinale ?", r: "Somatique : dans une cellule du corps, non transmise aux enfants (peut causer un cancer). Germinale : dans un gamète, transmise à l'enfant." },
    { q: "Comment les UV abîment-ils l'ADN ?", r: "Ils peuvent souder deux bases T voisines, ce qui déforme l'ADN. Si la réparation échoue, une mutation s'installe (risque de cancer de la peau)." },
    { q: "Qu'est-ce que la méiose ?", r: "La division qui produit les gamètes avec 23 chromosomes (un exemplaire de chaque paire), avec un brassage génétique." },
    { q: "Quels sont les deux mécanismes de brassage génétique ?", r: "Le tri au hasard des chromosomes de chaque paire (2²³ combinaisons) et le crossing-over (échange de morceaux entre chromosomes d'une paire)." },
    { q: "Allèle dominant vs récessif ?", r: "Dominant : s'exprime en un seul exemplaire. Récessif : ne s'exprime qu'en deux exemplaires (souvent une version non fonctionnelle du gène)." },
    { q: "Qu'est-ce qu'un porteur sain ?", r: "Une personne qui a un allèle récessif « malade » et un allèle normal. Elle n'est pas malade mais peut transmettre l'allèle." },
    { q: "Pourquoi le daltonisme touche-t-il surtout les hommes ?", r: "Le gène est sur le chromosome X. Les hommes (XY) n'ont qu'un X : un seul allèle récessif suffit à s'exprimer." },
    { q: "Les 3 ingrédients de la sélection naturelle ?", r: "Variation entre individus, hérédité de ces variations, survie ou reproduction différentielle selon l'environnement." },
    { q: "Comment apparaît une résistance aux antibiotiques ?", r: "Quelques bactéries portent par hasard une mutation protectrice. L'antibiotique élimine les autres, et les résistantes prolifèrent : c'est de la sélection naturelle." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Un fumeur développe un cancer du poumon dû à des mutations causées par le tabac. Ses futurs enfants hériteront-ils de ces mutations ? Explique pourquoi.</p>",
      reponse: "<ul><li>Non : ces mutations sont <b>somatiques</b>, elles se trouvent dans les cellules du poumon, pas dans les ovules ou les spermatozoïdes.</li><li>Seules les mutations présentes dans les cellules germinales sont transmises.</li><li>Nuance : on peut hériter d'une <b>prédisposition</b> génétique à certains cancers (comme les mutations BRCA1/2 pour le sein et l'ovaire), mais c'est une mutation présente dès la naissance dans toutes les cellules, pas une mutation acquise.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Deux parents aux yeux marron ont un enfant aux yeux bleus. Est-ce possible ? Explique avec un modèle simplifié dominant/récessif. (La couleur des yeux dépend en réalité de plusieurs gènes, mais le modèle simple fonctionne assez bien ici.)</p>",
      reponse: "<ul><li>Oui. Dans le modèle simplifié, l'allèle « marron » (M) est dominant et l'allèle « bleu » (b) récessif.</li><li>Les deux parents peuvent être <b>Mb</b> : ils ont les yeux marron, mais portent chacun un allèle bleu caché.</li><li>Chaque parent transmet M ou b avec une chance sur deux. L'enfant a 1 chance sur 4 de recevoir b + b, et donc d'avoir les yeux bleus.</li><li>L'inverse (deux parents aux yeux bleus et un enfant aux yeux marron) est beaucoup plus rare dans ce modèle, mais pas impossible en réalité, justement parce que plusieurs gènes interviennent.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>On entend parfois : « Les bactéries deviennent résistantes parce qu'elles s'habituent à l'antibiotique. » Explique pourquoi cette phrase est fausse, et pourquoi arrêter un traitement antibiotique trop tôt (ou en prendre pour un rhume) favorise les résistances.</p>",
      reponse: "<ul><li>Les bactéries ne « s'habituent » pas : un individu ne change pas pour s'adapter. Ce sont des mutations (ou des gènes échangés entre bactéries) qui existent <b>déjà par hasard</b> chez quelques-unes.</li><li>L'antibiotique agit comme un <b>filtre</b> : il tue les sensibles, et les résistantes survivent puis se multiplient. C'est la population qui change, pas l'individu.</li><li>Arrêter trop tôt peut laisser survivre les bactéries les plus résistantes, qui repartent. (Les recommandations actuelles privilégient d'ailleurs des durées adaptées, parfois plus courtes : il faut suivre la prescription.)</li><li>Prendre un antibiotique pour un virus ne soigne rien, mais expose toutes les bactéries de ton corps (microbiote) à une sélection qui favorise les résistantes. Ces gènes de résistance peuvent ensuite passer à des bactéries dangereuses.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 12 ============================ */
{
  id: 'c12', partie: 3, num: 12, emoji: '🔬',
  titre: 'Les biotechnologies',
  sousTitre: 'PCR, insuline recombinante, CRISPR, vaccins ARNm, séquençage',
  duree: '25 min',
  contenu: `
<p>Comprendre l'ADN, c'est bien. Savoir le lire, le copier et le modifier, c'est ce qui a révolutionné la médecine depuis 50 ans. Voici les outils principaux, expliqués simplement.</p>

<h3>1. La PCR : photocopier l'ADN par milliards</h3>
<p>La <strong>PCR</strong> (réaction de polymérisation en chaîne) permet de multiplier un petit morceau d'ADN précis, jusqu'à en avoir des milliards de copies en 1 à 2 heures. On répète un cycle de 3 températures :</p>
<ol>
  <li><strong>95 °C</strong> : la chaleur sépare les deux brins d'ADN (on casse les liaisons hydrogène).</li>
  <li><strong>~55-60 °C</strong> : de courtes séquences de départ, les <strong>amorces</strong>, conçues pour reconnaître uniquement la zone recherchée, s'accrochent à leurs séquences complémentaires.</li>
  <li><strong>72 °C</strong> : une ADN polymérase recopie chaque brin à partir des amorces.</li>
</ol>
<p>À chaque cycle, le nombre de copies <strong>double</strong> : après 30 cycles, 2³⁰ ≈ 1 milliard de copies.</p>
<p>L'astuce géniale : l'enzyme utilisée vient d'une bactérie des sources chaudes (<em>Thermus aquaticus</em>), donc elle résiste aux 95 °C sans être dénaturée (chapitre 7 !).</p>
<div class="box vie"><span class="box-title">🌍 Usages</span>Tests Covid PCR (après une étape qui convertit l'ARN du virus en ADN), tests de paternité, police scientifique, diagnostic de maladies génétiques, détection d'OGM ou de fraudes alimentaires (du cheval dans des lasagnes « pur bœuf »).</div>

<figure data-schema="pcr"></figure>

<h3>2. L'ADN recombinant : faire fabriquer des protéines humaines</h3>
<p>Puisque le code génétique est universel (chapitre 10), une bactérie peut lire un gène humain. Le principe :</p>
<ol>
  <li>On isole le gène de la protéine voulue (par exemple l'insuline humaine).</li>
  <li>On l'insère dans un petit anneau d'ADN bactérien, un <strong>plasmide</strong>, à l'aide d'enzymes qui coupent et recollent l'ADN (les « ciseaux » et la « colle » moléculaires).</li>
  <li>On fait entrer le plasmide dans des bactéries (ou des levures).</li>
  <li>Les bactéries se multiplient dans de grandes cuves et produisent la protéine humaine en quantité.</li>
</ol>
<p>Avant 1982, l'<a data-mol="insuline">insuline</a> des diabétiques était extraite de pancréas de porcs et de bœufs. Aujourd'hui, elle est produite ainsi, comme l'hormone de croissance, des facteurs de coagulation pour les hémophiles, et de nombreux médicaments biologiques (anticorps thérapeutiques). La présure utilisée pour faire la plupart des fromages est aussi souvent produite de cette façon.</p>

<h3>3. CRISPR-Cas9 : les ciseaux génétiques programmables</h3>
<p>CRISPR est à l'origine un système immunitaire de bactéries contre les virus. Les chercheuses Emmanuelle Charpentier et Jennifer Doudna (prix Nobel 2020) l'ont transformé en outil.</p>
<ul>
  <li>La protéine <strong>Cas9</strong> est une paire de ciseaux qui coupe l'ADN.</li>
  <li>Elle est guidée par un petit <strong>ARN guide</strong>, qu'on programme pour reconnaître par complémentarité une séquence précise de 20 lettres parmi les milliards du génome.</li>
  <li>Une fois l'ADN coupé, la cellule répare la coupure : soit grossièrement (ce qui casse le gène), soit en recopiant un modèle qu'on lui fournit (ce qui permet de corriger ou modifier le gène).</li>
</ul>
<p>Applications : recherche (comprendre à quoi sert un gène en l'éteignant), agriculture, et en médecine. Depuis fin 2023, un premier traitement basé sur CRISPR est autorisé contre la drépanocytose et la bêta-thalassémie : on modifie les cellules souches du sang du patient pour réactiver la production d'une hémoglobine fœtale, puis on les lui réinjecte.</p>
<div class="box attention"><span class="box-title">⚖️ Questions éthiques</span>Modifier les cellules d'un patient (thérapie somatique) ne concerne que lui. Modifier un embryon (modification germinale) changerait l'ADN de ses descendants : c'est interdit dans la plupart des pays. En 2018, un chercheur chinois a créé les premiers bébés génétiquement modifiés et a été condamné à de la prison.</div>

<figure data-schema="crispr"></figure>

<h3>4. Les vaccins à ARN messager</h3>
<p>Plutôt que d'injecter le virus (atténué ou inactivé) ou une de ses protéines, on injecte l'<strong>ARNm</strong> qui code une protéine du virus (pour le Covid : la protéine Spike). Cet ARNm est protégé dans de minuscules bulles de lipides (nanoparticules lipidiques) qui fusionnent avec la membrane des cellules (chapitre 6).</p>
<p>Les ribosomes traduisent l'ARNm, la protéine est exposée, et le système immunitaire apprend à la reconnaître (chapitre 18). L'ARNm est dégradé en quelques jours. Il ne pénètre pas dans le noyau et ne peut pas s'intégrer à l'ADN (il n'a pas l'enzyme pour ça). Avantage majeur : on peut concevoir un nouveau vaccin en quelques jours, il suffit de changer la séquence. Les travaux de Katalin Karikó et Drew Weissman sur ces ARNm ont été récompensés par le Nobel 2023.</p>

<h3>5. Le séquençage : lire le génome</h3>
<p>Le premier génome humain complet a demandé 13 ans et environ 3 milliards de dollars (projet terminé en 2003). Aujourd'hui, on séquence un génome en un jour, pour quelques centaines d'euros. Cela permet :</p>
<ul>
  <li>de diagnostiquer des maladies rares chez des enfants en quelques semaines au lieu de plusieurs années ;</li>
  <li>d'analyser les mutations d'une tumeur pour choisir un traitement ciblé ;</li>
  <li>de suivre l'apparition de nouveaux variants de virus ;</li>
  <li>d'adapter certains médicaments à ton profil génétique (pharmacogénétique) : certaines personnes transforment par exemple trop vite ou trop lentement la codéine.</li>
</ul>

<h3>6. Les OGM</h3>
<p>Un <strong>organisme génétiquement modifié</strong> a reçu un gène d'une autre espèce ou une modification ciblée. Exemples : maïs produisant une protéine insecticide (Bt), riz enrichi en précurseur de vitamine A (« riz doré »), et toutes les bactéries productrices de médicaments. Les débats portent surtout sur l'environnement, l'agriculture et l'économie (brevets, dépendance des agriculteurs), plus que sur la toxicité directe des aliments autorisés, qui est évaluée au cas par cas.</p>
`,
  cartes: [
    { q: "Principe de la PCR ?", r: "Cycles de 3 températures (95 °C : séparation des brins ; ~55 °C : fixation des amorces ; 72 °C : copie). Le nombre de copies double à chaque cycle." },
    { q: "Pourquoi l'enzyme de la PCR vient-elle d'une bactérie des sources chaudes ?", r: "Elle résiste aux 95 °C répétés sans être dénaturée." },
    { q: "Comment produit-on l'insuline humaine aujourd'hui ?", r: "On insère le gène humain dans un plasmide, que l'on fait entrer dans des bactéries ou des levures. Celles-ci la fabriquent, car le code génétique est universel." },
    { q: "Comment fonctionne CRISPR-Cas9 ?", r: "Un ARN guide programmé reconnaît une séquence précise d'ADN. La protéine Cas9 coupe à cet endroit, puis la cellule répare (en cassant ou en corrigeant le gène)." },
    { q: "Comment fonctionne un vaccin à ARNm ?", r: "Un ARNm, protégé dans des nanoparticules lipidiques, est traduit par nos ribosomes en une protéine du virus. Le système immunitaire apprend à la reconnaître. L'ARNm est dégradé en quelques jours." },
    { q: "L'ARNm d'un vaccin peut-il modifier notre ADN ?", r: "Non : il ne pénètre pas dans le noyau, ne possède pas d'enzyme pour s'intégrer à l'ADN, et il est dégradé en quelques jours." },
    { q: "Thérapie génique somatique vs germinale ?", r: "Somatique : modifie les cellules d'un patient, sans transmission. Germinale : modifie un embryon ou des gamètes, transmis aux descendants (interdite dans la plupart des pays)." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Au départ d'une PCR, il y a 10 molécules d'ADN cible. Combien y en a-t-il après 10 cycles ? Après 20 ? Pourquoi un test PCR est-il capable de détecter un virus présent en toute petite quantité ?</p>",
      reponse: "<ul><li>Le nombre double à chaque cycle : 10 × 2¹⁰ = 10 × 1 024 ≈ <b>10 000</b> après 10 cycles ; 10 × 2²⁰ ≈ <b>10 millions</b> après 20 cycles.</li><li>Cette croissance exponentielle permet de partir de quelques copies et d'arriver à une quantité détectable (en général par fluorescence).</li><li>Les amorces étant spécifiques d'une séquence du virus, seul l'ADN cible est amplifié : le test est à la fois sensible et spécifique.</li><li>Revers : une infime contamination du labo peut aussi être amplifiée, d'où des précautions très strictes.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Pourquoi peut-on demander à une bactérie de fabriquer de l'insuline humaine, mais pas n'importe quelle protéine humaine ? Pense au trajet de l'insuline dans le chapitre 5, et aux retouches qu'elle subit.</p>",
      indice: "Les bactéries n'ont ni réticulum, ni Golgi, ni épissage.",
      reponse: "<ul><li>Grâce au code universel, une bactérie peut traduire la séquence d'un gène humain.</li><li>Mais elle ne possède ni noyau (donc pas d'épissage : il faut lui donner une version du gène <b>sans introns</b>), ni réticulum, ni Golgi. Elle ne sait donc pas faire certaines retouches : ajouter des sucres, découper, assembler plusieurs chaînes correctement.</li><li>Pour l'insuline, on contourne le problème : on fait produire les chaînes, puis on les assemble et on les retouche chimiquement ou enzymatiquement. Ou on utilise des levures (eucaryotes).</li><li>Pour les protéines plus complexes (beaucoup d'anticorps thérapeutiques), on utilise des cellules de mammifères en culture, plus coûteuses mais capables de faire toutes les retouches.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>Imagine qu'on puisse, avec CRISPR, corriger chez un embryon une mutation responsable d'une maladie grave. Donne deux arguments pour, et deux arguments contre (scientifiques et éthiques). Quelle est ta position, et pourquoi ?</p>",
      reponse: "<p>Il n'y a pas de « bonne » réponse unique. Voici des éléments pour nourrir ta réflexion :</p><ul><li><b>Pour</b> : éviter une souffrance grave à l'enfant ; éviter la transmission de la maladie à toute sa descendance.</li><li><b>Contre (scientifique)</b> : risque de coupures « hors cible » ailleurs dans le génome ; risque de « mosaïcisme » (toutes les cellules ne sont pas corrigées) ; effets inconnus à long terme ; et des alternatives existent souvent déjà (diagnostic préimplantatoire lors d'une FIV pour choisir un embryon non atteint).</li><li><b>Contre (éthique)</b> : l'enfant et ses descendants ne peuvent pas consentir ; la frontière entre « soigner » et « améliorer » (taille, intelligence…) est floue ; risque d'inégalités entre ceux qui pourraient se le payer et les autres.</li><li>Une bonne position argumentée distingue souvent la thérapie <b>somatique</b> (largement acceptée) et la modification <b>germinale</b> (beaucoup plus controversée).</li></ul>" }
  ]
}
);
