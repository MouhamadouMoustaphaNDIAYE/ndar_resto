// Application principale NDAR RESTO

// Données des plats
let menuData = {
    traditional: [],
    grillades: [],
    fastfood: [],
    boissons: []
};

// Charger les produits depuis localStorage ou utiliser les données par défaut
function loadMenuData() {
    const savedProducts = localStorage.getItem('ndarresto_products');
    
    if (savedProducts) {
        try {
            const products = JSON.parse(savedProducts);
            // Organiser les produits par catégorie
            menuData = {
                traditional: products.filter(p => p.category === 'traditional'),
                grillades: products.filter(p => p.category === 'grillades'),
                fastfood: products.filter(p => p.category === 'fastfood'),
                boissons: products.filter(p => p.category === 'boissons')
            };
            // Synchroniser avec les images stockées
            syncProductsWithStoredImages();
        } catch (e) {
            console.error('Erreur lors du chargement des produits:', e);
            loadDefaultMenuData();
        }
    } else {
        loadDefaultMenuData();
    }
}

// Charger les données par défaut
function loadDefaultMenuData() {
    menuData = {
        traditional: [
            {
                id: 1,
                name: "Thieboudienne",
                description: "Plat national sénégalais au poisson et riz parfumé",
                price: 3500,
                image: "images/thieboudienne.jpg",
                category: "traditional",
                popular: true
            },
            {
                id: 2,
                name: "Yassa au poulet",
                description: "Poulet mariné au citron avec oignons et riz",
                price: 3200,
                image: "images/yassa.jpg",
                category: "traditional",
                popular: true
            },
            {
                id: 3,
                name: "Mafé bëf",
                description: "Ragoût de b uf à la pâte d'arachide",
                price: 3800,
                image: "images/mafe.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 4,
                name: "Soupe kandia",
                description: "Soupe traditionnelle à base de gombo",
                price: 2800,
                image: "images/soupe-kandia.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 17,
                name: "Ceebu jën à la viande",
                description: "Riz au poisson avec viande de b uf et légumes",
                price: 4000,
                image: "images/ceebu-jen-viande.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 18,
                name: "Yassa au poisson",
                description: "Poisson mariné au citron avec oignons",
                price: 3600,
                image: "images/yassa-poisson.jpg",
                category: "traditional",
                popular: true
            },
            {
                id: 19,
                name: "Domoda",
                description: "Sauce à base de feuilles de baobab avec viande",
                price: 3400,
                image: "images/domoda.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 20,
                name: "Lakh",
                description: "Bouillie de mil traditionnelle avec lait caillé",
                price: 2200,
                image: "images/lakh.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 21,
                name: "Thiakry",
                description: "Dessert à base de semoule de mil au lait",
                price: 1800,
                image: "images/thiakry.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 22,
                name: "Sombi",
                description: "Riz au lait sucré parfumé à la vanille",
                price: 1600,
                image: "images/sombi.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 23,
                name: "Bassi",
                description: "Riz blanc avec sauce tomate et poisson fumé",
                price: 3000,
                image: "images/bassi.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 24,
                name: "Mballax",
                description: "Mélange de légumes avec sauce arachide",
                price: 2600,
                image: "images/mballax.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 55,
                name: "Riz sauce gombo",
                description: "Riz blanc avec sauce gombo épicée",
                price: 2900,
                image: "images/riz-gombo.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 56,
                name: "Yassa au mouton",
                description: "Mouton tendre mariné au citron et oignons",
                price: 4100,
                image: "images/yassa-mouton.jpg",
                category: "traditional",
                popular: true
            },
            {
                id: 57,
                name: "Mafé poulet",
                description: "Poulet mijoté dans la sauce arachide",
                price: 3200,
                image: "images/mafe-poulet.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 58,
                name: "Ceebu jën poisson fumé",
                description: "Riz au poisson fumé et légumes",
                price: 3800,
                image: "images/ceebu-poisson-fume.jpg",
                category: "traditional",
                popular: true
            },
            {
                id: 59,
                name: "Suppa kanja",
                description: "Soupe de gombo avec poisson séché",
                price: 2400,
                image: "images/suppa-kanja.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 60,
                name: "Fondé",
                description: "Riz au lait avec mil et sucre",
                price: 1700,
                image: "images/fonde.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 61,
                name: "Ngalam",
                description: "Bouillie de mil au beurre de karité",
                price: 1500,
                image: "images/ngalam.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 62,
                name: "Sauce okra",
                description: "Sauce d'okra avec viande de b uf",
                price: 3100,
                image: "images/sauce-okra.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 63,
                name: "Boulette de poisson",
                description: "Boulettes de poisson frites avec sauce",
                price: 2700,
                image: "images/boulettes-poisson.jpg",
                category: "traditional",
                popular: true
            },
            {
                id: 64,
                name: "Millet à la viande",
                description: "Millet avec viande et sauce tomate",
                price: 3300,
                image: "images/millet-viande.jpg",
                category: "traditional",
                popular: false
            },
            {
                id: 65,
                name: "Tchep d'agneau",
                description: "Riz parfumé avec agneau et épices",
                price: 4500,
                image: "images/tchep-agneau.jpg",
                category: "traditional",
                popular: true
            }
        ],
        grillades: [
            {
                id: 5,
                name: "Brochettes d'agneau",
                description: "Brochettes tendres épicées et grillées",
                price: 2500,
                image: "images/brochettes-agneau.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 6,
                name: "Dibi",
                description: "Mouton grillé à la flamme avec oignons",
                price: 4200,
                image: "images/dibi.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 7,
                name: "Poisson grillé",
                description: "Thiof ou capitaine grillé aux épices",
                price: 4500,
                image: "images/poisson-grille.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 8,
                name: "Brochettes de poulet",
                description: "Poulet mariné et grillé",
                price: 2000,
                image: "images/brochettes-poulet.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 25,
                name: "Côtelettes d'agneau",
                description: "Côtelettes tendres marinées aux herbes",
                price: 3800,
                image: "images/cotelettes-agneau.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 26,
                name: "Ailes de poulet BBQ",
                description: "Ailes de poulet sauce barbecue épicée",
                price: 2400,
                image: "images/ailes-bbq.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 27,
                name: "Saucisses grillées",
                description: "Saucisses artisanales grillées au feu de bois",
                price: 2200,
                image: "images/saucisses-grillees.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 28,
                name: "Magret de canard",
                description: "Magret de canard grillé avec sauce miel",
                price: 5200,
                image: "images/magret-canard.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 29,
                name: "Bifteck grillé",
                description: "Bifteck de b uf tendre avec épices",
                price: 4600,
                image: "images/bifteck-grille.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 30,
                name: "Crevettes grillées",
                description: "Crevettes géantes grillées au gingembre",
                price: 4800,
                image: "images/crevettes-grillees.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 31,
                name: "Calamar grillé",
                description: "Calamar frais grillé avec citron",
                price: 3500,
                image: "images/calamar-grille.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 32,
                name: "Brochettes de légumes",
                description: "Brochettes de légumes saisonniers grillés",
                price: 1800,
                image: "images/brochettes-legumes.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 66,
                name: "Côte de porc BBQ",
                description: "Côte de porc tendre sauce barbecue",
                price: 3400,
                image: "images/cote-porc-bbq.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 67,
                name: "Gambas grillées",
                description: "Gambas géantes grillées au persil",
                price: 5200,
                image: "images/gambas-grillees.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 68,
                name: "Ribs de b uf",
                description: "Ribs de b uf grillées sauce fumée",
                price: 4800,
                image: "images/ribs-boeuf.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 69,
                name: "Poulet fermier grillé",
                description: "Poulet bio fermier grillé aux herbes",
                price: 3600,
                image: "images/poulet-fermier-grille.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 70,
                name: "Langouste grillée",
                description: "Langouste fraîche grillée au beurre",
                price: 8500,
                image: "images/langouste-grillee.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 71,
                name: "Brochettes de canard",
                description: "Brochettes de magret de canard mariné",
                price: 4200,
                image: "images/brochettes-canard.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 72,
                name: "T-bone steak",
                description: "T-bone steak grillé avec épices",
                price: 5500,
                image: "images/tbone-steak.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 73,
                name: "Crevettes tigre",
                description: "Crevettes tigre grillées à l'ail",
                price: 4600,
                image: "images/crevettes-tigre.jpg",
                category: "grillades",
                popular: true
            },
            {
                id: 74,
                name: "Brochettes de lapin",
                description: "Brochettes de lapin mariné au romarin",
                price: 3800,
                image: "images/brochettes-lapin.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 75,
                name: "Daurade royale",
                description: "Daurade royale grillée au sel",
                price: 4200,
                image: "images/daurade-royale.jpg",
                category: "grillades",
                popular: false
            },
            {
                id: 76,
                name: "Camembert grillé",
                description: "Camembert grillé au miel et noix",
                price: 2100,
                image: "images/camembert-grille.jpg",
                category: "grillades",
                popular: false
            }
        ],
        fastfood: [
            {
                id: 9,
                name: "Sandwich poulet",
                description: "Sandwich frais avec poulet et légumes",
                price: 1800,
                image: "images/sandwich-poulet.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 10,
                name: "Frites maison",
                description: "Frites croustillantes avec sauce",
                price: 1200,
                image: "images/frites.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 11,
                name: "Pizza margherita",
                description: "Pizza classique au fromage et tomate",
                price: 3500,
                image: "images/pizza.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 12,
                name: "Hamburger maison",
                description: "Hamburger avec steak maison et frites",
                price: 2800,
                image: "images/hamburger.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 33,
                name: "Wrap kebab",
                description: "Wrap avec viande kebab et salade fraîche",
                price: 2200,
                image: "images/wrap-kebab.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 34,
                name: "Tacos mexicain",
                description: "Tacos avec viande épicée et guacamole",
                price: 2600,
                image: "images/tacos-mexicain.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 35,
                name: "Panini italien",
                description: "Panini grillé avec jambon et fromage",
                price: 2000,
                image: "images/panini-italien.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 36,
                name: "Cheeseburger deluxe",
                description: "Cheeseburger double avec bacon et oignons",
                price: 3200,
                image: "images/cheeseburger-deluxe.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 37,
                name: "Pizza 4 saisons",
                description: "Pizza avec jambon, champignons, artichauts et olives",
                price: 4200,
                image: "images/pizza-4-saisons.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 38,
                name: "Nuggets poulet",
                description: "Nuggets de poulet croustillants avec sauce",
                price: 2400,
                image: "images/nuggets-poulet.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 39,
                name: "Salade cesar",
                description: "Salade cesar avec poulet grillé et parmesan",
                price: 2800,
                image: "images/salade-cesar.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 40,
                name: "Hot dog gourmet",
                description: "Hot dog avec saucisse artisanale et garnitures",
                price: 1900,
                image: "images/hotdog-gourmet.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 41,
                name: "Pizza pepperoni",
                description: "Pizza classique au pepperoni épicé",
                price: 3800,
                image: "images/pizza-pepperoni.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 42,
                name: "Club sandwich",
                description: "Club sandwich triple couche avec poulet",
                price: 2500,
                image: "images/club-sandwich.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 77,
                name: "Burger végétarien",
                description: "Burger maison végétarien avec légumes",
                price: 2900,
                image: "images/burger-vegetarien.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 78,
                name: "Pizza royale",
                description: "Pizza avec jambon, champignons et fromage",
                price: 4500,
                image: "images/pizza-royale.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 79,
                name: "Tacos viande",
                description: "Tacos avec b uf haché et fromage",
                price: 2800,
                image: "images/tacos-viande.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 80,
                name: "Wrap végétarien",
                description: "Wrap avec légumes grillés et houmous",
                price: 2100,
                image: "images/wrap-vegetarien.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 81,
                name: "Croque-monsieur",
                description: "Croque-monsieur gratiné au jambon",
                price: 1900,
                image: "images/croque-monsieur.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 82,
                name: "Pizza Hawaï",
                description: "Pizza avec ananas et jambon",
                price: 3800,
                image: "images/pizza-hawai.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 83,
                name: "Burger bacon",
                description: "Burger double avec bacon et fromage",
                price: 3400,
                image: "images/burger-bacon.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 84,
                name: "Sandwich thon",
                description: "Sandwich frais au thon et salade",
                price: 1700,
                image: "images/sandwich-thon.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 85,
                name: "Pizza végétarienne",
                description: "Pizza aux légumes et fromage",
                price: 3600,
                image: "images/pizza-vegetarienne.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 86,
                name: "Wrap poulet curry",
                description: "Wrap avec poulet curry et salade",
                price: 2400,
                image: "images/wrap-poulet-curry.jpg",
                category: "fastfood",
                popular: true
            },
            {
                id: 87,
                name: "Croque-madame",
                description: "Croque-monsieur avec uf au plat",
                price: 2100,
                image: "images/croque-madame.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 88,
                name: "Pizza calzone",
                description: "Pizza calzone garnie jambon fromage",
                price: 4000,
                image: "images/pizza-calzone.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 89,
                name: "Burger fish",
                description: "Burger avec poisson frit et sauce",
                price: 3100,
                image: "images/burger-fish.jpg",
                category: "fastfood",
                popular: false
            },
            {
                id: 90,
                name: "Bagel saumon",
                description: "Bagel avec saumon fumé et cream cheese",
                price: 2600,
                image: "images/bagel-saumon.jpg",
                category: "fastfood",
                popular: true
            }
        ],
        boissons: [
            {
                id: 13,
                name: "Bissap frais",
                description: "Jus d'hibiscus rafraîchissant",
                price: 500,
                image: "images/bissap.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 14,
                name: "Jus de gingembre",
                description: "Jus de gingembre naturel et épicé",
                price: 500,
                image: "images/gingembre.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 15,
                name: "Coca-Cola",
                description: "Soda classique 33cl",
                price: 400,
                image: "images/coca.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 16,
                name: "Eau minérale",
                description: "Eau plate 50cl",
                price: 300,
                image: "images/eau.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 43,
                name: "Jus d'orange",
                description: "Jus d'orange frais pressé 100% naturel",
                price: 600,
                image: "images/jus-orange.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 44,
                name: "Jus de mangue",
                description: "Jus de mangue sucré et parfumé",
                price: 600,
                image: "images/jus-mangue.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 45,
                name: "Thé glacé menthe",
                description: "Thé glacé à la menthe fraîche",
                price: 450,
                image: "images/the-glace-menthe.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 46,
                name: "Fanta",
                description: "Soda à l'orange 33cl",
                price: 400,
                image: "images/fanta.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 47,
                name: "Sprite",
                description: "Soda au citron-lime 33cl",
                price: 400,
                image: "images/sprite.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 48,
                name: "Jus d'ananas",
                description: "Jus d'ananas tropical et sucré",
                price: 550,
                image: "images/jus-ananas.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 49,
                name: "Limonade maison",
                description: "Limonade artisanale au citron",
                price: 500,
                image: "images/limonade.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 50,
                name: "Jus de papaye",
                description: "Jus de papaye fraîche et vitaminée",
                price: 550,
                image: "images/jus-papaye.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 51,
                name: "Café glacé",
                description: "Café froid avec lait et glace",
                price: 800,
                image: "images/cafe-glace.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 52,
                name: "Smoothie fruits rouges",
                description: "Smoothie aux fraises et framboises",
                price: 900,
                image: "images/smoothie-fruits-rouges.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 53,
                name: "Jus de tamarin",
                description: "Jus de tamarin sucré et acidulé",
                price: 450,
                image: "images/jus-tamarin.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 54,
                name: "Eau gazeuse",
                description: "Eau pétillante 50cl",
                price: 350,
                image: "images/eau-gazeuse.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 91,
                name: "Jus de pastèque",
                description: "Jus de pastèque frais et rafraîchissant",
                price: 550,
                image: "images/jus-pasteque.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 92,
                name: "Jus de goyave",
                description: "Jus de goyave rose sucré et parfumé",
                price: 600,
                image: "images/jus-goyave.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 93,
                name: "Jus de fruit de la passion",
                description: "Jus de fruit de la passion acidulé",
                price: 650,
                image: "images/jus-passion.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 94,
                name: "Thé vert glacé",
                description: "Thé vert glacé au citron et menthe",
                price: 500,
                image: "images/the-vert-glace.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 95,
                name: "Jus de carotte",
                description: "Jus de carotte frais et vitaminé",
                price: 450,
                image: "images/jus-carotte.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 96,
                name: "Jus de betterave",
                description: "Jus de betterave rouge énergisant",
                price: 550,
                image: "images/jus-betterave.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 97,
                name: "Perrier",
                description: "Eau minérale pétillante 33cl",
                price: 400,
                image: "images/perrier.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 98,
                name: "Jus d'abricot",
                description: "Jus d'abricot doux et sucré",
                price: 500,
                image: "images/jus-abricot.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 99,
                name: "Thé à la menthe",
                description: "Thé vert à la menthe fraîche",
                price: 600,
                image: "images/the-menthe.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 100,
                name: "Jus de pomme",
                description: "Jus de pomme 100% naturel",
                price: 450,
                image: "images/jus-pomme.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 101,
                name: "Smoothie tropical",
                description: "Smoothex mango ananas coco",
                price: 950,
                image: "images/smoothie-tropical.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 102,
                name: "Jus de pamplemousse",
                description: "Jus de pamplemousse rose frais",
                price: 500,
                image: "images/jus-pamplemousse.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 103,
                name: "Café expresso",
                description: "Café expresso corsé italien",
                price: 700,
                image: "images/cafe-expresso.jpg",
                category: "boissons",
                popular: false
            },
            {
                id: 104,
                name: "Chocolat chaud",
                description: "Chocolat chaud maison avec chantilly",
                price: 800,
                image: "images/chocolat-chaud.jpg",
                category: "boissons",
                popular: true
            },
            {
                id: 105,
                name: "Jus de kiwi",
                description: "Jus de kiwi vert vitaminé",
                price: 650,
                image: "images/jus-kiwi.jpg",
                category: "boissons",
                popular: false
            }
        ]
    };
}

