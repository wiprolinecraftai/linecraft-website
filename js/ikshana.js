// ==========================================================
// Linecraft AI - Ikshana Product Page
// Page-specific widgets only: module sidebar scroll-spy and the
// blueprint workflow diagram. Shared nav/modal behavior lives in
// js/base.js.
// File: js/ikshana.js
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    // --- Module Sidebar Scroll Spy ---
    const modules = document.querySelectorAll('.module-card');
    const navLinks = document.querySelectorAll('.me-link');

    if (modules.length && navLinks.length && window.innerWidth >= 1024) {
        const moduleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    const activeId = entry.target.getAttribute('id');
                    const activeLink = document.querySelector(`.me-link[href="#${activeId}"]`);
                    if (activeLink) activeLink.classList.add('active');
                }
            });
        }, {
            root: null,
            rootMargin: '-30% 0px -30% 0px',
            threshold: 0
        });

        modules.forEach(mod => moduleObserver.observe(mod));
    }

    // --- Blueprint Workflow Diagram ---
    const rows = document.querySelectorAll('.hiw-step-row');
    const indicator = document.getElementById('bp-indicator');
    const footerText = document.getElementById('bp-footer-text');
    const nodes = document.querySelectorAll('.bp-node-element');
    const lines = document.querySelectorAll('.bp-connector-line');

    if (rows.length && nodes.length) {
        const workflowStates = {
            1: {
                title: 'Phase 1: Edge Sync',
                footer: 'Status: Secure connection formed. Edge container is polling registers at sub-second speeds. No PLC disruptions.',
                update: () => {
                    nodes[0].className = 'bp-node-element highlight-blue';
                    nodes[1].className = 'bp-node-element';
                    nodes[2].className = 'bp-node-element';
                    lines[0].className = 'bp-connector-line';
                    lines[1].className = 'bp-connector-line dashed';
                }
            },
            2: {
                title: 'Phase 2: Stream Flow',
                footer: 'Status: Telemetry parsing into internal ontologies. Storage write loops executing successfully.',
                update: () => {
                    nodes[0].className = 'bp-node-element highlight-blue';
                    nodes[1].className = 'bp-node-element highlight-blue';
                    nodes[2].className = 'bp-node-element';
                    lines[0].className = 'bp-connector-line highlight-active';
                    lines[1].className = 'bp-connector-line dashed';
                }
            },
            3: {
                title: 'Phase 3: Model Training',
                footer: 'Status: Neural structures mapping floor line constraints. Structural regression patterns initializing.',
                update: () => {
                    nodes[0].className = 'bp-node-element';
                    nodes[1].className = 'bp-node-element highlight-blue';
                    nodes[2].className = 'bp-node-element highlight-pink';
                    lines[0].className = 'bp-connector-line';
                    lines[1].className = 'bp-connector-line dashed highlight-active';
                }
            },
            4: {
                title: 'Phase 4: Metrics Render',
                footer: 'Status: Active dashboard instances syncing with calculated KPIs. High velocity execution loop stable.',
                update: () => {
                    nodes[0].className = 'bp-node-element highlight-blue';
                    nodes[1].className = 'bp-node-element highlight-blue';
                    nodes[2].className = 'bp-node-element highlight-blue';
                    lines[0].className = 'bp-connector-line highlight-active';
                    lines[1].className = 'bp-connector-line dashed highlight-active';
                }
            },
            5: {
                title: 'Phase 5: Auto Tuning',
                footer: 'Status: Prescriptive models broadcasting preventative task recommendations across client infrastructure.',
                update: () => {
                    nodes[0].className = 'bp-node-element highlight-pink';
                    nodes[1].className = 'bp-node-element highlight-blue';
                    nodes[2].className = 'bp-node-element highlight-pink';
                    lines[0].className = 'bp-connector-line highlight-active';
                    lines[1].className = 'bp-connector-line dashed highlight-active';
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

        rows.forEach(row => {
            row.addEventListener('click', (e) => {
                const step = parseInt(e.currentTarget.getAttribute('data-step'), 10);
                switchStep(step);
            });
        });

        switchStep(1);
    }
});
