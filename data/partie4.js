window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push(

/* ============================ CHAPITRE 13 ============================ */
{
  id: 'c13', partie: 4, num: 13, emoji: '📡',
  titre: 'Récepteurs et messagers',
  sousTitre: 'Comment une molécule transmet un ordre à une cellule',
  duree: '40 min',
  contenu: `
<p>Tes 30 000 milliards de cellules doivent se coordonner : accélérer le cœur quand tu as peur, libérer du sucre quand tu as faim, déclencher l'inflammation quand tu te coupes. Elles communiquent par <strong>messages chimiques</strong>. Et ce chapitre est la clé pour comprendre comment fonctionnent la grande majorité des <strong>médicaments</strong>.</p>

<h3>1. Le principe : un messager, un récepteur, une réponse</h3>
<ol>
  <li>Une cellule libère une molécule-signal : le <strong>ligand</strong> (hormone, neurotransmetteur, facteur de croissance…).</li>
  <li>Ce ligand se fixe sur un <strong>récepteur</strong>, une protéine de la cellule cible, grâce à une forme complémentaire (clé-serrure, chapitre 4).</li>
  <li>Le récepteur <strong>change de forme</strong>. Ce changement déclenche une cascade de réactions à l'intérieur de la cellule.</li>
  <li>La cellule <strong>répond</strong> : elle se contracte, sécrète, se divise, change ses gènes actifs…</li>
</ol>
<p>Point essentiel : une cellule ne réagit à un messager <strong>que si elle possède le récepteur correspondant</strong>. L'adrénaline circule partout dans le sang, mais elle n'agit que sur les cellules équipées de récepteurs à l'adrénaline. Et le même messager peut provoquer des effets différents selon le type de récepteur et de cellule : l'adrénaline accélère le cœur, mais dilate les bronches.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi un récepteur est-il si spécifique ?</span><p>Sa poche de fixation est un creux dont la forme, les charges et les zones hydrophobes correspondent à celles du ligand. Le ligand y tient par plusieurs liaisons faibles à la fois (liaisons hydrogène, attractions de charges, effet hydrophobe, chapitre 2). Une seule liaison faible ne suffirait pas à le retenir ; il en faut une dizaine, bien placées. Une molécule à peine différente (un atome déplacé) perd plusieurs de ces contacts et ne tient plus. C'est ce qui permet au récepteur de reconnaître son ligand au milieu de milliers d'autres molécules, à des concentrations parfois de l'ordre du milliardième de mole par litre.</p>
<p>Et pourquoi le même messager a-t-il des effets opposés ? Parce que le récepteur n'est que l'interrupteur : ce qui est branché derrière dépend de la cellule. L'adrénaline a plusieurs types de récepteurs (α, β1, β2…), reliés à des protéines G différentes. Dans le cœur, la cascade aboutit à plus de calcium et à des contractions plus fortes ; dans les muscles des bronches, elle aboutit au relâchement. Un même signal « danger » prépare ainsi tout le corps à l'effort.</p></div>

<h3>2. Les distances de communication</h3>
<ul>
  <li><strong>Endocrine</strong> (longue distance) : une <strong>hormone</strong> est libérée dans le sang et voyage dans tout le corps (insuline, adrénaline, œstrogènes, thyroxine). Effet lent à s'installer, mais durable : il faut le temps que l'hormone circule, et elle reste plusieurs minutes à plusieurs heures dans le sang avant d'être éliminée par le foie et les reins.</li>
  <li><strong>Paracrine</strong> (voisinage) : le signal agit sur les cellules voisines (histamine dans une allergie, prostaglandines dans l'inflammation).</li>
  <li><strong>Synaptique</strong> : un neurone libère un <strong>neurotransmetteur</strong> sur une cellule située à quelques nanomètres. Ultra-rapide et ultra-ciblé (chapitre 14).</li>
  <li><strong>Autocrine</strong> : la cellule se parle à elle-même (fréquent dans le système immunitaire, et détourné par certaines cellules cancéreuses pour s'autostimuler).</li>
</ul>

<h3>3. Deux grandes familles de messagers</h3>
<h4>Les messagers hydrophiles : ils restent dehors</h4>
<p>Les protéines (insuline), les petites molécules chargées (adrénaline, histamine, sérotonine) ne peuvent pas traverser la membrane (chapitre 6). Leurs récepteurs sont donc <strong>à la surface</strong> : ils traversent la membrane, avec une partie dehors pour capter le message et une partie dedans pour le transmettre.</p>
<h4>Les messagers hydrophobes : ils entrent</h4>
<p>Les hormones <strong>stéroïdes</strong> (cortisol, œstrogènes, testostérone), la vitamine D et les hormones thyroïdiennes traversent la membrane. Leurs récepteurs sont <strong>à l'intérieur</strong> de la cellule. Le couple hormone-récepteur se fixe directement sur l'ADN et allume ou éteint des gènes (chapitre 10). Effet plus lent (des heures) mais profond et durable.</p>
<p>Pourquoi les stéroïdes circulent-ils accrochés à des protéines dans le sang ? Justement parce qu'ils sont hydrophobes : seuls, ils se dissoudraient mal dans le plasma. Des protéines porteuses les transportent, comme des taxis, et ne libèrent qu'une petite fraction « libre », seule active. C'est aussi un réservoir qui lisse les variations.</p>

<h3>4. Les grands types de récepteurs membranaires</h3>
<ul>
  <li><strong>Récepteurs-canaux</strong> : le récepteur est lui-même un canal ionique. Le ligand l'ouvre, et des ions passent. Réponse en millisecondes. Exemple : le récepteur nicotinique de l'acétylcholine (muscles), le récepteur GABA-A (calme le cerveau).</li>
  <li><strong>Récepteurs couplés aux protéines G</strong> (RCPG) : la plus grande famille, environ 800 chez l'humain, et la cible d'environ <strong>un tiers des médicaments</strong>. Le ligand active une protéine G à l'intérieur, qui déclenche la production de <strong>seconds messagers</strong>. Comment ? Au repos, la protéine G tient une molécule de GDP. Le récepteur activé lui fait lâcher ce GDP et prendre un GTP à la place : elle change de forme, se détache et va activer une enzyme. Elle possède aussi un « minuteur » : elle transforme lentement son GTP en GDP, et s'éteint toute seule au bout de quelques secondes. Le signal ne reste donc pas allumé indéfiniment. Exemples : récepteurs de l'adrénaline, de la dopamine, de la sérotonine, des opioïdes, de l'histamine, et ceux de l'odorat et du goût.</li>
  <li><strong>Récepteurs-enzymes</strong> : le ligand active une enzyme accrochée au récepteur (souvent une kinase, qui ajoute des phosphates). Exemple : le récepteur de l'insuline, ceux des facteurs de croissance. Beaucoup de médicaments anticancéreux modernes bloquent ce type de récepteurs.</li>
</ul>

<figure data-schema="recepteurs"></figure>

<h3>5. Les seconds messagers et l'amplification</h3>
<p>Le ligand (le « premier messager ») ne rentre pas dans la cellule. À l'intérieur, le récepteur active des enzymes qui fabriquent en masse de petites molécules relais : les <strong>seconds messagers</strong>. Les plus connus sont l'<strong>AMP cyclique</strong> (AMPc) et le <strong>calcium</strong> (Ca²⁺).</p>
<p>Chaque étape multiplie le signal : 1 molécule d'adrénaline → 1 récepteur → des dizaines de protéines G → des centaines d'AMPc → des milliers d'enzymes activées → des millions de molécules de glucose libérées par le foie. C'est une <strong>cascade d'amplification</strong>. Voilà pourquoi une quantité infime d'hormone a des effets puissants en quelques secondes.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi passer par un second messager, plutôt que de faire entrer l'hormone ?</span><p>D'abord parce que l'hormone hydrophile ne peut pas entrer (chapitre 6). Ensuite parce que ce relais offre trois avantages : l'<strong>amplification</strong> (chaque étape est une enzyme qui agit des centaines de fois), la <strong>diffusion</strong> rapide du signal dans toute la cellule (une petite molécule comme l'AMPc ou le Ca²⁺ se répand en une fraction de seconde), et l'<strong>intégration</strong> : plusieurs récepteurs différents peuvent agir sur le même second messager, et la cellule fait la somme des signaux reçus.</p>
<p>Pourquoi le calcium est-il un si bon signal ? La cellule le pompe en permanence hors du cytosol et dans des réserves (le réticulum) : sa concentration dans le cytosol est environ 10 000 fois plus faible que dehors. Il suffit donc d'ouvrir quelques canaux pour que sa concentration grimpe brusquement, un signal très net. Et il s'arrête dès que les pompes le refoulent.</p></div>
<div class="box analogie"><span class="box-title">🔭 Analogie</span>Le ligand est un coup de fil au standard (le récepteur). La standardiste prévient 10 chefs de service (protéines G), qui envoient chacun 100 mails (AMPc), lus par toute l'entreprise (enzymes). Un seul appel mobilise des milliers de personnes.</div>

<figure data-schema="cascade"></figure>

<h3>6. Agonistes et antagonistes : comment agissent les médicaments</h3>
<p>Un médicament qui cible un récepteur imite ou bloque le ligand naturel :</p>
<ul>
  <li><strong>Agoniste</strong> : se fixe et <strong>active</strong> le récepteur, comme le ligand naturel. Une fausse clé qui ouvre la serrure. Ex : la morphine active les récepteurs opioïdes (comme les endorphines) ; le salbutamol (Ventoline) active les récepteurs de l'adrénaline des bronches.</li>
  <li><strong>Antagoniste</strong> : se fixe <strong>sans activer</strong>, et empêche le ligand naturel de venir. Une clé qui entre dans la serrure mais ne tourne pas, et la bloque. Ex : les <a data-mol="cetirizine">antihistaminiques</a> bloquent les récepteurs de l'histamine ; les bêtabloquants bloquent ceux de l'adrénaline sur le cœur ; la naloxone bloque les récepteurs opioïdes (antidote des overdoses).</li>
</ul>
<p><div class="box pourquoi"><span class="box-title">🤔 Pourquoi une molécule active-t-elle le récepteur, et une autre, presque identique, le bloque-t-elle ?</span><p>Un récepteur n'est pas une serrure rigide : il oscille entre une forme « éteinte » et une forme « allumée ». Un agoniste s'accroche mieux à la forme allumée (ses liaisons faibles tombent pile quand le récepteur a cette forme) : en se fixant, il la stabilise, et le récepteur reste allumé. Un antagoniste s'accroche aussi bien, voire mieux, mais à la forme éteinte, ou sans favoriser aucune forme : il occupe la place sans déclencher le changement. Parfois, un seul groupe d'atomes fait la différence, en touchant ou non la partie du récepteur qui « bascule ». Entre les deux existent des <strong>agonistes partiels</strong>, qui allument le récepteur à moitié (la buprénorphine, utilisée contre la dépendance aux opioïdes, en est un).</p></div>
<p>L'<strong>affinité</strong> mesure la force avec laquelle une molécule s'accroche au récepteur. La naloxone, par exemple, a une affinité plus forte que la morphine pour le même récepteur : elle la déloge.</p>

<figure data-schema="agoniste-antagoniste"></figure>
<figure data-schema="adenosine-cafeine"></figure>
<figure data-schema="nicotine-ach"></figure>

<h3>7. Désensibilisation et tolérance</h3>
<p>Quand un récepteur est stimulé trop souvent ou trop fort, la cellule se protège : elle le désactive, ou retire une partie de ses récepteurs de la membrane (en les avalant par endocytose). C'est la <strong>désensibilisation</strong>. Il faut alors plus de molécule pour le même effet : c'est la <strong>tolérance</strong>. À l'arrêt, avec moins de récepteurs, le manque se fait sentir. C'est la base du <strong>sevrage</strong>.</p>
<div class="box pourquoi"><span class="box-title">🤔 Pourquoi la cellule se désensibilise-t-elle ?</span><p>Pour garder son équilibre (l'<strong>homéostasie</strong>). Une cellule ne cherche pas à répondre au maximum, mais à répondre aux <em>changements</em>. Si un signal est présent en permanence, il ne porte plus d'information. Mécaniquement : le récepteur activé trop longtemps est marqué par des phosphates (chapitre 7), ce qui attire une protéine (l'arrestine) qui bloque son accès à la protéine G, puis l'entraîne dans l'endocytose. Si la stimulation dure des semaines, la cellule fabrique aussi moins de récepteurs. À l'inverse, un récepteur bloqué en permanence (comme par la caféine) pousse la cellule à en fabriquer plus. Le corps s'adapte toujours de façon à « annuler » la substance : il faut alors la substance pour être normal, d'où le sevrage.</p></div>
<div class="box vie"><span class="box-title">🌍 Dans la vraie vie</span>
<ul>
<li><strong>Le café fait moins d'effet au bout de quelques semaines</strong> : le cerveau fabrique plus de récepteurs à l'adénosine pour compenser la <a data-mol="cafeine">caféine</a> qui les bloque. Le jour où tu arrêtes, tous ces récepteurs captent l'adénosine : fatigue et mal de tête de sevrage pendant quelques jours.</li>
<li><strong>Les décongestionnants nasaux en spray</strong> (vasoconstricteurs) : utilisés plus de quelques jours, ils créent une tolérance et un « effet rebond », avec un nez encore plus bouché à l'arrêt.</li>
<li><strong>Le diabète de type 2</strong> : les cellules répondent mal à l'insuline (résistance à l'insuline), en partie à cause de perturbations de la signalisation à l'intérieur de la cellule.</li>
</ul></div>
`,
  cartes: [
    { q: "Pourquoi une hormone n'agit-elle que sur certaines cellules ?", r: "Seules les cellules qui possèdent le récepteur correspondant peuvent y répondre. L'effet dépend aussi de ce que la cellule a « branché » derrière le récepteur." },
    { q: "Hormones hydrophiles vs stéroïdes : où sont leurs récepteurs ?", r: "Hydrophiles (insuline, adrénaline) : ne traversent pas la membrane, récepteurs en surface. Stéroïdes (cortisol, œstrogènes) : traversent la membrane, récepteurs intérieurs qui agissent sur les gènes (effet lent, durable)." },
    { q: "Qu'est-ce qu'un récepteur couplé aux protéines G (RCPG) ?", r: "La plus grande famille de récepteurs (≈ 1/3 des médicaments). Activé, il fait échanger GDP contre GTP à une protéine G, qui active une enzyme produisant des seconds messagers, puis s'éteint seule." },
    { q: "Qu'est-ce qu'un second messager ? Exemples ?", r: "Une petite molécule fabriquée ou libérée dans la cellule après l'activation du récepteur, qui diffuse vite et amplifie le signal. Ex : AMP cyclique, calcium." },
    { q: "Pourquoi une quantité infime d'hormone a-t-elle un grand effet ?", r: "Grâce à la cascade d'amplification : chaque étape est une enzyme qui active de nombreuses molécules de l'étape suivante (1 adrénaline → des millions de glucoses)." },
    { q: "Agoniste vs antagoniste ?", r: "Agoniste : se fixe et stabilise la forme active du récepteur (ex : morphine). Antagoniste : se fixe sans déclencher le changement de forme et bloque le ligand naturel (ex : antihistaminique)." },
    { q: "Qu'est-ce que la tolérance à une substance ?", r: "Après une stimulation répétée, la cellule désensibilise ou retire des récepteurs (homéostasie) : il faut plus de substance pour le même effet, et son arrêt provoque un manque." },
    { q: "Comment la naloxone sauve-t-elle d'une overdose d'opioïdes ?", r: "C'est un antagoniste à forte affinité : elle déloge les opioïdes de leurs récepteurs sans les activer, et la respiration repart." },
    { q: "Pourquoi un récepteur reconnaît-il si précisément son ligand ?", r: "Le ligand tient par une dizaine de liaisons faibles bien placées (forme, charges, zones hydrophobes). Une molécule un peu différente perd plusieurs contacts et ne tient plus." },
    { q: "Pourquoi l'adrénaline accélère-t-elle le cœur mais relâche-t-elle les bronches ?", r: "Elle agit sur différents types de récepteurs (β1 au cœur, β2 aux bronches), reliés à des cascades différentes selon la cellule." },
    { q: "Pourquoi le calcium est-il un bon second messager ?", r: "La cellule le maintient ≈ 10 000 fois moins concentré dans son cytosol que dehors : ouvrir quelques canaux suffit à créer un pic net, vite effacé par les pompes." },
    { q: "Qu'est-ce qu'un agoniste partiel ?", r: "Une molécule qui active le récepteur, mais moins fort que le ligand naturel, et qui empêche en partie les agonistes complets d'agir (ex : buprénorphine)." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>L'adrénaline accélère le cœur, mais dilate les bronches et contracte les vaisseaux de la peau. Comment une seule molécule peut-elle avoir des effets si différents ?</p>",
      reponse: "<ul><li>L'effet ne dépend pas seulement du messager, mais du <b>récepteur</b> et de la <b>cellule</b> qui le porte.</li><li>Il existe plusieurs types de récepteurs à l'adrénaline (α1, β1, β2…). Le cœur porte surtout des β1, les bronches des β2, les vaisseaux de la peau des α1. Chacun déclenche une cascade interne différente.</li><li>Et une même cascade produit des effets différents selon l'équipement de la cellule (muscle cardiaque, muscle des bronches…).</li><li>Cela permet aux médicaments de viser un récepteur précis : le salbutamol (Ventoline) vise les β2 des bronches pour soigner l'asthme, en touchant le moins possible le cœur.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Les bêtabloquants (comme le propranolol) sont parfois prescrits pour le trac avant un examen ou un concert. Ils ne réduisent pas l'anxiété dans la tête, mais les tremblements et le cœur qui bat. Explique ce mécanisme. Pourquoi sont-ils en général déconseillés aux asthmatiques ?</p>",
      indice: "Antagoniste. Et rappelle-toi les récepteurs β2 des bronches.",
      reponse: "<ul><li>Le stress libère de l'adrénaline, qui active les récepteurs β du cœur (accélération) et des muscles (tremblements).</li><li>Le bêtabloquant est un <b>antagoniste</b> : il occupe ces récepteurs sans les activer. L'adrénaline est bien là, mais elle ne peut plus agir. Les symptômes physiques diminuent, et du coup on ressent moins le stress.</li><li>Le propranolol bloque aussi les récepteurs <b>β2 des bronches</b>. Or l'adrénaline sert à garder les bronches ouvertes : chez un asthmatique, les bloquer peut déclencher une crise grave. C'est un effet secondaire parfaitement prévisible à partir du mécanisme.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>Une personne qui prend des somnifères depuis des mois les arrête brutalement, et dort encore plus mal qu'avant le traitement (insomnie de rebond, anxiété). Explique ce phénomène à l'échelle des récepteurs, et pourquoi les médecins recommandent un arrêt progressif.</p>",
      reponse: "<ul><li>Beaucoup de somnifères et d'anxiolytiques (benzodiazépines) renforcent l'effet du GABA, le principal neurotransmetteur calmant, sur ses récepteurs.</li><li>Stimulé en permanence, le cerveau s'adapte pour retrouver un équilibre : il rend ses récepteurs GABA moins sensibles, et renforce les systèmes excitateurs. C'est la <b>tolérance</b>.</li><li>Si on arrête d'un coup, le cerveau se retrouve avec un système calmant affaibli et un système excitateur renforcé, sans le médicament pour compenser : hyperexcitation, insomnie, anxiété, et dans les cas sévères des convulsions.</li><li>Un arrêt <b>progressif</b> laisse aux récepteurs le temps de retrouver leur sensibilité normale, étape par étape.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 14 ============================ */
{
  id: 'c14', partie: 4, num: 14, emoji: '⚡',
  titre: 'Le neurone et la synapse',
  sousTitre: 'Potentiel d\'action, neurotransmetteurs, et comment les drogues s\'en mêlent',
  duree: '45 min',
  contenu: `
<p>Ton cerveau contient environ <strong>86 milliards de neurones</strong>, chacun relié à des milliers d'autres : environ 100 000 milliards de connexions. Penser, bouger, ressentir, se souvenir : tout cela, ce sont des signaux électriques et chimiques. Voyons comment ils fonctionnent concrètement.</p>

<h3>1. Le neurone</h3>
<ul>
  <li>Les <strong>dendrites</strong> : des ramifications qui reçoivent les messages des autres neurones.</li>
  <li>Le <strong>corps cellulaire</strong> : il contient le noyau, et additionne les signaux reçus.</li>
  <li>L'<strong>axone</strong> : un long câble qui transmet le signal (jusqu'à 1 mètre, du bas du dos au gros orteil !). Il est souvent entouré d'une gaine isolante de graisse, la <strong>myéline</strong>.</li>
  <li>Les <strong>terminaisons</strong> de l'axone forment des <strong>synapses</strong> avec d'autres cellules.</li>
</ul>

<figure data-schema="neurone"></figure>

<h3>2. Le neurone au repos : une batterie chargée</h3>
<p>Grâce à la pompe Na⁺/K⁺ (chapitre 6), il y a beaucoup de <strong>Na⁺ dehors</strong> et beaucoup de <strong>K⁺ dedans</strong>. Au repos, des canaux laissent un peu fuir le K⁺ vers l'extérieur, ce qui rend l'intérieur négatif : environ <strong>–70 millivolts</strong>. C'est le <strong>potentiel de repos</strong>. Le neurone est comme un ressort tendu, prêt à se détendre.</p>
<p>Pourquoi environ –70 mV ? C'est la valeur à laquelle la charge négative de l'intérieur retient juste assez les ions K⁺ pour compenser leur tendance à sortir (chapitre 6). Elle n'atteint pas tout à fait l'équilibre du K⁺ (–90 mV), car quelques Na⁺ fuient aussi vers l'intérieur et la tirent un peu vers le haut.</p>

<h3>3. Le potentiel d'action : l'influx nerveux</h3>
<p>Quand un neurone reçoit assez de stimulations pour dépasser un <strong>seuil</strong> (environ –55 mV), il déclenche un signal électrique, le <strong>potentiel d'action</strong> :</p>
<ol>
  <li><strong>Dépolarisation</strong> : des canaux à sodium s'ouvrent brusquement. Le Na⁺ entre en masse (il était très concentré dehors). L'intérieur devient positif (+30 mV) en moins d'une milliseconde. Pourquoi si brusquement ? Parce que ces canaux s'ouvrent quand la membrane se dépolarise : le Na⁺ qui entre dépolarise davantage, ce qui ouvre encore plus de canaux, qui font entrer plus de Na⁺… C'est un emballement (une boucle de rétroaction positive), comme une avalanche. C'est aussi pour ça qu'il y a un seuil : en dessous, les quelques canaux ouverts ne suffisent pas à déclencher l'emballement, et les fuites de K⁺ ramènent le neurone au repos.</li>
  <li><strong>Repolarisation</strong> : les canaux à Na⁺ se ferment d'eux-mêmes (ils ont un « bouchon » intégré qui vient obstruer le pore une fraction de milliseconde après l'ouverture), et des canaux à potassium, plus lents, s'ouvrent. Le K⁺ sort, l'intérieur redevient négatif.</li>
  <li><strong>Période réfractaire</strong> : pendant un court instant, les canaux à Na⁺ ne peuvent pas se rouvrir. Cela empêche le signal de repartir en arrière : il ne va que dans un sens.</li>
</ol>
<p>Chaque zone qui se dépolarise déclenche la suivante : le signal se propage le long de l'axone comme une vague de dominos. Pourquoi le signal ne s'affaiblit-il pas en route, comme le courant dans un long fil ? Parce qu'il est <em>régénéré</em> à chaque point : chaque zone refait son propre potentiel d'action complet avec ses propres canaux et sa propre « batterie ». C'est du <strong>tout ou rien</strong> : un potentiel d'action est toujours de la même taille. L'intensité d'une sensation est codée par la <strong>fréquence</strong> des signaux (une douleur forte = des salves rapides), pas par leur taille.</p>
<p>Avec la myéline, le signal « saute » d'un trou de la gaine au suivant (les nœuds de Ranvier, où sont concentrés les canaux à sodium). Pourquoi est-ce plus rapide ? Sous la gaine, isolante et épaisse, le courant ne fuit presque pas à travers la membrane : il file à l'intérieur de l'axone jusqu'au nœud suivant, où il suffit à déclencher un nouveau potentiel d'action. Au lieu de régénérer le signal à chaque micromètre (lent), on ne le régénère que tous les millimètres environ : il peut atteindre <strong>120 m/s</strong> (430 km/h), contre environ 1 m/s sans myéline. Dans la <strong>sclérose en plaques</strong>, le système immunitaire attaque la myéline : les signaux ralentissent ou se perdent.</p>
<div class="box vie"><span class="box-title">💊 Les anesthésiques locaux</span>La <a data-mol="lidocaine">lidocaïne</a> du dentiste bloque les canaux à sodium des nerfs. Sans entrée de Na⁺, pas de potentiel d'action : le message de douleur ne part jamais vers le cerveau. Certaines toxines (comme la tétrodotoxine du poisson-globe) bloquent ces mêmes canaux, mais partout, ce qui paralyse les muscles respiratoires.</div>

<figure data-schema="potentiel-action"></figure>

<h3>4. La synapse : le passage de l'électrique au chimique</h3>
<p>Les neurones ne se touchent pas : il reste un minuscule espace d'environ 20 nanomètres, la <strong>fente synaptique</strong>. Le signal doit le franchir sous forme chimique.</p>
<p>Pourquoi ce détour, plus lent qu'une connexion électrique directe (qui existe d'ailleurs, dans le cœur notamment) ? Parce que la synapse chimique est <strong>réglable</strong> : on peut y libérer plus ou moins de neurotransmetteur, ajouter ou retirer des récepteurs, choisir un effet excitateur ou inhibiteur, amplifier le signal. C'est ce qui permet au cerveau de calculer et d'apprendre. Le prix : environ 0,5 ms de délai par synapse, et une porte d'entrée pour les drogues.</p>
<ol>
  <li>Le potentiel d'action arrive au bout de l'axone et ouvre des canaux à <strong>calcium</strong>. Le Ca²⁺ entre (il est 10 000 fois plus concentré dehors).</li>
  <li>Le calcium déclenche la fusion de vésicules remplies de <strong>neurotransmetteurs</strong> avec la membrane (exocytose, chapitre 6).</li>
  <li>Les neurotransmetteurs diffusent à travers la fente et se fixent sur les <strong>récepteurs</strong> du neurone suivant.</li>
  <li>Selon le récepteur, cela <strong>excite</strong> ce neurone (le rapproche du seuil) ou l'<strong>inhibe</strong> (l'en éloigne). Ce n'est pas le neurotransmetteur qui décide, mais le canal qu'il ouvre : un canal qui laisse entrer du Na⁺ (charges +) dépolarise et excite ; un canal qui laisse entrer du Cl⁻ (charges –) ou sortir du K⁺ maintient l'intérieur négatif et inhibe. Le neurone fait en permanence la somme de milliers de signaux « plus » et « moins » ; il ne « tire » que si le total dépasse le seuil.</li>
  <li><strong>Arrêt du signal</strong> : le neurotransmetteur est soit détruit par une enzyme, soit <strong>recapturé</strong> par le neurone qui l'a libéré (des transporteurs le ré-aspirent pour le recycler). Cet arrêt rapide est indispensable : sans lui, le message continuerait après la fin du signal, et le neurone suivant ne pourrait plus distinguer deux messages successifs. Les gaz neurotoxiques (sarin) et certains insecticides bloquent l'enzyme qui détruit l'acétylcholine : les muscles restent contractés en permanence, jusqu'à la paralysie.</li>
</ol>
<div class="schema">  Neurone 1                  Neurone 2
  ─────────●  vésicules      ┌──────────
  axone    ●●  → → NT → → ▶ [récepteurs]
           ●   ← recapture   └──────────
          (fente synaptique ~20 nm)</div>
<p>Chaque étape (libération, récepteur, destruction, recapture) est une cible possible pour un médicament ou une drogue.</p>

<figure data-schema="synapse"></figure>

<h3>5. Les principaux neurotransmetteurs</h3>
<table>
<tr><th>Neurotransmetteur</th><th>Rôles principaux</th><th>Molécules qui le modifient</th></tr>
<tr><td><strong>Glutamate</strong></td><td>Le principal <strong>excitateur</strong> du cerveau ; apprentissage et mémoire</td><td>Kétamine (bloque un de ses récepteurs)</td></tr>
<tr><td><strong>GABA</strong></td><td>Le principal <strong>inhibiteur</strong>, calme l'activité</td><td>Alcool, benzodiazépines, somnifères (renforcent)</td></tr>
<tr><td><strong>Dopamine</strong></td><td>Motivation, envie, « anticipation de la récompense », mouvement</td><td>Cocaïne, amphétamines, nicotine (augmentent) ; antipsychotiques (bloquent)</td></tr>
<tr><td><strong>Sérotonine</strong></td><td>Humeur, anxiété, sommeil, appétit ; aussi très présente dans l'intestin</td><td>Antidépresseurs ISRS, MDMA</td></tr>
<tr><td><strong>Noradrénaline</strong></td><td>Vigilance, attention, réaction au stress</td><td>Certains antidépresseurs, amphétamines</td></tr>
<tr><td><strong>Acétylcholine</strong></td><td>Commande des muscles ; attention et mémoire</td><td>Nicotine (imite), botox (bloque la libération)</td></tr>
<tr><td><strong>Endorphines</strong></td><td>Antidouleur naturel, bien-être</td><td>Morphine, codéine (imitent)</td></tr>
</table>
<div class="box attention"><span class="box-title">💡 Nuance importante</span>On présente souvent la dopamine comme « l'hormone du plaisir » et la sérotonine comme « l'hormone du bonheur ». C'est très simplifié : la dopamine est surtout liée à la <strong>motivation</strong> et à l'apprentissage de ce qui mérite d'être recherché (le « vouloir » plus que le « aimer »). Et la dépression ne se résume pas à un manque de sérotonine : les ISRS augmentent la sérotonine dans la synapse en quelques heures, mais leur effet sur l'humeur met plusieurs semaines à apparaître, ce qui suggère qu'ils agissent surtout en déclenchant des adaptations plus lentes du cerveau (récepteurs, plasticité, nouveaux neurones).</div>

<figure data-schema="neurotransmetteurs"></figure>

<h3>6. Comment les substances agissent sur la synapse</h3>
<ul>
  <li><strong>Imiter</strong> le neurotransmetteur : la <a data-mol="nicotine">nicotine</a> active les récepteurs de l'acétylcholine ; la morphine ceux des endorphines.</li>
  <li><strong>Bloquer le récepteur</strong> : la <a data-mol="cafeine">caféine</a> bloque les récepteurs de l'adénosine (signal de fatigue).</li>
  <li><strong>Bloquer la recapture</strong> : le neurotransmetteur reste plus longtemps dans la fente. C'est le mécanisme des antidépresseurs ISRS comme la <a data-mol="sertraline">sertraline</a> (sur la sérotonine), et de la cocaïne (sur la dopamine, la noradrénaline et la sérotonine).</li>
  <li><strong>Forcer la libération</strong> : les amphétamines et la MDMA font sortir massivement les neurotransmetteurs des vésicules.</li>
  <li><strong>Renforcer un récepteur</strong> : l'<a data-mol="ethanol">alcool</a> et les benzodiazépines rendent les récepteurs GABA plus efficaces. Ces récepteurs sont des canaux à Cl⁻ ; les benzodiazépines se fixent sur un site à côté de celui du GABA et rendent le canal plus facile à ouvrir. Ils freinent donc tout le cerveau : c'est pour ça qu'associer alcool et somnifères est dangereux, les deux effets s'additionnent jusqu'à ralentir la respiration.</li>
  <li><strong>Bloquer la libération</strong> : la toxine botulique (Botox) empêche les vésicules d'acétylcholine de fusionner. Le muscle n'est plus commandé et se relâche.</li>
</ul>

<h3>7. La plasticité : le cerveau qui apprend</h3>
<p>Chaque fois que deux neurones s'activent ensemble, leur synapse se renforce : plus de récepteurs, plus de neurotransmetteurs, voire de nouvelles connexions. « Les neurones qui s'activent ensemble se connectent ensemble. » C'est la base physique de la mémoire. Comment la synapse « sait-elle » que les deux neurones s'activent ensemble ? Un récepteur du glutamate (NMDA) fait office de détecteur de coïncidence : il ne s'ouvre que si le glutamate est présent (le premier neurone parle) ET si le second neurone est déjà dépolarisé (il est actif), ce qui chasse un ion magnésium qui bouche son canal. Il laisse alors entrer du calcium, qui déclenche le renforcement de la synapse. Et c'est pour cela que la <strong>répétition espacée</strong> (les cartes de révision de cette appli !) fonctionne si bien : chaque rappel réussi, juste avant l'oubli, renforce les synapses concernées. Le sommeil joue aussi un rôle clé dans la consolidation.</p>
`,
  cartes: [
    { q: "Quel est le potentiel de repos d'un neurone, et d'où vient-il ?", r: "Environ –70 mV (intérieur négatif). Il vient surtout de la fuite de K⁺ (concentré dedans grâce à la pompe Na⁺/K⁺) par des canaux toujours ouverts ; un peu de Na⁺ qui fuit vers l'intérieur l'empêche d'atteindre –90 mV." },
    { q: "Que se passe-t-il pendant un potentiel d'action ?", r: "Au seuil, des canaux à Na⁺ s'ouvrent en emballement : le Na⁺ entre, l'intérieur devient positif (+30 mV). Puis ces canaux se bouchent et des canaux à K⁺ s'ouvrent : le K⁺ sort, l'intérieur redevient négatif." },
    { q: "Comment est codée l'intensité d'un stimulus dans un nerf ?", r: "Par la fréquence des potentiels d'action (qui sont « tout ou rien », toujours de même taille) et par le nombre de neurones recrutés." },
    { q: "Rôle de la myéline ?", r: "Gaine isolante : le courant ne fuit pas dessous et file jusqu'au nœud suivant, où le signal est régénéré. Il « saute » de nœud en nœud : jusqu'à 120 m/s au lieu d'≈ 1 m/s." },
    { q: "Comment agit la lidocaïne (anesthésie locale) ?", r: "Elle bloque les canaux à sodium des nerfs : pas d'entrée de Na⁺, pas de potentiel d'action, donc pas de message de douleur." },
    { q: "Les étapes de la transmission synaptique ?", r: "Arrivée du signal → entrée de Ca²⁺ → fusion des vésicules (exocytose) → les neurotransmetteurs diffusent et se fixent sur les récepteurs → arrêt rapide par dégradation ou recapture." },
    { q: "Principal neurotransmetteur excitateur et principal inhibiteur du cerveau ?", r: "Excitateur : glutamate (ouvre des canaux à Na⁺). Inhibiteur : GABA (ouvre des canaux à Cl⁻)." },
    { q: "Comment agissent les antidépresseurs ISRS ?", r: "Ils bloquent la recapture de la sérotonine : elle reste plus longtemps dans la fente. L'effet sur l'humeur met des semaines, signe d'adaptations plus lentes du cerveau." },
    { q: "Rôle principal de la dopamine (au-delà du « plaisir ») ?", r: "La motivation, l'anticipation de la récompense, l'apprentissage de ce qui mérite d'être recherché (« vouloir » plus que « aimer »). Et le contrôle du mouvement." },
    { q: "Comment agit le Botox ?", r: "Il empêche les vésicules d'acétylcholine de fusionner aux jonctions nerf-muscle : le muscle n'est plus commandé et se relâche." },
    { q: "Pourquoi le potentiel d'action a-t-il un seuil ?", r: "Les canaux à Na⁺ s'ouvrent avec la dépolarisation, qui en ouvre d'autres (emballement). Sous le seuil, trop peu s'ouvrent et les fuites de K⁺ ramènent le neurone au repos." },
    { q: "Pourquoi le signal nerveux ne s'affaiblit-il pas le long de l'axone ?", r: "Il est régénéré à chaque point (ou à chaque nœud) par les canaux locaux : chaque zone refait un potentiel d'action complet." },
    { q: "Qu'est-ce qui rend une synapse excitatrice ou inhibitrice ?", r: "Le canal ouvert par le récepteur : entrée de Na⁺ → dépolarisation (excitation) ; entrée de Cl⁻ ou sortie de K⁺ → l'intérieur reste négatif (inhibition)." },
    { q: "Pourquoi la synapse est-elle chimique plutôt qu'électrique ?", r: "Une synapse chimique est réglable (quantité libérée, nombre de récepteurs, effet + ou –), ce qui permet le calcul et l'apprentissage, au prix d'un petit délai." },
    { q: "Pourquoi associer alcool et benzodiazépines est-il dangereux ?", r: "Les deux renforcent les récepteurs GABA (freins du cerveau) : leurs effets s'additionnent jusqu'à ralentir la respiration." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Si tous les potentiels d'action ont la même taille, comment ton cerveau fait-il la différence entre une caresse et un coup ?</p>",
      reponse: "<ul><li>Par la <b>fréquence</b> des potentiels d'action : un stimulus fort déclenche des salves plus rapprochées.</li><li>Par le <b>nombre</b> de neurones activés : un coup active plus de récepteurs sur une surface plus grande.</li><li>Par le <b>type</b> de récepteurs et de fibres nerveuses activés : la peau a des capteurs différents pour le toucher léger, la pression, la douleur ou la température, chacun relié à des circuits différents.</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>La cocaïne bloque la recapture de la dopamine. Les antidépresseurs ISRS bloquent la recapture de la sérotonine. Même type de mécanisme… alors pourquoi l'un est-il une drogue très addictive avec un effet immédiat, et l'autre un médicament non addictif qui met plusieurs semaines à agir ?</p>",
      indice: "Pense au neurotransmetteur concerné, et à la vitesse et à l'intensité de l'effet.",
      reponse: "<ul><li><b>Le neurotransmetteur n'est pas le même</b> : la dopamine est au cœur du circuit de la motivation et de la récompense. La faire exploser « apprend » au cerveau que la cocaïne est la chose la plus importante à rechercher. La sérotonine ne joue pas ce rôle.</li><li><b>Vitesse et intensité</b> : la cocaïne arrive au cerveau en quelques secondes, en pic massif, puis disparaît vite. C'est ce pic suivi d'une chute qui est très addictif. Les ISRS sont pris tous les jours à dose stable : pas de pic.</li><li><b>L'effet des ISRS est indirect</b> : leur bénéfice ne vient pas de la sérotonine en elle-même, mais des <b>adaptations</b> progressives du cerveau (modification des récepteurs, plasticité des neurones). Cela prend 2 à 6 semaines.</li><li>Attention : les ISRS ne doivent pas non plus être arrêtés brutalement (syndrome d'arrêt), mais ils ne créent pas de recherche compulsive.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>En t'appuyant sur ce que tu sais de la plasticité synaptique, explique pourquoi réviser une notion 5 fois sur 2 semaines est bien plus efficace que la relire 5 fois de suite le même soir. Pourquoi l'effort de rappel (essayer de retrouver la réponse avant de la voir) est-il important ?</p>",
      reponse: "<ul><li>Chaque activation d'un réseau de neurones renforce ses synapses. Mais ce renforcement a besoin de temps pour être consolidé (synthèse de nouvelles protéines, nouvelles connexions), notamment pendant le <b>sommeil</b>.</li><li>Relire 5 fois de suite active le même réseau alors qu'il est déjà « chaud » : l'information est encore en mémoire à court terme, donc il y a peu d'effort et peu de signal de renforcement. On a l'illusion de savoir.</li><li>Espacer les rappels oblige à <b>réactiver</b> un souvenir qui commence à s'effacer. Ce rappel difficile mais réussi envoie un signal fort : « cette information est utile, renforce-la ». Chaque rappel rallonge la durée avant l'oubli suivant.</li><li>L'effort de rappel (le <b>test</b>, plutôt que la relecture) active vraiment le chemin de récupération que tu utiliseras plus tard. C'est exactement ce que font les cartes de cette appli et les exercices où tu écris ta réponse avant de voir la correction.</li></ul>" }
  ]
},

/* ============================ CHAPITRE 15 ============================ */
{
  id: 'c15', partie: 4, num: 15, emoji: '👃',
  titre: 'Les sens à l\'échelle moléculaire',
  sousTitre: 'Comment une molécule devient une odeur, un goût, du chaud ou du froid',
  duree: '35 min',
  contenu: `
<p>Tes sens sont des <strong>traducteurs</strong> : ils transforment une information physique ou chimique (une molécule, un photon, une vibration) en signal électrique pour le cerveau. À l'échelle moléculaire, tout repose sur des <strong>récepteurs</strong> qui changent de forme.</p>

<h3>1. L'odorat : 400 serrures pour des milliers de clés</h3>
<p>Au fond de ton nez, des millions de neurones olfactifs portent des récepteurs (de la famille des RCPG, chapitre 13). L'humain possède environ <strong>400 types</strong> de récepteurs olfactifs différents, et chaque neurone n'en exprime qu'un seul type.</p>
<p>Une molécule odorante active <strong>plusieurs</strong> types de récepteurs, plus ou moins fort. Et chaque récepteur répond à plusieurs molécules. Le cerveau reconnaît une odeur grâce à la <strong>combinaison</strong> de récepteurs activés, comme un accord de piano reconnu parmi des milliers d'autres. Avec 400 « touches », on peut distinguer un nombre immense d'odeurs.</p>
<p>Pourquoi un code par combinaisons, et non un récepteur par odeur ? Parce que le monde contient des millions de molécules odorantes possibles, dont beaucoup que l'espèce n'a jamais rencontrées. Un récepteur par odeur obligerait à prévoir chacune d'elles. Avec des combinaisons, une odeur inconnue active forcément un motif de récepteurs, que le cerveau peut apprendre à reconnaître.</p>
<p>Une odeur réelle (café, rose) est un mélange de centaines de molécules. Et une molécule peut changer complètement d'odeur selon sa forme : la carvone sent la menthe ou le carvi selon sa version « miroir » (chapitre 4).</p>
<p>Les signaux olfactifs vont directement vers les régions du cerveau liées aux <strong>émotions</strong> et à la <strong>mémoire</strong> (amygdale, hippocampe). C'est pourquoi une odeur peut faire resurgir un souvenir d'enfance d'un coup.</p>
<p>Et pourquoi finit-on par ne plus sentir une odeur constante (son propre parfum, l'odeur de sa maison) ? Les récepteurs et les neurones olfactifs se <strong>désensibilisent</strong> (chapitre 13) : un signal permanent ne porte plus d'information, le système se règle pour détecter les changements.</p>
<div class="box vie"><span class="box-title">🌍 Dans la vraie vie</span>
<ul>
<li><strong>Le gaz de ville n'a pas d'odeur</strong> : on y ajoute des thiols (molécules soufrées), que notre nez détecte à des concentrations infimes, pour repérer les fuites. Pourquoi y sommes-nous si sensibles ? Les thiols sont produits par la décomposition des protéines (viande pourrie, œufs gâtés) : les détecter tôt a protégé nos ancêtres des intoxications.</li>
<li><strong>Perte d'odorat avec le Covid</strong> : le virus attaque surtout les cellules de soutien qui entourent les neurones olfactifs, perturbant leur fonctionnement.</li>
<li><strong>Le goût d'un aliment, c'est surtout son odeur</strong>, perçue par l'arrière du nez quand tu mâches. Pince-toi le nez : une pomme et un oignon cru deviennent difficiles à distinguer !</li>
</ul></div>

<figure data-schema="odorat-code"></figure>

<h3>2. Le goût : 5 saveurs de base</h3>
<p>Sur la langue, les <strong>bourgeons du goût</strong> contiennent des cellules spécialisées. Contrairement à une idée reçue, il n'y a pas de « carte de la langue » : toutes les zones perçoivent toutes les saveurs.</p>
<ul>
  <li><strong>Sucré</strong> : un récepteur (T1R2/T1R3) détecte les sucres, mais aussi les édulcorants (aspartame, sucralose, stévia), qui ont une forme qui « rentre » dans le récepteur, parfois des centaines de fois mieux que le sucre. Voir <a data-mol="aspartame">aspartame</a>.</li>
  <li><strong>Umami</strong> (savoureux) : un récepteur cousin (T1R1/T1R3) détecte le <a data-mol="glutamate">glutamate</a>. Il signale la présence de protéines : parmesan, tomate mûre, sauce soja, bouillon.</li>
  <li><strong>Amer</strong> : environ 25 récepteurs (T2R) détectent une grande variété de molécules amères. C'est un système d'alarme contre les poisons, beaucoup de molécules toxiques des plantes étant amères. Pourquoi tant de récepteurs pour l'amer et un seul pour le sucré ? Le sucré signale une seule famille de molécules utiles (les sucres), alors que les poisons ont des formes extrêmement variées : il faut de nombreuses serrures différentes pour en attraper le plus possible. Et comme toutes les cellules de l'amer envoient le même message « danger », on ne distingue pas bien les différentes molécules amères entre elles. Caféine, quinine (Schweppes), certains médicaments.</li>
  <li><strong>Salé</strong> : le Na⁺ entre directement par des canaux à sodium et dépolarise la cellule. Pas besoin de récepteur complexe : l'ion lui-même porte la charge qui déclenche le signal. Le sel est indispensable (nerfs, osmose) mais rare dans la nature pour un herbivore : avoir envie de salé était un avantage.</li>
  <li><strong>Acide</strong> : les H⁺ entrent par un canal spécifique (OTOP1).</li>
</ul>
<p>Le « piquant » du piment et la fraîcheur de la menthe ne sont pas des goûts : ils passent par d'autres récepteurs, ceux de la température et de la douleur.</p>

<h3>3. Le chaud, le froid… et les molécules qui trompent</h3>
<p>Dans ta peau et tes muqueuses, des neurones portent des <strong>canaux TRP</strong> : des canaux ioniques qui s'ouvrent selon la température.</p>
<ul>
  <li><strong>TRPV1</strong> s'ouvre au-delà de 43 °C environ : il signale la chaleur douloureuse (brûlure). Il est aussi activé par la <a data-mol="capsaicine">capsaïcine</a> du piment, qui se glisse dans une poche du canal (côté membrane, car elle est hydrophobe) et le force à s'ouvrir comme le ferait la chaleur. Le piment ne brûle pas vraiment ta bouche : il <strong>déclenche le capteur de brûlure</strong>. D'où la sueur et le visage rouge : ton corps croit qu'il a chaud et tente de se refroidir. Pourquoi le piment pique-t-il ? Pour la plante, c'est une défense contre les mammifères, qui broient les graines. Les oiseaux, eux, ont un TRPV1 insensible à la capsaïcine : ils mangent les piments sans souffrir et dispersent les graines intactes. Et pourquoi s'y habitue-t-on ? Activé trop souvent, TRPV1 se désensibilise et les terminaisons nerveuses deviennent moins réactives : c'est même le principe des patchs de capsaïcine contre certaines douleurs.</li>
  <li><strong>TRPM8</strong> s'ouvre en dessous de 25 °C environ : il signale le frais. Il est aussi activé par le <a data-mol="menthol">menthol</a>. D'où la sensation de fraîcheur du chewing-gum, du dentifrice ou du baume du tigre, sans aucun changement réel de température.</li>
  <li><strong>TRPA1</strong> est activé par le froid intense et par des molécules irritantes : la moutarde, le wasabi, le raifort, l'ail cru, la cannelle, et même les gaz lacrymogènes.</li>
</ul>
<p>Ces découvertes ont valu le prix Nobel 2021 à David Julius (qui a utilisé la capsaïcine pour trouver TRPV1) et Ardem Patapoutian.</p>
<div class="box vie"><span class="box-title">🌶️ Pourquoi l'eau ne calme pas le piment</span>La capsaïcine est <strong>hydrophobe</strong> (chapitre 2) : l'eau ne la dissout pas, elle la répand dans la bouche. Le lait, le yaourt (graisses et une protéine, la caséine) ou un aliment gras la dissolvent et l'emportent. Et l'alcool fort la dissout aussi… mais irrite lui-même.</div>

<figure data-schema="trp-thermometre"></figure>

<h3>4. La vision : un photon change la forme d'une molécule</h3>
<p>Dans ta rétine, les cellules en <strong>bâtonnets</strong> (vision de nuit, noir et blanc) et en <strong>cônes</strong> (couleurs, 3 types : rouge, vert, bleu) contiennent un pigment : le <strong>rétinal</strong>, dérivé de la <strong>vitamine A</strong>, attaché à une protéine (opsine).</p>
<p>Quand un photon frappe le rétinal, il le fait passer d'une forme coudée à une forme droite (sa chaîne contient une double liaison C=C, qui normalement ne peut pas tourner ; l'énergie du photon la « déverrouille » un instant, et la molécule pivote autour d'elle), en moins d'un millième de milliardième de seconde. Ce changement de forme active l'opsine (encore un RCPG !), et une cascade d'amplification transforme un seul photon en un signal électrique. Les bâtonnets peuvent détecter quelques photons à peine.</p>
<p>Pourquoi voit-on les couleurs avec seulement 3 types de cônes ? Chaque type absorbe une large bande de couleurs, avec un maximum différent (bleu, vert, rouge). Une lumière jaune, par exemple, excite beaucoup les cônes « rouges » et « verts », peu les « bleus » : c'est ce rapport que le cerveau interprète comme du jaune. C'est encore un code par combinaisons, comme pour l'odorat. C'est aussi pour ça qu'un écran peut afficher toutes les couleurs avec seulement des points rouges, verts et bleus. Et pourquoi la nuit tout est gris ? Seuls les bâtonnets, plus sensibles, fonctionnent, et il n'y en a qu'un type : impossible de comparer, donc pas de couleur.</p>
<p>C'est pourquoi une carence en vitamine A provoque une mauvaise vision nocturne (héméralopie), un problème encore fréquent dans certains pays. Le daltonisme vient le plus souvent d'un gène de cône rouge ou vert défectueux, situé sur le chromosome X (chapitre 11).</p>

<figure data-schema="retinal"></figure>

<h3>5. L'ouïe et le toucher : des canaux tirés mécaniquement</h3>
<p>Dans l'oreille interne, les <strong>cellules ciliées</strong> portent des touffes de cils reliés par de minuscules filaments. Une vibration sonore fait pencher les cils, ce qui <strong>tire</strong> sur des canaux ioniques et les ouvre mécaniquement. Pas de cascade chimique ici : l'ouverture est directe, ce qui la rend extrêmement rapide (quelques millionièmes de seconde), indispensable pour suivre des sons qui vibrent des milliers de fois par seconde. Comment distingue-t-on les sons aigus des graves ? La membrane qui porte les cellules ciliées est raide et étroite à l'entrée de l'oreille interne, souple et large au fond : chaque fréquence la fait vibrer à un endroit différent, comme les cordes d'un piano. Les aigus, à l'entrée, sont les plus exposés à l'usure : on les perd en premier avec l'âge. Les sons trop forts peuvent casser ces cils, qui ne repoussent pas chez l'humain : c'est la cause principale de la surdité liée au bruit. Protège tes oreilles en concert !</p>
<p>Le toucher utilise des canaux semblables (comme PIEZO2, l'autre découverte du Nobel 2021), qui s'ouvrent quand la membrane de la cellule est étirée ou comprimée.</p>
`,
  cartes: [
    { q: "Comment le cerveau reconnaît-il des milliers d'odeurs avec ~400 récepteurs ?", r: "Chaque odeur active une combinaison unique de récepteurs, plus ou moins intensément (comme un accord de piano). Ce code permet même de reconnaître des molécules jamais rencontrées." },
    { q: "Pourquoi une odeur peut-elle réveiller un souvenir ancien ?", r: "Les signaux olfactifs vont directement vers les zones du cerveau de l'émotion et de la mémoire (amygdale, hippocampe), sans passer par le relais habituel des autres sens." },
    { q: "Quelles sont les 5 saveurs de base ?", r: "Sucré (énergie), salé (sels minéraux), acide (fruits pas mûrs, aliments gâtés), amer (poisons), umami (protéines)." },
    { q: "Comment fonctionne un édulcorant comme l'aspartame ?", r: "Sa forme s'emboîte dans le récepteur du sucré (T1R2/T1R3), avec plus de contacts que le sucre : il l'active bien plus fortement, il en faut une quantité infime." },
    { q: "Pourquoi le piment donne-t-il une sensation de brûlure ?", r: "La capsaïcine se glisse dans le canal TRPV1, le récepteur de la chaleur douloureuse (> 43 °C), et l'ouvre. Le cerveau croit à une brûlure, sans dégât réel." },
    { q: "Pourquoi le menthol donne-t-il une sensation de fraîcheur ?", r: "Il active TRPM8, le récepteur du froid (< 25 °C), sans changer la température." },
    { q: "Pourquoi boire du lait plutôt que de l'eau après un piment ?", r: "La capsaïcine est hydrophobe : l'eau ne la dissout pas, elle la répand. Les graisses et la caséine du lait la captent et l'emportent." },
    { q: "Que fait un photon dans l'œil ?", r: "Il « déverrouille » une double liaison du rétinal, qui pivote de la forme coudée à la forme droite. Ce changement active l'opsine (un RCPG), et une cascade d'amplification produit un signal électrique." },
    { q: "Pourquoi les sons trop forts rendent-ils sourd ?", r: "Ils cassent les cils des cellules ciliées de l'oreille interne, qui ne repoussent pas chez l'humain. Les aigus, traités à l'entrée de l'oreille interne, sont perdus en premier." },
    { q: "Pourquoi y a-t-il ≈ 25 récepteurs de l'amer pour 1 du sucré ?", r: "Les sucres forment une seule famille de molécules, alors que les poisons sont extrêmement variés : il faut beaucoup de serrures pour en attraper le plus possible." },
    { q: "Comment voit-on toutes les couleurs avec 3 types de cônes ?", r: "Chaque cône absorbe une large bande avec un maximum différent ; le cerveau compare leurs niveaux d'activation (code par combinaison). La nuit, seuls les bâtonnets (1 type) marchent : pas de couleur." },
    { q: "Pourquoi les oiseaux mangent-ils les piments sans souffrir ?", r: "Leur TRPV1 n'est pas activé par la capsaïcine. Le piment repousse les mammifères (qui broient les graines) et laisse les oiseaux disperser les graines." },
    { q: "Pourquoi finit-on par ne plus sentir une odeur constante ?", r: "Les récepteurs et neurones olfactifs se désensibilisent : un signal permanent n'apporte plus d'information, le système se règle pour détecter les changements." }
  ],
  exercices: [
    { niveau: 'comprendre',
      question: "<p>Un ami affirme : « Le piment, c'est chaud, c'est pour ça qu'on transpire. » Corrige-le en expliquant ce qui se passe vraiment à l'échelle moléculaire.</p>",
      reponse: "<ul><li>Le piment ne chauffe pas la bouche : sa température ne change pas.</li><li>La capsaïcine se fixe sur le récepteur <b>TRPV1</b> des neurones sensitifs, le même qui s'ouvre normalement au-delà de 43 °C.</li><li>Le canal s'ouvre, des ions entrent, le neurone envoie un signal identique à celui d'une brûlure.</li><li>Le cerveau interprète « brûlure » et déclenche les réflexes de refroidissement : sueur, rougeur, larmes, nez qui coule.</li><li>C'est une « illusion » moléculaire. (D'ailleurs, les oiseaux ont un TRPV1 insensible à la capsaïcine : ils mangent les piments sans problème, et dispersent leurs graines.)</li></ul>" },
    { niveau: 'appliquer',
      question: "<p>Pourquoi beaucoup de médicaments en sirop pour enfants sont-ils très sucrés et aromatisés ? Et pourquoi l'évolution nous aurait-elle donné autant de récepteurs différents pour l'amer (~25) mais un seul pour le sucré ?</p>",
      reponse: "<ul><li>Beaucoup de molécules médicamenteuses activent les récepteurs de l'<b>amer</b>. On ajoute sucre et arômes pour masquer ce signal (et le sucré active des circuits de plaisir).</li><li><b>Sucré</b> : il suffit de détecter une catégorie de molécules assez semblables (les sucres, sources d'énergie). Un seul récepteur suffit.</li><li><b>Amer</b> : c'est un système d'alarme contre les poisons. Or les molécules toxiques des plantes ont des formes extrêmement variées (alcaloïdes, glycosides…). Il faut beaucoup de récepteurs différents pour en détecter un maximum.</li><li>Les enfants sont d'ailleurs plus sensibles à l'amer que les adultes, ce qui les protégeait sans doute de plantes toxiques.</li></ul>" },
    { niveau: 'approfondir',
      question: "<p>Le baume du tigre (menthol + camphre) ou certains patchs « chauffants » au piment (capsaïcine) sont utilisés contre les douleurs musculaires. Comment une molécule qui déclenche elle-même une sensation (froid, ou brûlure) pourrait-elle <b>réduire</b> la douleur ? Propose au moins deux mécanismes.</p>",
      indice: "Pense à la désensibilisation des récepteurs (chapitre 13), et au fait que le cerveau reçoit plusieurs signaux en même temps.",
      reponse: "<ul><li><b>Désensibilisation</b> : une exposition prolongée à la capsaïcine fait entrer beaucoup de calcium dans les terminaisons nerveuses, qui finissent par être « épuisées » et deviennent temporairement insensibles. Des patchs très concentrés de capsaïcine sont utilisés en milieu médical contre certaines douleurs nerveuses.</li><li><b>Distraction des signaux (contre-irritation)</b> : le cerveau et la moelle épinière ne traitent pas tous les signaux à égalité. Une sensation forte (froid, chaleur) peut « couvrir » en partie les signaux de douleur au niveau de la moelle épinière. C'est le même principe que frotter une zone qu'on vient de se cogner.</li><li><b>Effet de la sensation de froid</b> avec le menthol, qui peut activer des circuits qui atténuent la douleur.</li><li>À cela s'ajoutent le massage lors de l'application et un effet placebo non négligeable.</li></ul>" }
  ]
}
);
