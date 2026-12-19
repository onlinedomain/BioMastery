#!/usr/bin/env python3
"""Génère data/schemas-molecules.js : les formules chimiques (SVG) dessinées par RDKit.

Usage :  pip install rdkit  puis  python3 scripts/generer-formules.py
Pour ajouter une formule : ajouter une entrée dans FIGURES ci-dessous et relancer le script.
"""
import json, re, os
from rdkit import Chem
from rdkit.Chem import AllChem, rdDepictor, rdMolDescriptors
from rdkit.Chem.Draw import rdMolDraw2D

rdDepictor.SetPreferCoordGen(True)

# Couleurs de surlignage (RGB 0-1)
JAUNE = (1.0, 0.87, 0.45)
BLEU = (0.65, 0.80, 1.0)
ROSE = (1.0, 0.72, 0.78)
VERT = (0.68, 0.92, 0.70)
VIOLET = (0.85, 0.76, 1.0)
ORANGE = (1.0, 0.78, 0.55)

# Motifs (SMARTS) réutilisés
PURINE = '[#6]1~[#7]~[#6]~[#7]~[#6]2~[#6]~1~[#7]~[#6]~[#7]~2'
STEROIDE = '[#6]1~[#6]~[#6]~[#6]2~[#6](~[#6]~1)~[#6]~[#6]~[#6]1~[#6]~2~[#6]~[#6]~[#6]2~[#6]~[#6]~[#6]~[#6]~1~2'
SQUELETTE_AA = '[NX3,NX4+][CX4][CX3](=O)[OX2H,OX1-]'
INDOLE = 'c1ccc2[nH]ccc2c1'
CATECHOL = 'c1cc(O)c(O)cc1'


def M(smiles, legende='', surligner=None, h=False):
    """surligner : liste de (SMARTS, couleur)."""
    return dict(smiles=smiles, legende=legende, surligner=surligner or [], h=h)


