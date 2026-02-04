/**
 * LUXE Fashion - E-commerce Website JavaScript
 * Interactive features and functionality
 */

// ============================================
// STATE MANAGEMENT
// ============================================
const state = {
    cart: {
        items: [],
        count: 0
    },
    currentSlide: 0,
    autoplayInterval: null
};

// ============================================
// DOM ELEMENTS
// ============================================
const elements = {
    header: document.getElementById('header'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    navMenu: document.getElementById('navMenu'),
    searchBtn: document.getElementById('searchBtn'),
    searchBox: document.getElementById('searchBox'),
    cartBadge: document.getElementById('cartBadge'),
    heroSlides: document.querySelectorAll('.hero-slide'),
    heroPrev: document.getElementById('heroPrev'),
    heroNext: document.getElementById('heroNext'),
    indicators: document.querySelectorAll('.indicator'),
    countdown: document.getElementById('countdown'),
    newsletterForm: document.getElementById('newsletterForm'),
    addToCartBtns: document.querySelectorAll('.btn-add-cart'),
    quickViewBtns: document.querySelectorAll('.quick-view'),
    wishlistBtns: document.querySelectorAll('.add-wishlist'),
    modal: document.getElementById('quickViewModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    toast: document.getElementById('toast')
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Show toast notification
 */
function showToast(message, duration = 3000) {
    const toast = elements.toast;
    const messageElement = toast.querySelector('.toast-message');
    
    messageElement.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

/**
 * Save state to localStorage
 */
function saveState() {
    try {
        localStorage.setItem('luxe-cart', JSON.stringify(state.cart));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

/**
 * Load state from localStorage
 */
function loadState() {
    try {
        const savedCart = localStorage.getItem('luxe-cart');
        if (savedCart) {
            state.cart = JSON.parse(savedCart);
            updateCartBadge();
        }
    } catch (e) {
        console.error('Error loading from localStorage:', e);
    }
}

// ============================================
// HEADER & NAVIGATION
// ============================================

/**
 * Handle scroll effects on header
 */
function handleScroll() {
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        elements.header.classList.add('scrolled');
    } else {
        elements.header.classList.remove('scrolled');
    }
}

/**
 * Toggle mobile menu
 */
function toggleMobileMenu() {
    elements.mobileMenuToggle.classList.toggle('active');
    elements.navMenu.classList.toggle('active');
    document.body.style.overflow = elements.navMenu.classList.contains('active') ? 'hidden' : '';
}

/**
 * Close mobile menu when clicking on a link
 */
function closeMobileMenu() {
    elements.mobileMenuToggle.classList.remove('active');
    elements.navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

/**
 * Toggle search box
 */
function toggleSearchBox() {
    elements.searchBox.classList.toggle('active');
}

/**
 * Close search box when clicking outside
 */
function handleClickOutside(event) {
    if (!elements.searchBox.contains(event.target) && 
        !elements.searchBtn.contains(event.target) &&
        elements.searchBox.classList.contains('active')) {
        elements.searchBox.classList.remove('active');
    }
}

// ============================================
// HERO SLIDER
// ============================================

/**
 * Show specific slide
 */
function showSlide(index) {
    // Wrap around
    if (index >= elements.heroSlides.length) {
        state.currentSlide = 0;
    } else if (index < 0) {
        state.currentSlide = elements.heroSlides.length - 1;
    } else {
        state.currentSlide = index;
    }
    
    // Update slides
    elements.heroSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === state.currentSlide);
    });
    
    // Update indicators
    elements.indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === state.currentSlide);
    });
}

/**
 * Next slide
 */
function nextSlide() {
    showSlide(state.currentSlide + 1);
}

/**
 * Previous slide
 */
function prevSlide() {
    showSlide(state.currentSlide - 1);
}

/**
 * Start autoplay
 */
function startAutoplay() {
    stopAutoplay(); // Clear any existing interval
    state.autoplayInterval = setInterval(nextSlide, 5000);
}

/**
 * Stop autoplay
 */
function stopAutoplay() {
    if (state.autoplayInterval) {
        clearInterval(state.autoplayInterval);
        state.autoplayInterval = null;
    }
}

/**
 * Initialize slider
 */
function initSlider() {
    // Hero controls
    if (elements.heroPrev) {
        elements.heroPrev.addEventListener('click', () => {
            prevSlide();
            stopAutoplay();
            startAutoplay();
        });
    }
    
    if (elements.heroNext) {
        elements.heroNext.addEventListener('click', () => {
            nextSlide();
            stopAutoplay();
            startAutoplay();
        });
    }
    
    // Indicators
    elements.indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            stopAutoplay();
            startAutoplay();
        });
    });
    
    // Start autoplay
    startAutoplay();
    
    // Pause on hover
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopAutoplay);
        heroSection.addEventListener('mouseleave', startAutoplay);
    }
}

// ============================================
// COUNTDOWN TIMER
// ============================================

/**
 * Update countdown timer
 */
function updateCountdown() {
    // Set target date (24 hours from now)
    const now = new Date().getTime();
    const targetDate = now + (24 * 60 * 60 * 1000);
    
    function update() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            // Countdown finished
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    update();
    setInterval(update, 1000);
}

// ============================================
// CART FUNCTIONALITY
// ============================================

/**
 * Update cart badge
 */
