app.controller('cartController', ['$scope', 'cartService', '$location', function($scope, cartService, $location) {
    $scope.cartItems = cartService.getCartItems();
    $scope.totalPrice = cartService.getCartTotal();
    
    $scope.updateQuantity = function(itemId, quantity) {
        cartService.updateQuantity(itemId, quantity);
        $scope.totalPrice = cartService.getCartTotal();
    };
    
    $scope.removeFromCart = function(itemId) {
        cartService.removeFromCart(itemId);
        $scope.cartItems = cartService.getCartItems();
        $scope.totalPrice = cartService.getCartTotal();
    };
    
    $scope.clearCart = function() {
        if (confirm('Are you sure you want to clear your cart?')) {
            cartService.clearCart();
            $scope.cartItems = cartService.getCartItems();
            $scope.totalPrice = cartService.getCartTotal();
        }
    };
    
    $scope.checkout = function() {
        if ($scope.cartItems.length > 0) {
            $location.path('/checkout');
        }
    };
    
    $scope.continueShopping = function() {
        $location.path('/menu');
    };
    
    // Listen for cart updates
    $scope.$on('cartUpdated', function() {
        $scope.cartItems = cartService.getCartItems();
        $scope.totalPrice = cartService.getCartTotal();
    });
}]);
