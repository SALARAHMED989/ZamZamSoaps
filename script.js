document.addEventListener('DOMContentLoaded', () => {
    
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('bx-menu');
            icon.classList.add('bx-x');
        } else {
            icon.classList.remove('bx-x');
            icon.classList.add('bx-menu');
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.querySelector('i').classList.remove('bx-x');
            menuBtn.querySelector('i').classList.add('bx-menu');
        });
    });

    // Scroll Reveal Animation Setup
    const setupReveal = () => {
        const elements = document.querySelectorAll('.fade-in-up, .fade-in-delayed, .slide-in-right, .block-reveal, .product-card');
        
        elements.forEach(el => {
            el.classList.add('reveal');
        });
    }

    setupReveal();

    // Intersection Observer for scroll animations
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            
            // Staggered delay for product cards
            if(entry.target.classList.contains('product-card')) {
                let index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                entry.target.style.transitionDelay = `${index * 0.1}s`;
            }
            
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealOnScroll.observe(el);
    });

    // Simple interaction for buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = btn.innerHTML;
            btn.innerHTML = "<i class='bx bx-check'></i> Added";
            btn.style.backgroundColor = "var(--success)";
            btn.style.color = "white";
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = "white";
                btn.style.color = "var(--text-primary)";
            }, 2000);
        });
    });

});
