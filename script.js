document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // --- Form Submission Prevention ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app we'd send data to server
            alert("Thank you for your message! We'll get back to you with sweet news shortly.");
            contactForm.reset();
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
            navbar.style.padding = "5px 0";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.padding = "0";
        }
    });

    // --- Chatbot Widget Toggle ---
    const chatbotWidget = document.getElementById('chatbot-widget');
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotIframe = document.getElementById('chatbot-iframe');

    if (chatbotToggle && chatbotWidget) {
        // Lazy-load iframe: remove src initially and set on first open
        const iframeSrc = chatbotIframe.getAttribute('src');
        let iframeLoaded = false;

        function toggleChatbot() {
            chatbotWidget.classList.toggle('active');

            // Lazy load the iframe on first open
            if (!iframeLoaded && chatbotWidget.classList.contains('active')) {
                chatbotIframe.setAttribute('src', iframeSrc);
                iframeLoaded = true;
            }
        }

        chatbotToggle.addEventListener('click', toggleChatbot);

        if (chatbotClose) {
            chatbotClose.addEventListener('click', () => {
                chatbotWidget.classList.remove('active');
            });
        }

        // Close chatbot when pressing Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && chatbotWidget.classList.contains('active')) {
                chatbotWidget.classList.remove('active');
            }
        });
    }
});