// Synchroniser les produits avec les images stockées
function syncProductsWithStoredImages() {
    Object.keys(menuData).forEach(category => {
        menuData[category] = menuData[category].map(product => {
            // Vérifier si l'image est une data URL (base64)
            if (product.image && product.image.startsWith('data:image/')) {
                return { ...product, storedImage: product.image };
            }
            
            // Vérifier si c'est une image uploadée
            const storedImage = getImageFromStorage(product.image);
            if (storedImage) {
                return { ...product, storedImage: storedImage };
            }
            
            // Sinon, utiliser l'image par défaut
            return { ...product, storedImage: 'images/placeholder.jpg' };
        });
    });
}

// Récupérer l'image depuis localStorage (même fonction que dans admin.js)
function getImageFromStorage(imagePath) {
    if (!imagePath) {
        return null;
    }
    
    // Vérifier si c'est une image uploadée
    if (imagePath.includes('uploads/')) {
        const fileName = imagePath.split('/').pop();
        const imageKey = `ndarresto_image_${fileName}`;
        
        try {
            return localStorage.getItem(imageKey);
        } catch (e) {
            console.warn('Impossible de récupérer l\'image depuis localStorage:', e);
            return null;
        }
    }
    
    // Pour les images par défaut, essayer de trouver une version uploadée
    const defaultName = imagePath.split('/').pop().replace(/\.(jpg|jpeg|png|gif)$/i, '');
    const keys = Object.keys(localStorage);
    
    for (const key of keys) {
        if (key.startsWith('ndarresto_image_')) {
            const storedFileName = key.replace('ndarresto_image_', '');
            if (storedFileName.includes(defaultName)) {
                try {
                    return localStorage.getItem(key);
                } catch (e) {
                    continue;
                }
            }
        }
    }
    
    // Vérifier si l'image est une data URL (base64) directement dans le produit
    if (imagePath.startsWith('data:image/')) {
        return imagePath;
    }
    
    return null;
}

