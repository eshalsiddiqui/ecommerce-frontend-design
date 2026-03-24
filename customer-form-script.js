// Header Icons Functionality
document.addEventListener('DOMContentLoaded', function() {
    const headerIcons = document.querySelectorAll('.header-icons i');
    
    headerIcons.forEach((icon, index) => {
        icon.addEventListener('click', function() {
            switch(index) {
                case 0: // User icon
                    window.location.href = 'customer-form.html';
                    break;
                case 1: // Messages
                    alert('Messages feature coming soon!');
                    break;
                case 2: // Notifications
                    alert('No new notifications');
                    break;
                case 3: // Cart
                    window.location.href = 'customer-form.html';
                    break;
            }
        });
    });
    
    // Form handling
    const form = document.getElementById('customerForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            // Save to localStorage
            localStorage.setItem('customerDetails', JSON.stringify(data));
            
            // Show success and redirect
            alert('Customer details saved successfully!');
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1000);
        });
        
        // Load saved data
        const savedData = localStorage.getItem('customerDetails');
        if (savedData) {
            const data = JSON.parse(savedData);
            
            Object.keys(data).forEach(key => {
                const field = document.getElementById(key);
                if (field) {
                    field.value = data[key];
                }
            });
        }
    }
});