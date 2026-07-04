# NDAR RESTO - Application Web de Livraison de Repas

**NDAR RESTO** est une application web moderne de livraison de repas destinée aux habitants de Saint-Louis du Sénégal. Elle permet aux utilisateurs de consulter les menus du jour, de passer commande facilement et de se faire livrer rapidement dans tous les quartiers de la ville.

## Fonctionnalités Principales

### Pour les Utilisateurs
- **Menu du jour** avec les plats sénégalais traditionnels (Thieboudienne, Yassa, Mafé, grillades, etc.)
- **Menu complet** organisé par catégories (plats traditionnels, grillades, fast-food, boissons)
- **Recherche rapide** et filtres (prix, popularité, type de plat)
- **Panier d'achat** interactif avec gestion des quantités
- **Processus de commande** simple avec choix de l'adresse de livraison
- **Plusieurs méthodes de paiement** (paiement à la livraison, Wave, Orange Money)
- **Création de compte utilisateur** (email ou téléphone)
- **Espace utilisateur** avec historique des commandes et gestion du profil
- **Notifications** de statut de commande

### Caractéristiques Techniques
- **Design responsive** optimisé pour mobile, tablette et ordinateur
- **Interface moderne** inspirée de la culture sénégalaise
- **Performance optimisée** (temps de chargement < 3 secondes)
- **Compatibilité** avec tous les navigateurs modernes
- **Accessibilité** conforme aux standards WCAG

## Technologies Utilisées

### Frontend
- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec animations
- **JavaScript (ES6+)** - Logique interactive
- **Font Awesome** - Icônes vectorielles
- **Google Fonts (Poppins)** - Typographie moderne

### Design
- **Palette de couleurs** :
  - Orange principal : `#FF6B00` (énergie et appétit)
  - Vert secondaire : `#2E8B57` (fraîcheur et naturel)
  - Blanc : `#FFFFFF` (clarté)
  - Gris foncé : `#333333` (textes)
  - Jaune doré : `#FFC107` (accents)

- **Typographie** : Poppins (lisible, moderne, élégante)

### Stockage
- **LocalStorage** pour le panier et les données utilisateur
- **JSON** pour la structure des données

## Structure du Projet

```
NDAR_RESTO/
|
|-- index.html              # Page principale
|-- css/
|   |-- style.css          # Styles principaux
|   |-- responsive.css     # Design responsive
|
|-- js/
|   |-- app.js             # Logique principale
|   |-- cart.js            # Gestion du panier
|   |-- auth.js            # Authentification utilisateur
|
|-- images/
|   |-- placeholder.jpg    # Image par défaut
|   |-- hero-food.jpg      # Image hero
|   |-- [autres images]    # Images des plats
|
|-- README.md              # Documentation
```

## Installation et Utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Une connexion internet

### Installation Locale
1. Clonez ou téléchargez le projet
2. Ouvrez le fichier `index.html` dans votre navigateur
3. L'application est prête à être utilisée !

### Déploiement
Pour déployer l'application en production :
1. Uploadez tous les fichiers sur votre serveur web
2. Assurez-vous que les images sont correctement uploadées
3. Configurez éventuellement un certificat SSL pour HTTPS

## Guide d'Utilisation

### Pour les Clients
1. **Navigation** : Utilisez le menu pour naviguer entre les sections
2. **Recherche** : Cliquez sur l'icône de recherche pour trouver un plat spécifique
3. **Commande** : Ajoutez des articles au panier et validez votre commande
4. **Compte** : Créez un compte pour suivre vos commandes et gérer vos adresses

### Pour les Développeurs
1. **Personnalisation** : Modifiez les couleurs dans `css/style.css`
2. **Ajout de plats** : Éditez les données dans `js/app.js`
3. **Extensions** : Ajoutez de nouvelles fonctionnalités dans les fichiers JS correspondants

## Personnalisation

### Ajouter de Nouveaux Plats
Dans `js/app.js`, modifiez l'objet `menuData` :

```javascript
const menuData = {
    traditional: [
        {
            id: 1,
            name: "Nom du plat",
            description: "Description du plat",
            price: 3500,
            image: "images/plat.jpg",
            category: "traditional",
            popular: true
        }
        // Ajoutez d'autres plats...
    ]
    // Autres catégories...
};
```

### Modifier les Couleurs
Dans `css/style.css`, modifiez les variables CSS :

```css
:root {
    --primary-color: #FF6B00;    /* Orange */
    --secondary-color: #2E8B57;  /* Vert */
    --accent-color: #FFC107;      /* Jaune doré */
    /* Autres couleurs... */
}
```

### Ajouter des Catégories
1. Ajoutez la catégorie dans `menuData`
2. Mettez à jour les boutons de filtre dans `index.html`
3. Ajoutez les styles CSS correspondants

## Fonctionnalités Futures (Roadmap)

### Phase 1 - Améliorations
- [ ] Géolocalisation pour la livraison
- [ ] Système de fidélité
- [ ] Promotions et codes promo
- [ ] Évaluations et avis clients

### Phase 2 - Extensions
- [ ] Application mobile native
- [ ] Espace pour les restaurants partenaires
- [ ] Intégration paiement en ligne
- [ ] Dashboard administrateur

### Phase 3 - Avancées
- [ ] Livraison en temps réel
- [ ] Chat avec les restaurants
- [ ] Personnalisation des menus
- [ ] Programme de parrainage

## Support et Maintenance

### Contact
- **Email** : contact@ndarresto.sn
- **Téléphone** : +221 33 123 45 67
- **Adresse** : Saint-Louis, Sénégal

### Horaires de Support
- Lundi - Vendredi : 9h - 18h
- Samedi : 10h - 16h
- Dimanche : Fermé

## Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, de le modifier et de le distribuer selon vos besoins.

## Crédits

- **Design** : Équipe NDAR RESTO
- **Développement** : Équipe technique NDAR RESTO
- **Images** : Photos des plats sénégalais
- **Icônes** : Font Awesome

---

**NDAR RESTO** - Votre restaurant de livraison préféré à Saint-Louis du Sénégal

*Goûtez à l'excellence de la cuisine sénégalaise, livrée directement chez vous!*