// Configuration du smooth scroll pour la navigation
function setupSmoothScroll() {
    // Smooth scroll pour tous les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Mettre à jour l'état actif du lien de navigation
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Mettre à jour le lien de navigation actif
function updateActiveNavLink(activeId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
        }
    });
}

// Configuration du formulaire de contact
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = {
                name: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                phone: document.getElementById('contactPhone').value,
                message: document.getElementById('contactMessage').value
            };
            
            // Validation simple
            if (!formData.name || !formData.email || !formData.message) {
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
                return;
            }
            
            // Validation email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                showNotification('Veuillez entrer une adresse email valide', 'error');
                return;
            }
            
            // Simuler l'envoi du message
            submitContactForm(formData);
        });
    }
}

// Soumettre le formulaire de contact
function submitContactForm(formData) {
    // Afficher un message de chargement
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Envoi en cours...';
    submitBtn.disabled = true;
    
    // Simuler l'envoi (dans une vraie application, ce serait un appel API)
    setTimeout(() => {
        // Sauvegarder le message dans localStorage pour démonstration
        const messages = JSON.parse(localStorage.getItem('ndarresto_contact_messages') || '[]');
        messages.push({
            ...formData,
            id: Date.now(),
            timestamp: new Date().toISOString(),
            status: 'pending'
        });
        localStorage.setItem('ndarresto_contact_messages', JSON.stringify(messages));
        
        // Réinitialiser le formulaire
        document.getElementById('contactForm').reset();
        
        // Restaurer le bouton
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Afficher un message de succès
        showNotification('Votre message a été envoyé avec succès! Nous vous répondrons dans les plus brefs délais.', 'success');
        
        console.log('Message de contact soumis:', formData);
    }, 2000);
}

