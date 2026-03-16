app.service('cartService', ['$rootScope', function($rootScope) {
    var cartItems = [];

    this.addToCart = function(foodItem, quantity) {
        var existingItem = cartItems.find(function(item) {
            return item.id === foodItem.id;
        });

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cartItems.push({
                id: foodItem.id,
                name: foodItem.name,
                price: foodItem.price,
                icon: foodItem.icon,
                color: foodItem.color,
                quantity: quantity
            });
        }

        $rootScope.$emit('cartUpdated');
        this.saveCart();
    };

    this.removeFromCart = function(itemId) {
        cartItems = cartItems.filter(function(item) {
            return item.id !== itemId;
        });
        
        $rootScope.$emit('cartUpdated');
        this.saveCart();
    };

    this.updateQuantity = function(itemId, quantity) {
        var item = cartItems.find(function(item) {
            return item.id === itemId;
        });
        
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(itemId);
            } else {
                item.quantity = quantity;
                $rootScope.$emit('cartUpdated');
                this.saveCart();
            }
        }
    };

    this.getCartItems = function() {
        return cartItems;
    };

    this.getCartTotal = function() {
        return cartItems.reduce(function(total, item) {
            return total + (item.price * item.quantity);
        }, 0);
    };

    this.getCartItemCount = function() {
        return cartItems.reduce(function(count, item) {
            return count + item.quantity;
        }, 0);
    };

    this.clearCart = function() {
        cartItems = [];
        $rootScope.$emit('cartUpdated');
        this.saveCart();
    };

    this.saveCart = function() {
        localStorage.setItem('restaurantCart', JSON.stringify(cartItems));
    };

    this.loadCart = function() {
        var savedCart = localStorage.getItem('restaurantCart');
        if (savedCart) {
            cartItems = JSON.parse(savedCart);
            $rootScope.$emit('cartUpdated');
        }
    };

    // Initialize cart from localStorage
    this.loadCart();
}]);
