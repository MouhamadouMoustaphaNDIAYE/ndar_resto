// Gestion de l'authentification NDAR RESTO

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.loadUserFromStorage();
        this.setupEventListeners();
    }

    // Charger l'utilisateur depuis le localStorage
    loadUserFromStorage() {
        const savedUser = localStorage.getItem('ndarresto_user');
        if (savedUser) {
            try {
                this.currentUser = JSON.parse(savedUser);
                this.updateUI();
            } catch (e) {
                console.error('Erreur lors du chargement de l\'utilisateur:', e);
                this.currentUser = null;
            }
        }
    }

    // Sauvegarder l'utilisateur dans le localStorage
    saveUserToStorage() {
        if (this.currentUser) {
            localStorage.setItem('ndarresto_user', JSON.stringify(this.currentUser));
        } else {
            localStorage.removeItem('ndarresto_user');
        }
    }

    // Configurer les écouteurs d'événements
    setupEventListeners() {
        // Bouton utilisateur
        const userBtn = document.getElementById('userBtn');
        if (userBtn) {
            userBtn.addEventListener('click', () => this.openUserModal());
        }

        // Fermer le modal utilisateur
        const userModalClose = document.getElementById('userModalClose');
        if (userModalClose) {
            userModalClose.addEventListener('click', () => this.closeUserModal());
        }

        // Onglets d'authentification
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Formulaires
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Fermer le modal en cliquant à l'extérieur
        document.addEventListener('click', (e) => {
            const userModal = document.getElementById('userModal');
            if (userModal && userModal.classList.contains('active') &&
                !userModal.contains(e.target) && !userBtn.contains(e.target)) {
                this.closeUserModal();
            }
        });

        // Touche Échap pour fermer le modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeUserModal();
            }
        });
    }

    // Ouvrir le modal utilisateur
    openUserModal() {
        const userModal = document.getElementById('userModal');
        if (userModal) {
            userModal.classList.add('active');
            
            // Si l'utilisateur est déjà connecté, afficher son profil
            if (this.currentUser) {
                this.showUserProfile();
            }
        }
    }

    // Fermer le modal utilisateur
    closeUserModal() {
        const userModal = document.getElementById('userModal');
        if (userModal) {
            userModal.classList.remove('active');
            // Réinitialiser au formulaire de connexion
            this.switchTab('login');
        }
    }

    // Changer d'onglet
    switchTab(tabName) {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const authForms = document.querySelectorAll('.auth-form');

        // Mettre à jour les boutons
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });

        // Mettre à jour les formulaires
        authForms.forEach(form => {
            form.classList.remove('active');
            if (form.id === tabName + 'Form') {
                form.classList.add('active');
            }
        });
    }

    // Gérer la connexion
    handleLogin(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;

        // Validation simple
        if (!email || !password) {
            this.showNotification('Veuillez remplir tous les champs', 'error');
            return;
        }

        // Afficher le chargement
        this.showLoading();

        // Simuler la connexion
        setTimeout(() => {
            this.hideLoading();
            
            // Rechercher l'utilisateur dans la base de données simulée
            const user = this.findUser(email, password);
            
            if (user) {
                this.currentUser = user;
                this.saveUserToStorage();
                this.updateUI();
                this.closeUserModal();
                this.showNotification('Connexion réussie!', 'success');
            } else {
                this.showNotification('Email ou mot de passe incorrect', 'error');
            }
        }, 1500);
    }

    // Gérer l'inscription
    handleRegister(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const phone = formData.get('phone') || e.target.querySelector('input[type="tel"]').value;
        const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;

        // Validation
        if (!name || !email || !phone || !password) {
            this.showNotification('Veuillez remplir tous les champs', 'error');
            return;
        }

        if (password.length < 6) {
            this.showNotification('Le mot de passe doit contenir au moins 6 caractères', 'error');
            return;
        }

        // Vérifier si l'email existe déjà
        if (this.userExists(email)) {
            this.showNotification('Cet email est déjà utilisé', 'error');
            return;
        }

        // Afficher le chargement
        this.showLoading();

        // Simuler l'inscription
        setTimeout(() => {
            this.hideLoading();
            
            // Créer le nouvel utilisateur
            const newUser = {
                id: this.generateUserId(),
                name: name,
                email: email,
                phone: phone,
                password: this.hashPassword(password), // En production, utiliser un vrai hashage
                createdAt: new Date().toISOString(),
                addresses: []
            };

            // Sauvegarder l'utilisateur
            this.saveUser(newUser);
            
            // Connecter l'utilisateur
            this.currentUser = newUser;
            this.saveUserToStorage();
            this.updateUI();
            this.closeUserModal();
            this.showNotification('Inscription réussie!', 'success');
        }, 1500);
    }

    // Trouver un utilisateur
    findUser(email, password) {
        const users = this.getUsers();
        return users.find(user => 
            user.email === email && 
            user.password === this.hashPassword(password)
        );
    }

    // Vérifier si un utilisateur existe
    userExists(email) {
        const users = this.getUsers();
        return users.some(user => user.email === email);
    }

    // Obtenir tous les utilisateurs
    getUsers() {
        const users = localStorage.getItem('ndarresto_users');
        return users ? JSON.parse(users) : [];
    }

    // Sauvegarder un utilisateur
    saveUser(user) {
        const users = this.getUsers();
        users.push(user);
        localStorage.setItem('ndarresto_users', JSON.stringify(users));
    }

    // Générer un ID utilisateur
    generateUserId() {
        return 'USR-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // Hasher le mot de passe (simulation)
    hashPassword(password) {
        // En production, utiliser bcrypt ou un autre algorithme de hashage sécurisé
        return btoa(password + 'ndarresto_salt');
    }

    // Mettre à jour l'interface utilisateur
    updateUI() {
        const userBtn = document.getElementById('userBtn');
        
        if (this.currentUser) {
            userBtn.innerHTML = '<i class="fas fa-user-check"></i>';
            userBtn.title = this.currentUser.name;
        } else {
            userBtn.innerHTML = '<i class="fas fa-user"></i>';
            userBtn.title = 'Se connecter';
        }
    }

    // Afficher le profil utilisateur
    showUserProfile() {
        const modalBody = document.querySelector('.modal-body');
        
        if (!this.currentUser) return;

        const orders = this.getUserOrders();
        
        modalBody.innerHTML = `
            <div class="user-profile">
                <div class="profile-header">
                    <div class="profile-avatar">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <div class="profile-info">
                        <h3>${this.currentUser.name}</h3>
                        <p>${this.currentUser.email}</p>
                        <p>${this.currentUser.phone}</p>
                    </div>
                </div>
                
                <div class="profile-sections">
                    <div class="profile-section">
                        <h4>Mes commandes</h4>
                        <div class="orders-list">
                            ${orders.length > 0 ? this.renderOrders(orders) : '<p>Aucune commande passée</p>'}
                        </div>
                    </div>
                    
                    <div class="profile-section">
                        <h4>Adresses de livraison</h4>
                        <div class="addresses-list">
                            ${this.renderAddresses()}
                        </div>
                        <button class="btn btn-secondary" onclick="authManager.addAddress()">
                            <i class="fas fa-plus"></i> Ajouter une adresse
                        </button>
                    </div>
                    
                    <div class="profile-section">
                        <h4>Préférences</h4>
                        <div class="preferences">
                            <label>
                                <input type="checkbox" id="notificationEmail">
                                Recevoir des notifications par email
                            </label>
                            <label>
                                <input type="checkbox" id="notificationSMS">
                                Recevoir des notifications par SMS
                            </label>
                        </div>
                    </div>
                </div>
                
                <div class="profile-actions">
                    <button class="btn btn-secondary" onclick="authManager.editProfile()">
                        <i class="fas fa-edit"></i> Modifier mon profil
                    </button>
                    <button class="btn btn-danger" onclick="authManager.logout()">
                        <i class="fas fa-sign-out-alt"></i> Se déconnecter
                    </button>
                </div>
            </div>
        `;
    }

    // Obtenir les commandes de l'utilisateur
    getUserOrders() {
        const orders = JSON.parse(localStorage.getItem('ndarresto_orders') || '[]');
        return orders.filter(order => order.user && order.user.email === this.currentUser.email);
    }

    // Afficher les commandes
    renderOrders(orders) {
        return orders.slice(0, 5).map(order => `
            <div class="order-item">
                <div class="order-header">
                    <span class="order-id">#${order.id}</span>
                    <span class="order-status status-${order.status}">${this.getStatusText(order.status)}</span>
                </div>
                <div class="order-details">
                    <span class="order-date">${this.formatDate(order.date)}</span>
                    <span class="order-total">${this.formatPrice(order.total)}</span>
                </div>
            </div>
        `).join('');
    }

    // Afficher les adresses
    renderAddresses() {
        const addresses = this.currentUser.addresses || [];
        
        if (addresses.length === 0) {
            return '<p>Aucune adresse enregistrée</p>';
        }
        
        return addresses.map((address, index) => `
            <div class="address-item">
                <div class="address-info">
                    <p>${address.street}</p>
                    <p>${address.city}, ${address.postalCode}</p>
                </div>
                <button class="btn btn-sm btn-danger" onclick="authManager.removeAddress(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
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

    // Formater le prix
    formatPrice(price) {
        return price.toLocaleString() + ' FCFA';
    }

    // Ajouter une adresse
    addAddress() {
        const address = prompt('Entrez votre adresse complète:');
        if (address) {
            if (!this.currentUser.addresses) {
                this.currentUser.addresses = [];
            }
            this.currentUser.addresses.push({
                street: address,
                city: 'Saint-Louis',
                postalCode: '23000'
            });
            this.saveUserToStorage();
            this.showUserProfile();
            this.showNotification('Adresse ajoutée avec succès', 'success');
        }
    }

    // Supprimer une adresse
    removeAddress(index) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette adresse?')) {
            this.currentUser.addresses.splice(index, 1);
            this.saveUserToStorage();
            this.showUserProfile();
            this.showNotification('Adresse supprimée', 'info');
        }
    }

    // Modifier le profil
    editProfile() {
        // Implémenter la modification du profil
        this.showNotification('Fonctionnalité bientôt disponible', 'info');
    }

    // Se déconnecter
    logout() {
        if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
            this.currentUser = null;
            this.saveUserToStorage();
            this.updateUI();
            this.closeUserModal();
            this.showNotification('Déconnexion réussie', 'success');
        }
    }

    // Vérifier si l'utilisateur est connecté
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Obtenir l'utilisateur courant
    getCurrentUser() {
        return this.currentUser;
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
}

// Créer une instance globale du gestionnaire d'authentification
const authManager = new AuthManager();

// Exporter pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthManager;
}
