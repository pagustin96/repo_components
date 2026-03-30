/**
 * Countdown Timer Module
 * Flexible countdown timers with multiple display formats
 *
 * Usage:
 *   <div data-countdown data-countdown-end="2026-12-31T23:59:59Z" data-countdown-format="dhms">
 *     <span data-countdown-unit="days">00</span>
 *     <span data-countdown-unit="hours">00</span>
 *     <span data-countdown-unit="minutes">00</span>
 *     <span data-countdown-unit="seconds">00</span>
 *   </div>
 */

(function() {
    'use strict';

    class Countdown {
        constructor(element) {
            this.container = element;

            // Configuration from data attributes
            this.config = {
                endDate: element.getAttribute('data-countdown-end'),
                format: element.getAttribute('data-countdown-format') || 'dhms',
                expiredText: element.getAttribute('data-countdown-expired-text') || 'Expired',
                onExpired: element.getAttribute('data-countdown-on-expired')
            };

            if (!this.config.endDate) {
                console.warn('Countdown: No end date specified');
                return;
            }

            // Parse end date
            this.endTime = new Date(this.config.endDate).getTime();

            // Find display elements
            this.elements = {
                days: element.querySelector('[data-countdown-unit="days"]'),
                hours: element.querySelector('[data-countdown-unit="hours"]'),
                minutes: element.querySelector('[data-countdown-unit="minutes"]'),
                seconds: element.querySelector('[data-countdown-unit="seconds"]')
            };

            // For circular progress
            this.progressCircle = element.querySelector('[data-countdown-progress]');

            this.intervalId = null;
            this.isExpired = false;

            this.init();
        }

        init() {
            this.update();
            this.intervalId = setInterval(() => this.update(), 1000);
        }

        update() {
            const now = Date.now();
            const distance = this.endTime - now;

            if (distance <= 0) {
                this.expire();
                return;
            }

            const time = this.calculateTime(distance);
            this.display(time);
            this.updateProgress(distance);
        }

        calculateTime(distance) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            return { days, hours, minutes, seconds, total: distance };
        }

        display(time) {
            const format = this.config.format;

            if (this.elements.days && format.includes('d')) {
                this.elements.days.textContent = this.pad(time.days);
            }
            if (this.elements.hours && format.includes('h')) {
                // If no days shown, add days to hours
                const hours = format.includes('d') ? time.hours : time.days * 24 + time.hours;
                this.elements.hours.textContent = this.pad(hours);
            }
            if (this.elements.minutes && format.includes('m')) {
                this.elements.minutes.textContent = this.pad(time.minutes);
            }
            if (this.elements.seconds && format.includes('s')) {
                this.elements.seconds.textContent = this.pad(time.seconds);
            }

            // Dispatch update event
            this.container.dispatchEvent(new CustomEvent('countdown-update', {
                detail: time
            }));
        }

        updateProgress(distance) {
            if (!this.progressCircle) return;

            // Calculate progress percentage
            // Assume max time is 24 hours if not specified
            const maxTime = parseInt(this.container.getAttribute('data-countdown-max')) || 24 * 60 * 60 * 1000;
            const progress = Math.min(100, (distance / maxTime) * 100);

            this.progressCircle.style.strokeDasharray = `${progress}, 100`;
        }

        pad(num) {
            return String(num).padStart(2, '0');
        }

        expire() {
            if (this.isExpired) return;

            this.isExpired = true;
            clearInterval(this.intervalId);

            // Display expired text
            if (this.config.expiredText) {
                this.container.innerHTML = `<span class="countdown-expired">${this.config.expiredText}</span>`;
            }

            // Execute callback if specified
            if (this.config.onExpired) {
                const callback = window[this.config.onExpired];
                if (typeof callback === 'function') {
                    callback(this.container);
                }
            }

            // Dispatch expired event
            this.container.dispatchEvent(new CustomEvent('countdown-expired', {
                detail: { container: this.container }
            }));
        }

        destroy() {
            if (this.intervalId) {
                clearInterval(this.intervalId);
            }
        }

        // Reset countdown with new end date
        reset(newEndDate) {
            this.endTime = new Date(newEndDate).getTime();
            this.isExpired = false;

            if (!this.intervalId) {
                this.init();
            }
        }
    }

    // Auto-initialize
    function initCountdowns() {
        document.querySelectorAll('[data-countdown]').forEach(el => {
            if (!el._countdown) {
                el._countdown = new Countdown(el);
            }
        });
    }

    // Export for use in main.js
    window.Countdown = Countdown;
    window.initCountdowns = initCountdowns;

    // Auto-init on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCountdowns);
    } else {
        initCountdowns();
    }
})();
