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
// ==========================================
// Rishi AI Core Chatbot Interaction Engine
// ==========================================
const initRishiBot = () => {
    const addBtn = document.getElementById('rishi-add-btn');
    const contextMenu = document.getElementById('rishi-context-menu');
    const chatInput = document.getElementById('rishi-chat-input');
    const presetBtns = document.querySelectorAll('.r-preset-btn');
    const homeScreen = document.getElementById('rishi-home-screen');
    const chatScreen = document.getElementById('rishi-chat-screen');
    const chatHistory = document.getElementById('r-chat-history');

    if (!chatInput || !chatHistory) return;

    // Toggle Context Menu Option Dropdown
    if (addBtn && contextMenu) {
        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            contextMenu.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!addBtn.contains(e.target) && !contextMenu.contains(e.target)) {
                contextMenu.classList.remove('show');
            }
        });
    }

    // High-Fidelity Factory Data Responses Matrix for all 9 Presets
    const rishiAiDataMatrix = {
        // --- Availability Category ---
        "availability rca": {
            processing: "Querying historical machine logs and tracking availability anomalies...",
            answer: "Availability Root Cause Analysis indicates that line downtime over the past 24 hours was heavily driven by **STN_0030 (Fastening)**, which suffered a cyclic pneumatic seal pressure loss causing 42 minutes of cumulative downtime. This triggered upstream blockages at STN_0020 and starved downstream operations for an additional 18 minutes."
        },
        "availability trend": {
            processing: "Aggregating shift logs and rendering the line availability profile...",
            answer: "The line availability trend is currently rendering. Baseline line availability is holding steady at **91.5%**, showing a temporary drop down to **84.0%** during Thursday's Shift 2. This drop correlates exactly with an un-scheduled tool-head swap sequence executed at STN_0050."
        },
        "top 3 faults": {
            processing: "Running a Pareto sorting loop on recent asset alarm registers...",
            answer: "Here are the top 3 faults with the highest accumulated downtime across your line:<br><br>1. **Fault L2-402 (STN_0020):** E-Stop Interlock Loop Disconnect — *24 mins total downtime*.<br>2. **Fault L1-108 (STN_0050):** Low Hydraulic Fluid Level Warning — *18 mins total downtime*.<br>3. **Fault L2-711 (STN_0080):** Servo Indexer Overcurrent Trip — *14 mins total downtime*."
        },

        // --- Performance Category ---
        "performance rca": {
            processing: "Evaluating sub-second PLC cycle timers to map performance degradation...",
            answer: "Performance Root Cause Analysis has isolated a sub-second cycle time stretch at **STN_0040**. The station's Takt time expanded from its nominal engineering benchmark of 42.5s up to **46.2s** during high-volume production blocks. This was traced to a slight mechanical misalignment on the proximity switch array."
        },
        "generate daywise heatmap": {
            processing: "Compiling cell matrix tracking data parameters into an hourly efficiency layout...",
            answer: "The daywise cycle execution matrix has been compiled successfully. Performance drops are concentrated around **STN_0050** during late-night shift changeover intervals (between 23:30 and 00:30), pointing to a calibration calibration bottleneck rather than a direct equipment failure mode."
        },
        "highest cycles": {
            processing: "Parsing index counters across all line stations...",
            answer: "The top 3 assets recording the highest completed operational cycles for the current period are:<br><br>1. **STN_0010 (Receiving Feed):** 4,210 verified cycles.<br>2. **STN_0030 (Fastening Base):** 4,188 verified cycles.<br>3. **STN_0070 (Vision Inspection):** 4,180 verified cycles."
        },

        // --- Quality Category ---
        "quality rca": {
            processing: "Extracting parameter stamps and cross-referencing reject limits...",
            answer: "Quality Root Cause Analysis indicates that recent line scrap rate variance was concentrated at **STN_0050 (Torque Assembly)** during Part Type B changeover cycles. The dynamic final torque limit repeatedly drifted by **+2.4 degrees** out of nominal tolerance limits, triggering structural automated test rejections."
        },
        "quality bar graph": {
            processing: "Aggregating first-time quality pass counts across all cells...",
            answer: "The First-Time Quality (FTQ) yield metrics are compiled. The global line yield average is stable at **97.8%**. **STN_0050** remains the outlier trailing line parameters at an isolated **91.2% FTQ**, while all other stations are operating above a 99.1% pass rate baseline."
        },
        "bad parts": {
            processing: "Analyzing automatic sorting bins and vision rejection statistics...",
            answer: "The top 3 assets driving reject counts and defective parts during the current shift are:<br><br>1. **STN_0050 (Torque Assembly):** 42 reject instances *(Thread slip anomalies)*.<br>2. **STN_0020 (Weld Cell):** 14 reject instances *(Porosity variance thresholds)*.<br>3. **STN_0060 (Press Unit):** 6 reject instances *(Dimensional tolerance errors)*."
        }
    };

    const submitRishiQuery = (text) => {
        if (!text.trim()) return;

        // Hide home greeting canvas, swap display state over to chat history log
        homeScreen.style.display = 'none';
        chatScreen.style.display = 'flex';

        // 1. Append User Input Message Bubble
        const userBubble = document.createElement('div');
        userBubble.className = 'r-bubble user';
        userBubble.textContent = text;
        chatHistory.appendChild(userBubble);

        chatInput.value = '';

        // 2. Classify incoming text string parameters
        const cleanText = text.toLowerCase();
        let matchedPayload = null;

        // Route strings cleanly based on internal terminology keywords matches
        if (cleanText.includes('availability rca')) matchedPayload = rishiAiDataMatrix["availability rca"];
        else if (cleanText.includes('availability trend')) matchedPayload = rishiAiDataMatrix["availability trend"];
        else if (cleanText.includes('top 3 faults')) matchedPayload = rishiAiDataMatrix["top 3 faults"];
        else if (cleanText.includes('performance rca')) matchedPayload = rishiAiDataMatrix["performance rca"];
        else if (cleanText.includes('heatmap')) matchedPayload = rishiAiDataMatrix["generate daywise heatmap"];
        else if (cleanText.includes('highest cycles')) matchedPayload = rishiAiDataMatrix["highest cycles"];
        else if (cleanText.includes('quality rca')) matchedPayload = rishiAiDataMatrix["quality rca"];
        else if (cleanText.includes('quality bar')) matchedPayload = rishiAiDataMatrix["quality bar graph"];
        else if (cleanText.includes('bad parts')) matchedPayload = rishiAiDataMatrix["bad parts"];

        // 3. Append simulated telemetry retrieval state node
        const processingBubble = document.createElement('div');
        processingBubble.className = 'r-bubble ai';
        processingBubble.style.opacity = '0.7';

        const loadingMessage = matchedPayload
            ? matchedPayload.processing
            : `Connecting to factory data registers to extract metrics for: "${text}"...`;

        processingBubble.innerHTML = `
            <div style="color: #8b5cf6; font-family: monospace; font-size: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: scrollLeft 1s linear infinite"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line></svg>
                ${loadingMessage}
            </div>
        `;
        chatHistory.appendChild(processingBubble);
        chatScreen.scrollTop = chatScreen.scrollHeight;

        // 4. Deliver response block to screen canvas container
        setTimeout(() => {
            processingBubble.remove();

            const responseBubble = document.createElement('div');
            responseBubble.className = 'r-bubble ai';

            if (matchedPayload) {
                // Return matching detailed analytical response
                responseBubble.innerHTML = `
                    <div class="ai-title">
                        <img src="./assets/images/rishi-product-logo.png" alt="Rishi logo">
                    </div>
                    <p>${matchedPayload.answer}</p>
                `;
            } else {
                // Standard enterprise safe fallback for custom questions
                responseBubble.innerHTML = `
                    <div class="ai-title">
                        <img src="./assets/images/rishi-product-logo.png" alt="Rishi logo">
                    </div>
                    <p>I see your custom question regarding line efficiency parameters. To pull real-time metrics for this specific operational query, Rishi AI requires an active live edge-gateway connection to your facility's PLCs.</p>
                    <a href="mailto:swaruph@linecraft.ai" class="r-waitlist-btn">Consult an Expert to Connect Your Line</a>
                `;
            }

            chatHistory.appendChild(responseBubble);
            chatScreen.scrollTop = chatScreen.scrollHeight;
        }, 1100);
    };

    // Bind event action triggers
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') submitRishiQuery(chatInput.value);
    });

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            submitRishiQuery(btn.textContent);
        });
    });
};

