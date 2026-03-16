app.controller('foodDetailController', ['$scope', '$routeParams', 'foodService', 'cartService', '$location', function($scope, $routeParams, foodService, cartService, $location) {
    $scope.foodItem = foodService.getFoodById($routeParams.id);
    $scope.quantity = 1;
    
    if (!$scope.foodItem) {
        $location.path('/menu');
        return;
    }
    
    $scope.addToCart = function() {
        if ($scope.quantity > 0) {
            cartService.addToCart($scope.foodItem, $scope.quantity);
            $location.path('/cart');
        }
    };
    
    $scope.increaseQuantity = function() {
        $scope.quantity++;
    };
    
    $scope.decreaseQuantity = function() {
        if ($scope.quantity > 1) {
            $scope.quantity--;
        }
    };
}]);
