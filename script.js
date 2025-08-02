  // Simple JavaScript for interactivity
        document.addEventListener('DOMContentLoaded', function() {
            // Add to cart functionality
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            let cartCount = 3;

            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    cartCount++;
                    document.querySelector('.cart-count').textContent = cartCount;
                    
                    // Simple animation
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                });
            });

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Search functionality
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        alert('Search functionality would be implemented here for: ' + this.value);
                    }
                });
            }

            // Newsletter subscription
            const newsletterForm = document.querySelector('.newsletter');
            if (newsletterForm) {
                const input = newsletterForm.querySelector('input');
                const button = newsletterForm.querySelector('button');
                
                button.addEventListener('click', function() {
                    if (input.value) {
                        alert('Thank you for subscribing with: ' + input.value);
                        input.value = '';
                    }
                });
            }

            // Add fade-in animation on scroll
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up');
                    }
                });
            }, observerOptions);

            // Observe product cards and category cards
            document.querySelectorAll('.product-card, .category-card').forEach(card => {
                observer.observe(card);
            });
        });