FIGURES = {
    # ------------------------------------------------------------ Chapitres
    'lire-formule': dict(
        titre='Comment lire une formule chimique',
        legende="À gauche, tous les atomes sont écrits. Au milieu et à droite, la <b>formule simplifiée</b> que les chimistes utilisent : chaque coin ou bout de trait est un <b>carbone</b>, et les hydrogènes accrochés aux carbones ne sont pas dessinés. Les autres atomes gardent leur lettre et leur couleur : <span style='color:#e00'>O rouge</span>, <span style='color:#33f'>N bleu</span>. Un double trait = une liaison double. Un hexagone avec des doubles liaisons alternées = un cycle « aromatique » (très stable).",
        mols=[M('CCO', 'Éthanol : formule développée', h=True), M('CCO', 'Éthanol : formule simplifiée'),
              M('Cn1cnc2c1c(=O)n(C)c(=O)n2C', 'Caféine (simplifiée)')], cols=3),
    'oses': dict(
        titre='Les sucres simples',
        legende="Le glucose et le fructose ont la même formule brute (C₆H₁₂O₆) mais une forme différente. Le saccharose (sucre de table) est un glucose relié à un fructose : la liaison (en jaune) se casse par hydrolyse lors de la digestion. On remarque tous les groupes –OH (en rouge) : ce sont eux qui rendent les sucres solubles dans l'eau.",
        mols=[M('OC[C@H]1O[C@H](O)[C@H](O)[C@@H](O)[C@@H]1O', 'Glucose'),
              M('OC[C@H]1O[C@@](O)(CO)[C@@H](O)[C@@H]1O', 'Fructose'),
              M('OC[C@H]1O[C@@](CO)(O[C@H]2O[C@H](CO)[C@@H](O)[C@H](O)[C@H]2O)[C@@H](O)[C@@H]1O', 'Saccharose = glucose + fructose',
                [('[CX4;R]-[OX2;!R0]-[CX4;R]', JAUNE)])], cols=3),
    'acides-gras': dict(
        titre='Acides gras saturé, insaturé et trans',
        legende="Même longueur (18 carbones). L'acide stéarique (saturé, beurre) est bien droit : les chaînes s'empilent, la graisse est solide. L'acide oléique (huile d'olive) a une double liaison <b>cis</b> (en jaune) qui fait un <b>coude</b> : les chaînes s'empilent mal, l'huile reste liquide. L'acide élaïdique (gras <b>trans</b> industriel) a une double liaison « à l'envers » qui laisse la chaîne presque droite.",
        mols=[M('CCCCCCCCCCCCCCCCCC(=O)O', 'Acide stéarique (saturé)', [('C(=O)O', BLEU)]),
              M('CCCCCCCC/C=C\\CCCCCCCC(=O)O', 'Acide oléique (insaturé cis)', [('C=C', JAUNE), ('C(=O)O', BLEU)]),
              M('CCCCCCCC/C=C/CCCCCCCC(=O)O', 'Acide élaïdique (trans)', [('C=C', ROSE), ('C(=O)O', BLEU)])], cols=1, w=560, hh=170),
    'steroides': dict(
        titre='La famille des stéroïdes',
        legende="Tous partagent le même squelette de <b>4 cycles soudés</b> (en jaune), fabriqué à partir du cholestérol. De petites différences (un –OH, un =O, une chaîne) changent complètement le message : membrane, hormone sexuelle ou hormone du stress. Presque entièrement fait de C et de H, ce squelette est hydrophobe : ces hormones traversent les membranes.",
        mols=[M('C[C@H](CCCC(C)C)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C', 'Cholestérol', [(STEROIDE, JAUNE)]),
              M('C[C@]12CC[C@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=CC(=O)CC[C@]34C', 'Testostérone', [(STEROIDE, JAUNE)]),
              M('C[C@]12CC[C@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=C3C=CC(=C4)O', 'Œstradiol', [(STEROIDE, JAUNE)]),
              M('C[C@]12CCC(=O)C=C1CC[C@@H]3[C@@H]2[C@H](C[C@]4([C@H]3CC[C@@]4(C(=O)CO)O)C)O', 'Cortisol', [(STEROIDE, JAUNE)])], cols=2),
    'acides-amines': dict(
        titre='Quelques acides aminés',
        legende="Tous ont la même partie commune (en bleu : un groupe amine –NH₂, un carbone central, un groupe acide –COOH), qui permet de les enchaîner. Ce qui change, c'est la <b>chaîne latérale</b> : hydrophobe (leucine), polaire (sérine), chargée – (acide aspartique) ou + (lysine), ou avec un soufre (cystéine, qui peut former des ponts).",
        mols=[M('NCC(=O)O', 'Glycine (la plus petite)', [(SQUELETTE_AA, BLEU)]),
              M('CC(C)C[C@H](N)C(=O)O', 'Leucine (hydrophobe)', [(SQUELETTE_AA, BLEU)]),
              M('OC[C@H](N)C(=O)O', 'Sérine (polaire)', [(SQUELETTE_AA, BLEU)]),
              M('OC(=O)C[C@H](N)C(=O)O', 'Acide aspartique (–)', [(SQUELETTE_AA, BLEU)]),
              M('NCCCC[C@H](N)C(=O)O', 'Lysine (+)', [(SQUELETTE_AA, BLEU)]),
              M('SC[C@H](N)C(=O)O', 'Cystéine (soufre)', [(SQUELETTE_AA, BLEU)])], cols=3, hh=190),
    'liaison-peptidique': dict(
        titre='La liaison peptidique',
        legende="Deux acides aminés (glycine + alanine) reliés : le –COOH du premier s'accroche au –NH₂ du second en libérant une molécule d'eau. La liaison formée (en jaune), C(=O)–N, est la <b>liaison peptidique</b>, répétée des centaines de fois dans une protéine.",
        mols=[M('NCC(=O)N[C@@H](C)C(=O)O', 'Glycine – Alanine (un dipeptide)', [('C(=O)N', JAUNE)])], cols=1, w=420, hh=200),
    'nucleotide': dict(
        titre='Un nucléotide, la brique de l\'ADN',
        legende="Trois parties : un <b style='background:#a6ccff'>phosphate</b> (chargé –, il forme les « montants » de l'échelle avec le sucre), un <b style='background:#ffde73'>sucre</b> (désoxyribose) et une <b style='background:#ffb8c7'>base</b> (ici l'adénine, A), qui porte l'information.",
        mols=[M('Nc1ncnc2n(cnc12)[C@H]1C[C@H](O)[C@@H](COP(=O)(O)O)O1', 'Désoxyadénosine monophosphate',
                [('P(=O)(O)O', BLEU), ('[C;R1]1[C;R1][C;R1][C;R1]O1', JAUNE), (PURINE, ROSE)])], cols=1, w=440, hh=260),
    'atp': dict(
        titre="L'ATP, la batterie de la cellule",
        legende="Une adénine, un sucre (ribose) et une queue de <b>3 phosphates</b> (en bleu). Les phosphates, tous chargés –, se repoussent : la liaison du dernier (en rose) est comme un ressort comprimé. En la coupant (ATP → ADP + phosphate), la cellule libère l'énergie dont elle a besoin.",
        mols=[M('Nc1ncnc2n(cnc12)[C@@H]1O[C@H](COP(=O)(O)OP(=O)(O)OP(=O)(O)O)[C@@H](O)[C@H]1O', 'ATP (adénosine triphosphate)',
                [('OP(=O)(O)OP(=O)(O)O', BLEU), ('P(=O)(O)O[P](=O)(O)[OH]', ROSE)])], cols=1, w=520, hh=240),
    'carvone': dict(
        titre='Deux molécules « miroir » : la carvone',
        legende="Mêmes atomes, mêmes liaisons, mais disposés comme une main gauche et une main droite (voir le trait en coin au niveau du carbone en jaune). L'une sent la menthe verte, l'autre le carvi : nos récepteurs olfactifs font la différence.",
        mols='carvone', cols=2),
    'retinal': dict(
        titre="Le rétinal : un photon change sa forme",
        legende="Dans l'œil, le rétinal est coudé (forme <b>11-cis</b>, en haut). Quand il absorbe un photon, la double liaison en jaune « tourne » et la molécule devient droite (forme <b>tout-trans</b>, en bas). Ce simple changement de forme active la protéine qui l'entoure et déclenche le signal visuel.",
        mols=[M('CC1=C(C(C)(C)CCC1)/C=C/C(C)=C/C=C\\C(C)=C/C=O', 'Avant le photon : 11-cis-rétinal (coudé)', [('[CH]=[CH]C(C)=CC=O', JAUNE)]),
              M('CC1=C(C(C)(C)CCC1)/C=C/C(C)=C/C=C/C(C)=C/C=O', 'Après le photon : tout-trans-rétinal (droit)', [('[CH]=[CH]C(C)=CC=O', JAUNE)])], cols=1, w=560, hh=190),
    'neurotransmetteurs': dict(
        titre='Les principaux neurotransmetteurs',
        legende="Ce sont de petites molécules. La dopamine, la noradrénaline et l'adrénaline partagent un même cycle (en jaune, un « catéchol »). La sérotonine et la mélatonine partagent un double cycle (en violet, un « indole »). Le GABA et le glutamate sont des acides aminés ou presque.",
        mols=[M('NCCc1ccc(O)c(O)c1', 'Dopamine', [(CATECHOL, JAUNE)]),
              M('CNC[C@H](O)c1ccc(O)c(O)c1', 'Adrénaline', [(CATECHOL, JAUNE)]),
              M('NCCc1c[nH]c2ccc(O)cc12', 'Sérotonine', [(INDOLE, VIOLET)]),
              M('N[C@@H](CCC(=O)O)C(=O)O', 'Glutamate (excitateur)'),
              M('NCCCC(=O)O', 'GABA (inhibiteur)'),
              M('CC(=O)OCC[N+](C)(C)C', 'Acétylcholine'),
              M('NCCc1c[nH]cn1', 'Histamine')], cols=4, hh=180),
    'adenosine-cafeine': dict(
        titre='Pourquoi la caféine trompe le cerveau',
        legende="La caféine (à droite) ressemble à la partie « adénine » de l'adénosine (à gauche) : même double cycle (en jaune). Elle se loge dans le récepteur de l'adénosine sans l'activer, et le bloque.",
        mols=[M('Nc1ncnc2n(cnc12)[C@@H]1O[C@H](CO)[C@@H](O)[C@H]1O', 'Adénosine (signal de fatigue)', [(PURINE, JAUNE)]),
              M('Cn1cnc2c1c(=O)n(C)c(=O)n2C', 'Caféine (le leurre)', [(PURINE, JAUNE)])], cols=2),
    'ethanol-foie': dict(
        titre="Comment le foie élimine l'alcool",
        legende="1 → 2 : l'alcool déshydrogénase retire deux hydrogènes à l'éthanol : on obtient l'<b>acétaldéhyde</b> (en rose), toxique et cancérogène. 2 → 3 : l'enzyme ALDH le transforme en <b>acétate</b>, inoffensif, qui finit en CO₂ et en eau.",
        mols=[M('CCO', '1. Éthanol', h=True), M('CC=O', '2. Acétaldéhyde (toxique)', [('C=O', ROSE)], h=True),
              M('CC(=O)O', '3. Acétate (inoffensif)', h=True)], cols=3, hh=170),
    'nicotine-ach': dict(
        titre="La nicotine imite l'acétylcholine",
        legende="Dans les deux molécules, un azote chargé ou chargeable (en bleu) et un atome qui accepte une liaison hydrogène (en jaune) sont à une distance semblable : c'est ce motif que reconnaît le récepteur nicotinique.",
        mols=[M('CC(=O)OCC[N+](C)(C)C', 'Acétylcholine (naturelle)', [('[N+]', BLEU), ('C=O', JAUNE)]),
              M('CN1CCC[C@H]1c1cccnc1', 'Nicotine (du tabac)', [('[NX3;R;!a]', BLEU), ('n', JAUNE)])], cols=2),
    'tensioactif': dict(
        titre='Un tensioactif : tête et queue',
        legende="Le laurylsulfate de sodium (SLS) : une longue <b>queue</b> de 12 carbones qui fuit l'eau (hydrophobe) et une <b>tête</b> sulfate chargée (en bleu) qui aime l'eau (hydrophile). C'est cette double personnalité qui lui permet d'emballer le gras.",
        mols=[M('CCCCCCCCCCCCOS(=O)(=O)[O-].[Na+]', 'Laurylsulfate de sodium (SLS)', [('OS(=O)(=O)[O-]', BLEU)])], cols=1, w=560, hh=150),

    # ------------------------------------------------------------ Fiches molécules
    'mol-paracetamol': dict(titre='Structure du paracétamol',
        legende="Un cycle aromatique portant un –OH (phénol) et un groupe amide. Petite molécule (151 g/mol), elle passe facilement dans le cerveau.",
        mols=[M('CC(=O)Nc1ccc(O)cc1', 'Paracétamol')], cols=1, w=380, hh=200),
    'mol-ibuprofene': dict(titre="Structure de l'ibuprofène",
        legende="La partie acide (en bleu) imite l'acide arachidonique et s'accroche à l'entrée de l'enzyme COX ; la partie hydrophobe bouche le canal. Le carbone marqué d'un coin existe en deux formes miroir : une seule est active.",
        mols=[M('CC(C)Cc1ccc(cc1)[C@H](C)C(=O)O', 'Ibuprofène', [('C(=O)O', BLEU)])], cols=1, w=420, hh=200),
    'mol-aspirine': dict(titre="De l'écorce de saule à l'aspirine",
        legende="L'acide salicylique (dérivé de la salicine du saule) est efficace mais irritant. L'aspirine porte en plus un groupe <b>acétyle</b> (en jaune) : c'est lui qu'elle transfère sur l'enzyme COX pour la bloquer définitivement.",
        mols=[M('OC(=O)c1ccccc1O', 'Acide salicylique'), M('CC(=O)Oc1ccccc1C(=O)O', 'Aspirine', [('CC(=O)O[c]', JAUNE)])], cols=2),
    'mol-omeprazole': dict(titre="Structure de l'oméprazole",
        legende="Le soufre central (en jaune) est la clé : activée par l'acide, la molécule se réarrange et ce soufre se lie de façon covalente à la pompe à protons.",
        mols=[M('COc1ccc2[nH]c(nc2c1)S(=O)Cc1ncc(C)c(OC)c1C', 'Oméprazole', [('S(=O)', JAUNE)])], cols=1, w=480, hh=220),
    'mol-cetirizine': dict(titre="L'histamine et son bloqueur",
        legende="La cétirizine est bien plus grosse que l'histamine : elle occupe le récepteur H1 sans l'activer. Sa partie acide (en bleu), chargée, l'empêche de bien entrer dans le cerveau : moins de somnolence.",
        mols=[M('NCCc1c[nH]cn1', 'Histamine'), M('OC(=O)COCCN1CCN(CC1)C(c1ccccc1)c1ccc(Cl)cc1', 'Cétirizine', [('OC(=O)C', BLEU)])], cols=2),
    'mol-penicilline': dict(titre='Le cycle bêta-lactame',
        legende="Le petit carré à 4 atomes (en jaune) est le <b>cycle bêta-lactame</b>, très tendu. Il imite la fin des peptides de la paroi bactérienne ; en s'ouvrant dans l'enzyme, il s'y fixe définitivement.",
        mols=[M('CC1(C)S[C@@H]2[C@H](NC(=O)Cc3ccccc3)C(=O)N2[C@H]1C(=O)O', 'Pénicilline G', [('[#7]1-[#6](=O)-[#6]-[#6]-1', JAUNE)]),
              M('CC1(C)S[C@@H]2[C@H](NC(=O)[C@H](N)c3ccc(O)cc3)C(=O)N2[C@H]1C(=O)O', 'Amoxicilline', [('[#7]1-[#6](=O)-[#6]-[#6]-1', JAUNE)])], cols=2),
    'mol-sertraline': dict(titre='La sérotonine et la sertraline',
        legende="La sertraline n'imite pas la sérotonine : elle se loge dans le transporteur qui la recycle (SERT) et le bloque. Ses deux atomes de chlore (en vert) renforcent son accroche.",
        mols=[M('NCCc1c[nH]c2ccc(O)cc12', 'Sérotonine'), M('CN[C@H]1CC[C@@H](c2ccc(Cl)c(Cl)c2)c2ccccc12', 'Sertraline', [('Cl', VERT)])], cols=2),
    'mol-statines': dict(titre="Une statine : l'atorvastatine",
        legende="La partie en jaune imite le substrat naturel de l'enzyme HMG-CoA réductase et occupe son site actif (inhibition compétitive). Le reste de la molécule s'accroche à côté et renforce le blocage.",
        mols=[M('CC(C)c1c(C(=O)Nc2ccccc2)c(-c2ccccc2)c(-c2ccc(F)cc2)n1CC[C@@H](O)C[C@@H](O)CC(=O)O', 'Atorvastatine (Tahor)', [('C(O)CC(O)CC(=O)O', JAUNE)])], cols=1, w=480, hh=280),
    'mol-cortisone': dict(titre='Cortisol naturel et prednisolone',
        legende="La prednisolone (médicament) ne diffère du cortisol que par une double liaison en plus (en jaune). Ce petit changement la rend environ 4 fois plus anti-inflammatoire et plus durable.",
        mols=[M('C[C@]12CCC(=O)C=C1CC[C@@H]3[C@@H]2[C@H](C[C@]4([C@H]3CC[C@@]4(C(=O)CO)O)C)O', 'Cortisol (naturel)'),
              M('C[C@]12C[C@H](O)[C@H]3[C@@H](CCC4=CC(=O)C=C[C@]34C)[C@@H]1CC[C@]2(O)C(=O)CO', 'Prednisolone (Solupred)', [('O=C1C=C[C]C=C1', JAUNE)])], cols=2),
    'mol-lidocaine': dict(titre='Les deux visages de la lidocaïne',
        legende="Forme <b>neutre</b> (à gauche) : elle traverse la membrane du nerf. Forme <b>chargée</b> (à droite, l'azote a capté un H⁺, en bleu) : c'est elle qui bouche le canal à sodium de l'intérieur. En milieu acide (infection), la forme chargée domine et reste bloquée dehors.",
        mols=[M('CCN(CC)CC(=O)Nc1c(C)cccc1C', 'Neutre (traverse)'), M('CC[NH+](CC)CC(=O)Nc1c(C)cccc1C', 'Chargée (bloque)', [('[NH+]', BLEU)])], cols=2),
    'mol-morphine': dict(titre='Morphine et codéine',
        legende="La codéine est une morphine avec un groupe méthyle en plus (en jaune) sur un –OH. Le foie (enzyme CYP2D6) retire ce méthyle et la transforme en morphine : c'est elle qui agit.",
        mols=[M('CN1CC[C@]23[C@@H]4Oc5c3c(C[C@@H]1[C@@H]2C=C[C@@H]4O)ccc5O', 'Morphine'),
              M('COc1ccc2C[C@H]3N(C)CC[C@@]45[C@@H](Oc1c24)[C@@H](O)C=C[C@@H]35', 'Codéine', [('[CH3]O[c]', JAUNE)])], cols=2),
    'mol-cafeine': 'adenosine-cafeine',
    'mol-capsaicine': dict(titre='Structure de la capsaïcine',
        legende="Une tête qui ressemble à la vanilline (l'arôme de vanille) et une longue queue hydrophobe (en jaune) : voilà pourquoi l'eau ne la dissout pas, mais le lait ou l'huile oui.",
        mols=[M('COc1cc(CNC(=O)CCCC/C=C/C(C)C)ccc1O', 'Capsaïcine', [('CCCC/C=C/C(C)C', JAUNE)])], cols=1, w=480, hh=200),
    'mol-menthol': dict(titre='Structure du menthol',
        legende="Un cycle de 6 carbones avec un –OH et deux petites branches. Il a 3 carbones asymétriques : seule la forme naturelle de la menthe donne une fraîcheur aussi intense.",
        mols='menthol', cols=1, w=320, hh=220),
    'mol-ethanol': 'ethanol-foie',
    'mol-nicotine': 'nicotine-ach',
    'mol-theobromine': dict(titre='Théobromine et caféine : des cousines',
        legende="La théobromine a un groupe méthyle (–CH₃) de moins que la caféine : là où la caféine porte un CH₃, elle porte un simple H (en jaune). Cette petite différence la rend moins stimulante pour nous.",
        mols=[M('Cn1cnc2c1c(=O)[nH]c(=O)n2C', 'Théobromine (chocolat)', [('[nH]', JAUNE)]), M('Cn1cnc2c1c(=O)n(C)c(=O)n2C', 'Caféine (café)')], cols=2),
    'mol-sls': 'tensioactif',
    'mol-filtres-uv': dict(titre='Deux filtres UV organiques',
        legende="En jaune : les cycles et doubles liaisons alternés (système « conjugué »). Leurs électrons, partagés sur toute cette zone, absorbent l'énergie des UV puis la relâchent en un peu de chaleur.",
        mols=[M('COc1ccc(cc1)C(=O)CC(=O)c1ccc(cc1)C(C)(C)C', 'Avobenzone (UVA)', 'CONJ'),
              M('CCCCC(CC)COC(=O)C(C#N)=C(c1ccccc1)c1ccccc1', 'Octocrylène (UVB)', 'CONJ')], cols=2),
    'mol-aspartame': dict(titre="L'aspartame, un dipeptide",
        legende="Deux acides aminés (acide aspartique à gauche, phénylalanine à droite) reliés par une liaison peptidique (en jaune), avec un petit groupe méthyle (en rose) qui est libéré dans l'intestin.",
        mols=[M('COC(=O)[C@H](Cc1ccccc1)NC(=O)[C@@H](N)CC(=O)O', 'Aspartame', [('C(=O)N', JAUNE), ('[CH3]O', ROSE)])], cols=1, w=440, hh=220),
    'mol-glutamate': dict(titre='Le glutamate',
        legende="Un acide aminé avec deux groupes acides (en bleu). Libre, il se fixe sur le récepteur de l'umami. Dans le glutamate monosodique (E621), un des groupes acides est simplement associé à un ion sodium.",
        mols=[M('N[C@@H](CCC(=O)O)C(=O)O', 'Acide glutamique', [('C(=O)O', BLEU)])], cols=1, w=340, hh=200),
    'mol-melatonine': dict(titre='De la sérotonine à la mélatonine',
        legende="La glande pinéale transforme la sérotonine en mélatonine en deux étapes : ajout d'un acétyle sur l'azote et d'un méthyle sur l'oxygène (en jaune). Le double cycle (indole, en violet) est conservé.",
        mols=[M('NCCc1c[nH]c2ccc(O)cc12', 'Sérotonine', [(INDOLE, VIOLET)]),
              M('CC(=O)NCCc1c[nH]c2ccc(OC)cc12', 'Mélatonine', [(INDOLE, VIOLET), ('CC(=O)N', JAUNE), ('[CH3]O', JAUNE)])], cols=2),
    'mol-retinol': dict(titre='Du rétinol à l\'acide rétinoïque',
        legende="La chaîne est la même ; seule l'extrémité change (en jaune) : –CH₂OH (rétinol) → –CHO (rétinal) → –COOH (acide rétinoïque, la forme active sur les gènes). Les doubles liaisons alternées absorbent la lumière : c'est pour ça qu'il se dégrade au soleil.",
        mols=[M('CC1=C(C(C)(C)CCC1)/C=C/C(C)=C/C=C/C(C)=C/CO', 'Rétinol (vitamine A)', [('[CH2][OH]', JAUNE)]),
              M('CC1=C(C(C)(C)CCC1)/C=C/C(C)=C/C=C/C(C)=C/C=O', 'Rétinal', [('[CH]=O', JAUNE)]),
              M('CC1=C(C(C)(C)CCC1)/C=C/C(C)=C/C=C/C(C)=C/C(=O)O', 'Acide rétinoïque', [('C(=O)[OH]', JAUNE)])], cols=1, w=520, hh=150),
}


