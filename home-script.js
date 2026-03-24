// Cart functionality
let cart = [];
let cartTotal = 0;

// Handle add to cart button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart-btn')) {
        e.preventDefault();
        e.stopPropagation();
        
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = parseFloat(productCard.querySelector('p').textContent.replace('$', ''));
        const productImage = productCard.querySelector('img').src;
        
        addToCart({
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
        
        e.target.textContent = 'ADDED!';
        e.target.style.background = '#28a745';
        setTimeout(() => {
            e.target.textContent = 'ADD TO CART';
            e.target.style.background = '#28a745';
        }, 1500);
        
        openCartModal();
        return;
    }
});

function addToCart(product) {
    const existingItem = cart.find(item => item.name === product.name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }
    updateCartDisplay();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartDisplay();
}

function updateQuantity(productName, newQuantity) {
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
                    <button class="qty-btn" onclick="updateQuantity('${item.name}', ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity" value="${item.quantity}" min="1" onchange="updateQuantity('${item.name}', this.value)">
                    <button class="qty-btn" onclick="updateQuantity('${item.name}', ${item.quantity + 1})">+</button>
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
        cart = [];
        updateCartDisplay();
    }
    
    // Handle header icon clicks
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
        openCartModal();
    }
});

// Form submission
document.addEventListener('DOMContentLoaded', function() {
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'postal', 'country', 'payment'];
            
            let isValid = true;
            requiredFields.forEach(field => {
                const input = document.getElementById(field);
                if (input && !input.value.trim()) {
                    input.style.borderColor = '#dc3545';
                    isValid = false;
                } else if (input) {
                    input.style.borderColor = '#ddd';
                }
            });
            
            if (isValid) {
                openConfirmationModal();
            }
        });
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// Handle product card clicks - navigate to product detail page
document.addEventListener('click', function(e) {
    // Skip if clicking on add to cart button
    if (e.target.classList.contains('add-to-cart-btn')) {
        return;
    }
    
    const dealCard = e.target.closest('.deal-card');
    const productCard = e.target.closest('.product-card');
    
    if (dealCard) {
        const productName = dealCard.querySelector('h3').textContent;
        const productImage = dealCard.querySelector('img').src;
        
        const params = new URLSearchParams({
            name: productName,
            price: '19.00',
            image: productImage,
            description: `High-quality ${productName.toLowerCase()} with excellent features and modern design.`
        });
        
        window.location.href = `product-detail.html?${params.toString()}`;
    }
    
    if (productCard) {
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('p').textContent.replace('$', '');
        const productImage = productCard.querySelector('img').src;
        
        const params = new URLSearchParams({
            name: productName,
            price: productPrice,
            image: productImage,
            description: `Premium ${productName.toLowerCase()} with advanced features and superior quality.`
        });
        
        window.location.href = `product-detail.html?${params.toString()}`;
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

// Handle search functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('search-btn')) {
        window.location.href = 'products.html';
    }
});

// Handle category dropdown
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('category-dropdown')) {
        window.location.href = 'products.html';
    }
});