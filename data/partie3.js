window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push(

/* ============================ CHAPITRE 9 ============================ */
{
  id: 'c9', partie: 3, num: 9, emoji: '🧬',
  titre: 'ADN, gènes et chromosomes',
  sousTitre: "Le livre d'instructions de chaque cellule",
  duree: '40 min',
  contenu: `
<p>Chacune de tes cellules (ou presque) contient la totalité des instructions pour fabriquer un être humain entier. Ces instructions sont écrites dans une molécule : l'<strong>ADN</strong> (acide désoxyribonucléique).</p>

<h3>1. La structure de l'ADN : une échelle torsadée</h3>
<p>L'ADN est une <strong>double hélice</strong> : deux longs brins enroulés l'un autour de l'autre, comme une échelle tordue en spirale.</p>
<ul>
  <li>Les <strong>montants</strong> de l'échelle sont faits d'une alternance sucre (désoxyribose) - phosphate, reliés par des liaisons covalentes solides.</li>
  <li>Les <strong>barreaux</strong> sont des paires de <strong>bases</strong>, reliées par des liaisons hydrogène. Il y a 4 bases : <strong>A</strong> (adénine), <strong>T</strong> (thymine), <strong>G</strong> (guanine), <strong>C</strong> (cytosine).</li>
</ul>
<p>Règle d'or : <strong>A s'associe toujours avec T</strong> (2 liaisons hydrogène), et <strong>G toujours avec C</strong> (3 liaisons hydrogène). On dit que les brins sont <strong>complémentaires</strong> : si tu connais un brin, tu connais l'autre.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi A avec T et G avec C, et jamais A avec C ?</span><p>Deux raisons, de forme et de chimie. Les bases sont de deux tailles : A et G sont « grandes » (deux cycles), T et C sont « petites » (un cycle). Pour que les barreaux de l'échelle aient tous la même longueur (environ 2 nm entre les montants), il faut toujours associer une grande et une petite. Deux grandes ne tiendraient pas, deux petites seraient trop loin pour s'accrocher.</p>
<p>Ensuite, parmi les paires grande-petite, seules A–T et G–C placent leurs atomes en vis-à-vis parfait : un H porté par un N (δ+) face à un O ou un N (δ–) de l'autre base, aux bons endroits, pour former 2 ou 3 liaisons hydrogène (chapitre 2). Une paire A–C mettrait deux H face à face, ou deux atomes δ– qui se repoussent. C'est comme deux pièces de puzzle : la forme ET les ergots doivent correspondre.</p></div>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi des liaisons faibles pour les barreaux, et des liaisons fortes pour les montants ?</span><p>C'est exactement ce qu'il faut. Les montants sucre-phosphate, liés de façon covalente, gardent l'ordre des lettres intact : le texte ne doit pas se défaire. Les barreaux, tenus par de simples liaisons hydrogène, peuvent s'ouvrir comme une fermeture éclair, localement et sans rien casser, chaque fois qu'il faut lire ou copier un gène, puis se refermer. Une seule liaison H est fragile, mais des millions à la suite rendent la double hélice très stable. Les phosphates, chargés négativement, sont tournés vers l'extérieur, dans l'eau ; les bases, plutôt hydrophobes, sont empilées à l'abri au centre, ce qui stabilise encore la structure.</p></div>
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
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi si peu d'ADN « utile » ?</span><p>Une bonne partie de notre génome est faite de copies de « gènes sauteurs » (transposons), des séquences capables de se recopier ailleurs dans le génome, et de restes de virus anciens qui se sont intégrés chez nos ancêtres. Comme la plupart de ces insertions ne gênent pas, la sélection naturelle ne les élimine pas : elles s'accumulent. Mais « non codant » ne veut pas dire inutile : les interrupteurs qui disent quand et où allumer chaque gène sont là, et beaucoup de différences entre les espèces (et entre les individus) viennent de ces réglages plutôt que des gènes eux-mêmes.</p></div>

<h3>3. Qu'est-ce qu'un gène ?</h3>
<p>Un <strong>gène</strong> est un segment d'ADN qui contient la recette d'un produit, le plus souvent d'une <strong>protéine</strong>. L'ordre des bases du gène détermine l'ordre des acides aminés de la protéine (chapitre 10).</p>
<p>Un même gène peut exister en plusieurs versions légèrement différentes dans la population : ce sont des <strong>allèles</strong>. Par exemple, le gène du groupe sanguin existe en allèles A, B et O. Comme tu as deux exemplaires de chaque gène (un par parent), tu peux avoir deux allèles identiques ou différents.</p>

<h3>4. Comment ranger 2 mètres dans 6 micromètres ?</h3>
<p>L'ADN s'enroule autour de bobines de protéines appelées <strong>histones</strong> (comme du fil autour de bobines), formant un « collier de perles » appelé <strong>chromatine</strong>. Pourquoi l'ADN colle-t-il si bien aux histones ? Il est chargé négativement (ses phosphates), et les histones sont riches en acides aminés chargés positivement (lysine, arginine) : ils s'attirent comme les pôles d'un aimant. Ce collier se replie encore sur lui-même plusieurs fois.</p>
<ul>
  <li>Les zones peu compactées sont accessibles : leurs gènes peuvent être lus.</li>
  <li>Les zones très compactées sont « fermées » : leurs gènes sont silencieux.</li>
</ul>
<p>Pourquoi ? L'ARN polymérase et les protéines qui lisent l'ADN sont de grosses machines : pour se fixer sur un gène, elles ont besoin que le fil soit dégagé. Dans une zone très tassée, elles n'ont tout simplement pas accès. Et le compactage est réglable : en accrochant des petits groupes (acétyle) sur les lysines des histones, la cellule neutralise leurs charges +, l'ADN colle moins et se desserre ; en les retirant, il se resserre.</p>
<p>Juste avant la division cellulaire, l'ADN se compacte au maximum pour former les <strong>chromosomes</strong> en forme de X qu'on voit au microscope. Pourquoi en X ? Parce que l'ADN vient d'être copié : chaque chromosome est alors fait de deux copies identiques (les chromatides sœurs), encore attachées en un point. Ce compactage évite que les 2 mètres de fil s'emmêlent et se cassent quand la cellule les répartit entre ses deux filles : il est bien plus facile de déplacer 46 petits paquets que des pelotes de fil.</p>

<figure data-schema="compaction"></figure>

<h3>5. Les chromosomes</h3>
<p>Ton ADN est découpé en <strong>46 chromosomes</strong>, rangés en <strong>23 paires</strong> : 22 paires d'« autosomes » (numérotées de 1 à 22, du plus grand au plus petit) et 1 paire de <strong>chromosomes sexuels</strong> (XX en général chez la femme, XY chez l'homme). Le chromosome Y porte notamment le gène <em>SRY</em> qui déclenche le développement des testicules.</p>
<p>Une anomalie du nombre de chromosomes a souvent de grandes conséquences. La <strong>trisomie 21</strong>, par exemple, correspond à 3 exemplaires du chromosome 21 au lieu de 2 : tous les gènes de ce chromosome sont « surdosés ».</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi un chromosome de trop pose-t-il problème, alors que les gènes sont normaux ?</span><p>Parce que la cellule fonctionne sur des <strong>équilibres</strong>. Beaucoup de protéines travaillent en équipes avec des proportions précises (une de ce type pour deux de l'autre, par exemple). Avec 3 copies d'un chromosome, environ 1,5 fois plus de protéines sont fabriquées pour des centaines de gènes, et ces équilibres sont faussés partout dans le corps. Le chromosome 21 est l'un des plus petits (environ 200 à 300 gènes) : c'est pour ça qu'une trisomie 21 est compatible avec la vie, alors que la plupart des trisomies de grands chromosomes ne le sont pas.</p></div>

<h3>6. La copie de l'ADN : la réplication</h3>
<p>Avant chaque division, la cellule doit copier ses 6,4 milliards de lettres. Des enzymes ouvrent la double hélice comme une fermeture éclair. L'<strong>ADN polymérase</strong> lit chaque brin et assemble en face le brin complémentaire (A en face de T, G en face de C). Chaque nouvelle molécule contient donc un brin ancien et un brin neuf (réplication <strong>semi-conservative</strong>).</p>
<p>La précision est vertigineuse : après relecture et correction, il reste environ <strong>1 erreur pour 1 milliard</strong> de lettres copiées.</p>
<div class="box pourquoi"><span class="box-title">🤔 Comment une enzyme peut-elle être si précise ?</span><p>Trois filtres successifs. D'abord la <strong>forme</strong> : la poche de la polymérase n'accepte qu'une paire de la bonne géométrie (grande + petite, bien appariée), une mauvaise paire n'y rentre pas bien. Il reste quand même environ 1 erreur pour 100 000. Ensuite la <strong>relecture</strong> : si une mauvaise base est ajoutée, l'extrémité du nouveau brin est mal accrochée ; la polymérase le « sent », recule d'un cran, coupe la mauvaise lettre et recommence (environ 100 fois moins d'erreurs). Enfin, après la copie, des <strong>systèmes de réparation</strong> parcourent l'ADN, repèrent les mésappariements et les corrigent sur le brin neuf (ils savent lequel est neuf car l'ancien porte des marques chimiques). Ces trois filtres multipliés aboutissent à environ 1 erreur par milliard.</p></div>

<h3>7. L'épigénétique : des « post-it » sur l'ADN</h3>
<p>Toutes tes cellules ont le même ADN. Alors pourquoi un neurone est-il si différent d'une cellule de peau ? Parce qu'elles n'utilisent pas les mêmes gènes. Des marques chimiques posées sur l'ADN (méthylation) ou sur les histones indiquent quels gènes lire ou ignorer, sans changer la séquence. C'est l'<strong>épigénétique</strong>, comme des post-it et des pages cornées dans un même livre de recettes. Ces marques sont influencées par l'environnement (alimentation, tabac, stress) et certaines se transmettent lors des divisions cellulaires.</p>
<div class="box pourquoi"><span class="box-title">🤔 Comment une petite marque chimique peut-elle éteindre un gène ?</span><p>La méthylation consiste à accrocher un petit groupe –CH₃ sur des C de l'ADN, surtout dans les interrupteurs des gènes. Ce groupe dépasse dans le sillon de la double hélice : il empêche certains facteurs de transcription de se fixer, et il attire des protéines qui recrutent des enzymes compactant la chromatine. Le gène se retrouve enfoui, illisible. Et pourquoi les marques se transmettent-elles lors des divisions ? Après la réplication, le brin ancien est méthylé et le brin neuf pas encore : une enzyme repère ces sites « à moitié marqués » et recopie la marque sur le brin neuf. Une cellule de peau donne ainsi des cellules de peau.</p></div>

<div class="box vie"><span class="box-title">🌍 Dans la vraie vie</span>
<ul>
<li><strong>Les tests ADN de police scientifique</strong> comparent des régions très variables entre individus (des répétitions de courtes séquences). Une goutte de sang, de salive ou une racine de cheveu suffisent.</li>
<li><strong>Les vrais jumeaux</strong> ont le même ADN, mais leurs marques épigénétiques divergent avec l'âge : ils ne développent pas forcément les mêmes maladies.</li>
<li><strong>Extraire de l'ADN chez soi</strong> : fraise écrasée + liquide vaisselle (dissout les membranes) + sel (ses ions Na⁺ neutralisent les charges – des phosphates, si bien que les brins d'ADN ne se repoussent plus et peuvent s'agréger) + alcool très froid versé doucement (l'ADN, très soluble dans l'eau grâce à ses charges, ne l'est pas dans l'alcool : il précipite à l'interface). Des filaments blancs apparaissent : c'est de l'ADN (des millions de brins agglomérés).</li>
</ul></div>
`,
  cartes: [
    { q: "Quelles sont les règles d'appariement des bases de l'ADN ?", r: "A avec T (2 liaisons H), G avec C (3 liaisons H). Toujours une grande base (A, G) avec une petite (T, C), dont les atomes δ+ et δ– se font face exactement." },
    { q: "Pourquoi la complémentarité des brins d'ADN est-elle essentielle ?", r: "Chaque brin sert de modèle pour recopier l'autre (réplication) et pour réparer une erreur sur un brin grâce à l'information de l'autre." },
    { q: "Combien de gènes codant des protéines chez l'humain ? Quelle part de l'ADN ?", r: "Environ 20 000, soit seulement 1 à 2 % de l'ADN. Le reste : interrupteurs de régulation, gènes d'ARN, structures, et beaucoup de copies de transposons et de restes de virus anciens." },
    { q: "Qu'est-ce qu'un allèle ?", r: "Une version d'un même gène, qui diffère par quelques lettres (ex : allèles A, B, O du groupe sanguin). On en a deux par gène, un de chaque parent." },
    { q: "Comment l'ADN est-il compacté dans le noyau ?", r: "L'ADN (–) s'enroule autour des histones (+) pour former la chromatine, qui se replie encore. Compacté au maximum avant la division, il forme les chromosomes." },
    { q: "Combien de chromosomes dans une cellule humaine ?", r: "46, soit 23 paires : 22 paires d'autosomes + 1 paire sexuelle (XX ou XY)." },
    { q: "Qu'est-ce que la réplication semi-conservative ?", r: "Chaque nouvelle molécule d'ADN contient un brin ancien (qui a servi de modèle) et un brin nouvellement synthétisé." },
    { q: "Qu'est-ce que l'épigénétique ?", r: "Des marques chimiques sur l'ADN (méthylation) ou les histones qui activent ou éteignent des gènes sans changer leur séquence, en rendant l'ADN plus ou moins accessible." },
    { q: "Pourquoi A ne s'apparie-t-il jamais avec C ?", r: "Les atomes ne se font pas face correctement : pas de liaisons H possibles (voire des répulsions). Et A + G (deux grandes) ou T + C (deux petites) n'auraient pas la bonne largeur." },
    { q: "Pourquoi les barreaux de l'ADN sont-ils tenus par des liaisons faibles ?", r: "Pour pouvoir ouvrir la double hélice localement (lecture, copie) sans rien casser, puis la refermer. Les montants, covalents, gardent le texte intact." },
    { q: "Pourquoi une zone d'ADN compactée est-elle silencieuse ?", r: "Les machines qui lisent l'ADN (ARN polymérase, facteurs de transcription) n'y ont pas accès. Acétyler les histones neutralise leurs charges + et desserre l'ADN." },
    { q: "Comment l'ADN polymérase atteint-elle 1 erreur par milliard ?", r: "Trois filtres : la forme de sa poche (bonne paire seulement), la relecture (elle recule et corrige), puis les systèmes de réparation après la copie." },
    { q: "Pourquoi une trisomie est-elle grave alors que les gènes sont normaux ?", r: "Une copie en trop surdose des centaines de gènes (×1,5) et fausse les équilibres entre protéines qui travaillent ensemble. Le 21 est petit, donc la trisomie 21 reste compatible avec la vie." }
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
  duree: '40 min',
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
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi l'ARN est-il plus fragile que l'ADN ?</span><p>À cause de l'atome d'oxygène en plus sur son sucre : le groupe –OH du ribose, juste à côté de la liaison avec le phosphate, peut l'attaquer et couper la chaîne, surtout en milieu basique. Le désoxyribose de l'ADN n'a pas ce –OH (« désoxy » = sans oxygène) : sa chaîne est bien plus stable. Ajoutons que des enzymes qui détruisent l'ARN sont partout (y compris sur ta peau). L'ADN, qui doit durer toute la vie, est l'archive ; l'ARN est la feuille de brouillon.</p>
<p>Et pourquoi T dans l'ADN, U dans l'ARN ? Une base C peut perdre spontanément un groupement et se transformer… en U. Dans l'ADN, où U n'a rien à faire, tout U détecté est forcément une erreur et est réparé. Si l'ADN utilisait U, on ne pourrait pas distinguer un vrai U d'un C abîmé. Le T, c'est un U « marqué » d'un petit –CH₃ pour lever l'ambiguïté.</p></div>

<h3>2. La transcription : faire une photocopie du gène</h3>
<p>Dans le noyau, une enzyme, l'<strong>ARN polymérase</strong>, se fixe au début d'un gène (sur une région appelée <strong>promoteur</strong>). Elle ouvre localement la double hélice, lit un des deux brins et assemble un ARN complémentaire : en face d'un A elle place un U, en face d'un T un A, en face d'un G un C, et en face d'un C un G.</p>
<p>Comment sait-elle où commencer ? Le promoteur contient de courtes séquences reconnaissables (par exemple « TATA ») sur lesquelles se fixent d'abord des facteurs de transcription ; ce sont eux qui recrutent l'ARN polymérase, au bon endroit et dans le bon sens. Une séquence de fin indique où elle doit se détacher.</p>
<p>Chez les eucaryotes, cet ARN « brut » est ensuite <strong>retouché</strong> avant de sortir du noyau :</p>
<ul>
  <li>on ajoute une « coiffe » au début et une queue de A à la fin (protection et passeport de sortie) : les enzymes qui détruisent l'ARN l'attaquent souvent par les bouts, ces deux ajouts les bloquent, et le ribosome reconnaît la coiffe pour savoir où démarrer ;</li>
  <li>on coupe des morceaux non codants, les <strong>introns</strong>, et on recolle les morceaux utiles, les <strong>exons</strong>. C'est l'<strong>épissage</strong>.</li>
</ul>
<p>En recollant les exons de différentes façons (<strong>épissage alternatif</strong>), un même gène peut produire plusieurs protéines différentes. C'est une des raisons pour lesquelles 20 000 gènes suffisent à fabriquer bien plus de 20 000 protéines.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi des gènes en morceaux ?</span><p>Cela semble du gaspillage (certains introns font des dizaines de milliers de lettres), mais c'est une source de souplesse. Chaque exon correspond souvent à un « module » de la protéine (une poche, une zone d'accroche). En choisissant quels modules garder, une cellule du cerveau et une cellule du muscle peuvent tirer d'un même gène deux protéines adaptées à leur travail. Et au cours de l'évolution, des exons ont pu être échangés entre gènes, comme des briques Lego, pour créer de nouvelles protéines.</p></div>

<figure data-schema="transcription-traduction"></figure>

<h3>3. Le code génétique : un dictionnaire de 3 lettres</h3>
<p>Comment traduire une langue de 4 lettres (A, U, G, C) en une langue de 20 acides aminés ? Par mots de <strong>3 lettres</strong>, appelés <strong>codons</strong>. Avec 4 lettres, on peut faire 4 × 4 × 4 = <strong>64 codons</strong> possibles.</p>
<p>Pourquoi 3 lettres et pas 2 ? Avec 2 lettres, on n'aurait que 4 × 4 = 16 mots, pas assez pour 20 acides aminés. Trois lettres est le minimum qui suffit, avec même de la marge (d'où la redondance).</p>
<ul>
  <li><strong>AUG</strong> = méthionine, et c'est aussi le signal « <strong>START</strong> » : la traduction commence là.</li>
  <li><strong>UAA, UAG, UGA</strong> = signaux « <strong>STOP</strong> ».</li>
  <li>Les 61 autres codent les 20 acides aminés : la plupart des acides aminés ont donc <strong>plusieurs codons</strong> (le code est « redondant »). Par exemple GGU, GGC, GGA et GGG codent tous la glycine. Souvent, c'est la 3ᵉ lettre qui varie : une erreur sur cette lettre est donc souvent sans conséquence. Mieux encore, le code est organisé de façon à limiter les dégâts : des codons qui ne diffèrent que d'une lettre codent souvent des acides aminés aux propriétés voisines (deux hydrophobes, par exemple). Une erreur donne alors un acide aminé « ressemblant », qui perturbe peu la protéine.</li>
</ul>
<p>Fait remarquable : ce code est <strong>quasi universel</strong>. Le même codon donne le même acide aminé chez la bactérie, le chêne, la méduse et toi. C'est l'une des preuves les plus fortes que tous les êtres vivants ont un ancêtre commun. Et c'est ce qui permet de faire fabriquer de l'insuline humaine par des bactéries (chapitre 12).</p>

<h3>4. La traduction : le ribosome à l'œuvre</h3>
<p>Dans le cytoplasme, le <strong>ribosome</strong> s'accroche à l'ARN messager et le lit, codon par codon, comme une tête de lecture sur une bande.</p>
<p>Les acides aminés sont apportés par des adaptateurs : les <strong>ARN de transfert</strong> (ARNt). Chaque ARNt porte un acide aminé précis d'un côté, et de l'autre un <strong>anticodon</strong> (3 bases) qui reconnaît par complémentarité le codon correspondant.</p>
<div class="box pourquoi"><span class="box-title">🤔 Qui est le vrai « traducteur » ?</span><p>Ni le ribosome ni l'ARNt ne connaissent le code : le ribosome se contente de vérifier que l'anticodon s'apparie bien au codon. La véritable traduction a lieu avant, quand des enzymes spécialisées (une par acide aminé) accrochent le bon acide aminé sur le bon ARNt : chacune reconnaît à la fois « son » acide aminé et la forme de « ses » ARNt, et vérifie son travail. Ce sont elles, les dictionnaires vivants. Si l'une d'elles se trompe, le ribosome insère l'erreur sans broncher.</p></div>
<ol>
  <li>Le ribosome démarre au codon AUG.</li>
  <li>L'ARNt dont l'anticodon correspond au codon suivant vient se placer.</li>
  <li>Le ribosome relie le nouvel acide aminé à la chaîne en construction (liaison peptidique).</li>
  <li>Il avance de 3 lettres et recommence.</li>
  <li>Au codon STOP, la protéine est libérée. Elle se replie (chapitre 4), parfois aidée par des protéines « chaperonnes ».</li>
</ol>
<p>Un ribosome ajoute environ 5 à 20 acides aminés par seconde. Fait étonnant : la liaison peptidique y est formée non pas par une protéine, mais par l'<strong>ARN</strong> du ribosome lui-même, qui joue le rôle d'enzyme. C'est l'un des indices que la vie a pu commencer par un « monde à ARN », une molécule capable à la fois de porter de l'information (comme l'ADN) et de catalyser des réactions (comme les protéines). Plusieurs ribosomes lisent le même ARN en même temps, à la queue leu leu.</p>
<div class="schema">ARNm :   5'- AUG  GCA  UUU  GGA  UAA -3'
          ↓    ↓    ↓    ↓    ↓
Protéine:  Met - Ala - Phe - Gly  STOP</div>

<figure data-schema="ribosome"></figure>

<h3>5. Allumer et éteindre les gènes</h3>
<p>La cellule ne fabrique pas toutes ses protéines en même temps. Des protéines appelées <strong>facteurs de transcription</strong> se fixent sur l'ADN près des gènes et favorisent (ou bloquent) le travail de l'ARN polymérase. Elles répondent à des signaux : hormones, stress, nutriments, lumière… C'est ainsi que les hormones stéroïdes (cortisol, œstrogènes) agissent : elles entrent dans la cellule, s'accrochent à un récepteur qui est lui-même un facteur de transcription, et modifient la lecture de certains gènes. C'est aussi le mode d'action de la <a data-mol="cortisone">cortisone</a>.</p>
<p>Pourquoi ces hormones peuvent-elles entrer, contrairement à l'insuline ? Ce sont des lipides dérivés du cholestérol, petits et peu polaires : elles traversent la membrane comme l'O₂ (chapitre 6). Les hormones protéiques, grosses et chargées, doivent rester dehors et agir par un récepteur de surface (chapitre 13). C'est aussi pour ça que les effets des stéroïdes sont plus lents (des heures) : il faut le temps de fabriquer de nouvelles protéines.</p>

<div class="box vie"><span class="box-title">🌍 Dans la vraie vie</span>
<ul>
<li><strong>Les vaccins à ARN messager</strong> (Covid-19) : on injecte un ARNm qui code une protéine du virus. Tes ribosomes le traduisent, fabriquent cette protéine, et ton système immunitaire apprend à la reconnaître. L'ARNm ne peut pas entrer dans le noyau pour modifier ton ADN, et il est détruit en quelques jours. Ses U sont remplacés par une variante (la pseudo-uridine) : sans cette astuce, les cellules reconnaîtraient cet ARN comme viral et le détruiraient avant qu'il soit traduit.</li>
<li><strong>Certains antibiotiques</strong> (tétracyclines, macrolides comme l'azithromycine) bloquent les ribosomes bactériens, qui diffèrent assez des nôtres.</li>
<li><strong>Le champignon amanite phalloïde</strong>, l'un des plus mortels, contient de l'amanitine, qui bloque l'ARN polymérase. Le foie ne peut plus produire ses protéines et finit par être détruit.</li>
</ul></div>
`,
  cartes: [
    { q: "Quel est le « dogme central » de la biologie moléculaire ?", r: "ADN → (transcription, noyau) → ARN messager → (traduction, ribosome) → protéine. L'ADN reste à l'abri ; on en sort des copies jetables." },
    { q: "Trois différences entre ARN et ADN ?", r: "L'ARN a un seul brin, le sucre ribose (avec un –OH de plus, qui le rend fragile), et la base U à la place de T. Il vit de quelques minutes à quelques heures." },
    { q: "Qu'est-ce que la transcription ?", r: "La copie d'un gène en ARN messager par l'ARN polymérase, dans le noyau. Des facteurs de transcription fixés sur le promoteur lui indiquent où commencer." },
    { q: "Qu'est-ce que l'épissage ?", r: "Retirer les introns de l'ARN et recoller les exons. L'épissage alternatif combine les exons (modules) de différentes façons : un gène peut produire plusieurs protéines." },
    { q: "Qu'est-ce qu'un codon ? Combien en existe-t-il ?", r: "Un mot de 3 bases sur l'ARNm qui code un acide aminé (ou STOP). Il en existe 4³ = 64. Avec 2 lettres, 16 mots ne suffiraient pas pour 20 acides aminés." },
    { q: "Codon START et codons STOP ?", r: "START : AUG (méthionine). STOP : UAA, UAG, UGA (aucun ARNt ne les reconnaît ; une protéine de libération décroche la chaîne)." },
    { q: "Pourquoi dit-on que le code génétique est redondant ?", r: "Plusieurs codons codent le même acide aminé (61 codons pour 20). Une erreur sur la 3ᵉ lettre est souvent sans effet, et des codons voisins codent souvent des acides aminés ressemblants." },
    { q: "Pourquoi l'universalité du code génétique est-elle importante ?", r: "C'est une preuve d'un ancêtre commun à tous les êtres vivants, et cela permet de faire produire des protéines humaines par des bactéries." },
    { q: "Rôle des ARN de transfert ?", r: "Apporter le bon acide aminé au ribosome, en reconnaissant le codon grâce à leur anticodon complémentaire. Ce sont des enzymes spécialisées qui les chargent du bon acide aminé." },
    { q: "Pourquoi l'ARN est-il moins stable que l'ADN ?", r: "Le –OH supplémentaire de son ribose peut attaquer sa propre chaîne et la couper. Le désoxyribose de l'ADN n'en a pas. En plus, des enzymes qui détruisent l'ARN sont partout." },
    { q: "Pourquoi l'ADN utilise-t-il T et non U ?", r: "Un C abîmé se transforme spontanément en U. Dans l'ADN, tout U est donc une erreur facile à repérer et réparer ; T (un U marqué d'un CH₃) lève l'ambiguïté." },
    { q: "Pourquoi les hormones stéroïdes agissent-elles dans le noyau ?", r: "Petites et peu polaires (dérivées du cholestérol), elles traversent la membrane, se fixent sur un récepteur qui est un facteur de transcription et modifient la lecture de gènes (effet lent : heures)." },
    { q: "À quoi servent la coiffe et la queue poly-A de l'ARNm ?", r: "Protéger ses extrémités contre les enzymes qui le dégradent, permettre sa sortie du noyau, et indiquer au ribosome où démarrer." }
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
  duree: '45 min',
  contenu: `
<h3>1. Les mutations : les « fautes de frappe » de l'ADN</h3>
<p>Une <strong>mutation</strong> est un changement dans la séquence de l'ADN. Elle peut venir :</p>
<ul>
  <li>d'<strong>erreurs de copie</strong> lors de la réplication (spontanées, inévitables) ;</li>
  <li>d'agents <strong>mutagènes</strong> : rayons UV (soleil), rayons X, certaines substances chimiques (goudrons de la fumée de tabac, aflatoxines de moisissures, certains composés de la viande très grillée).</li>
</ul>
<p>Les UV, par exemple, peuvent souder entre elles deux bases T voisines sur un même brin, ce qui déforme l'ADN. Si la réparation échoue, une erreur s'installe : c'est l'une des causes principales des cancers de la peau.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi les UV abîment-ils l'ADN, et pas la lumière visible ?</span><p>Les bases de l'ADN, avec leurs cycles d'atomes, absorbent précisément la lumière ultraviolette (vers 260 nm), alors qu'elles laissent passer la lumière visible. Un photon UV porte assez d'énergie pour exciter les électrons d'une base : ils deviennent capables de former de nouvelles liaisons covalentes avec la base voisine. Deux T voisins se soudent alors (on parle de dimère), formant une bosse qui déforme l'hélice. Quand la polymérase arrive sur cette bosse, elle ne sait pas quoi copier et se trompe souvent.</p>
<p>Et comment les tabacs ou les viandes grillées agissent-ils ? Leurs molécules mutagènes sont souvent plates : elles se glissent entre les barreaux de l'échelle, ou sont transformées par le foie en molécules très réactives qui s'accrochent aux bases. Dans les deux cas, la copie devient erronée.</p></div>
<p>Il faut distinguer deux types de mutations :</p>
<ul>
  <li><strong>Somatiques</strong> : dans une cellule du corps (peau, poumon…). Elles ne concernent que les descendantes de cette cellule et ne se transmettent pas aux enfants. Elles peuvent provoquer des cancers.</li>
  <li><strong>Germinales</strong> : dans un ovule ou un spermatozoïde. Elles se transmettent à l'enfant, et se retrouvent dans toutes ses cellules.</li>
</ul>
<p>La plupart des mutations sont neutres, certaines sont nuisibles, et très rarement une mutation est avantageuse dans un environnement donné.</p>
<p>Pourquoi si rarement utiles ? Une protéine est le résultat de millions d'années de sélection : elle fonctionne déjà bien. Changer une pièce au hasard dans une machine qui marche a beaucoup plus de chances de l'abîmer que de l'améliorer. Mais si l'environnement change (un nouvel antibiotique, un nouveau climat), une mutation autrefois inutile peut devenir précieuse.</p>

<h3>2. La reproduction sexuée : un grand mélange</h3>
<p>Pour fabriquer les ovules et les spermatozoïdes (les <strong>gamètes</strong>), une division spéciale, la <strong>méiose</strong>, fait passer les cellules de 46 à <strong>23 chromosomes</strong> (un seul exemplaire de chaque paire). À la fécondation, 23 + 23 = 46 : l'enfant reçoit la moitié de ses chromosomes de chaque parent.</p>
<p>Pourquoi faut-il diviser par deux ? Si chaque gamète gardait 46 chromosomes, l'enfant en aurait 92, ses enfants 184… Le nombre doublerait à chaque génération. La méiose garantit que le nombre reste stable.</p>
<p>Deux mécanismes garantissent que chaque gamète est unique :</p>
<ul>
  <li><strong>Le brassage des chromosomes</strong> : pour chaque paire, c'est le hasard qui décide si le gamète reçoit la version venue du grand-père ou celle de la grand-mère. Avec 23 paires : 2²³ ≈ 8 millions de combinaisons possibles.</li>
  <li><strong>Le crossing-over</strong> : avant de se séparer, les chromosomes d'une même paire échangent des morceaux. Chaque chromosome transmis est un patchwork inédit.</li>
</ul>
<p>Résultat : à part les vrais jumeaux, deux enfants des mêmes parents ne sont jamais génétiquement identiques.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi la reproduction sexuée, si compliquée, a-t-elle tant de succès ?</span><p>C'est une énigme classique : une femelle qui se clonerait transmettrait 100 % de ses gènes, au lieu de 50 %, et n'aurait pas besoin de trouver un partenaire. L'explication principale : la diversité. Les microbes et parasites évoluent sans cesse pour attaquer leurs hôtes ; une population de clones identiques est une cible unique, qu'un seul parasite bien adapté peut décimer. En brassant les gènes à chaque génération, les enfants sont tous différents, et certains résisteront. Le brassage permet aussi de réunir dans un même individu des mutations favorables apparues chez des individus différents, et de se débarrasser plus facilement des mutations nuisibles.</p></div>

<figure data-schema="crossing-over"></figure>

<h3>3. Dominant, récessif : les règles de l'hérédité</h3>
<p>Pour chaque gène, tu as deux allèles (un par parent). Quand ils sont différents :</p>
<ul>
  <li>un allèle <strong>dominant</strong> s'exprime même en un seul exemplaire ;</li>
  <li>un allèle <strong>récessif</strong> ne s'exprime que s'il est présent en deux exemplaires.</li>
</ul>
<p>Souvent, un allèle « récessif » est une version cassée du gène. Avec un seul exemplaire fonctionnel, la cellule produit assez de protéine : le défaut ne se voit pas. On est alors <strong>porteur sain</strong>.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi un seul exemplaire suffit-il souvent ?</span><p>Pour la plupart des enzymes, la cellule en fabrique bien plus que nécessaire : avec la moitié de la quantité habituelle, la réaction se fait encore assez vite. Le défaut est donc masqué. À l'inverse, un allèle peut être dominant de deux façons : soit la moitié de la dose ne suffit pas (par exemple pour certaines protéines de structure), soit la protéine mutée est « toxique » et sabote le travail de la normale (par exemple une protéine qui fonctionne en équipe de plusieurs copies : un seul membre défectueux bloque toute l'équipe). Dominant et récessif ne disent donc rien de la fréquence d'un allèle ni de sa gravité : seulement de ce qui se passe quand il est seul.</p></div>
<div class="schema">Deux parents porteurs sains de la mucoviscidose (N = normal, m = muté) :

              Père :  N        m
  Mère :  N         NN       Nm
          m         Nm       mm

→ 1/4 NN (sain), 1/2 Nm (porteur sain), 1/4 mm (malade)</div>
<p>Environ 1 personne sur 30 en France est porteuse saine de la mucoviscidose sans le savoir.</p>
<p>Le <strong>groupe sanguin</strong> donne un bel exemple : A et B sont codominants (les deux s'expriment, ce qui donne le groupe AB), et O est récessif. Un enfant de groupe O peut donc naître de deux parents A (s'ils sont tous deux AO).</p>
<p>Pourquoi ces résultats ? Le gène du groupe sanguin code une enzyme qui accroche un sucre au bout d'une petite chaîne de sucres à la surface des globules rouges. L'allèle A ajoute un sucre, l'allèle B en ajoute un autre ; l'allèle O porte une petite délétion qui rend l'enzyme inactive : aucun sucre n'est ajouté. Chez un AB, les deux enzymes travaillent : les deux sucres sont présents (codominance). Chez un AO, l'enzyme A suffit à marquer les globules : le O est masqué.</p>
<p>Attention : la plupart des caractères (taille, couleur de peau, risque de diabète, intelligence…) dépendent de <strong>nombreux gènes</strong> et de l'<strong>environnement</strong>. Les règles simples ne s'appliquent qu'aux caractères gouvernés par un seul gène.</p>
<p>Cas particulier : les gènes situés sur le <strong>chromosome X</strong>. Les hommes (XY) n'en ont qu'un exemplaire : un allèle récessif s'exprime donc chez eux. C'est pourquoi le daltonisme et l'hémophilie touchent beaucoup plus les hommes. Une femme, elle, n'est atteinte que si ses deux X portent l'allèle : si l'allèle a une fréquence de 1 sur 12, c'est 1 homme sur 12, mais seulement environ 1 femme sur 144 (1/12 × 1/12).</p>

<figure data-schema="punnett"></figure>

<h3>4. L'évolution par sélection naturelle</h3>
<p>Le mécanisme proposé par Darwin repose sur trois constats simples :</p>
<ol>
  <li><strong>Variation</strong> : les individus d'une même espèce sont différents (grâce aux mutations et au brassage).</li>
  <li><strong>Hérédité</strong> : une partie de ces différences se transmet.</li>
  <li><strong>Sélection</strong> : dans un environnement donné, certaines variantes survivent ou se reproduisent mieux, et transmettent donc plus leurs gènes.</li>
</ol>
<p>Génération après génération, les variantes avantageuses deviennent plus fréquentes. L'évolution n'a pas de but : elle ne « cherche » rien. C'est le tri, par l'environnement, de variations apparues au hasard.</p>
<div class="box pourquoi"><span class="box-title">🤔 Comment un tri aussi simple peut-il produire un œil ou un cerveau ?</span><p>Grâce au temps et à l'accumulation. Le hasard seul ne pourrait jamais assembler un œil d'un coup. Mais la sélection garde chaque petite amélioration, et la suivante part de là. Quelques cellules sensibles à la lumière valent mieux que rien ; une cuvette qui indique la direction de la lumière vaut mieux qu'une surface plate ; une ouverture étroite donne une image ; une lentille la rend nette. Toutes ces étapes existent encore aujourd'hui chez différents animaux. Avec des milliers de générations, même un avantage de 1 % finit par s'imposer dans toute la population.</p></div>
<div class="box vie"><span class="box-title">🌍 L'évolution sous nos yeux</span>
<ul>
<li><strong>La résistance aux antibiotiques</strong> : parmi des milliards de bactéries, quelques-unes portent par hasard une mutation qui les protège. L'antibiotique tue les autres : les résistantes se multiplient sans concurrence. C'est pour ça qu'il faut prendre un antibiotique uniquement quand c'est nécessaire, et suivre la durée prescrite.</li>
<li><strong>La digestion du lait</strong> : chez la plupart des mammifères, la lactase s'éteint après le sevrage. Chez les populations d'éleveurs (Europe du Nord, certaines régions d'Afrique de l'Est), des mutations qui maintiennent la lactase à l'âge adulte se sont répandues en quelques milliers d'années, car boire du lait était un avantage.</li>
<li><strong>Drépanocytose et paludisme</strong> : être porteur d'un seul allèle de la drépanocytose protège en partie contre le paludisme. C'est pourquoi cet allèle est fréquent là où le paludisme sévit : le parasite vit dans les globules rouges, et ceux des porteurs, légèrement anormaux, le supportent mal et sont éliminés plus vite. Le prix à payer : un quart des enfants de deux porteurs sont malades. La sélection garde l'allèle tant que l'avantage des porteurs l'emporte.</li>
</ul></div>

<figure data-schema="selection"></figure>

<h3>5. Tous cousins</h3>
<p>Le code génétique universel, les mêmes molécules (ATP, ribosomes, ADN), des gènes en commun : tout indique que tous les êtres vivants descendent d'un ancêtre commun ayant vécu il y a plus de 3,5 milliards d'années. Tu partages environ 98-99 % de ton ADN avec le chimpanzé, et une part étonnante de tes gènes a un équivalent chez la levure de boulanger.</p>
`,
  cartes: [
    { q: "Mutation somatique vs germinale ?", r: "Somatique : dans une cellule du corps, transmise seulement à ses cellules filles, pas aux enfants (peut causer un cancer). Germinale : dans un gamète, transmise à l'enfant et présente dans toutes ses cellules." },
    { q: "Comment les UV abîment-ils l'ADN ?", r: "Les bases absorbent les UV ; l'énergie reçue permet à deux T voisins de se souder (dimère), ce qui déforme l'hélice. La polymérase se trompe en copiant : mutation, risque de cancer de la peau." },
    { q: "Qu'est-ce que la méiose ?", r: "La division qui produit les gamètes avec 23 chromosomes (un exemplaire de chaque paire), avec un brassage génétique. Sans elle, le nombre de chromosomes doublerait à chaque génération." },
    { q: "Quels sont les deux mécanismes de brassage génétique ?", r: "Le tri au hasard des chromosomes de chaque paire (2²³ ≈ 8 millions de combinaisons) et le crossing-over (échange de morceaux entre chromosomes d'une paire)." },
    { q: "Allèle dominant vs récessif ?", r: "Dominant : s'exprime en un seul exemplaire (une demi-dose ne suffit pas, ou la protéine mutée sabote la normale). Récessif : seulement en deux exemplaires (souvent une version inactive, masquée car une demi-dose suffit)." },
    { q: "Qu'est-ce qu'un porteur sain ?", r: "Une personne qui a un allèle récessif « malade » et un allèle normal, qui produit assez de protéine. Elle n'est pas malade mais peut transmettre l'allèle." },
    { q: "Pourquoi le daltonisme touche-t-il surtout les hommes ?", r: "Le gène est sur le chromosome X. Les hommes (XY) n'ont qu'un X : un seul allèle suffit. Une femme doit en avoir deux (fréquence au carré : ≈ 1/12 homme contre ≈ 1/144 femme)." },
    { q: "Les 3 ingrédients de la sélection naturelle ?", r: "Variation entre individus, hérédité de ces variations, survie ou reproduction différentielle selon l'environnement. Les petits avantages s'accumulent sur des milliers de générations." },
    { q: "Comment apparaît une résistance aux antibiotiques ?", r: "Quelques bactéries portent par hasard une mutation protectrice (avant tout traitement). L'antibiotique élimine les autres, et les résistantes prolifèrent sans concurrence : c'est de la sélection naturelle." },
    { q: "Pourquoi la plupart des mutations ne sont-elles pas avantageuses ?", r: "Une protéine est déjà optimisée par des millions d'années de sélection : changer une pièce au hasard a bien plus de chances de l'abîmer que de l'améliorer." },
    { q: "Pourquoi la reproduction sexuée est-elle avantageuse ?", r: "Elle crée de la diversité : une population variée résiste mieux aux parasites qui évoluent, et le brassage réunit les mutations favorables et élimine plus facilement les nuisibles." },
    { q: "Comment fonctionnent les groupes sanguins A, B, O ?", r: "Le gène code une enzyme qui accroche un sucre sur les globules rouges : A et B ajoutent chacun un sucre différent (codominants), O est inactif (récessif)." },
    { q: "Pourquoi l'allèle de la drépanocytose est-il fréquent en zone de paludisme ?", r: "Les porteurs (un seul allèle) résistent mieux au paludisme : leurs globules rouges hébergent mal le parasite. Cet avantage maintient l'allèle malgré les enfants malades." }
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
  duree: '30 min',
  contenu: `
<p>Comprendre l'ADN, c'est bien. Savoir le lire, le copier et le modifier, c'est ce qui a révolutionné la médecine depuis 50 ans. Voici les outils principaux, expliqués simplement.</p>

<h3>1. La PCR : photocopier l'ADN par milliards</h3>
<p>La <strong>PCR</strong> (réaction de polymérisation en chaîne) permet de multiplier un petit morceau d'ADN précis, jusqu'à en avoir des milliards de copies en 1 à 2 heures. On répète un cycle de 3 températures :</p>
<ol>
  <li><strong>95 °C</strong> : la chaleur sépare les deux brins d'ADN : l'agitation devient plus forte que les liaisons hydrogène des barreaux, tandis que les liaisons covalentes des montants tiennent bon.</li>
  <li><strong>~55-60 °C</strong> : de courtes séquences de départ, les <strong>amorces</strong>, conçues pour reconnaître uniquement la zone recherchée, s'accrochent à leurs séquences complémentaires. Pourquoi refroidir ? Pour que les liaisons H puissent se reformer ; et pas trop, pour que seules les paires parfaites (20 lettres complémentaires) tiennent. Une amorce de 20 lettres a toutes les chances d'être unique dans un génome de 3 milliards de lettres (4²⁰ ≈ 1 000 milliards de combinaisons possibles).</li>
  <li><strong>72 °C</strong> : une ADN polymérase recopie chaque brin à partir des amorces (la polymérase ne sait pas démarrer seule : elle ne fait qu'allonger un brin existant, d'où le besoin d'amorces, et c'est ce qui rend la PCR si ciblée).</li>
</ol>
<p>À chaque cycle, le nombre de copies <strong>double</strong> : après 30 cycles, 2³⁰ ≈ 1 milliard de copies.</p>
<p>L'astuce géniale : l'enzyme utilisée vient d'une bactérie des sources chaudes (<em>Thermus aquaticus</em>), donc elle résiste aux 95 °C sans être dénaturée (chapitre 7 !).</p>
<div class="box vie"><span class="box-title">🌍 Usages</span>Tests Covid PCR (après une étape qui convertit l'ARN du virus en ADN), tests de paternité, police scientifique, diagnostic de maladies génétiques, détection d'OGM ou de fraudes alimentaires (du cheval dans des lasagnes « pur bœuf »).</div>

<figure data-schema="pcr"></figure>

<h3>2. L'ADN recombinant : faire fabriquer des protéines humaines</h3>
<p>Puisque le code génétique est universel (chapitre 10), une bactérie peut lire un gène humain. Le principe :</p>
<ol>
  <li>On isole le gène de la protéine voulue (par exemple l'insuline humaine).</li>
  <li>On l'insère dans un petit anneau d'ADN bactérien, un <strong>plasmide</strong>, à l'aide d'enzymes qui coupent et recollent l'ADN (les « ciseaux » et la « colle » moléculaires). Les ciseaux, des enzymes de restriction, viennent de bactéries qui s'en servent pour découper l'ADN des virus ; chacune coupe à une courte séquence précise. Coupés avec la même enzyme, le gène et le plasmide ont des bouts compatibles qui s'apparient, et la colle (ligase) les soude.</li>
  <li>On fait entrer le plasmide dans des bactéries (ou des levures). Le plasmide porte aussi un gène de résistance à un antibiotique : on ajoute cet antibiotique, et seules les bactéries qui ont bien reçu le plasmide survivent.</li>
  <li>Les bactéries se multiplient dans de grandes cuves et produisent la protéine humaine en quantité.</li>
</ol>
<p>Avant 1982, l'<a data-mol="insuline">insuline</a> des diabétiques était extraite de pancréas de porcs et de bœufs. Pourquoi ne pas mettre directement le gène humain tel quel ? Parce qu'un gène humain contient des introns, et que les bactéries ne savent pas faire l'épissage. On utilise donc une copie « déjà épissée », obtenue en recopiant l'ARNm en ADN. Aujourd'hui, l'insuline est produite ainsi, comme l'hormone de croissance, des facteurs de coagulation pour les hémophiles, et de nombreux médicaments biologiques (anticorps thérapeutiques). La présure utilisée pour faire la plupart des fromages est aussi souvent produite de cette façon.</p>

<h3>3. CRISPR-Cas9 : les ciseaux génétiques programmables</h3>
<p>CRISPR est à l'origine un système immunitaire de bactéries contre les virus. Les chercheuses Emmanuelle Charpentier et Jennifer Doudna (prix Nobel 2020) l'ont transformé en outil.</p>
<ul>
  <li>La protéine <strong>Cas9</strong> est une paire de ciseaux qui coupe l'ADN.</li>
  <li>Elle est guidée par un petit <strong>ARN guide</strong>, qu'on programme pour reconnaître par complémentarité une séquence précise de 20 lettres parmi les milliards du génome. C'est ce qui a rendu CRISPR révolutionnaire : avant, pour viser un nouvel endroit, il fallait concevoir une nouvelle protéine (des mois de travail) ; avec CRISPR, il suffit d'écrire une nouvelle séquence de 20 lettres, ce qui est simple et bon marché.</li>
  <li>Une fois l'ADN coupé, la cellule répare la coupure : soit grossièrement (ce qui casse le gène), soit en recopiant un modèle qu'on lui fournit (ce qui permet de corriger ou modifier le gène). Pourquoi la réparation grossière casse-t-elle le gène ? Elle recolle les bouts en ajoutant ou supprimant souvent une ou deux lettres. Comme le ribosome lit par groupes de 3, tout le texte après la coupure est décalé : les codons suivants n'ont plus aucun sens, et un STOP apparaît vite.</li>
</ul>
<p>Applications : recherche (comprendre à quoi sert un gène en l'éteignant), agriculture, et en médecine. Depuis fin 2023, un premier traitement basé sur CRISPR est autorisé contre la drépanocytose et la bêta-thalassémie : on modifie les cellules souches du sang du patient pour réactiver la production d'une hémoglobine fœtale, puis on les lui réinjecte.</p>
<div class="box attention"><span class="box-title">⚖️ Questions éthiques</span>Modifier les cellules d'un patient (thérapie somatique) ne concerne que lui. Modifier un embryon (modification germinale) changerait l'ADN de ses descendants : c'est interdit dans la plupart des pays. En 2018, un chercheur chinois a créé les premiers bébés génétiquement modifiés et a été condamné à de la prison.</div>

<figure data-schema="crispr"></figure>

<h3>4. Les vaccins à ARN messager</h3>
<p>Plutôt que d'injecter le virus (atténué ou inactivé) ou une de ses protéines, on injecte l'<strong>ARNm</strong> qui code une protéine du virus (pour le Covid : la protéine Spike). Cet ARNm est protégé dans de minuscules bulles de lipides (nanoparticules lipidiques) qui fusionnent avec la membrane des cellules (chapitre 6). Pourquoi cette bulle ? Un ARN nu serait détruit en quelques secondes par les enzymes du sang, et, très chargé négativement, il ne pourrait pas traverser la membrane (même raison que pour les ions). C'est aussi pour protéger cet ARN fragile que les premiers vaccins devaient être conservés très froid.</p>
<p>Les ribosomes traduisent l'ARNm, la protéine est exposée, et le système immunitaire apprend à la reconnaître (chapitre 18). L'ARNm est dégradé en quelques jours. Il ne pénètre pas dans le noyau et ne peut pas s'intégrer à l'ADN (il n'a pas l'enzyme pour ça). Avantage majeur : on peut concevoir un nouveau vaccin en quelques jours, il suffit de changer la séquence. Les travaux de Katalin Karikó et Drew Weissman sur ces ARNm ont été récompensés par le Nobel 2023.</p>

<h3>5. Le séquençage : lire le génome</h3>
<p>Le premier génome humain complet a demandé 13 ans et environ 3 milliards de dollars (projet terminé en 2003). Aujourd'hui, on séquence un génome en un jour, pour quelques centaines d'euros. Le principe le plus répandu : on découpe l'ADN en millions de petits fragments, on les recopie en même temps avec des lettres marquées de couleurs différentes (une couleur par base), et une caméra lit la couleur de chaque nouvelle lettre ajoutée. Un ordinateur réassemble ensuite les fragments en comparant leurs chevauchements, comme un puzzle géant. Cela permet :</p>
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
    { q: "Principe de la PCR ?", r: "Cycles de 3 températures : 95 °C (les liaisons H cèdent, les brins se séparent), ~55 °C (les amorces s'apparient à la zone ciblée), 72 °C (la polymérase allonge les amorces). Le nombre de copies double à chaque cycle." },
    { q: "Pourquoi l'enzyme de la PCR vient-elle d'une bactérie des sources chaudes ?", r: "Ses protéines sont adaptées à la chaleur (plus de liaisons internes) : elle résiste aux 95 °C répétés sans être dénaturée, pas besoin d'en rajouter à chaque cycle." },
    { q: "Comment produit-on l'insuline humaine aujourd'hui ?", r: "On insère une copie du gène sans introns dans un plasmide (enzymes de restriction + ligase), qu'on fait entrer dans des bactéries ou levures. Elles la fabriquent car le code génétique est universel." },
    { q: "Comment fonctionne CRISPR-Cas9 ?", r: "Un ARN guide de 20 lettres reconnaît par complémentarité une séquence précise. Cas9 coupe à cet endroit, puis la cellule répare : grossièrement (le gène est cassé) ou en recopiant un modèle fourni (le gène est corrigé)." },
    { q: "Comment fonctionne un vaccin à ARNm ?", r: "Un ARNm, protégé dans des nanoparticules lipidiques (sinon détruit et incapable de traverser la membrane), est traduit par nos ribosomes en une protéine du virus. Le système immunitaire apprend à la reconnaître." },
    { q: "L'ARNm d'un vaccin peut-il modifier notre ADN ?", r: "Non : il reste dans le cytoplasme, ne pénètre pas dans le noyau, n'a pas d'enzyme pour se convertir en ADN ni s'intégrer, et il est dégradé en quelques jours." },
    { q: "Thérapie génique somatique vs germinale ?", r: "Somatique : modifie les cellules d'un patient, sans transmission. Germinale : modifie un embryon ou des gamètes, transmise aux descendants (interdite dans la plupart des pays)." },
    { q: "Pourquoi la PCR a-t-elle besoin d'amorces ?", r: "L'ADN polymérase ne sait pas démarrer un brin : elle ne fait qu'allonger un brin existant. Les amorces (≈ 20 lettres, uniques dans le génome) définissent la zone copiée." },
    { q: "Pourquoi CRISPR a-t-il révolutionné la génétique ?", r: "Pour viser un nouvel endroit, il suffit d'écrire un nouvel ARN guide de 20 lettres, au lieu de concevoir une nouvelle protéine : simple, rapide et bon marché." },
    { q: "Pourquoi ajouter ou retirer une lettre casse-t-il un gène ?", r: "Le ribosome lit par groupes de 3 : tout ce qui suit est décalé, les codons n'ont plus de sens et un STOP apparaît vite (mutation par décalage du cadre de lecture)." },
    { q: "Pourquoi ne peut-on pas mettre un gène humain brut dans une bactérie ?", r: "Il contient des introns, et les bactéries ne savent pas faire l'épissage. On utilise une copie sans introns, obtenue à partir de l'ARNm." }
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
