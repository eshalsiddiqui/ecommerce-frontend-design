// Product data
const products = [
    {
        id: 1,
        title: "Samsung series 8",
        description: "high-quality displays and innovative features",
        price: 299.00,
        oldPrice: 349.00,
        rating: 5,
        image: "assets/Image/tech/image 23.png"
    },
    {
        id: 2,
        title: "Wireless Earbuds Pro",
        description: "Noise cancelling earbuds with charging case",
        price: 179.00,
        oldPrice: 229.00,
        rating: 4,
        image: "assets/Image/tech/image 29.png"
    },
    {
        id: 3,
        title: "ipad",
        description: "user-friendly interface and versatility",
        price: 59.00,
        oldPrice: 79.00,
        rating: 5,
        image: "assets/Image/tech/image 32.png"
    },
    {
        id: 4,
        title: "iPhone 15 Pro",
        description: "Latest iPhone with titanium design & USB-C",
        price: 999.00,
        oldPrice: 1099.00,
        rating: 5,
        image: "assets/Image/tech/image 33.png"
    },
    {
        id: 5,
        title: "MacBook Air M2",
        description: "13-inch laptop with M2 chip & all-day battery",
        price: 1199.00,
        oldPrice: 1299.00,
        rating: 4,
        image: "assets/Image/tech/image 34.png"
    },
    {
        id: 6,
        title: "Electric Kettle ",
        description: "rapid water-heating appliance",
        price: 49.00,
        oldPrice: 69.00,
        rating: 5,
        image: "assets/Image/tech/image 85.png"
    },
    {
        id: 7,
        title: "wireless Earphones",
        description: "convenient,cable-free audio experience",
        price: 89.00,
        oldPrice: 119.00,
        rating: 4,
        image: "assets/Image/tech/image 86.png"
    },
    {
        id: 8,
        title: "Luxury Sofa Set",
        description: "3-seater velvet sofa for modern living room",
        price: 899.00,
        oldPrice: 1199.00,
        rating: 5,
        image: "assets/Image/interior/1.png"
    },
    {
        id: 9,
        title: "Earthenware pot",
        description: "versatile kitchen essential",
        price: 349.00,
        oldPrice: 449.00,
        rating: 4,
        image: "assets/Image/interior/3.png"
    },
    {
        id: 10,
        title: "Luminary",
        description: "modern designed lamp",
        price: 229.00,
        oldPrice: 299.00,
        rating: 5,
        image: "assets/Image/interior/6.png"
    },
    {
        id: 11,
        title: "magazine rack",
        description: "Made of leather with metal frame, perfect for keeping your reading material organized",
        price: 799.00,
        oldPrice: 999.00,
        rating: 4,
        image: "assets/Image/interior/7.png"
    },
    {
        id: 12,
        title: "Coffee Machine",
        description: "luxurious coffee machine",
        price: 159.00,
        oldPrice: 219.00,
        rating: 5,
        image: "assets/Image/interior/8.png"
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

// Render products
function renderProducts() {
    const productGrid = document.getElementById('productGrid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <i class="far fa-heart wishlist-icon"></i>
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-price">
                $${product.price.toFixed(2)}
                <span class="product-old-price">$${product.oldPrice.toFixed(2)}</span>
            </div>
            <div class="product-rating">
                ${generateStars(product.rating)}
            </div>
            <div class="product-title">${product.title}</div>
            <div class="product-description">${product.description}</div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Wishlist toggle
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('wishlist-icon')) {
        e.target.classList.toggle('fas');
        e.target.classList.toggle('far');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
});
