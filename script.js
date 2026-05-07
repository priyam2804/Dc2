// ============================================
// PARTICLE BACKGROUND ANIMATION
// ============================================

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > this.canvas.width) this.x = 0;
        if (this.x < 0) this.x = this.canvas.width;
        if (this.y > this.canvas.height) this.y = 0;
        if (this.y < 0) this.y = this.canvas.height;
    }

    draw(ctx) {
        ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;

        this.resizeCanvas();
        this.initParticles();
        this.animate();

        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let particle of this.particles) {
            particle.update();
            particle.draw(this.ctx);
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize particle system
const particleSystem = new ParticleSystem();

// ============================================
// PROGRESS BAR
// ============================================

function updateProgressBar() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (scrollTop / docHeight) * 100;
    document.querySelector('.progress-bar').style.width = scrolled + '%';
}

window.addEventListener('scroll', updateProgressBar);

// ============================================
// NAVIGATION & SIDEBAR
// ============================================

const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('closeSidebar');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

if (closeSidebar) {
    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });
}

// Close sidebar when clicking on a link
const tocLinks = document.querySelectorAll('.toc-list a');
tocLinks.forEach(link => {
    link.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });
});

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('active');
    }
});

// ============================================
// EXPANDABLE CARDS
// ============================================

function toggleExpand(element) {
    const card = element.closest('.expandable-card');
    const content = card.querySelector('.card-content');
    const icon = element.querySelector('.expand-icon');

    if (content.classList.contains('collapsed')) {
        content.classList.remove('collapsed');
        icon.classList.add('rotated');
    } else {
        content.classList.add('collapsed');
        icon.classList.remove('rotated');
    }
}

// Initialize expandable cards
document.querySelectorAll('.expandable-card').forEach(card => {
    const content = card.querySelector('.card-content');
    if (content) {
        content.classList.add('collapsed');
        const icon = card.querySelector('.expand-icon');
        if (icon) {
            icon.classList.remove('rotated');
        }
    }
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.card, .timeline-card, .formula-card, .revision-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// ACTIVE NAV LINK
// ============================================

function updateActiveNavLink() {
    const sections = document.querySelectorAll('[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// FORMULA RENDERING (MathJax Support)
// ============================================

// Check if MathJax is available, if not, we'll use a simple approach
if (typeof MathJax === 'undefined') {
    // Simple formula display enhancement
    document.querySelectorAll('.formula').forEach(el => {
        const text = el.textContent;
        // Add visual styling to formulas
        el.style.letterSpacing = '0.5px';
    });
}

// ============================================
// HOVER EFFECTS FOR CARDS
// ============================================

document.querySelectorAll('.glass-card, .formula-card, .revision-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ============================================
// LAZY LOADING FOR IMAGES/SVG
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// TABLE OF CONTENTS HIGHLIGHTING
// ============================================

function highlightTOC() {
    const sections = document.querySelectorAll('[id]');
    const tocLinks = document.querySelectorAll('.toc-list a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    tocLinks.forEach(link => {
        link.style.color = 'var(--text-secondary)';
        link.style.background = 'transparent';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
            link.style.background = 'rgba(0, 212, 255, 0.1)';
        }
    });
}

window.addEventListener('scroll', highlightTOC);

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    // Close sidebar with Escape
    if (e.key === 'Escape') {
        sidebar.classList.remove('active');
    }

    // Quick navigation with keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
        if (e.key === '/') {
            e.preventDefault();
            document.querySelector('.search-input')?.focus();
        }
    }
});

// ============================================
// COPY FORMULA TO CLIPBOARD
// ============================================

document.querySelectorAll('.formula').forEach(formula => {
    formula.style.cursor = 'pointer';
    formula.addEventListener('click', function() {
        const text = this.textContent;
        navigator.clipboard.writeText(text).then(() => {
            // Show feedback
            const originalText = this.textContent;
            this.textContent = '✓ Copied!';
            setTimeout(() => {
                this.textContent = originalText;
            }, 2000);
        });
    });
});

// ============================================
// THEME PERSISTENCE
// ============================================

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

