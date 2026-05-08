// ============================================
// CONFIGURATION & STATE
// ============================================

const API_URL = 'http://localhost:3000/api';
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ============================================
// GESTION DU PANIER
// ============================================

// Ajouter un produit direct (Best Sellers)
function addProductToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  showNotification(`${product.name} ajouté au panier!`);
}

// Ajouter un produit au panier
async function addToCart(productId) {
  try {
    const response = await fetch(`${API_URL}/products/${productId}`);
    const product = await response.json();

    // Vérifier si le produit est déjà dans le panier
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} ajouté au panier!`);
  } catch (error) {
    console.error('Erreur:', error);
    showNotification('Erreur lors de l\'ajout au panier', 'error');
  }
}

// Retirer un produit du panier
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  showNotification('Produit retiré du panier');
}

// Mettre à jour la quantité
function updateQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = Math.max(1, parseInt(quantity));
    saveCart();
    updateCartUI();
  }
}

// Sauvegarder le panier dans localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Calculer le total du panier
function calculateTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Mettre à jour l'interface du panier
function updateCartUI() {
  const cartBtn = document.querySelector('.cart-btn');
  const cartCount = cart.length > 0 ? cart.length : '0';
  cartBtn.textContent = `🛒 (${cartCount})`;

  // Mettre à jour le modal si visible
  const cartItemsContainer = document.getElementById('cartItems');
  if (cartItemsContainer) {
    displayCartItems();
  }
}

// Afficher les éléments du panier
function displayCartItems() {
  const cartItemsContainer = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Votre panier est vide</p>';
    cartTotal.textContent = '0.00';
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>$${item.price.toFixed(2)} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div class="cart-item-actions">
        <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
        <button onclick="removeFromCart(${item.id})">✕</button>
      </div>
    </div>
  `).join('');

  const total = calculateTotal();
  cartTotal.textContent = total.toFixed(2);
}

// ============================================
// MODAL DU PANIER
// ============================================

function openCartModal() {
  const modal = document.getElementById('cartModal');
  displayCartItems();
  modal.style.display = 'block';
}

function closeCartModal() {
  document.getElementById('cartModal').style.display = 'none';
}

// ============================================
// CHECKOUT & COMMANDES
// ============================================

async function checkout() {
  if (cart.length === 0) {
    showNotification('Panier vide!', 'error');
    return;
  }

  const name = document.getElementById('customerName').value.trim();
  const email = document.getElementById('customerEmail').value.trim();

  if (!name || !email) {
    showNotification('Veuillez remplir tous les champs', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cart,
        totalPrice: calculateTotal(),
        customerName: name,
        customerEmail: email
      })
    });

    const data = await response.json();
    
    if (response.ok) {
      showNotification(`Commande #${data.order.id} créée avec succès!`, 'success');
      cart = [];
      saveCart();
      updateCartUI();
      closeCheckoutModal();
      setTimeout(() => {
        document.getElementById('customerName').value = '';
        document.getElementById('customerEmail').value = '';
      }, 100);
    } else {
      showNotification(data.error, 'error');
    }
  } catch (error) {
    console.error('Erreur:', error);
    showNotification('Erreur lors de la commande', 'error');
  }
}

function openCheckoutModal() {
  if (cart.length === 0) {
    showNotification('Panier vide!', 'error');
    return;
  }
  document.getElementById('checkoutModal').style.display = 'block';
  document.getElementById('checkoutTotal').textContent = calculateTotal().toFixed(2);
  closeCartModal();
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').style.display = 'none';
}

// ============================================
// FORMULAIRE DE CONTACT
// ============================================

async function submitContact(event) {
  event.preventDefault();

  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (!name || !email || !message) {
    showNotification('Tous les champs sont obligatoires', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if (response.ok) {
      showNotification('Message envoyé avec succès!', 'success');
      document.getElementById('contactForm').reset();
    } else {
      showNotification(data.error, 'error');
    }
  } catch (error) {
    console.error('Erreur:', error);
    showNotification('Erreur lors de l\'envoi du message', 'error');
  }
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add('show');
  }, 10);

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ============================================
// FERMER LES MODALS EN CLIQUANT DEHORS
// ============================================

window.addEventListener('click', (event) => {
  const cartModal = document.getElementById('cartModal');
  const checkoutModal = document.getElementById('checkoutModal');

  if (event.target === cartModal) {
    closeCartModal();
  }
  if (event.target === checkoutModal) {
    closeCheckoutModal();
  }
});

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  // Récupérer les produits et remplir les cartes
  fetchAndPopulateProducts();

  // Ajouter les event listeners
  document.querySelector('.cart-btn').addEventListener('click', openCartModal);
  document.getElementById('closeCartBtn').addEventListener('click', closeCartModal);
  document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);
  document.getElementById('closeCheckoutBtn').addEventListener('click', closeCheckoutModal);
  document.getElementById('submitOrderBtn').addEventListener('click', checkout);
  document.getElementById('contactForm').addEventListener('submit', submitContact);

  // Ajouter event listeners pour les boutons de la section Best Sellers
  document.querySelectorAll('.btn-small').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const bestSellerProducts = [
        { id: 101, name: 'Chef\'s Special', price: 24.99, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80' },
        { id: 102, name: 'Burger Premium', price: 18.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80' },
        { id: 103, name: 'Salade Bio Premium', price: 15.99, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80' }
      ];
      const product = bestSellerProducts[index];
      if (product) {
        addProductToCart(product);
      }
    });
  });
});

// Récupérer et afficher les produits
async function fetchAndPopulateProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);
    const products = await response.json();
    
    const menuGrid = document.querySelector('.menu-grid');
    if (menuGrid) {
      menuGrid.innerHTML = products.map(product => `
        <article class="food-card">
          <img src="${product.image}" alt="${product.name}" />
          <h3>${product.name}</h3>
          <p class="price">$${product.price.toFixed(2)} <del>$${product.originalPrice.toFixed(2)}</del></p>
          <button onclick="addToCart(${product.id})">Order Now</button>
        </article>
      `).join('');
    }
  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error);
  }
}
