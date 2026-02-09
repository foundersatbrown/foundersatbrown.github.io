// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    document.body.classList.toggle('menu-open');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});

// Close menu when clicking on overlay
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 20; // Small offset for smooth scroll
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll effect to navbar (optional - navbar is now transparent)
// Can be used to add background on scroll if needed
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'transparent';
    }
});

// Letter-by-letter animation for hero titles and subtitle
document.addEventListener('DOMContentLoaded', () => {
    const heroTitles = document.querySelectorAll('.hero-title');
    heroTitles.forEach((title, titleIndex) => {
        const text = title.textContent;
        title.textContent = '';
        
        for (let i = 0; i < text.length; i++) {
            const span = document.createElement('span');
            span.textContent = text[i] === ' ' ? '\u00A0' : text[i]; // Preserve spaces
            span.style.animationDelay = `${(titleIndex * 0.3) + (i * 0.05)}s`;
            title.appendChild(span);
        }
    });

    // Animate subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        // Get the HTML content to preserve <br> tags
        const html = heroSubtitle.innerHTML;
        heroSubtitle.innerHTML = '';
        
        // Calculate delay to start after titles finish
        // Approximate: 2 titles with delays + their letter animations
        const baseDelay = 0.6 + 0.4; // Start sooner after titles
        
        let charIndex = 0;
        const parts = html.split(/(<br\s*\/?>)/gi);
        
        parts.forEach((part, partIndex) => {
            if (part.match(/<br\s*\/?>/gi)) {
                // Add line break
                const br = document.createElement('br');
                heroSubtitle.appendChild(br);
            } else {
                // Process text characters
                for (let i = 0; i < part.length; i++) {
                    const span = document.createElement('span');
                    span.textContent = part[i] === ' ' ? '\u00A0' : part[i];
                    span.style.animationDelay = `${baseDelay + (charIndex * 0.02)}s`; // Faster delay between letters
                    heroSubtitle.appendChild(span);
                    charIndex++;
                }
            }
        });
    }
});

// Animate stats on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe stat items
document.querySelectorAll('.stat-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// Team member cards scroll animation - fade in left to right by row
const teamRowObserverOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const teamRowObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const firstCard = entry.target;
            const rowIndex = parseInt(firstCard.dataset.rowIndex);
            const teamGrid = document.querySelector('.team-grid');
            const allCards = Array.from(teamGrid.querySelectorAll('.team-member-card-link'));
            const cardsPerRow = 3;
            
            // Get all cards in this row
            const rowStart = rowIndex * cardsPerRow;
            const rowCards = allCards.slice(rowStart, rowStart + cardsPerRow);
            
            // Animate cards left to right with 100ms delay between each
            rowCards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('animate-in');
                }, index * 100);
            });
            
            teamRowObserver.unobserve(firstCard);
        }
    });
}, teamRowObserverOptions);