def prep(spec):
    mol = Chem.MolFromSmiles(spec['smiles'])
    assert mol is not None, spec['smiles']
    if spec['h']:
        mol = Chem.AddHs(mol)
    rdDepictor.Compute2DCoords(mol)
    hl_atoms, hl_bonds, acol, bcol = [], [], {}, {}
    sur = spec['surligner']
    if sur == 'CONJ':
        idx = [a.GetIdx() for a in mol.GetAtoms() if a.GetIsAromatic() or any(b.GetBondTypeAsDouble() == 2 for b in a.GetBonds())]
        sur = []
        for i in idx:
            acol[i] = JAUNE
        for b in mol.GetBonds():
            if b.GetBeginAtomIdx() in acol and b.GetEndAtomIdx() in acol:
                bcol[b.GetIdx()] = JAUNE
    for smarts, col in sur:
        patt = Chem.MolFromSmarts(smarts)
        assert patt is not None, smarts
        matches = mol.GetSubstructMatches(patt)
        assert matches, f"motif {smarts} absent de {spec['smiles']}"
        for m in matches:
            for i in m:
                acol[i] = col
            for b in patt.GetBonds():
                bd = mol.GetBondBetweenAtoms(m[b.GetBeginAtomIdx()], m[b.GetEndAtomIdx()])
                if bd is not None:
                    bcol[bd.GetIdx()] = col
    return mol, acol, bcol