initTheme();

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll events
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

// Debounced scroll handler
const debouncedScroll = debounce(() => {
    updateProgressBar();
    updateActiveNavLink();
    highlightTOC();
}, 10);

window.addEventListener('scroll', debouncedScroll, { passive: true });

// ============================================
// ANALYTICS & TRACKING
// ============================================

// Track page views and user interactions
function trackEvent(eventName, eventData = {}) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    console.log(`Event: ${eventName}`, eventData);
}

// Track section views
document.querySelectorAll('[id]').forEach(section => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                trackEvent('section_view', {
                    section_id: entry.target.id,
                    timestamp: new Date().toISOString()
                });
            }
        });
    });
    observer.observe(section);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Get element by ID safely
function getElement(id) {
    return document.getElementById(id);
}

// Add class to element
function addClass(element, className) {
    if (element) element.classList.add(className);
}

// Remove class from element
function removeClass(element, className) {
    if (element) element.classList.remove(className);
}

// Toggle class on element
function toggleClass(element, className) {
    if (element) element.classList.toggle(className);
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('DC Transient Analysis Notes - Loaded Successfully');
    
    // Initialize all interactive features
    initTheme();
    updateProgressBar();
    updateActiveNavLink();
    highlightTOC();

    // Add loading animation
    document.body.style.opacity = '1';
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled Promise Rejection:', event.reason);
});

// ============================================
// EXPORT FUNCTIONALITY
// ============================================

function exportAsJSON() {
    const content = {
        title: 'DC Transient Analysis Notes',
        sections: [],
        exportDate: new Date().toISOString()
    };

    document.querySelectorAll('[id]').forEach(section => {
        content.sections.push({
            id: section.id,
            title: section.querySelector('h2')?.textContent || section.querySelector('h3')?.textContent,
            content: section.textContent
        });
    });

    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'dc-transient-notes.json';
    link.click();
}

// ============================================
// PRINT OPTIMIZATION
// ============================================

window.addEventListener('beforeprint', () => {
    // Expand all collapsed cards before printing
    document.querySelectorAll('.card-content.collapsed').forEach(content => {
        content.classList.remove('collapsed');
    });
});

window.addEventListener('afterprint', () => {
    // Collapse cards again after printing
    document.querySelectorAll('.expandable-card').forEach(card => {
        const content = card.querySelector('.card-content');
        if (content) {
            content.classList.add('collapsed');
        }
    });
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add ARIA labels to interactive elements
document.querySelectorAll('.expandable-card').forEach((card, index) => {
    card.setAttribute('role', 'region');
    card.setAttribute('aria-expanded', 'false');
    card.setAttribute('aria-label', `Expandable section ${index + 1}`);
});

// Handle keyboard navigation for expandable cards
document.querySelectorAll('.expandable-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleExpand(card.querySelector('.card-header'));
        }
    });
});

// ============================================
// MOBILE OPTIMIZATION
// ============================================

// Detect mobile device
const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// Adjust particle count for mobile
if (isMobile() && particleSystem) {
    particleSystem.particleCount = 20;
    particleSystem.initParticles();
}

// ============================================
// DARK MODE TOGGLE (Future Enhancement)
// ============================================

function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// ============================================
// SEARCH FUNCTIONALITY (Future Enhancement)
// ============================================

function searchContent(query) {
    const sections = document.querySelectorAll('[id]');
    const results = [];

    sections.forEach(section => {
        const text = section.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            results.push({
                id: section.id,
                title: section.querySelector('h2')?.textContent || section.querySelector('h3')?.textContent,
                relevance: (text.match(new RegExp(query, 'gi')) || []).length
            });
        }
    });

    return results.sort((a, b) => b.relevance - a.relevance);
}

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================

console.log('%cDC Transient Analysis - Premium Engineering Notes', 'font-size: 20px; color: #00d4ff; font-weight: bold;');
console.log('%cWelcome to the interactive learning platform!', 'font-size: 14px; color: #0099ff;');
console.log('%cFor support, contact: support@dctransients.edu', 'font-size: 12px; color: #b0b8d4;');
