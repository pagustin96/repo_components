/**
 * Accordion Module
 * Collapsible accordion sections with smooth animations
 *
 * Usage:
 *   <div data-accordion data-accordion-single="true">
 *     <div data-accordion-item>
 *       <button data-accordion-header>Header 1</button>
 *       <div data-accordion-content>Content 1</div>
 *     </div>
 *   </div>
 */

(function() {
    'use strict';

    class Accordion {
        constructor(element) {
            this.container = element;
            this.items = element.querySelectorAll('[data-accordion-item]');

            if (this.items.length === 0) return;

            // Configuration from data attributes
            this.config = {
                singleMode: element.getAttribute('data-accordion-single') !== 'false',
                duration: parseInt(element.getAttribute('data-accordion-duration') || '300')
            };

            this.init();
        }

        init() {
            this.items.forEach((item, index) => {
                const header = item.querySelector('[data-accordion-header]');
                const content = item.querySelector('[data-accordion-content]');

                if (!header || !content) return;

                // Set up ARIA attributes
                const headerId = `accordion-header-${Date.now()}-${index}`;
                const contentId = `accordion-content-${Date.now()}-${index}`;

                header.setAttribute('id', headerId);
                header.setAttribute('aria-controls', contentId);
                content.setAttribute('id', contentId);
                content.setAttribute('aria-labelledby', headerId);
                content.setAttribute('role', 'region');

                // Set up content styles
                content.style.overflow = 'hidden';
                content.style.transition = `max-height ${this.config.duration}ms ease-in-out`;

                // Check if item should be open by default
                const isOpen = item.classList.contains('open');
                if (isOpen) {
                    header.setAttribute('aria-expanded', 'true');
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    header.setAttribute('aria-expanded', 'false');
                    content.style.maxHeight = '0';
                }

                // Bind click event
                header.addEventListener('click', () => this.toggle(item));

                // Keyboard support
                header.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.toggle(item);
                    }
                });

                // Make header focusable if not a button
                if (header.tagName !== 'BUTTON') {
                    header.setAttribute('tabindex', '0');
                    header.setAttribute('role', 'button');
                }
            });
        }

        toggle(item) {
            const header = item.querySelector('[data-accordion-header]');
            const content = item.querySelector('[data-accordion-content]');
            const isOpen = header.getAttribute('aria-expanded') === 'true';

            if (isOpen) {
                this.close(item);
            } else {
                // Close others in single mode
                if (this.config.singleMode) {
                    this.items.forEach(otherItem => {
                        if (otherItem !== item) {
                            this.close(otherItem);
                        }
                    });
                }
                this.open(item);
            }
        }

        open(item) {
            const header = item.querySelector('[data-accordion-header]');
            const content = item.querySelector('[data-accordion-content]');

            item.classList.add('open');
            header.setAttribute('aria-expanded', 'true');
            content.style.maxHeight = content.scrollHeight + 'px';

            // Update icon if present
            const icon = header.querySelector('[data-accordion-icon]');
            if (icon) {
                icon.style.transform = 'rotate(180deg)';
            }
        }

        close(item) {
            const header = item.querySelector('[data-accordion-header]');
            const content = item.querySelector('[data-accordion-content]');

            item.classList.remove('open');
            header.setAttribute('aria-expanded', 'false');
            content.style.maxHeight = '0';

            // Update icon if present
            const icon = header.querySelector('[data-accordion-icon]');
            if (icon) {
                icon.style.transform = 'rotate(0deg)';
            }
        }

        openAll() {
            this.items.forEach(item => this.open(item));
        }

        closeAll() {
            this.items.forEach(item => this.close(item));
        }
    }

    // Auto-initialize
    function initAccordions() {
        document.querySelectorAll('[data-accordion]').forEach(el => {
            if (!el._accordion) {
                el._accordion = new Accordion(el);
            }
        });
    }

    // Export for use in main.js
    window.Accordion = Accordion;
    window.initAccordions = initAccordions;

    // Auto-init on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAccordions);
    } else {
        initAccordions();
    }
})();
