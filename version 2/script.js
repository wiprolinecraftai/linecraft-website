document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Elements ---
    const menu = document.getElementById('menu');
    const openMenuBtn = document.getElementById('open-menu');
    const closeMenuBtn = document.getElementById('close-menu');

    // Open Mobile Menu
    openMenuBtn.addEventListener('click', () => {
        menu.classList.add('open');
        menu.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });

    // Close Mobile Menu Function
    const closeMenu = () => {
        menu.classList.remove('open');
        menu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    closeMenuBtn.addEventListener('click', closeMenu);

    // --- Dynamic Dropdown Logic ---
    const dropdownContainers = document.querySelectorAll('.dropdown-container');

    const closeAllDropdowns = () => {
        dropdownContainers.forEach(container => {
            const btn = container.querySelector('.dropdown-toggle');
            const menu = container.querySelector('.dropdown-menu');
            const icon = container.querySelector('.dropdown-icon');

            if (menu) menu.classList.remove('show');
            if (icon) icon.classList.remove('rotate');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    };

    dropdownContainers.forEach(container => {
        const btn = container.querySelector('.dropdown-toggle');
        const dropdownMenu = container.querySelector('.dropdown-menu');
        const icon = container.querySelector('.dropdown-icon');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';

            closeAllDropdowns();

            if (!isExpanded) {
                dropdownMenu.classList.add('show');
                icon.classList.add('rotate');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // --- Global Handlers ---
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (menu.getAttribute('aria-hidden') === 'false') closeMenu();
            closeAllDropdowns();
        }
    });

    document.addEventListener('click', (e) => {
        const isMenuOpen = menu.getAttribute('aria-hidden') === 'false';
        const clickedInsideMenu = menu.contains(e.target);
        const clickedOpenBtn = openMenuBtn.contains(e.target);

        if (isMenuOpen && !clickedInsideMenu && !clickedOpenBtn && window.innerWidth < 768) {
            closeMenu();
        }

        let clickedInsideAnyDropdown = false;
        dropdownContainers.forEach(container => {
            if (container.contains(e.target)) {
                clickedInsideAnyDropdown = true;
            }
        });

        if (!clickedInsideAnyDropdown) {
            closeAllDropdowns();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && menu.getAttribute('aria-hidden') === 'false') {
            closeMenu();
        }
    });

    // Lifecycle Scroll Animations & Sticky Nav  

    // 1. Smooth Fade-Up Reveal Animation
    const revealElements = document.querySelectorAll('.reveal-up');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Sticky Scroll Spy Navigation
    const steps = document.querySelectorAll('.lifecycle-step');
    const navItems = document.querySelectorAll('.nav-item');
    const progressBar = document.querySelector('.nav-progress-bar');

    // Only run scroll spy on desktop where sticky nav is visible
    if (window.innerWidth >= 1024) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Remove active class from all
                    navItems.forEach(nav => nav.classList.remove('active'));

                    // Add active class to corresponding nav item
                    const currentId = entry.target.getAttribute('id');
                    const activeNav = document.querySelector(`.nav-item[data-target="${currentId}"]`);
                    if (activeNav) {
                        activeNav.classList.add('active');

                        // Update Progress Bar Height
                        if (currentId === 'step-1') progressBar.style.height = '33%';
                        if (currentId === 'step-2') progressBar.style.height = '66%';
                        if (currentId === 'step-3') progressBar.style.height = '100%';
                    }
                }
            });
        }, {
            root: null,
            // Center trigger line (adjust margins to trigger earlier/later)
            rootMargin: "-40% 0px -40% 0px",
            threshold: 0
        });

        steps.forEach(step => spyObserver.observe(step));
    }
});

// ==========================================
    // Interactive Ikshana Tabs & Global Tooltip
    // ==========================================
    const initIkshanaInteractive = () => {
        // 1. Tab Switching Logic
        const tabBtns = document.querySelectorAll('.ikshana-tabs-nav .tab-btn:not(.explore-tab)');
        const tabPanes = document.querySelectorAll('.ikshana-tabs-content .tab-pane');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active from all
                tabBtns.forEach(b => b.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));

                // Add active to clicked
                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });

        // 2. Global Tooltip Logic (Works on Heatmap AND Dashboard bars)
        const interactiveTriggers = document.querySelectorAll('.interactive-trigger');
        const tooltip = document.getElementById('global-tooltip');
        const wrapper = document.querySelector('.ikshana-tabs-content'); // Tooltip bounds
        
        if (!interactiveTriggers.length || !tooltip || !wrapper) return;

        const ttAsset = document.getElementById('tt-asset');
        const ttTime = document.getElementById('tt-time');
        const ttVal = document.getElementById('tt-val');
        const ttStatus = document.getElementById('tt-status');

        interactiveTriggers.forEach(trigger => {
            const val = parseInt(trigger.getAttribute('data-val'));
            
            // Only apply background colors to heatmap cells, not the dashboard bars
            if (trigger.classList.contains('hm-cell')) {
                if (val >= 90) trigger.classList.add('hm-excellent');
                else if (val >= 80) trigger.classList.add('hm-good');
                else if (val >= 60) trigger.classList.add('hm-warning');
                else if (val >= 40) trigger.classList.add('hm-poor');
                else trigger.classList.add('hm-critical');
            }

            // Hover Interactions
            trigger.addEventListener('mouseenter', () => {
                const asset = trigger.getAttribute('data-asset');
                const time = trigger.getAttribute('data-time');
                
                ttAsset.textContent = asset;
                ttTime.textContent = time;
                ttVal.textContent = val + (trigger.classList.contains('hm-cell') ? '%' : ' Units');

                ttStatus.className = 'tt-status-indicator'; 
                if (val >= 80) {
                    ttStatus.textContent = 'Operating Normally';
                    ttStatus.classList.add('tt-status-good');
                } else if (val >= 60) {
                    ttStatus.textContent = 'Degraded Performance';
                    ttStatus.classList.add('tt-status-warn');
                } else {
                    ttStatus.textContent = 'Critical Fault';
                    ttStatus.classList.add('tt-status-bad');
                }

                tooltip.classList.add('show');
            });

            trigger.addEventListener('mousemove', (e) => {
                const rect = wrapper.getBoundingClientRect();
                let x = e.clientX - rect.left + 15; 
                let y = e.clientY - rect.top + 15;

                if (x + 200 > rect.width) x = e.clientX - rect.left - 215; 

                tooltip.style.left = `${x}px`;
                tooltip.style.top = `${y}px`;
            });

            trigger.addEventListener('mouseleave', () => {
                tooltip.classList.remove('show');
            });
        });
        
        wrapper.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
        });
    };

    initIkshanaInteractive();