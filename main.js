// Global Variables
let cart = [];
let products = [];
let categories = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

async function initializeApp() {
    try {
        // Load initial data
        await loadCategories();
        await loadProducts();
        
        // Setup event listeners
        setupEventListeners();
        
        // Render initial content
        renderCategories();
        renderProducts();
        updateCartCount();
        
        console.log('App initialized successfully');
    } catch (error) {
        console.error('Error initializing app:', error);
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', debounce(handleSearch, 300));
    
    // Filter functionality
    document.getElementById('brandFilter').addEventListener('change', handleFilter);
    document.getElementById('priceFilter').addEventListener('change', handleFilter);
    
    // Contact form
    document.getElementById('contactForm').addEventListener('submit', handleContactForm);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Load Categories
async function loadCategories() {
    try {
        const response = await fetch('tables/categories');
        const data = await response.json();
        categories = data.data || [];
    } catch (error) {
        console.error('Error loading categories:', error);
        // Fallback categories
        categories = [
            { id: 1, name: 'iPhone', icon: 'fab fa-apple', description: 'ایپل آئی فون کورز' },
            { id: 2, name: 'Samsung', icon: 'fab fa-android', description: 'سم سنگ کورز' },
            { id: 3, name: 'Huawei', icon: 'fas fa-mobile-alt', description: 'ہواوے کورز' },
            { id: 4, name: 'Oppo', icon: 'fas fa-mobile-alt', description: 'اوپو کورز' },
            { id: 5, name: 'Vivo', icon: 'fas fa-mobile-alt', description: 'وivo کورز' },
            { id: 6, name: 'OnePlus', icon: 'fas fa-mobile-alt', description: 'ون پلس کورز' }
        ];
    }
}

// Load Products
async function loadProducts() {
    try {
        const response = await fetch('tables/products');
        const data = await response.json();
        products = data.data || [];
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback products
        products = getFallbackProducts();
    }
}

// Get Fallback Products
function getFallbackProducts() {
    return [
        {
            id: 1,
            name: 'iPhone 14 Pro Max کور',
            brand: 'iPhone',
            price: 1500,
            description: 'پریمیم کوالٹی کا آئی فون 14 پرو میکس کے لیے عمدہ کور',
            image: 'fas fa-mobile-alt',
            category: 'iPhone',
            featured: true
        },
        {
            id: 2,
            name: 'Samsung Galaxy S23 Ultra کور',
            brand: 'Samsung',
            price: 1200,
            description: 'سم سنگ گلیکسی ایس 23 الٹرا کے لیے خوبصورت اور مضبوط کور',
            image: 'fas fa-mobile-alt',
            category: 'Samsung',
            featured: true
        },
        {
            id: 3,
            name: 'Huawei P50 Pro کور',
            brand: 'Huawei',
            price: 900,
            description: 'ہواوے پی 50 پرو کے لیے اسٹائلش اور پائیدار کور',
            image: 'fas fa-mobile-alt',
            category: 'Huawei',
            featured: false
        },
        {
            id: 4,
            name: 'Oppo Reno 8 Pro کور',
            brand: 'Oppo',
            price: 800,
            description: 'اوپو رینو 8 پرو کے لیے موڈرن ڈیزائن کا کور',
            image: 'fas fa-mobile-alt',
            category: 'Oppo',
            featured: false
        },
        {
            id: 5,
            name: 'Vivo V25 Pro کور',
            brand: 'Vivo',
            price: 750,
            description: 'وivo وی 25 پرو کے لیے خوبصورت اور محفوظ کور',
            image: 'fas fa-mobile-alt',
            category: 'Vivo',
            featured: false
        },
        {
            id: 6,
            name: 'OnePlus 10 Pro کور',
            brand: 'OnePlus',
            price: 1100,
            description: 'ون پلس 10 پرو کے لیے پریمیم کوالٹی کا کور',
            image: 'fas fa-mobile-alt',
            category: 'OnePlus',
            featured: true
        }
    ];
}

// Render Categories
function renderCategories() {
    const categoriesRow = document.getElementById('categoriesRow');
    if (!categoriesRow) return;

    categoriesRow.innerHTML = categories.map(category => `
        <div class="col-lg-2 col-md-4 col-sm-6 mb-4">
            <div class="category-card" onclick="filterByCategory('${category.name}')">
                <div class="category-icon">
                    <i class="${category.icon}"></i>
                </div>
                <div class="category-name">${category.name}</div>
                <div class="category-count">${getProductCountByCategory(category.name)} کورز</div>
            </div>
        </div>
    `).join('');
}

// Render Products
function renderProducts(filteredProducts = null) {
    const productsRow = document.getElementById('productsRow');
    if (!productsRow) return;

    const productsToRender = filteredProducts || products;
    
    productsRow.innerHTML = productsToRender.map(product => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="product-card">
                <div class="product-image">
                    <i class="${product.image}"></i>
                    ${product.featured ? '<span class="product-badge">فِیچرڈ</span>' : ''}
                </div>
                <div class="product-info">
                    <h5 class="product-title">${product.name}</h5>
                    <div class="product-brand">${product.brand}</div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">₨${product.price}</div>
                    <div class="product-actions">
                        <button class="btn btn-primary btn-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus me-2"></i>Add to Cart
                        </button>
                        <button class="btn btn-outline-secondary btn-cart" onclick="quickView(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    showNotification('Product added to cart!', 'success');
    
    // Show cart sidebar
    if (!document.getElementById('cartSidebar').classList.contains('active')) {
        toggleCart();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
        cartCountElement.style.display = count > 0 ? 'block' : 'none';
    }
}

// Toggle Cart Sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
    
    if (cartSidebar.classList.contains('active')) {
        renderCart();
    }
}

// Render Cart
function renderCart() {
    const cartBody = document.getElementById('cartBody');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartBody || !cartTotal) return;

    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <p class="text-muted">Your cart is empty</p>
            </div>
        `;
        cartTotal.textContent = '0';
        return;
    }

    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <i class="${item.image}"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">₨${item.price} x ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

// Filter Functions
function filterByCategory(categoryName) {
    document.getElementById('brandFilter').value = categoryName;
    handleFilter();
}

function handleFilter() {
    const brandFilter = document.getElementById('brandFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    
    let filteredProducts = products;
    
    // Filter by brand
    if (brandFilter) {
        filteredProducts = filteredProducts.filter(product => 
            product.brand.toLowerCase() === brandFilter.toLowerCase()
        );
    }
    
    // Filter by price
    if (priceFilter) {
        const [min, max] = priceFilter.split('-').map(p => p.replace('+', ''));
        filteredProducts = filteredProducts.filter(product => {
            const price = product.price;
            if (max) {
                return price >= parseInt(min) && price <= parseInt(max);
            } else {
                return price >= parseInt(min);
            }
        });
    }
    
    renderProducts(filteredProducts);
}

function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    
    if (searchTerm.length === 0) {
        renderProducts();
        return;
    }
    
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
}

// Quick View
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Create modal for quick view
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">${product.name}</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="product-image-modal">
                                <i class="${product.image} fa-10x text-primary"></i>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <h4>${product.name}</h4>
                            <p class="text-muted">${product.brand}</p>
                            <p>${product.description}</p>
                            <h3 class="text-success">₨${product.price}</h3>
                            <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id})" data-bs-dismiss="modal">
                                <i class="fas fa-cart-plus me-2"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    modal.addEventListener('hidden.bs.modal', () => {
        document.body.removeChild(modal);
    });
}

// Contact Form Handler
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Here you would normally send the data to your server
    showNotification('Your message has been sent successfully!', 'success');
    
    // Reset form
    event.target.reset();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }
    
    // Here you would implement checkout logic
    showNotification('Redirecting you to WhatsApp for checkout...', 'info');
    
    // Simulate WhatsApp redirect
    setTimeout(() => {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const message = `نئی آرڈر: کل رقم ₨${total.toLocaleString()}`;
        const whatsappUrl = `https://wa.me/923001234567?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    }, 2000);
}

// Utility Functions
function getProductCountByCategory(categoryName) {
    return products.filter(product => product.category === categoryName).length;
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'info'} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth Scroll Functions
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

function scrollToCategories() {
    document.getElementById('categories').scrollIntoView({
        behavior: 'smooth'
    });
}

// Populate brand filter
function populateBrandFilter() {
    const brandFilter = document.getElementById('brandFilter');
    const brands = [...new Set(products.map(product => product.brand))];
    
    brandFilter.innerHTML = '<option value="">All Brands</option>' +
        brands.map(brand => `<option value="${brand}">${brand}</option>`).join('');
}

// Update the initializeApp function to include brand filter population
const originalInitializeApp = initializeApp;
initializeApp = async function() {
    await originalInitializeApp();
    populateBrandFilter();
};