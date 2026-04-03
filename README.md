# Site Web du Restaurant Flavours

Un site web restaurant minimaliste et responsive présentant un menu avec 4 produits.

---

## Structure HTML

### Configuration du Document
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Flavours Restaurant</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="styles.css" />
  </head>
```
- **DOCTYPE html5:** Définit la norme HTML5
- **lang="en":** Définit la langue à anglais
- **meta charset:** Assure l'encodage correct des caractères (UTF-8)
- **viewport meta:** Rend le site responsive sur mobile
- **Google Font:** Importe la police "Outfit" en poids 400, 600, 700
- **Lien CSS:** Lie la feuille de style externe

---

### Barre de Navigation (En-tête)
```html
<header class="topbar">
  <div class="container nav-wrap">
    <div class="brand">
      <span class="brand-icon">🍽</span>
      <span class="brand-text">FLAVOURS</span>
    </div>

    <nav class="nav-links">
      <a class="active" href="#">Home</a>
      <a href="#">About Us</a>
      <a href="#">Products</a>
      <a href="#">Contact Us</a>
    </nav>

    <div class="nav-actions">
      <button class="cart-btn">🛒</button>
      <button class="contact-btn">Contact Us</button>
    </div>
  </div>
</header>
```
- **HTML Sémantique:** Utilise `<header>` et `<nav>` pour une structure correcte
- **Section Marque:** Logo emoji + texte "FLAVOURS"
- **Liens de Navigation:** 4 éléments de menu principaux (Accueil est marqué comme "actif")
- **Boutons d'Action:** Icône panier et bouton Contact à droite

---

### Hero Section
```html
<section class="hero">
  <div class="container">
    <h1>Your <span>Go-To</span> Spot For Great <span>Food</span></h1>
    <p>Join Us for Delicious Meals and Memorable Moments!</p>
    <button class="btn-primary">Order Now</button>
  </div>
</section>
```
- Bannière centrée simple avec titre, sous-titre et bouton d'appel à l'action
- Les spans enrobées dans `<span>` servent à styliser des mots spécifiques en orange

---

### Menu Section
```html
<section class="menu-section">
  <div class="container">
    <header class="menu-header">
      <h2>Most Ordered <span>Food Menu</span></h2>
      <p>Top Picks from Our Customers..</p>
    </header>

    <div class="menu-grid">
      <article class="food-card">
        <img src="https://images.unsplash.com/..." alt="Pizza Combo" />
        <h3>Product Name Here</h3>
        <p class="price">$19.99 <del>$10.99</del></p>
        <button>Order Now</button>
      </article>
      <!-- 3 more identical cards -->
    </div>
  </div>
</section>
```
- En-tête de section avec titre et description
- **food-card:** Chaque produit a une image, un nom, un prix (ancien prix barré), un bouton de commande
- Balise `<article>` pour les cartes de produits sémantiques
- Balise `<del>` pour barrer le prix original

---

## Styles CSS

### Variables de Couleur
```css
:root {
  --brand: #f68e1f;      /* Accent orange */
  --ink: #23242c;        /* Texte gris foncé */
  --nav-bg: #f7e6d7;     /* Barre de nav beige */
}
```
Les variables CSS facilitent la mise à jour des couleurs globalement.

---

### Réinitialisation Globale
```css
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: "Outfit", sans-serif;
  color: var(--ink);
  background: #fff;
}
```
- **box-sizing:** Le remplissage/bordures sont inclus dans les calculs de largeur
- **margin: 0:** Supprime les marges de navigateur par défaut
- **Font:** Tout le texte utilise "Outfit" sans-serif
- **Couleurs:** Texte foncé sur fond blanc

---

### Conteneur (Largeur Responsive)
```css
.container {
  width: min(1200px, 92vw);
  margin: 0 auto;
}
```
- `min(1200px, 92vw)`: Contenu max 1200px de large ou 92% de la fenêtre, le plus petit
- `margin: 0 auto`: Centre le contenu horizontalement

---

### Barre de Navigation
```css
.topbar {
  background: var(--nav-bg);      /* Fond beige */
  border-bottom: 1px solid #efdbc9;
  position: sticky;               /* Reste en haut lors du défilement */
  top: 0;
  z-index: 20;                    /* Au-dessus du contenu */
}

.nav-wrap {
  min-height: 70px;
  display: flex;                  /* Disposition horizontale */
  align-items: center;            /* Centré verticalement */
  justify-content: space-between; /* Marque à gauche, liens au milieu, boutons à droite */
  gap: 20px;
  padding: 0 20px;
}
```
- **sticky:** La nav reste en haut lors du défilement
- **flex avec space-between:** Distribue les 3 sections uniformément

---

### Logo de la Marque
```css
.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 1.4rem;
}
```
- Place l'emoji d'icône à côté du texte "FLAVOURS"
- Gras et grand pour la proéminence

---

### Liens de Navigation
```css
.nav-links {
  display: flex;
  gap: 30px;              /* Espace entre les liens */
  align-items: center;
}

