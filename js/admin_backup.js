// Administration NDAR RESTO - Version originale simplifiée

class AdminManager {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'dashboard';
        this.orders = [];
        this.users = [];
        this.products = [];
        this.initializeApp();
    }

    // Initialisation de l'application
    initializeApp() {
        this.loadInitialData();
        this.setupEventListeners();
        this.checkAuth();
    }

    // Charger les données initiales
    loadInitialData() {
        // Charger les commandes
        this.orders = JSON.parse(localStorage.getItem('orders') || '[]');
        
        // Charger les utilisateurs
        this.users = JSON.parse(localStorage.getItem('ndarresto_users') || '[]');
        
        // Charger les produits
        this.loadProducts();
        
        // Ajouter des données de démonstration si nécessaire
        this.addDemoData();
    }

    // Charger les produits
    loadProducts() {
        const savedProducts = localStorage.getItem('ndarresto_products');
        
        if (savedProducts) {
            try {
                this.products = JSON.parse(savedProducts);
            } catch (e) {
                console.error('Erreur lors du chargement des produits:', e);
                this.loadDefaultProducts();
            }
        } else {
            this.loadDefaultProducts();
        }
    }

    // Charger les produits par défaut
    loadDefaultProducts() {
        this.products = [
            { id: 1, name: "Thieboudienne", description: "Plat national sénégalais", category: "traditionnelle", price: 3500, image: "images/thieboudienne.jpg", popular: true },
            { id: 2, name: "Yassa au poulet", description: "Poulet mariné au citron", category: "traditionnelle", price: 3200, image: "images/yassa.jpg", popular: true },
            { id: 3, name: "Mafé bëf", description: "Ragoût de bœuf à l'arachide", category: "traditionnelle", price: 3800, image: "images/mafe.jpg", popular: false },
            { id: 4, name: "Brochettes d'agneau", description: "Brochettes tendres épicées", category: "grillades", price: 2500, image: "images/brochettes-agneau.jpg", popular: true },
            { id: 5, name: "Dibi", description: "Mouton grillé à la flamme", category: "grillades", price: 4200, image: "images/dibi.jpg", popular: true },
            { id: 6, name: "Sandwich poulet", description: "Sandwich frais avec poulet", category: "fastfood", price: 1800, image: "images/sandwich-poulet.jpg", popular: false },
            { id: 54, name: "Eau gazeuse", description: "Eau pétillante 50cl", category: "boissons", price: 350, image: "images/eau-gazeuse.jpg", popular: false }
        ];
        this.saveProducts();
    }

    // Sauvegarder les produits
    saveProducts() {
        try {
            localStorage.setItem('ndarresto_products', JSON.stringify(this.products));
        } catch (e) {
            console.error('Erreur lors de la sauvegarde des produits:', e);
        }
    }

    // Ajout des données de démonstration
    addDemoData() {
        if (this.orders.length === 0) {
            const demoOrders = [
                {
                    id: 'ORD-1',
                    user: { name: "Aliou Ba", email: "aliou@example.com", phone: "771234567" },
                    items: [
                        { name: "Thieboudienne", price: 3500, quantity: 2 },
                        { name: "Bissap frais", price: 500, quantity: 2 }
                    ],
                    total: 8000,
                    status: "livré",
                    date: new Date(Date.now() - 86400000).toISOString(),
                    deliveryAddress: "Saint-Louis, Quartier Nord"
                },
                {
                    id: 'ORD-2',
                    user: { name: "Fatima Ndiaye", email: "fatima@example.com", phone: "762345678" },
                    items: [
                        { name: "Yassa au poulet", price: 3200, quantity: 1 },
                        { name: "Brochettes d'agneau", price: 2500, quantity: 1 }
                    ],
                    total: 5700,
                    status: "préparation",
                    date: new Date(Date.now() - 3600000).toISOString(),
                    deliveryAddress: "Saint-Louis, Quartier Sud"
                }
            ];
            
            this.orders = demoOrders;
            localStorage.setItem('orders', JSON.stringify(this.orders));
        }

        if (this.users.length === 0) {
            const demoUsers = [
                { id: 'USR-1', name: "Aliou Ba", email: "aliou@example.com", phone: "771234567", createdAt: new Date(Date.now() - 86400000 * 7).toISOString() },
                { id: 'USR-2', name: "Fatima Ndiaye", email: "fatima@example.com", phone: "762345678", createdAt: new Date(Date.now() - 86400000 * 3).toISOString() }
            ];
            
            this.users = demoUsers;
            localStorage.setItem('ndarresto_users', JSON.stringify(this.users));
        }
    }

    // Vérifier l'authentification
    checkAuth() {
        const adminToken = sessionStorage.getItem('ndarresto_admin_token');
        
        if (adminToken) {
            this.showDashboard();
        } else {
            this.showLogin();
        }
    }

    // Afficher l'écran de connexion
    showLogin() {
        document.getElementById('adminLogin').style.display = 'flex';
        document.getElementById('adminDashboard').style.display = 'none';
    }

    // Afficher le tableau de bord
    showDashboard() {
        document.getElementById('adminLogin').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'flex';
        
        this.loadDashboard();
        this.updateStats();
    }

    // Configurer les écouteurs d'événements
    setupEventListeners() {
        // Formulaire de connexion
        document.getElementById('adminLoginForm').addEventListener('submit', (e) => this.handleLogin(e));
        
        // Déconnexion
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
        
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => this.handleNavigation(e));
        });
        
        // Modal produit
        document.getElementById('addProductBtn').addEventListener('click', () => this.openProductModal());
        document.getElementById('productModalClose').addEventListener('click', () => this.closeProductModal());
        document.getElementById('cancelProductBtn').addEventListener('click', () => this.closeProductModal());
        document.getElementById('productForm').addEventListener('submit', (e) => this.handleProductSubmit(e));
        
        // Modal de commande
        document.getElementById('orderModalClose').addEventListener('click', () => this.closeOrderModal());
        
        // Filtres
        document.getElementById('orderStatusFilter').addEventListener('change', (e) => this.filterOrders(e.target.value));
        document.getElementById('userSearch').addEventListener('input', (e) => this.searchUsers(e.target.value));
    }

    // Gérer la connexion
    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;
        
        if (email === 'admin@ndarresto.sn' && password === 'admin123') {
            sessionStorage.setItem('ndarresto_admin_token', 'demo-token');
            this.showNotification('Connexion réussie !', 'success');
            this.showDashboard();
        } else {
            this.showNotification('Email ou mot de passe incorrect', 'error');
        }
    }

    // Déconnexion
    logout() {
        if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
            sessionStorage.removeItem('ndarresto_admin_token');
            this.showLogin();
            this.showNotification('Déconnexion réussie', 'info');
        }
    }

    // Gérer la navigation
    handleNavigation(e) {
        e.preventDefault();
        
        const page = e.currentTarget.dataset.page;
        
        // Mettre à jour l'état actif
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        // Mettre à jour le titre de la page
        const titles = {
            dashboard: 'Tableau de bord',
            orders: 'Commandes',
            menu: 'Menu',
            users: 'Utilisateurs',
            analytics: 'Statistiques',
            settings: 'Paramètres'
        };
        
        document.getElementById('pageTitle').textContent = titles[page];
        
        // Afficher la page
        this.showPage(page);
    }

    // Afficher une page
    showPage(page) {
        // Masquer toutes les pages
        document.querySelectorAll('.page-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Afficher la page sélectionnée
        document.getElementById(page + 'Page').classList.add('active');
        
        // Charger les données de la page
        this.loadPageData(page);
    }

    // Charger les données de la page
    loadPageData(page) {
        switch(page) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'orders':
                this.loadOrders();
                break;
            case 'menu':
                this.loadMenu();
                break;
            case 'users':
                this.loadUsers();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    }

    // Charger le tableau de bord
    loadDashboard() {
        this.updateStats();
        this.loadRecentOrders();
    }

    // Mettre à jour les statistiques
    updateStats() {
        const totalOrders = this.orders.length;
        const totalUsers = this.users.length;
        const totalProducts = this.products.length;
        const totalRevenue = this.orders.reduce((sum, order) => sum + order.total, 0);
        
        document.getElementById('totalOrders').textContent = totalOrders;
        document.getElementById('totalUsers').textContent = totalUsers;
        document.getElementById('totalProducts').textContent = totalProducts;
        document.getElementById('totalRevenue').textContent = totalRevenue.toLocaleString() + 'FCFA';
        
        const pendingOrders = this.orders.filter(order => order.status === 'pending' || order.status === 'preparing').length;
        document.getElementById('ordersCount').textContent = pendingOrders;
    }

    // Charger les commandes récentes
    loadRecentOrders() {
        const recentOrders = this.orders.slice(-5).reverse();
        const tbody = document.getElementById('recentOrdersTable');
        
        tbody.innerHTML = recentOrders.map(order => `
            <tr>
                <td>#${order.id}</td>
                <td>${order.user.name}</td>
                <td>${order.total.toLocaleString()} FCFA</td>
                <td><span class="status-badge status-${order.status}">${this.getStatusText(order.status)}</span></td>
                <td>${this.formatDate(order.date)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-primary btn-sm" onclick="adminManager.viewOrder('${order.id}')">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Charger la page des commandes
    loadOrders() {
        this.renderOrdersTable();
    }

    // Afficher le tableau des commandes
    renderOrdersTable(filter = 'all') {
        const tbody = document.getElementById('ordersTable');
        
        let filteredOrders = this.orders;
        
        if (filter !== 'all') {
            filteredOrders = this.orders.filter(order => order.status === filter);
        }
        
        tbody.innerHTML = filteredOrders.map(order => {
            return `
            <tr>
                <td>#${order.id}</td>
                <td>${order.user ? order.user.name : 'Utilisateur inconnu'}</td>
                <td>${order.user ? order.user.phone : 'N/A'}</td>
                <td>${order.items ? order.items.length : 0} article(s)</td>
                <td>${order.total ? order.total.toLocaleString() : 0} FCFA</td>
                <td>
                    <span class="status-badge status-${order.status || 'pending'}">${this.getStatusText(order.status || 'pending')}</span>
                </td>
                <td>${this.formatDate(order.date)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-primary btn-sm" onclick="adminManager.viewOrder('${order.id}')">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-warning btn-sm" onclick="adminManager.updateOrderStatus('${order.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        }).join('');
    }

    // Filtrer les commandes
    filterOrders(status) {
        this.renderOrdersTable(status);
    }

    // Voir les détails d'une commande
    viewOrder(orderId) {
        const order = this.orders.find(o => o.id == orderId);
        
        if (!order) {
            this.showNotification('Commande non trouvée', 'error');
            return;
        }
        
        const modal = document.getElementById('orderModal');
        const details = document.getElementById('orderDetails');
        
        details.innerHTML = `
            <div class="order-header">
                <div class="order-info">
                    <h4>Commande #${order.id}</h4>
                    <div class="order-meta">
                        <p><strong>Client:</strong> ${order.user ? order.user.name : 'Utilisateur inconnu'}</p>
                        <p><strong>Téléphone:</strong> ${order.user ? order.user.phone : 'N/A'}</p>
                        <p><strong>Email:</strong> ${order.user ? order.user.email : 'N/A'}</p>
                        <p><strong>Adresse:</strong> ${order.deliveryAddress || 'N/A'}</p>
                    </div>
                </div>
                <div class="order-status-update">
                    <span class="status-badge status-${order.status}">${this.getStatusText(order.status)}</span>
                    <button class="btn btn-primary btn-sm" onclick="adminManager.updateOrderStatus('${order.id}')">
                        Mettre à jour
                    </button>
                </div>
            </div>
            
            <div class="order-items">
                <h5>Articles commandés</h5>
                ${order.items.map(item => `
                    <div class="order-item">
                        <div>
                            <strong>${item.name}</strong>
                            <span>× ${item.quantity}</span>
                        </div>
                        <div>${(item.price * item.quantity).toLocaleString()} FCFA</div>
                    </div>
                `).join('')}
            </div>
            
            <div class="order-summary">
                <div>
                    <strong>Sous-total:</strong>
                    <span>${order.total.toLocaleString()} FCFA</span>
                </div>
                <div>
                    <strong>Frais de livraison:</strong>
                    500 FCFA
                </div>
                <div>
                    <strong>Total:</strong>
                    <span>${(order.total + 500).toLocaleString()} FCFA</span>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
    }

    // Mettre à jour le statut d'une commande
    updateOrderStatus(orderId) {
        const order = this.orders.find(o => o.id == orderId);
        
        if (!order) {
            this.showNotification('Commande non trouvée', 'error');
            return;
        }
        
        const statuses = ['pending', 'confirmed', 'preparing', 'delivering', 'delivered'];
        const currentIndex = statuses.indexOf(order.status);
        const nextStatus = statuses[currentIndex + 1] || statuses[0];
        
        if (confirm(`Mettre à jour la commande #${orderId} vers: ${this.getStatusText(nextStatus)}?`)) {
            order.status = nextStatus;
            localStorage.setItem('orders', JSON.stringify(this.orders));
            
            this.showNotification('Statut de la commande mis à jour', 'success');
            this.closeOrderModal();
            this.loadOrders();
            this.loadDashboard();
        }
    }

    // Fermer le modal de commande
    closeOrderModal() {
        document.getElementById('orderModal').classList.remove('active');
    }

    // Charger la page menu
    loadMenu() {
        this.renderProductsGrid();
    }

    // Afficher la grille des produits
    renderProductsGrid(category = 'all') {
        const grid = document.getElementById('productsGrid');
        
        let filteredProducts = this.products;
        
        if (category !== 'all') {
            filteredProducts = this.products.filter(product => product.category === category);
        }
        
        grid.innerHTML = filteredProducts.map(product => `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'">
                </div>
                <div class="product-info">
                    <h4 class="product-name">${product.name}</h4>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">${product.price.toLocaleString()} FCFA</span>
                        <span class="product-category">${product.category}</span>
                    </div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-sm" onclick="adminManager.editProduct(${product.id})">
                        <i class="fas fa-edit"></i> Modifier
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="adminManager.deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i> Supprimer
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Ouvrir le modal de produit
    openProductModal(product = null) {
        const modal = document.getElementById('productModal');
        const title = document.getElementById('productModalTitle');
        const form = document.getElementById('productForm');
        
        if (product) {
            title.textContent = 'Modifier le produit';
            document.getElementById('productName').value = product.name;
            document.getElementById('productDescription').value = product.description;
            document.getElementById('productCategory').value = product.category;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productImage').value = product.image;
            document.getElementById('productPopular').checked = product.popular;
            form.dataset.productId = product.id;
        } else {
            title.textContent = 'Ajouter un produit';
            form.reset();
            delete form.dataset.productId;
        }
        
        modal.classList.add('active');
    }

    // Modifier un produit
    editProduct(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            this.openProductModal(product);
        }
    }

    // Supprimer un produit
    deleteProduct(productId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.saveProducts();
            this.showNotification('Produit supprimé', 'success');
            this.renderProductsGrid();
        }
    }

    // Fermer le modal de produit
    closeProductModal() {
        document.getElementById('productModal').classList.remove('active');
    }

    // Gérer la soumission du formulaire de produit
    handleProductSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const productId = form.dataset.productId;
        
        const productData = {
            name: document.getElementById('productName').value,
            description: document.getElementById('productDescription').value,
            category: document.getElementById('productCategory').value,
            price: parseInt(document.getElementById('productPrice').value),
            image: document.getElementById('productImage').value || 'images/placeholder.jpg',
            popular: document.getElementById('productPopular').checked
        };
        
        if (productId) {
            // Modifier le produit
            const index = this.products.findIndex(p => p.id == productId);
            if (index !== -1) {
                this.products[index] = { ...this.products[index], ...productData };
                this.showNotification('Produit modifié', 'success');
            }
        } else {
            // Ajouter un nouveau produit
            productData.id = Date.now();
            this.products.push(productData);
            this.showNotification('Produit ajouté', 'success');
        }
        
        this.saveProducts();
        this.closeProductModal();
        this.renderProductsGrid();
    }

    // Charger la page utilisateurs
    loadUsers() {
        this.renderUsersTable();
    }

    // Afficher le tableau des utilisateurs
    renderUsersTable(search = '') {
        const tbody = document.getElementById('usersTable');
        
        let filteredUsers = this.users;
        
        if (search) {
            filteredUsers = this.users.filter(user =>
                user.name.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toLowerCase().includes(search.toLowerCase()) ||
                user.phone.includes(search)
            );
        }
        
        tbody.innerHTML = filteredUsers.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${this.formatDate(user.createdAt)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-danger btn-sm" onclick="adminManager.deleteUser('${user.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Rechercher des utilisateurs
    searchUsers(query) {
        this.renderUsersTable(query);
    }

    // Supprimer un utilisateur
    deleteUser(userId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur?')) {
            this.users = this.users.filter(u => u.id !== userId);
            localStorage.setItem('ndarresto_users', JSON.stringify(this.users));
            this.showNotification('Utilisateur supprimé', 'success');
            this.renderUsersTable();
        }
    }

    // Charger la page statistiques
    loadAnalytics() {
        // Version simplifiée
    }

    // Charger la page paramètres
    loadSettings() {
        // Version simplifiée
    }

    // Obtenir le texte du statut
    getStatusText(status) {
        const statusTexts = {
            pending: 'En attente',
            confirmed: 'Confirmée',
            preparing: 'En préparation',
            delivering: 'En livraison',
            delivered: 'Livrée',
            cancelled: 'Annulée'
        };
        return statusTexts[status] || status;
    }

    // Formater la date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Afficher une notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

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
}

// Créer une instance globale du gestionnaire d'administration
const adminManager = new AdminManager();

// Exposer globalement
window.adminManager = adminManager;