// Plats du jour (dynamiques basés sur les produits populaires)
let dailySpecials = [];

function updateDailySpecials() {
    const allProducts = [
        ...menuData.traditional,
        ...menuData.grillades,
        ...menuData.fastfood,
        ...menuData.boissons
    ];
    
    // Prendre les produits populaires et les plus récents
    const popularProducts = allProducts.filter(p => p.popular);
    const recentProducts = allProducts.filter(p => !p.popular).slice(0, 2);
    
    dailySpecials = [...popularProducts.slice(0, 3), ...recentProducts];
}

// État de l'application
let currentFilter = 'all';
let cart = [];
let user = null;

// DOM Elements
const elements = {
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    mobileMenuBtn: document.getElementById('mobileMenuToggle'),
    searchBtn: document.getElementById('searchBtn'),
    searchOverlay: document.getElementById('searchOverlay'),
    searchInput: document.getElementById('searchInput'),
    searchClose: document.getElementById('searchClose'),
    
    // Hero
    orderNowBtn: document.getElementById('orderNowBtn'),
    seeMenuBtn: document.getElementById('seeMenuBtn'),
    
    // Menu
    specialsGrid: document.getElementById('specialsGrid'),
    menuGrid: document.getElementById('menuGrid'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    
    // Cart
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    
    // User
    userBtn: document.getElementById('userBtn'),
    userModal: document.getElementById('userModal'),
    userModalClose: document.getElementById('userModalClose'),
    
    // Loading
    loadingOverlay: document.getElementById('loadingOverlay'),
    
    // Categories
    categoryCards: document.querySelectorAll('.category-card')
};

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Charger les données du menu en premier
    loadMenuData();
    
    loadDailySpecials();
    loadMenu();
    setupEventListeners();
    loadCartFromStorage();
    updateUserInterface();
    setupSmoothScroll();
    setupContactForm();
}

