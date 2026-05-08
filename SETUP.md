# Guide de Démarrage - Flavours Restaurant

## Installation

### 1. Installer Node.js
Téléchargez et installez [Node.js](https://nodejs.org/) (version 14 ou plus)

### 2. Installer les dépendances
```bash
npm install
```

---

## Démarrage du Projet

### Lancer le serveur
```bash
npm start
```

Vous verrez le message :
```
🍽 Serveur Flavours Restaurant lancé sur http://localhost:3000
📡 API disponible sur http://localhost:3000/api
```

### Accéder au site
Ouvrez votre navigateur et allez à :
```
http://localhost:3000
```

---

## Fonctionnalités

### 🛒 Panier Dynamique
- Cliquez sur **"Order Now"** pour ajouter des produits au panier
- Le compteur de panier s'affiche automatiquement
- Gérez les quantités directement depuis le panier

### 💳 Checkout
- Cliquez sur le bouton **"Procéder au Paiement"** depuis le panier
- Remplissez votre nom et email
- Confirmez votre commande

### 📧 Formulaire de Contact
- Cliquez sur **"Contact Us"** dans le menu
- Remplissez le formulaire et envoyez votre message
- Les messages sont enregistrés en base de données

### 💾 Persistance du Panier
- Votre panier est sauvegardé automatiquement dans `localStorage`
- Il persiste même après fermeture du navigateur

---

## Architecture

```
proj-web-1/
├── index.html          # Page principale
├── styles.css          # Feuille de styles
├── script.js           # JavaScript frontend (panier, API)
├── server.js           # Backend Express (API REST)
├── package.json        # Dépendances Node.js
├── API.md              # Documentation API
├── SETUP.md            # Ce fichier
└── README.md           # Documentation du design
```

---

## Structure API

### Endpoints Principaux

- `GET /api/products` - Récupérer tous les produits
- `GET /api/products/:id` - Récupérer un produit
- `POST /api/orders` - Créer une commande
- `GET /api/orders` - Récupérer les commandes
- `POST /api/contact` - Envoyer un message

Pour plus de détails, consultez [API.md](API.md)

---

## Technologies Utilisées

**Frontend :**
- HTML5
- CSS3 (avec variables CSS, Grid, Flexbox)
- JavaScript (Fetch API, LocalStorage)

**Backend :**
- Node.js
- Express.js
- CORS (pour les requêtes cross-origin)

---

## Développement

### Mode développement
```bash
npm run dev
```

### Fichiers clés à connaître

- **server.js** - Serveur Express et endpoints API
- **script.js** - Logique frontend (panier, formulaires, notifications)
- **styles.css** - Styles responsive

---

## Troubleshooting

### Le serveur ne démarre pas
```
// Vérifier si le port 3000 est utilisé
netstat -ano | findstr :3000
```

### CORS erreur
- Assurez-vous que le serveur est lancé
- Vérifiez que vous accédez via `http://localhost:3000`

### Panier vide après rechargement
- Vérifiez que localStorage est activé
- Essayez d'effacer le cache du navigateur

---

## Contact

Pour des questions ou problèmes, consultez la documentation complète :
- [API.md](API.md) - Documentation de l'API
- [README.md](README.md) - Documentation du design
