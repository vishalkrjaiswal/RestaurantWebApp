app.controller('contactController', ['$scope', function($scope) {
    $scope.contact = {
        name: '',
        email: '',
        phone: '',
        message: ''
    };
    
    $scope.restaurantInfo = {
        address: 'Dashashwamedh Road, Near Kashi Vishwanath Temple, Varanasi, Uttar Pradesh 221001',
        phone: '+91 99XXXXXXXX',
        email: 'vishalxxxx@xxx.com',
        hours: {
            monday: '8:00 AM - 10:00 PM',
            tuesday: '8:00 AM - 10:00 PM',
            wednesday: '8:00 AM - 10:00 PM',
            thursday: '8:00 AM - 10:00 PM',
            friday: '8:00 AM - 10:00 PM',
            saturday: '8:00 AM - 11:00 PM',
            sunday: '8:00 AM - 11:00 PM'
        }
    };
    
    $scope.submitContact = function() {
        if (!$scope.contact.name || !$scope.contact.email || !$scope.contact.message) {
            alert('Please fill in all required fields');
            return;
        }
        
        // In a real application, this would send the form data to a server
        alert('Thank you for contacting Spice Garden! We will get back to you soon.');
        
        // Reset form
        $scope.contact = {
            name: '',
            email: '',
            phone: '',
            message: ''
        };
    };
}]);
