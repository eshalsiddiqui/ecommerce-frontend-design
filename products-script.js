// Handle add to cart button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart-btn')) {
        e.target.textContent = 'ADDED!';
        e.target.style.background = '#28a745';
        setTimeout(() => {
            e.target.textContent = 'ADD TO CART';
            e.target.style.background = '#28a745';
        }, 1500);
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

// Handle search functionality - navigate to products page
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

// Product data for products page
const products = [
    {
        id: 1,
        title: "Samsung Galaxy Watch Series 8",
        description: "Advanced fitness tracking with heart rate monitor, GPS, and sleep tracking. Water resistant design perfect for active lifestyle.",
        price: 299.00,
        oldPrice: 349.00,
        rating: 5,
        orders: 154,
        image: "assets/Image/tech/image 23.png",
        freeShipping: true
    },
    {
        id: 2,
        title: "Wireless Bluetooth Earbuds Pro",
        description: "Premium noise-cancelling earbuds with charging case. Crystal clear sound quality and 24-hour battery life.",
        price: 179.00,
        oldPrice: 229.00,
        rating: 4,
        orders: 89,
        image: "assets/Image/tech/image 29.png",
        freeShipping: true
    },
    {
        id: 3,
        title: "iPad Air 11-inch Tablet",
        description: "Powerful tablet with M2 chip, stunning Liquid Retina display, and all-day battery life. Perfect for work and creativity.",
        price: 599.00,
        oldPrice: 699.00,
        rating: 5,
        orders: 267,
        image: "assets/Image/tech/image 32.png",
        freeShipping: true
    },
    {
        id: 4,
        title: "iPhone 15 Pro Max",
        description: "Latest iPhone with titanium design, advanced camera system, and USB-C connectivity. Available in multiple colors.",
        price: 1199.00,
        oldPrice: 1299.00,
        rating: 5,
        orders: 432,
        image: "assets/Image/tech/image 33.png",
        freeShipping: true
    },
    {
        id: 5,
        title: "MacBook Air M2 Laptop",
        description: "13-inch laptop with M2 chip, 8GB RAM, and 256GB SSD. Ultra-thin design with all-day battery life.",
        price: 1199.00,
        oldPrice: 1299.00,
        rating: 4,
        orders: 198,
        image: "assets/Image/tech/image 34.png",
        freeShipping: true
    },
    {
        id: 6,
        title: "Electric Smart Kettle",
        description: "Rapid water-heating appliance with temperature control and smart connectivity. Perfect for tea and coffee lovers.",
        price: 89.00,
        oldPrice: 119.00,
        rating: 4,
        orders: 76,
        image: "assets/Image/tech/image 85.png",
        freeShipping: false
    },
    {
        id: 7,
        title: "Wireless Gaming Headphones",
        description: "Premium gaming headset with 7.1 surround sound, RGB lighting, and comfortable over-ear design.",
        price: 149.00,
        oldPrice: 199.00,
        rating: 5,
        orders: 123,
        image: "assets/Image/tech/image 86.png",
        freeShipping: true
    },
    {
        id: 8,
        title: "Luxury 3-Seater Sofa Set",
        description: "Premium velvet sofa for modern living room. Comfortable seating with elegant design and durable construction.",
        price: 899.00,
        oldPrice: 1199.00,
        rating: 5,
        orders: 45,
        image: "assets/Image/interior/1.png",
        freeShipping: false
    },
    {
        id: 9,
        title: "Ceramic Earthenware Pot Set",
        description: "Versatile kitchen essential made from high-quality ceramic. Perfect for cooking, serving, and storage.",
        price: 79.00,
        oldPrice: 99.00,
        rating: 4,
        orders: 67,
        image: "assets/Image/interior/3.png",
        freeShipping: false
    },
    {
        id: 10,
        title: "Modern LED Table Lamp",
        description: "Contemporary designed lamp with adjustable brightness and USB charging port. Perfect for desk or bedside.",
        price: 59.00,
        oldPrice: 79.00,
        rating: 4,
        orders: 91,
        image: "assets/Image/interior/6.png",
        freeShipping: true
    }
];

// Generate star rating HTML
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Render products in horizontal card layout
function renderProducts() {
    const productList = document.getElementById('productList');
    
    products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-details">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    ${product.oldPrice ? `<span class="product-old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="product-orders">${product.orders} orders</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    ${product.freeShipping ? '<span class="free-shipping">Free Shipping</span>' : ''}
                    <div class="product-buttons">
                        <button class="view-details">View details</button>
                        <button class="add-to-cart-btn">ADD TO CART</button>
                        <button class="favorite-btn"><i class="far fa-heart"></i></button>
                    </div>
                </div>
            </div>
        `;
        productList.appendChild(productItem);
    });
}

// Handle favorite button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('favorite-btn') || e.target.parentElement.classList.contains('favorite-btn')) {
        const btn = e.target.classList.contains('favorite-btn') ? e.target : e.target.parentElement;
        const icon = btn.querySelector('i');
        
        btn.classList.toggle('active');
        icon.classList.toggle('fas');
        icon.classList.toggle('far');
    }
});

// Handle view details button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('view-details')) {
        const productItem = e.target.closest('.product-item');
        const productName = productItem.querySelector('.product-title').textContent;
        const productPrice = productItem.querySelector('.product-price').textContent.replace('$', '');
        const productImage = productItem.querySelector('.product-image').src;
        const productDescription = productItem.querySelector('.product-description').textContent;
        
        const params = new URLSearchParams({
            name: productName,
            price: productPrice,
            image: productImage,
            description: productDescription
        });
        
        window.location.href = `product-detail.html?${params.toString()}`;
    }
});

// Handle filter interactions
document.addEventListener('change', function(e) {
    if (e.target.type === 'checkbox' || e.target.type === 'radio') {
        // Add your filter logic here
        console.log('Filter changed:', e.target);
    }
});

// Handle sort dropdown
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('sort-select')) {
        // Add your sort logic here
        console.log('Sort changed:', e.target.value);
    }
});

// Handle pagination
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('page-btn')) {
        // Remove active class from all buttons
        document.querySelectorAll('.page-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        e.target.classList.add('active');
        
        // Add your pagination logic here
        console.log('Page changed:', e.target.textContent);
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
});