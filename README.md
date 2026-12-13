# Parle — débat quotidien FR / EN

Petite application web installable (PWA) pour tenir un rituel de 20 minutes par jour :

- **Aujourd'hui** : le sujet du jour (30 sujets, un jour en anglais, un jour en français), une séance guidée avec minuteur (préparer 3 min, POUR 2 min, CONTRE 2 min, trancher 1 min), l'enregistrement de ta voix et un bilan rapide. Une version « jour difficile » de 2 minutes compte aussi.
- **Mots** : cartes de vocabulaire avec phrase d'exemple, prononciation, et répétition espacée (les mots reviennent le lendemain, puis à 3 jours, puis de plus en plus loin).
- **Suivi** : série de jours, défi 30 jours, calendrier des 5 dernières semaines, réécoute de tes séances, sauvegarde.

Tout reste sur ton téléphone : pas de compte, pas de serveur, rien n'est envoyé.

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
- **Modifier les sujets** : la liste `TOPICS` est en haut du script dans `index.html` (une version anglaise et une française par sujet).
- **Tester en local** : `python3 -m http.server 8000` dans ce dossier, puis ouvrir `http://localhost:8000`.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Toute l'application (interface + logique) |
| `manifest.webmanifest` | Nom, icônes et mode « appli » pour l'installation |
| `sw.js` | Service worker : fonctionnement hors ligne |
| `icons/` | Icônes de l'appli |
| `.nojekyll` | Demande à GitHub Pages de servir les fichiers tels quels |