// Ensure init execution matches general layout setup structures
document.addEventListener('DOMContentLoaded', () => {
    initRishiBot();
});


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
        { id: 0, testimonial: "Linecraft has proven to be a valuable digital companion in our journey toward faster line commissioning, data-driven decision-making and more predictable production.", by: "Sandeep Patki, Head Designate, Control Software at Wipro PARI", imgSrc: "./assets/images/sandeep-patki.png" },
        { id: 1, testimonial: "The Linecraft solution proves highly pertinent and powerful. Their reports boast exceptional clarity and ergonomics, further enhancing its value.", by: "Continuous Improvement Manager, PSA Groupe", imgSrc: "https://cdn.prod.website-files.com/6667f48b2cd0ba5f5cdd53f3/66c469d1f96a9a847efa43f2_Group%207984%20(2).avif" },
        { id: 2, testimonial: "Before Linecraft, identifying cycle time losses and pinpointing inefficiencies required manually collecting PLC logs, robot counters and operator feedback.", by: "Sandeep Patki, Head Designate, Control Software at Wipro PARI", imgSrc: "./assets/images/sandeep-patki.png" },
        { id: 3, testimonial: "We swiftly achieved our target cycle time for the automatic stations with Linecraft AI", by: "Continuous Improvement Manager, PSA Groupe", imgSrc: "https://cdn.prod.website-files.com/6667f48b2cd0ba5f5cdd53f3/66c469d1f96a9a847efa43f2_Group%207984%20(2).avif" },
        { id: 4, testimonial: "With Linecraft, automation suppliers and line builders now have real-time visibility into cycle time deviations, machine-level inefficiencies and fault patterns.", by: "Sandeep Patki, Head Designate, Control Software at Wipro PARI", imgSrc: "./assets/images/sandeep-patki.png" },
        { id: 5, testimonial: "Linecraft's unified insight enables our teams to pinpoint and resolve complex issues significantly faster, resulting in a notable reduction in equipment proving time.", by: "Continuous Improvement Manager, PSA Groupe", imgSrc: "./assets/images/sandeep-patki.png" },
        { id: 6, testimonial: "Within a matter of days, we reduced bottleneck stations' TAKT time by 2 seconds, reaching our 17-second goal", by: "Continuous Improvement Manager, PSA Groupe", imgSrc: "https://cdn.prod.website-files.com/6667f48b2cd0ba5f5cdd53f3/66c469d1f96a9a847efa43f2_Group%207984%20(2).avif" },
        { id: 7, testimonial: "Linecraft also plays a significant role in accelerating line readiness and production ramp-up.", by: "Continuous Improvement Manager, PSA Groupe", imgSrc: "./assets/images/sandeep-patki.png" },
        { id: 8, testimonial: "Linecraft provides actionable insights that help onsite teams validate expected performance, stabilize the process and confidently scale to planned production volumes.", by: "Continuous Improvement Manager, PSA Groupe", imgSrc: "./assets/images/sandeep-patki.png" }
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

