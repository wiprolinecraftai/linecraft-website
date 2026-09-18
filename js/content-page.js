// ==========================================================
// Linecraft AI - Long-Form Content Pages
// Shared by every blog article and case study page: reading
// progress bar and the table-of-contents scroll spy (blog
// articles only — it no-ops where there's no TOC).
// Shared nav/modal behavior lives in js/base.js.
// File: js/content-page.js
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    // --- Reading Progress Bar ---
    const progressBar = document.getElementById('reading-progress');

    if (progressBar) {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
            progressBar.style.width = scrolled + '%';
        });
    }

    // --- Table of Contents Scroll Spy ---
    const tocLinks = document.querySelectorAll('.a-toc-list .toc-link');

    if (tocLinks.length) {
        const targets = [];
        tocLinks.forEach(link => {
            const id = link.getAttribute('href');
            if (id && id.startsWith('#')) {
                const targetEl = document.querySelector(id);
                if (targetEl) targets.push(targetEl);
            }
        });

        const setActiveLink = (id) => {
            tocLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        };

        tocLinks.forEach(link => {
            link.addEventListener('click', () => {
                setActiveLink(link.getAttribute('href').replace('#', ''));
            });
        });

        if (targets.length) {
            const sectionObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) setActiveLink(entry.target.id);
                });
            }, {
                root: null,
                rootMargin: '-100px 0px -60% 0px',
                threshold: 0
            });

            targets.forEach(target => sectionObserver.observe(target));
        }
    }
});
