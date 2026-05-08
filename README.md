# 🍽️ Flavours Restaurant - Documentation Complète

Un site web restaurant moderne et complet avec **backend Node.js** et **frontend interactif** pour une expérience e-commerce complète.

---

---

## 🎯 Vue d'Ensemble

**Flavours Restaurant** est une plateforme e-commerce complète pour restaurants permettant:
- 🛍️ **Consultation du menu** et des meilleures ventes
- 🛒 **Gestion du panier** avec persistance
- 📦 **Création de commandes** en ligne
- 💬 **Formulaire de contact** pour clients
- 📱 **Design responsive** 100% mobile-friendly
- 🔧 **API REST** backend complètement fonctionnelle

### Technologie Stack
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Base de Données:** En-mémoire (prête pour MongoDB/PostgreSQL)
- **API:** REST avec CORS
- **Déploiement:** Localhost par défaut, scalable


#### 1. Cloner le Projet
```bash
cd c:\Users\user\proj-web-1
```

#### 2. Installer les Dépendances
```bash
npm install
```
Cela installe:
- `express` - Framework web
- `cors` - Gestion des requêtes cross-origin
- `body-parser` - Parsing des données JSON

#### 3. Démarrer le Serveur
```bash
npm start
```

Vous verrez:
```
🍽 Serveur Flavours Restaurant lancé sur http://localhost:3000
📡 API disponible sur http://localhost:3000/api
```

#### 4. Accéder au Site
Ouvrez votre navigateur et allez à:
```
http://localhost:3000
```

### Arrêter le Serveur
Appuyez sur **Ctrl + C** dans le terminal

---

## 🏗️ Architecture du Projet

```
proj-web-1/
├── 📄 index.html              # Page principale HTML
├── 🎨 styles.css              # Feuille de styles CSS
├── 💻 script.js               # JavaScript frontend
├── 🔧 server.js               # Backend Express
├── 📦 package.json            # Dépendances Node.js
├── 📝 README.md               # Cette documentation
├── 📋 SETUP.md                # Guide d'installation
├── 🔌 API.md                  # Documentation API
├── ✨ IMPROVEMENTS.md         # Améliorations détaillées
├── .gitignore                 # Fichiers à ignorer
└── node_modules/              # Dépendances (créé lors install)
```

---

## 📊 Phases de Développement

### Phase 1️⃣ : Infrastructure Backend (Node.js + Express)
**Objectif:** Créer une API REST robuste pour gérer les données

**Ce qui a été fait:**
- ✅ Configuration du serveur Express sur port 3000
- ✅ Installation des dépendances (express, cors, body-parser)
- ✅ Création des routes API pour produits, commandes, contact
- ✅ Activation de CORS pour requêtes cross-origin
- ✅ Validation des données entrantes

**Endpoints Créés:**
- `GET /api/products` - Liste des produits
- `GET /api/products/:id` - Détail d'un produit
- `POST /api/orders` - Création de commande
- `GET /api/orders` - Liste des commandes
- `POST /api/contact` - Envoi message contact

**Fichiers:**
- `server.js` - 100+ lignes de code Express
- `package.json` - Configuration npm

---

### Phase 2️⃣ : Frontend Interactif (JavaScript)
**Objectif:** Créer une expérience utilisateur fluide et réactive

**Ce qui a été fait:**
- ✅ Système de panier avec localStorage persistant
- ✅ Modals interactifs (Panier, Checkout, Contact)
- ✅ Système de notifications toast
- ✅ Intégration API avec Fetch
- ✅ Gestion d'état en temps réel

**Fonctionnalités:**
- Ajout/suppression de produits
- Modification des quantités
- Calcul automatique du total
- Sauvegarde du panier dans le navigateur
- Formulaires validés
- Feedback utilisateur constant

---


## 🔌 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints Produits

#### GET `/api/products`
Récupère tous les produits du menu

**Réponse (200):**
```json
[
  {
    "id": 1,
    "name": "Noodle Dish",
    "price": 19.99,
    "originalPrice": 10.99,
    "image": "https://images.unsplash.com/..."
  },
  ...
]
```

#### GET `/api/products/:id`
Récupère un produit par ID

**Réponse (200):**
```json
{
  "id": 1,
  "name": "Noodle Dish",
  "price": 19.99,
  "originalPrice": 10.99,
  "image": "https://images.unsplash.com/..."
}
```

### Endpoints Commandes

#### POST `/api/orders`
Crée une nouvelle commande

**Body:**
```json
{
  "items": [
    {
      "id": 1,
      "name": "Noodle Dish",
      "price": 19.99,
      "quantity": 2
    }
  ],
  "totalPrice": 39.98,
  "customerName": "Jean Dupont",
  "customerEmail": "jean@example.com"
}
```

**Réponse (200):**
```json
{
  "message": "Commande créée avec succès",
  "order": {
    "id": 1,
    "items": [...],
    "totalPrice": 39.98,
    "customerName": "Jean Dupont",
    "customerEmail": "jean@example.com",
    "status": "pending",
    "createdAt": "2026-05-08T12:00:00.000Z"
  }
}
```

**Erreurs:**
- 400: Panier vide ou champs manquants
- 500: Erreur serveur

#### GET `/api/orders`
Récupère toutes les commandes

#### GET `/api/orders/:id`
Récupère une commande spécifique

