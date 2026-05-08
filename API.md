# Documentation API - Flavours Restaurant

## Configuration

L'API est disponible sur `http://localhost:3000/api`

---

## Endpoints

### Produits

#### GET `/api/products`
Récupère tous les produits du menu.

**Réponse :**
```json
[
  {
    "id": 1,
    "name": "Noodle Dish",
    "price": 19.99,
    "originalPrice": 10.99,
    "image": "https://..."
  },
  ...
]
```

#### GET `/api/products/:id`
Récupère un produit par ID.

**Réponse :**
```json
{
  "id": 1,
  "name": "Noodle Dish",
  "price": 19.99,
  "originalPrice": 10.99,
  "image": "https://..."
}
```

---

### Commandes

#### POST `/api/orders`
Crée une nouvelle commande.

**Body :**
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

**Réponse :**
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

#### GET `/api/orders`
Récupère toutes les commandes.

**Réponse :**
```json
[
  {
    "id": 1,
    "items": [...],
    "totalPrice": 39.98,
    "customerName": "Jean Dupont",
    "customerEmail": "jean@example.com",
    "status": "pending",
    "createdAt": "2026-05-08T12:00:00.000Z"
  },
  ...
]
```

#### GET `/api/orders/:id`
Récupère une commande spécifique.

---

### Messages de Contact

#### POST `/api/contact`
Envoie un message de contact.

**Body :**
```json
{
  "name": "Marie Martin",
  "email": "marie@example.com",
  "message": "J'aimerais plus d'informations..."
}
```

**Réponse :**
```json
{
  "message": "Message reçu avec succès",
  "contact": {
    "id": 1,
    "name": "Marie Martin",
    "email": "marie@example.com",
    "message": "J'aimerais plus d'informations...",
    "createdAt": "2026-05-08T12:00:00.000Z"
  }
}
```

#### GET `/api/contact`
Récupère tous les messages de contact.

---

## Codes d'Erreur

- **400** : Mauvaise requête (champs manquants)
- **404** : Ressource non trouvée
- **500** : Erreur serveur

---

## Exemples avec cURL

```bash
# Récupérer tous les produits
curl http://localhost:3000/api/products

# Créer une commande
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"id": 1, "name": "Noodle Dish", "price": 19.99, "quantity": 2}],
    "totalPrice": 39.98,
    "customerName": "Jean Dupont",
    "customerEmail": "jean@example.com"
  }'

# Envoyer un message de contact
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Marie Martin",
    "email": "marie@example.com",
    "message": "Bonjour..."
  }'
```