// Charger les plats du jour
function loadDailySpecials() {
    updateDailySpecials();
    const specialsHTML = dailySpecials.map(item => createSpecialCard(item)).join('');
    elements.specialsGrid.innerHTML = specialsHTML;
}

// Charger le menu complet
function loadMenu(filter = 'all') {
    let menuItems = [];
    
    if (filter === 'all') {
        menuItems = [
            ...menuData.traditional,
            ...menuData.grillades,
            ...menuData.fastfood,
            ...menuData.boissons
        ];
    } else {
        menuItems = menuData[filter] || [];
    }
    
    const menuHTML = menuItems.map(item => createMenuItemCard(item)).join('');
    elements.menuGrid.innerHTML = menuHTML;
}

// Créer une carte pour les plats du jour
function createSpecialCard(item) {
    // Utiliser l'image stockée si elle existe, sinon l'image par défaut
    const imageSrc = item.storedImage || item.image;
    
    return `
        <div class="special-card" data-id="${item.id}">
            <div class="special-image">
                <img src="${imageSrc}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
                <span class="special-badge">Plat du jour</span>
            </div>
            <div class="special-content">
                <h3 class="special-title">${item.name}</h3>
                <p class="special-description">${item.description}</p>
                <div class="special-footer">
                    <span class="special-price">${item.price.toLocaleString()} FCFA</span>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i> Ajouter
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Créer une carte pour le menu
function createMenuItemCard(item) {
    // Utiliser l'image stockée si elle existe, sinon l'image par défaut
    const imageSrc = item.storedImage || item.image;
    
    return `
        <div class="menu-item" data-id="${item.id}" data-category="${item.category}">
            <div class="menu-item-image">
                <img src="${imageSrc}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
            </div>
            <div class="menu-item-content">
                <h3 class="menu-item-title">${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">${item.price.toLocaleString()} FCFA</span>
                    <div class="menu-item-actions">
                        <button class="quick-view-btn" onclick="quickView(${item.id})" title="Voir rapide">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="add-to-cart" onclick="addToCart(${item.id})">
                            <i class="fas fa-plus"></i> Ajouter
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Navigation
    elements.navLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    // Search
    elements.searchBtn.addEventListener('click', openSearch);
    elements.searchClose.addEventListener('click', closeSearch);
    elements.searchInput.addEventListener('input', handleSearch);
    
    // Hero buttons
    elements.orderNowBtn.addEventListener('click', () => {
        scrollToSection('menu');
    });
    
    elements.seeMenuBtn.addEventListener('click', () => {
        scrollToSection('menu');
    });
    
    // Menu filters
    elements.filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Categories
    elements.categoryCards.forEach(card => {
        card.addEventListener('click', handleCategoryClick);
    });
    
    // Cart
    elements.cartBtn.addEventListener('click', openCart);
    elements.cartClose.addEventListener('click', closeCart);
    elements.checkoutBtn.addEventListener('click', handleCheckout);
    
    // User modal
    elements.userBtn.addEventListener('click', openUserModal);
    elements.userModalClose.addEventListener('click', closeUserModal);
    
    // Mobile menu
    elements.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Close modals on outside click
    document.addEventListener('click', handleOutsideClick);
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', handleAnchorClick);
    });
    
    // Header scroll effect
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Search overlay escape key
    document.addEventListener('keydown', handleEscapeKey);
}

