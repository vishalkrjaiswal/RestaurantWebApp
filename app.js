var app = angular.module('restaurantApp', ['ngRoute']);

// Capitalize filter
app.filter('capitalize', function() {
    return function(input) {
        if (!input) return input;
        return input.charAt(0).toUpperCase() + input.slice(1);
    };
});

app.run(['$rootScope', 'cartService', function($rootScope, cartService) {
    $rootScope.cartCount = 0;
    
    $rootScope.$on('cartUpdated', function() {
        $rootScope.cartCount = cartService.getCartItems().length;
    });
    
    // Initialize cart count
    $rootScope.cartCount = cartService.getCartItems().length;
}]);
