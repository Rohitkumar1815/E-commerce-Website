// E-Commerce Website JavaScript Functionality

// Cart functionality
let cart = [];

// Add item to cart
function addToCart(productId) {
    const product = {
        id: productId,
        name: getProductName(productId),
        price: getProductPrice(productId),
        quantity: 1
    };
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }
    
    updateCartCount();
    saveCart();
    alert('Product added to cart!');
}

// Get product name by ID (simplified for demo)
function getProductName(productId) {
    const products = {
        1: 'Wireless Headphones',
        2: 'Smart Watch',
        3: 'Laptop Stand'
    };
    return products[productId] || 'Product';
}

// Get product price by ID (simplified for demo)
function getProductPrice(productId) {
    const prices = {
        1: 99.99,
        2: 149.99,
        3: 39.99
    };
    return prices[productId] || 0;
}

// Update cart count in header
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    // Update cart count display if exists
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Remove item from cart
function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCartItems();
}

// Increase quantity
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += 1;
        saveCart();
        updateCartCount();
        displayCartItems();
    }
}

// Decrease quantity
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity -= 1;
        saveCart();
        updateCartCount();
        displayCartItems();
    } else if (item && item.quantity === 1) {
        removeItem(productId);
    }
}

// Display cart items
function displayCartItems() {
    const cartItemsContainer = document.querySelector('.cart-items');
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    cart.forEach(item => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        const cartItemHTML = `
            <div class="cart-item">
                <img src="https://via.placeholder.com/100" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                    <div class="quantity-controls">
                        <button onclick="decreaseQuantity(${item.id})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;
        cartItemsContainer.innerHTML += cartItemHTML;
    });
    
    updateCartTotal();
}

// Update cart total
function updateCartTotal() {
    const cartSummary = document.querySelector('.cart-summary');
    if (!cartSummary) return;

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 10.00;
    const total = subtotal + shipping;

    const summaryHTML = `
        <h3>Order Summary</h3>
        <div class="summary-item">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-item">
            <span>Shipping:</span>
            <span>$${shipping.toFixed(2)}</span>
        </div>
        <div class="summary-item total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        <button class="checkout-btn" onclick="window.location.href='checkout.html'">Proceed to Checkout</button>
    `;
    
    cartSummary.innerHTML = summaryHTML;
}

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple validation (in real app, use proper authentication)
            if (username && password) {
                alert('Login successful!');
                window.location.href = 'index.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }
    
    // Checkout form
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Order placed successfully! Thank you for shopping with us.');
            cart = [];
            saveCart();
            updateCartCount();
            window.location.href = 'index.html';
        });
    }
    
    // Display cart items on cart page
    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    }
});

// Search functionality
function searchProducts(query) {
    // In a real app, this would make an API call
    console.log('Searching for:', query);
    // For demo, just show alert
    alert(`Searching for: ${query}`);
}

// Add search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', function() {
            searchProducts(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts(searchInput.value);
            }
        });
    }

    // Register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm-password').value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (username && email && password) {
                alert('Registration successful! Please login.');
                window.location.href = 'login.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }

    // Admin panel functionality
    if (window.location.pathname.includes('admin.html')) {
        // Add admin functionality here
        console.log('Admin panel loaded');
    }
});

// Admin panel section switching
function showSection(section) {
    const sections = ['products-section', 'orders-section', 'users-section'];
    sections.forEach(sec => {
        const element = document.getElementById(sec);
        if (element) {
            element.style.display = 'none';
        }
    });
    
    const activeSection = document.getElementById(section + '-section');
    if (activeSection) {
        activeSection.style.display = 'block';
    }
}

// Show add product form (for admin)
function showAddProductForm() {
    alert('Add product form would open here');
}

// Admin login check (simple demo)
function checkAdminAccess() {
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin && window.location.pathname.includes('admin.html')) {
        alert('Admin access required');
        window.location.href = 'login.html';
    }
}

// Call admin check on page load
document.addEventListener('DOMContentLoaded', checkAdminAccess);