document.addEventListener('DOMContentLoaded', () => {
    initRoiCalculator();
});

// ==========================================
// Macro Product Tabs (Home Page)
// ==========================================
const initMainProductTabs = () => {
    const tabBtns = document.querySelectorAll('.p-tab-btn');
    const tabPanes = document.querySelectorAll('.p-tab-pane');

    if (!tabBtns.length || !tabPanes.length) return;

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active to clicked button
            btn.classList.add('active');

            // Find matching pane and activate
            const targetId = btn.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);

            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initMainProductTabs();
});

// ==========================================
// Ikshana High-Fidelity Processing Dashboard Runtime
// ==========================================
const initIkshanaLiveEngine = () => {
    // Left Metrics Elements
    const elementFulfillment = document.getElementById('live-fulfillment');
    const elementFulfillmentTrend = document.getElementById('live-fulfillment-trend');
    const elementThroughput = document.getElementById('live-throughput');
    const elementAccuracy = document.getElementById('live-accuracy');
    const elementDockCycle = document.getElementById('live-dockcycle');
    const sparkbars = document.querySelectorAll('#live-sparkbars span');

    // Right Analytics Elements
    const gaugeElement = document.getElementById('live-gauge-element');
    const gaugeText = document.getElementById('live-gauge-text');
    const lostOrdersText = document.getElementById('live-lost-orders');
    const delayedOrdersText = document.getElementById('live-delayed-orders');
    const onTrackOrdersText = document.getElementById('live-ontrack-orders');
    const distributionBar = document.getElementById('live-distribution-bar');
    const distVal1 = document.getElementById('dist-val-1');
    const distVal2 = document.getElementById('dist-val-2');
    const distVal3 = document.getElementById('dist-val-3');

    // Timeline Barcode & Header indicator
    const barcodeStream = document.getElementById('barcode-stream');
    const syncIndicator = document.getElementById('live-sync-indicator');

    if (!elementFulfillment || !barcodeStream) return;

    let baseThroughput = 18450;
    let baseLostOrders = 2184;
    let baseDelayedOrders = 3672;
    let baseOnTrackOrders = 35438;
    let secondsSinceSync = 0;

    // A. Rebuild the color spectrum visualization bar inside the container frame
    const refreshTimelineStrip = () => {
        const structuralSlices = ['#06b6d4', '#06b6d4', '#f43f5e', '#0ea5e9', '#f97316', '#e2e8f0'];
        let streamCollection = '';
        for (let i = 0; i < 60; i++) {
            const hexColor = structuralSlices[Math.floor(Math.random() * structuralSlices.length)];
            const spanWeight = Math.floor(Math.random() * 3) + 1;
            streamCollection += `<span style="flex: ${spanWeight}; background: ${hexColor}; height: 100%; border-right: 1px solid rgba(255,255,255,0.2)"></span>`;
        }
        barcodeStream.innerHTML = streamCollection;
    };

    // B. Main telemetry engine calculator loop execution step
    const performLiveTelemeterStep = () => {
        secondsSinceSync = 0;
        syncIndicator.textContent = "Last Sync: Just Now";

        // 1. Roll metrics float variance (Fulfillment range 95.8% - 96.9%)
        const randomFulfillment = (95.8 + Math.random() * 1.1).toFixed(1);
        elementFulfillment.textContent = `${randomFulfillment}%`;
        elementFulfillmentTrend.textContent = Math.random() > 0.4 ? "▲ 2.9%" : "▲ 2.5%";

        // 2. Increment throughput metrics logically
        baseThroughput += Math.floor(Math.random() * 4) + 1;
        elementThroughput.textContent = baseThroughput.toLocaleString();

        // 3. Roll minor variations to auxiliary stats
        elementAccuracy.textContent = (98.9 + Math.random() * 0.3).toFixed(1) + "%";
        const randomMinutes = Math.floor(Math.random() * 8) + 10;
        elementDockCycle.textContent = `2h ${randomMinutes}m`;

        // 4. Transform Spark charts heights randomly
        sparkbars.forEach(bar => {
            bar.style.height = `${Math.floor(Math.random() * 70) + 25}%`;
        });

        // 5. Mutate node system connection weights duration indicators
        document.getElementById('duration-01-02').textContent = `00:18:${Math.floor(Math.random() * 40) + 10}`;
        document.getElementById('duration-02-03').textContent = `00:12:${Math.floor(Math.random() * 30) + 15}`;
        document.getElementById('duration-03-04').textContent = `00:24:${Math.floor(Math.random() * 50) + 10}`;
        document.getElementById('duration-07-08').textContent = `00:11:${Math.floor(Math.random() * 25) + 20}`;

        // 6. Mutate machine state blocks dynamically (Altering node classes safely)
        const node11 = document.getElementById('node-11');
        if (Math.random() > 0.5) {
            node11.className = "node-block status-delay";
        } else {
            node11.className = "node-block status-normal";
        }

        // 7. Calculate Right Gauge positions and impacts
        const coreImpactFactor = -11.0 - (Math.random() * 3.5);
        gaugeText.textContent = `${coreImpactFactor.toFixed(1)}%`;

        // Gauge angle translation (maps data metrics logically to visual rotation arcs)
        const targetRotationAngle = Math.abs(coreImpactFactor) * 5.5;
        gaugeElement.style.setProperty('--gauge-rotation', `${targetRotationAngle}deg`);

        // Step update global totals
        baseLostOrders += Math.random() > 0.7 ? 1 : 0;
        baseDelayedOrders += Math.random() > 0.5 ? 1 : 0;
        baseOnTrackOrders += Math.floor(Math.random() * 3) + 1;

        lostOrdersText.textContent = baseLostOrders.toLocaleString();
        delayedOrdersText.textContent = baseDelayedOrders.toLocaleString();
        onTrackOrdersText.textContent = baseOnTrackOrders.toLocaleString();

        // 8. Rebalance Stack distribution proportions variables
        const putawayPct = Math.floor(Math.random() * 6) + 28; // 28-34
        const pickingPct = Math.floor(Math.random() * 4) + 26;  // 26-30
        const loadingPct = Math.floor(Math.random() * 4) + 16;  // 16-20
        const balancePct = 100 - (putawayPct + pickingPct + loadingPct);

        distVal1.textContent = `${putawayPct}%`;
        distVal2.textContent = `${pickingPct}%`;
        distVal3.textContent = `${loadingPct}%`;

        const childSlices = distributionBar.querySelectorAll('span');
        if (childSlices.length === 4) {
            childSlices[0].style.width = `${putawayPct}%`;
            childSlices[1].style.width = `${pickingPct}%`;
            childSlices[2].style.width = `${loadingPct}%`;
            childSlices[3].style.width = `${balancePct}%`;
        }

        // Refresh pipeline barcode blocks visual
        refreshTimelineStrip();
    };

    // Initialize layout elements
    refreshTimelineStrip();
    performLiveTelemeterStep();

    // Secondary micro-timer loop tracking timeline indicator age strings
    setInterval(() => {
        secondsSinceSync++;
        syncIndicator.textContent = `Last Sync: ${secondsSinceSync}s ago`;
    }, 1000);

    // Primary loop engine cycle activation link execution loops
    setInterval(performLiveTelemeterStep, 2000);
};

