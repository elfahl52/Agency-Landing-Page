// Dark mode toggle functionality
(function() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Toggle theme
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        });
    }

    // Mobile menu toggle
    const toggleBtn = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('show');
        });

        // Close on any link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
            });
        });
    }

    // Soft custom cursor (only desktop)
    const cursor = document.getElementById('cursor');
    if (window.innerWidth > 900 && cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });
        
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });
        
        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
        });
    } else if (cursor) {
        cursor.style.display = 'none';
    }

    // Smooth hover scale on interactive elements
    const buttons = document.querySelectorAll('.btn, .nav-links a, .service-card, .work-item');
    buttons.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (window.innerWidth > 900 && cursor) {
                cursor.style.transform += ' scale(1.8)';
                cursor.style.background = 'var(--accent)';
                cursor.style.opacity = '0.6';
            }
        });
        
        el.addEventListener('mouseleave', () => {
            if (window.innerWidth > 900 && cursor) {
                cursor.style.background = 'rgba(166, 94, 62, 0.5)';
                cursor.style.transform = cursor.style.transform.replace('scale(1.8)', '');
                cursor.style.opacity = '1';
            }
        });
    });
})();

// Intersection observer for fade animations
(function observe() {
    const sections = document.querySelectorAll('.hero, .clients, .services, .work, .about, .testimonials, .blog, .newsletter, .footer');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.15 });
    
    sections.forEach(sec => {
        sec.style.opacity = 0;
        sec.style.transform = 'translateY(20px)';
        sec.style.transition = 'opacity 0.8s ease, transform 0.7s ease';
        observer.observe(sec);
    });
})();