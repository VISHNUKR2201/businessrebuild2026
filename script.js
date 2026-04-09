// Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Enforce a minimum display time of 1.5s for a premium feel
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800);
        }, 1500); 
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Hero Load Animations
    const lines = document.querySelectorAll('.hero-title span[class^="line-"]');
    const description = document.querySelector('.hero-description');
    const heroImage = document.querySelector('.hero-image');

    // Staggered reveal for lines
    lines.forEach((line, index) => {
        setTimeout(() => {
            line.classList.add('reveal-up');
        }, 200 * index);
    });

    // Fade in description
    setTimeout(() => {
        if (description) description.classList.add('fade-in-up');
    }, 800);

    // Reveal Hero Image
    setTimeout(() => {
        if (heroImage) heroImage.classList.add('image-reveal');
    }, 400);

    // Intersection Observer for Property Cards
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll, .property-card, .service-item, .welcome-container, .testimonial-card, .faq-section, .service-card, .featured-card, .process-step, .gallery-item, .team-card, .story-image-wrapper, .article-card, .featured-article');
    revealElements.forEach(el => {
        observer.observe(el);
    });


    // Testimonial Carousel Logic
    const track = document.getElementById('carouselTrack');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const pagination = document.getElementById('carouselPagination');
    
    if (track && nextBtn && prevBtn && pagination) {
        const cards = Array.from(track.children);
        let currentIndex = 0;
        let cardsPerView = window.innerWidth > 1024 ? 2 : 1;
        let maxIndex = Math.max(0, cards.length - cardsPerView);

        const createDots = () => {
            pagination.innerHTML = '';
            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === currentIndex) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateCarousel();
                });
                pagination.appendChild(dot);
            }
        };

        const updateCarousel = () => {
            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = parseInt(window.getComputedStyle(track).gap) || 0;
            const offset = currentIndex * (cardWidth + gap);
            track.style.transform = `translateX(-${offset}px)`;
            
            const dots = Array.from(pagination.children);
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });

            prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
            prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
            nextBtn.style.opacity = currentIndex === maxIndex ? '0.3' : '1';
            nextBtn.style.pointerEvents = currentIndex === maxIndex ? 'none' : 'auto';
        };

        nextBtn.addEventListener('click', () => {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        window.addEventListener('resize', () => {
            cardsPerView = window.innerWidth > 1024 ? 2 : 1;
            maxIndex = Math.max(0, cards.length - cardsPerView);
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            createDots();
            updateCarousel();
        });

        createDots();
        updateCarousel();
    }

    // FAQ Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    if (accordionHeaders.length > 0) {
        accordionHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const item = header.parentElement;
                const isActive = item.classList.contains('active');
                
                // Close all other items for a cleaner "single-open" experience
                document.querySelectorAll('.accordion-item').forEach(i => {
                    i.classList.remove('active');
                });
                
                // If it wasn't active, open it now
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // Mobile Menu Toggle Logic — layout-shift-free
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('active');

            // Lock/unlock scroll on <html> — avoids body-width changes that shift fixed elements
            document.documentElement.style.overflow = isOpen ? '' : 'hidden';

            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a nav link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.documentElement.style.overflow = '';
            });
        });
    }

    // Magnetic Effect for Premium Buttons
    if (window.innerWidth > 1024) {
        const magnets = document.querySelectorAll('.read-more, .cta-btn, .view-more-btn, .social-icon');
        
        magnets.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const position = btn.getBoundingClientRect();
                const x = e.clientX - position.left - position.width / 2;
                const y = e.clientY - position.top - position.height / 2;
                
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
                btn.style.transition = 'none';
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
                btn.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
            });
        });
    }
});
