# Mobile Covers Store - WordPress Style Website

A modern, responsive, and beautiful website designed for selling mobile covers. This website is designed in WordPress style and is completely available in English.

## Current Features

### ✅ Completed Features:

1. **Fully Responsive Design**
   - Fully compatible for mobile, tablet, and desktop
   - Uses modern Bootstrap 5 framework

2. **Main Sections:**
   - Hero section with beautiful gradient background
   - Categories section (iPhone, Samsung, Huawei, Oppo, Vivo, OnePlus)
   - Products section with filtering and search functionality
   - About Us section
   - Contact form section
   - Footer with social links

3. **Interactive Features:**
   - Shopping cart functionality
   - Product filtering (by brand and price)
   - Live search function
   - Quick view modal
   - Notification system
   - WhatsApp checkout

4. **Database Integration:**
   - Categories table: 6 different mobile brands
   - Products table: 6 mobile covers with complete details

5. **Special Features:**
   - Full English language support
   - Beautiful phone mockup animation
   - Stylish cart sidebar
   - Responsive navigation
   - Mobile-friendly interface

## Website Overview

### Home Page:
- Beautiful hero section with floating animation
- Categories display with icons
- Featured products

### Products Page:
- Filtering options (by brand and price)
- Search function
- Quick view feature
- Add to cart facility

### Cart Functionality:
- Dynamic cart updating
- Total amount calculation
- Remove items facility
- WhatsApp checkout

## Technical Details

### File System:
```
/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styles and responsive design
├── js/
│   └── main.js         # JavaScript functionality
└── README.md           # This file
```

### Technologies Used:
- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5
- Font Awesome
- Google Fonts

### Data Models:

#### Categories Table:
- id: Unique ID
- name: Brand name
- icon: Font Awesome icon
- description: Description in English

#### Products Table:
- id: Unique ID
- name: Product name
- brand: Brand name
- price: Price (PKR)
- description: Description in English
- image: Font Awesome icon
- category: Category
- featured: Featured product flag

## Functional Elements

### Buttons and Links:
- **Cart button**: Opens cart sidebar
- **Shop button**: Adds product to cart
- **Quick view**: Shows product details
- **Checkout**: Redirects to WhatsApp

### Filters:
- Brand filter
- Price filter (500-2000+ PKR)

## Next Steps

### Recommended Additions:
1. **Admin panel** for product management
2. **Payment facilities** (JazzCash, EasyPaisa)
3. **Order tracking system**
4. **Customer registration**
5. **Product reviews and ratings**
6. **Special offers and promotions**
7. **Newsletter subscription**
8. **Multi-language support** (English and Urdu)

## Installation

1. Upload files to your web server
2. Ensure all files are in correct locations
3. Open website in browser

## Support

For any issues or help:
- Email: info@mobilecovers.pk
- Phone: +92 300 1234567
- WhatsApp: +92 300 1234567

## License

This project is open source and available for free use.

---

**Note**: This is a completely frontend website based on HTML, CSS, and JavaScript. It has no backend server or database. All data is stored client-side and data management is done using RESTful API.