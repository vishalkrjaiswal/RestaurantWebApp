app.controller('homeController', ['$scope', 'foodService', function($scope, foodService) {
    $scope.featuredItems = foodService.getFeaturedItems();
    $scope.mostLovedDishes = foodService.getMostLovedDishes();
    $scope.streetFoods = foodService.getStreetFoods();
    $scope.categories = foodService.getCategories();
    
    $scope.goToCategory = function(category) {
        window.location.href = '#!/menu/' + category;
    };
}]);
