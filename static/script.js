// API base URL
const API_BASE_URL = 'http://localhost:8000';

// Basic state
let currentUser = null;
let authToken = localStorage.getItem('authToken');

// DOM refs
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const profileBtn = document.getElementById('profileBtn');
const logoutBtn = document.getElementById('logoutBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const productModal = document.getElementById('productModal');
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const ordersList = document.getElementById('ordersList');

// Boot
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadProducts();
    checkAuthStatus();
});

// Setup dynamic nav links
function initializeApp() {
    // Add navigation items for authenticated users
    const navMenu = document.querySelector('.nav-menu');
    const cartLink = document.createElement('a');
    cartLink.href = '#cart';
    cartLink.className = 'nav-link';
    cartLink.textContent = 'Cart';
    cartLink.style.display = 'none';
    cartLink.id = 'cartLink';
    
    const ordersLink = document.createElement('a');
    ordersLink.href = '#orders';
    ordersLink.className = 'nav-link';
    ordersLink.textContent = 'Orders';
    ordersLink.style.display = 'none';
    ordersLink.id = 'ordersLink';
    
    navMenu.appendChild(cartLink);
    navMenu.appendChild(ordersLink);
}

// Wire up UI
function setupEventListeners() {
    // Authentication buttons
    loginBtn.addEventListener('click', () => showModal(loginModal));
    signupBtn.addEventListener('click', () => showModal(signupModal));
    logoutBtn.addEventListener('click', logout);
    profileBtn.addEventListener('click', loadUserProfile);
    
    // Footer links
    document.getElementById('footerLogin').addEventListener('click', () => showModal(loginModal));
    document.getElementById('footerSignup').addEventListener('click', () => showModal(signupModal));
    document.getElementById('footerProfile').addEventListener('click', loadUserProfile);
    
    // Forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    
    // Navigation
    document.getElementById('exploreBtn').addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', () => hideAllModals());
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            hideAllModals();
        }
    });
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// HTTP helper
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };
    
    if (authToken) {
        config.headers.Authorization = `Bearer ${authToken}`;
    }
    
    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.detail || 'API request failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Auth
async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const data = await apiRequest('/users/login', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
        
        authToken = data.access_token;
        localStorage.setItem('authToken', authToken);
        
        hideAllModals();
        showMessage('Login successful!', 'success');
        checkAuthStatus();
        loadUserProfile();
        
    } catch (error) {
        showMessage('Login failed: ' + error.message, 'error');
    }
}

async function handleSignup(e) {
    e.preventDefault();
    
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    try {
        await apiRequest('/users/signup', {
            method: 'POST',
            body: JSON.stringify({ username, email, password })
        });
        
        hideAllModals();
        showMessage('Account created successfully! Please login.', 'success');
        
        // Clear form
        e.target.reset();
        
    } catch (error) {
        showMessage('Signup failed: ' + error.message, 'error');
    }
}

async function loadUserProfile() {
    try {
        const user = await apiRequest('/users/me');
        currentUser = user;
        showMessage(`Welcome back, ${user.username}!`, 'success');
    } catch (error) {
        console.error('Failed to load user profile:', error);
    }
}

function logout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('authToken');
    checkAuthStatus();
    showMessage('Logged out successfully', 'success');
}

function checkAuthStatus() {
    const isAuthenticated = !!authToken;
    
    // Update button visibility
    loginBtn.style.display = isAuthenticated ? 'none' : 'block';
    signupBtn.style.display = isAuthenticated ? 'none' : 'block';
    profileBtn.style.display = isAuthenticated ? 'block' : 'none';
    logoutBtn.style.display = isAuthenticated ? 'block' : 'none';
    
    // Update footer links
    document.getElementById('footerLogin').style.display = isAuthenticated ? 'none' : 'block';
    document.getElementById('footerSignup').style.display = isAuthenticated ? 'none' : 'block';
    document.getElementById('footerProfile').style.display = isAuthenticated ? 'block' : 'none';
    
    // Update navigation links
    document.getElementById('cartLink').style.display = isAuthenticated ? 'block' : 'none';
    document.getElementById('ordersLink').style.display = isAuthenticated ? 'block' : 'none';
    
    // Show/hide sections
    document.getElementById('cart').style.display = isAuthenticated ? 'block' : 'none';
    document.getElementById('orders').style.display = isAuthenticated ? 'block' : 'none';
    
    if (isAuthenticated) {
        loadCart();
        loadOrders();
    }
}

