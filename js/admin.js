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
            { id: 1, name: "Thieboudienne", description: "Plat national sénégalais", category: "traditionnelle", price: 3500, image: "images/placeholder.jpg", popular: true },
            { id: 2, name: "Yassa au poulet", description: "Poulet mariné au citron", category: "traditionnelle", price: 3200, image: "images/placeholder.jpg", popular: true },
            { id: 3, name: "Mafé bëf", description: "Ragoût de bêuf à l'arachide", category: "traditionnelle", price: 3800, image: "images/placeholder.jpg", popular: false },
            { id: 4, name: "Brochettes d'agneau", description: "Brochettes tendres épicées", category: "grillades", price: 2500, image: "images/placeholder.jpg", popular: true },
            { id: 5, name: "Dibi", description: "Mouton grillé à la flamme", category: "grillades", price: 4200, image: "images/placeholder.jpg", popular: true },
            { id: 6, name: "Sandwich poulet", description: "Sandwich frais avec poulet", category: "fastfood", price: 1800, image: "images/placeholder.jpg", popular: false },
            { id: 54, name: "Eau gazeuse", description: "Eau pétillante 50cl", category: "boissons", price: 350, image: "images/placeholder.jpg", popular: false }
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
        
        // Upload d'image
        const imagePreview = document.getElementById('imagePreview');
        const fileInput = document.getElementById('productImageFile');
        const removeBtn = document.getElementById('removeImageBtn');
        
        imagePreview.addEventListener('click', () => fileInput.click());
        
        fileInput.addEventListener('change', (e) => this.handleImageUpload(e));
        
        removeBtn.addEventListener('click', () => this.removeImage());
        
        // Modal de commande
        document.getElementById('orderModalClose').addEventListener('click', () => this.closeOrderModal());
        
        // Filtres
        document.getElementById('orderStatusFilter').addEventListener('change', (e) => this.filterOrders(e.target.value));
        document.getElementById('userSearch').addEventListener('input', (e) => this.searchUsers(e.target.value));
    }

    // Gérer l'upload d'image
    handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        // Vérifier le type de fichier
        if (!file.type.startsWith('image/')) {
            this.showNotification('Veuillez sélectionner une image valide', 'error');
            return;
        }
        
        // Vérifier la taille (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            this.showNotification('L\'image ne doit pas dépasser 5MB', 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const imageUrl = e.target.result;
            
            // Mettre à jour l'aperçu
            const previewImg = document.getElementById('previewImg');
            previewImg.src = imageUrl;
            
            // Mettre à jour le champ caché
            document.getElementById('productImage').value = imageUrl;
            
            // Afficher le bouton supprimer
            document.getElementById('removeImageBtn').style.display = 'block';
            
            // Mettre à jour l'overlay
            const overlay = document.querySelector('.image-overlay');
            if (overlay) {
                overlay.style.display = 'none';
            }
            
            console.log('Image uploadée:', file.name);
        };
        
        reader.readAsDataURL(file);
    }

    // Supprimer l'image
    removeImage() {
        const previewImg = document.getElementById('previewImg');
        const overlay = document.querySelector('.image-overlay');
        
        // Réinitialiser l'aperçu
        previewImg.src = 'images/placeholder.jpg';
        
        // Vider le champ caché
        document.getElementById('productImage').value = '';
        document.getElementById('productImageFile').value = '';
        
        // Masquer le bouton supprimer
        document.getElementById('removeImageBtn').style.display = 'none';
        
        // Afficher l'overlay
        if (overlay) {
            overlay.style.display = 'flex';
        }
        
        console.log('Image supprimée');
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
        
        tbody.innerHTML = recentOrders.map(order => {
            // Récupérer les informations utilisateur
            let userName = 'Utilisateur inconnu';
            
            if (order.userId) {
                const users = JSON.parse(localStorage.getItem('ndarresto_users') || '[]');
                const user = users.find(u => u.id === order.userId);
                if (user) {
                    userName = user.name;
                }
            } else if (order.user && order.user.name) {
                // Pour les commandes de démonstration
                userName = order.user.name;
            }
            
            return `
            <tr>
                <td>#${order.id}</td>
                <td>${userName}</td>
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
        `;
        }).join('');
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
            // Récupérer les informations utilisateur
            let userName = 'Utilisateur inconnu';
            let userPhone = 'N/A';
            
            if (order.userId) {
                const users = JSON.parse(localStorage.getItem('ndarresto_users') || '[]');
                const user = users.find(u => u.id === order.userId);
                if (user) {
                    userName = user.name;
                    userPhone = user.phone;
                }
            } else if (order.user && order.user.name) {
                // Pour les commandes de démonstration
                userName = order.user.name;
                userPhone = order.user.phone || 'N/A';
            }
            
            return `
            <tr>
                <td>#${order.id}</td>
                <td>${userName}</td>
                <td>${userPhone}</td>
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
        
        // Récupérer les informations utilisateur
        let userInfo = { name: 'Utilisateur inconnu', phone: 'N/A', email: 'N/A' };
        if (order.userId) {
            const users = JSON.parse(localStorage.getItem('ndarresto_users') || '[]');
            const user = users.find(u => u.id === order.userId);
            if (user) {
                userInfo = { name: user.name, phone: user.phone, email: user.email };
            }
        } else if (order.user && order.user.name) {
            // Pour les commandes de démonstration
            userInfo = { name: order.user.name, phone: order.user.phone || 'N/A', email: order.user.email || 'N/A' };
        }
        
        // Formater l'adresse de livraison
        let addressText = 'N/A';
        if (order.deliveryAddress) {
            if (typeof order.deliveryAddress === 'object') {
                addressText = `${order.deliveryAddress.address || ''}, ${order.deliveryAddress.city || ''}, ${order.deliveryAddress.quarter || ''}`.replace(/,\s*$/, '') || 'Adresse non spécifiée';
            } else {
                addressText = order.deliveryAddress;
            }
        }
        
        const modal = document.getElementById('orderModal');
        const details = document.getElementById('orderDetails');
        
        details.innerHTML = `
            <div class="order-header">
                <div class="order-info">
                    <h4>Commande #${order.id}</h4>
                    <div class="order-meta">
                        <p><strong>Client:</strong> ${userInfo.name}</p>
                        <p><strong>Téléphone:</strong> ${userInfo.phone}</p>
                        <p><strong>Email:</strong> ${userInfo.email}</p>
                        <p><strong>Adresse:</strong> ${addressText}</p>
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
        
        console.log('renderProductsGrid appelé avec', filteredProducts.length, 'produits');
        console.log('Produits filtrés:', filteredProducts);
        
        grid.innerHTML = filteredProducts.map(product => {
            console.log('Produit:', product.name, 'Image:', product.image);
            
            // Utiliser uniquement l'image placeholder qui existe
            let imagePath = 'images/placeholder.jpg';
            
            // Si l'image uploadée n'existe pas, utiliser placeholder
            if (product.image && product.image.includes('images/uploads/')) {
                imagePath = 'images/placeholder.jpg';
                console.log('Image uploadée non trouvée, utilisation de placeholder');
            } else if (product.image && !product.image.includes('images/uploads/')) {
                // Garder l'image si elle n'est pas dans uploads
                imagePath = product.image;
            }
            
            return `
            <div class="product-card">
                <div class="product-image">
                    <img src="${imagePath}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'" onload="console.log('Image chargée:', '${imagePath}')">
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
        `;
        }).join('');
        
        console.log('Grille des produits mise à jour');
    }

    // Ouvrir le modal de produit
    openProductModal(product = null) {
        const modal = document.getElementById('productModal');
        const title = document.getElementById('productModalTitle');
        const form = document.getElementById('productForm');
        const previewImg = document.getElementById('previewImg');
        const removeBtn = document.getElementById('removeImageBtn');
        const overlay = document.querySelector('.image-overlay');
        
        if (product) {
            title.textContent = 'Modifier le produit';
            document.getElementById('productName').value = product.name;
            document.getElementById('productDescription').value = product.description;
            document.getElementById('productCategory').value = product.category;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productImage').value = product.image;
            document.getElementById('productPopular').checked = product.popular;
            form.dataset.productId = product.id;
            
            // Afficher l'image du produit
            let imagePath = 'images/placeholder.jpg';
            if (product.image && !product.image.includes('images/uploads/')) {
                imagePath = product.image;
            }
            
            previewImg.src = imagePath;
            removeBtn.style.display = 'block';
            
            // Masquer l'overlay si une image est affichée
            if (overlay && imagePath !== 'images/placeholder.jpg') {
                overlay.style.display = 'none';
            } else {
                overlay.style.display = 'flex';
            }
            
        } else {
            title.textContent = 'Ajouter un produit';
            form.reset();
            delete form.dataset.productId;
            
            // Réinitialiser l'aperçu
            previewImg.src = 'images/placeholder.jpg';
            removeBtn.style.display = 'none';
            
            // Afficher l'overlay
            if (overlay) {
                overlay.style.display = 'flex';
            }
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
        // Attendre que le DOM soit chargé pour les canvas
        setTimeout(() => {
            this.initCharts();
        }, 100);
    }

    // Initialiser les graphiques
    initCharts() {
        // Graphique des commandes par jour
        this.initOrdersChart();
        
        // Graphique des produits les plus vendus
        this.initProductsChart();
    }

    // Initialiser le graphique des commandes par jour
    initOrdersChart() {
        console.log('initOrdersChart appelé');
        const canvas = document.getElementById('revenueChart');
        console.log('Canvas trouvé:', canvas);
        
        if (!canvas) {
            console.error('Canvas revenueChart non trouvé');
            return;
        }
        
        // Préparer les données des commandes par jour
        const ordersByDay = {};
        const last7Days = [];
        
        console.log('Commandes disponibles:', this.orders.length);
        
        // Générer les 7 derniers jours
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
            last7Days.push(dateStr);
            ordersByDay[dateStr] = 0;
        }
        
        console.log('Derniers 7 jours:', last7Days);
        
        // Compter les commandes par jour
        this.orders.forEach(order => {
            const orderDate = new Date(order.date);
            const dateStr = orderDate.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
            console.log('Commande date:', order.date, '->', dateStr);
            if (ordersByDay.hasOwnProperty(dateStr)) {
                ordersByDay[dateStr]++;
            }
        });
        
        console.log('Commandes par jour:', ordersByDay);
        
        const chartData = last7Days.map(day => ordersByDay[day]);
        console.log('Données du graphique:', chartData);
        
        // Créer le graphique
        const ctx = canvas.getContext('2d');
        console.log('Contexte 2D obtenu:', ctx);
        console.log('Taille du canvas:', canvas.width, 'x', canvas.height);
        console.log('Style du canvas:', canvas.style.cssText);
        
        // Forcer la taille du canvas
        canvas.width = 400;
        canvas.height = 200;
        
        console.log('Nouvelle taille du canvas:', canvas.width, 'x', canvas.height);
        
        this.drawLineChart(ctx, last7Days, chartData, 'Commandes par jour');
        console.log('Graphique des commandes par jour dessiné');
    }

    // Initialiser le graphique des produits les plus vendus
    initProductsChart() {
        const canvas = document.getElementById('categoriesChart');
        if (!canvas) return;
        
        // Compter les ventes par produit
        const productSales = {};
        
        this.orders.forEach(order => {
            if (order.items) {
                order.items.forEach(item => {
                    if (productSales[item.name]) {
                        productSales[item.name] += item.quantity;
                    } else {
                        productSales[item.name] = item.quantity;
                    }
                });
            }
        });
        
        // Trier et prendre les 5 produits les plus vendus
        const sortedProducts = Object.entries(productSales)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);
        
        const labels = sortedProducts.map(([name]) => name);
        const data = sortedProducts.map(([, quantity]) => quantity);
        
        // Créer le graphique
        const ctx = canvas.getContext('2d');
        this.drawBarChart(ctx, labels, data, 'Produits les plus vendus');
    }

    // Dessiner un graphique linéaire
    drawLineChart(ctx, labels, data, title) {
        const canvas = ctx.canvas;
        const width = canvas.width = canvas.offsetWidth;
        const height = canvas.height = canvas.offsetHeight;
        
        // Effacer le canvas
        ctx.clearRect(0, 0, width, height);
        
        // Ajouter un fond pour tester
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, width, height);
        console.log('Fond du canvas dessiné');
        
        // Marges
        const margin = { top: 40, right: 40, bottom: 60, left: 60 };
        const chartWidth = width - margin.left - margin.right;
        const chartHeight = height - margin.top - margin.bottom;
        
        // Trouver les valeurs max/min
        const maxValue = Math.max(...data, 1);
        const minValue = 0;
        
        // Dessiner les axes
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        
        // Axe Y
        ctx.beginPath();
        ctx.moveTo(margin.left, margin.top);
        ctx.lineTo(margin.left, height - margin.bottom);
        ctx.stroke();
        
        // Axe X
        ctx.beginPath();
        ctx.moveTo(margin.left, height - margin.bottom);
        ctx.lineTo(width - margin.right, height - margin.bottom);
        ctx.stroke();
        
        // Dessiner les lignes de grille
        ctx.strokeStyle = '#f0f0f0';
        for (let i = 0; i <= 5; i++) {
            const y = margin.top + (chartHeight / 5) * i;
            ctx.beginPath();
            ctx.moveTo(margin.left, y);
            ctx.lineTo(width - margin.right, y);
            ctx.stroke();
            
            // Labels Y
            ctx.fillStyle = '#666';
            ctx.font = '12px Arial';
            ctx.textAlign = 'right';
            const value = Math.round(maxValue - (maxValue / 5) * i);
            ctx.fillText(value, margin.left - 10, y + 4);
        }
        
        // Dessiner la ligne
        ctx.strokeStyle = '#007bff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        data.forEach((value, index) => {
            const x = margin.left + (chartWidth / (data.length - 1)) * index;
            const y = margin.top + chartHeight - (value / maxValue) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
        
        // Dessiner les points
        data.forEach((value, index) => {
            const x = margin.left + (chartWidth / (data.length - 1)) * index;
            const y = margin.top + chartHeight - (value / maxValue) * chartHeight;
            
            ctx.fillStyle = '#007bff';
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, 2 * Math.PI);
            ctx.fill();
            
            // Labels X
            ctx.fillStyle = '#666';
            ctx.font = '11px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(labels[index], x, height - margin.bottom + 20);
        });
        
        // Titre
        ctx.fillStyle = '#333';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(title, width / 2, 25);
    }

    // Dessiner un graphique à barres
    drawBarChart(ctx, labels, data, title) {
        const canvas = ctx.canvas;
        const width = canvas.width = canvas.offsetWidth;
        const height = canvas.height = canvas.offsetHeight;
        
        // Effacer le canvas
        ctx.clearRect(0, 0, width, height);
        
        // Marges
        const margin = { top: 40, right: 40, bottom: 80, left: 60 };
        const chartWidth = width - margin.left - margin.right;
        const chartHeight = height - margin.top - margin.bottom;
        
        // Trouver la valeur max
        const maxValue = Math.max(...data, 1);
        
        // Dessiner les axes
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        
        // Axe Y
        ctx.beginPath();
        ctx.moveTo(margin.left, margin.top);
        ctx.lineTo(margin.left, height - margin.bottom);
        ctx.stroke();
        
        // Axe X
        ctx.beginPath();
        ctx.moveTo(margin.left, height - margin.bottom);
        ctx.lineTo(width - margin.right, height - margin.bottom);
        ctx.stroke();
        
        // Dessiner les lignes de grille
        ctx.strokeStyle = '#f0f0f0';
        for (let i = 0; i <= 5; i++) {
            const y = margin.top + (chartHeight / 5) * i;
            ctx.beginPath();
            ctx.moveTo(margin.left, y);
            ctx.lineTo(width - margin.right, y);
            ctx.stroke();
            
            // Labels Y
            ctx.fillStyle = '#666';
            ctx.font = '12px Arial';
            ctx.textAlign = 'right';
            const value = Math.round(maxValue - (maxValue / 5) * i);
            ctx.fillText(value, margin.left - 10, y + 4);
        }
        
        // Dessiner les barres
        const barWidth = chartWidth / data.length * 0.6;
        const barSpacing = chartWidth / data.length;
        
        data.forEach((value, index) => {
            const x = margin.left + barSpacing * index + (barSpacing - barWidth) / 2;
            const barHeight = (value / maxValue) * chartHeight;
            const y = height - margin.bottom - barHeight;
            
            // Barre
            ctx.fillStyle = '#28a745';
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Valeur sur la barre
            ctx.fillStyle = '#333';
            ctx.font = 'bold 12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(value, x + barWidth / 2, y - 5);
            
            // Labels X
            ctx.fillStyle = '#666';
            ctx.font = '11px Arial';
            ctx.textAlign = 'center';
            
            // Couper le texte si trop long
            let label = labels[index];
            if (label.length > 15) {
                label = label.substring(0, 12) + '...';
            }
            ctx.fillText(label, x + barWidth / 2, height - margin.bottom + 20);
        });
        
        // Titre
        ctx.fillStyle = '#333';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(title, width / 2, 25);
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
