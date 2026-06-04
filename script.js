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

// ==========================================
// Rishi Chatbot Interaction Logic
// ==========================================
const initRishiBot = () => {
    const addBtn = document.getElementById('rishi-add-btn');
    const contextMenu = document.getElementById('rishi-context-menu');
    const chatInput = document.getElementById('rishi-chat-input');
    const presetBtns = document.querySelectorAll('.r-preset-btn');
    const homeScreen = document.getElementById('rishi-home-screen');
    const chatScreen = document.getElementById('rishi-chat-screen');
    const chatHistory = document.getElementById('r-chat-history');

    if (!addBtn || !chatInput) return;

    // Toggle Context Menu
    addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        contextMenu.classList.toggle('show');
    });

    // Close context menu on outside click
    document.addEventListener('click', (e) => {
        if (!addBtn.contains(e.target) && !contextMenu.contains(e.target)) {
            contextMenu.classList.remove('show');
        }
    });

    // Handle Chat Submission
    const submitQuery = (text) => {
        if (!text.trim()) return;

        // Hide Home, Show Chat
        homeScreen.style.display = 'none';
        chatScreen.style.display = 'flex';

        // Add User Bubble
        const userBubble = document.createElement('div');
        userBubble.className = 'r-bubble user';
        userBubble.textContent = text;
        chatHistory.appendChild(userBubble);

        // Clear Input
        chatInput.value = '';

        // Simulate AI Thinking/Response delay
        setTimeout(() => {
            const aiBubble = document.createElement('div');
            aiBubble.className = 'r-bubble ai';
            aiBubble.innerHTML = `
                    <div class="ai-title">
                        <img src="./assets/images/rishi-product-logo.png" alt="Rishi logo">
                    </div>
                    <p>That is a great question. Rishi requires an active integration with your factory data pipeline to generate live analytics and workflows.</p>
                    <a href="#" class="r-waitlist-btn">Join waitlist for a 14-day free trial</a>
                `;
            chatHistory.appendChild(aiBubble);

            // Scroll to bottom
            chatScreen.scrollTop = chatScreen.scrollHeight;
        }, 600); // 600ms delay feels natural
    };

    // Listen for "Enter" key in input
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') submitQuery(chatInput.value);
    });

    // Listen for Preset Button clicks
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            submitQuery(btn.textContent);
        });
    });
};

initRishiBot();

