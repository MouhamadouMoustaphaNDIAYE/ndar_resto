// Fonctions communes pour toutes les pages NDAR RESTO

// Variables globales
let user = null;
let cart = [];

// Elements DOM
const elements = {
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    cartBtn: document.getElementById('cartBtn'),
    userBtn: document.getElementById('userBtn'),
    searchBtn: document.getElementById('searchBtn'),
    
    // Panier
    cartSidebar: document.getElementById('cartSidebar'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartCount: document.getElementById('cartCount'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    
    // Utilisateur
    userModal: document.getElementById('userModal'),
    userModalClose: document.getElementById('userModalClose'),
    
    // Notifications
    notification: document.getElementById('notification'),
    notificationClose: document.getElementById('notificationClose'),
    notificationMessage: document.querySelector('.notification-message'),
    notificationIcon: document.querySelector('.notification-icon'),
    
    // Loading
    loadingOverlay: document.getElementById('loadingOverlay'),
    
    // Mobile menu
    mobileMenuToggle: document.getElementById('mobileMenuToggle')
};

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeCommon();
});

function initializeCommon() {
    loadCartFromStorage();
    updateUserInterface();
    setupEventListeners();
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Navigation mobile
    if (elements.mobileMenuToggle) {
        elements.mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Panier
    if (elements.cartBtn) {
        elements.cartBtn.addEventListener('click', openCart);
    }
    
    if (elements.cartClose) {
        elements.cartClose.addEventListener('click', closeCart);
    }
    
    if (elements.checkoutBtn) {
        elements.checkoutBtn.addEventListener('click', handleCheckout);
    }
    
    // Utilisateur
    if (elements.userBtn) {
        elements.userBtn.addEventListener('click', openUserModal);
    }
    
    if (elements.userModalClose) {
        elements.userModalClose.addEventListener('click', closeUserModal);
    }
    
    // Notifications
    if (elements.notificationClose) {
        elements.notificationClose.addEventListener('click', hideNotification);
    }
    
    // Fermeture des modales au clic extérieur
    document.addEventListener('click', function(e) {
        if (elements.cartSidebar && e.target === elements.cartSidebar) {
            closeCart();
        }
        if (elements.userModal && e.target === elements.userModal) {
            closeUserModal();
        }
    });
    
    // Fermeture avec la touche Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCart();
            closeUserModal();
            hideNotification();
        }
    });
}

// Gestion du panier
function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('ndarresto_cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
        updateCartUI();
    } catch (e) {
        console.error('Erreur lors du chargement du panier:', e);
        cart = [];
    }
}

function saveCartToStorage() {
    try {
        localStorage.setItem('ndarresto_cart', JSON.stringify(cart));
    } catch (e) {
        console.error('Erreur lors de la sauvegarde du panier:', e);
    }
}

function updateCartUI() {
    if (elements.cartItems) {
        if (cart.length === 0) {
            elements.cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        } else {
            elements.cartItems.innerHTML = cart.map(item => createCartItem(item)).join('');
        }
    }
    
    if (elements.cartCount) {
        elements.cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
    
    if (elements.cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        elements.cartTotal.textContent = total.toLocaleString() + ' FCFA';
    }
}

function createCartItem(item) {
    return `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.storedImage || item.image || 'images/placeholder.jpg'}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price.toLocaleString()} FCFA</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn decrease" onclick="updateQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" onclick="updateQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartUI();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
    showNotification('Article supprimé du panier', 'success');
}

function openCart() {
    if (elements.cartSidebar) {
        elements.cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeCart() {
    if (elements.cartSidebar) {
        elements.cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'error');
        return;
    }
    
    // Vérifier si l'utilisateur est connecté
    user = JSON.parse(localStorage.getItem('ndarresto_user') || 'null');
    
    if (!user) {
        showNotification('Veuillez vous connecter pour commander', 'error');
        openUserModal();
        return;
    }
    
    // Rediriger vers la page d'accueil pour le processus de commande
    window.location.href = 'index.html';
}

// Gestion utilisateur
function updateUserInterface() {
    user = JSON.parse(localStorage.getItem('ndarresto_user') || 'null');
    
    if (elements.userBtn) {
        if (user) {
            elements.userBtn.innerHTML = `<i class="fas fa-user"></i> ${user.name}`;
        } else {
            elements.userBtn.innerHTML = '<i class="fas fa-user"></i>';
        }
    }
}

function openUserModal() {
    if (elements.userModal) {
        elements.userModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setupAuthTabs();
    }
}

function closeUserModal() {
    if (elements.userModal) {
        elements.userModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function setupAuthTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            
            // Mettre à jour les boutons
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Mettre à jour les formulaires
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${tab}Form`) {
                    form.classList.add('active');
                }
            });
        });
    });
    
    // Gérer la soumission des formulaires
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    
    // Simulation de connexion
    const users = JSON.parse(localStorage.getItem('ndarresto_users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
        user = foundUser;
        localStorage.setItem('ndarresto_user', JSON.stringify(user));
        updateUserInterface();
        closeUserModal();
        showNotification('Connexion réussie!', 'success');
    } else {
        showNotification('Email ou mot de passe incorrect', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const phone = e.target.querySelector('input[type="tel"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    
    // Simulation d'inscription
    const users = JSON.parse(localStorage.getItem('ndarresto_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showNotification('Cet email est déjà utilisé', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('ndarresto_users', JSON.stringify(users));
    
    user = newUser;
    localStorage.setItem('ndarresto_user', JSON.stringify(user));
    updateUserInterface();
    closeUserModal();
    showNotification('Inscription réussie!', 'success');
}

// Notifications
function showNotification(message, type = 'info') {
    if (elements.notification && elements.notificationMessage && elements.notificationIcon) {
        elements.notificationMessage.textContent = message;
        
        // Configurer l'icône et la couleur selon le type
        elements.notification.className = `notification ${type}`;
        
        switch(type) {
            case 'success':
                elements.notificationIcon.className = 'notification-icon fas fa-check-circle';
                break;
            case 'error':
                elements.notificationIcon.className = 'notification-icon fas fa-exclamation-circle';
                break;
            case 'warning':
                elements.notificationIcon.className = 'notification-icon fas fa-exclamation-triangle';
                break;
            default:
                elements.notificationIcon.className = 'notification-icon fas fa-info-circle';
        }
        
        elements.notification.classList.add('active');
        
        // Masquer automatiquement après 5 secondes
        setTimeout(() => {
            hideNotification();
        }, 5000);
    }
}

function hideNotification() {
    if (elements.notification) {
        elements.notification.classList.remove('active');
    }
}

// Loading
function showLoading() {
    if (elements.loadingOverlay) {
        elements.loadingOverlay.classList.add('active');
    }
}

function hideLoading() {
    if (elements.loadingOverlay) {
        elements.loadingOverlay.classList.remove('active');
    }
}

// Menu mobile
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Fonctions utilitaires
function formatPrice(price) {
    return price.toLocaleString() + ' FCFA';
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Fonctions globales accessibles depuis le HTML
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.showNotification = showNotification;
