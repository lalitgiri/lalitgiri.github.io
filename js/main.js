// ========================================
// Interactive CV — JavaScript
// ========================================

(function () {
    'use strict';

    /* ---------- Theme toggle (from dropdown) ---------- */
    const themeDropdownBtn = document.getElementById('themeDropdownBtn');
    const html = document.documentElement;
    const storedTheme = localStorage.getItem('cv-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Light mode default: only apply dark if stored or system prefers it
    if (storedTheme === 'dark' || (!storedTheme && systemPrefersDark)) {
        html.setAttribute('data-theme', 'dark');
    }

    function toggleTheme() {
        const isDark = html.getAttribute('data-theme') === 'dark';
        if (isDark) {
            html.removeAttribute('data-theme');
            localStorage.setItem('cv-theme', 'light');
        } else {
            html.setAttribute('data-theme', 'dark');
            localStorage.setItem('cv-theme', 'dark');
        }
    }

    themeDropdownBtn.addEventListener('click', () => {
        toggleTheme();
        // Close dropdown after clicking theme
        const dropdownContent = document.getElementById('dropdownContent');
        if (dropdownContent) dropdownContent.style.display = 'none';
    });

    /* ---------- Navbar scroll effect ---------- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    /* ---------- Mobile burger menu ---------- */
    const burger = document.getElementById('burger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li');
    const lines = burger.querySelectorAll('div');

    function setBurgerLines(open) {
        lines.forEach((line, index) => {
            if (open) {
                if (index === 0) line.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) line.style.opacity = '0';
                if (index === 2) line.style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                line.style.transform = 'none';
                line.style.opacity = '1';
            }
        });
    }

    function toggleMenu() {
        const isOpen = navLinks.classList.toggle('active');
        setBurgerLines(isOpen);
        // Lock body scroll while the mobile menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    burger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking a link
    navItems.forEach((item) => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            setBurgerLines(false);
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) && !burger.contains(e.target)) {
            navLinks.classList.remove('active');
            setBurgerLines(false);
            document.body.style.overflow = '';
        }
    });

    // Close menu on resize (e.g. device rotation)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            setBurgerLines(false);
            document.body.style.overflow = '';
        }
    });

    /* ---------- Dropdown menu ---------- */
    const dropdownBtn = document.getElementById('dropdownBtn');
    const dropdownContent = document.getElementById('dropdownContent');

    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownContent.classList.toggle('open');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdownBtn.contains(e.target) && !dropdownContent.contains(e.target)) {
            dropdownContent.classList.remove('open');
        }
    });

    // Close dropdown when clicking a menu item inside
    dropdownContent.querySelectorAll('.dropdown-item').forEach((item) => {
        item.addEventListener('click', () => {
            dropdownContent.classList.remove('open');
        });
    });

    /* ---------- Smooth scroll for nav links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    /* ---------- Scroll reveal animations ---------- */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    /* ---------- Active nav link on scroll ---------- */
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 100;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < bottom) {
                document.querySelectorAll('.nav-links a').forEach((link) => {
                    link.classList.remove('active');
                });
                const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    });

    /* ---------- Year in footer ---------- */
    document.getElementById('year').textContent = new Date().getFullYear();

    /* ---------- Download CV (professional CV print view) ---------- */
    window.downloadCV = function () {
        const cvWindow = window.open('cv-print.html', '_blank', 'width=800,height=1000');
        if (cvWindow) {
            cvWindow.onload = () => {
                cvWindow.print();
                cvWindow.onafterprint = () => cvWindow.close();
            };
        } else {
            // Fallback if popup is blocked
            window.location.href = 'cv-print.html';
        }
    };
})();
