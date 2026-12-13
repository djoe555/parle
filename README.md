# Parle — débat quotidien FR / EN

Application web installable (PWA) pour progresser chaque jour en français et en anglais.

- **Parler** : quêtes du jour, défi de 30 sujets (un jour EN, un jour FR) ou sujet libre parmi 66 autres, séance de débat guidée et enregistrée, bilan, plan « si… alors… », conseil d'expert du jour.
- **Écrire** : sujet par thème, structure guidée, connecteurs à insérer, correcteur orthographe et grammaire (LanguageTool), ajout des mots mal écrits à tes révisions, journal d'idées.
- **Jeux** : quiz éclair, phrase à trous, anagramme, dictée, vrai ou faux, survie. Sur tes mots ou sur 5 paquets intégrés (anglais pro, connecteurs FR et EN, faux amis, expressions pro). Combos, records, XP.
- **Mots** : traduction automatique, explication du dictionnaire, cartes à répétition espacée (dans les deux sens).
- **Apprendre** : progression (niveaux, badges, équilibre des 4 types d'activités), séances, journal, « Débloquer le mental », conseils d'experts sourcés, boîte à phrases FR/EN avec audio, méthodes PREP/SCQA, prononciation, erreurs fréquentes.

Tes données restent sur ton téléphone. Quand tu es connecté, seuls le texte à corriger, le mot à expliquer ou à traduire sont envoyés aux services gratuits LanguageTool, Free Dictionary API, Wiktionary et MyMemory.

## Déployer sur GitHub Pages (5 minutes)

1. Crée un dépôt sur GitHub, par exemple `parle` (public, ou privé si ton compte GitHub permet Pages en privé).
2. Envoie tous les fichiers de ce dossier à la racine du dépôt :
   ```bash
   git init
   git add .
   git commit -m "Parle v1"
   git branch -M main
   git remote add origin https://github.com/<ton-pseudo>/parle.git
   git push -u origin main
   ```
   Ou plus simple : sur la page du dépôt, **Add file > Upload files**, et glisse tous les fichiers (avec le dossier `icons`).
3. Dans le dépôt : **Settings > Pages > Build and deployment > Source : Deploy from a branch**, choisis `main` et `/ (root)`, puis **Save**.
4. Après une à deux minutes, l'appli est en ligne sur `https://<ton-pseudo>.github.io/parle/`.

## L'installer sur ton téléphone

- **iPhone (Safari)** : ouvre l'adresse, touche **Partager**, puis **Sur l'écran d'accueil**.
- **Android (Chrome)** : ouvre l'adresse, menu **⋮**, puis **Installer l'application** (ou **Ajouter à l'écran d'accueil**).

Au premier enregistrement, autorise l'accès au micro. L'appli marche ensuite hors ligne.

## Bon à savoir

- **Sauvegarde** : les séances et les mots sont stockés dans le navigateur du téléphone. Exporte une sauvegarde de temps en temps (onglet Suivi > Exporter). Si tu supprimes l'appli ou les données de Safari/Chrome, tout est effacé. Les enregistrements audio ne sont pas inclus dans l'export.
- **Mise à jour** : après avoir modifié un fichier, change `CACHE_VERSION` dans `sw.js` (par ex. `parle-v1.0.1`), pousse sur GitHub, puis ferme et rouvre l'appli.
- **Modifier les contenus** : tout est dans `js/data.js` (sujets, paquets de mots, conseils, phrases).
- **Tester en local** : `python3 -m http.server 8000` dans ce dossier, puis ouvrir `http://localhost:8000`.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page |
| `css/app.css` | Styles |
| `js/app.js` | Écrans et navigation |
| `js/core.js` | Données, XP, badges, quêtes, répétition espacée |
| `js/games.js` | Les 6 jeux |
| `js/api.js` | Correcteur, dictionnaires, traduction |
| `js/data.js` | Contenus : sujets, paquets de mots, conseils, phrases |
| `manifest.webmanifest` | Nom, icônes et mode « appli » pour l'installation |
| `sw.js` | Service worker : fonctionnement hors ligne |
| `icons/` | Icônes de l'appli |
| `.nojekyll` | Demande à GitHub Pages de servir les fichiers tels quels |