// Bind to general initialization loops
document.addEventListener('DOMContentLoaded', () => {
    initIkshanaLiveEngine();
});

// ==========================================
// Rishi Industrial RAG Retrieval Pipeline Simulation
// ==========================================
const initRishiRagEngine = () => {
    const inputMain = document.getElementById('rag-chat-input');
    const inputFloating = document.getElementById('rag-floating-input');
    const submitTrigger = document.getElementById('rag-submit-trigger');
    const samplePills = document.querySelectorAll('.rag-sample-pill');

    const homeScreen = document.getElementById('rag-home-screen');
    const chatScreen = document.getElementById('rag-chat-screen');
    const chatHistory = document.getElementById('rag-chat-history');

    if (!inputMain || !chatHistory) return;

    // Factual RAG data response dictionary matrix mapped to EXACT preset keys
    const groundedKnowledgeBase = {
        "torque": {
            processing: "Scanning vector layers inside O&M-Manual-Spindle.pdf...",
            answer: "According to Section 4.12 (Spindle Maintenance), the primary spindle main cylinder locknut requires an exact installation seating torque value of <strong>245 Nm (±10 Nm)</strong>. Thread lubrication grade ISO-VG-32 must be lightly applied prior to executing tool validation sequences.",
            source: "O&M-Manual-Spindle.pdf • Page 142"
        },
        "pneumatic": {
            processing: "Parsing multi-layer structural geometries inside Pneumatic-Schematic-Line3.dwg...",
            answer: "The pneumatic thresholds documented on Layer 3 of the schematic index show an operating pressure range constraint of <strong>5.8 Bar to 6.4 Bar</strong> for Station 4 cells. System pressure drops below 5.5 Bar will cause standard PLC cycle faults.",
            source: "Pneumatic-Schematic-Line3.dwg • Node-Layer 3"
        },
        "safety": {
            processing: "Cross-referencing parameters inside SOP-Changeover-v2.docx...",
            answer: "If tool verification validation errors trigger during midnight calibration phases, safety protocols dictate an immediate line hard-halt. Operators must manually reference structural alignment alignment indicators in Step 3b before shifting back to Auto lines.",
            source: "SOP-Changeover-v2.docx • Section 7"
        }
    };

    const processRagQuery = (queryText) => {
        if (!queryText.trim()) return;

        // Hide landing canvas view, activate chat layout viewport
        homeScreen.style.display = 'none';
        chatScreen.style.display = 'flex';

        // 1. Append User Bubble element
        const userBubble = document.createElement('div');
        userBubble.className = 'r-bubble user';
        userBubble.textContent = queryText;
        chatHistory.appendChild(userBubble);

        // Clear entry variables strings
        inputMain.value = '';
        inputFloating.value = '';

        // 2. Strict Router Logic: Differentiate exact presets from arbitrary entries
        const normalizedText = queryText.toLowerCase();
        let matchedData = null;

        if (normalizedText.includes('torque') || normalizedText.includes('locknut')) {
            matchedData = groundedKnowledgeBase.torque;
        } else if (normalizedText.includes('pneumatic') || normalizedText.includes('pressure') || normalizedText.includes('dwg')) {
            matchedData = groundedKnowledgeBase.pneumatic;
        } else if (normalizedText.includes('safety') || normalizedText.includes('changeover')) {
            matchedData = groundedKnowledgeBase.safety;
        }

        // 3. Append temporary vector embedding lookup animation loop
        const processingBubble = document.createElement('div');
        processingBubble.className = 'r-bubble ai';
        processingBubble.style.opacity = '0.7';

        const loadingMessage = matchedData
            ? matchedData.processing
            : `Generating embeddings and searching cross-document vectors for: "${queryText}"...`;

        processingBubble.innerHTML = `
            <div class="rag-processing-msg">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: scrollLeft 1s linear infinite"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line></svg>
                ${loadingMessage}
            </div>
        `;
        chatHistory.appendChild(processingBubble);
        chatScreen.scrollTop = chatScreen.scrollHeight;

        // 4. Resolve the query path cleanly
        setTimeout(() => {
            processingBubble.remove();

            const responseBubble = document.createElement('div');
            responseBubble.className = 'r-bubble ai';

            if (matchedData) {
                // Return explicit grounded document answer
                responseBubble.innerHTML = `
                    <div class="ai-title">
                        <img src="./assets/images/rishi-product-logo.png" alt="Rishi logo">
                    </div>
                    <p>${matchedData.answer}</p>
                    <span class="rag-citation-badge" title="Grounded reference verification source file location link">${matchedData.source}</span>
                `;
            } else {
                // Return clean, realistic enterprise fallback error for custom typing scenarios
                responseBubble.innerHTML = `
                    <div class="ai-title">
                        <img src="./assets/images/rishi-product-logo.png" alt="Rishi logo">
                    </div>
                    <p>I recognized your custom query regarding this asset, but to extract those parameters, Rishi requires an active data stream or document directory synchronization connection.</p>
                    <a href="mailto:swaruph@linecraft.ai" class="r-waitlist-btn">Connect with us to get started</a>
                `;
            }

            chatHistory.appendChild(responseBubble);
            chatScreen.scrollTop = chatScreen.scrollHeight;
        }, 1300); // 1.3s delay makes vector-scanning feel highly analytical and deep
    };

    // Form submission action triggers
    submitTrigger.addEventListener('click', () => processRagQuery(inputMain.value));

    inputMain.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processRagQuery(inputMain.value);
    });

    inputFloating.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processRagQuery(inputFloating.value);
    });

    // Sample question pill selection handlers
    samplePills.forEach(pill => {
        pill.addEventListener('click', () => {
            processRagQuery(pill.textContent);
        });
    });
};

