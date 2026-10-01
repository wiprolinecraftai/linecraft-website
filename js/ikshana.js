// ==========================================================
// Linecraft AI - Ikshana Product Page
// Page-specific widgets only: module sidebar scroll-spy and the
// blueprint workflow diagram. Shared nav/modal behavior lives in
// js/base.js.
// File: js/ikshana.js
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    // --- Module Sidebar Scroll Spy ---
    const modules = document.querySelectorAll('.module-card, #mod-cycle-analysis, #mod-line-flow');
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
    const canvasContent = document.getElementById('bp-canvas-content');

    if (rows.length && canvasContent) {
        const workflowStates = {
            1: {
                title: 'Phase 1: Connect & Map',
                footer: '00:00:12.450 [INIT] Edge Appliance connected via Industrial Ethernet. 48 Station controllers & 12 buffers automatically discovered. PLC ladder logic untouched.',
                render: () => {
                    return `
                        <div class="bp-stage-layout phase-connect">
                            <div class="bp-col-sources">
                                <div class="bp-device-pill"><span class="bp-pill-dot green"></span> Siemens S7-1500</div>
                                <div class="bp-device-pill"><span class="bp-pill-dot green"></span> Rockwell ControlLogix</div>
                                <div class="bp-device-pill"><span class="bp-pill-dot green"></span> Beckhoff CX Series</div>
                            </div>
                            <div class="bp-bus-connector">
                                <div class="bp-bus-line forward"></div>
                                <span class="bp-bus-label">NON-INTRUSIVE MIRRORING</span>
                            </div>
                            <div class="bp-col-hub">
                                <div class="bp-hub-card active-hub">
                                    <div class="bp-hub-badge">EDGE APPLIANCE</div>
                                    <div class="bp-hub-title">Linecraft IIoT Core</div>
                                    <div class="bp-hub-meta">Topology Auto-Mapped</div>
                                    <div class="bp-hub-stats">
                                        <span>48 Stations</span>
                                        <span class="text-green">0 Code Changes</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                }
            },
            2: {
                title: 'Phase 2: Stream High-Frequency Signals',
                footer: '00:00:24.180 [STREAM] High-frequency register telemetry streaming at 1,000 Hz. 50,000 tags/sec normalized with millisecond-aligned timestamps.',
                render: () => {
                    return `
                        <div class="bp-stage-layout phase-stream">
                            <div class="bp-stream-visual">
                                <div class="bp-stream-header">
                                    <span class="bp-pulse-beacon"></span>
                                    <span>50,000 REGISTERS / SEC STREAMING</span>
                                    <span class="bp-rate-tag">1,000 Hz</span>
                                </div>
                                <div class="bp-data-matrix-bars">
                                    <div class="bp-bar-col"><div class="bp-bar-fill h-80"></div><span>OP10</span></div>
                                    <div class="bp-bar-col"><div class="bp-bar-fill h-95 alert"></div><span>OP20</span></div>
                                    <div class="bp-bar-col"><div class="bp-bar-fill h-60"></div><span>OP30</span></div>
                                    <div class="bp-bar-col"><div class="bp-bar-fill h-75"></div><span>BUF1</span></div>
                                    <div class="bp-bar-col"><div class="bp-bar-fill h-40"></div><span>BUF2</span></div>
                                </div>
                                <div class="bp-stream-footer">
                                    <div class="bp-spec-row">
                                        <span>Protocol: OPC-UA / MQTT</span>
                                        <span class="text-blue">TLS 1.3 Encrypted</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                }
            },
            3: {
                title: 'Phase 3: Mathematical Model of Line Flow',
                footer: '00:00:36.720 [MODEL] Discrete-event line transformation model compiled. (US Patent 11,468,216). Decoupling starvation and blocking from physical machine cycle states.',
                render: () => {
                    return `
                        <div class="bp-stage-layout phase-model">
                            <div class="bp-patent-callout-hud">
                                <span class="bp-patent-badge">U.S. PATENT 11,468,216 B2</span>
                                <span class="bp-patent-title">Physical System Mathematical Modeling Engine</span>
                            </div>
                            <div class="bp-model-grid">
                                <div class="bp-model-cell">
                                    <span class="cell-lbl">Machine Cycles</span>
                                    <strong>Discrete States</strong>
                                    <small>Pneumatics &amp; Tooling</small>
                                </div>
                                <div class="bp-model-arrow">⇄</div>
                                <div class="bp-model-cell active-engine">
                                    <span class="cell-lbl">Interactions</span>
                                    <strong class="text-green">Buffer Dynamics</strong>
                                    <small>Starvation Decoupled</small>
                                </div>
                                <div class="bp-model-arrow">→</div>
                                <div class="bp-model-cell">
                                    <span class="cell-lbl">System Pacing</span>
                                    <strong class="text-blue">Line Flow Model</strong>
                                    <small>Continuous Output</small>
                                </div>
                            </div>
                        </div>
                    `;
                }
            },
            4: {
                title: 'Phase 4: Isolate Transient Bottlenecks',
                footer: '00:00:48.330 [ALERT] Dynamic constraint pinpointed at Station OP20. Starvation at OP30 (-18s) and Blockage at OP10 (+14s) isolated as secondary ripple effects.',
                render: () => {
                    return `
                        <div class="bp-stage-layout phase-bottleneck">
                            <div class="bp-constraint-hud">
                                <div class="bp-hud-top">
                                    <span class="bp-alert-tag text-rose">PRIMARY BOTTLENECK IDENTIFIED</span>
                                    <span class="bp-loss-val text-rose">-14 JPH PENALTY</span>
                                </div>
                                <div class="bp-hud-station-card">
                                    <div class="stn-hud-header">
                                        <strong>OP20 · Robotic Torquing</strong>
                                        <span class="badge-red">52.0s Actual vs 44.0s Takt</span>
                                    </div>
                                    <div class="stn-hud-root">
                                        <span>Root Cause: Clearance Retract Over-travel (+8.0s)</span>
                                    </div>
                                </div>
                                <div class="bp-cascade-strip">
                                    <span class="cascade-item amber">OP10: Blocked (100% Healthy)</span>
                                    <span class="cascade-divider">·</span>
                                    <span class="cascade-item blue">OP30: Starved (100% Healthy)</span>
                                </div>
                            </div>
                        </div>
                    `;
                }
            },
            5: {
                title: 'Phase 5: Execute High-Gain Fixes',
                footer: '00:01:00.050 [SUCCESS] CI action plan executed: OP20 toolpath shaved by 8.2s. Line stabilized at 81 JPH (+19% throughput). $0 CapEx deployed.',
                render: () => {
                    return `
                        <div class="bp-stage-layout phase-action">
                            <div class="bp-action-outcome-card">
                                <div class="outcome-header">
                                    <div class="outcome-kicker">PRIORITIZED CI ACTION PLAN</div>
                                    <span class="badge-green">EXECUTED &amp; VERIFIED</span>
                                </div>
                                <div class="outcome-grid">
                                    <div class="outcome-stat">
                                        <span class="stat-lbl">Action Taken</span>
                                        <strong class="stat-text">OP20 Toolpath Optimized</strong>
                                        <span class="stat-sub text-green">-8.2s Shaved / Part</span>
                                    </div>
                                    <div class="outcome-stat">
                                        <span class="stat-lbl">Throughput Gain</span>
                                        <strong class="stat-text text-green">+13 JPH (+19%)</strong>
                                        <span class="stat-sub">81 JPH Sustained</span>
                                    </div>
                                    <div class="outcome-stat">
                                        <span class="stat-lbl">Financial Impact</span>
                                        <strong class="stat-text text-gold">$1.4M / Year</strong>
                                        <span class="stat-sub text-green">$0 CapEx Invested</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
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
                canvasContent.innerHTML = state.render();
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

    // --- Hero macOS Window & Looping Carousel Controller ---
    const heroCarousel = document.getElementById('hero-carousel');
    if (heroCarousel) {
        const slides = heroCarousel.querySelectorAll('.carousel-slide');
        const tabBtns = heroCarousel.querySelectorAll('.mac-tab-btn');
        const dots = heroCarousel.querySelectorAll('.carousel-dots .dot');
        const prevBtn = heroCarousel.querySelector('#carousel-prev');
        const nextBtn = heroCarousel.querySelector('#carousel-next');
        const loopToggle = heroCarousel.querySelector('#carousel-loop-toggle');
        const iconPause = loopToggle ? loopToggle.querySelector('.icon-pause') : null;
        const iconPlay = loopToggle ? loopToggle.querySelector('.icon-play') : null;
        const urlText = heroCarousel.querySelector('.mac-url-text');

        const slideUrls = [
            'ikshana.linecraft.ai/production/line-flow/overview',
            'ikshana.linecraft.ai/analytics/bottlenecks',
            'ikshana.linecraft.ai/diagnostics/cycle-progression',
            'ikshana.linecraft.ai/diagnostics/ab-variance',
            'ikshana.linecraft.ai/signals/io-timeline',
            'ikshana.linecraft.ai/analytics/24h-timeline'
        ];

        let currentSlide = 0;
        const totalSlides = slides.length;
        const SLIDE_DURATION = 5500; // 5.5 seconds per slide
        let isPaused = false;
        let isHovered = false;
        let startTime = performance.now();

        function updateProgress(progressPercent) {
            const activeTab = tabBtns[currentSlide];
            if (activeTab) {
                const bar = activeTab.querySelector('.tab-progress-bar');
                if (bar) bar.style.width = `${Math.min(progressPercent, 100)}%`;
            }
        }

        function setSlide(index) {
            // Reset all progress bars
            tabBtns.forEach(b => {
                const bar = b.querySelector('.tab-progress-bar');
                if (bar) bar.style.width = '0%';
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });

            currentSlide = (index + totalSlides) % totalSlides;

            slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
            if (tabBtns[currentSlide]) {
                tabBtns[currentSlide].classList.add('active');
                tabBtns[currentSlide].setAttribute('aria-selected', 'true');
            }
            dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));

            if (urlText && slideUrls[currentSlide]) {
                urlText.textContent = slideUrls[currentSlide];
            }

            startTime = performance.now();
        }

        function loop(timestamp) {
            if (!isPaused && !isHovered) {
                const elapsed = timestamp - startTime;
                const progress = (elapsed / SLIDE_DURATION) * 100;
                updateProgress(progress);

                if (elapsed >= SLIDE_DURATION) {
                    setSlide(currentSlide + 1);
                }
            }
            requestAnimationFrame(loop);
        }

        tabBtns.forEach((btn, i) => {
            btn.addEventListener('click', () => {
                setSlide(i);
            });
        });

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                setSlide(i);
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                setSlide(currentSlide - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                setSlide(currentSlide + 1);
            });
        }

        // Hover pause/resume so engineers can read telemetry without jumping
        heroCarousel.addEventListener('mouseenter', () => {
            isHovered = true;
        });

        heroCarousel.addEventListener('mouseleave', () => {
            if (isHovered) {
                isHovered = false;
                startTime = performance.now();
            }
        });

        // Manual play/pause toggle button in Mac header
        if (loopToggle) {
            loopToggle.addEventListener('click', () => {
                isPaused = !isPaused;
                if (iconPause && iconPlay) {
                    iconPause.style.display = isPaused ? 'none' : 'block';
                    iconPlay.style.display = isPaused ? 'block' : 'none';
                }
                if (!isPaused) {
                    startTime = performance.now();
                }
            });
        }

        // Initialize first slide and start loop
        setSlide(0);
        requestAnimationFrame(loop);
    }

    // --- Line Flow Interactive Simulation Scenarios ---
    const lfSection = document.querySelector('.lineflow-showcase-section');
    if (lfSection) {
        const scenarioBtns = lfSection.querySelectorAll('.lf-scenario-btn');
        const boxOp10 = document.getElementById('lf-box-op10');
        const pillOp10 = document.getElementById('lf-pill-op10');
        const speedOp10 = document.getElementById('lf-meter-speed-op10');
        const stateOp10 = document.getElementById('lf-meter-state-op10');
        const healthOp10 = document.getElementById('lf-meter-health-op10');
        const flagOp10 = document.getElementById('lf-flag-op10');

        const boxBuf1 = document.getElementById('lf-box-buf1');
        const valBuf1 = document.getElementById('lf-val-buf1');
        const fillBuf1 = document.getElementById('lf-fill-buf1');
        const metaBuf1 = document.getElementById('lf-meta-buf1');

        const boxOp20 = document.getElementById('lf-box-op20');
        const pillOp20 = document.getElementById('lf-pill-op20');
        const speedOp20 = document.getElementById('lf-meter-speed-op20');
        const stateOp20 = document.getElementById('lf-meter-state-op20');
        const healthOp20 = document.getElementById('lf-meter-health-op20');
        const flagOp20 = document.getElementById('lf-flag-op20');

        const boxBuf2 = document.getElementById('lf-box-buf2');
        const valBuf2 = document.getElementById('lf-val-buf2');
        const fillBuf2 = document.getElementById('lf-fill-buf2');
        const metaBuf2 = document.getElementById('lf-meta-buf2');

        const boxOp30 = document.getElementById('lf-box-op30');
        const pillOp30 = document.getElementById('lf-pill-op30');
        const speedOp30 = document.getElementById('lf-meter-speed-op30');
        const stateOp30 = document.getElementById('lf-meter-state-op30');
        const healthOp30 = document.getElementById('lf-meter-health-op30');
        const flagOp30 = document.getElementById('lf-flag-op30');

        const exitRate = document.getElementById('lf-exit-rate');
        const exitTarget = document.getElementById('lf-exit-target');
        const exitPenalty = document.getElementById('lf-exit-penalty');

        const cardBadge = document.getElementById('lf-scenario-badge');
        const cardHeading = document.getElementById('lf-scenario-heading');
        const cardDesc = document.getElementById('lf-scenario-desc');
        const statCause = document.getElementById('lf-stat-cause');
        const statLoss = document.getElementById('lf-stat-loss');
        const statAction = document.getElementById('lf-stat-action');

        const scenarioConfigs = {
            ripple: {
                badge: 'SCENARIO 01 // THE RIPPLE EFFECT',
                heading: 'How One Bottleneck Silently Paralyzes Adjacent Stations',
                desc: 'OP20 is lagging behind takt by 8 seconds per part. Because manufacturing is an interconnected flow, Buffer 1 quickly saturates to 100%, forcing OP10 into <strong>Blocked</strong> status. Simultaneously, Buffer 2 completely empties, forcing OP30 into <strong>Starved</strong> status. Both OP10 and OP30 are 100% healthy, yet neither can produce parts.',
                statCause: 'OP20 Tool Clearance (+8s)',
                statLoss: '18.4% Production Drain',
                statLossClass: 'text-rose',
                statAction: 'Eliminated via Decoupling',
                statActionClass: 'text-green',
                apply: () => {
                    boxOp10.className = 'lf-station-box state-blocked';
                    pillOp10.className = 'lf-status-pill pill-blocked';
                    pillOp10.textContent = 'BLOCKED';
                    speedOp10.innerHTML = '28.4s <small>(Design 32s)</small>';
                    speedOp10.className = 'text-green';
                    stateOp10.textContent = '+14.2s Waiting Discharge';
                    stateOp10.className = 'text-amber';
                    healthOp10.textContent = '100% Operational';
                    healthOp10.className = 'text-muted';
                    flagOp10.textContent = 'Finished cycle, cannot discharge part';

                    boxBuf1.className = 'lf-buffer-box state-full';
                    valBuf1.textContent = '100% FULL';
                    valBuf1.className = 'lf-buf-val text-amber';
                    fillBuf1.style.width = '100%';
                    fillBuf1.style.backgroundColor = '#fbbf24';
                    metaBuf1.textContent = '12 / 12 Parts Queued';

                    boxOp20.className = 'lf-station-box state-constraint';
                    pillOp20.className = 'lf-status-pill pill-constraint';
                    pillOp20.textContent = 'PACING CONSTRAINT';
                    speedOp20.textContent = '52.0s';
                    speedOp20.className = 'text-rose';
                    stateOp20.textContent = '44.0s Target';
                    stateOp20.className = 'text-muted';
                    healthOp20.textContent = '+8.0s (118% Takt)';
                    healthOp20.className = 'text-rose';
                    flagOp20.textContent = 'Active constraint setting line speed';

                    boxBuf2.className = 'lf-buffer-box state-empty';
                    valBuf2.textContent = '0% EMPTY';
                    valBuf2.className = 'lf-buf-val text-blue';
                    fillBuf2.style.width = '0%';
                    fillBuf2.style.backgroundColor = '#3b82f6';
                    metaBuf2.textContent = '0 / 8 Parts Queued';

                    boxOp30.className = 'lf-station-box state-starved';
                    pillOp30.className = 'lf-status-pill pill-starved';
                    pillOp30.textContent = 'STARVED';
                    speedOp30.innerHTML = '34.0s <small>(Design 38s)</small>';
                    speedOp30.className = 'text-green';
                    stateOp30.textContent = '+18.0s Starved Idle';
                    stateOp30.className = 'text-blue';
                    healthOp30.textContent = '100% Ready (Zero Alarms)';
                    healthOp30.className = 'text-muted';
                    flagOp30.textContent = 'Idle waiting for OP20 discharge';

                    exitRate.innerHTML = '68 <span class="lf-unit">JPH</span>';
                    exitTarget.textContent = 'Target: 82 JPH';
                    exitPenalty.textContent = '-14 JPH Line Loss';
                    exitPenalty.className = 'lf-exit-penalty text-rose';
                }
            },
            decoupling: {
                badge: 'SCENARIO 02 // ROOT-CAUSE DECOUPLING',
                heading: 'Why Isolated OEE Wastes CapEx on the Wrong Machines',
                desc: 'Traditional OEE tools view machines in silos, scoring OP10 at 68% OEE and OP30 at 64% OEE. Maintenance teams waste hundreds of hours troubleshooting healthy assets. Linecraft Ikshana mathematically decouples starvation and blocking, proving that 100% of line loss originates from OP20\'s pacing deficit.',
                statCause: '1 Root Constraint (OP20)',
                statLoss: '3 Problem Assets (False)',
                statLossClass: 'text-amber',
                statAction: '>$250,000 CapEx Saved',
                statActionClass: 'text-green',
                apply: () => {
                    boxOp10.className = 'lf-station-box state-blocked';
                    pillOp10.className = 'lf-status-pill pill-blocked';
                    pillOp10.textContent = '68% OEE (MISDIAGNOSED)';
                    speedOp10.textContent = 'Reported: 32% "Loss"';
                    speedOp10.className = 'text-amber';
                    stateOp10.textContent = 'SCADA: "Unplanned Idle"';
                    stateOp10.className = 'text-amber';
                    healthOp10.textContent = 'Ikshana: 99.8% Healthy';
                    healthOp10.className = 'text-green';
                    flagOp10.textContent = 'False Alarm: Zero mechanical issues';

                    boxBuf1.className = 'lf-buffer-box state-full';
                    valBuf1.textContent = 'BLIND TO SCADA';
                    valBuf1.className = 'lf-buf-val text-muted';
                    fillBuf1.style.width = '100%';
                    fillBuf1.style.backgroundColor = '#f59e0b';
                    metaBuf1.textContent = 'Buffer State Ignored by OEE';

                    boxOp20.className = 'lf-station-box state-constraint';
                    pillOp20.className = 'lf-status-pill pill-constraint';
                    pillOp20.textContent = '94% OEE (FALSE OK)';
                    speedOp20.textContent = 'Looks Good in SCADA';
                    speedOp20.className = 'text-muted';
                    stateOp20.textContent = 'High Uptime Masks Slow Cycle';
                    stateOp20.className = 'text-rose';
                    healthOp20.textContent = 'Ikshana: Sole Pacing Bottleneck';
                    healthOp20.className = 'text-rose';
                    flagOp20.textContent = 'HIGH-ROI FOCUS: Fix OP20 Toolpath';

                    boxBuf2.className = 'lf-buffer-box state-empty';
                    valBuf2.textContent = 'BLIND TO SCADA';
                    valBuf2.className = 'lf-buf-val text-muted';
                    fillBuf2.style.width = '0%';
                    fillBuf2.style.backgroundColor = '#3b82f6';
                    metaBuf2.textContent = 'Buffer State Ignored by OEE';

                    boxOp30.className = 'lf-station-box state-starved';
                    pillOp30.className = 'lf-status-pill pill-starved';
                    pillOp30.textContent = '64% OEE (MISDIAGNOSED)';
                    speedOp30.textContent = 'Reported: 36% "Loss"';
                    speedOp30.className = 'text-blue';
                    stateOp30.textContent = 'SCADA: "Waiting Downtime"';
                    stateOp30.className = 'text-blue';
                    healthOp30.textContent = 'Ikshana: 100% Mechanically Sound';
                    healthOp30.className = 'text-green';
                    flagOp30.textContent = 'False Alarm: Zero maintenance needed';

                    exitRate.innerHTML = '68 <span class="lf-unit">JPH</span>';
                    exitTarget.textContent = 'Target: 82 JPH';
                    exitPenalty.textContent = 'CapEx Misdirected to OP10/30';
                    exitPenalty.className = 'lf-exit-penalty text-amber';
                }
            },
            buffer: {
                badge: 'SCENARIO 03 // THROUGHPUT RECOVERY',
                heading: 'Dynamic Buffer Right-Sizing + Targeted Cycle Optimization',
                desc: 'By using Ikshana\'s line flow simulations, the plant re-sized Buffer 1 from 12 to 18 units and eliminated OP20\'s redundant robot clearance path (-8.2s). The line immediately stabilized at 81 JPH (+19% throughput gain) with zero new machinery purchases.',
                statCause: 'Cycle Harmonized (-8.2s)',
                statLoss: '+13 Finished JPH (+19%)',
                statLossClass: 'text-green',
                statAction: '$0 CapEx Required',
                statActionClass: 'text-green',
                apply: () => {
                    boxOp10.className = 'lf-station-box state-optimal';
                    pillOp10.className = 'lf-status-pill pill-optimal';
                    pillOp10.textContent = 'OPTIMAL FLOW';
                    speedOp10.innerHTML = '28.4s <small>(Design 32s)</small>';
                    speedOp10.className = 'text-green';
                    stateOp10.textContent = 'Buffer Absorbs Micro-Variance';
                    stateOp10.className = 'text-green';
                    healthOp10.textContent = '0s Blocked Latency';
                    healthOp10.className = 'text-green';
                    flagOp10.textContent = 'Continuous discharge into expanded buffer';

                    boxBuf1.className = 'lf-buffer-box state-optimal';
                    valBuf1.textContent = 'BALANCED (66%)';
                    valBuf1.className = 'lf-buf-val text-green';
                    fillBuf1.style.width = '66%';
                    fillBuf1.style.backgroundColor = '#10b981';
                    metaBuf1.textContent = '12 / 18 Parts (Optimized)';

                    boxOp20.className = 'lf-station-box state-optimal';
                    pillOp20.className = 'lf-status-pill pill-optimal';
                    pillOp20.textContent = 'PACING ALIGNED';
                    speedOp20.textContent = '43.8s Balanced';
                    speedOp20.className = 'text-green';
                    stateOp20.textContent = 'Takt: 44.0s (In Sync)';
                    stateOp20.className = 'text-green';
                    healthOp20.textContent = 'Toolpath Optimized (-8.2s)';
                    healthOp20.className = 'text-green';
                    flagOp20.textContent = 'Harmonized with target line takt';

                    boxBuf2.className = 'lf-buffer-box state-optimal';
                    valBuf2.textContent = 'BALANCED (50%)';
                    valBuf2.className = 'lf-buf-val text-green';
                    fillBuf2.style.width = '50%';
                    fillBuf2.style.backgroundColor = '#10b981';
                    metaBuf2.textContent = '4 / 8 Parts (Buffered)';

                    boxOp30.className = 'lf-station-box state-optimal';
                    pillOp30.className = 'lf-status-pill pill-optimal';
                    pillOp30.textContent = 'STEADY FEED';
                    speedOp30.innerHTML = '34.0s <small>(Design 38s)</small>';
                    speedOp30.className = 'text-green';
                    stateOp30.textContent = 'Continuous Infeed Available';
                    stateOp30.className = 'text-green';
                    healthOp30.textContent = '0s Starved Idle';
                    healthOp30.className = 'text-green';
                    flagOp30.textContent = 'Operating at 100% design capacity';

                    exitRate.innerHTML = '81 <span class="lf-unit">JPH</span>';
                    exitTarget.textContent = 'Target: 82 JPH';
                    exitPenalty.textContent = '+13 JPH Output Recovered';
                    exitPenalty.className = 'lf-exit-penalty text-green';
                }
            }
        };

        scenarioBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const scenario = btn.getAttribute('data-scenario');
                const config = scenarioConfigs[scenario];
                if (!config) return;

                scenarioBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                cardBadge.textContent = config.badge;
                cardHeading.textContent = config.heading;
                cardDesc.innerHTML = config.desc;

                statCause.textContent = config.statCause;
                statLoss.textContent = config.statLoss;
                statLoss.className = `lf-stat-val ${config.statLossClass || ''}`;
                statAction.textContent = config.statAction;
                statAction.className = `lf-stat-val ${config.statActionClass || ''}`;

                config.apply();

                // Update physical part tokens based on scenario
                const tokensBuf1 = document.querySelectorAll('#lf-tokens-buf1 .part-token');
                const tokensBuf2 = document.querySelectorAll('#lf-tokens-buf2 .part-token');
                if (scenario === 'ripple') {
                    tokensBuf1.forEach(t => t.className = 'part-token active');
                    tokensBuf2.forEach(t => t.className = 'part-token');
                } else if (scenario === 'decoupling') {
                    tokensBuf1.forEach(t => t.className = 'part-token active');
                    tokensBuf2.forEach(t => t.className = 'part-token');
                } else if (scenario === 'buffer') {
                    tokensBuf1.forEach((t, i) => t.className = i < 8 ? 'part-token active-green' : 'part-token');
                    tokensBuf2.forEach((t, i) => t.className = i < 4 ? 'part-token active-green' : 'part-token');
                }
            });
        });

        // --- Interactive Station Telemetry Inspector HUD Drawer ---
        const hud = document.getElementById('lf-station-hud');
        const hudClose = document.getElementById('hud-close-btn');
        const hudCode = document.getElementById('hud-stn-code');
        const hudName = document.getElementById('hud-stn-name');
        const hudCycle = document.getElementById('hud-cycle-metric');
        const hudTakt = document.getElementById('hud-takt-metric');
        const hudImpact = document.getElementById('hud-impact-text');
        const hudAction = document.getElementById('hud-action-desc');
        const hudTags = document.getElementById('hud-tags-row');

        const stationTelemetryData = {
            op10: {
                code: 'OP10 TELEMETRY DRILL-DOWN',
                name: 'Stamping & Forming Press',
                cycle: '28.4s',
                takt: '+14.2s Waiting Discharge',
                taktClass: 'text-amber',
                tags: ['DB101.DBD20: 28400ms', 'M_STATE: BLOCKED_DISCHARGE', 'ALM_ID: NONE', 'PART_PRESENT: TRUE'],
                impact: 'Mechanical forming finished in 28.4s (well inside 32s design). Asset is 100% healthy but blocked because Accumulator 1 is full.',
                action: 'Do not deploy maintenance to OP10. Clearing OP20 pacing constraint will eliminate 100% of OP10 idle blockage.'
            },
            buf1: {
                code: 'ACCUMULATOR 1 BUFFER TELEMETRY',
                name: 'In-Line Decoupling Buffer',
                cycle: '12 / 12 Parts',
                takt: '100% Buffer Saturation',
                taktClass: 'text-amber',
                tags: ['SENS_QUEUE_FULL: TRUE', 'FIFO_HEAD_WAIT: 14.2s', 'TRANSFER_STATUS: STALLED'],
                impact: 'Buffer queue full. Backpressure halts OP10 cycle discharge. Downstream pacing deficit preventing parts from indexing.',
                action: 'Expand accumulator headroom by 6 slots or optimize OP20 infeed gate.'
            },
            op20: {
                code: 'OP20 TELEMETRY DRILL-DOWN (PACING BOTTLENECK)',
                name: 'Multi-Spindle Robotic Torquing',
                cycle: '52.0s',
                takt: '+8.0s vs 44s Takt Target',
                taktClass: 'text-rose',
                tags: ['DB102.DBD40: 52000ms', 'M_STATE: RUNNING_OVERCYCLE', 'ALM_ID: NONE', 'TORQUE_PASS: 8/8'],
                impact: 'Sole governing bottleneck. High uptime masks slow mechanical clamp retraction, starving downstream bays and backing up upstream flow.',
                action: 'Harmonize spindle clamp sequence and robot return path to shave 8.2s from cycle time.'
            },
            buf2: {
                code: 'ACCUMULATOR 2 BUFFER TELEMETRY',
                name: 'In-Line Decoupling Buffer',
                cycle: '0 / 8 Parts',
                takt: '0% Starved Queue',
                taktClass: 'text-blue',
                tags: ['SENS_QUEUE_EMPTY: TRUE', 'DOWNSTREAM_STARVE: 18.0s', 'TRANSFER_STATUS: IDLE'],
                impact: 'Buffer depleted because OP20 is slow. Laser weld downstream receives zero WIP.',
                action: 'Buffer automatically fills once OP20 cycle pacing is stabilized.'
            },
            op30: {
                code: 'OP30 TELEMETRY DRILL-DOWN',
                name: 'Laser Weld & In-Line Inspection',
                cycle: '34.0s',
                takt: '+18.0s Starved Idle Time',
                taktClass: 'text-blue',
                tags: ['DB103.DBD12: 34000ms', 'M_STATE: STARVED_WAITING_PART', 'ALM_ID: NONE', 'LASER_READY: TRUE'],
                impact: 'Zero alarms, 100% laser beam source availability. Asset loses 18s every part cycle due to upstream starvation.',
                action: 'Prevent misdirected CapEx. OP30 requires zero mechanical overhaul.'
            },
            exit: {
                code: 'LINE EXIT YIELD TELEMETRY',
                name: 'Finished Production Pacing',
                cycle: '68 JPH',
                takt: '-14 JPH vs 82 Target',
                taktClass: 'text-rose',
                tags: ['LINE_TAKEOUT: 68_JPH', 'PEAK_DEMONSTRATED: 84_JPH', 'CAPACITY_HEADROOM: +16_JPH'],
                impact: 'Shift output constrained to 68 JPH. Shopfloor demonstrated flow potential proves 84 JPH is physically attainable on this exact tooling.',
                action: 'Recover $1.4M/yr capacity value by eliminating OP20 overcycle delay.'
            }
        };

        const inspectableElements = lfSection.querySelectorAll('[data-station]');
        inspectableElements.forEach(el => {
            el.addEventListener('click', () => {
                const stnId = el.getAttribute('data-station');
                const data = stationTelemetryData[stnId];
                if (!data || !hud) return;

                hudCode.textContent = data.code;
                hudName.textContent = data.name;
                hudCycle.textContent = data.cycle;
                hudTakt.textContent = data.takt;
                hudTakt.className = `hud-metric-sub ${data.taktClass || ''}`;
                hudImpact.textContent = data.impact;
                hudAction.textContent = data.action;

                hudTags.innerHTML = data.tags.map(t => `<code>${t}</code>`).join('');
                hud.style.display = 'block';
                hud.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
        });

        if (hudClose && hud) {
            hudClose.addEventListener('click', () => {
                hud.style.display = 'none';
            });
        }
    }

    // --- Dual-Persona Workspace Tab Switcher ---
    const personaBtns = document.querySelectorAll('.persona-tab-btn');
    const personaPanes = document.querySelectorAll('.persona-pane');

    if (personaBtns.length && personaPanes.length) {
        personaBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const persona = btn.getAttribute('data-persona');
                personaBtns.forEach(b => b.classList.remove('active'));
                personaPanes.forEach(p => p.classList.remove('active'));

                btn.classList.add('active');
                const targetPane = document.getElementById(`pane-${persona}`);
                if (targetPane) {
                    targetPane.classList.add('active');
                }
            });
        });
    }
});
