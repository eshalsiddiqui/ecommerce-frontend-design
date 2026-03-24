// FAQ Data
const faqData = [
    {
        category: 'orders',
        question: 'How can I track my order?',
        answer: 'You can track your order by logging into your account and visiting the "My Orders" section. Click on the order you want to track and you will see real-time tracking information.'
    },
    {
        category: 'orders',
        question: 'How long does shipping take?',
        answer: 'Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. International shipping may take 10-15 business days depending on your location.'
    },
    {
        category: 'orders',
        question: 'Can I change my shipping address after placing an order?',
        answer: 'Yes, you can change your shipping address within 2 hours of placing the order. Contact our support team immediately with your order number and new address.'
    },
    {
        category: 'payment',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers.'
    },
    {
        category: 'payment',
        question: 'How do I request a refund?',
        answer: 'To request a refund, go to "My Orders", select the order, and click "Request Refund". Refunds are processed within 5-7 business days after we receive the returned item.'
    },
    {
        category: 'payment',
        question: 'Is my payment information secure?',
        answer: 'Yes, we use industry-standard SSL encryption to protect your payment information. We never store your complete credit card details on our servers.'
    },
    {
        category: 'account',
        question: 'How do I create an account?',
        answer: 'Click on the user icon in the top right corner and select "Register". Fill in your details including name, email, and password. You will receive a verification email to activate your account.'
    },
    {
        category: 'account',
        question: 'I forgot my password. What should I do?',
        answer: 'Click on "Forgot Password" on the login page. Enter your email address and we will send you a password reset link. Follow the instructions in the email to create a new password.'
    },
    {
        category: 'account',
        question: 'How do I update my account information?',
        answer: 'Log into your account and go to "Settings". Here you can update your personal information, email address, phone number, and shipping addresses.'
    },
    {
        category: 'products',
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return policy for most items. Products must be unused and in original packaging. Some items like electronics may have different return policies.'
    },
    {
        category: 'products',
        question: 'How do I return a product?',
        answer: 'Go to "My Orders", select the item you want to return, and click "Return Item". Print the return label and ship the item back to us. Refunds are processed once we receive the item.'
    },
    {
        category: 'products',
        question: 'Are your products authentic?',
        answer: 'Yes, all products sold on our platform are 100% authentic. We work directly with authorized distributors and manufacturers to ensure product authenticity.'
    }
];

let currentCategory = 'all';

// Render FAQs
function renderFAQs(category = 'all', searchTerm = '') {
    const container = document.getElementById('faqContainer');
    let filteredFAQs = category === 'all' ? faqData : faqData.filter(faq => faq.category === category);
    
    if (searchTerm) {
        filteredFAQs = filteredFAQs.filter(faq => 
            faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    if (filteredFAQs.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#666;">No results found. Try different keywords or contact support.</p>';
        return;
    }
    
    container.innerHTML = filteredFAQs.map(faq => `
        <div class="faq-item">
            <span class="faq-category">${getCategoryName(faq.category)}</span>
            <div class="faq-question">
                <span>${faq.question}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">${faq.answer}</div>
        </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            this.classList.toggle('active');
            const answer = this.nextElementSibling;
            answer.classList.toggle('show');
        });
    });
}

function getCategoryName(category) {
    const names = {
        'orders': 'Orders & Shipping',
        'payment': 'Payment & Refunds',
        'account': 'Account & Security',
        'products': 'Products & Returns'
    };
    return names[category] || category;
}

// Category filter
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentCategory = this.dataset.category;
        renderFAQs(currentCategory);
    });
});

// Search functionality
document.getElementById('helpSearchBtn').addEventListener('click', function() {
    const searchTerm = document.getElementById('helpSearchInput').value;
    renderFAQs(currentCategory, searchTerm);
});

document.getElementById('helpSearchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchTerm = this.value;
        renderFAQs(currentCategory, searchTerm);
    }
});

// Modal
const modal = document.getElementById('contactModal');
const contactBtn = document.querySelector('.contact-btn');
const closeBtn = document.querySelector('.close');

contactBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for contacting us! We will respond within 24 hours.');
    modal.style.display = 'none';
    this.reset();
});

// Initialize
renderFAQs();
