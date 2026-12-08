# 🔬 Bio Micro · Comprendre le vivant

Application web installable (PWA) pour apprendre la biologie de l'atome au corps humain :

- **23 chapitres** en 6 parties, écrits pour des débutants, avec des exemples concrets ;
- **26 fiches** Médicaments & molécules du quotidien (mécanisme, produits, effets secondaires expliqués) ;
- **96 schémas illustrés** (formules de molécules, mécanismes, organes), agrandissables d'un toucher ;
- des **exercices de réflexion** à réponse libre (réponses enregistrées, indices, éléments de réponse, auto-évaluation) ;
- des **cartes de révision espacée** (type Anki) : notions clés à ajouter en un clic, cartes personnelles, sessions quotidiennes ;
- un **rappel tous les jours à 20h** par notification ;
- fonctionne **hors ligne** et se **met à jour toute seule**.

---

## 1. Mettre le site en ligne (GitHub Pages)

1. Crée un dépôt sur GitHub (par exemple `bio-micro`), **public** (nécessaire pour GitHub Pages gratuit).
2. Envoie **tout le contenu** de ce dossier à la racine du dépôt, y compris le dossier caché **`.github`** (il contient le rappel de 20h).
   - Le plus simple : `git` en ligne de commande, ou GitHub Desktop.
   - Si tu passes par « Add file → Upload files » sur le site GitHub, vérifie que le dossier `.github/workflows` a bien été envoyé (certains systèmes masquent les dossiers commençant par un point). Sinon, crée-le à la main : « Add file → Create new file », nom `.github/workflows/rappel-revision.yml`, et colle le contenu du fichier.
3. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch → Branch : `main` / `(root)`** → Save.
4. Au bout d'une minute, ton site est disponible à l'adresse `https://TON-PSEUDO.github.io/bio-micro/`.

## 2. Installer l'appli sur le téléphone

- **Android (Chrome)** : ouvre l'adresse → menu ⋮ → « Installer l'application ».
- **iPhone (Safari, iOS 16.4 ou plus)** : ouvre l'adresse → bouton Partager ⬆️ → « Sur l'écran d'accueil ». Ouvre ensuite toujours l'appli **depuis son icône** (indispensable pour les notifications sur iPhone).

## 3. Activer le rappel de 20h (à faire une seule fois)

Le rappel est envoyé par GitHub lui-même (GitHub Actions), tous les jours à 20h heure de Paris, été comme hiver.

### a) Ajouter les clés dans GitHub

Dans le dépôt : **Settings → Secrets and variables → Actions → New repository secret**. Crée ces deux secrets avec les valeurs du fichier `CLES-NOTIFICATIONS-A-GARDER-PRIVEES.txt` (fourni **à part**, il n'est pas dans ce dossier) :

| Nom du secret | Valeur |
|---|---|
| `VAPID_PUBLIC_KEY` | la clé publique (la même que dans `config.js`) |
| `VAPID_PRIVATE_KEY` | la clé privée |

> ⚠️ La clé privée ne doit **jamais** être mise dans un fichier du dépôt : uniquement dans les Secrets.

### b) Relier ton téléphone

1. Dans l'appli installée : onglet **Réglages → Activer les notifications** → accepte.
2. Un code apparaît : appuie sur **Copier**.
3. Sur GitHub, crée un troisième secret `PUSH_SUBSCRIPTION` et colle ce code.
   - Plusieurs appareils ? Mets les codes dans une liste : `[ {…code 1…}, {…code 2…} ]`.

### c) Tester

Onglet **Actions** du dépôt → « Rappel de révision » → **Run workflow** (option test cochée) → la notification arrive en quelques secondes.

Le contenu de la notification s'adapte : nombre de cartes à réviser, série de jours, ou « révision déjà faite, bravo ».

### Bon à savoir

- GitHub peut lancer les tâches planifiées avec quelques minutes de retard aux heures chargées.
- GitHub **met en pause** les tâches planifiées d'un dépôt public sans aucune activité pendant 60 jours : il suffit alors de cliquer sur « Enable workflow » dans l'onglet Actions (ou de faire un petit commit).
- Si tu réinstalles l'appli ou changes de téléphone, réactive les notifications et remplace le secret `PUSH_SUBSCRIPTION`.
- En secours, sur Android, l'appli installée peut aussi afficher un rappel en soirée sans GitHub (synchronisation périodique de Chrome, horaire moins précis).

## 4. Modifier le site : mises à jour automatiques

Modifie n'importe quel fichier (`index.html`, un chapitre dans `data/`, le style…) et pousse sur GitHub. **Rien d'autre à faire** :

- le service worker (`sw.js`) charge toujours la dernière version depuis le réseau (« réseau d'abord ») en contournant le cache ;
- si l'appli était restée ouverte en arrière-plan, elle vérifie les mises à jour en revenant au premier plan et se recharge toute seule, sans jamais interrompre une réponse en cours d'écriture ou une session de révision (un bouton « Mettre à jour » apparaît alors) ;
- hors ligne, la dernière version téléchargée reste utilisable.

Tu n'as pas besoin de réinstaller l'appli ni de changer de numéro de version. Exception : si tu **ajoutes un nouveau fichier** (par exemple `data/partie7.js`), ajoute-le aussi à la liste `ASSETS` de `sw.js` et `WATCHED` de `app.js` pour qu'il soit disponible hors ligne.

### Ajouter un chapitre

Chaque chapitre est un objet dans `data/partieX.js` :

```js
{
  id: 'c24', partie: 6, num: 24, emoji: '🧪',
  titre: '…', sousTitre: '…', duree: '20 min',
  contenu: `<p>HTML du chapitre…</p>`,
  cartes: [ { q: 'Question', r: 'Réponse' } ],
  exercices: [ { niveau: 'comprendre' | 'appliquer' | 'approfondir', question: '<p>…</p>', indice: '…', reponse: '<ul>…</ul>' } ]
}
```

Encadrés disponibles dans le contenu : `<div class="box vie">`, `box analogie`, `box retenir`, `box attention`, et `<div class="schema">` pour les schémas en texte. Lien vers une fiche molécule : `<a data-mol="cafeine">caféine</a>`.

### Les schémas

Pour placer un schéma dans un chapitre : `<figure data-schema="nom-du-schema"></figure>`. Une fiche molécule affiche automatiquement le schéma `mol-<id>` s'il existe.

- `data/schemas-1.js`, `schemas-2.js`, `schemas-3.js` : schémas dessinés à la main en SVG (outils de dessin dans `schemas-1.js`, `window.SVGK`).
- `data/schemas-molecules.js` : formules chimiques exactes, **générées** par `scripts/generer-formules.py` avec RDKit (`pip install rdkit`, puis `python3 scripts/generer-formules.py`). Ne pas modifier ce fichier à la main.

## 5. Tes données

Les cartes, réponses et progrès sont stockés **sur l'appareil**. Pense à faire **Réglages → Exporter** de temps en temps (sauvegarde, ou pour passer à un autre appareil avec Importer).

---

*Contenu éducatif : il ne remplace pas l'avis d'un médecin ou d'un pharmacien.*
