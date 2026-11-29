# Mettre ORDINARE PRO sur GitHub et l'installer sur votre appareil

Résultat : un lien web (`https://VOTRE-NOM.github.io/ordinare-pro/`) à ouvrir sur n'importe quel appareil, puis à **installer** comme une vraie application (icône sur l'écran d'accueil, plein écran, fonctionne aussi sans connexion).

Gratuit. Compter 15 minutes la première fois.

## Étape 1 : créer le compte et le dépôt

1. Créez un compte gratuit sur https://github.com (ou connectez-vous).
2. Cliquez sur **+** en haut à droite, puis **New repository**.
3. *Repository name* : `ordinare-pro`.
4. Choisissez **Public** (nécessaire pour la publication gratuite ; le projet ne contient aucun secret ni aucune donnée personnelle).
5. Ne cochez rien d'autre (ni README, ni .gitignore). Cliquez sur **Create repository**.
6. Gardez la page ouverte : elle affiche l'adresse du dépôt, du type `https://github.com/VOTRE-NOM/ordinare-pro.git`.

## Étape 2 : envoyer le projet (Windows)

1. Installez **Git pour Windows** : https://git-scm.com/download/win (options par défaut). Rouvrez ensuite PowerShell.
2. Dites à Git qui vous êtes (une seule fois) :
   ```
   git config --global user.name "Votre Nom"
   git config --global user.email "votre-email@exemple.com"
   ```
3. Décompressez l'archive, ouvrez PowerShell **dans le dossier `ordinare-pro`** (barre d'adresse de l'Explorateur → taper `powershell` → Entrée), puis :
   ```
   git init
   git add .
   git commit -m "ORDINARE PRO - premiere version"
   git branch -M main
   git remote add origin https://github.com/VOTRE-NOM/ordinare-pro.git
   git push -u origin main
   ```
   Une fenêtre du navigateur s'ouvre pour vous connecter à GitHub : acceptez. Ne saisissez jamais votre mot de passe GitHub dans un fichier et ne me le communiquez pas.

> Alternative sans Git : sur la page du dépôt, **uploading an existing file**, puis glissez **tout le contenu** du dossier, **y compris le dossier caché `.github`**. Sous Windows ce dossier est souvent oublié : si vous l'oubliez, la publication ne démarrera pas. La méthode Git est plus sûre.

## Étape 3 : activer la publication

1. Sur GitHub, ouvrez votre dépôt → **Settings** → **Pages** (menu de gauche).
2. Dans *Build and deployment* → *Source*, choisissez **GitHub Actions**.
3. Ouvrez l'onglet **Actions** : une exécution « Publier ORDINARE PRO » est en cours (1 à 3 minutes). Quand elle est verte ✅, l'adresse de votre application s'affiche dans **Settings → Pages**.
   Si elle ne démarre pas, cliquez sur *Publier ORDINARE PRO* → **Run workflow**.
4. Si elle est rouge ❌ : cliquez dessus, copiez le message d'erreur et envoyez-le-moi, je corrige.

## Étape 4 : installer l'application

Ouvrez l'adresse de votre application, puis :

| Appareil | Comment installer |
|---|---|
| **Android** (Chrome) | Menu ⋮ → **Installer l'application** (ou *Ajouter à l'écran d'accueil*) |
| **iPhone / iPad** (Safari uniquement) | Bouton Partager → **Sur l'écran d'accueil** |
| **Windows / Mac** (Chrome ou Edge) | Icône d'installation à droite de la barre d'adresse → **Installer** |

## Télécharger une copie de l'application construite

Onglet **Actions** → cliquez sur la dernière exécution verte → section **Artifacts** → `ordinare-pro-dist` (fichier ZIP du site prêt à héberger).

## À savoir

- **Les données restent sur chaque appareil.** Elles sont enregistrées dans le navigateur de l'appareil : le téléphone et l'ordinateur ne partagent rien pour l'instant. La synchronisation et le compte utilisateur arriveront avec Supabase. Pensez à la sauvegarde JSON (*Paramètres → Télécharger une sauvegarde*).
- **Effacer les données du navigateur efface celles de l'application.** Faites une sauvegarde avant.
- **Mises à jour :** après chaque modification envoyée sur `main` (`git add .`, `git commit -m "..."`, `git push`), l'application se republie seule. L'appareil récupère la nouvelle version à la prochaine ouverture avec connexion.
- **Vraie application Android (fichier APK)** : étape ultérieure avec Capacitor. L'installation ci-dessus donne déjà une application utilisable sur Android sans passer par le Play Store.
