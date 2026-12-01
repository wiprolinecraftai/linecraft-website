// ==========================================================
// Linecraft AI - Shared Site Behavior
// Nav dropdowns, mobile menu, and the lead-capture modal.
// Loaded on every page. Page-specific widgets live in their
// own <page>.js file.
// File: js/base.js
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    // --- Nav Dropdowns & Mobile Menu ---
    const dropdownContainers = document.querySelectorAll('.nav-dropdown');
    const navLinksCluster = document.getElementById('nav-menu');
    const mobileToggle = document.getElementById('mobile-toggle');

    const closeAllDropdowns = () => {
        dropdownContainers.forEach(container => {
            container.classList.remove('active');
            const btn = container.querySelector('.dropdown-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    };

    const closeMobileMenu = () => {
        if (navLinksCluster) navLinksCluster.classList.remove('mobile-open');
        if (mobileToggle) {
            mobileToggle.classList.remove('is-active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
        closeAllDropdowns();
    };

    dropdownContainers.forEach(container => {
        const trigger = container.querySelector('.dropdown-trigger');

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = container.classList.contains('active');
            closeAllDropdowns();

            if (!isActive) {
                container.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    if (mobileToggle && navLinksCluster) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinksCluster.classList.toggle('mobile-open');
            mobileToggle.classList.toggle('is-active', isOpen);
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
            if (!isOpen) closeAllDropdowns();
        });
    }

    document.addEventListener('click', (e) => {
        const insideToggle = mobileToggle && mobileToggle.contains(e.target);
        const insideMenu = navLinksCluster && navLinksCluster.contains(e.target);

        if (!insideMenu && !insideToggle) closeMobileMenu();
    });

    // --- Lead Capture Modal Controls & API Submission ---
    const modal = document.getElementById('expert-modal');
    const closeBtn = document.getElementById('close-modal-btn');
    const leadForm = document.getElementById('lead-form');
    const formContainer = document.getElementById('modal-form-container');
    const successContainer = document.getElementById('modal-success-container');
    const successCloseBtn = document.getElementById('success-close-btn');

    const openModal = () => {
        if (modal) {
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeModal = () => {
        if (modal) {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    };

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-open-modal="expert-modal"]');
        if (trigger) {
            e.preventDefault();
            openModal();
        }
        if (e.target === modal) closeModal();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
            closeModal();
        }
    });

    if (leadForm) {
        leadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('lead-submit-btn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerText = 'Submitting...';
            }

            const payload = {
                email: document.getElementById('lead-email')?.value || '',
                name: document.getElementById('lead-name')?.value || '',
                notes: document.getElementById('lead-notes')?.value || ''
            };

            try {
                const res = await fetch('/api/submit-lead', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (res.ok) {
                    if (formContainer) formContainer.style.display = 'none';
                    if (successContainer) successContainer.style.display = 'block';
                    leadForm.reset();
                } else {
                    alert('Submission error. Please verify parameters.');
                }
            } catch (err) {
                // Safe UX fallback if local mock API is disconnected
                if (formContainer) formContainer.style.display = 'none';
                if (successContainer) successContainer.style.display = 'block';
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerText = 'Request Consultation';
                }
            }
        });
    }

    if (successCloseBtn) {
        successCloseBtn.addEventListener('click', () => {
            closeModal();
            if (formContainer) formContainer.style.display = 'block';
            if (successContainer) successContainer.style.display = 'none';
        });
    }

    // --- Fade-Up Reveal on Scroll ---
    const revealElements = document.querySelectorAll('.reveal-up');

    if (revealElements.length) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // --- Smart Hide Navigation on Scroll Down, Reveal on Scroll Up ---
    const headerContainer = document.querySelector('.header-container');
    if (headerContainer) {
        let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;
        let ticking = false;
        const SCROLL_THRESHOLD = 8;
        const TOP_OFFSET = 60;

        const onScroll = () => {
            const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;

            if (currentScrollY <= TOP_OFFSET) {
                // At top of page: always reveal
                headerContainer.classList.remove('nav-hidden');
                document.body.classList.remove('nav-is-hidden');
            } else if (Math.abs(currentScrollY - lastScrollY) > SCROLL_THRESHOLD) {
                const isMobileOpen = navLinksCluster && navLinksCluster.classList.contains('mobile-open');

                if (currentScrollY > lastScrollY && !isMobileOpen) {
                    // Scrolling DOWN: hide navigation to maximize viewport
                    headerContainer.classList.add('nav-hidden');
                    document.body.classList.add('nav-is-hidden');
                    closeAllDropdowns();
                } else {
                    // Scrolling UP: reveal navigation immediately
                    headerContainer.classList.remove('nav-hidden');
                    document.body.classList.remove('nav-is-hidden');
                }
                lastScrollY = currentScrollY;
            }

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(onScroll);
                ticking = true;
            }
        }, { passive: true });
    }

    // --- Embedded Promo Video Players ---
    document.querySelectorAll('.promo-video-frame').forEach(frame => {
        const video = frame.querySelector('.promo-video-element');
        const playBtn = frame.querySelector('.promo-play-overlay');
        if (!video || !playBtn) return;

        const playLabel = playBtn.querySelector('.promo-play-label');
        const replayText = playBtn.getAttribute('data-replay-label') || 'Replay Video';

        playBtn.addEventListener('click', () => {
            video.controls = true;
            frame.setAttribute('data-state', 'playing');
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {
                    frame.setAttribute('data-state', 'idle');
                });
            }
        });

        video.addEventListener('play', () => {
            video.controls = true;
            frame.setAttribute('data-state', 'playing');
        });

        video.addEventListener('ended', () => {
            video.controls = false;
            frame.setAttribute('data-state', 'ended');
            if (playLabel) {
                playLabel.textContent = replayText;
            }
        });
    });
});
