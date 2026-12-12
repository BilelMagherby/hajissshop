# HAJISS - React + Vite

Application React 19 avec TypeScript, Vite 7 et Tailwind CSS 4.
Les animations utilisent Framer Motion. Le menu, les photos, le logo HAJISS
et les versions arabe et anglaise sont conserves.

## Prerequis

Node.js 20.19+ ou 22.12+, avec npm.

## Installation

Depuis la racine du projet :

```sh
npm ci
npm run dev
```

Ouvrir l'adresse indiquee par Vite dans le terminal, normalement
`http://localhost:5173`. Les modifications dans `src/` sont rechargees
automatiquement pendant le developpement.

## Verification et production

```sh
npx tsc --noEmit
npm run build
npm run preview
```

Le resultat de la compilation se trouve dans `dist/`. La commande `preview`
permet de verifier cette version localement avant sa mise en ligne.

La configuration existante utilise `vite-plugin-singlefile` pour regrouper
les ressources de production dans `dist/index.html`. Le projet source reste
une application React + Vite modulaire, et non une page HTML ecrite a la main.
Modifier les fichiers sources, puis relancer la compilation ; ne pas modifier
directement les fichiers de `dist/`.

## Fichiers principaux

- `src/main.tsx` : montage de React avec `createRoot`.
- `src/App.tsx` : composant principal et gestion des interfaces superposees.
- `src/components/CinematicShowcase.tsx` : experience animee au defilement.
- `src/components/CatalogDrawer.tsx` : ouverture du catalogue.
- `src/data/menu.ts` : produits, prix et informations de marque.
- `src/store.tsx` : panier, recherche et interactions.
- `src/i18n.tsx` : langues arabe/anglais et direction RTL/LTR.
- `src/styles/fonts.css` : police Almarai chargee localement.
- `src/assets/brand/` : logo et lettrage HAJISS avec le H personnalise.
- `vite.config.ts` : configuration Vite, React, Tailwind et alias `@/`.

## Commandes reelles

Le panier et le formulaire de commande locaux sont une demonstration
d'interface. Les commandes reelles passent par le lien Foodics officiel
configure dans `src/data/menu.ts` ; aucun serveur de paiement n'est inclus.