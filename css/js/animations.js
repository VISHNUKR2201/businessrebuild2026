// Enhanced animations for real estate website

// Initialize all animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initHoverEffects();
    initLoadingAnimations();
    initFormAnimations();
    initCounterAnimations();
});

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Add specific animation classes based on data attributes
                const animationType = entry.target.dataset.animation;
                if (animationType) {
                    entry.target.classList.add(animationType);
                }
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-reveal class
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// Hover Effects
function initHoverEffects() {
    // Property card hover effects
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(99, 102, 241, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Service card hover effects
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.color = 'var(--primary-color)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
                icon.style.color = '';
            }
        });
    });
}

// Loading Animations
function initLoadingAnimations() {
    // Logo animation
    const logo = document.querySelector('.hero-logo');
    if (logo) {
        logo.style.animation = 'fadeInDown 1s ease, float 3s ease-in-out 1s infinite';
    }

    // Text typing animation
    const animatedTexts = document.querySelectorAll('.animated-text');
    animatedTexts.forEach((text, index) => {
        text.style.animationDelay = `${index * 0.3}s`;
    });

    // Background gradient animation
    const animatedBg = document.querySelector('.animated-bg');
    if (animatedBg) {
        animatedBg.style.animation = 'gradientShift 15s ease infinite';
    }
}

// Form Animations
function initFormAnimations() {
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    formInputs.forEach(input => {
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });

        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });

    // Auth form switching
    const switchLinks = document.querySelectorAll('.switch-link');
    switchLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetForm = this.dataset.target;
            
            // Hide all forms
            document.querySelectorAll('.auth-form').forEach(form => {
                form.classList.remove('active');
            });
            
            // Show target form
            document.getElementById(targetForm).classList.add('active');
            
            // Add transition effect
            document.querySelector('.auth-forms').style.opacity = '0';
            setTimeout(() => {
                document.querySelector('.auth-forms').style.opacity = '1';
            }, 300);
        });
    });
}

// Counter Animations for Stats
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-item h3');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    counter.textContent = Math.floor(current).toLocaleString();
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Parallax Scrolling Effect
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Image Lazy Loading with Animation
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.classList.add('fade-in');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Smooth Page Transitions
function initPageTransitions() {
    // Add loading animation between page transitions
    const links = document.querySelectorAll('a[href]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.href && !this.target && !this.hasAttribute('download')) {
                const href = this.getAttribute('href');
                
                // Only apply to internal links
                if (href.startsWith('/') || href.includes(window.location.hostname)) {
                    e.preventDefault();
                    
                    // Add loading overlay
                    const overlay = document.createElement('div');
                    overlay.className = 'page-transition-overlay';
                    overlay.innerHTML = `
                        <div class="loading-spinner"></div>
                        <p>Loading...</p>
                    `;
                    document.body.appendChild(overlay);
                    
                    // Navigate after short delay for animation
                    setTimeout(() => {
                        window.location.href = href;
                    }, 500);
                }
            }
        });
    });
}

// Initialize all animations
initParallax();
initLazyLoading();
initPageTransitions();

// Add CSS for page transitions
const style = document.createElement('style');
style.textContent = `
    .page-transition-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--dark-bg);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        color: var(--text-primary);
    }
    
    .fade-in {
        animation: fadeIn 0.5s ease-in;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .form-group.focused label {
        transform: translateY(-25px);
        font-size: 0.8rem;
        color: var(--primary-color);
    }
    
    .form-group {
        position: relative;
        margin-bottom: 1.5rem;
    }
    
    .form-group label {
        position: absolute;
        top: 50%;
        left: 2.5rem;
        transform: translateY(-50%);
        transition: all 0.3s ease;
        pointer-events: none;
        color: var(--text-secondary);
    }
    
    .form-group input {
        padding-left: 2.5rem;
    }
    
    .input-icon {
        position: absolute;
        left: 0.75rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-secondary);
        transition: color 0.3s ease;
    }
    
    .form-group.focused .input-icon {
        color: var(--primary-color);
    }
`;
document.head.appendChild(style);