// Products
async function loadProducts() {
    try {
        productsGrid.innerHTML = '<div class="loading">Loading products...</div>';
        
        const products = await apiRequest('/products/');
        
        if (products.length === 0) {
            productsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <h3>No products available</h3>
                    <p>Check back later for new products!</p>
                </div>
            `;
            return;
        }
        
        displayProducts(products);
        
    } catch (error) {
        productsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Failed to load products</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

function displayProducts(products) {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            <div class="product-image">
                <i class="fas fa-box"></i>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description || 'No description available'}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-stock">${product.stock} in stock</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

async function showProductDetails(productId) {
    try {
        const product = await apiRequest(`/products/${productId}`);
        
        const modalContent = document.getElementById('productModalContent');
        modalContent.innerHTML = `
            <div class="product-details">
                <div class="product-image" style="height: 300px; margin-bottom: 20px;">
                    <i class="fas fa-box" style="font-size: 5rem;"></i>
                </div>
                <h2>${product.name}</h2>
                <p style="color: #6b7280; margin-bottom: 20px;">${product.description || 'No description available'}</p>
                <div style="font-size: 2rem; font-weight: 700; color: #3b82f6; margin-bottom: 20px;">
                    $${product.price.toFixed(2)}
                </div>
                <div style="color: #059669; font-weight: 500; margin-bottom: 30px;">
                    ${product.stock} in stock
                </div>
                <button class="btn btn-primary btn-large" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        
        showModal(productModal);
        
    } catch (error) {
        showMessage('Failed to load product details: ' + error.message, 'error');
    }
}

// Cart
async function loadCart() {
    try {
        cartItems.innerHTML = '<div class="loading">Loading cart...</div>';
        
        const cart = await apiRequest('/cart/');
        
        if (!cart.items || cart.items.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Add some products to get started!</p>
                </div>
            `;
            cartTotal.textContent = '$0.00';
            return;
        }
        
        displayCart(cart);
        
    } catch (error) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Failed to load cart</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

function displayCart(cart) {
    cartItems.innerHTML = cart.items.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <i class="fas fa-box"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.product.name}</div>
                <div class="cart-item-price">$${item.product.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="btn btn-outline" style="margin-left: 10px;" onclick="removeCartItem(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Calculate total
    const total = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

async function addToCart(productId) {
    if (!authToken) {
        showMessage('Please login to add items to cart', 'error');
        return;
    }
    
    try {
        await apiRequest('/cart/items', {
            method: 'POST',
            body: JSON.stringify({ product_id: productId, quantity: 1 })
        });
        
        showMessage('Product added to cart!', 'success');
        loadCart();
        
    } catch (error) {
        showMessage('Failed to add to cart: ' + error.message, 'error');
    }
}

async function updateCartItemQuantity(itemId, newQuantity) {
    if (newQuantity <= 0) {
        await removeCartItem(itemId);
        return;
    }
    
    try {
        await apiRequest(`/cart/items/${itemId}`, {
            method: 'PUT',
            body: JSON.stringify({ quantity: newQuantity })
        });
        
        loadCart();
        
    } catch (error) {
        showMessage('Failed to update quantity: ' + error.message, 'error');
    }
}

async function removeCartItem(itemId) {
    try {
        await apiRequest(`/cart/items/${itemId}`, {
            method: 'DELETE'
        });
        
        showMessage('Item removed from cart', 'success');
        loadCart();
        
    } catch (error) {
        showMessage('Failed to remove item: ' + error.message, 'error');
    }
}

// Orders
async function loadOrders() {
    try {
        ordersList.innerHTML = '<div class="loading">Loading orders...</div>';
        
        const orders = await apiRequest('/orders/');
        
        if (orders.length === 0) {
            ordersList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-bag"></i>
                    <h3>No orders yet</h3>
                    <p>Start shopping to see your orders here!</p>
                </div>
            `;
            return;
        }
        
        displayOrders(orders);
        
    } catch (error) {
        ordersList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Failed to load orders</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

function displayOrders(orders) {
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-id">Order #${order.id}</div>
                <div class="order-status ${order.status}">${order.status}</div>
            </div>
            <div class="order-details">
                <div class="order-detail">
                    <div class="order-detail-label">Total</div>
                    <div class="order-detail-value">$${order.total_price.toFixed(2)}</div>
                </div>
                <div class="order-detail">
                    <div class="order-detail-label">Date</div>
                    <div class="order-detail-value">${new Date(order.created_at).toLocaleDateString()}</div>
                </div>
                <div class="order-detail">
                    <div class="order-detail-label">Cart ID</div>
                    <div class="order-detail-value">${order.cart_id}</div>
                </div>
            </div>
            ${order.status === 'pending' ? `
                <button class="btn btn-outline" onclick="cancelOrder(${order.id})">
                    Cancel Order
                </button>
            ` : ''}
        </div>
    `).join('');
}

async function createOrder() {
    try {
        // First get the cart to get the cart_id
        const cart = await apiRequest('/cart/');
        
        if (!cart.items || cart.items.length === 0) {
            showMessage('Your cart is empty', 'error');
            return;
        }
        
        await apiRequest('/orders/', {
            method: 'POST',
            body: JSON.stringify({ cart_id: cart.id })
        });
        
        showMessage('Order created successfully!', 'success');
        loadOrders();
        loadCart(); // Refresh cart
        
    } catch (error) {
        showMessage('Failed to create order: ' + error.message, 'error');
    }
}

async function cancelOrder(orderId) {
    try {
        await apiRequest(`/orders/${orderId}`, {
            method: 'DELETE'
        });
        
        showMessage('Order cancelled successfully', 'success');
        loadOrders();
        
    } catch (error) {
        showMessage('Failed to cancel order: ' + error.message, 'error');
    }
}

// Checkout button
document.getElementById('checkoutBtn').addEventListener('click', createOrder);

// Small helpers
function showModal(modal) {
    hideAllModals();
    modal.style.display = 'block';
}

function hideAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at the top of the body
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Smooth scroll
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
