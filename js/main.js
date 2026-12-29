// ========================================
// Interactive CV — JavaScript
// ========================================

(function () {
    'use strict';

    /* ---------- Theme toggle (from dropdown) ---------- */
    const themeDropdownBtn = document.getElementById('themeDropdownBtn');
    const dropdownBtn = document.getElementById('dropdownBtn');
    const dropdownContent = document.getElementById('dropdownContent');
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
        dropdownContent.classList.remove('open');
        dropdownBtn.setAttribute('aria-expanded', 'false');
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
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        // Keep the mobile panels mutually exclusive and lock body scroll while open.
        if (isOpen) {
            dropdownContent.classList.remove('open');
            dropdownBtn.setAttribute('aria-expanded', 'false');
        }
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
            burger.setAttribute('aria-expanded', 'false');
            burger.setAttribute('aria-label', 'Open navigation menu');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) && !burger.contains(e.target)) {
            navLinks.classList.remove('active');
            setBurgerLines(false);
            burger.setAttribute('aria-expanded', 'false');
            burger.setAttribute('aria-label', 'Open navigation menu');
            document.body.style.overflow = '';
        }
    });

    // Close menu on resize (e.g. device rotation)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            setBurgerLines(false);
            burger.setAttribute('aria-expanded', 'false');
            burger.setAttribute('aria-label', 'Open navigation menu');
            document.body.style.overflow = '';
        }
    });

    /* ---------- Dropdown menu ---------- */
    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdownContent.classList.toggle('open');
        dropdownBtn.setAttribute('aria-expanded', String(isOpen));
        if (isOpen && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            setBurgerLines(false);
            burger.setAttribute('aria-expanded', 'false');
            burger.setAttribute('aria-label', 'Open navigation menu');
            document.body.style.overflow = '';
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdownBtn.contains(e.target) && !dropdownContent.contains(e.target)) {
            dropdownContent.classList.remove('open');
            dropdownBtn.setAttribute('aria-expanded', 'false');
        }
    });

    // Close dropdown when clicking a menu item inside
    dropdownContent.querySelectorAll('.dropdown-item').forEach((item) => {
        item.addEventListener('click', () => {
            dropdownContent.classList.remove('open');
            dropdownBtn.setAttribute('aria-expanded', 'false');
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
                const directLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                const navId = directLink ? id : section.closest('.credentials')?.id;
                const activeLink = navId ? document.querySelector(`.nav-links a[href="#${navId}"]`) : null;
                if (activeLink) activeLink.classList.add('active');
            }
        });
    });

    /* ---------- Year in footer ---------- */
    document.getElementById('year').textContent = new Date().getFullYear();

    /* ---------- Download CV as PDF ---------- */
    const cvPdfScript = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    let cvPdfInProgress = false;

    function loadScript(src, targetDocument) {
        return new Promise((resolve, reject) => {
            const script = targetDocument.createElement('script');
            const timeoutId = window.setTimeout(() => {
                script.remove();
                reject(new Error('PDF generator loading timed out'));
            }, 15000);

            script.src = src;
            script.onload = () => {
                window.clearTimeout(timeoutId);
                resolve();
            };
            script.onerror = () => {
                window.clearTimeout(timeoutId);
                reject(new Error('PDF generator could not load from cdnjs. Check the network or content security policy.'));
            };
            targetDocument.head.appendChild(script);
        });
    }

    let cvDownloadStatusTimer;

    function updateCVDownloadStatus(message, state) {
        const status = document.getElementById('cvDownloadStatus');
        const statusText = document.getElementById('cvDownloadStatusText');
        if (!status || !statusText) return;

        window.clearTimeout(cvDownloadStatusTimer);
        statusText.textContent = message;
        status.hidden = false;
        status.classList.toggle('is-error', state === 'error');
        status.classList.toggle('is-success', state === 'success');

        const spinner = status.querySelector('.cv-download-spinner');
        if (spinner) spinner.hidden = state !== 'loading';

        if (state !== 'loading') {
            cvDownloadStatusTimer = window.setTimeout(() => {
                status.hidden = true;
            }, state === 'error' ? 10000 : 3500);
        }
    }

    async function loadCVPreviewFrame() {
        const previewUrl = new URL('cv-print.html', document.baseURI);
        const response = await fetch(previewUrl);
        if (!response.ok) throw new Error(`CV preview request failed (${response.status})`);
        const previewMarkup = await response.text();

        return new Promise((resolve, reject) => {
            const frame = document.createElement('iframe');
            let timeoutId;
            let settled = false;

            frame.title = 'CV PDF renderer';
            frame.tabIndex = -1;
            frame.setAttribute('aria-hidden', 'true');
            frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0;pointer-events:none;';

            const fail = (message) => {
                if (settled) return;
                settled = true;
                window.clearTimeout(timeoutId);
                frame.remove();
                reject(new Error(message));
            };

            const handleLoad = () => {
                if (!frame.contentDocument?.querySelector('.cv-container')) return;
                settled = true;
                window.clearTimeout(timeoutId);
                frame.removeEventListener('load', handleLoad);
                resolve(frame);
            };

            frame.addEventListener('load', handleLoad);
            frame.addEventListener('error', () => fail('CV preview could not be loaded'));
            timeoutId = window.setTimeout(() => fail('CV preview loading timed out'), 12000);
            frame.srcdoc = previewMarkup;
            document.body.appendChild(frame);
        });
    }

    window.downloadCV = async function () {
        if (cvPdfInProgress) return;
        if (window.location.protocol === 'file:') {
            updateCVDownloadStatus('PDF download requires HTTP/HTTPS. Open the site through localhost or GitHub Pages.', 'error');
            return;
        }

        cvPdfInProgress = true;
        updateCVDownloadStatus('Preparing your CV PDF…', 'loading');

        const downloadButtons = document.querySelectorAll('[data-download-cv]');
        downloadButtons.forEach((button) => {
            button.disabled = true;
            button.setAttribute('aria-busy', 'true');
        });

        let frame;
        try {
            frame = await loadCVPreviewFrame();
            const cvDocument = frame.contentDocument;
            const cvWindow = frame.contentWindow;
            const cvContainer = cvDocument?.querySelector('.cv-container');
            if (!cvDocument || !cvWindow || !cvContainer) {
                throw new Error('CV preview content could not be found');
            }

            updateCVDownloadStatus('Generating your PDF…', 'loading');

            if (typeof cvWindow.html2pdf !== 'function') {
                await loadScript(cvPdfScript, cvDocument);
            }
            if (typeof cvWindow.html2pdf !== 'function') {
                throw new Error('PDF generator loaded without exposing its API');
            }
            if (cvDocument.fonts?.ready) {
                await cvDocument.fonts.ready;
            }

            const contentHeight = Math.max(
                cvDocument.documentElement.scrollHeight,
                cvDocument.body.scrollHeight,
                cvContainer.scrollHeight
            );
            frame.style.height = `${contentHeight}px`;

            const options = {
                // A scalar avoids cross-realm array validation in the iframe's jsPDF instance.
                margin: 10,
                filename: 'Lalit_Giri_CV.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, logging: false, letterRendering: true, useCORS: true },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            await cvWindow.html2pdf().set(options).from(cvContainer).save();
            updateCVDownloadStatus('Your PDF download has started.', 'success');
        } catch (err) {
            console.error('PDF generation failed:', err);
            const reason = err && err.message ? err.message : String(err);
            updateCVDownloadStatus(`PDF download failed: ${reason}`, 'error');
        } finally {
            if (frame) frame.remove();
            downloadButtons.forEach((button) => {
                button.disabled = false;
                button.removeAttribute('aria-busy');
            });
            cvPdfInProgress = false;
        }
    };
})();
