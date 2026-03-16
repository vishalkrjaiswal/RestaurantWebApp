app.controller('mainController', ['$scope', '$location', function($scope, $location) {
    $scope.isActive = function(path) {
        return $location.path() === path;
    };
}]);
