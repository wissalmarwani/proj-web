const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// ============================================
// DATABASE (En mémoire pour démo)
// ============================================

let orders = [];
let contacts = [];

// Produits du menu
const products = [
  { id: 1, name: 'Noodle Dish', price: 19.99, originalPrice: 10.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80' },
  { id: 2, name: 'Burger', price: 19.99, originalPrice: 10.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
  { id: 3, name: 'Burger Combo', price: 19.99, originalPrice: 10.99, image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=500&q=80' },
  { id: 4, name: 'Grilled Dish', price: 19.99, originalPrice: 10.99, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80' }
];

// ============================================
// API ROUTES - PRODUITS
// ============================================

// GET tous les produits
app.get('/api/products', (req, res) => {
  res.json(products);
});

// GET un produit par ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Produit non trouvé' });
  }
  res.json(product);
});

// ============================================
// API ROUTES - COMMANDES
// ============================================

// POST créer une commande
app.post('/api/orders', (req, res) => {
  const { items, totalPrice, customerName, customerEmail } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Panier vide' });
  }

  const order = {
    id: orders.length + 1,
    items,
    totalPrice,
    customerName,
    customerEmail,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  res.json({ message: 'Commande créée avec succès', order });
});

// GET toutes les commandes
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// GET une commande par ID
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Commande non trouvée' });
  }
  res.json(order);
});

// ============================================
// API ROUTES - CONTACT
// ============================================

// POST message de contact
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }

  const contact = {
    id: contacts.length + 1,
    name,
    email,
    message,
    createdAt: new Date().toISOString()
  };

  contacts.push(contact);
  res.json({ message: 'Message reçu avec succès', contact });
});

// GET tous les messages de contact
app.get('/api/contact', (req, res) => {
  res.json(contacts);
});

// ============================================
// PAGE D'ACCUEIL
// ============================================

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ============================================
// DÉMARRAGE DU SERVEUR
// ============================================

app.listen(PORT, () => {
  console.log(`🍽 Serveur Flavours Restaurant lancé sur http://localhost:${PORT}`);
  console.log(`📡 API disponible sur http://localhost:${PORT}/api`);
});