// Menu mobile
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Vue rapide d'un plat
window.quickView = function(itemId) {
    const allItems = [
        ...menuData.traditional,
        ...menuData.grillades,
        ...menuData.fastfood,
        ...menuData.boissons
    ];
    
    const item = allItems.find(p => p.id === itemId);
    if (!item) return;
    
    // Utiliser l'image stockée si elle existe
    const imageSrc = item.storedImage || item.image;
    
    const modalHTML = `
        <div class="modal quick-view-modal" id="quickViewModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${item.name}</h3>
                    <button class="modal-close" onclick="closeQuickView()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="quick-view-container">
                        <div class="quick-view-image">
                            <img src="${imageSrc}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
                        </div>
                        <div class="quick-view-details">
                            <div class="quick-view-info">
                                <h4>Description</h4>
                                <p>${item.description}</p>
                                <div class="quick-view-meta">
                                    <span class="category-badge">${item.category}</span>
                                    <span class="price-tag">${item.price.toLocaleString()} FCFA</span>
                                </div>
                            </div>
                            <div class="quick-view-actions">
                                <button class="btn btn-primary" onclick="addToCart(${item.id}); closeQuickView();">
                                    <i class="fas fa-shopping-cart"></i> Ajouter au panier
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ajouter le modal au body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Empêcher le scroll du body
    document.body.style.overflow = 'hidden';
    
    // Forcer l'affichage du modal avec un débogage visuel
    setTimeout(() => {
        const modal = document.getElementById('quickViewModal');
        if (modal) {
            modal.style.display = 'flex';
            modal.style.visibility = 'visible';
            modal.style.opacity = '1';
            console.log('Modal forced to show:', modal);
        }
    }, 50);
    
    // Ajouter l'écouteur d'événement pour fermer avec Escape
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeQuickView();
        }
    };
    document.addEventListener('keydown', handleEscape);
    
    // Stocker la référence pour pouvoir supprimer l'écouteur plus tard
    window.currentEscapeHandler = handleEscape;
}

// Fermer la vue rapide
function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
        
        // Supprimer l'écouteur d'événement Escape
        if (window.currentEscapeHandler) {
            document.removeEventListener('keydown', window.currentEscapeHandler);
            window.currentEscapeHandler = null;
        }
    }
}

// Gestion des clics sur les liens de navigation
function handleNavLinkClick(e) {
    const href = e.target.getAttribute('href');
    
    // Si c'est un lien externe (commence par http ou ne commence pas par #), laisser le comportement par défaut
    if (href.startsWith('http') || (!href.startsWith('#') && !href.includes('.html'))) {
        return; // Laisser le comportement par défaut
    }
    
    // Si c'est un lien externe vers une autre page HTML, le laisser fonctionner normalement
    if (href.includes('.html')) {
        return; // Laisser la navigation normale
    }
    
    e.preventDefault();
    const targetId = href.substring(1);
    
    // Update active state
    elements.navLinks.forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');
    
    // Scroll to section
    scrollToSection(targetId);
}

// Scroll vers une section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// Gestion de la recherche
function openSearch() {
    elements.searchOverlay.classList.add('active');
    elements.searchInput.focus();
}

function closeSearch() {
    elements.searchOverlay.classList.remove('active');
    elements.searchInput.value = '';
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (query.length >= 2) {
        const allItems = [
            ...menuData.traditional,
            ...menuData.grillades,
            ...menuData.fastfood,
            ...menuData.boissons
        ];
        
        const filteredItems = allItems.filter(item => 
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );
        
        if (filteredItems.length > 0) {
            const menuHTML = filteredItems.map(item => createMenuItemCard(item)).join('');
            elements.menuGrid.innerHTML = menuHTML;
            scrollToSection('menu');
        }
    } else if (query.length === 0) {
        loadMenu(currentFilter);
    }
}

// Gestion des filtres
function handleFilterClick(e) {
    const filter = e.target.dataset.filter;
    
    // Update active state
    elements.filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Load filtered menu
    currentFilter = filter;
    loadMenu(filter);
}

// Gestion des catégories
function handleCategoryClick(e) {
    const category = e.currentTarget.dataset.category;
    
    // Update filter buttons
    elements.filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
    
    // Load category menu
    currentFilter = category;
    loadMenu(category);
    
    // Scroll to menu section
    scrollToSection('menu');
}

// Gestion du panier
function openCart() {
    elements.cartSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    elements.cartSidebar.classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(itemId) {
    const allItems = [
        ...menuData.traditional,
        ...menuData.grillades,
        ...menuData.fastfood,
        ...menuData.boissons
    ];
    
    const item = allItems.find(i => i.id === itemId);
    
    if (item) {
        const existingItem = cart.find(cartItem => cartItem.id === itemId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
        }
        
        updateCart();
        showNotification('Article ajouté au panier!');
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
}

function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        elements.cartItems.innerHTML = '<p class="text-center">Votre panier est vide</p>';
        elements.checkoutBtn.disabled = true;
    } else {
        elements.checkoutBtn.disabled = false;
        const cartHTML = cart.map(item => createCartItem(item)).join('');
        elements.cartItems.innerHTML = cartHTML;
    }
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    elements.cartTotal.textContent = `${total.toLocaleString()} FCFA`;
    
    // Save to localStorage
    saveCartToStorage();
}

function createCartItem(item) {
    return `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.storedImage || item.image || 'images/placeholder.jpg'}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">${item.price.toLocaleString()} FCFA</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

window.handleCheckout = function() {
    console.log('handleCheckout appelé!');
    console.log('Panier:', cart);
    
    // Forcer la relecture de l'utilisateur depuis localStorage
    const storedUser = JSON.parse(localStorage.getItem('ndarresto_user') || 'null');
    console.log('Utilisateur (variable):', user);
    console.log('Utilisateur (localStorage):', storedUser);
    
    // Synchroniser la variable user
    user = storedUser;
    console.log('Utilisateur après synchronisation:', user);
    
    if (cart.length === 0) {
        console.log('Panier vide - notification envoyée');
        showNotification('Votre panier est vide', 'error');
        return;
    }
    
    if (!user) {
        console.log('Utilisateur non connecté - ouverture modal');
        closeCart();
        openUserModal();
        showNotification('Veuillez vous connecter pour continuer', 'warning');
        return;
    }
    
    console.log('Utilisateur connecté - affichage formulaire adresse');
    // Afficher le formulaire d'adresse de livraison
    showDeliveryAddressForm();
}

