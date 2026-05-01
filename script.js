// KAIZEN Coffee - Main JavaScript
// Handles all interactive elements and UI functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('KAIZEN Coffee - Application Loaded');

    // ============================================
    // NAVIGATION & MENU
    // ============================================

    // Mobile menu toggle
    const menuIcon = document.querySelector('[data-icon="menu"]');
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            console.log('Menu toggled');
            toggleMobileMenu();
        });
    }

    // Shopping bag interaction
    const shoppingBag = document.querySelector('[data-icon="shopping_bag"]');
    if (shoppingBag) {
        shoppingBag.addEventListener('click', function() {
            console.log('Shopping bag clicked');
            openShoppingCart();
        });
    }

    // Navigation links - smooth scroll
    document.querySelectorAll('nav a[href="#"], nav a[href=""]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') {
                e.preventDefault();
                console.log('Navigation link clicked (placeholder):', this.textContent);
                // Could add actual navigation logic here
            }
        });
    });

    // ============================================
    // HERO SECTION
    // ============================================

    const discoverButton = document.querySelector('button');
    if (discoverButton && discoverButton.textContent.includes('Discover')) {
        discoverButton.addEventListener('click', function() {
            console.log('Discover the Ritual clicked');
            scrollToSection('signature-creations');
        });
    }

    // ============================================
    // PRODUCT CARDS
    // ============================================

    // Add click handlers to product cards for potential quick-view
    document.querySelectorAll('.group.cursor-pointer').forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('h3')?.textContent || 'Product';
            console.log('Product card clicked:', productName);
            // Could open product detail modal here
        });
    });

    // ============================================
    // CTA BUTTONS
    // ============================================

    // "Taste the Tradition" button
    const ctaButtons = document.querySelectorAll('button');
    ctaButtons.forEach(btn => {
        if (btn.textContent.includes('Taste')) {
            btn.addEventListener('click', function() {
                console.log('Taste the Tradition clicked');
                showMatchaDetails();
            });
        }
    });

    // ============================================
    // ICON BUTTONS (Footer)
    // ============================================

    const emailIcon = document.querySelector('[data-icon="alternate_email"]');
    if (emailIcon) {
        emailIcon.addEventListener('click', function() {
            console.log('Email icon clicked');
            window.location.href = 'mailto:hello@kaizen.coffee';
        });
    }

    const locationIcon = document.querySelector('[data-icon="location_on"]');
    if (locationIcon) {
        locationIcon.addEventListener('click', function() {
            console.log('Location icon clicked');
            // Could open map modal or navigate to locations page
            alert('Visit us at: 123 Coffee Lane, Espresso City, EC 12345');
        });
    }

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function toggleMobileMenu() {
        // Create or toggle mobile menu overlay
        let mobileMenu = document.querySelector('.mobile-menu-overlay');
        if (!mobileMenu) {
            mobileMenu = document.createElement('div');
            mobileMenu.className = 'mobile-menu-overlay';
            mobileMenu.style.cssText = `
                position: fixed;
                top: 96px;
                left: 0;
                right: 0;
                background: rgba(255, 255, 255, 0.98);
                backdrop-filter: blur(8px);
                padding: 2rem;
                transform: translateY(-100%);
                opacity: 0;
                transition: all 0.3s ease;
                z-index: 40;
                border-bottom: 1px solid rgba(0,0,0,0.1);
            `;
            mobileMenu.innerHTML = `
                <div class="flex flex-col gap-6 text-center">
                    <a href="#" class="text-2xl font-serif tracking-widest hover:opacity-60 transition-opacity">Menu</a>
                    <a href="#" class="text-2xl font-serif tracking-widest hover:opacity-60 transition-opacity">Story</a>
                    <a href="#" class="text-2xl font-serif tracking-widest hover:opacity-60 transition-opacity">Journal</a>
                    <a href="#" class="text-2xl font-serif tracking-widest hover:opacity-60 transition-opacity">Locations</a>
                </div>
            `;
            document.body.appendChild(mobileMenu);

            // Trigger animation
            setTimeout(() => {
                mobileMenu.style.transform = 'translateY(0)';
                mobileMenu.style.opacity = '1';
            }, 10);
        } else {
            const isVisible = mobileMenu.style.transform === 'translateY(0)';
            if (isVisible) {
                mobileMenu.style.transform = 'translateY(-100%)';
                mobileMenu.style.opacity = '0';
            } else {
                mobileMenu.style.transform = 'translateY(0)';
                mobileMenu.style.opacity = '1';
            }
        }
    }

    function openShoppingCart() {
        // Placeholder for shopping cart functionality
        console.log('Opening shopping cart...');
        // In a real app, this would open a cart modal or navigate to cart page
        alert('Shopping cart will be available soon!');
    }

    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId) ||
                       document.querySelector('section');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function showMatchaDetails() {
        // Could open a modal with matcha product details
        console.log('Showing matcha details...');
        scrollToSection('seasonal-feature');
    }

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================

    // Add fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe product cards for animation
    document.querySelectorAll('.group').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ============================================
    // DARK MODE TOGGLE (Optional Enhancement)
    // ============================================

    // Check for saved dark mode preference
    const savedTheme = localStorage.getItem('kaizen-theme');
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
    }

    // Could add a theme toggle button in the future
    console.log('Theme:', savedTheme || 'system default');
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', function(e) {
    console.error('KAIZEN App Error:', e.message);
    // In production, you might want to log this to a service
});