def enc(t):
    # RDKit (mode texte) ne gère pas l'UTF-8 : on code les caractères non ASCII puis on les restaure
    return ''.join(c if ord(c) < 128 else 'QQ%05dQQ' % ord(c) for c in t)


def dec(svg):
    return re.sub(r'QQ(\d{5})QQ', lambda m: '&#%d;' % int(m.group(1)), svg)


def draw(fig):
    mols = fig['mols']
    cols = fig.get('cols', len(mols))
    w = fig.get('w', 300)
    h = fig.get('hh', 230)
    rows = (len(mols) + cols - 1) // cols
    d = rdMolDraw2D.MolDraw2DSVG(w * cols, h * rows, w, h, True)  # True = vrai texte, bien plus léger
    o = d.drawOptions()
    o.bondLineWidth = 2
    o.legendFontSize = 18
    o.legendFraction = 0.14
    o.minFontSize = 13
    o.maxFontSize = 22
    o.padding = 0.08
    o.highlightRadius = 0.35
    o.fillHighlights = True
    o.continuousHighlight = True
    o.addStereoAnnotation = False
    o.clearBackground = True
    prepared = [prep(m) for m in mols]
    d.DrawMolecules([p[0] for p in prepared],
                    legends=[enc(m['legende']) for m in mols],
                    highlightAtoms=[list(p[1].keys()) for p in prepared],
                    highlightBonds=[list(p[2].keys()) for p in prepared],
                    highlightAtomColors=[p[1] for p in prepared],
                    highlightBondColors=[p[2] for p in prepared])
    d.FinishDrawing()
    svg = dec(d.GetDrawingText())
    svg = re.sub(r'<\?xml[^>]*\?>\s*', '', svg)
    svg = re.sub(r'<!-- .*? -->\s*', '', svg, flags=re.S)
    svg = re.sub(r"width='(\d+)px' height='(\d+)px' viewBox='0 0 (\d+) (\d+)'",
                 r"viewBox='0 0 \3 \4' preserveAspectRatio='xMidYMid meet'", svg)
    svg = re.sub(r'\n\s*', ' ', svg)
    # allègement : classes inutiles et valeurs par défaut retirées
    svg = re.sub(r" class='[^']*'", '', svg)
    svg = re.sub(r" xmlns:(rdkit|xlink)='[^']*'| version='1.1'| baseProfile='full'| xml:space='preserve'", '', svg)
    for dflt in ['fill-rule:evenodd;', 'stroke-linecap:butt;', 'stroke-linejoin:miter;', 'stroke-opacity:1;', ';stroke-opacity:1', 'opacity:1.0;', 'fill-opacity:1;', ';fill-opacity:1']:
        svg = svg.replace(dflt, '')
    svg = re.sub(r'>\s+<', '><', svg)
    svg = svg.replace('font-style:normal;font-weight:normal;stroke:none;font-family:sans-serif;', '')
    svg = svg.replace("<svg ", "<svg font-family='sans-serif' ", 1)
    svg = svg.replace("' >", "'>")
    svg = re.sub(r'(\d+\.\d)\d+', r'\1', svg)  # arrondi à 0,1 px
    return svg


