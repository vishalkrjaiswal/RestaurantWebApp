app.controller('checkoutController', ['$scope', 'cartService', '$location', function($scope, cartService, $location) {
    $scope.cartItems = cartService.getCartItems();
    $scope.totalPrice = cartService.getCartTotal();
    $scope.orderPlaced = false;
    
    // Customer form data
    $scope.customer = {
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        paymentMethod: 'cash'
    };
    
    if ($scope.cartItems.length === 0) {
        $location.path('/cart');
        return;
    }
    
    $scope.placeOrder = function() {
        if (!$scope.customer.name || !$scope.customer.email || !$scope.customer.phone || !$scope.customer.address) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Create order object
        var order = {
            id: Date.now(),
            customer: $scope.customer,
            items: $scope.cartItems,
            total: $scope.totalPrice,
            date: new Date().toISOString(),
            status: 'pending'
        };
        
        // Save order to localStorage (in a real app, this would be sent to a server)
        var orders = JSON.parse(localStorage.getItem('restaurantOrders') || '[]');
        orders.push(order);
        localStorage.setItem('restaurantOrders', JSON.stringify(orders));
        
        // Clear cart
        cartService.clearCart();
        
        // Show confirmation
        $scope.orderPlaced = true;
        $scope.orderId = order.id;
    };
    
    $scope.continueShopping = function() {
        $location.path('/home');
    };
}]);
