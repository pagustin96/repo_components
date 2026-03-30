/**
 * Modal/Popup Module
 * Accessible modals with focus trapping and exit intent support
 *
 * Usage:
 *   <button data-modal-trigger="my-modal">Open Modal</button>
 *   <div data-modal="my-modal" class="modal-overlay">
 *     <div class="modal-content">
 *       <button data-modal-close>Close</button>
 *       <!-- content -->
 *     </div>
 *   </div>
 */

(function() {
    'use strict';

    class Modal {
        constructor(element) {
            this.modal = element;
            this.modalId = element.getAttribute('data-modal');
            this.triggers = document.querySelectorAll(`[data-modal-trigger="${this.modalId}"]`);
            this.closeButtons = element.querySelectorAll('[data-modal-close]');

            // Configuration from data attributes
            this.config = {
                exitIntent: element.getAttribute('data-modal-exit-intent') === 'true',
                closeOnBackdrop: element.getAttribute('data-modal-close-backdrop') !== 'false',
                closeOnEscape: element.getAttribute('data-modal-close-escape') !== 'false'
            };

            this.isOpen = false;
            this.previousActiveElement = null;
            this.exitIntentShown = false;

            this.init();
        }

        init() {
            this.setupARIA();
            this.bindEvents();

            if (this.config.exitIntent) {
                this.setupExitIntent();
            }
        }

        setupARIA() {
            this.modal.setAttribute('role', 'dialog');
            this.modal.setAttribute('aria-modal', 'true');
            this.modal.setAttribute('aria-hidden', 'true');

            // Find or set title
            const title = this.modal.querySelector('h1, h2, h3, [data-modal-title]');
            if (title) {
                const titleId = `modal-title-${this.modalId}`;
                title.setAttribute('id', titleId);
                this.modal.setAttribute('aria-labelledby', titleId);
            }
        }

        bindEvents() {
            // Triggers
            this.triggers.forEach(trigger => {
                trigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.open();
                });
            });

            // Close buttons
            this.closeButtons.forEach(button => {
                button.addEventListener('click', () => this.close());
            });

            // Backdrop click
            if (this.config.closeOnBackdrop) {
                this.modal.addEventListener('click', (e) => {
                    if (e.target === this.modal) {
                        this.close();
                    }
                });
            }

            // Escape key
            if (this.config.closeOnEscape) {
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && this.isOpen) {
                        this.close();
                    }
                });
            }

            // Focus trap
            this.modal.addEventListener('keydown', (e) => {
                if (e.key === 'Tab' && this.isOpen) {
                    this.trapFocus(e);
                }
            });
        }

        setupExitIntent() {
            // Check if already shown in this session
            const storageKey = `modal-exit-intent-${this.modalId}`;
            if (sessionStorage.getItem(storageKey)) {
                this.exitIntentShown = true;
                return;
            }

            document.addEventListener('mouseout', (e) => {
                if (this.exitIntentShown || this.isOpen) return;

                // Check if mouse left through top of viewport
                if (e.clientY < 10 && e.relatedTarget === null) {
                    this.exitIntentShown = true;
                    sessionStorage.setItem(storageKey, 'true');
                    this.open();
                }
            });
        }

        open() {
            if (this.isOpen) return;

            this.previousActiveElement = document.activeElement;
            this.isOpen = true;

            this.modal.classList.add('open');
            this.modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            // Focus first focusable element
            const focusable = this.getFocusableElements();
            if (focusable.length > 0) {
                focusable[0].focus();
            }

            // Dispatch event
            this.modal.dispatchEvent(new CustomEvent('modal-open', {
                detail: { modalId: this.modalId }
            }));
        }

        close() {
            if (!this.isOpen) return;

            this.isOpen = false;

            this.modal.classList.remove('open');
            this.modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';

            // Restore focus
            if (this.previousActiveElement) {
                this.previousActiveElement.focus();
            }

            // Dispatch event
            this.modal.dispatchEvent(new CustomEvent('modal-close', {
                detail: { modalId: this.modalId }
            }));
        }

        getFocusableElements() {
            const selector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
            return Array.from(this.modal.querySelectorAll(selector))
                .filter(el => !el.disabled && el.offsetParent !== null);
        }

        trapFocus(e) {
            const focusable = this.getFocusableElements();
            if (focusable.length === 0) return;

            const firstElement = focusable[0];
            const lastElement = focusable[focusable.length - 1];

            if (e.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }

    // Auto-initialize
    function initModals() {
        document.querySelectorAll('[data-modal]').forEach(el => {
            if (!el._modal) {
                el._modal = new Modal(el);
            }
        });
    }

    // Global open/close functions
    window.openModal = function(modalId) {
        const modal = document.querySelector(`[data-modal="${modalId}"]`);
        if (modal && modal._modal) {
            modal._modal.open();
        }
    };

    window.closeModal = function(modalId) {
        const modal = document.querySelector(`[data-modal="${modalId}"]`);
        if (modal && modal._modal) {
            modal._modal.close();
        }
    };

    // Export for use in main.js
    window.Modal = Modal;
    window.initModals = initModals;

    // Auto-init on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initModals);
    } else {
        initModals();
    }
})();