### Endpoints Contact

#### POST `/api/contact`
Envoie un message de contact

**Body:**
```json
{
  "name": "Marie Martin",
  "email": "marie@example.com",
  "message": "J'aimerais plus d'informations..."
}
```

**Réponse (200):**
```json
{
  "message": "Message reçu avec succès",
  "contact": {
    "id": 1,
    "name": "Marie Martin",
    "email": "marie@example.com",
    "message": "...",
    "createdAt": "2026-05-08T12:00:00.000Z"
  }
}
```

#### GET `/api/contact`
Récupère tous les messages de contact

---

## 👤 Guide Utilisateur

### Pour les Clients

#### 1. Parcourir le Menu
1. Arrivez sur la page d'accueil
2. Explorez la Hero Section accrocheur
3. Scrollez pour voir "Pourquoi Choisir Flavours"
4. Regardez les avis clients (Testimonials)
5. Découvrez les meilleures ventes

#### 2. Ajouter au Panier
1. Cliquez sur "Order Now" sur un produit
2. Vous verrez une notification de confirmation
3. Le compteur du panier se met à jour (🛒 (n))

#### 3. Consulter le Panier
1. Cliquez sur le bouton 🛒 dans la navbar
2. Voyez tous vos articles avec quantités
3. Modifiez les quantités avec les champs
4. Supprimez des articles avec le bouton ✕
5. Consultez le total automatique

#### 4. Passer Commande
1. Cliquez sur "Procéder au Paiement" depuis le panier
2. Remplissez votre nom et email
3. Vérifiez le total de votre commande
4. Cliquez sur "Confirmer la Commande"
5. Recevez un numéro de commande unique
6. Votre panier se vide automatiquement

#### 5. Envoyer un Message
1. Cliquez sur "Contact Us" dans la navbar
2. Remplissez le formulaire (nom, email, message)
3. Cliquez sur "Envoyer"
4. Recevez une confirmation

#### 6. Consulter le Footer
1. Scrollez vers le bas
2. Voyez les horaires complets
3. Contactez le restaurant
4. Visitez les réseaux sociaux
5. Accédez aux liens importants


#### Démarrer le Développement
```bash
npm start
# Le serveur démarre sur http://localhost:3000
```

#### Modifier les Produits
**Fichier:** `server.js` (lignes 18-25)
```javascript
const products = [
  { id: 1, name: 'Noodle Dish', price: 19.99, ... },
  // Ajoutez ou modifiez ici
];
```

#### Ajouter de Nouveaux Endpoints
**Fichier:** `server.js`
```javascript
app.get('/api/new-endpoint', (req, res) => {
  // Votre logique ici
  res.json({ data: 'value' });
});
```

#### Modifier le Frontend
**Fichiers:**
- `index.html` - Ajouter des sections HTML
- `styles.css` - Modifier ou ajouter des styles
- `script.js` - Ajouter de la logique JavaScript

---

## 📝 Structure HTML

### Barre de Navigation
```html
<header class="topbar">
  <div class="container nav-wrap">
    <div class="brand">🍽 FLAVOURS</div>
    <nav class="nav-links">
      <!-- Liens de navigation -->
    </nav>
    <div class="nav-actions">
      <button class="cart-btn">🛒 (0)</button>
      <button class="contact-btn">Contact Us</button>
    </div>
  </div>
</header>
```

### Hero Section
- Titre accrocheur
- Sous-titre descriptif
- Deux boutons d'action
- 3 statistiques clés
- Image immersive

### Sections Principales
1. **Hero** - Accueil impactant
2. **Why Choose Us** - 4 raisons de nous choisir
3. **Testimonials** - Avis clients
4. **Menu** - Produits principaux
5. **Best Sellers** - Meilleures ventes
6. **Footer** - Informations complètes

### Modals
- **Cart Modal** - Affichage du panier
- **Checkout Modal** - Formulaire de commande
- **Contact Modal** - Formulaire de contact

---

## 🎨 Styles CSS

### Variables de Couleur


### Classes Principales
- `.container` - Largeur max 1200px, responsive
- `.hero` - Section hero avec dégradé
- `.why-choose-us` - Section raisons
- `.testimonials` - Avis clients
- `.best-sellers` - Meilleures ventes
- `.footer` - Pied de page complet
- `.modal` - Modals overlay
- `.btn-primary` / `.btn-secondary` - Boutons

### Responsive Breakpoints
- **1200px+** - Desktop complet
- **768px - 1024px** - Tablette
- **< 480px** - Mobile

---

## 💻 JavaScript Frontend

### Gestion du Panier
```javascript
addToCart(productId)      // Ajouter un produit
removeFromCart(productId) // Retirer un produit
updateQuantity(id, qty)   // Modifier la quantité
calculateTotal()          // Calcul automatique
saveCart()               // Sauvegarde localStorage
```

### Modals
```javascript
openCartModal()      // Afficher le panier
closeCartModal()     // Fermer le panier
openCheckoutModal()  // Formulaire commande
closeCheckoutModal() // Fermer checkout
```

### API Calls
```javascript
fetch('/api/products')      // Récupère produits
fetch('/api/orders', {...}) // Crée commande
fetch('/api/contact', {...})// Envoie message
```

### Notifications
```javascript
showNotification(message, type)
// Types: 'success', 'error', 'info'
```
