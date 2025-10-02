# Application Mobile de Vente - Compatible IntelliDCIS

## Description
Application mobile développée avec Ionic + Angular pour la gestion des ventes sur le terrain, compatible avec le système IntelliDCIS.

## Fonctionnalités

### ✅ Modules implémentés
1. **Authentification** - Connexion vendeur avec synchronisation
2. **Gestion des clients** - Liste, recherche, ajout de nouveaux clients
3. **Saisie des ventes** - Interface complète avec calculs automatiques
4. **Tableau de bord** - Statistiques et actions rapides
5. **Services métier** - Gestion des prix, stock, calculs

### 🔄 Modules en cours
6. **Impression Bluetooth** - Service prêt, nécessite plugin natif
7. **Export Excel** - Service implémenté, nécessite librairie xlsx
8. **Historique des ventes** - Structure prête
9. **Synchronisation avancée** - Bidirectionnelle avec IntelliDCIS

## Architecture

```
src/app/
├── models/           # Interfaces TypeScript
├── services/         # Services métier
├── pages/           # Pages de l'application
│   ├── login/       # Authentification
│   ├── clients/     # Gestion clients
│   └── vente/       # Saisie des ventes
└── tabs/            # Navigation principale
```

## Installation

1. **Prérequis**
   ```bash
   npm install -g @ionic/cli
   npm install -g @angular/cli
   ```

2. **Installation des dépendances**
   ```bash
   npm install
   ```

3. **Base de données**
   - Importer `database/schema.sql` dans MySQL
   - Configurer l'API PHP (voir section Backend)

4. **Lancement**
   ```bash
   ionic serve
   ```

## Backend API (PHP)

### Endpoints requis
```
POST /api/login              # Authentification
GET  /api/clients            # Liste des clients
POST /api/clients            # Créer un client
GET  /api/produits           # Liste des produits
GET  /api/baremes            # Barèmes de prix
GET  /api/stock-van          # Stock du VAN
GET  /api/types-client       # Types de clients
POST /api/ventes             # Créer une vente
GET  /api/ventes/jour/{date} # Ventes du jour
POST /api/sync-ventes        # Synchroniser les ventes
```

## Intégration IntelliDCIS

### Tables compatibles
- `clients` → Module Clients IntelliDCIS
- `produits` → Catalogue produits
- `baremes_prix` → Barème des prix
- `ventes` → Ventes camion
- `stock_van` → Chargement camion

### Format d'export Excel
Compatible avec l'import IntelliDCIS :
- Date, N° Document, Client, Produit, Quantité, Prix, Montant, Mode paiement

## Prochaines étapes

### Phase 1 - Finalisation core
- [ ] Implémenter l'API PHP backend
- [ ] Tester la synchronisation complète
- [ ] Finaliser les calculs de prix et remises

### Phase 2 - Fonctionnalités avancées
- [ ] Plugin impression Bluetooth
- [ ] Export Excel natif
- [ ] Mode hors ligne avec SQLite
- [ ] Synchronisation bidirectionnelle

### Phase 3 - Production
- [ ] Build Android/iOS
- [ ] Tests sur terrain
- [ ] Formation utilisateurs
- [ ] Déploiement

## Technologies utilisées
- **Frontend** : Ionic 8 + Angular 20
- **Backend** : PHP + MySQL
- **Mobile** : Capacitor
- **Impression** : Bluetooth ESC/POS
- **Export** : xlsx.js

## Contact
Développé pour UCB - Compatible IntelliDCIS v2.1