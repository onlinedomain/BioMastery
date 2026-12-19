window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push(

/* ============================ CHAPITRE 9 ============================ */
{
  id: 'c9', partie: 3, num: 9, emoji: '🧬',
  titre: 'ADN, gènes et chromosomes',
  sousTitre: "Le livre d'instructions de chaque cellule",
  duree: '45 min',
  contenu: `
<div class="objectifs"><span class="box-title">Objectifs du chapitre</span><ul>
<li>Décrire la structure de l'ADN et expliquer les règles d'appariement des bases.</li>
<li>Connaître les ordres de grandeur du génome humain et définir gène et allèle.</li>
<li>Expliquer comment l'ADN est compacté et en quoi ce compactage contrôle la lecture des gènes.</li>
<li>Comprendre l'organisation en chromosomes et les conséquences d'une anomalie de nombre.</li>
<li>Expliquer la réplication et sa précision, ainsi que le principe de l'épigénétique.</li>
</ul></div>

<p>Presque chaque cellule du corps contient la totalité des instructions nécessaires pour construire un être humain. Ces instructions sont inscrites dans une molécule, l'<strong>ADN</strong> (acide désoxyribonucléique). Ce chapitre examine successivement sa structure, son contenu, son rangement dans le noyau, puis la manière dont il est copié et réglé.</p>

<h3>1. La structure de l'ADN : une échelle torsadée</h3>
<p>L'ADN est une <strong>double hélice</strong> : deux longs brins enroulés l'un autour de l'autre, comme une échelle tordue en spirale. Les <strong>montants</strong> de l'échelle sont formés d'une alternance de sucre (désoxyribose) et de phosphate, reliés par des liaisons covalentes. Les <strong>barreaux</strong> sont des paires de <strong>bases</strong> reliées par des liaisons hydrogène. Il existe quatre bases : <strong>A</strong> (adénine), <strong>T</strong> (thymine), <strong>G</strong> (guanine) et <strong>C</strong> (cytosine).</p>
<p>L'appariement obéit à une règle stricte : <strong>A s'associe toujours à T</strong> (deux liaisons hydrogène) et <strong>G toujours à C</strong> (trois liaisons hydrogène). Les deux brins sont dits <strong>complémentaires</strong> : la séquence de l'un détermine celle de l'autre.</p>
<div class="schema">Brin 1 :  A – T – G – C – C – A – T – G
          |   |   |   |   |   |   |   |
Brin 2 :  T – A – C – G – G – T – A – C</div>
<p>Cette règle découle de la forme et de la chimie des bases. Elles sont de deux tailles : A et G sont « grandes » (deux cycles), T et C « petites » (un cycle). Pour que tous les barreaux aient la même longueur, environ 2 nm entre les montants, une grande base doit toujours faire face à une petite : deux grandes ne tiendraient pas dans l'espace disponible, deux petites seraient trop éloignées pour se lier. Parmi les paires grande-petite, seules A–T et G–C placent leurs atomes en vis-à-vis exact : un hydrogène porté par un azote (δ+) face à un oxygène ou un azote (δ–) de l'autre base, aux bons endroits, pour former deux ou trois liaisons hydrogène (chapitre 2). Une paire A–C placerait deux hydrogènes face à face, ou deux atomes δ– qui se repoussent. Comme pour deux pièces de puzzle, la forme et les ergots doivent correspondre.</p>
<p>La répartition des types de liaisons est elle aussi parfaitement adaptée. Les montants, covalents, préservent l'ordre des lettres : le texte ne doit pas se défaire. Les barreaux, tenus par de simples liaisons hydrogène, peuvent s'ouvrir localement comme une fermeture éclair, sans rien rompre, chaque fois qu'un gène doit être lu ou copié, puis se refermer. Une liaison hydrogène isolée est fragile, mais des millions à la suite rendent la double hélice très stable. Les phosphates, chargés négativement, sont tournés vers l'extérieur, au contact de l'eau ; les bases, plutôt hydrophobes, sont empilées à l'abri au centre, ce qui renforce encore la structure.</p>
<p>La complémentarité est la propriété fondamentale de l'ADN : elle permet de le <strong>copier</strong>, chaque brin servant de modèle pour reconstruire l'autre, et de le <strong>réparer</strong>, une erreur sur un brin pouvant être corrigée grâce à l'information portée par l'autre.</p>

<figure data-schema="double-helice"></figure>

<h3>2. Le génome humain en chiffres</h3>
<ul>
<li>Un jeu complet compte environ <strong>3,2 milliards</strong> de paires de bases ; imprimé, il remplirait un millier d'annuaires téléphoniques.</li>
<li>Chaque cellule possède <strong>deux jeux</strong>, l'un d'origine maternelle, l'autre d'origine paternelle, soit environ 6,4 milliards de paires de bases.</li>
<li>Déroulé, l'ADN d'une seule cellule mesure environ <strong>deux mètres</strong>. Mis bout à bout, l'ADN de toutes les cellules du corps représenterait des dizaines de milliards de kilomètres.</li>
<li>Environ <strong>20 000 gènes</strong> codent des protéines, ce qui ne représente que 1 à 2 % de l'ADN.</li>
</ul>
<p>Le reste du génome n'est pas pour autant inutile. Il contient les « interrupteurs » qui déterminent quand et où chaque gène est activé, des gènes produisant des ARN fonctionnels et des éléments structuraux. Une grande partie est toutefois constituée de copies de « gènes sauteurs » (transposons), des séquences capables de se recopier ailleurs dans le génome, et de restes de virus anciens intégrés chez nos ancêtres. Comme la plupart de ces insertions ne sont pas nuisibles, la sélection naturelle ne les élimine pas, et elles s'accumulent. Beaucoup de différences entre espèces, et entre individus, tiennent d'ailleurs aux réglages des gènes plutôt qu'aux gènes eux-mêmes.</p>

<h3>3. La notion de gène</h3>
<p>Un <strong>gène</strong> est un segment d'ADN qui contient la recette d'un produit, le plus souvent une <strong>protéine</strong> : l'ordre des bases du gène détermine l'ordre des acides aminés de la protéine (chapitre 10).</p>
<p>Un même gène peut exister dans la population sous plusieurs versions légèrement différentes, les <strong>allèles</strong>. Le gène du groupe sanguin, par exemple, existe sous les allèles A, B et O. Chaque individu possédant deux exemplaires de chaque gène, un par parent, ses deux allèles peuvent être identiques ou différents.</p>

<h3>4. Ranger deux mètres d'ADN dans six micromètres</h3>
<p>L'ADN s'enroule autour de bobines de protéines appelées <strong>histones</strong>, formant un « collier de perles » nommé <strong>chromatine</strong>, qui se replie ensuite plusieurs fois sur lui-même. L'association entre ADN et histones repose sur l'attraction électrique : l'ADN est chargé négativement par ses phosphates, tandis que les histones sont riches en acides aminés chargés positivement (lysine, arginine).</p>
<p>Le degré de compactage détermine l'activité des gènes. Les machines qui lisent l'ADN, comme l'ARN polymérase, sont volumineuses et ont besoin d'un fil dégagé pour se fixer sur un gène. Dans les zones peu compactées, les gènes sont accessibles et peuvent être lus ; dans les zones très compactées, ils sont silencieux. Ce compactage est réglable : en fixant de petits groupes acétyle sur les lysines des histones, la cellule neutralise leurs charges positives, l'ADN adhère moins et se desserre ; en retirant ces groupes, elle le resserre.</p>
<p>Juste avant la division cellulaire, l'ADN atteint son compactage maximal et forme les <strong>chromosomes</strong> en forme de X visibles au microscope. Cette forme s'explique par le fait que l'ADN vient d'être copié : chaque chromosome est alors constitué de deux copies identiques, les chromatides sœurs, encore attachées en un point. Ce compactage évite que deux mètres de fil s'emmêlent et se rompent lors de leur répartition entre les deux cellules filles : il est bien plus simple de déplacer 46 petits paquets que des pelotes de fil.</p>

<figure data-schema="compaction"></figure>

<h3>5. Les chromosomes</h3>
<p>L'ADN humain est réparti en <strong>46 chromosomes</strong>, rangés en <strong>23 paires</strong> : 22 paires d'autosomes, numérotées de 1 à 22 du plus grand au plus petit, et une paire de <strong>chromosomes sexuels</strong> (en général XX chez la femme, XY chez l'homme). Le chromosome Y porte notamment le gène <em>SRY</em>, qui déclenche le développement des testicules.</p>
<p>Une anomalie du nombre de chromosomes a souvent des conséquences importantes. La <strong>trisomie 21</strong> correspond à trois exemplaires du chromosome 21 au lieu de deux. Les gènes y sont pourtant normaux ; le problème tient à leur dosage. La cellule fonctionne sur des <strong>équilibres</strong> : de nombreuses protéines travaillent en équipes aux proportions précises. Avec trois copies d'un chromosome, environ 1,5 fois plus de protéines sont produites pour des centaines de gènes, et ces équilibres sont faussés dans tout l'organisme. Le chromosome 21 est l'un des plus petits (200 à 300 gènes) : c'est pourquoi sa trisomie est compatible avec la vie, contrairement à la plupart des trisomies de grands chromosomes.</p>

<h3>6. La copie de l'ADN : la réplication</h3>
<p>Avant chaque division, la cellule doit copier ses 6,4 milliards de lettres. Des enzymes ouvrent la double hélice ; l'<strong>ADN polymérase</strong> lit chaque brin et assemble en face le brin complémentaire, en plaçant A face à T et G face à C. Chaque nouvelle molécule contient ainsi un brin ancien et un brin neuf : la réplication est dite <strong>semi-conservative</strong>.</p>
<p>Sa précision est remarquable : après relecture et correction, il subsiste environ <strong>une erreur par milliard</strong> de lettres copiées. Ce résultat provient de trois filtres successifs. Le premier est la <strong>forme</strong> : la poche de la polymérase n'accepte bien qu'une paire de géométrie correcte, ce qui limite les erreurs à environ une sur 100 000. Le deuxième est la <strong>relecture</strong> : une base incorrecte laisse l'extrémité du nouveau brin mal accrochée ; la polymérase le détecte, recule d'un cran, retire la mauvaise lettre et recommence, ce qui divise les erreurs par cent environ. Le troisième intervient après la copie : des <strong>systèmes de réparation</strong> parcourent l'ADN, repèrent les mésappariements et les corrigent sur le brin neuf, qu'ils distinguent de l'ancien grâce à des marques chimiques. La combinaison de ces trois filtres aboutit à environ une erreur par milliard.</p>

<h3>7. L'épigénétique : des annotations sur l'ADN</h3>
<p>Toutes les cellules d'un individu possèdent le même ADN, et pourtant un neurone diffère profondément d'une cellule de la peau. La raison est qu'elles n'utilisent pas les mêmes gènes. Des marques chimiques posées sur l'ADN ou sur les histones indiquent quels gènes lire ou ignorer, sans modifier la séquence : c'est l'<strong>épigénétique</strong>, comparable à des annotations et à des pages cornées dans un même livre de recettes. Ces marques sont influencées par l'environnement (alimentation, tabac, stress).</p>
<p>La principale marque est la <strong>méthylation</strong> : un petit groupe –CH₃ est fixé sur certaines cytosines, surtout dans les interrupteurs des gènes. Ce groupe fait saillie dans le sillon de la double hélice ; il empêche certains facteurs de transcription de se fixer et attire des protéines qui recrutent des enzymes compactant la chromatine. Le gène se retrouve enfoui et illisible. Ces marques se transmettent lors des divisions : après la réplication, le brin ancien est méthylé et le brin neuf ne l'est pas encore ; une enzyme repère ces sites « à moitié marqués » et recopie la marque sur le brin neuf. Une cellule de la peau donne ainsi des cellules de la peau.</p>

<div class="box vie"><span class="box-title">🌍 Dans la vie courante</span>
<ul>
<li><strong>Les tests ADN de la police scientifique</strong> comparent des régions très variables d'un individu à l'autre (des répétitions de courtes séquences) ; une goutte de sang ou une racine de cheveu suffit.</li>
<li><strong>Les vrais jumeaux</strong> ont le même ADN, mais leurs marques épigénétiques divergent avec l'âge, si bien qu'ils ne développent pas forcément les mêmes maladies.</li>
<li><strong>Extraire de l'ADN chez soi</strong> : une fraise écrasée, du liquide vaisselle (qui dissout les membranes), du sel (dont les ions Na⁺ neutralisent les charges des phosphates, si bien que les brins ne se repoussent plus et peuvent s'agréger), puis de l'alcool très froid versé doucement : l'ADN, soluble dans l'eau mais pas dans l'alcool, précipite à l'interface sous forme de filaments blancs.</li>
</ul></div>

<section class="recap"><h3>Récapitulatif</h3>
<h4>Les idées essentielles</h4>
<ol>
<li>L'ADN est une double hélice : montants sucre-phosphate (covalents), barreaux formés de paires de bases (liaisons hydrogène).</li>
<li>A s'apparie avec T, G avec C : une grande base face à une petite, avec des atomes qui se font face exactement. Les brins sont complémentaires.</li>
<li>Le génome humain compte 3,2 milliards de paires de bases par jeu et environ 20 000 gènes codant des protéines (1 à 2 % de l'ADN).</li>
<li>Un gène porte la recette d'une protéine ; ses versions sont des allèles, présents en deux exemplaires.</li>
<li>L'ADN s'enroule autour des histones (attraction –/+) ; une zone compactée est silencieuse, une zone desserrée peut être lue.</li>
<li>46 chromosomes en 23 paires ; une trisomie fausse le dosage de centaines de gènes.</li>
<li>La réplication est semi-conservative et très précise grâce à trois filtres (forme, relecture, réparation). L'épigénétique règle les gènes sans changer la séquence.</li>
</ol>
<h4>Vocabulaire</h4>
<dl>
<dt>Complémentarité</dt><dd>Correspondance entre les deux brins de l'ADN, imposée par l'appariement A–T et G–C.</dd>
<dt>Génome</dt><dd>Ensemble de l'information génétique d'un organisme.</dd>
<dt>Allèle</dt><dd>Version particulière d'un gène.</dd>
<dt>Chromatine</dt><dd>Association de l'ADN et des histones dans le noyau.</dd>
<dt>Chromatides sœurs</dt><dd>Les deux copies identiques d'un chromosome après réplication, attachées en un point.</dd>
<dt>Méthylation</dt><dd>Fixation de groupes –CH₃ sur l'ADN, qui tend à éteindre les gènes concernés.</dd>
</dl></section>
`,
  cartes: [
    { q: "Quelles sont les règles d'appariement des bases de l'ADN ?", r: "A avec T (2 liaisons H), G avec C (3 liaisons H). Toujours une grande base (A, G) avec une petite (T, C), dont les atomes δ+ et δ– se font face exactement." },
    { q: "Pourquoi la complémentarité des brins d'ADN est-elle essentielle ?", r: "Chaque brin sert de modèle pour recopier l'autre (réplication) et pour réparer une erreur sur un brin grâce à l'information de l'autre." },
    { q: "Combien de gènes codant des protéines chez l'être humain ? Quelle part de l'ADN ?", r: "Environ 20 000, soit seulement 1 à 2 % de l'ADN. Le reste : interrupteurs de régulation, gènes d'ARN, structures, et de nombreuses copies de transposons et de restes de virus anciens." },
    { q: "Qu'est-ce qu'un allèle ?", r: "Une version d'un même gène, qui diffère par quelques lettres (ex. : allèles A, B, O du groupe sanguin). Chaque individu en possède deux par gène, un de chaque parent." },
    { q: "Comment l'ADN est-il compacté dans le noyau ?", r: "L'ADN (chargé –) s'enroule autour des histones (chargées +) pour former la chromatine, qui se replie encore. Compacté au maximum avant la division, il forme les chromosomes." },
    { q: "Combien de chromosomes dans une cellule humaine ?", r: "46, soit 23 paires : 22 paires d'autosomes + 1 paire sexuelle (XX ou XY)." },
    { q: "Qu'est-ce que la réplication semi-conservative ?", r: "Chaque nouvelle molécule d'ADN contient un brin ancien (qui a servi de modèle) et un brin nouvellement synthétisé." },
    { q: "Qu'est-ce que l'épigénétique ?", r: "Des marques chimiques sur l'ADN (méthylation) ou les histones qui activent ou éteignent des gènes sans changer leur séquence, en rendant l'ADN plus ou moins accessible." },
    { q: "Pourquoi A ne s'apparie-t-il jamais avec C ?", r: "Leurs atomes ne se font pas face correctement : aucune liaison H possible (voire des répulsions). Et A + G (deux grandes) ou T + C (deux petites) n'auraient pas la bonne largeur." },
    { q: "Pourquoi les barreaux de l'ADN sont-ils tenus par des liaisons faibles ?", r: "Pour pouvoir ouvrir la double hélice localement (lecture, copie) sans rien rompre, puis la refermer. Les montants, covalents, gardent le texte intact." },
    { q: "Pourquoi une zone d'ADN compactée est-elle silencieuse ?", r: "Les machines qui lisent l'ADN (ARN polymérase, facteurs de transcription) n'y ont pas accès. L'acétylation des histones neutralise leurs charges positives et desserre l'ADN." },
    { q: "Comment l'ADN polymérase atteint-elle 1 erreur par milliard ?", r: "Trois filtres : la forme de sa poche (bonne paire seulement), la relecture (elle recule et corrige), puis les systèmes de réparation après la copie." },
    { q: "Pourquoi une trisomie est-elle grave alors que les gènes sont normaux ?", r: "Une copie supplémentaire surdose des centaines de gènes (×1,5) et fausse les équilibres entre protéines qui travaillent ensemble. Le chromosome 21 est petit, d'où une trisomie 21 compatible avec la vie." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Soit le brin d'ADN <span class='formule'>A T T G C G A C</span>. Écrire le brin complémentaire, puis expliquer pourquoi un ADN riche en G et C est plus difficile à « ouvrir » qu'un ADN riche en A et T.</p>",
      reponse: "<ul><li>Brin complémentaire : <b>T A A C G C T G</b>.</li><li>Une paire G–C est maintenue par <b>3</b> liaisons hydrogène, une paire A–T par seulement <b>2</b>. Séparer des brins riches en G–C demande donc davantage d'énergie (de chaleur, par exemple).</li><li>Les bactéries des sources très chaudes ont souvent un ADN plus riche en G–C : c'est une adaptation à la chaleur.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Une cellule du foie et un neurone d'un même individu possèdent exactement le même ADN. Expliquer pourquoi elles sont si différentes, puis proposer une analogie tirée de la vie quotidienne.</p>",
      reponse: "<ul><li>Elles possèdent le même « livre », mais n'en lisent pas les mêmes pages : chaque type cellulaire <b>active</b> un ensemble de gènes et en <b>éteint</b> d'autres.</li><li>Cette sélection est assurée par la compaction de la chromatine, les marques épigénétiques et des protéines régulatrices qui activent ou répriment les gènes.</li><li>Analogie possible : deux bibliothèques identiques, l'une fréquentée par un cuisinier qui n'emprunte que des livres de cuisine, l'autre par un mécanicien qui ne consulte que des manuels de moteurs.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>La réplication commet environ une erreur par milliard de lettres. Calculer le nombre d'erreurs à chaque division d'une cellule humaine. Est-ce grave ? Quels mécanismes limitent les dégâts ?</p>",
      indice: "Une cellule contient 6,4 milliards de lettres, et seuls 1 à 2 % de l'ADN codent des protéines.",
      reponse: "<ul><li>6,4 milliards × 1/1 milliard ≈ <b>6 erreurs</b> par division.</li><li>La plupart tombent dans des régions non codantes, ou changent une lettre sans changer l'acide aminé (le code génétique est redondant, chapitre 10), ou ont un effet négligeable.</li><li>Des systèmes de réparation surveillent l'ADN en permanence, et une cellule trop endommagée peut s'autodétruire (apoptose).</li><li>Sur des milliards de divisions au cours d'une vie, ces erreurs s'accumulent néanmoins : c'est l'une des raisons pour lesquelles le risque de cancer augmente avec l'âge. C'est aussi la source de la diversité génétique sur laquelle repose l'évolution.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 10 ============================ */
{
  id: 'c10', partie: 3, num: 10, emoji: '📜',
  titre: "De l'ADN à la protéine",
  sousTitre: 'Transcription, traduction et code génétique',
  duree: '40 min',
  contenu: `
<div class="objectifs"><span class="box-title">Objectifs du chapitre</span><ul>
<li>Énoncer le dogme central et justifier l'existence d'un intermédiaire, l'ARN messager.</li>
<li>Comparer ARN et ADN et expliquer la fragilité de l'ARN.</li>
<li>Décrire la transcription et la maturation de l'ARN (coiffe, queue, épissage).</li>
<li>Lire le code génétique et en expliquer la redondance et l'universalité.</li>
<li>Décrire la traduction et la régulation de l'expression des gènes.</li>
</ul></div>

<p>L'ADN reste enfermé dans le noyau, alors que les protéines sont fabriquées à l'extérieur, dans le cytoplasme, par les ribosomes. L'information doit donc être transportée de l'un à l'autre. Elle l'est par un messager, l'<strong>ARN</strong>. Cette chaîne de transfert est appelée « dogme central » de la biologie moléculaire :</p>
<div class="schema">ADN  ──transcription──▶  ARN messager  ──traduction──▶  Protéine
(noyau, archives)       (copie de travail)            (ribosome, usine)</div>
<p>Ce chapitre suit l'information pas à pas : la copie du gène en ARN, le code qui permet de passer d'une langue à quatre lettres à une langue de vingt acides aminés, puis la fabrication de la protéine par le ribosome.</p>

<h3>1. L'ARN, une molécule proche de l'ADN</h3>
<p>L'ARN se distingue de l'ADN par trois caractéristiques : il ne comporte qu'<strong>un seul brin</strong> ; son sucre est le ribose, qui porte un atome d'oxygène supplémentaire ; la base <strong>U</strong> (uracile) y remplace la base T.</p>
<p>L'ARN est aussi beaucoup moins stable : un ARN messager survit de quelques minutes à quelques heures avant d'être détruit. Cette fragilité tient d'abord à sa chimie. Le groupe –OH supplémentaire du ribose, situé juste à côté de la liaison avec le phosphate, peut attaquer cette liaison et couper la chaîne, surtout en milieu basique. Le désoxyribose de l'ADN ne porte pas ce groupe (« désoxy » signifie « sans oxygène »), d'où une chaîne bien plus stable. En outre, des enzymes qui dégradent l'ARN sont présentes partout, y compris sur la peau. L'ADN, qui doit durer toute la vie, joue le rôle d'archive ; l'ARN, celui de copie de travail. Cette brièveté est d'ailleurs un avantage : la cellule peut ajuster très rapidement la quantité de chaque protéine produite.</p>
<p>La présence de T dans l'ADN, plutôt que de U, s'explique par une contrainte de réparation. Une cytosine (C) peut perdre spontanément un groupement chimique et se transformer en uracile (U). Dans l'ADN, où U n'a pas sa place, tout U détecté est nécessairement une erreur et peut être réparé. Si l'ADN utilisait U, il serait impossible de distinguer un U légitime d'un C endommagé. La thymine n'est rien d'autre qu'un U marqué d'un petit groupe –CH₃, qui lève l'ambiguïté.</p>

<h3>2. La transcription : la copie d'un gène</h3>
<p>Dans le noyau, une enzyme, l'<strong>ARN polymérase</strong>, se fixe au début d'un gène, sur une région appelée <strong>promoteur</strong>. Elle ouvre localement la double hélice, lit l'un des deux brins et assemble un ARN complémentaire : face à A, elle place U ; face à T, A ; face à G, C ; face à C, G. Le point de départ est signalé par de courtes séquences reconnaissables du promoteur (comme la séquence « TATA »), sur lesquelles se fixent d'abord des <strong>facteurs de transcription</strong> ; ce sont eux qui recrutent l'ARN polymérase, au bon endroit et dans le bon sens. Une séquence de fin indique où l'enzyme doit se détacher.</p>
<p>Chez les eucaryotes, cet ARN brut est ensuite <strong>maturé</strong> avant de quitter le noyau. Une « coiffe » est ajoutée à son début et une queue de A à sa fin. Les enzymes qui dégradent l'ARN l'attaquent souvent par ses extrémités : ces deux ajouts les en empêchent, servent de passeport pour sortir du noyau, et la coiffe indique au ribosome où commencer. Par ailleurs, des segments non codants, les <strong>introns</strong>, sont retirés, et les segments utiles, les <strong>exons</strong>, sont raccordés : c'est l'<strong>épissage</strong>.</p>
<p>Ce découpage des gènes en morceaux peut sembler coûteux, certains introns comptant des dizaines de milliers de lettres. Il apporte pourtant une grande souplesse. Chaque exon correspond souvent à un module de la protéine (une poche, une zone d'ancrage). En raccordant les exons de différentes façons, l'<strong>épissage alternatif</strong> permet à un même gène de produire plusieurs protéines, adaptées par exemple à une cellule du cerveau ou à une cellule musculaire. C'est l'une des raisons pour lesquelles 20 000 gènes suffisent à produire bien plus de 20 000 protéines. Au cours de l'évolution, des exons ont en outre pu être échangés entre gènes, comme des briques d'assemblage, pour créer de nouvelles protéines.</p>

<figure data-schema="transcription-traduction"></figure>

<h3>3. Le code génétique : un dictionnaire de mots de trois lettres</h3>
<p>Il faut traduire une langue de quatre lettres (A, U, G, C) en une langue de vingt acides aminés. Avec des mots de deux lettres, on ne disposerait que de 4 × 4 = 16 combinaisons, ce qui est insuffisant. Le code utilise donc des mots de <strong>trois lettres</strong>, les <strong>codons</strong>, qui offrent 4 × 4 × 4 = <strong>64 combinaisons</strong> : c'est le minimum suffisant, avec même une marge.</p>
<ul>
<li><strong>AUG</strong> code la méthionine et constitue aussi le signal de départ (« <strong>START</strong> ») de la traduction.</li>
<li><strong>UAA, UAG et UGA</strong> sont des signaux d'arrêt (« <strong>STOP</strong> »).</li>
<li>Les 61 autres codons codent les 20 acides aminés : la plupart d'entre eux sont donc désignés par <strong>plusieurs codons</strong>. Le code est dit <strong>redondant</strong>. GGU, GGC, GGA et GGG codent par exemple tous la glycine.</li>
</ul>
<p>Cette redondance limite les conséquences des erreurs. C'est souvent la troisième lettre qui varie entre codons synonymes, si bien qu'une erreur à cette position est fréquemment sans effet. De plus, des codons qui ne diffèrent que d'une lettre codent souvent des acides aminés aux propriétés voisines (deux acides aminés hydrophobes, par exemple) : une erreur produit alors un acide aminé ressemblant, qui perturbe peu la protéine.</p>
<p>Ce code est <strong>quasi universel</strong> : un même codon désigne le même acide aminé chez une bactérie, un chêne, une méduse ou un être humain. C'est l'un des arguments les plus forts en faveur d'un ancêtre commun à tous les êtres vivants, et c'est ce qui permet de faire produire de l'insuline humaine par des bactéries (chapitre 12).</p>

<h3>4. La traduction : le ribosome à l'œuvre</h3>
<p>Dans le cytoplasme, le <strong>ribosome</strong> s'accroche à l'ARN messager et le lit codon par codon, comme une tête de lecture parcourt une bande. Les acides aminés sont apportés par des adaptateurs, les <strong>ARN de transfert</strong> (ARNt). Chaque ARNt porte un acide aminé précis à une extrémité et, à l'autre, un <strong>anticodon</strong> de trois bases qui reconnaît par complémentarité le codon correspondant.</p>
<ol>
<li>Le ribosome démarre au codon AUG.</li>
<li>L'ARNt dont l'anticodon correspond au codon suivant vient se placer.</li>
<li>Le ribosome relie le nouvel acide aminé à la chaîne en construction par une liaison peptidique.</li>
<li>Il avance de trois lettres et recommence.</li>
<li>Au codon STOP, qu'aucun ARNt ne reconnaît, une protéine de libération décroche la chaîne. La protéine se replie (chapitre 4), parfois aidée par des protéines « chaperonnes ».</li>
</ol>
<div class="schema">ARNm :   5'- AUG  GCA  UUU  GGA  UAA -3'
          ↓    ↓    ↓    ↓    ↓
Protéine:  Met - Ala - Phe - Gly  STOP</div>
<p>Le ribosome lui-même ne « connaît » pas le code : il se contente de vérifier que l'anticodon s'apparie au codon. La véritable traduction a lieu en amont, lorsque des enzymes spécialisées, une par acide aminé, fixent le bon acide aminé sur le bon ARNt. Chacune reconnaît à la fois son acide aminé et la forme de ses ARNt, et vérifie son travail : ce sont elles, les véritables dictionnaires. Si l'une d'elles se trompe, le ribosome insère l'erreur sans la détecter.</p>
<p>Un ribosome ajoute 5 à 20 acides aminés par seconde, et plusieurs ribosomes lisent simultanément le même ARN, à la file. Fait remarquable, la liaison peptidique n'y est pas formée par une protéine, mais par l'<strong>ARN</strong> du ribosome, qui joue le rôle d'enzyme. C'est l'un des indices en faveur d'un « monde à ARN » aux origines de la vie : une molécule capable à la fois de porter l'information, comme l'ADN, et de catalyser des réactions, comme les protéines.</p>

<figure data-schema="ribosome"></figure>

<h3>5. Activer et éteindre les gènes</h3>
<p>La cellule ne fabrique pas toutes ses protéines en même temps. Les <strong>facteurs de transcription</strong> se fixent sur l'ADN près des gènes et favorisent ou bloquent le travail de l'ARN polymérase, en réponse à des signaux : hormones, stress, nutriments, lumière.</p>
<p>Les hormones stéroïdes (cortisol, œstrogènes) agissent ainsi : elles entrent dans la cellule, se fixent sur un récepteur qui est lui-même un facteur de transcription, et modifient la lecture de certains gènes. C'est aussi le mode d'action de la <a data-mol="cortisone">cortisone</a>. Ces hormones peuvent entrer dans la cellule parce qu'elles sont des lipides dérivés du cholestérol, petits et peu polaires, qui traversent la membrane comme l'O₂ (chapitre 6). Les hormones protéiques comme l'insuline, volumineuses et chargées, restent à l'extérieur et agissent par un récepteur de surface (chapitre 13). Les effets des stéroïdes sont plus lents, de l'ordre de plusieurs heures, car ils exigent la fabrication de nouvelles protéines.</p>

<div class="box vie"><span class="box-title">🌍 Dans la vie courante</span>
<ul>
<li><strong>Les vaccins à ARN messager</strong> (Covid-19) apportent un ARNm codant une protéine du virus. Les ribosomes le traduisent, et le système immunitaire apprend à reconnaître cette protéine. L'ARNm ne peut pas entrer dans le noyau ni modifier l'ADN, et il est détruit en quelques jours. Ses U sont remplacés par une variante, la pseudo-uridine : sans cet artifice, les cellules l'identifieraient comme un ARN viral et le détruiraient avant traduction.</li>
<li><strong>Certains antibiotiques</strong> (tétracyclines, macrolides comme l'azithromycine) bloquent les ribosomes bactériens, suffisamment différents des nôtres.</li>
<li><strong>L'amanite phalloïde</strong>, l'un des champignons les plus mortels, contient de l'amanitine, qui bloque l'ARN polymérase : le foie ne peut plus produire ses protéines et finit par être détruit.</li>
</ul></div>

<section class="recap"><h3>Récapitulatif</h3>
<h4>Les idées essentielles</h4>
<ol>
<li>Dogme central : ADN → transcription (noyau) → ARN messager → traduction (ribosome) → protéine.</li>
<li>L'ARN est simple brin, contient du ribose et la base U ; son –OH supplémentaire le rend fragile, ce qui permet un ajustement rapide de la production.</li>
<li>L'ARN polymérase, recrutée par des facteurs de transcription au promoteur, copie le gène ; l'ARN reçoit une coiffe, une queue poly-A, et subit l'épissage.</li>
<li>L'épissage alternatif permet à un gène de produire plusieurs protéines.</li>
<li>Le code génétique utilise des codons de trois lettres (64) ; il est redondant, ce qui amortit les erreurs, et quasi universel.</li>
<li>Le ribosome lit l'ARNm codon par codon ; les ARNt apportent les acides aminés, chargés par des enzymes qui sont les véritables « traducteurs ».</li>
<li>Les facteurs de transcription règlent l'expression des gènes ; les hormones stéroïdes agissent directement sur eux.</li>
</ol>
<h4>Vocabulaire</h4>
<dl>
<dt>Transcription</dt><dd>Synthèse d'un ARN à partir d'un gène.</dd>
<dt>Promoteur</dt><dd>Région d'ADN, en amont d'un gène, où se fixe la machinerie de transcription.</dd>
<dt>Intron / exon</dt><dd>Segment retiré / conservé lors de l'épissage.</dd>
<dt>Codon</dt><dd>Triplet de bases de l'ARNm correspondant à un acide aminé ou à un signal d'arrêt.</dd>
<dt>Anticodon</dt><dd>Triplet de l'ARNt complémentaire d'un codon.</dd>
<dt>Traduction</dt><dd>Synthèse d'une protéine par le ribosome à partir de l'ARNm.</dd>
</dl></section>
`,
  cartes: [
    { q: "Quel est le « dogme central » de la biologie moléculaire ?", r: "ADN → (transcription, noyau) → ARN messager → (traduction, ribosome) → protéine. L'ADN reste à l'abri ; seules des copies jetables en sortent." },
    { q: "Trois différences entre ARN et ADN ?", r: "L'ARN a un seul brin, le sucre ribose (avec un –OH supplémentaire, qui le rend fragile), et la base U à la place de T. Il survit de quelques minutes à quelques heures." },
    { q: "Qu'est-ce que la transcription ?", r: "La copie d'un gène en ARN messager par l'ARN polymérase, dans le noyau. Des facteurs de transcription fixés sur le promoteur lui indiquent où commencer." },
    { q: "Qu'est-ce que l'épissage ?", r: "Le retrait des introns de l'ARN et le raccordement des exons. L'épissage alternatif combine les exons (modules) de différentes façons : un gène peut produire plusieurs protéines." },
    { q: "Qu'est-ce qu'un codon ? Combien en existe-t-il ?", r: "Un mot de 3 bases sur l'ARNm qui code un acide aminé (ou STOP). Il en existe 4³ = 64. Avec 2 lettres, 16 mots ne suffiraient pas pour 20 acides aminés." },
    { q: "Codon START et codons STOP ?", r: "START : AUG (méthionine). STOP : UAA, UAG, UGA (aucun ARNt ne les reconnaît ; une protéine de libération décroche la chaîne)." },
    { q: "Pourquoi le code génétique est-il dit redondant ?", r: "Plusieurs codons codent le même acide aminé (61 codons pour 20). Une erreur sur la 3ᵉ lettre est souvent sans effet, et des codons voisins codent souvent des acides aminés ressemblants." },
    { q: "Pourquoi l'universalité du code génétique est-elle importante ?", r: "C'est un argument en faveur d'un ancêtre commun à tous les êtres vivants, et elle permet de faire produire des protéines humaines par des bactéries." },
    { q: "Rôle des ARN de transfert ?", r: "Apporter le bon acide aminé au ribosome, en reconnaissant le codon grâce à leur anticodon complémentaire. Ce sont des enzymes spécialisées qui les chargent du bon acide aminé." },
    { q: "Pourquoi l'ARN est-il moins stable que l'ADN ?", r: "Le –OH supplémentaire de son ribose peut attaquer sa propre chaîne et la couper ; le désoxyribose de l'ADN n'en possède pas. En outre, des enzymes qui dégradent l'ARN sont présentes partout." },
    { q: "Pourquoi l'ADN utilise-t-il T et non U ?", r: "Un C endommagé se transforme spontanément en U. Dans l'ADN, tout U est donc une erreur facile à repérer et à réparer ; T (un U marqué d'un CH₃) lève l'ambiguïté." },
    { q: "Pourquoi les hormones stéroïdes agissent-elles dans le noyau ?", r: "Petites et peu polaires (dérivées du cholestérol), elles traversent la membrane, se fixent sur un récepteur qui est un facteur de transcription et modifient la lecture de gènes (effet lent : plusieurs heures)." },
    { q: "À quoi servent la coiffe et la queue poly-A de l'ARNm ?", r: "Protéger ses extrémités contre les enzymes qui le dégradent, permettre sa sortie du noyau et indiquer au ribosome où démarrer." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Soit le fragment d'ARN messager <span class='formule'>AUG UUU GGC UAA</span>. Sachant que UUU code la phénylalanine et GGC la glycine, donner la chaîne d'acides aminés produite et expliquer ce qui se passe au quatrième codon.</p>",
      reponse: "<ul><li>AUG → méthionine (START), UUU → phénylalanine, GGC → glycine.</li><li>Chaîne : <b>Met – Phe – Gly</b>.</li><li>UAA est un codon <b>STOP</b> : aucun ARNt ne lui correspond. Un facteur de libération se fixe ; le ribosome libère la protéine et se détache de l'ARN.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Une mutation remplace une seule lettre dans un gène. Décrire trois conséquences possibles, très différentes selon la position et la lettre concernées.</p>",
      indice: "Penser à la redondance du code, au remplacement d'un acide aminé et aux codons STOP.",
      reponse: "<ul><li><b>Mutation silencieuse</b> : le nouveau codon code le même acide aminé (souvent un changement de la 3ᵉ lettre). La protéine est identique.</li><li><b>Mutation faux-sens</b> : un acide aminé est remplacé par un autre. Effet nul si les deux se ressemblent ou si la zone est peu importante, effet grave si elle touche une zone clé (exemple : la drépanocytose, chapitre 4).</li><li><b>Mutation non-sens</b> : le codon devient un STOP. La protéine est tronquée, en général non fonctionnelle (c'est le cas de certaines formes de mucoviscidose).</li><li>Par ailleurs, l'ajout ou la suppression d'une seule lettre décale tout le « cadre de lecture » : tous les codons suivants sont faux, ce qui est souvent catastrophique.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>Pourquoi la cellule passe-t-elle par un intermédiaire, l'ARN messager, au lieu de traduire directement l'ADN ? Présenter au moins trois avantages de ce système.</p>",
      reponse: "<ul><li><b>Protection de l'original</b> : l'ADN reste à l'abri dans le noyau. On ne prête pas le manuscrit original, on en fait des photocopies.</li><li><b>Amplification</b> : un seul gène peut être transcrit en centaines d'ARNm, chacun traduit par de nombreux ribosomes ; la production est rapide et abondante.</li><li><b>Contrôle fin et réactivité</b> : l'ARNm étant de courte durée, la cellule ajuste très vite la production en transcrivant plus ou moins, puis en arrêtant.</li><li><b>Maturation</b> : l'épissage alternatif permet d'obtenir plusieurs protéines à partir d'un seul gène.</li><li>Les vaccins à ARNm exploitent précisément ce système : ils fournissent une « photocopie » temporaire, sans toucher à l'original.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 11 ============================ */
{
  id: 'c11', partie: 3, num: 11, emoji: '🌳',
  titre: 'Mutations, hérédité et évolution',
  sousTitre: "Pourquoi l'on ressemble à ses parents sans leur être identique",
  duree: '40 min',
  contenu: `
<div class="objectifs"><span class="box-title">Objectifs du chapitre</span><ul>
<li>Identifier les origines des mutations et distinguer mutations somatiques et germinales.</li>
<li>Expliquer comment la méiose et la fécondation créent des individus uniques.</li>
<li>Appliquer les notions d'allèle dominant, récessif et codominant, y compris pour les gènes du chromosome X.</li>
<li>Comprendre le mécanisme de la sélection naturelle et l'illustrer par des exemples actuels.</li>
</ul></div>

<p>Un enfant ressemble à ses parents sans jamais être leur copie. Cette double observation repose sur deux mécanismes : l'ADN se transmet fidèlement, mais il change parfois (les mutations) et se trouve rebattu à chaque génération (la reproduction sexuée). Ce chapitre examine ces sources de variation, les règles qui gouvernent leur transmission, puis la manière dont l'environnement les trie au fil des générations : l'évolution.</p>

<h3>1. Les mutations : les « fautes de frappe » de l'ADN</h3>
<p>Une <strong>mutation</strong> est une modification de la séquence de l'ADN. Elle peut résulter d'<strong>erreurs de copie</strong> lors de la réplication, spontanées et inévitables (chapitre 9), ou de l'action d'agents <strong>mutagènes</strong> : rayons UV, rayons X, certaines substances chimiques (goudrons de la fumée de tabac, aflatoxines produites par des moisissures, composés formés dans la viande très grillée).</p>
<p>Les rayons UV agissent de façon précise. Les bases de l'ADN, avec leurs cycles d'atomes, absorbent la lumière ultraviolette (vers 260 nm) mais laissent passer la lumière visible. Un photon UV apporte assez d'énergie pour exciter les électrons d'une base, qui deviennent capables de former des liaisons covalentes avec la base voisine. Deux T voisins sur un même brin se soudent alors en un <strong>dimère</strong>, qui forme une bosse et déforme l'hélice. Lorsque l'ADN polymérase rencontre cette bosse, elle ne sait plus quoi copier et se trompe souvent. Si la réparation échoue, l'erreur s'installe : c'est l'une des principales causes des cancers de la peau. Les mutagènes chimiques procèdent autrement : leurs molécules, souvent planes, se glissent entre les barreaux de l'échelle, ou sont transformées par le foie en composés très réactifs qui se fixent sur les bases. Dans les deux cas, la copie devient erronée.</p>
<p>On distingue deux catégories de mutations selon la cellule touchée. Une mutation <strong>somatique</strong> survient dans une cellule du corps (peau, poumon) : elle ne concerne que les descendantes de cette cellule, ne se transmet pas aux enfants, et peut provoquer un cancer. Une mutation <strong>germinale</strong> survient dans un ovule ou un spermatozoïde : elle est transmise à l'enfant et se retrouve dans toutes ses cellules.</p>
<p>La plupart des mutations sont neutres, certaines sont nuisibles, et très rares sont celles qui procurent un avantage dans un environnement donné. Cette rareté s'explique aisément : une protéine est le produit de millions d'années de sélection et fonctionne déjà bien. Modifier au hasard une pièce d'une machine qui fonctionne a bien plus de chances de l'abîmer que de l'améliorer. Mais si l'environnement change (apparition d'un antibiotique, nouveau climat), une mutation jusque-là inutile peut devenir précieuse.</p>

<h3>2. La reproduction sexuée : un grand brassage</h3>
<p>Les ovules et les spermatozoïdes, ou <strong>gamètes</strong>, sont produits par une division particulière, la <strong>méiose</strong>, qui fait passer les cellules de 46 à <strong>23 chromosomes</strong>, soit un exemplaire de chaque paire. À la fécondation, 23 + 23 redonnent 46 : l'enfant reçoit la moitié de ses chromosomes de chaque parent. Sans cette réduction, le nombre de chromosomes doublerait à chaque génération (92, puis 184…).</p>
<p>Deux mécanismes rendent chaque gamète unique. Le premier est le <strong>brassage des chromosomes</strong> : pour chaque paire, le hasard décide si le gamète reçoit l'exemplaire d'origine paternelle ou maternelle, ce qui offre 2²³, soit environ 8 millions de combinaisons. Le second est le <strong>crossing-over</strong> : avant de se séparer, les chromosomes d'une même paire échangent des segments, si bien que chaque chromosome transmis est une mosaïque inédite. En conséquence, hormis les vrais jumeaux, deux enfants des mêmes parents ne sont jamais génétiquement identiques.</p>
<p>Le succès de ce mode de reproduction, coûteux et compliqué, est longtemps resté une énigme : une femelle qui se clonerait transmettrait la totalité de ses gènes, au lieu de la moitié, sans avoir besoin de partenaire. L'explication principale réside dans la diversité. Les microbes et les parasites évoluent sans cesse ; une population de clones constitue une cible unique, qu'un seul parasite bien adapté peut décimer. Une population diversifiée compte toujours des individus résistants. Le brassage permet en outre de réunir chez un même individu des mutations favorables apparues chez des individus différents, et d'éliminer plus facilement les mutations nuisibles.</p>

<figure data-schema="crossing-over"></figure>

<h3>3. Les règles de l'hérédité : dominant et récessif</h3>
<p>Chaque individu possède deux allèles de chaque gène, un par parent. Lorsqu'ils diffèrent, un allèle <strong>dominant</strong> s'exprime même en un seul exemplaire, alors qu'un allèle <strong>récessif</strong> ne s'exprime qu'en deux exemplaires.</p>
<p>Ces comportements ont une explication moléculaire. Un allèle récessif est souvent une version inactive du gène. Or, pour la plupart des enzymes, la cellule en produit bien plus que nécessaire : avec la moitié de la quantité habituelle, la réaction reste suffisamment rapide, et le défaut est masqué. La personne est alors <strong>porteuse saine</strong> : elle n'est pas malade mais peut transmettre l'allèle. À l'inverse, un allèle est dominant soit parce qu'une demi-dose de protéine normale ne suffit pas (c'est le cas de certaines protéines de structure), soit parce que la protéine mutée sabote le travail de la protéine normale, par exemple au sein d'une équipe de plusieurs copies où un seul membre défectueux bloque l'ensemble. Les termes « dominant » et « récessif » ne renseignent donc ni sur la fréquence d'un allèle ni sur sa gravité, mais seulement sur ce qui se passe lorsqu'il est présent en un seul exemplaire.</p>
<div class="schema">Deux parents porteurs sains de la mucoviscidose (N = normal, m = muté) :

              Père :  N        m
  Mère :  N         NN       Nm
          m         Nm       mm

→ 1/4 NN (sain), 1/2 Nm (porteur sain), 1/4 mm (malade)</div>
<p>Environ une personne sur trente en France est porteuse saine de la mucoviscidose sans le savoir.</p>
<p>Le <strong>groupe sanguin</strong> offre un exemple complet. Le gène correspondant code une enzyme qui fixe un sucre à l'extrémité d'une courte chaîne de sucres, à la surface des globules rouges. L'allèle A ajoute un certain sucre, l'allèle B un autre ; l'allèle O porte une petite délétion qui rend l'enzyme inactive. Chez une personne AB, les deux enzymes fonctionnent et les deux sucres sont présents : A et B sont <strong>codominants</strong>. Chez une personne AO, l'enzyme A suffit à marquer les globules : O est récessif. Deux parents de groupe A, s'ils sont tous deux AO, peuvent donc avoir un enfant de groupe O.</p>
<p>Ces règles simples ne valent que pour les caractères gouvernés par un seul gène. La plupart des caractères (taille, couleur de peau, risque de diabète) dépendent de <strong>nombreux gènes</strong> et de l'<strong>environnement</strong>.</p>
<p>Les gènes portés par le <strong>chromosome X</strong> constituent un cas particulier. Les hommes (XY) n'en possèdent qu'un exemplaire : un allèle récessif s'exprime donc chez eux. C'est pourquoi le daltonisme et l'hémophilie touchent bien davantage les hommes. Une femme n'est atteinte que si ses deux chromosomes X portent l'allèle : pour un allèle de fréquence 1/12, environ un homme sur 12 est atteint, mais seulement une femme sur 144 environ (1/12 × 1/12).</p>

<figure data-schema="punnett"></figure>

<h3>4. L'évolution par sélection naturelle</h3>
<p>Le mécanisme proposé par Darwin repose sur trois constats simples :</p>
<ol>
<li><strong>Variation</strong> : les individus d'une même espèce diffèrent, grâce aux mutations et au brassage.</li>
<li><strong>Hérédité</strong> : une partie de ces différences se transmet.</li>
<li><strong>Sélection</strong> : dans un environnement donné, certaines variantes survivent ou se reproduisent mieux, et transmettent donc davantage leurs gènes.</li>
</ol>
<p>Génération après génération, les variantes avantageuses deviennent plus fréquentes. L'évolution n'a pas de but : elle ne « cherche » rien, elle résulte du tri, par l'environnement, de variations apparues au hasard.</p>
<p>Un tri aussi simple peut produire des organes complexes grâce au temps et à l'accumulation. Le hasard seul ne pourrait jamais assembler un œil d'un seul coup, mais la sélection conserve chaque petite amélioration, et la suivante part de là. Quelques cellules sensibles à la lumière valent mieux que rien ; une cuvette qui indique la direction de la lumière vaut mieux qu'une surface plane ; une ouverture étroite forme une image ; une lentille la rend nette. Toutes ces étapes existent encore chez différents animaux. Sur des milliers de générations, même un avantage de 1 % finit par s'imposer dans toute la population.</p>
<p>L'évolution s'observe d'ailleurs aujourd'hui même. La <strong>résistance aux antibiotiques</strong> en est l'exemple le plus préoccupant : parmi des milliards de bactéries, quelques-unes portent par hasard une mutation protectrice ; l'antibiotique élimine les autres, et les résistantes prolifèrent sans concurrence. D'où la nécessité de n'utiliser un antibiotique qu'en cas de besoin et de suivre la prescription. La <strong>digestion du lait</strong> à l'âge adulte en offre un autre exemple : chez la plupart des mammifères, la lactase s'éteint après le sevrage, mais dans les populations d'éleveurs (Europe du Nord, certaines régions d'Afrique de l'Est), des mutations maintenant la lactase se sont répandues en quelques milliers d'années, car boire du lait constituait un avantage.</p>
<div class="box vie"><span class="box-title">🌍 Drépanocytose et paludisme</span>Les porteurs d'un seul allèle de la drépanocytose sont en partie protégés contre le paludisme : le parasite vit dans les globules rouges, et ceux des porteurs, légèrement anormaux, l'hébergent mal et sont éliminés plus vite. C'est pourquoi cet allèle est fréquent dans les régions où le paludisme sévit. Le prix à payer est qu'un quart des enfants de deux porteurs sont malades ; la sélection maintient l'allèle tant que l'avantage des porteurs l'emporte.</div>

<figure data-schema="selection"></figure>

<h3>5. Une parenté universelle</h3>
<p>Un code génétique universel, des molécules communes (ATP, ribosomes, ADN), des gènes partagés : tout indique que les êtres vivants descendent d'un ancêtre commun ayant vécu il y a plus de 3,5 milliards d'années. L'être humain partage environ 98 à 99 % de son ADN avec le chimpanzé, et une part étonnante de ses gènes possède un équivalent chez la levure de boulanger.</p>

<section class="recap"><h3>Récapitulatif</h3>
<h4>Les idées essentielles</h4>
<ol>
<li>Les mutations proviennent d'erreurs de copie ou d'agents mutagènes (UV, tabac…) ; les UV soudent deux T voisins et provoquent des erreurs de copie.</li>
<li>Une mutation somatique touche le corps et n'est pas transmise ; une mutation germinale est transmise à l'enfant.</li>
<li>La plupart des mutations sont neutres ou nuisibles ; une mutation peut devenir avantageuse si l'environnement change.</li>
<li>La méiose produit des gamètes à 23 chromosomes ; le brassage des chromosomes et le crossing-over rendent chaque gamète unique.</li>
<li>Un allèle récessif est souvent inactif et masqué par une demi-dose suffisante ; un allèle dominant s'exprime en un seul exemplaire. A et B sont codominants, O est récessif.</li>
<li>Les allèles récessifs du chromosome X s'expriment beaucoup plus souvent chez les hommes.</li>
<li>Sélection naturelle = variation + hérédité + reproduction différentielle ; elle n'a pas de but et explique la résistance aux antibiotiques.</li>
</ol>
<h4>Vocabulaire</h4>
<dl>
<dt>Mutagène</dt><dd>Agent physique ou chimique qui augmente la fréquence des mutations.</dd>
<dt>Gamète</dt><dd>Cellule reproductrice (ovule ou spermatozoïde) à 23 chromosomes.</dd>
<dt>Méiose</dt><dd>Division cellulaire qui produit les gamètes en divisant par deux le nombre de chromosomes.</dd>
<dt>Crossing-over</dt><dd>Échange de segments entre les deux chromosomes d'une même paire lors de la méiose.</dd>
<dt>Codominance</dt><dd>Expression simultanée de deux allèles différents chez un même individu.</dd>
<dt>Porteur sain</dt><dd>Individu possédant un allèle récessif pathogène et un allèle normal, sans être malade.</dd>
</dl></section>
`,
  cartes: [
    { q: "Mutation somatique ou germinale : quelle différence ?", r: "Somatique : dans une cellule du corps, transmise seulement à ses cellules filles, pas aux enfants (peut causer un cancer). Germinale : dans un gamète, transmise à l'enfant et présente dans toutes ses cellules." },
    { q: "Comment les UV endommagent-ils l'ADN ?", r: "Les bases absorbent les UV ; l'énergie reçue permet à deux T voisins de se souder (dimère), ce qui déforme l'hélice. La polymérase se trompe en copiant : mutation, risque de cancer de la peau." },
    { q: "Qu'est-ce que la méiose ?", r: "La division qui produit les gamètes à 23 chromosomes (un exemplaire de chaque paire), avec un brassage génétique. Sans elle, le nombre de chromosomes doublerait à chaque génération." },
    { q: "Quels sont les deux mécanismes de brassage génétique ?", r: "La répartition au hasard des chromosomes de chaque paire (2²³ ≈ 8 millions de combinaisons) et le crossing-over (échange de segments entre chromosomes d'une même paire)." },
    { q: "Allèle dominant ou récessif : quelle différence ?", r: "Dominant : s'exprime en un seul exemplaire (une demi-dose ne suffit pas, ou la protéine mutée sabote la normale). Récessif : seulement en deux exemplaires (souvent une version inactive, masquée car une demi-dose suffit)." },
    { q: "Qu'est-ce qu'un porteur sain ?", r: "Une personne qui possède un allèle récessif pathogène et un allèle normal, qui produit assez de protéine. Elle n'est pas malade mais peut transmettre l'allèle." },
    { q: "Pourquoi le daltonisme touche-t-il surtout les hommes ?", r: "Le gène est porté par le chromosome X. Les hommes (XY) n'ont qu'un X : un seul allèle suffit. Une femme doit en avoir deux (fréquence au carré : ≈ 1/12 homme contre ≈ 1/144 femme)." },
    { q: "Les 3 ingrédients de la sélection naturelle ?", r: "Variation entre individus, hérédité de ces variations, survie ou reproduction différentielle selon l'environnement. Les petits avantages s'accumulent sur des milliers de générations." },
    { q: "Comment apparaît une résistance aux antibiotiques ?", r: "Quelques bactéries portent par hasard une mutation protectrice (avant tout traitement). L'antibiotique élimine les autres, et les résistantes prolifèrent sans concurrence : c'est de la sélection naturelle." },
    { q: "Pourquoi la plupart des mutations ne sont-elles pas avantageuses ?", r: "Une protéine est déjà optimisée par des millions d'années de sélection : modifier une pièce au hasard a bien plus de chances de l'abîmer que de l'améliorer." },
    { q: "Pourquoi la reproduction sexuée est-elle avantageuse ?", r: "Elle crée de la diversité : une population variée résiste mieux aux parasites qui évoluent, et le brassage réunit les mutations favorables et élimine plus facilement les nuisibles." },
    { q: "Comment fonctionnent les groupes sanguins A, B, O ?", r: "Le gène code une enzyme qui fixe un sucre sur les globules rouges : A et B ajoutent chacun un sucre différent (codominants), O est inactif (récessif)." },
    { q: "Pourquoi l'allèle de la drépanocytose est-il fréquent en zone de paludisme ?", r: "Les porteurs (un seul allèle) résistent mieux au paludisme : leurs globules rouges hébergent mal le parasite. Cet avantage maintient l'allèle malgré les enfants malades." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Un fumeur développe un cancer du poumon dû à des mutations causées par le tabac. Ses futurs enfants hériteront-ils de ces mutations ? Justifier.</p>",
      reponse: "<ul><li>Non : ces mutations sont <b>somatiques</b>. Elles se trouvent dans les cellules du poumon, et non dans les ovules ou les spermatozoïdes.</li><li>Seules les mutations présentes dans les cellules germinales sont transmises.</li><li>Nuance : on peut hériter d'une <b>prédisposition</b> génétique à certains cancers (comme les mutations BRCA1/2 pour le sein et l'ovaire), mais il s'agit alors d'une mutation présente dès la naissance dans toutes les cellules, et non d'une mutation acquise.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Deux parents aux yeux marron ont un enfant aux yeux bleus. Est-ce possible ? Expliquer à l'aide d'un modèle simplifié dominant/récessif. (La couleur des yeux dépend en réalité de plusieurs gènes, mais ce modèle convient ici.)</p>",
      reponse: "<ul><li>Oui. Dans le modèle simplifié, l'allèle « marron » (M) est dominant et l'allèle « bleu » (b) récessif.</li><li>Les deux parents peuvent être <b>Mb</b> : ils ont les yeux marron, mais portent chacun un allèle bleu masqué.</li><li>Chaque parent transmet M ou b avec une probabilité de 1/2. L'enfant a donc une chance sur quatre de recevoir b + b et d'avoir les yeux bleus.</li><li>La situation inverse (deux parents aux yeux bleus et un enfant aux yeux marron) est beaucoup plus rare dans ce modèle, mais pas impossible en réalité, précisément parce que plusieurs gènes interviennent.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>On entend parfois : « Les bactéries deviennent résistantes parce qu'elles s'habituent à l'antibiotique. » Expliquer pourquoi cette affirmation est fausse, et pourquoi interrompre un traitement trop tôt, ou prendre un antibiotique contre un rhume, favorise les résistances.</p>",
      reponse: "<ul><li>Les bactéries ne « s'habituent » pas : un individu ne change pas pour s'adapter. Les mutations (ou les gènes échangés entre bactéries) qui confèrent la résistance existent <b>déjà, par hasard</b>, chez quelques-unes.</li><li>L'antibiotique agit comme un <b>filtre</b> : il tue les bactéries sensibles, et les résistantes survivent puis se multiplient. C'est la population qui change, non l'individu.</li><li>Un arrêt trop précoce peut laisser survivre les bactéries les plus résistantes, qui repartent. (Les recommandations actuelles privilégient des durées adaptées, parfois plus courtes : il faut suivre la prescription.)</li><li>Un antibiotique pris contre un virus ne soigne rien, mais expose toutes les bactéries du corps (microbiote) à une sélection qui favorise les résistantes. Ces gènes de résistance peuvent ensuite passer à des bactéries dangereuses.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 12 ============================ */
{
  id: 'c12', partie: 3, num: 12, emoji: '🔬',
  titre: 'Les biotechnologies',
  sousTitre: 'PCR, insuline recombinante, CRISPR, vaccins ARNm, séquençage',
  duree: '35 min',
  contenu: `
<div class="objectifs"><span class="box-title">Objectifs du chapitre</span><ul>
<li>Expliquer le principe de la PCR et le rôle de chaque température.</li>
<li>Décrire la production d'une protéine humaine par des bactéries (ADN recombinant).</li>
<li>Comprendre le fonctionnement de CRISPR-Cas9 et les enjeux éthiques de la modification génétique.</li>
<li>Expliquer le principe des vaccins à ARN messager et du séquençage.</li>
</ul></div>

<p>Connaître la structure de l'ADN ne suffit pas : c'est la capacité à le lire, le copier et le modifier qui a transformé la médecine depuis un demi-siècle. Chacun des outils présentés ici exploite directement une propriété étudiée dans les chapitres précédents : la complémentarité des bases, l'universalité du code génétique, la stabilité de certaines enzymes.</p>

<h3>1. La PCR : copier l'ADN par milliards</h3>
<p>La <strong>PCR</strong> (réaction de polymérisation en chaîne) permet de multiplier un fragment d'ADN précis jusqu'à en obtenir des milliards de copies en une à deux heures. Elle répète un cycle de trois températures, dont chacune a une justification précise.</p>
<ol>
<li>À <strong>95 °C</strong>, les deux brins se séparent : l'agitation thermique l'emporte sur les liaisons hydrogène des barreaux, tandis que les liaisons covalentes des montants résistent.</li>
<li>Vers <strong>55-60 °C</strong>, de courtes séquences de départ, les <strong>amorces</strong>, s'apparient à leurs séquences complémentaires. Le refroidissement permet aux liaisons hydrogène de se reformer ; il reste toutefois modéré, pour que seules les paires parfaites, d'une vingtaine de lettres, tiennent. Une amorce de 20 lettres a toutes les chances d'être unique dans un génome de 3 milliards de lettres, puisqu'il existe 4²⁰, soit environ 1 000 milliards, combinaisons possibles.</li>
<li>À <strong>72 °C</strong>, une ADN polymérase recopie chaque brin à partir des amorces. Cette enzyme est incapable de démarrer un brin : elle ne fait qu'allonger un brin existant. C'est précisément ce qui rend la PCR si ciblée : seule la zone encadrée par les amorces est copiée.</li>
</ol>
<p>À chaque cycle, le nombre de copies <strong>double</strong> : après 30 cycles, 2³⁰, soit environ un milliard de copies. L'enzyme utilisée provient d'une bactérie des sources chaudes, <em>Thermus aquaticus</em> ; ses protéines, maintenues par davantage de liaisons internes, résistent aux passages répétés à 95 °C sans être dénaturées (chapitre 7), ce qui évite d'en rajouter à chaque cycle.</p>
<p>La PCR est utilisée pour les tests de dépistage viral (après conversion de l'ARN du virus en ADN), les tests de paternité, la police scientifique, le diagnostic des maladies génétiques et la détection de fraudes alimentaires.</p>

<figure data-schema="pcr"></figure>

<h3>2. L'ADN recombinant : faire produire des protéines humaines</h3>
<p>Le code génétique étant universel (chapitre 10), une bactérie peut lire un gène humain. La démarche comporte quatre étapes.</p>
<ol>
<li>Le gène de la protéine souhaitée, par exemple l'insuline humaine, est isolé.</li>
<li>Il est inséré dans un petit anneau d'ADN bactérien, un <strong>plasmide</strong>, grâce à des « ciseaux » et une « colle » moléculaires. Les ciseaux, les <strong>enzymes de restriction</strong>, proviennent de bactéries qui s'en servent pour découper l'ADN des virus ; chacune coupe au niveau d'une courte séquence précise. Coupés par la même enzyme, le gène et le plasmide présentent des extrémités compatibles qui s'apparient, et la colle, une <strong>ligase</strong>, les soude.</li>
<li>Le plasmide est introduit dans des bactéries ou des levures. Comme il porte aussi un gène de résistance à un antibiotique, l'ajout de cet antibiotique ne laisse survivre que les bactéries qui l'ont bien reçu.</li>
<li>Les bactéries se multiplient dans de grandes cuves et produisent la protéine humaine en quantité.</li>
</ol>
<p>Un gène humain ne peut cependant pas être utilisé tel quel : il contient des introns, et les bactéries ne savent pas réaliser l'épissage. On utilise donc une copie déjà épissée, obtenue en recopiant l'ARN messager en ADN. Avant 1982, l'<a data-mol="insuline">insuline</a> des personnes diabétiques était extraite de pancréas de porcs et de bœufs ; elle est désormais produite ainsi, de même que l'hormone de croissance, des facteurs de coagulation destinés aux hémophiles et de nombreux médicaments biologiques. La présure utilisée pour fabriquer la plupart des fromages est également souvent obtenue de cette façon.</p>

<h3>3. CRISPR-Cas9 : des ciseaux génétiques programmables</h3>
<p>CRISPR est à l'origine un système immunitaire bactérien dirigé contre les virus. Emmanuelle Charpentier et Jennifer Doudna (prix Nobel 2020) l'ont transformé en outil. La protéine <strong>Cas9</strong> coupe l'ADN ; elle est guidée par un court <strong>ARN guide</strong>, programmé pour reconnaître par complémentarité une séquence précise de 20 lettres parmi les milliards du génome.</p>
<p>C'est cette programmation qui a rendu CRISPR révolutionnaire. Auparavant, viser un nouvel endroit du génome exigeait de concevoir une nouvelle protéine, au prix de mois de travail ; avec CRISPR, il suffit d'écrire une nouvelle séquence de 20 lettres, ce qui est simple, rapide et peu coûteux.</p>
<p>Une fois l'ADN coupé, la cellule répare la coupure de deux façons. La réparation grossière recolle les extrémités en ajoutant ou en supprimant souvent une ou deux lettres ; comme le ribosome lit par groupes de trois, tout le texte situé après la coupure est décalé, les codons suivants perdent leur sens et un codon STOP apparaît rapidement : le gène est inactivé. La réparation fidèle recopie un modèle fourni par l'expérimentateur, ce qui permet de corriger ou de modifier le gène.</p>
<p>Les applications concernent la recherche (comprendre la fonction d'un gène en l'éteignant), l'agriculture et la médecine. Depuis fin 2023, un premier traitement fondé sur CRISPR est autorisé contre la drépanocytose et la bêta-thalassémie : les cellules souches sanguines du patient sont modifiées pour réactiver la production d'hémoglobine fœtale, puis réinjectées.</p>
<div class="box attention"><span class="box-title">⚖️ Questions éthiques</span>Modifier les cellules d'un patient (thérapie somatique) ne concerne que lui. Modifier un embryon (modification germinale) changerait l'ADN de toute sa descendance : c'est interdit dans la plupart des pays. En 2018, un chercheur chinois qui avait fait naître les premiers bébés génétiquement modifiés a été condamné à une peine de prison.</div>

<figure data-schema="crispr"></figure>

<h3>4. Les vaccins à ARN messager</h3>
<p>Plutôt que d'injecter un virus atténué ou inactivé, ou l'une de ses protéines, on injecte l'<strong>ARNm</strong> codant une protéine du virus (pour le Covid-19, la protéine Spike). Cet ARNm est enfermé dans de minuscules bulles de lipides, les nanoparticules lipidiques, qui fusionnent avec la membrane des cellules (chapitre 6). Cet emballage est indispensable : un ARN nu serait détruit en quelques secondes par les enzymes du sang et, fortement chargé négativement, il ne pourrait pas traverser la membrane, pour la même raison que les ions. C'est aussi pour protéger cet ARN fragile que les premiers vaccins devaient être conservés à très basse température.</p>
<p>Les ribosomes traduisent l'ARNm, la protéine virale est exposée et le système immunitaire apprend à la reconnaître (chapitre 18). L'ARNm est dégradé en quelques jours ; il ne pénètre pas dans le noyau et ne dispose d'aucune enzyme permettant de s'intégrer à l'ADN. Ce procédé présente un avantage majeur : un nouveau vaccin peut être conçu en quelques jours, en changeant simplement la séquence. Les travaux de Katalin Karikó et Drew Weissman sur ces ARNm ont été récompensés par le prix Nobel 2023.</p>

<h3>5. Le séquençage : lire le génome</h3>
<p>Le premier génome humain complet a demandé treize ans et environ trois milliards de dollars (projet achevé en 2003). Un génome se séquence aujourd'hui en une journée, pour quelques centaines d'euros. Dans la méthode la plus répandue, l'ADN est découpé en millions de petits fragments, recopiés simultanément avec des lettres marquées de couleurs différentes ; une caméra lit la couleur de chaque lettre ajoutée, puis un ordinateur réassemble les fragments d'après leurs chevauchements, comme un puzzle géant. Le séquençage permet :</p>
<ul>
<li>de diagnostiquer en quelques semaines, au lieu de plusieurs années, des maladies rares chez l'enfant ;</li>
<li>d'analyser les mutations d'une tumeur pour choisir un traitement ciblé ;</li>
<li>de suivre l'apparition de nouveaux variants viraux ;</li>
<li>d'adapter certains médicaments au profil génétique du patient (pharmacogénétique) : certaines personnes transforment par exemple la codéine trop vite ou trop lentement.</li>
</ul>

<h3>6. Les OGM</h3>
<p>Un <strong>organisme génétiquement modifié</strong> a reçu un gène d'une autre espèce ou une modification ciblée : maïs produisant une protéine insecticide (Bt), riz enrichi en précurseur de la vitamine A (« riz doré »), bactéries productrices de médicaments. Les débats portent surtout sur l'environnement, l'agriculture et l'économie (brevets, dépendance des agriculteurs), davantage que sur la toxicité directe des aliments autorisés, évaluée au cas par cas.</p>

<section class="recap"><h3>Récapitulatif</h3>
<h4>Les idées essentielles</h4>
<ol>
<li>La PCR alterne 95 °C (séparation des brins), 55-60 °C (fixation des amorces) et 72 °C (élongation) ; le nombre de copies double à chaque cycle.</li>
<li>Les amorces sont indispensables car la polymérase ne sait qu'allonger un brin existant ; elles rendent la PCR spécifique. L'enzyme thermostable résiste à 95 °C.</li>
<li>L'ADN recombinant exploite l'universalité du code : un gène sans introns, inséré dans un plasmide, est exprimé par des bactéries.</li>
<li>CRISPR-Cas9 coupe l'ADN à un endroit choisi grâce à un ARN guide de 20 lettres ; la réparation inactive ou corrige le gène.</li>
<li>La modification somatique ne concerne que le patient ; la modification germinale, transmissible, est interdite dans la plupart des pays.</li>
<li>Les vaccins à ARNm font produire une protéine virale par nos cellules, sans toucher à l'ADN.</li>
<li>Le séquençage, devenu rapide et bon marché, sert au diagnostic, à la cancérologie et à la surveillance des virus.</li>
</ol>
<h4>Vocabulaire</h4>
<dl>
<dt>Amorce</dt><dd>Court fragment d'ADN complémentaire du début de la zone à copier.</dd>
<dt>Plasmide</dt><dd>Petit anneau d'ADN bactérien utilisé comme véhicule pour un gène.</dd>
<dt>Enzyme de restriction</dt><dd>Enzyme bactérienne qui coupe l'ADN au niveau d'une séquence précise.</dd>
<dt>Ligase</dt><dd>Enzyme qui soude deux fragments d'ADN.</dd>
<dt>ARN guide</dt><dd>ARN qui conduit Cas9 vers une séquence précise par complémentarité.</dd>
<dt>Décalage du cadre de lecture</dt><dd>Ajout ou suppression de lettres qui décale la lecture par triplets et rend la suite du gène incohérente.</dd>
</dl></section>
`,
  cartes: [
    { q: "Principe de la PCR ?", r: "Cycles de 3 températures : 95 °C (les liaisons H cèdent, les brins se séparent), ~55 °C (les amorces s'apparient à la zone ciblée), 72 °C (la polymérase allonge les amorces). Le nombre de copies double à chaque cycle." },
    { q: "Pourquoi l'enzyme de la PCR provient-elle d'une bactérie des sources chaudes ?", r: "Ses protéines sont adaptées à la chaleur (davantage de liaisons internes) : elle résiste aux passages répétés à 95 °C sans être dénaturée, ce qui évite d'en rajouter à chaque cycle." },
    { q: "Comment l'insuline humaine est-elle produite aujourd'hui ?", r: "Une copie du gène sans introns est insérée dans un plasmide (enzymes de restriction + ligase), introduit dans des bactéries ou des levures. Celles-ci la fabriquent car le code génétique est universel." },
    { q: "Comment fonctionne CRISPR-Cas9 ?", r: "Un ARN guide de 20 lettres reconnaît par complémentarité une séquence précise. Cas9 coupe à cet endroit, puis la cellule répare : grossièrement (le gène est inactivé) ou en recopiant un modèle fourni (le gène est corrigé)." },
    { q: "Comment fonctionne un vaccin à ARNm ?", r: "Un ARNm, protégé dans des nanoparticules lipidiques (sinon détruit et incapable de traverser la membrane), est traduit par nos ribosomes en une protéine du virus. Le système immunitaire apprend à la reconnaître." },
    { q: "L'ARNm d'un vaccin peut-il modifier notre ADN ?", r: "Non : il reste dans le cytoplasme, ne pénètre pas dans le noyau, ne dispose d'aucune enzyme pour se convertir en ADN ou s'intégrer, et il est dégradé en quelques jours." },
    { q: "Thérapie génique somatique ou germinale : quelle différence ?", r: "Somatique : modifie les cellules d'un patient, sans transmission. Germinale : modifie un embryon ou des gamètes, transmise aux descendants (interdite dans la plupart des pays)." },
    { q: "Pourquoi la PCR a-t-elle besoin d'amorces ?", r: "L'ADN polymérase ne sait pas démarrer un brin : elle ne fait qu'allonger un brin existant. Les amorces (≈ 20 lettres, uniques dans le génome) définissent la zone copiée." },
    { q: "Pourquoi CRISPR a-t-il révolutionné la génétique ?", r: "Pour viser un nouvel endroit, il suffit d'écrire un nouvel ARN guide de 20 lettres, au lieu de concevoir une nouvelle protéine : simple, rapide et peu coûteux." },
    { q: "Pourquoi ajouter ou retirer une lettre inactive-t-il un gène ?", r: "Le ribosome lit par groupes de 3 : tout ce qui suit est décalé, les codons perdent leur sens et un STOP apparaît vite (décalage du cadre de lecture)." },
    { q: "Pourquoi ne peut-on pas introduire un gène humain brut dans une bactérie ?", r: "Il contient des introns, et les bactéries ne savent pas réaliser l'épissage. On utilise une copie sans introns, obtenue à partir de l'ARNm." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Une PCR démarre avec 10 molécules d'ADN cible. Combien en obtient-on après 10 cycles ? Après 20 ? Expliquer pourquoi un test PCR peut détecter un virus présent en très faible quantité.</p>",
      reponse: "<ul><li>Le nombre double à chaque cycle : 10 × 2¹⁰ = 10 × 1 024 ≈ <b>10 000</b> après 10 cycles ; 10 × 2²⁰ ≈ <b>10 millions</b> après 20 cycles.</li><li>Cette croissance exponentielle permet de partir de quelques copies et d'atteindre une quantité détectable (en général par fluorescence).</li><li>Les amorces étant spécifiques d'une séquence du virus, seul l'ADN cible est amplifié : le test est à la fois sensible et spécifique.</li><li>Revers : une contamination infime du laboratoire peut aussi être amplifiée, d'où des précautions très strictes.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Expliquer pourquoi une bactérie peut fabriquer de l'insuline humaine, mais pas n'importe quelle protéine humaine. S'appuyer sur le trajet de l'insuline décrit au chapitre 5 et sur les modifications qu'elle y subit.</p>",
      indice: "Les bactéries n'ont ni réticulum, ni Golgi, ni épissage.",
      reponse: "<ul><li>Grâce au code universel, une bactérie peut traduire la séquence d'un gène humain.</li><li>Mais elle ne possède pas de noyau (donc pas d'épissage : il faut lui fournir une version du gène <b>sans introns</b>), ni réticulum, ni Golgi. Elle ne peut donc pas réaliser certaines modifications : ajout de sucres, découpage, assemblage correct de plusieurs chaînes.</li><li>Pour l'insuline, on contourne la difficulté : les chaînes sont produites, puis assemblées et modifiées chimiquement ou enzymatiquement. On peut aussi utiliser des levures (eucaryotes).</li><li>Pour les protéines plus complexes (beaucoup d'anticorps thérapeutiques), on utilise des cellules de mammifères en culture, plus coûteuses mais capables de toutes les modifications.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>Supposons qu'il soit possible, grâce à CRISPR, de corriger chez un embryon une mutation responsable d'une maladie grave. Présenter deux arguments favorables et deux arguments défavorables (scientifiques et éthiques), puis formuler une position argumentée.</p>",
      reponse: "<p>Il n'existe pas de réponse unique ; voici des éléments de réflexion.</p><ul><li><b>Arguments favorables</b> : éviter une souffrance grave à l'enfant ; éviter la transmission de la maladie à toute sa descendance.</li><li><b>Arguments défavorables (scientifiques)</b> : risque de coupures « hors cible » ailleurs dans le génome ; risque de mosaïcisme (toutes les cellules ne sont pas corrigées) ; effets inconnus à long terme ; existence d'alternatives (diagnostic préimplantatoire lors d'une FIV pour choisir un embryon non atteint).</li><li><b>Arguments défavorables (éthiques)</b> : l'enfant et ses descendants ne peuvent pas consentir ; la frontière entre « soigner » et « améliorer » (taille, intelligence…) est floue ; risque d'inégalités entre ceux qui pourraient y accéder et les autres.</li><li>Une position argumentée distingue souvent la thérapie <b>somatique</b>, largement acceptée, de la modification <b>germinale</b>, beaucoup plus controversée.</li></ul>" }
  ]
}
);