// Initialize team card animations
document.addEventListener('DOMContentLoaded', () => {
    const teamGrid = document.querySelector('.team-grid');
    if (teamGrid) {
        const allCards = teamGrid.querySelectorAll('.team-member-card-link');
        const cardsPerRow = 3;
        
        // Mark each card with its row index and observe first card of each row
        allCards.forEach((card, index) => {
            const rowIndex = Math.floor(index / cardsPerRow);
            card.dataset.rowIndex = rowIndex;
            
            // Observe first card of each row to trigger row animation
            if (index % cardsPerRow === 0) {
                teamRowObserver.observe(card);
            }
        });
    }

    // Placement logos scroll animation - fade in left to right by row
    const placementRowObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const placementRowObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const firstCard = entry.target;
                const rowIndex = parseInt(firstCard.dataset.rowIndex);
                const placementsGrid = document.querySelector('.placements-grid');
                const allCards = Array.from(placementsGrid.querySelectorAll('.placement-logo-card'));
                
                // Calculate cards per row based on window width
                const getCardsPerRow = () => {
                    if (window.innerWidth <= 480) return 2;
                    if (window.innerWidth <= 768) return 2;
                    return 4;
                };
                
                const cardsPerRow = getCardsPerRow();
                
                // Get all cards in this row
                const rowStart = rowIndex * cardsPerRow;
                const rowCards = allCards.slice(rowStart, rowStart + cardsPerRow);
                
                // Animate cards left to right with 100ms delay between each
                rowCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate-in');
                    }, index * 100);
                });
                
                placementRowObserver.unobserve(firstCard);
            }
        });
    }, placementRowObserverOptions);

    // Initialize placement card animations
    const placementsGrid = document.querySelector('.placements-grid');
    if (placementsGrid) {
        const allCards = placementsGrid.querySelectorAll('.placement-logo-card');
        
        // Function to calculate cards per row based on window width
        const getCardsPerRow = () => {
            if (window.innerWidth <= 480) return 2;
            if (window.innerWidth <= 768) return 2;
            return 4;
        };
        
        // Mark each card with its row index and observe first card of each row
        const updatePlacementAnimations = () => {
            const cardsPerRow = getCardsPerRow();
            allCards.forEach((card, index) => {
                const rowIndex = Math.floor(index / cardsPerRow);
                card.dataset.rowIndex = rowIndex;
                
                // Observe first card of each row to trigger row animation
                if (index % cardsPerRow === 0) {
                    placementRowObserver.observe(card);
                }
            });
        };
        
        updatePlacementAnimations();
        
        // Update on window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                allCards.forEach(card => {
                    placementRowObserver.unobserve(card);
                    card.classList.remove('animate-in');
                });
                updatePlacementAnimations();
            }, 250);
        });
    }

    // Incubator feature items scroll animation
    const featureContainerObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const featureContainerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const container = entry.target;
                const allItems = Array.from(container.querySelectorAll('.feature-item'));
                
                // Animate items sequentially left to right with 100ms delay
                allItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate-in');
                    }, index * 100);
                });
                
                featureContainerObserver.unobserve(container);
            }
        });
    }, featureContainerObserverOptions);

    // Initialize incubator feature animations
    const programFeatures = document.querySelector('.program-features');
    if (programFeatures) {
        featureContainerObserver.observe(programFeatures);
    }

    // Workshops items scroll animation
    const workshopContainerObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const workshopContainerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const container = entry.target;
                const allItems = Array.from(container.querySelectorAll('.workshop-item'));
                
                // Animate items sequentially left to right with 100ms delay
                allItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate-in');
                    }, index * 100);
                });
                
                workshopContainerObserver.unobserve(container);
            }
        });
    }, workshopContainerObserverOptions);

    // Initialize workshop item animations
    const workshopsGrid = document.querySelector('.workshops-grid');
    if (workshopsGrid) {
        workshopContainerObserver.observe(workshopsGrid);
    }

    // Landing page differentiator items scroll animation
    const differentiatorObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const differentiatorContainerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const container = entry.target;
                const allItems = Array.from(container.querySelectorAll('.differentiator-item'));
                
                // Animate items sequentially left to right with 100ms delay
                allItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate-in');
                    }, index * 100);
                });
                
                differentiatorContainerObserver.unobserve(container);
            }
        });
    }, differentiatorObserverOptions);

    // Initialize differentiator animations
    const differentiators = document.querySelector('.differentiators');
    if (differentiators) {
        differentiatorContainerObserver.observe(differentiators);
    }

    // Landing page supporter logos scroll animation
    const supporterObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const supporterContainerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const container = entry.target;
                const allLinks = Array.from(container.querySelectorAll('.supporter-logo-link'));
                
                // Animate links sequentially left to right with 100ms delay
                allLinks.forEach((link, index) => {
                    setTimeout(() => {
                        link.classList.add('animate-in');
                    }, index * 100);
                });
                
                supporterContainerObserver.unobserve(container);
            }
        });
    }, supporterObserverOptions);

    // Initialize supporter logo animations
    const supportersLogos = document.querySelector('.supporters-logos');
    if (supportersLogos) {
        supporterContainerObserver.observe(supportersLogos);
    }
});

