app.controller('menuController', ['$scope', '$routeParams', 'foodService', function($scope, $routeParams, foodService) {
    $scope.categories = foodService.getCategories();
    $scope.searchQuery = '';
    $scope.selectedCategory = $routeParams.category || 'all';
    
    $scope.filterFoodItems = function() {
        if ($scope.selectedCategory === 'all') {
            if ($scope.searchQuery) {
                $scope.foodItems = foodService.searchFoodItems($scope.searchQuery);
            } else {
                $scope.foodItems = foodService.getAllFoodItems();
            }
        } else {
            var categoryItems = foodService.getFoodByCategory($scope.selectedCategory);
            if ($scope.searchQuery) {
                $scope.foodItems = categoryItems.filter(function(item) {
                    return item.name.toLowerCase().includes($scope.searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes($scope.searchQuery.toLowerCase());
                });
            } else {
                $scope.foodItems = categoryItems;
            }
        }
    };
    
    $scope.setCategory = function(category) {
        $scope.selectedCategory = category;
        $scope.filterFoodItems();
    };
    
    // Initialize
    $scope.filterFoodItems();
}]);
