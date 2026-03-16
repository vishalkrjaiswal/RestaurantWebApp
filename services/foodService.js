app.service('foodService', function() {
    var foodItems = [
        // Indian Breads Category
        {
            id: 1,
            name: 'Butter Naan',
            category: 'breads',
            price: 40.00,
            description: 'Soft and fluffy naan bread topped with butter, cooked in traditional tandoor',
            icon: '🍞',
            image: '',
            color: '#FF6B6B',
            featured: true
        },
        {
            id: 2,
            name: 'Garlic Naan',
            category: 'breads',
            price: 45.00,
            description: 'Naan bread infused with fresh garlic and butter, crispy and flavorful',
            icon: '🍞',
            image: '',
            color: '#FF6B6B',
            featured: false
        },
        {
            id: 3,
            name: 'Tandoori Roti',
            category: 'breads',
            price: 25.00,
            description: 'Whole wheat roti cooked in clay tandoor, healthy and delicious',
            icon: '🫓',
            image: '',
            color: '#FF6B6B',
            featured: true
        },
        
        // Main Course Category
        {
            id: 4,
            name: 'Paneer Butter Masala',
            category: 'maincourse',
            price: 220.00,
            description: 'Soft cottage cheese in rich, creamy tomato gravy with butter and aromatic spices',
            icon: '🧀',
            image: '',
            color: '#4ECDC4',
            featured: true
        },
        {
            id: 5,
            name: 'Paneer Tikka Masala',
            category: 'maincourse',
            price: 200.00,
            description: 'Soft cottage cheese cubes in creamy tomato-based gravy with tikka spices',
            icon: '🧀',
            image: '',
            color: '#4ECDC4',
            featured: false
        },
        {
            id: 6,
            name: 'Dal Makhani',
            category: 'maincourse',
            price: 180.00,
            description: 'Creamy black lentils cooked overnight with butter and traditional spices',
            icon: '🥘',
            image: '',
            color: '#4ECDC4',
            featured: false
        },
        
        // Biryani Category
        {
            id: 7,
            name: 'Veg Biryani',
            category: 'biryani',
            price: 200.00,
            description: 'Fragrant basmati rice with mixed vegetables and aromatic biryani spices',
            icon: '🍛',
            image: '',
            color: '#45B7D1',
            featured: false
        },
        {
            id: 8,
            name: 'Paneer Biryani',
            category: 'biryani',
            price: 220.00,
            description: 'Aromatic basmati rice with soft paneer pieces and exotic spices',
            icon: '🍚',
            image: '',
            color: '#45B7D1',
            featured: false
        },
        {
            id: 9,
            name: 'Hyderabadi Veg Biryani',
            category: 'biryani',
            price: 250.00,
            description: 'Authentic Hyderabadi style vegetarian biryani with dum cooking technique',
            icon: '🍚',
            image: '',
            color: '#45B7D1',
            featured: true
        },
        
        // Desserts Category
        {
            id: 10,
            name: 'Gulab Jamun',
            category: 'desserts',
            price: 80.00,
            description: 'Soft milk dumplings soaked in rose-flavored sugar syrup',
            icon: '🍮',
            image: '',
            color: '#FFA07A',
            featured: true
        },
        {
            id: 11,
            name: 'Rasmalai',
            category: 'desserts',
            price: 90.00,
            description: 'Soft cottage cheese patties in creamy, saffron-flavored milk',
            icon: '🥛',
            image: '',
            color: '#FFA07A',
            featured: false
        },
        {
            id: 12,
            name: 'Kheer',
            category: 'desserts',
            price: 70.00,
            description: 'Traditional rice pudding cooked with milk, sugar, and cardamom',
            icon: '🍮',
            image: '',
            color: '#FFA07A',
            featured: false
        }
    ];

    // Most Loved Dishes of Kashi
    var mostLovedDishes = [
        {
            id: 101,
            name: 'Kashi Special Thali',
            category: 'kashi-special',
            price: 350.00,
            description: 'A complete Kashi experience with dal makhani, paneer butter masala, seasonal vegetables, naan, roti, rice, and traditional Kashi sweets',
            icon: '🍽️',
            image: '',
            color: '#FF6B35',
            isMostLoved: true,
            lovedReason: 'The complete spiritual dining experience that captures the essence of Kashi\'s culinary tradition'
        },
        {
            id: 102,
            name: 'Banarasi Dum Aloo',
            category: 'kashi-special',
            price: 180.00,
            description: 'Traditional Banarasi potato curry cooked with Kashi special spices and dum technique, served with hot naan',
            icon: '🥔',
            image: '',
            color: '#FF6B35',
            isMostLoved: true,
            lovedReason: 'Authentic Banarasi recipe passed down through generations, loved by locals and pilgrims alike'
        },
        {
            id: 103,
            name: 'Kachi Kesar Peda',
            category: 'kashi-special',
            price: 120.00,
            description: 'Traditional Kashi sweet made with pure saffron, milk, and love - the perfect offering after Ganga darshan',
            icon: '🧡',
            image: '',
            color: '#FF6B35',
            isMostLoved: true,
            lovedReason: 'The most beloved prasad of Kashi, made with the finest saffron and blessed with spiritual energy'
        }
    ];

    // Famous Street Foods of Kashi
    var streetFoods = [
        {
            id: 201,
            name: 'Tamatar Chaat',
            category: 'street-food',
            price: 60.00,
            description: 'The signature street food of Kashi. Made with mashed tomatoes, spices, butter, chutney, and crispy sev. Tangy, spicy, and slightly sweet.',
            icon: '🍅',
            image: '',
            color: '#FF6B35',
            isMostIconic: true,
            iconicReason: 'The true taste of Kashi - beloved by locals and pilgrims for generations'
        },
        {
            id: 202,
            name: 'Kachori Sabzi',
            category: 'street-food',
            price: 50.00,
            description: 'A very popular breakfast dish. Crispy kachori stuffed with lentils served with spicy potato curry.',
            icon: '🫓',
            image: '',
            color: '#FF6B35',
            isMostIconic: false
        },
        {
            id: 203,
            name: 'Malaiyyo',
            category: 'street-food',
            price: 80.00,
            description: 'A famous winter dessert in Varanasi. Light saffron-flavored milk foam topped with nuts.',
            icon: '🍮',
            image: '',
            color: '#FF6B35',
            isMostIconic: false
        },
        {
            id: 204,
            name: 'Banarasi Lassi',
            category: 'street-food',
            price: 70.00,
            description: 'Thick and creamy yogurt drink. Served in traditional clay cups (kulhad) with malai.',
            icon: '🧉',
            image: '',
            color: '#FF6B35',
            isMostIconic: true,
            iconicReason: 'The authentic Kashi experience - served in kulhad with love and tradition'
        },
        {
            id: 205,
            name: 'Banarasi Paan',
            category: 'street-food',
            price: 40.00,
            description: 'The most famous paan in India. Sweet betel leaf preparation with gulkand and dry fruits.',
            icon: '🍃',
            image: '',
            color: '#FF6B35',
            isMostIconic: true,
            iconicReason: 'The soul of Kashi streets - every pilgrim must experience this divine paan'
        },
        {
            id: 206,
            name: 'Chole Bhature',
            category: 'street-food',
            price: 90.00,
            description: 'Spicy chickpea curry with fluffy fried bread. Very popular lunch street food.',
            icon: '🍛',
            image: '',
            color: '#FF6B35',
            isMostIconic: false
        },
        {
            id: 207,
            name: 'Samosa',
            category: 'street-food',
            price: 30.00,
            description: 'Crispy pastry filled with spicy potatoes and peas. Often eaten with chutney or chole.',
            icon: '🥟',
            image: '',
            color: '#FF6B35',
            isMostIconic: false
        },
        {
            id: 208,
            name: 'Paneer Tikka',
            category: 'street-food',
            price: 120.00,
            description: 'Grilled paneer cubes marinated in spices and yogurt. Served hot with mint chutney.',
            icon: '🍢',
            image: '',
            color: '#FF6B35',
            isMostIconic: false
        },
        {
            id: 209,
            name: 'Kulfi',
            category: 'street-food',
            price: 60.00,
            description: 'Traditional Indian ice cream. Dense, creamy, and flavored with pistachio, mango, or saffron.',
            icon: '🍨',
            image: '',
            color: '#FF6B35',
            isMostIconic: false
        },
        {
            id: 210,
            name: 'Falooda',
            category: 'street-food',
            price: 80.00,
            description: 'A sweet dessert drink made with milk, vermicelli, basil seeds, and ice cream.',
            icon: '🍧',
            image: '',
            color: '#FF6B35',
            isMostIconic: false
        }
    ];

    this.getStreetFoods = function() {
        return streetFoods;
    };

    this.getMostLovedDishes = function() {
        return mostLovedDishes;
    };

    this.getFeaturedItems = function() {
        var allItems = foodItems.concat(mostLovedDishes).concat(streetFoods);
        return allItems.filter(function(item) {
            return item.featured === true || item.isMostLoved === true || item.isMostIconic === true;
        });
    };

    this.getAllFoodItems = function() {
        return foodItems.concat(mostLovedDishes).concat(streetFoods);
    };

    this.getFoodById = function(id) {
        var allItems = foodItems.concat(mostLovedDishes).concat(streetFoods);
        return allItems.find(function(item) {
            return item.id === parseInt(id);
        });
    };

    this.getFoodByCategory = function(category) {
        var allItems = foodItems.concat(mostLovedDishes).concat(streetFoods);
        return allItems.filter(function(item) {
            return item.category === category;
        });
    };

    this.getCategories = function() {
        var allItems = foodItems.concat(mostLovedDishes).concat(streetFoods);
        var categories = [
            { name: 'All Categories', value: 'all', count: allItems.length },
            { name: 'Indian Breads', value: 'breads', count: allItems.filter(item => item.category === 'breads').length },
            { name: 'Main Course', value: 'maincourse', count: allItems.filter(item => item.category === 'maincourse').length },
            { name: 'Biryani', value: 'biryani', count: allItems.filter(item => item.category === 'biryani').length },
            { name: 'Desserts', value: 'desserts', count: allItems.filter(item => item.category === 'desserts').length },
            { name: '🕉️ Kashi Special', value: 'kashi-special', count: allItems.filter(item => item.category === 'kashi-special').length },
            { name: '🍲 Street Food', value: 'street-food', count: allItems.filter(item => item.category === 'street-food').length }
        ];
        return categories;
    };

    this.searchFoodItems = function(query) {
        var allItems = foodItems.concat(mostLovedDishes).concat(streetFoods);
        var searchTerm = query.toLowerCase();
        return allItems.filter(function(item) {
            return item.name.toLowerCase().includes(searchTerm) ||
                   item.description.toLowerCase().includes(searchTerm);
        });
    };
});
