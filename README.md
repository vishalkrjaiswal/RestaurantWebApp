# AngularJS Restaurant Food Ordering SPA

A complete Single Page Application (SPA) for a Restaurant Food Ordering System built with AngularJS 1.x, featuring routing, cart management, and a responsive design.

## Features

### Core Functionality
- **Multi-page SPA** with AngularJS ngRoute for navigation
- **Food Menu** with categories (Pizza, Burger, Drinks, Desserts)
- **Shopping Cart** with add/remove/update quantity functionality
- **Checkout Process** with customer details and order confirmation
- **Search & Filter** functionality for food items
- **Responsive Design** with Bootstrap 3

### Pages/Routes
- `/home` - Restaurant welcome page with featured dishes
- `/menu` - Display all food items with search and category filters
- `/menu/:category` - Show food items by specific category
- `/food/:id` - Detailed food item page with quantity selector
- `/cart` - Shopping cart management
- `/checkout` - Order checkout with customer form
- `/about` - About restaurant page
- `/contact` - Contact page with form and business hours

## Technology Stack

- **AngularJS 1.8.2** - Frontend framework
- **ngRoute** - Client-side routing
- **Bootstrap 3.4.1** - UI framework
- **jQuery 3.5.1** - DOM manipulation
- **HTML5 & CSS3** - Markup and styling
- **LocalStorage** - Cart persistence

## Project Structure

```
restaurant-app/
├── index.html              # Main HTML file
├── app.js                  # AngularJS module and filters
├── routes.js               # Route configuration
├── controllers/            # Page controllers
│   ├── homeController.js
│   ├── menuController.js
│   ├── foodDetailController.js
│   ├── cartController.js
│   ├── checkoutController.js
│   ├── aboutController.js
│   ├── contactController.js
│   └── mainController.js
├── services/               # AngularJS services
│   ├── cartService.js      # Cart management
│   └── foodService.js      # Food data management
├── views/                  # HTML templates
│   ├── home.html
│   ├── menu.html
│   ├── foodDetail.html
│   ├── cart.html
│   ├── checkout.html
│   ├── about.html
│   └── contact.html
└── css/
    └── style.css           # Custom styles
```

## Key Components

### Services
- **cartService.js** - Manages shopping cart operations (add, remove, update quantity, calculate total)
- **foodService.js** - Provides food data, categories, search functionality

### Controllers
- **homeController** - Displays featured dishes and categories
- **menuController** - Handles menu display, search, and filtering
- **foodDetailController** - Shows individual food item details
- **cartController** - Manages cart operations and checkout flow
- **checkoutController** - Handles order placement and confirmation
- **aboutController** - Restaurant information and team
- **contactController** - Contact form and business information

### Features Implemented

#### Shopping Cart
- Add items to cart with quantity selection
- Update item quantities in cart
- Remove items from cart
- Calculate subtotal, tax, and total including delivery
- Cart persistence using localStorage
- Real-time cart count updates in navigation

#### Menu System
- Food items organized by categories
- Search functionality across food names and descriptions
- Category filtering
- Featured items display on home page
- Detailed food item pages with emoji icons and descriptions

#### Checkout Process
- Customer information form
- Multiple payment method options
- Order summary with pricing breakdown
- Order confirmation with order ID
- Cart clearing after successful order

#### Responsive Design
- Mobile-friendly layout
- Bootstrap grid system
- Touch-friendly controls
- Optimized for different screen sizes

## Getting Started

1. **Download/Clone** the project files to your local server
2. **Open** `index.html` in a web browser
3. **Navigate** through the application using the navigation menu

### Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, but recommended for full functionality)

## Sample Data

The application includes sample food data with:
- 12 food items across 4 categories
- Emoji icons and colored backgrounds for visual appeal
- Realistic pricing and descriptions
- Featured items for home page display

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Future Enhancements

- Real backend API integration
- User authentication and profiles
- Order tracking system
- Payment gateway integration
- Admin panel for menu management
- Review and rating system
- Advanced search with filters
- Social media sharing
- Email notifications
- Mobile app version

## License

This project is for educational purposes and demonstration of AngularJS capabilities.