// Afficher le formulaire d'adresse de livraison
window.showDeliveryAddressForm = function() {
    console.log('showDeliveryAddressForm appelé!');
    closeCart();
    
    console.log('Création HTML du modal');
    const modalHTML = `
        <div class="modal delivery-address-modal" id="deliveryAddressModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Adresse de livraison - Saint-Louis</h3>
                    <button class="modal-close" onclick="closeDeliveryAddressModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form id="deliveryAddressForm" class="delivery-form">
                        <div class="form-group">
                            <label for="fullName">Nom complet *</label>
                            <input type="text" id="fullName" name="fullName" required value="${user.name || ''}">
                        </div>
                        
                        <div class="form-group">
                            <label for="phone">Téléphone *</label>
                            <input type="tel" id="phone" name="phone" required value="${user.phone || ''}" placeholder="+221 XX XX XX XX">
                        </div>
                        
                        <div class="form-group">
                            <label for="quarter">Quartier *</label>
                            <select id="quarter" name="quarter" required>
                                <option value="">Sélectionnez un quartier</option>
                                <option value="Sor">Sor</option>
                                <option value="Pikine">Pikine</option>
                                <option value="Gueth Ndar">Gueth Ndar</option>
                                <option value="Gokhou Mbathie">Gokhou Mbathie</option>
                                <option value="Saint-Louis Centre">Saint-Louis Centre</option>
                                <option value="Ndar Toute">Ndar Toute</option>
                                <option value="Langue de Barbarie">Langue de Barbarie</option>
                                <option value="HLM">HLM</option>
                                <option value="Darou">Darou</option>
                                <option value="Bango">Bango</option>
                                <option value="Rao">Rao</option>
                                <option value="Pérenne">Pérenne</option>
                                <option value="Gandiol">Gandiol</option>
                                <option value="Mpal">Mpal</option>
                                <option value="Dagana">Dagana</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="address">Adresse précise *</label>
                            <textarea id="address" name="address" required placeholder="Numéro de la maison, rue, proximité..." rows="2"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="city">Ville *</label>
                            <input type="text" id="city" name="city" required value="Saint-Louis" readonly>
                        </div>
                        
                        <div class="form-group">
                            <label for="deliveryInstructions">Instructions de livraison (optionnel)</label>
                            <textarea id="deliveryInstructions" name="deliveryInstructions" placeholder="Ex: À côté du marché, près de l'école, livrer au gardien..." rows="2"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label>
                                <input type="checkbox" id="saveAddress" name="saveAddress">
                                Enregistrer cette adresse pour mes prochaines commandes
                            </label>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="closeDeliveryAddressModal()">Annuler</button>
                            <button type="submit" class="btn btn-primary">
                                <i class="fas fa-check"></i> Confirmer la commande
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Ajouter le modal au body
    console.log('Insertion du modal dans le body');
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Forcer l'affichage du modal
    console.log('Recherche du modal pour affichage');
    const modal = document.getElementById('deliveryAddressModal');
    if (modal) {
        console.log('Modal trouvé, application des styles');
        modal.style.display = 'flex';
        modal.style.opacity = '1';
        modal.style.visibility = 'visible';
        modal.style.zIndex = '9999';
        console.log('Modal affiché avec succès');
    } else {
        console.log('ERREUR: Modal non trouvé après insertion!');
    }
    
    // Empêcher le scroll du body
    document.body.style.overflow = 'hidden';
    
    // Ajouter l'écouteur d'événements au formulaire
    console.log('Recherche du formulaire pour attacher l événement');
    const form = document.getElementById('deliveryAddressForm');
    if (form) {
        console.log('Formulaire trouvé, attachement de l événement submit');
        form.addEventListener('submit', handleDeliveryAddressSubmit);
        console.log('Événement attaché avec succès');
    } else {
        console.log('ERREUR: Formulaire non trouvé!');
    }
    
    // Ajouter l'écouteur d'événement pour fermer avec Escape
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeDeliveryAddressModal();
        }
    };
    document.addEventListener('keydown', handleEscape);
    window.currentEscapeHandler = handleEscape;
}

// Gérer la soumission du formulaire d'adresse
window.handleDeliveryAddressSubmit = function(e) {
    e.preventDefault();
    
    console.log('handleDeliveryAddressSubmit appelé!');
    
    const formData = new FormData(e.target);
    console.log('FormData brute:', Array.from(formData.entries()));
    
    const deliveryAddress = {
        fullName: formData.get('fullName'),
        phone: formData.get('phone'),
        quarter: formData.get('quarter'),
        address: formData.get('address'),
        city: formData.get('city'),
        deliveryInstructions: formData.get('deliveryInstructions'),
        saveAddress: formData.get('saveAddress') === 'on'
    };
    
    console.log('deliveryAddress créé:', deliveryAddress);
    
    // Valider les champs requis
    if (!deliveryAddress.fullName || !deliveryAddress.phone || !deliveryAddress.quarter || !deliveryAddress.address || !deliveryAddress.city) {
        console.log('Validation échouée - champs manquants');
        showNotification('Veuillez remplir tous les champs obligatoires', 'error');
        return;
    }
    
    console.log('Validation réussie - procéder à la commande');
    
    // Enregistrer l'adresse si demandé
    if (deliveryAddress.saveAddress) {
        console.log('Sauvegarde de l\'adresse demandée');
        localStorage.setItem('userDeliveryAddress', JSON.stringify(deliveryAddress));
    }
    
    // Procéder à la commande
    processOrderWithDelivery(deliveryAddress);
}

// Traiter la commande avec l'adresse de livraison
window.processOrderWithDelivery = function(deliveryAddress) {
    console.log('processOrderWithDelivery appelé avec:', deliveryAddress);
    showLoading();
    closeDeliveryAddressModal();
    
    // Créer la commande
    const order = {
        id: Date.now(),
        userId: user.id,
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        deliveryAddress: deliveryAddress,
        status: 'pending',
        date: new Date().toISOString()
    };
    
    console.log('Commande créée:', order);
    
    // Sauvegarder la commande
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    console.log('Commandes existantes:', orders.length);
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    console.log('Commande sauvegardée. Total commandes:', orders.length);
    
    // Simuler le processus de commande
    setTimeout(() => {
        hideLoading();
        showNotification('Commande validée avec succès! Votre commande sera livrée à l\'adresse spécifiée.', 'success');
        
        // Vider le panier
        cart = [];
        updateCart();
        
        // Fermer le modal de confirmation s'il existe
        const confirmationModal = document.getElementById('orderConfirmationModal');
        if (confirmationModal) {
            confirmationModal.remove();
        }
        
        console.log('Processus commande terminé avec succès');
    }, 2000);
}

// Afficher la confirmation de commande
window.showOrderConfirmation = function(order) {
    const modalHTML = `
        <div class="modal order-confirmation-modal" id="orderConfirmationModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Commande confirmée!</h3>
                    <button class="modal-close" onclick="closeOrderConfirmationModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="order-confirmation">
                        <div class="success-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h4>Commande #${order.id}</h4>
                        <p>Merci pour votre commande! Nous la préparons avec soin.</p>
                        
                        <div class="order-details">
                            <h5>Détails de la livraison:</h5>
                            <p><strong>${order.deliveryAddress.fullName}</strong></p>
                            <p>Quartier: ${order.deliveryAddress.quarter}</p>
                            <p>${order.deliveryAddress.address}</p>
                            <p>${order.deliveryAddress.city}</p>
                            <p>Tél: ${order.deliveryAddress.phone}</p>
                            ${order.deliveryAddress.deliveryInstructions ? `<p><em>Instructions: ${order.deliveryAddress.deliveryInstructions}</em></p>` : ''}
                        </div>
                        
                        <div class="order-summary">
                            <p><strong>Total:</strong> ${order.total.toLocaleString()} FCFA</p>
                            <p><strong>Statut:</strong> En préparation</p>
                            <p><strong>Livraison:</strong> Saint-Louis et environs</p>
                        </div>
                        
                        <div class="confirmation-actions">
                            <button class="btn btn-primary" onclick="closeOrderConfirmationModal()">
                                <i class="fas fa-home"></i> Retour à l'accueil
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ajouter le modal au body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.style.overflow = 'hidden';
}

