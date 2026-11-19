# Site Web Personnel & CV en Ligne — Baptiste Demoulin

Portfolio d'ingénieur et CV en ligne moderne, minimaliste et bilingue (**Français / Anglais**), conçu pour valoriser un profil d'**ingénieur automaticien** auprès des recruteurs et responsables techniques.

Le site est entièrement statique, ultra-rapide (scores Google Lighthouse 95-100), sans dépendances lourdes côté client, et configuré pour un hébergement gratuit et continu sur **GitHub Pages**.

---

## ⚡ Caractéristiques Principales

- **Framework** : [Astro](https://astro.build/) en mode statique (`output: 'static'`).
- **Typage Strict** : TypeScript (`astro/tsconfigs/strict`) sans compromis.
- **Styles & Typographie** : Tailwind CSS avec `@tailwindcss/typography` et polices auto-hébergées (`Inter` et `JetBrains Mono` via `@fontsource`).
- **Internationalisation (i18n)** : Routage bilingue natif (`/fr/...` et `/en/...`), sélecteur de langue synchrone conservant le contexte de page, redirection automatique douce à la racine.
- **Gestion de Contenu Découplée** : Astro Content Collections avec validation de schéma Zod (`src/content.config.ts`) pour les carnets d'ingénierie Markdown.
- **Accessibilité & SEO** : Balises HTML5 sémantiques, contrastes WCAG 2.1 AA, Open Graph, balises `hreflang`, sitemap XML automatique et lien d'évitement clavier (_skip link_).
- **Maintenance Express** : Source de vérité unique (`src/data/siteConfig.ts`) pour mettre à jour vos coordonnées ou votre statut de disponibilité en moins de 30 secondes.

---

## 🛠️ Prérequis

- **Node.js** : Version `22.x` ou supérieure (testé et validé sous Node 25).
- **Gestionnaire de paquets** : `npm` (inclus avec Node.js).
- **Git** : Installé sur votre poste.

---

## 💻 Commandes Utiles

### 1. Installation des dépendances

```bash
npm install
```

### 2. Lancer le serveur de développement local

```bash
npm run dev
```

Le site sera accessible localement à l'adresse : [http://localhost:4321/](http://localhost:4321/) (ou [http://localhost:4321/fr/](http://localhost:4321/fr/)).

### 3. Vérification des types et du code (Diagnostics)

```bash
npx astro check
```

Cette commande inspecte l'intégralité des fichiers `.astro`, `.ts` et les collections de contenu Markdown pour détecter toute erreur de typage ou métadonnée manquante.

### 4. Compiler le site pour la production

```bash
npm run build
```

Génère l'ensemble des fichiers HTML, CSS, JS et sitemaps optimisés dans le dossier `dist/`.

### 5. Prévisualiser le build de production localement

```bash
npm run preview
```

---

## 🚀 Déploiement Automatique sur GitHub Pages

Le déploiement est entièrement automatisé via le workflow GitHub Actions situé dans `.github/workflows/deploy.yml`.

### Étapes de configuration sur GitHub :

1. **Vérifier l'URL dans `astro.config.mjs`** :
   - Ouvrez `astro.config.mjs`.
   - Ajustez la directive `site` avec votre nom d'utilisateur GitHub :
     ```javascript
     site: 'https://<votre-pseudo>.github.io',
     ```
   - Si votre dépôt GitHub s'appelle `Site_CV` et que vous **ne l'utilisez pas** comme dépôt racine `<votre-pseudo>.github.io`, ajustez `base` :
     ```javascript
     base: '/Site_CV',
     ```
     _(Si votre dépôt s'appelle exactement `<votre-pseudo>.github.io`, laissez `base: '/'`)._

2. **Activer GitHub Pages dans les paramètres du dépôt** :
   - Rendez-vous sur votre dépôt GitHub : `https://github.com/<votre-pseudo>/<votre-depot>`.
   - Cliquez sur **Settings** (Paramètres) > **Pages** (dans le menu latéral gauche).
   - Sous la section **Build and deployment** :
     - **Source** : sélectionnez **GitHub Actions** (au lieu de _Deploy from a branch_).

3. **Pousser votre code sur la branche `main`** :
   ```bash
   git add .
   git commit -m "feat: initialisation du portfolio et CV"
   git push origin main
   ```
   Le workflow `.github/workflows/deploy.yml` se déclenchera automatiquement et déploiera votre site en environ 1 minute.

---

## 📖 Documentation Détaillée

- 📘 [Guide d'Édition & Maintenance (docs/GUIDE_EDITION.md)](docs/GUIDE_EDITION.md) : **Guide pas à pas pour ajouter un projet, mettre à jour le CV PDF, changer vos coordonnées ou modifier un texte.**
- 📐 [Architecture Système (docs/ARCHITECTURE.md)](docs/ARCHITECTURE.md) : Détail des choix d'architecture, structure des dossiers et fonctionnement de l'i18n.
- 📋 [Journal des Décisions (docs/DECISIONS.md)](docs/DECISIONS.md) : Fiches ADR expliquant le pourquoi de chaque choix technique.
- ⏱️ [Suivi d'Avancement (docs/PROGRESS.md)](docs/PROGRESS.md) : Suivi des tâches du projet.
