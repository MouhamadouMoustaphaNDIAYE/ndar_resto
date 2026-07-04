// Gestion du panier d'achat NDAR RESTO

class CartManager {
    constructor() {
        this.items = [];
        this.loadFromStorage();
        this.setupEventListeners();
    }

    // Charger le panier depuis le localStorage
    loadFromStorage() {
        const savedCart = localStorage.getItem('ndarresto_cart');
        if (savedCart) {
            try {
                this.items = JSON.parse(savedCart);
                this.updateUI();
            } catch (e) {
                console.error('Erreur lors du chargement du panier:', e);
                this.items = [];
            }
        }
    }

    // Sauvegarder le panier dans le localStorage
    saveToStorage() {
        localStorage.setItem('ndarresto_cart', JSON.stringify(this.items));
    }

    // Ajouter un article au panier
    addItem(item) {
        const existingItem = this.items.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...item,
                quantity: 1
            });
        }
        
        this.saveToStorage();
        this.updateUI();
        this.showNotification('Article ajouté au panier!', 'success');
    }

    // Supprimer un article du panier
    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.saveToStorage();
        this.updateUI();
        this.showNotification('Article supprimé du panier', 'info');
    }

    // Mettre à jour la quantité d'un article
    updateQuantity(itemId, change) {
        const item = this.items.find(cartItem => cartItem.id === itemId);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                this.removeItem(itemId);
            } else {
                this.saveToStorage();
                this.updateUI();
            }
        }
    }

    // Vider le panier
    clearCart() {
        this.items = [];
        this.saveToStorage();
        this.updateUI();
        this.showNotification('Panier vidé', 'info');
    }

    // Calculer le total du panier
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Obtenir le nombre total d'articles
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    // Mettre à jour l'interface utilisateur
    updateUI() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');

        // Mettre à jour le compteur
        if (cartCount) {
            cartCount.textContent = this.getItemCount();
        }

        // Mettre à jour les articles du panier
        if (cartItems) {
            if (this.items.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Votre panier est vide</p>
                        <button class="btn btn-primary" onclick="window.location.href='#menu'">
                            Découvrir notre menu
                        </button>
                    </div>
                `;
                if (checkoutBtn) checkoutBtn.disabled = true;
            } else {
                cartItems.innerHTML = this.items.map(item => this.createCartItemHTML(item)).join('');
                if (checkoutBtn) checkoutBtn.disabled = false;
            }
        }

        // Mettre à jour le total
        if (cartTotal) {
            cartTotal.textContent = this.formatPrice(this.getTotal());
        }
    }

    // Créer le HTML pour un article du panier
    createCartItemHTML(item) {
        return `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">${this.formatPrice(item.price)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="cartManager.removeItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }

    // Configurer les écouteurs d'événements
    setupEventListeners() {
        // Bouton pour ouvrir le panier
        const cartBtn = document.getElementById('cartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => this.openCart());
        }

        // Bouton pour fermer le panier
        const cartClose = document.getElementById('cartClose');
        if (cartClose) {
            cartClose.addEventListener('click', () => this.closeCart());
        }

        // Bouton de validation de commande
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => this.checkout());
        }

        // Fermer le panier en cliquant à l'extérieur
        document.addEventListener('click', (e) => {
            const cartSidebar = document.getElementById('cartSidebar');
            if (cartSidebar && cartSidebar.classList.contains('active') &&
                !cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
                this.closeCart();
            }
        });

        // Touche Échap pour fermer le panier
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeCart();
            }
        });
    }

    // Ouvrir le panier
    openCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar) {
            cartSidebar.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Fermer le panier
    closeCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar) {
            cartSidebar.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Processus de commande
    checkout() {
        if (this.items.length === 0) {
            this.showNotification('Votre panier est vide', 'warning');
            return;
        }

        // Vérifier si l'utilisateur est connecté
        const user = JSON.parse(localStorage.getItem('ndarresto_user') || 'null');
        
        if (!user) {
            this.closeCart();
            // Ouvrir le modal de connexion
            const userModal = document.getElementById('userModal');
            if (userModal) {
                userModal.classList.add('active');
            }
            this.showNotification('Veuillez vous connecter pour passer commande', 'info');
            return;
        }

        // Procéder à la commande
        this.processOrder();
    }

    // Traiter la commande
    processOrder() {
        const orderData = {
            id: this.generateOrderId(),
            items: this.items,
            total: this.getTotal(),
            user: JSON.parse(localStorage.getItem('ndarresto_user')),
            date: new Date().toISOString(),
            status: 'pending',
            deliveryAddress: this.getDeliveryAddress()
        };

        // Afficher le chargement
        this.showLoading();

        // Simuler l'envoi de la commande au serveur
        setTimeout(() => {
            this.hideLoading();
            
            // Sauvegarder la commande
            this.saveOrder(orderData);
            
            // Vider le panier
            this.clearCart();
            this.closeCart();
            
            // Afficher la confirmation
            this.showOrderConfirmation(orderData);
        }, 2000);
    }

    // Générer un ID de commande unique
    generateOrderId() {
        return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // Obtenir l'adresse de livraison
    getDeliveryAddress() {
        const user = JSON.parse(localStorage.getItem('ndarresto_user') || '{}');
        return user.address || 'À définir';
    }

    // Sauvegarder une commande
    saveOrder(order) {
        const orders = JSON.parse(localStorage.getItem('ndarresto_orders') || '[]');
        orders.push(order);
        localStorage.setItem('ndarresto_orders', JSON.stringify(orders));
    }

    // Afficher la confirmation de commande
    showOrderConfirmation(order) {
        const confirmationHTML = `
            <div class="order-confirmation">
                <div class="confirmation-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Commande confirmée!</h3>
                <p>Votre commande #${order.id} a été enregistrée avec succès.</p>
                <p>Temps de livraison estimé: 30-45 minutes</p>
                <div class="order-summary">
                    <p>Total: ${this.formatPrice(order.total)}</p>
                    <p>Adresse: ${order.deliveryAddress}</p>
                </div>
                <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">
                    Continuer mes achats
                </button>
            </div>
        `;

        // Créer et afficher le modal de confirmation
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                ${confirmationHTML}
            </div>
        `;
        
        document.body.appendChild(modal);

        // Fermer automatiquement après 5 secondes
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 5000);
    }

    // Afficher une notification
    showNotification(message, type = 'info') {
        // Créer l'élément de notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        // Ajouter au DOM
        document.body.appendChild(notification);

        // Animer l'entrée
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Supprimer après 3 secondes
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Obtenir l'icône de notification
    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Afficher le chargement
    showLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.add('active');
        }
    }

    // Masquer le chargement
    hideLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.remove('active');
        }
    }

    // Formater le prix
    formatPrice(price) {
        return price.toLocaleString() + ' FCFA';
    }

    // Obtenir les articles du panier
    getItems() {
        return this.items;
    }

    // Vérifier si le panier est vide
    isEmpty() {
        return this.items.length === 0;
    }
}

// Créer une instance globale du gestionnaire de panier
const cartManager = new CartManager();

// Exporter pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CartManager;
}
