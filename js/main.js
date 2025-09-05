// Main JavaScript functionality for Spirit landing page

document.addEventListener('DOMContentLoaded', function() {
    
    // Announcement bar close functionality
    const announcementBar = document.querySelector('.announcement-bar');
    const closeBtn = document.querySelector('.close-announcement');
    
    if (closeBtn && announcementBar) {
        closeBtn.addEventListener('click', function() {
            announcementBar.style.display = 'none';
        });
    }
    
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Feature cards carousel (simple version for desktop)
    const featureCards = document.querySelectorAll('.feature-card');
    let currentCard = 0;
    
    function showFeatureCard(index) {
        featureCards.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
    }
    
    // Auto-rotate feature cards every 5 seconds
    setInterval(() => {
        currentCard = (currentCard + 1) % featureCards.length;
        showFeatureCard(currentCard);
    }, 5000);
    
    // Click handlers for feature cards
    featureCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            currentCard = index;
            showFeatureCard(currentCard);
        });
    });
    
    // Intersection Observer for animations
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
    
    // Observe sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        // Initial state for animation
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        observer.observe(section);
    });
    
    // Header background on scroll
    const header = document.querySelector('.header');
    
    function updateHeaderBackground() {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        }
    }
    
    window.addEventListener('scroll', updateHeaderBackground);
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Integration items hover effect
    const integrationItems = document.querySelectorAll('.integration-item');
    
    integrationItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'all 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Company logo hover effects
    const companyLogos = document.querySelectorAll('.company-logo');
    
    companyLogos.forEach(logo => {
        logo.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            this.style.color = '#ffffff';
            this.style.transition = 'all 0.3s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            this.style.color = '#666666';
        });
    });
    
    // Parallax effect for hero shapes
    const shapes = document.querySelectorAll('.geometric-shape');
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    }
    
    window.addEventListener('scroll', updateParallax);
    
    // Statistics counter animation
    const stats = document.querySelectorAll('.stat-item strong');
    let hasAnimated = false;
    
    function animateStats() {
        if (hasAnimated) return;
        
        const statsSection = document.querySelector('.stats');
        const rect = statsSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            hasAnimated = true;
            
            stats.forEach((stat, index) => {
                const finalValue = stat.textContent;
                let currentValue = 0;
                const increment = index === 0 ? 50000 : index === 1 ? 5 : 0.1;
                const duration = 2000;
                const steps = duration / 16;
                const stepIncrement = increment / steps;
                
                const counter = setInterval(() => {
                    currentValue += stepIncrement;
                    
                    if (index === 0) {
                        stat.textContent = Math.floor(currentValue).toLocaleString() + '+';
                        if (currentValue >= 1000000) {
                            stat.textContent = '1M+';
                            clearInterval(counter);
                        }
                    } else if (index === 1) {
                        stat.textContent = currentValue.toFixed(1) + '%';
                        if (currentValue >= 99.9) {
                            stat.textContent = '99.9%';
                            clearInterval(counter);
                        }
                    } else {
                        stat.textContent = currentValue.toFixed(1) + '/5';
                        if (currentValue >= 4.8) {
                            stat.textContent = '4.8/5';
                            clearInterval(counter);
                        }
                    }
                }, 16);
            });
        }
    }
    
    window.addEventListener('scroll', animateStats);
    
    // Form handling (placeholder for demo requests)
    const ctaButtons = document.querySelectorAll('a[href="#"]:not(.nav-link):not(.footer-legal a)');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.textContent.toLowerCase().includes('demo')) {
                alert('Demo request functionality would be implemented here.');
            } else if (this.textContent.toLowerCase().includes('free') || this.textContent.toLowerCase().includes('download')) {
                alert('Sign-up/download functionality would be implemented here.');
            } else {
                console.log('Button clicked:', this.textContent);
            }
        });
    });
    
    // Lazy loading for feature mockups (simulate loading)
    const mockups = document.querySelectorAll('.mockup-placeholder');
    
    const mockupObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }
        });
    }, observerOptions);
    
    mockups.forEach(mockup => {
        mockup.style.opacity = '0.8';
        mockup.style.transform = 'scale(0.95)';
        mockup.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        mockupObserver.observe(mockup);
    });
    
    // Initialize hero section visibility
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.transform = 'translateY(0)';
    }
    
    console.log('Spirit landing page loaded successfully');
});