def special(name):
    """Molécules chirales : on calcule le descripteur R/S pour écrire la bonne légende."""
    from rdkit.Chem import rdCIPLabeler
    if name == 'carvone':
        res = []
        for smi in ['CC1=CC[C@@H](CC1=O)C(C)=C', 'CC1=CC[C@H](CC1=O)C(C)=C']:
            mol = Chem.MolFromSmiles(smi)
            rdCIPLabeler.AssignCIPLabels(mol)
            lab = [a.GetProp('_CIPCode') for a in mol.GetAtoms() if a.HasProp('_CIPCode')][0]
            txt = '(R)-carvone : menthe verte' if lab == 'R' else '(S)-carvone : carvi'
            res.append(M(smi, txt, [('[C;R;X4;H1]', JAUNE)]))
        res.sort(key=lambda m: 0 if 'menthe' in m['legende'] else 1)
        return res
    if name == 'menthol':
        smi = 'CC(C)[C@@H]1CC[C@@H](C)C[C@H]1O'
        mol = Chem.MolFromSmiles(smi)
        rdCIPLabeler.AssignCIPLabels(mol)
        labs = {a.GetIdx(): a.GetProp('_CIPCode') for a in mol.GetAtoms() if a.HasProp('_CIPCode')}
        # (-)-menthol naturel = (1R,2S,5R) : C1 porte OH (R), C2 porte isopropyle (S), C5 porte méthyle (R)
        oh_c = [a.GetIdx() for a in mol.GetAtoms() if a.GetSymbol() == 'C' and any(n.GetSymbol() == 'O' for n in a.GetNeighbors())][0]
        assert labs[oh_c] == 'R', labs
        return [M(smi, '(–)-Menthol, la forme de la menthe')]


