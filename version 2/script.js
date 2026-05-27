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
    // Select ALL dropdown containers on the page
    const dropdownContainers = document.querySelectorAll('.dropdown-container');

    // Helper function to close all dropdowns at once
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

    // Loop through each container and attach unique event listeners
    dropdownContainers.forEach(container => {
        const btn = container.querySelector('.dropdown-toggle');
        const dropdownMenu = container.querySelector('.dropdown-menu');
        const icon = container.querySelector('.dropdown-icon');

        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevents the global click listener from firing immediately

            const isExpanded = btn.getAttribute('aria-expanded') === 'true';

            // Always close all other dropdowns first for a clean UI
            closeAllDropdowns();

            // If the clicked one wasn't already open, open it now
            if (!isExpanded) {
                dropdownMenu.classList.add('show');
                icon.classList.add('rotate');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // --- Global Handlers ---

    // Close on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (menu.getAttribute('aria-hidden') === 'false') closeMenu();
            closeAllDropdowns();
        }
    });

    // Global Click Handling (Outside clicks)
    document.addEventListener('click', (e) => {
        // Handle Mobile menu closing
        const isMenuOpen = menu.getAttribute('aria-hidden') === 'false';
        const clickedInsideMenu = menu.contains(e.target);
        const clickedOpenBtn = openMenuBtn.contains(e.target);

        if (isMenuOpen && !clickedInsideMenu && !clickedOpenBtn && window.innerWidth < 768) {
            closeMenu();
        }

        // Check if the user clicked inside ANY dropdown. If not, close them all.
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

    // Handle Resize to reset mobile menu state if moving to desktop view
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && menu.getAttribute('aria-hidden') === 'false') {
            closeMenu();
        }
    });
});