// Bind execution flow logic safely to global engine lifecycle
document.addEventListener('DOMContentLoaded', () => {
    initRishiRagEngine();
});

// ==========================================
// Article Table of Contents ScrollSpy & Click Handler
// ==========================================
const initArticleTocSpy = () => {
    const tocLinks = document.querySelectorAll('.a-toc-list .toc-link');
    if (!tocLinks.length) return;

    // Collect all targets corresponding to TOC href anchors (#section-1, #section-2, etc.)
    const targets = [];
    tocLinks.forEach(link => {
        const id = link.getAttribute('href');
        if (id && id.startsWith('#')) {
            const targetEl = document.querySelector(id);
            if (targetEl) targets.push(targetEl);
        }
    });

    if (!targets.length) return;

    // Function to set the active link
    const setActiveLink = (id) => {
        tocLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    };

    // 1. Click Listener for instant active state update
    tocLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').replace('#', '');
            setActiveLink(targetId);
        });
    });

    // 2. IntersectionObserver to detect currently visible section while scrolling
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -60% 0px', // Trigger near top portion of viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.id);
            }
        });
    }, observerOptions);

    targets.forEach(target => sectionObserver.observe(target));
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initArticleTocSpy();
});

// ==========================================
// Consult an Expert Outlook Modal Controller
// ==========================================
const initExpertModal = () => {
    const modal = document.getElementById('expert-modal');
    const closeBtn = document.getElementById('close-modal-btn');
    const successCloseBtn = document.getElementById('success-close-btn');
    const bookingForm = document.getElementById('booking-form');
    const successState = document.getElementById('booking-success');
    const dateInput = document.getElementById('booking-date');
    const slotsContainer = document.getElementById('slots-container');
    const submitBtn = document.getElementById('book-slot-btn');

    if (!modal) return;

    let selectedSlotTime = null;

    // Set min date on date picker to Today
    const todayStr = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', todayStr);

    // 1. Open Modal Trigger - Intercept all "Consult an Expert" links/buttons
    document.querySelectorAll('a[href^="mailto:swaruph@linecraft.ai"], .desktop-cta, .footer-primary-btn').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    // 2. Close Modal Function
    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        setTimeout(() => {
            bookingForm.reset();
            bookingForm.style.display = 'flex';
            successState.style.display = 'none';
            slotsContainer.innerHTML = '<p class="slots-placeholder">Please select a date to view available time slots.</p>';
            submitBtn.disabled = true;
            selectedSlotTime = null;
        }, 300);
    };

    closeBtn?.addEventListener('click', closeModal);
    successCloseBtn?.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // 3. Fetch Free Slots on Date Selection
    dateInput.addEventListener('change', async (e) => {
        const dateVal = e.target.value;
        if (!dateVal) return;

        slotsContainer.innerHTML = '<p class="slots-placeholder">Checking Outlook calendar availability...</p>';
        submitBtn.disabled = true;
        selectedSlotTime = null;

        try {
            // Call your Vercel Serverless Function endpoint
            const res = await fetch(`/api/get-slots?date=${dateVal}`);

            // DEMO FALLBACK: If API endpoint is not live yet, generate mock 60-min slots
            const data = res.ok ? await res.json() : getMockSlots(dateVal);

            if (!data.slots || data.slots.length === 0) {
                slotsContainer.innerHTML = '<p class="slots-placeholder">No 60-minute slots available for this date. Try another day.</p>';
                return;
            }

            // Render Slots Grid
            slotsContainer.innerHTML = '';
            data.slots.forEach(slot => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'slot-btn';
                btn.textContent = slot.displayTime; // e.g. "10:00 AM"
                btn.dataset.time = slot.isoTime;

                btn.addEventListener('click', () => {
                    document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    selectedSlotTime = slot.isoTime;
                    submitBtn.disabled = false;
                });

                slotsContainer.appendChild(btn);
            });

        } catch (err) {
            slotsContainer.innerHTML = '<p class="slots-placeholder">Error fetching slots. Please try again.</p>';
        }
    });

    // 4. Submit Booking Request
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!selectedSlotTime) return;

        submitBtn.disabled = true;
        submitBtn.textContent = "Booking Outlook Slot...";

        const payload = {
            startTime: selectedSlotTime,
            durationMinutes: 60,
            name: document.getElementById('user-name').value,
            email: document.getElementById('user-email').value,
            notes: document.getElementById('user-notes').value
        };

        try {
            const response = await fetch('/api/book-slot', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            // Transition UI to Success State
            bookingForm.style.display = 'none';
            successState.style.display = 'block';
        } catch (error) {
            alert('Failed to complete booking. Please try again.');
            submitBtn.disabled = false;
            submitBtn.textContent = "Confirm 60-Min Appointment";
        }
    });
};

// Fallback generator for testing UI layout before wiring Microsoft Graph API
const getMockSlots = (dateStr) => {
    return {
        slots: [
            { displayTime: "09:00 AM", isoTime: `${dateStr}T09:00:00Z` },
            { displayTime: "11:00 AM", isoTime: `${dateStr}T11:00:00Z` },
            { displayTime: "02:00 PM", isoTime: `${dateStr}T14:00:00Z` },
            { displayTime: "04:00 PM", isoTime: `${dateStr}T16:00:00Z` }
        ]
    };
};

document.addEventListener('DOMContentLoaded', () => {
    initExpertModal();
});

// Function to fetch available slots when date changes
async function fetchSlots(dateString) {
    try {
        const response = await fetch(`/api/get-slots?date=${dateString}`);
        const data = await response.json();

        if (data.slots) {
            console.log("Available 60-min slots:", data.slots);
            // Render slot buttons dynamically in your HTML modal
        }
    } catch (err) {
        console.error("Error loading slots:", err);
    }
}

// Function to submit booking form
async function submitBooking(bookingData) {
    try {
        const response = await fetch('/api/book-slot', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json();
        if (result.success) {
            // Show success message in modal
        }
    } catch (err) {
        console.error("Error booking slot:", err);
    }
}