out = {}
for key, fig in FIGURES.items():
    if isinstance(fig, str):
        continue
    if isinstance(fig['mols'], str):
        fig['mols'] = special(fig['mols'])
    out[key] = {'titre': fig['titre'], 'legende': fig['legende'], 'svg': draw(fig)}
alias = {k: f for k, f in FIGURES.items() if isinstance(f, str)}

dest = os.path.join(os.path.dirname(__file__), '..', 'data', 'schemas-molecules.js')
with open(dest, 'w') as f:
    f.write('// FICHIER GÉNÉRÉ par scripts/generer-formules.py (RDKit) : ne pas modifier à la main.\n')
    f.write('window.SCHEMAS = window.SCHEMAS || {};\nObject.assign(window.SCHEMAS, ')
    f.write(json.dumps(out, ensure_ascii=False, indent=0))
    f.write(');\n')
    for k, cible in alias.items():  # alias : même objet, sans dupliquer le dessin
        f.write('window.SCHEMAS[%s] = window.SCHEMAS[%s];\n' % (json.dumps(k), json.dumps(cible)))
print(len(out) + len(alias), 'figures,', os.path.getsize(dest) // 1024, 'Ko')

# Vérifications de formules brutes
for smi, attendu in [('COc1ccc2C[C@H]3N(C)CC[C@@]45[C@@H](Oc1c24)[C@@H](O)C=C[C@@H]35', 'C18H21NO3'),
                     ('CN1CC[C@]23[C@@H]4Oc5c3c(C[C@@H]1[C@@H]2C=C[C@@H]4O)ccc5O', 'C17H19NO3'),
                     ('C[C@]12C[C@H](O)[C@H]3[C@@H](CCC4=CC(=O)C=C[C@]34C)[C@@H]1CC[C@]2(O)C(=O)CO', 'C21H28O5'),
                     ('C[C@]12CCC(=O)C=C1CC[C@@H]3[C@@H]2[C@H](C[C@]4([C@H]3CC[C@@]4(C(=O)CO)O)C)O', 'C21H30O5'),
                     ('OC(=O)COCCN1CCN(CC1)C(c1ccccc1)c1ccc(Cl)cc1', 'C21H25ClN2O3'),
                     ('CC1(C)S[C@@H]2[C@H](NC(=O)[C@H](N)c3ccc(O)cc3)C(=O)N2[C@H]1C(=O)O', 'C16H19N3O5S'),
                     ('COc1ccc2[nH]c(nc2c1)S(=O)Cc1ncc(C)c(OC)c1C', 'C17H19N3O3S'),
                     ('CC(C)c1c(C(=O)Nc2ccccc2)c(-c2ccccc2)c(-c2ccc(F)cc2)n1CC[C@@H](O)C[C@@H](O)CC(=O)O', 'C33H35FN2O5'),
                     ('CN[C@H]1CC[C@@H](c2ccc(Cl)c(Cl)c2)c2ccccc12', 'C17H17Cl2N'),
                     ('COc1cc(CNC(=O)CCCC/C=C/C(C)C)ccc1O', 'C18H27NO3'),
                     ('COC(=O)[C@H](Cc1ccccc1)NC(=O)[C@@H](N)CC(=O)O', 'C14H18N2O5'),
                     ('CC(C)C[C@H](N)C(=O)O', 'C6H13NO2'),
                     ('CCN(CC)CC(=O)Nc1c(C)cccc1C', 'C14H22N2O'),
                     ('CC1=C(C(C)(C)CCC1)/C=C/C(C)=C/C=C/C(C)=C/CO', 'C20H30O'),
                     ('COc1ccc(cc1)C(=O)CC(=O)c1ccc(cc1)C(C)(C)C', 'C20H22O3')]:
    f = rdMolDescriptors.CalcMolFormula(Chem.MolFromSmiles(smi))
    assert f == attendu, (smi, f, attendu)
print('formules brutes vérifiées ✓')
