# DropBTP — SaaS Bilingue (FR / EN) de Leads Qualifiés pour Artisans

## Aperçu du Projet
- **Nom** : DropBTP
- **Objectif** : Plateforme SaaS B2B/B2C mettant en relation des particuliers/clients avec des artisans qualifiés. Les clients publient gratuitement leurs demandes de travaux (annonces), l'équipe Super Admin qualifie les leads, et les artisans achètent des crédits pour débloquer les coordonnées des leads qualifiés.
- **Langues** : Français (FR) et Anglais (EN) avec sélecteur dynamique.

## URLs
- **Prévisualisation Sandbox** : https://3000-sbx-11d59e9e5364fb987fa4f45a316e2ccc.sandbox.westus2-prod.sspark.ai
- **GitHub** : https://github.com/rollandmatys42-alt/dropbtp

## Fonctionnalités Implémentées
1. **Vitrine & Bourse aux Annonces / Leads** :
   - Hero section bilingue FR/EN inspirée des plateformes de mise en relation (Travaux.com, Bark, Thumbtack).
   - Dépôt d'annonce travaux par le client (`POST /api/leads`).
   - Liste des leads qualifiés filtrables par corps de métier (Plomberie, Électricité, Peinture, Toiture, Menuiserie, Maçonnerie) avec coordonnées anonymisées avant déblocage.
2. **Dashboard Client** :
   - Suivi des demandes de travaux (`pending_review`, `qualified`, `closed`) et du nombre d'artisans intéressés.
3. **Dashboard Artisan** :
   - Solde de crédits et achat de packs de crédits (`POST /api/artisan/:id/credits`).
   - Déblocage de leads qualifiés (`POST /api/leads/:id/unlock`).
   - Suivi des leads débloqués (coordonnées complètes, statut du devis : Débloqué, Devis envoyé, Chantier gagné, Perdu, montant du devis).
4. **Dashboard Super Admin** :
   - Statistiques globales (revenus en €, total annonces, leads débloqués, artisans inscrits).
   - Qualification des annonces en attente avec définition du prix en crédits (`PATCH /api/admin/leads/:id`).
   - Vérification des profils artisans (`PATCH /api/admin/users/:id/verify`).

## Architecture & Données
- **Backend** : Hono + TypeScript sur Cloudflare Workers/Pages.
- **Base de données** : Cloudflare D1 (SQLite) avec migrations dans `migrations/0001_initial_schema.sql` et données de test dans `seed.sql` (`users`, `leads`, `lead_unlocks`, `credit_transactions`).
- **Frontend** : HTML5, Tailwind CSS (CDN), FontAwesome (CDN), JavaScript vanilla (`public/static/app.js`).

## Guide d'utilisation rapide (Comptes Démo)
La barre supérieure propose un **Accès Démo Rapide** en 1 clic :
- **Super Admin** (`admin@dropbtp.com`)
- **Artisan** (`artisan@dropbtp.com`)
- **Client** (`client@dropbtp.com`)

## Déploiement
- **Plateforme** : Cloudflare Pages + D1
- **Statut** : ✅ Actif en prévisualisation locale (`pm2`)
- **Dernière mise à jour** : 2026-12-17
