// Cart functionality
let cart = [];
let cartTotal = 0;
let currentProduct = {};

// Get product data from URL parameters
function getProductFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const productData = {
        name: urlParams.get('name') || 'Sample Product',
        price: parseFloat(urlParams.get('price')) || 19.00,
        image: urlParams.get('image') || 'assets/Image/tech/image 23.png',
        description: urlParams.get('description') || 'High-quality product with excellent features and modern design.'
    };
    
    return productData;
}

// Initialize product page
function initializeProduct() {
    currentProduct = getProductFromURL();
    
    document.getElementById('productTitle').textContent = currentProduct.name;
    document.getElementById('productPrice').textContent = `$${currentProduct.price.toFixed(2)}`;
    document.getElementById('productOldPrice').textContent = `$${(currentProduct.price * 1.25).toFixed(2)}`;
    document.getElementById('productImage').src = currentProduct.image;
    document.getElementById('productImage').alt = currentProduct.name;
    document.getElementById('productDescription').textContent = currentProduct.description;
    document.getElementById('productBreadcrumb').textContent = currentProduct.name;
}

// Quantity controls
function updateQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    let currentQuantity = parseInt(quantityInput.value);
    let newQuantity = currentQuantity + change;
    
    if (newQuantity >= 1 && newQuantity <= 10) {
        quantityInput.value = newQuantity;
    }
}

// Add to cart functionality
document.addEventListener('click', function(e) {
    if (e.target.id === 'addToCartBtn' || e.target.closest('#addToCartBtn')) {
        const quantity = parseInt(document.getElementById('quantity').value);
        
        addToCart({
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.image,
            quantity: quantity
        });
        
        const btn = document.getElementById('addToCartBtn');
        btn.innerHTML = '<i class="fas fa-check"></i> ADDED TO CART';
        btn.style.background = '#28a745';
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-shopping-cart"></i> ADD TO CART';
            btn.style.background = '#0d6efd';
        }, 2000);
        
        openCartModal();
    }
});

function addToCart(product) {
    const existingItem = cart.find(item => item.name === product.name);
    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cart.push(product);
    }
    updateCartDisplay();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartDisplay();
}

function updateCartQuantity(productName, newQuantity) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        item.quantity = Math.max(1, newQuantity);
        updateCartDisplay();
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    cartTotal = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
    }
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        cartTotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateCartQuantity('${item.name}', ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity" value="${item.quantity}" min="1" onchange="updateCartQuantity('${item.name}', this.value)">
                    <button class="qty-btn" onclick="updateCartQuantity('${item.name}', ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.name}')">Remove</button>
            </div>
            <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotalElement.textContent = cartTotal.toFixed(2);
    document.getElementById('orderTotal').textContent = cartTotal.toFixed(2);
    updateOrderSummary();
}

function updateOrderSummary() {
    const orderSummary = document.getElementById('orderSummary');
    orderSummary.innerHTML = '';
    
    cart.forEach(item => {
        const summaryItem = document.createElement('div');
        summaryItem.className = 'summary-item';
        summaryItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderSummary.appendChild(summaryItem);
    });
}

// Modal functionality
function openCartModal() {
    document.getElementById('cartModal').style.display = 'block';
}

function openCheckoutModal() {
    document.getElementById('cartModal').style.display = 'none';
    document.getElementById('checkoutModal').style.display = 'block';
}

function openConfirmationModal() {
    document.getElementById('checkoutModal').style.display = 'none';
    document.getElementById('confirmationModal').style.display = 'block';
    
    const orderDetails = document.getElementById('orderDetails');
    orderDetails.innerHTML = `
        <h4>Order Details:</h4>
        ${cart.map(item => `<p>${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>`).join('')}
        <h3>Total: $${cartTotal.toFixed(2)}</h3>
    `;
}

// Event listeners
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('close')) {
        e.target.closest('.modal').style.display = 'none';
    }
    
    if (e.target.id === 'proceedCheckout') {
        if (cart.length > 0) {
            openCheckoutModal();
        }
    }
    
    if (e.target.id === 'continueShopping') {
        document.getElementById('confirmationModal').style.display = 'none';
        window.location.href = 'home.html';
    }
});

// Form submission
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'postal', 'country', 'payment'];
    
    let isValid = true;
    requiredFields.forEach(field => {
        const input = document.getElementById(field);
        if (!input.value.trim()) {
            input.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (isValid) {
        openConfirmationModal();
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// Wishlist functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('wishlist-btn') || e.target.closest('.wishlist-btn')) {
        const btn = e.target.closest('.wishlist-btn') || e.target;
        const icon = btn.querySelector('i');
        
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            btn.style.color = '#ff4757';
            btn.style.borderColor = '#ff4757';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            btn.style.color = '#666';
            btn.style.borderColor = '#ddd';
        }
    }
});

// Handle header icon clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('fa-user')) {
        window.location.href = 'customer-form.html';
    }
    
    if (e.target.classList.contains('fa-envelope')) {
        alert('Messages: You have 3 new messages!');
    }
    
    if (e.target.classList.contains('fa-bell')) {
        alert('Notifications: New deals available!');
    }
    
    if (e.target.classList.contains('fa-shopping-cart')) {
        window.location.href = 'customer-form.html';
    }
});

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeProduct();
});