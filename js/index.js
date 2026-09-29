// ==========================================================
// Linecraft AI - Homepage
// Page-specific widgets only: capabilities matrix tabs and the
// staggered testimonials carousel. Shared nav/modal behavior
// lives in js/base.js.
// File: js/index.js
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    // --- Capabilities Matrix Tabs ---
    const matrixTabs = document.querySelectorAll('.matrix-tab');
    const matrixPanels = document.querySelectorAll('.matrix-panel');

    matrixTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-tab');

            matrixTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            matrixPanels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    // --- Staggered Testimonial Viewport ---
    const track = document.getElementById('stagger-track');
    const prevBtn = document.getElementById('stagger-prev');
    const nextBtn = document.getElementById('stagger-next');

    if (track && prevBtn && nextBtn) {
        const testimonialsData = [
            { id: 0, testimonial: "Linecraft has proven to be a valuable digital companion in our journey toward faster line commissioning, data-driven decision-making and more predictable production.", by: "Head Designate, Control Software" },
            { id: 1, testimonial: "The Linecraft solution proves highly pertinent and powerful. Their reports boast exceptional clarity and ergonomics, further enhancing its value.", by: "Continuous Improvement Manager" },
            { id: 2, testimonial: "Before Linecraft, identifying cycle time losses and pinpointing inefficiencies required manually collecting PLC logs, robot counters and operator feedback.", by: "Head Designate, Control Software" },
            { id: 3, testimonial: "We swiftly achieved our target cycle time for the automatic stations with Linecraft AI", by: "Continuous Improvement Manager" },
            { id: 4, testimonial: "With Linecraft, automation suppliers and line builders now have real-time visibility into cycle time deviations, machine-level inefficiencies and fault patterns.", by: "Head Designate, Control Software" },
            { id: 5, testimonial: "Linecraft's unified insight enables our teams to pinpoint and resolve complex issues significantly faster, resulting in a notable reduction in equipment proving time.", by: "Continuous Improvement Manager" },
            { id: 6, testimonial: "Linecraft has proven to be a valuable digital companion in our journey toward faster line commissioning, data-driven decision-making and more predictable production.", by: "Head Designate, Control Software" },
            { id: 7, testimonial: "The Linecraft solution proves highly pertinent and powerful. Their reports boast exceptional clarity and ergonomics, further enhancing its value.", by: "Continuous Improvement Manager" },
            { id: 8, testimonial: "Before Linecraft, identifying cycle time losses and pinpointing inefficiencies required manually collecting PLC logs, robot counters and operator feedback.", by: "Head Designate, Control Software" },
            { id: 9, testimonial: "We swiftly achieved our target cycle time for the automatic stations with Linecraft AI", by: "Continuous Improvement Manager" },
            { id: 10, testimonial: "With Linecraft, automation suppliers and line builders now have real-time visibility into cycle time deviations, machine-level inefficiencies and fault patterns.", by: "Head Designate, Control Software" },
            { id: 11, testimonial: "Linecraft's unified insight enables our teams to pinpoint and resolve complex issues significantly faster, resulting in a notable reduction in equipment proving time.", by: "Continuous Improvement Manager" }
        ];

        let cardSize = window.innerWidth >= 640 ? 360 : 280;

        window.addEventListener('resize', () => {
            cardSize = window.innerWidth >= 640 ? 360 : 280;
            updateTestimonialDOM();
        });

        const domNodes = testimonialsData.map(item => {
            const card = document.createElement('div');
            card.innerHTML = `
        <p class="stagger-quote">"${item.testimonial}"</p>
        <span class="stagger-author">- ${item.by}</span>
      `;
            track.appendChild(card);
            return { id: item.id, el: card };
        });

        let order = testimonialsData.map(t => t.id);

        const handleShift = (steps) => {
            if (steps > 0) {
                for (let i = 0; i < steps; i++) order.push(order.shift());
            } else {
                for (let i = 0; i < Math.abs(steps); i++) order.unshift(order.pop());
            }
            updateTestimonialDOM();
        };

        const updateTestimonialDOM = () => {
            const len = order.length;
            order.forEach((id, index) => {
                const position = len % 2 !== 0 ? index - (len - 1) / 2 : index - len / 2;
                const isCenter = position === 0;
                const node = domNodes.find(n => n.id === id);
                const card = node.el;

                card.className = `stagger-card ${isCenter ? 'is-center' : 'is-side'}`;

                const translateX = (cardSize / 1.35) * position;
                const translateY = isCenter ? -30 : (position % 2 !== 0 ? 10 : -10);
                const rotate = isCenter ? 0 : (position % 2 !== 0 ? 2 : -2);

                card.style.width = `${cardSize}px`;
                card.style.height = `${cardSize * 0.72}px`;
                card.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`;

                card.onclick = () => {
                    if (position !== 0) handleShift(position);
                };
            });
        };

        prevBtn.onclick = () => handleShift(-1);
        nextBtn.onclick = () => handleShift(1);
        updateTestimonialDOM();
    }
});
