app.controller('aboutController', ['$scope', function($scope) {
    $scope.restaurantInfo = {
        name: 'Spice Garden',
        established: 2015,
        description: 'Welcome to Spice Garden, where the sacred flavors of Kashi dance on your palate. In the heart of Varanasi, we craft pure vegetarian cuisine that transcends mere food – it\'s a spiritual journey through taste. Our dishes carry the essence of the Ganges, the warmth of the sun rising over the ghats, and the devotion that flows through every street of this ancient city.',
        mission: 'To serve not just food, but memories of Kashi\'s divine flavors, creating a symphony of taste that connects your soul to the spiritual energy of this sacred land.',
        values: ['Purity', 'Tradition', 'Spirituality', 'Kashi Flavors', 'Divine Taste']
    };
    
    $scope.kashiPhilosophy = {
        title: 'The Taste of Kashi',
        essence: 'In Kashi, every meal is a prayer, every spice a mantra, and every bite a blessing. Our food carries the spiritual essence of this holy city – where flavors are not just tasted but felt in the soul.',
        experience: 'From the morning chants to the evening aarti, our cuisine mirrors the rhythm of Kashi. The sweetness of our desserts matches the devotion of pilgrims, the warmth of our rotis reflects the hospitality of the city, and the richness of our gravies embodies the depth of ancient wisdom.',
        promise: 'When you dine with us, you don\'t just eat – you experience Kashi. Each dish is a chapter in the eternal story of this city, each flavor a verse in the poetry of divine taste.'
    };
    
    $scope.team = [
        {
            name: 'Rajesh Kumar',
            position: 'Kashi Culinary Master',
            experience: '20 years of pure vegetarian expertise, trained in the ancient traditions of Kashi cuisine'
        },
        {
            name: 'Priya Sharma',
            position: 'Spiritual Dining Curator',
            experience: '15 years of hospitality management with deep understanding of Kashi\'s food culture'
        },
        {
            name: 'Amit Singh',
            position: 'Flavor Sadhak',
            experience: '18 years of kitchen expertise in authentic Kashi vegetarian traditions'
        }
    ];
}]);
