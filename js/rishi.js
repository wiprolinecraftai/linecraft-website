// ==========================================================
// Linecraft AI - Rishi Product Page
// Page-specific widget only: the interactive terminal demo.
// Shared nav/modal behavior lives in js/base.js.
// File: js/rishi.js
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('rishi-chat-input');
    const presetBtns = document.querySelectorAll('.r-preset-btn');
    const homeScreen = document.getElementById('rishi-home-screen');
    const chatScreen = document.getElementById('rishi-chat-screen');
    const chatHistory = document.getElementById('r-chat-history');

    if (!chatInput || !chatHistory) return;

    // Illustrative factory data responses for the demo presets
    const rishiAiDataMatrix = {
        'availability rca': {
            processing: 'Querying historical machine logs and tracking availability anomalies...',
            answer: 'Availability Root Cause Analysis indicates that line downtime over the past 24 hours was heavily driven by **STN_0030 (Fastening)**, which suffered a cyclic pneumatic seal pressure loss causing 42 minutes of cumulative downtime. This triggered upstream blockages at STN_0020 and starved downstream operations for an additional 18 minutes.'
        },
        'availability trend': {
            processing: 'Aggregating shift logs and rendering the line availability profile...',
            answer: "The line availability trend is currently rendering. Baseline line availability is holding steady at **91.5%**, showing a temporary drop down to **84.0%** during Thursday's Shift 2. This drop correlates exactly with an un-scheduled tool-head swap sequence executed at STN_0050."
        },
        'top 3 faults': {
            processing: 'Running a Pareto sorting loop on recent asset alarm registers...',
            answer: 'Here are the top 3 faults with the highest accumulated downtime across your line:<br><br>1. **Fault L2-402 (STN_0020):** E-Stop Interlock Loop Disconnect — *24 mins total downtime*.<br>2. **Fault L1-108 (STN_0050):** Low Hydraulic Fluid Level Warning — *18 mins total downtime*.<br>3. **Fault L2-711 (STN_0080):** Servo Indexer Overcurrent Trip — *14 mins total downtime*.'
        },
        'performance rca': {
            processing: 'Evaluating sub-second PLC cycle timers to map performance degradation...',
            answer: "Performance Root Cause Analysis has isolated a sub-second cycle time stretch at **STN_0040**. The station's Takt time expanded from its nominal engineering benchmark of 42.5s up to **46.2s** during high-volume production blocks. This was traced to a slight mechanical misalignment on the proximity switch array."
        },
        'generate daywise heatmap': {
            processing: 'Compiling cell matrix tracking data parameters into an hourly efficiency layout...',
            answer: 'The daywise cycle execution matrix has been compiled successfully. Performance drops are concentrated around **STN_0050** during late-night shift changeover intervals (between 23:30 and 00:30), pointing to a calibration bottleneck rather than a direct equipment failure mode.'
        },
        'highest cycles': {
            processing: 'Parsing index counters across all line stations...',
            answer: 'The top 3 assets recording the highest completed operational cycles for the current period are:<br><br>1. **STN_0010 (Receiving Feed):** 4,210 verified cycles.<br>2. **STN_0030 (Fastening Base):** 4,188 verified cycles.<br>3. **STN_0070 (Vision Inspection):** 4,180 verified cycles.'
        },
        'quality rca': {
            processing: 'Extracting parameter stamps and cross-referencing reject limits...',
            answer: 'Quality Root Cause Analysis indicates that recent line scrap rate variance was concentrated at **STN_0050 (Torque Assembly)** during Part Type B changeover cycles. The dynamic final torque limit repeatedly drifted by **+2.4 degrees** out of nominal tolerance limits, triggering structural automated test rejections.'
        },
        'quality bar graph': {
            processing: 'Aggregating first-time quality pass counts across all cells...',
            answer: 'The First-Time Quality (FTQ) yield metrics are compiled. The global line yield average is stable at **97.8%**. **STN_0050** remains the outlier trailing line parameters at an isolated **91.2% FTQ**, while all other stations are operating above a 99.1% pass rate baseline.'
        },
        'bad parts': {
            processing: 'Analyzing automatic sorting bins and vision rejection statistics...',
            answer: 'The top 3 assets driving reject counts and defective parts during the current shift are:<br><br>1. **STN_0050 (Torque Assembly):** 42 reject instances *(Thread slip anomalies)*.<br>2. **STN_0020 (Weld Cell):** 14 reject instances *(Porosity variance thresholds)*.<br>3. **STN_0060 (Press Unit):** 6 reject instances *(Dimensional tolerance errors)*.'
        }
    };

    const submitRishiQuery = (text) => {
        if (!text.trim()) return;

        homeScreen.style.display = 'none';
        chatScreen.style.display = 'flex';

        const userBubble = document.createElement('div');
        userBubble.className = 'r-bubble user';
        userBubble.textContent = text;
        chatHistory.appendChild(userBubble);

        chatInput.value = '';

        const cleanText = text.toLowerCase();
        let matchedPayload = null;

        if (cleanText.includes('availability rca')) matchedPayload = rishiAiDataMatrix['availability rca'];
        else if (cleanText.includes('availability trend')) matchedPayload = rishiAiDataMatrix['availability trend'];
        else if (cleanText.includes('top 3 faults')) matchedPayload = rishiAiDataMatrix['top 3 faults'];
        else if (cleanText.includes('performance rca')) matchedPayload = rishiAiDataMatrix['performance rca'];
        else if (cleanText.includes('heatmap')) matchedPayload = rishiAiDataMatrix['generate daywise heatmap'];
        else if (cleanText.includes('highest cycles')) matchedPayload = rishiAiDataMatrix['highest cycles'];
        else if (cleanText.includes('quality rca')) matchedPayload = rishiAiDataMatrix['quality rca'];
        else if (cleanText.includes('quality bar')) matchedPayload = rishiAiDataMatrix['quality bar graph'];
        else if (cleanText.includes('bad parts')) matchedPayload = rishiAiDataMatrix['bad parts'];

        const processingBubble = document.createElement('div');
        processingBubble.className = 'r-bubble ai';
        processingBubble.style.opacity = '0.7';

        const loadingMessage = matchedPayload
            ? matchedPayload.processing
            : `Connecting to factory data registers to extract metrics for: "${text}"...`;

        processingBubble.innerHTML = `
            <div style="color: #8b5cf6; font-family: monospace; font-size: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: pulseFade 1s ease-in-out infinite"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line></svg>
                ${loadingMessage}
            </div>
        `;
        chatHistory.appendChild(processingBubble);
        chatScreen.scrollTop = chatScreen.scrollHeight;

        setTimeout(() => {
            processingBubble.remove();

            const responseBubble = document.createElement('div');
            responseBubble.className = 'r-bubble ai';

            if (matchedPayload) {
                responseBubble.innerHTML = `
                    <div class="ai-title">
                        <img src="./assets/images/rishi-product-logo.png" alt="Rishi logo">
                    </div>
                    <p>${matchedPayload.answer}</p>
                `;
            } else {
                responseBubble.innerHTML = `
                    <div class="ai-title">
                        <img src="./assets/images/rishi-product-logo.png" alt="Rishi logo">
                    </div>
                    <p>I see your custom question regarding line efficiency parameters. To pull real-time metrics for this specific operational query, Rishi AI requires an active live edge-gateway connection to your facility's PLCs.</p>
                    <button type="button" class="r-waitlist-btn" data-open-modal="expert-modal">Consult an Expert to Connect Your Line</button>
                `;
            }

            chatHistory.appendChild(responseBubble);
            chatScreen.scrollTop = chatScreen.scrollHeight;
        }, 1100);
    };

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') submitRishiQuery(chatInput.value);
    });

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            submitRishiQuery(btn.textContent);
        });
    });
});