// ==========================================
// Staggered Testimonials Logic (React Replica)
// ==========================================
const initStaggerTestimonials = () => {
    const track = document.getElementById('stagger-track');
    const prevBtn = document.getElementById('stagger-prev');
    const nextBtn = document.getElementById('stagger-next');

    if (!track || !prevBtn || !nextBtn) return;

    // Data array from your React component
    const testimonialsData = [
        { id: 0, testimonial: "My favorite solution in the market. We work 5x faster with Linecraft.ai.", by: "Alex, CEO at TechCorp", imgSrc: "https://i.pravatar.cc/150?img=1" },
        { id: 1, testimonial: "I'm confident my data is safe with Linecraft.ai. I can't say that about other providers.", by: "Dan, CTO at SecureNet", imgSrc: "https://i.pravatar.cc/150?img=2" },
        { id: 2, testimonial: "I know it's cliche, but we were lost before we found Linecraft.ai. Can't thank you guys enough!", by: "Stephanie, COO at InnovateCo", imgSrc: "https://i.pravatar.cc/150?img=3" },
        { id: 3, testimonial: "Linecraft.ai's products make planning for the future seamless. Can't recommend them enough!", by: "Marie, CFO at FuturePlanning", imgSrc: "https://i.pravatar.cc/150?img=4" },
        { id: 4, testimonial: "If I could give 11 stars, I'd give 12.", by: "Andre, Head of Design at CreativeSolutions", imgSrc: "https://i.pravatar.cc/150?img=5" },
        { id: 5, testimonial: "SO SO SO HAPPY WE FOUND YOU GUYS!!!! I'd bet you've saved me 100 hours so far.", by: "Jeremy, Product Manager at TimeWise", imgSrc: "https://i.pravatar.cc/150?img=6" },
        { id: 6, testimonial: "Took some convincing, but now that we're on Linecraft.ai, we're never going back.", by: "Pam, Marketing Director at BrandBuilders", imgSrc: "https://i.pravatar.cc/150?img=7" },
        { id: 7, testimonial: "I would be lost without Linecraft.ai's in-depth analytics. The ROI is EASILY 100X for us.", by: "Daniel, Data Scientist at AnalyticsPro", imgSrc: "https://i.pravatar.cc/150?img=8" },
        { id: 8, testimonial: "It's just the best. Period.", by: "Fernando, UX Designer at UserFirst", imgSrc: "https://i.pravatar.cc/150?img=9" },
        { id: 9, testimonial: "I switched 5 years ago and never looked back.", by: "Andy, DevOps Engineer at CloudMasters", imgSrc: "https://i.pravatar.cc/150?img=10" },
        { id: 10, testimonial: "I've been searching for a solution like Linecraft.ai for YEARS. So glad I finally found one!", by: "Pete, Sales Director at RevenueRockets", imgSrc: "https://i.pravatar.cc/150?img=11" },
        { id: 11, testimonial: "It's so simple and intuitive, we got the team up to speed in 10 minutes.", by: "Marina, HR Manager at TalentForge", imgSrc: "https://i.pravatar.cc/150?img=12" },
        { id: 12, testimonial: "Linecraft.ai's customer support is unparalleled. They're always there when we need them.", by: "Olivia, Customer Success Manager at ClientCare", imgSrc: "https://i.pravatar.cc/150?img=13" },
        { id: 13, testimonial: "The efficiency gains we've seen since implementing Linecraft.ai are off the charts!", by: "Raj, Operations Manager at StreamlineSolutions", imgSrc: "https://i.pravatar.cc/150?img=14" },
        { id: 14, testimonial: "Linecraft.ai has revolutionized how we handle our workflow. It's a game-changer!", by: "Lila, Workflow Specialist at ProcessPro", imgSrc: "https://i.pravatar.cc/150?img=15" },
        { id: 15, testimonial: "The scalability of Linecraft.ai's solution is impressive. It grows with our business seamlessly.", by: "Trevor, Scaling Officer at GrowthGurus", imgSrc: "https://i.pravatar.cc/150?img=16" },
        { id: 16, testimonial: "I appreciate how Linecraft.ai continually innovates. They're always one step ahead.", by: "Naomi, Innovation Lead at FutureTech", imgSrc: "https://i.pravatar.cc/150?img=17" },
        { id: 17, testimonial: "The ROI we've seen with Linecraft.ai is incredible. It's paid for itself many times over.", by: "Victor, Finance Analyst at ProfitPeak", imgSrc: "https://i.pravatar.cc/150?img=18" },
        { id: 18, testimonial: "Linecraft.ai's platform is so robust, yet easy to use. It's the perfect balance.", by: "Yuki, Tech Lead at BalancedTech", imgSrc: "https://i.pravatar.cc/150?img=19" },
        { id: 19, testimonial: "We've tried many solutions, but Linecraft.ai stands out in terms of reliability and performance.", by: "Zoe, Performance Manager at ReliableSystems", imgSrc: "https://i.pravatar.cc/150?img=20" }
    ];

    let cardSize = window.innerWidth >= 640 ? 365 : 290;

    // Handle Resize
    window.addEventListener("resize", () => {
        cardSize = window.innerWidth >= 640 ? 365 : 290;
        updateDOM();
    });

    // Create DOM nodes ONCE to allow CSS transitions to animate them
    const domNodes = testimonialsData.map(item => {
        const card = document.createElement('div');
        card.innerHTML = `
                <span class="stagger-corner-line"></span>
                <img src="${item.imgSrc}" alt="${item.by.split(',')[0]}" class="stagger-avatar">
                <h3 class="stagger-quote">"${item.testimonial}"</h3>
                <p class="stagger-author">- ${item.by.replace('Linecraft.ai', 'Linecraft')}</p>
            `;
        track.appendChild(card);
        return { id: item.id, el: card };
    });

    // State array to manage order
    let order = testimonialsData.map(t => t.id);

    const handleMove = (steps) => {
        if (steps > 0) {
            // Shift items from front to back
            for (let i = 0; i < steps; i++) {
                order.push(order.shift());
            }
        } else {
            // Shift items from back to front
            for (let i = 0; i < Math.abs(steps); i++) {
                order.unshift(order.pop());
            }
        }
        updateDOM();
    };

    const updateDOM = () => {
        const len = order.length;

        order.forEach((id, index) => {
            // The exact React position math
            const position = len % 2 !== 0
                ? index - (len - 1) / 2
                : index - len / 2;

            const isCenter = position === 0;

            // Find the DOM node matching this ID
            const node = domNodes.find(n => n.id === id);
            const card = node.el;

            // Update classes
            card.className = `stagger-card ${isCenter ? 'is-center' : 'is-side'}`;

            // Update precise inline transforms
            const translateX = (cardSize / 1.5) * position;
            const translateY = isCenter ? -65 : (position % 2 !== 0 ? 15 : -15);
            const rotate = isCenter ? 0 : (position % 2 !== 0 ? 2.5 : -2.5);

            card.style.width = `${cardSize}px`;
            card.style.height = `${cardSize}px`;
            card.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`;

            // Attach click listener based on CURRENT position
            card.onclick = () => {
                if (position !== 0) handleMove(position);
            };
        });
    };

    // Attach Button Listeners
    prevBtn.onclick = () => handleMove(-1);
    nextBtn.onclick = () => handleMove(1);

    // Initial Render
    updateDOM();
};

// Initialize
initStaggerTestimonials();

const initTeamSpotlight = () => {
    const rosterItems = document.querySelectorAll('.roster-item');
    const spotImg = document.getElementById('spotlight-img');
    const spotName = document.getElementById('spotlight-name');
    const spotRole = document.getElementById('spotlight-role');
    const spotQuote = document.getElementById('spotlight-quote');

    if (!rosterItems.length || !spotImg) return;

    // Preload images for buttery smooth transitions
    rosterItems.forEach(item => {
        const img = new Image();
        img.src = item.getAttribute('data-img');
    });

    rosterItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            // Remove active class from all, add to current
            rosterItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Extract data
            const imgSrc = item.getAttribute('data-img');
            const name = item.getAttribute('data-name');
            const role = item.getAttribute('data-role');
            const quote = item.getAttribute('data-quote');

            // Prevent triggering animation if hovering the same person
            if (spotName.textContent === name) return;

            // Trigger smooth crossfade & scale out
            spotImg.classList.add('fade-transition');

            // Wait for the fade out to finish (matches CSS transition time)
            setTimeout(() => {
                spotImg.src = imgSrc;
                spotName.textContent = name;
                spotRole.textContent = role;
                spotQuote.textContent = `"${quote}"`;

                // Fade back in & scale down
                spotImg.classList.remove('fade-transition');
            }, 200);
        });
    });

    // --- NEW CODE: Set the initial state on page load ---
    const firstActiveItem = document.querySelector('.roster-item.active') || rosterItems[0];
    if (firstActiveItem) {
        spotImg.src = firstActiveItem.getAttribute('data-img');
        spotName.textContent = firstActiveItem.getAttribute('data-name');
        spotRole.textContent = firstActiveItem.getAttribute('data-role');
        spotQuote.textContent = `"${firstActiveItem.getAttribute('data-quote')}"`;
    }
};

initTeamSpotlight();

const initCultureMarquee = () => {
    const rows = document.querySelectorAll('.culture-row');

    if (!rows.length) return;

    rows.forEach(row => {
        const track = row.querySelector('.culture-track');
        if (track) {
            // Clone the entire track and append it right next to the original
            const clone = track.cloneNode(true);
            row.appendChild(clone);
        }
    });
};

initCultureMarquee();

// Blog filtering
const initBlogFilters = () => {
    const initBlogFilters = () => {
        // Find both blog and case study elements
        const filterBtns = document.querySelectorAll('.b-filter-btn, .cs-filter-btn');
        const blogCards = document.querySelectorAll('.b-card, .cs-card');
        if (!filterBtns.length || !blogCards.length) return;

        // 1. Assign a unique transition name to each card 
        // This tells the browser to track these specific elements as they move
        blogCards.forEach((card, index) => {
            card.style.viewTransitionName = `blog-card-${index}`;
        });

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const targetCategory = btn.getAttribute('data-category');

                // The function that actually changes the layout
                const updateLayout = () => {
                    blogCards.forEach(card => {
                        const cardCategory = card.getAttribute('data-category');
                        if (targetCategory === 'all' || cardCategory === targetCategory) {
                            card.style.display = 'flex';
                        } else {
                            card.style.display = 'none'; // Completely removes it from grid flow
                        }
                    });
                };

                // Trigger the smooth reorganization using the View Transitions API
                if (document.startViewTransition) {
                    document.startViewTransition(updateLayout);
                } else {
                    // Fallback for older browsers
                    updateLayout();
                }
            });
        });
    };
}
initBlogFilters();

// article reading progress
const initProgressBar = () => {
    const progressBar = document.getElementById('reading-progress');

    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });
};


initProgressBar();

// ==========================================
// Module Explorer Scroll Spy
// ==========================================
const initModuleSpy = () => {
    const modules = document.querySelectorAll('.module-card');
    const navLinks = document.querySelectorAll('.me-link');

    if (!modules.length || !navLinks.length || window.innerWidth < 1024) return;

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -30% 0px',
        threshold: 0
    };

    const moduleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeId = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.me-link[href="#${activeId}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, observerOptions);

    modules.forEach(mod => moduleObserver.observe(mod));
};

// ==========================================
// Interactive Module: Dashboard Replica
// ==========================================
const initInteractiveDashboard = () => {
    const wrapper = document.getElementById('interactive-dashboard');
    if (!wrapper) return;

    const tabs = wrapper.querySelectorAll('.idash-tab');
    const createBtn = document.getElementById('idash-create-graph');
    const chart1 = document.getElementById('idash-chart-1');
    const chart2 = document.getElementById('idash-chart-2');
    const mainView = document.getElementById('view-realtime'); // To check if we should animate

    // Tab Logic
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.idash-view').forEach(v => v.classList.remove('active'));

            tab.classList.add('active');

            if (index === 0) document.getElementById('view-template').classList.add('active');
            else if (index === 1) document.getElementById('view-realtime').classList.add('active');
            else if (index === 2) document.getElementById('view-analysis').classList.add('active');
        });
    });

    // Mock Create Graph Logic
    createBtn.addEventListener('click', () => {
        const originalText = createBtn.textContent;
        createBtn.textContent = "Opening Builder...";
        createBtn.style.opacity = '0.7';
        setTimeout(() => {
            createBtn.textContent = originalText;
            createBtn.style.opacity = '1';
        }, 1000);
    });

    // CSS Chart Builder Function
    const renderChart = (container, labels, isComplex) => {
        if (!container.hasChildNodes()) {
            // First render: create elements
            labels.forEach(label => {
                const group = document.createElement('div');
                group.className = 'id-bar-group';
                const h1 = Math.floor(Math.random() * 50) + 30;
                const h2 = Math.floor(Math.random() * 20) + 5;
                const h3 = isComplex ? Math.floor(Math.random() * 15) + 5 : 0;

                group.innerHTML = `
                        ${isComplex ? `<div class="id-stack bg-gold" style="height: ${h3}%;"></div>` : ''}
                        <div class="id-stack bg-pink" style="height: ${h2}%;"></div>
                        <div class="id-stack bg-cyan" style="height: ${h1}%;"></div>
                        <span class="id-label">${label}</span>
                    `;
                container.appendChild(group);
            });
        } else {
            // Subsequent renders: just update heights for smooth CSS transition
            const groups = container.querySelectorAll('.id-bar-group');
            groups.forEach(group => {
                const stacks = group.querySelectorAll('.id-stack');
                const h1 = Math.floor(Math.random() * 50) + 30;
                const h2 = Math.floor(Math.random() * 20) + 5;

                if (isComplex && stacks.length === 3) {
                    const h3 = Math.floor(Math.random() * 15) + 5;
                    stacks[0].style.height = `${h3}%`;
                    stacks[1].style.height = `${h2}%`;
                    stacks[2].style.height = `${h1}%`;
                } else if (!isComplex && stacks.length === 2) {
                    stacks[0].style.height = `${h2}%`;
                    stacks[1].style.height = `${h1}%`;
                }
            });
        }
    };

    const opsLabels = ['OP10', 'OP20', 'OP30', 'OP40', 'OP50', 'OP60', 'OP70', 'OP80', 'OP90', 'OP100', 'OP120', 'OP135', 'OP140'];
    const dateLabels = ['20 July', '21 July', '22 July', '23 July', '24 July', '25 July', '26 July'];

    // Initial Render
    renderChart(chart1, opsLabels, true);
    renderChart(chart2, dateLabels, false);

    // Simulate "Real Time" updates
    setInterval(() => {
        if (mainView.classList.contains('active')) {
            renderChart(chart1, opsLabels, true);
            renderChart(chart2, dateLabels, false);
        }
    }, 3500);
};

// Initialize after DOM load
document.addEventListener('DOMContentLoaded', () => {
    initModuleSpy();
    initInteractiveDashboard();
});

// ==========================================
// Interactive Module: Machine Monitoring Replica
// ==========================================
const initInteractiveMachine = () => {
    const wrapper = document.getElementById('interactive-machine');
    if (!wrapper) return;

    const overviewView = document.getElementById('imac-overview');
    const detailsView = document.getElementById('imac-details');
    const drillBtns = document.querySelectorAll('.imac-drill-btn');
    const backBtn = document.getElementById('imac-back-btn');
    const detailTitle = document.getElementById('imac-detail-title');

    const tableBtn = document.getElementById('imac-btn-table');
    const graphBtn = document.getElementById('imac-btn-graph');
    const subTable = document.getElementById('imac-sub-table');
    const subGraph = document.getElementById('imac-sub-graph');

    // 1. Drill Down Logic (Overview -> Details)
    drillBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Get machine name from button attribute
            const machineName = e.currentTarget.getAttribute('data-machine');
            detailTitle.textContent = machineName;

            // Switch Views
            overviewView.classList.remove('active');
            detailsView.classList.add('active');
        });
    });

    // 2. Back Logic (Details -> Overview)
    backBtn.addEventListener('click', () => {
        detailsView.classList.remove('active');
        overviewView.classList.add('active');
    });

    // 3. Subview Toggles (Table vs Graph)
    tableBtn.addEventListener('click', () => {
        graphBtn.classList.remove('active');
        tableBtn.classList.add('active');
        subGraph.classList.remove('active');
        subTable.classList.add('active');
    });

    graphBtn.addEventListener('click', () => {
        tableBtn.classList.remove('active');
        graphBtn.classList.add('active');
        subTable.classList.remove('active');
        subGraph.classList.add('active');
    });
};

// Ensure it initializes
document.addEventListener('DOMContentLoaded', () => {
    // ... existing initializers ...
    initInteractiveMachine();
});

// ==========================================
// Interactive Module: Blueprint Workflow
// ==========================================
const initBlueprintWorkflow = () => {
    const rows = document.querySelectorAll('.hiw-step-row');
    const indicator = document.getElementById('bp-indicator');
    const footerText = document.getElementById('bp-footer-text');

    // Target Blueprint Nodes
    const nodes = document.querySelectorAll('.bp-node-element');
    const lines = document.querySelectorAll('.bp-connector-line');

    if (!rows.length || !nodes.length) return;

    // Context maps to feed data cleanly to the blueprint card
    const workflowStates = {
        1: {
            title: "Phase 1: Edge Sync",
            footer: "Status: Secure connection formed. Edge container is polling registers at sub-second speeds. No PLC disruptions.",
            update: () => {
                nodes[0].className = "bp-node-element highlight-blue";
                nodes[1].className = "bp-node-element";
                nodes[2].className = "bp-node-element";
                lines[0].className = "bp-connector-line";
                lines[1].className = "bp-connector-line dashed";
            }
        },
        2: {
            title: "Phase 2: Stream Flow",
            footer: "Status: Telemetry parsing into internal ontologies. Storage write loops executing successfully.",
            update: () => {
                nodes[0].className = "bp-node-element highlight-blue";
                nodes[1].className = "bp-node-element highlight-blue";
                nodes[2].className = "bp-node-element";
                lines[0].className = "bp-connector-line highlight-active";
                lines[1].className = "bp-connector-line dashed";
            }
        },
        3: {
            title: "Phase 3: Model Training",
            footer: "Status: Neural structures mapping floor line constraints. Structural regression patterns initializing.",
            update: () => {
                nodes[0].className = "bp-node-element";
                nodes[1].className = "bp-node-element highlight-blue";
                nodes[2].className = "bp-node-element highlight-pink";
                lines[0].className = "bp-connector-line";
                lines[1].className = "bp-connector-line dashed highlight-active";
            }
        },
        4: {
            title: "Phase 4: Metrics Render",
            footer: "Status: Active dashboard instances syncing with calculated KPIs. High velocity execution loop stable.",
            update: () => {
                nodes[0].className = "bp-node-element highlight-blue";
                nodes[1].className = "bp-node-element highlight-blue";
                nodes[2].className = "bp-node-element highlight-blue";
                lines[0].className = "bp-connector-line highlight-active";
                lines[1].className = "bp-connector-line dashed highlight-active";
            }
        },
        5: {
            title: "Phase 5: Auto Tuning",
            footer: "Status: Prescriptive models broadcasting preventative task recommendations across client infrastructure.",
            update: () => {
                nodes[0].className = "bp-node-element highlight-pink";
                nodes[1].className = "bp-node-element highlight-blue";
                nodes[2].className = "bp-node-element highlight-pink";
                lines[0].className = "bp-connector-line highlight-active";
                lines[1].className = "bp-connector-line dashed highlight-active";
            }
        }
    };

    const switchStep = (stepNumber) => {
        rows.forEach(r => r.classList.remove('active'));
        const matchedRow = document.querySelector(`.hiw-step-row[data-step="${stepNumber}"]`);
        if (matchedRow) matchedRow.classList.add('active');

        const state = workflowStates[stepNumber];
        if (state) {
            indicator.textContent = state.title;
            footerText.textContent = state.footer;
            state.update();
        }
    };

    // Click Bindings
    rows.forEach(row => {
        row.addEventListener('click', (e) => {
            const step = parseInt(e.currentTarget.getAttribute('data-step'), 10);
            switchStep(step);
        });
    });

    // Initialize First State
    switchStep(1);
};

// Ensure initialization occurs cleanly alongside others
document.addEventListener('DOMContentLoaded', () => {
    initBlueprintWorkflow();
});

// ==========================================
// Redesigned Matrix Solutions Driver
// ==========================================
const initSolutionsMatrix = () => {
    const deckItems = document.querySelectorAll('.sol-deck-item');
    const matrixGrid = document.getElementById('matrix-grid-content');
    const paneTitle = document.getElementById('matrix-pane-title');
    const footerTag = document.getElementById('matrix-footer-tag');

    if (!deckItems.length || !matrixGrid) return;

    const matrixData = {
        auto: {
            title: "AUTOMOTIVE_LINE_MAP",
            tagText: "High-Frequency Cycle Regression Active",
            tagClass: "tag-pacing",
            boxes: [
                { label: "Pacing Variance", val: "-4.2 JPH", color: "text-blue", alert: false },
                { label: "Target Cycle Time", val: "42.5s", color: "", alert: false },
                { label: "Clamp Stoppages", val: "12/hr", color: "text-pink", alert: true },
                { label: "OEE Direct Impact", val: "+6.4%", color: "text-green", alert: false }
            ]
        },
        fmcg: {
            title: "FMCG_PACKAGING_STREAMS",
            tagText: "Changeover Takt Optimization Running",
            tagClass: "tag-fmcg",
            boxes: [
                { label: "MTTR Delta", val: "-14 min", color: "text-green", alert: false },
                { label: "Filler Feed Variance", val: "88.2%", color: "", alert: false },
                { label: "Micro-Fault Spikes", val: "24 Alert Lines", color: "text-pink", alert: true },
                { label: "Tuning Recs", val: "4 Active", color: "text-blue", alert: false }
            ]
        },
        metals: {
            title: "CONTINUOUS_YIELD_MONITOR",
            tagText: "Thermal Constraint Verification Guard Active",
            tagClass: "tag-metals",
            boxes: [
                { label: "Thermal Drift", val: "0.2°C Dev", color: "", alert: false },
                { label: "Flow Continuity Index", val: "99.8%", color: "text-green", alert: false },
                { label: "Scrap Waste Count", val: "0.4%", color: "", alert: false },
                { label: "Asset Lifetime Yield", val: "4.2x CapEx", color: "text-blue", alert: false }
            ]
        }
    };

    deckItems.forEach(item => {
        item.addEventListener('click', (e) => {
            deckItems.forEach(i => i.classList.remove('active'));

            const activeDeck = e.currentTarget;
            activeDeck.classList.add('active');

            const sector = activeDeck.getAttribute('data-sector');
            const data = matrixData[sector];

            if (data) {
                paneTitle.textContent = data.title;
                footerTag.textContent = data.tagText;
                footerTag.className = data.tagClass;

                // Rebuild the data dashboard frame
                matrixGrid.innerHTML = data.boxes.map(box => `
                        <div class="matrix-box ${box.alert ? 'alert-box' : ''}">
                            <span>${box.label}</span>
                            <strong class="${box.color}">${box.val}</strong>
                        </div>
                    `).join('');
            }
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initSolutionsMatrix();
});

// ==========================================
// Interactive Module: ROI Calculator Model
// ==========================================
const initRoiCalculator = () => {
    const sliderRevenue = document.getElementById('input-revenue');
    const sliderOee = document.getElementById('input-oee');

    const displayRevenue = document.getElementById('val-revenue');
    const displayOee = document.getElementById('val-oee');

    const calcLoss = document.getElementById('calc-loss');
    const calcRecovery = document.getElementById('calc-recovery');
    const calcPayback = document.getElementById('calc-payback');

    if (!sliderRevenue || !sliderOee) return;

    const recalculateROI = () => {
        const revenue = parseInt(sliderRevenue.value, 10) * 1000000; // Multiply to true base millions
        const baselineOee = parseInt(sliderOee.value, 10) / 100;

        // Mathematical Logic:
        // 1. Estimate uncaptured revenue potential based on OEE deficit from theoretical max (95%)
        const uncapturedPotential = revenue * (0.95 - baselineOee) * 0.25; // Weighted structural loss factor

        // 2. Conservative platform optimization target (+5.5% efficiency capture)
        const projectedRecovery = revenue * 0.055 * (1 - baselineOee + 0.1);

        // 3. Dynamic payback period slider scaling (Lower OEE = faster deployment value recovery)
        const paybackMonths = Math.max(2.4, (baselineOee * 7.5)).toFixed(1);

        // Update Input Row Indicators
        displayRevenue.textContent = `$${sliderRevenue.value}M`;
        displayOee.textContent = `${sliderOee.value}%`;

        // Format numbers to clean local strings cleanly
        calcLoss.textContent = `$${Math.round(uncapturedPotential).toLocaleString()}`;
        calcRecovery.textContent = `$${Math.round(projectedRecovery).toLocaleString()}`;
        calcPayback.textContent = `${paybackMonths} Months`;
    };

    // Standard slider input event bindings
    sliderRevenue.addEventListener('input', recalculateROI);
    sliderOee.addEventListener('input', recalculateROI);

    // Run initial configuration computation loop
    recalculateROI();
};

document.addEventListener('DOMContentLoaded', () => {
    initRoiCalculator();
});