.nav-links a {
  text-decoration: none;  /* Supprime le soulignement */
  color: #777;            /* Texte gris */
  font-weight: 600;
  position: relative;     /* Pour le positionnement ::after */
}

.nav-links a.active {
  color: var(--ink);      /* Texte foncé pour actif */
}

.nav-links a.active::after {
  content: "";
  width: 40px;
  height: 3px;
  background: var(--brand);  /* Soulignement orange */
  position: absolute;
  left: 0;
  bottom: -10px;
}
```
- Les liens sont gris par défaut
- Le lien actif est foncé avec soulignement orange utilisant un pseudo-élément

---

### Tous les Boutons
```css
.cart-btn, .contact-btn, .btn-primary, .food-card button {
  border: 0;
  background: var(--brand);      /* Orange */
  color: #fff;                    /* Texte blanc */
  border-radius: 20px;            /* Arrondi */
  font-weight: 700;               /* Gras */
  cursor: pointer;
  padding: 10px 20px;
  font-size: 0.9rem;
  transition: background 0.2s;    /* Survol lisse */
}

.cart-btn {
  background: transparent;        /* Pas de fond */
  color: #000;                    /* Texte foncé */
}

.btn-primary {
  font-size: 1.1rem;
  padding: 12px 30px;             /* Remplissage plus grand */
}
```
- Styles de bouton partagés pour cohérence
- Le bouton panier est spécial (transparent)
- Le bouton principal est plus grand

---

### Hero Section
```css
.hero {
  background: linear-gradient(135deg, #f6f6f8 0%, #efeff2 100%);
  padding: 60px 20px;
  text-align: center;
}

.hero h1 {
  font-size: 2.5rem;
  margin: 0 0 15px;
}

.hero h1 span {
  color: var(--brand);            /* Surbrillance orange */
}

.hero p {
  font-size: 1.1rem;
  margin: 0 0 20px;
  color: #555;                    /* Gris moyen */
}
```
- Fond dégradé diagonal (gris clair)
- Grand titre avec accents orange
- Texte centré avec espacement correct

---

### Menu Section
```css
.menu-section {
  padding: 50px 20px;
}

.menu-header {
  text-align: center;
  margin-bottom: 30px;
}

.menu-header h2 {
  margin: 0;
  font-size: 2rem;
}

.menu-header h2 span {
  color: var(--brand);            /* "Food Menu" est orange */
}

.menu-header p {
  margin: 8px 0 0;
  color: #666;                    /* Gris un peu plus clair */
}
```
- Titre de section avec accent orange sur "Food Menu"
- Sous-titre en gris

---

### Grille du Menu
```css
.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);  /* 2 colonnes égales */
  gap: 20px;                              /* Espace entre les cartes */
  max-width: 900px;
  margin: 0 auto;                         /* Centre la grille */
}
```
- Crée une disposition de grille de produits 2×2
- Centré avec max-width pour la lisibilité

---

### Cartes de Produit
```css
.food-card {
  background: #fff;
  border: 1px solid #ddd;         /* Bordure gris clair */
  border-radius: 8px;
  padding: 15px;
  text-align: center;
}

.food-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;              /* Recadre l'image */
  border-radius: 6px;
}

.food-card h3 {
  margin: 12px 0 8px;
  font-size: 1.1rem;
}

.price {
  margin: 0;
  color: #e52f27;                 /* Prix rouge */
  font-size: 1.5rem;
  font-weight: 700;
}

.food-card button {
  margin-top: 10px;
  width: 80%;
}
```
- Fond blanc avec bordure subtile
- L'image est recadrée à 150px de hauteur
- Nom du produit et prix en accent
- Le bouton occupe 80% de la largeur de la carte

---

## Principes de Design Clés

1. **Minimalisme:** Éléments décorés supprimés, code focalisé
2. **Palette de Couleurs Organique:** Orange (#f68e1f) sur beige/blanc clair
3. **Disposition Flexible:** Utilise `flex` et `grid` pour un design responsive
4. **Variables CSS:** Facile de personnaliser les couleurs globalement
5. **HTML Sémantique:** Balises appropriées pour l'accessibilité
6. **Espacement Propre:** Remplissage/écarts cohérents partout

---

## Tailles de Fichiers

- **HTML:** ~60 lignes
- **CSS:** ~170 lignes
- **Total:** ~230 lignes de code propre et maintenable
