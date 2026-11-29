# ORDINARE PRO

> Votre vie en ordre, vos finances sous contrôle.

Prototype interactif (lot 1) : tableau de bord, module **Finance** complet, **Paramètres**, français/anglais, mode clair/sombre.
L'application démarre **vide** : aucune donnée fictive. Vos données sont enregistrées **uniquement dans votre navigateur**. Pas de compte, pas de cloud, aucune clé API.

## Installer et lancer (Windows)

1. **Installer Node.js** (version « LTS ») : https://nodejs.org → télécharger, installer en laissant les options par défaut, puis **redémarrer l'ordinateur**.
2. **Vérifier** : ouvrir *PowerShell* (touche Windows, taper `PowerShell`) et taper :
   ```
   node -v
   npm -v
   ```
   Deux numéros de version doivent s'afficher (Node 18 ou plus).
3. **Décompresser** `ordinare-pro.zip` (clic droit → *Extraire tout…*), par exemple dans `C:\Projets\ordinare-pro`.
4. **Ouvrir un terminal dans le dossier** : dans l'Explorateur, ouvrir le dossier `ordinare-pro`, cliquer dans la barre d'adresse, taper `powershell`, Entrée.
5. **Installer les dépendances** (une seule fois, 1 à 3 minutes, internet requis) :
   ```
   npm install
   ```
6. **Lancer l'application** :
   ```
   npm run dev
   ```
7. **Ouvrir** http://localhost:5173 dans votre navigateur. Pour arrêter : `Ctrl + C` dans le terminal.

### Si ça ne marche pas
- *« npm : l'exécution de scripts est désactivée sur ce système »* : dans PowerShell, taper
  `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, répondre `O`, puis recommencer. (Ou utiliser l'invite de commandes `cmd` à la place de PowerShell.)
- *« port 5173 déjà utilisé »* : Vite proposera automatiquement un autre port, utilisez l'adresse affichée.
- Page blanche : appuyer sur `F12`, onglet *Console*, et me copier le message d'erreur rouge.

## Mettre sur GitHub et installer sur votre appareil
Voir **GUIDE_GITHUB.md** (publication gratuite sur GitHub Pages, installation sur Android, iPhone et ordinateur).

## Tester

| Test | Commande / action |
|---|---|
| Vérifier les calculs financiers (23 contrôles) | `npm run check:finance` |
| Vérifier le code TypeScript | `npm run typecheck` |
| Construire la version finale | `npm run build` (résultat dans `dist/`) |
| Tester sur téléphone | `npm run dev -- --host`, puis ouvrir l'adresse « Network » affichée, depuis un téléphone sur le même Wi-Fi |
| Aperçu mobile sur ordinateur | `F12` dans Chrome/Edge → icône téléphone/tablette |
| Tester la persistance | ajouter une dépense, appuyer sur `F5` : elle doit rester |
| Repartir de zéro | *Paramètres → Effacer toutes les données* |

## Où se trouve quoi

```
src/
├─ main.tsx, App.tsx        Démarrage et routes
├─ modules.tsx              ★ Registre des 9 pages (menu + routes générés d'ici)
├─ types/                   Types de données (Transaction, Task, Project…)
├─ data/                    Catégories, devises, état de départ vide (initialData.ts)
├─ lib/                     Calculs purs : finance.ts (centimes exacts), dates, format, work
├─ i18n/                    fr.ts (référence) + en.ts : TOUS les textes de l'application
├─ services/repository.ts   Seule porte d'accès au stockage (localStorage → Supabase plus tard)
├─ store/AppContext.tsx     État global + sauvegarde automatique
├─ hooks/                   useT (traduction), useFormat (montants/dates)
├─ components/ui|layout|charts|finance   Briques réutilisables
└─ pages/                   Dashboard, Finance, Settings, ComingSoon
```

**Modifier un texte** : `src/i18n/fr.ts` et `src/i18n/en.ts`. **Modifier une couleur** : `tailwind.config.js`. **Ajouter une catégorie** : `src/data/categories.ts` (+ son texte dans les deux dictionnaires).

## Prochaines étapes
Lot 2 : Organisation, Planning, Projets · Lot 3 : Événements, Conseil (assistant à règles), Statistiques · Lot 4 : Supabase (authentification, base de données, règles de sécurité RLS, synchronisation).