function updateCartBadge() {
    if (elements.cartBadge) {
        elements.cartBadge.textContent = state.cart.count;
        
        // Add animation
        elements.cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            elements.cartBadge.style.transform = 'scale(1)';
        }, 200);
    }
}

/**
 * Add item to cart
 */
function addToCart(productId) {
    // Find if item already exists
    const existingItem = state.cart.items.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.items.push({
            id: productId,
            quantity: 1
        });
    }
    
    state.cart.count += 1;
    updateCartBadge();
    saveState();
    showToast('Product added to cart!');
}

/**
 * Initialize add to cart buttons
 */
function initAddToCart() {
    elements.addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = btn.getAttribute('data-product-id');
            addToCart(productId);
            
            // Add button animation
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// ============================================
// WISHLIST FUNCTIONALITY
// ============================================

/**
 * Toggle wishlist
 */
function toggleWishlist(btn) {
    const icon = btn.querySelector('i');
    const isFavorited = icon.classList.contains('fas');
    
    if (isFavorited) {
        icon.classList.remove('fas');
        icon.classList.add('far');
        showToast('Removed from wishlist');
    } else {
        icon.classList.remove('far');
        icon.classList.add('fas');
        showToast('Added to wishlist');
    }
    
    // Add animation
    btn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
}

/**
 * Initialize wishlist buttons
 */
function initWishlist() {
    elements.wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleWishlist(btn);
        });
    });
}

// ============================================
// QUICK VIEW MODAL
// ============================================

/**
 * Open quick view modal
 */
function openQuickView(productId) {
    elements.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Here you would typically fetch product details
    // For demo purposes, we're using the existing placeholder
}

/**
 * Close quick view modal
 */
function closeQuickView() {
    elements.modal.classList.remove('active');
    document.body.style.overflow = '';
}

/**
 * Initialize quick view
 */
function initQuickView() {
    // Quick view buttons
    elements.quickViewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = btn.getAttribute('data-product');
            openQuickView(productId);
        });
    });
    
    // Modal close button
    if (elements.modalClose) {
        elements.modalClose.addEventListener('click', closeQuickView);
    }
    
    // Modal overlay
    if (elements.modalOverlay) {
        elements.modalOverlay.addEventListener('click', closeQuickView);
    }
    
    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.modal.classList.contains('active')) {
            closeQuickView();
        }
    });
    
    // Size selection
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Color selection
    const colorBtns = document.querySelectorAll('.color-btn');
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// ============================================
// NEWSLETTER FORM
// ============================================

/**
 * Handle newsletter subscription
 */
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput.value.trim();
    
    if (!email) {
        showToast('Please enter your email address');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address');
        return;
    }
    
    // Simulate API call
    showToast('Thank you for subscribing! Check your email for your 10% discount code.');
    emailInput.value = '';
    
    // In a real application, you would send this to your backend
    console.log('Newsletter subscription:', email);
}

/**
 * Initialize newsletter form
 */
function initNewsletter() {
    if (elements.newsletterForm) {
        elements.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
}

// ============================================
// SMOOTH SCROLLING
// ============================================

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or modal trigger
            if (href === '#' || href.includes('modal')) {
                return;
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerHeight = elements.header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// ============================================
// INTERSECTION OBSERVER (Animation on Scroll)
// ============================================

/**
 * Initialize intersection observer for scroll animations
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToAnimate = document.querySelectorAll('.product-card, .offer-card, .section-header');
    elementsToAnimate.forEach(el => observer.observe(el));
}

// ============================================
// LAZY LOADING IMAGES
// ============================================

/**
 * Initialize lazy loading for images
 */
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img.lazy');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// ============================================
// PRODUCT FILTERS (Future Enhancement)
// ============================================

/**
 * Filter products by category, price, etc.
 * This can be expanded based on requirements
 */
function filterProducts(criteria) {
    // Implementation for product filtering
    console.log('Filtering products:', criteria);
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize all functionality when DOM is ready
 */
function init() {
    // Load saved state
    loadState();
    
    // Header & Navigation
    window.addEventListener('scroll', debounce(handleScroll, 10));
    
    if (elements.mobileMenuToggle) {
        elements.mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu on nav link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    if (elements.searchBtn) {
        elements.searchBtn.addEventListener('click', toggleSearchBox);
    }
    
    document.addEventListener('click', handleClickOutside);
    
    // Hero Slider
    initSlider();
    
    // Countdown Timer
    if (elements.countdown) {
        updateCountdown();
    }
    
    // Cart
    initAddToCart();
    
    // Wishlist
    initWishlist();
    
    // Quick View Modal
    initQuickView();
    
    // Newsletter
    initNewsletter();
    
    // Smooth Scrolling
    initSmoothScroll();
    
    // Scroll Animations
    initScrollAnimations();
    
    // Lazy Loading
    initLazyLoading();
    
    console.log('LUXE Fashion website initialized successfully!');
}

// ============================================
// EVENT LISTENERS
// ============================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Handle page visibility (pause/resume autoplay)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        stopAutoplay();
    } else {
        startAutoplay();
    }
});

// Handle window resize
window.addEventListener('resize', debounce(() => {
    // Close mobile menu if window is resized to desktop
    if (window.innerWidth > 768 && elements.navMenu.classList.contains('active')) {
        closeMobileMenu();
    }
}, 250));

// ============================================
// EXPORT FOR TESTING (Optional)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        addToCart,
        toggleWishlist,
        showToast,
        nextSlide,
        prevSlide
    };
}