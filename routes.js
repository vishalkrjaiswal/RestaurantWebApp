app.config(['$routeProvider', function($routeProvider) {
    $routeProvider
        .when('/home', {
            templateUrl: 'views/home.html',
            controller: 'homeController'
        })
        .when('/menu', {
            templateUrl: 'views/menu.html',
            controller: 'menuController'
        })
        .when('/menu/:category', {
            templateUrl: 'views/menu.html',
            controller: 'menuController'
        })
        .when('/food/:id', {
            templateUrl: 'views/foodDetail.html',
            controller: 'foodDetailController'
        })
        .when('/cart', {
            templateUrl: 'views/cart.html',
            controller: 'cartController'
        })
        .when('/checkout', {
            templateUrl: 'views/checkout.html',
            controller: 'checkoutController'
        })
        .when('/about', {
            templateUrl: 'views/about.html',
            controller: 'aboutController'
        })
        .when('/contact', {
            templateUrl: 'views/contact.html',
            controller: 'contactController'
        })
        .otherwise({
            redirectTo: '/home'
        });
}]);