// Fermer le modal d'adresse de livraison
window.closeDeliveryAddressModal = function() {
    const modal = document.getElementById('deliveryAddressModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
        
        // Supprimer l'écouteur d'événement Escape
        if (window.currentEscapeHandler) {
            document.removeEventListener('keydown', window.currentEscapeHandler);
            window.currentEscapeHandler = null;
        }
    }
}

// Fermer le modal de confirmation de commande
window.closeOrderConfirmationModal = function() {
    const modal = document.getElementById('orderConfirmationModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
        
        // Rediriger vers l'accueil
        window.location.href = 'index.html';
    }
}

// Gestion du modal utilisateur
function openUserModal() {
    elements.userModal.classList.add('active');
}

function closeUserModal() {
    elements.userModal.classList.remove('active');
}

// Gestion des clics à l'extérieur
function handleOutsideClick(e) {
    // Close search overlay
    if (e.target === elements.searchOverlay) {
        closeSearch();
    }
    
    // Close user modal
    if (e.target === elements.userModal) {
        closeUserModal();
    }
}

// Gestion des ancres
function handleAnchorClick(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href').substring(1);
    
    if (targetId) {
        scrollToSection(targetId);
    }
}

// Gestion du scroll du header
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
}

// Gestion de la touche Échap
function handleEscapeKey(e) {
    if (e.key === 'Escape') {
        closeSearch();
        closeUserModal();
        closeCart();
    }
}

// Notifications
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '5000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    // Set background color based on type
    const colors = {
        info: '#17a2b8',
        success: '#28a745',
        warning: '#ffc107',
        error: '#dc3545'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Loading
function showLoading() {
    elements.loadingOverlay.classList.add('active');
}

function hideLoading() {
    elements.loadingOverlay.classList.remove('active');
}

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('ndarresto_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('ndarresto_cart');
    
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCart();
        } catch (e) {
            console.error('Error loading cart from storage:', e);
            cart = [];
        }
    }
}

function saveUserToStorage() {
    if (user) {
        localStorage.setItem('ndarresto_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('ndarresto_user');
    }
}

function loadUserFromStorage() {
    const savedUser = localStorage.getItem('ndarresto_user');
    
    if (savedUser) {
        try {
            user = JSON.parse(savedUser);
            updateUserInterface();
        } catch (e) {
            console.error('Error loading user from storage:', e);
            user = null;
        }
    }
}

function updateUserInterface() {
    if (user) {
        elements.userBtn.innerHTML = '<i class="fas fa-user-check"></i>';
    } else {
        elements.userBtn.innerHTML = '<i class="fas fa-user"></i>';
    }
}

// Fonctions utilitaires
function formatPrice(price) {
    return price.toLocaleString() + ' FCFA';
}

// Fonction hideNotification manquante
function hideNotification() {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.classList.remove('active');
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Fonctions globales accessibles depuis le HTML
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.showNotification = showNotification;
window.openCart = openCart;
window.closeCart = closeCart;
window.openUserModal = openUserModal;
window.closeUserModal = closeUserModal;
window.toggleMobileMenu = toggleMobileMenu;
window.hideNotification = hideNotification;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.quickView = quickView;
window.closeQuickView = closeQuickView;

// Charger l'utilisateur au démarrage
loadUserFromStorage();
