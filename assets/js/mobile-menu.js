/**
 * Mobile Menu Module
 * Slide-in mobile navigation with focus trapping and responsive behavior
 *
 * Usage:
 *   <button data-mobile-menu-toggle="main-menu">Menu</button>
 *   <nav data-mobile-menu="main-menu" data-mobile-menu-direction="left">
 *     <button data-mobile-menu-close>Close</button>
 *     <a href="/">Home</a>
 *     <a href="/about">About</a>
 *   </nav>
 *   <div data-mobile-menu-backdrop="main-menu"></div>
 */

(function() {
    'use strict';

    class MobileMenu {
        constructor(element) {
            this.menu = element;
            this.menuId = element.getAttribute('data-mobile-menu');
            this.toggleBtns = document.querySelectorAll(`[data-mobile-menu-toggle="${this.menuId}"]`);
            this.closeBtn = element.querySelector('[data-mobile-menu-close]');
            this.backdrop = document.querySelector(`[data-mobile-menu-backdrop="${this.menuId}"]`);

            // Configuration
            this.config = {
                breakpoint: parseInt(element.getAttribute('data-mobile-menu-breakpoint') || '1024'),
                direction: element.getAttribute('data-mobile-menu-direction') || 'left',
                closeOnLinkClick: element.getAttribute('data-mobile-menu-close-on-click') !== 'false'
            };

            this.isOpen = false;
            this.previousActiveElement = null;

            this.init();
        }

        init() {
            this.setupStyles();
            this.bindEvents();
            this.handleResize();
        }

        setupStyles() {
            // Ensure menu has proper base styles
            if (!this.menu.style.position) {
                this.menu.style.position = 'fixed';
                this.menu.style.top = '0';
                this.menu.style.bottom = '0';
                this.menu.style.width = '280px';
                this.menu.style.maxWidth = '80vw';
                this.menu.style.zIndex = '1000';
                this.menu.style.transition = 'transform 0.3s ease-in-out';
                this.menu.style.overflowY = 'auto';

                if (this.config.direction === 'left') {
                    this.menu.style.left = '0';
                    this.menu.style.transform = 'translateX(-100%)';
                } else {
                    this.menu.style.right = '0';
                    this.menu.style.transform = 'translateX(100%)';
                }
            }

            // Backdrop styles
            if (this.backdrop && !this.backdrop.style.position) {
                this.backdrop.style.position = 'fixed';
                this.backdrop.style.top = '0';
                this.backdrop.style.left = '0';
                this.backdrop.style.right = '0';
                this.backdrop.style.bottom = '0';
                this.backdrop.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
                this.backdrop.style.zIndex = '999';
                this.backdrop.style.opacity = '0';
                this.backdrop.style.visibility = 'hidden';
                this.backdrop.style.transition = 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out';
            }
        }

        bindEvents() {
            // Toggle buttons
            this.toggleBtns.forEach(btn => {
                btn.addEventListener('click', () => this.toggle());
            });

            // Close button
            if (this.closeBtn) {
                this.closeBtn.addEventListener('click', () => this.close());
            }

            // Backdrop click
            if (this.backdrop) {
                this.backdrop.addEventListener('click', () => this.close());
            }

            // Close on escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            });

            // Close on link click
            if (this.config.closeOnLinkClick) {
                const links = this.menu.querySelectorAll('a');
                links.forEach(link => {
                    link.addEventListener('click', () => this.close());
                });
            }

            // Focus trap
            this.menu.addEventListener('keydown', (e) => {
                if (e.key === 'Tab' && this.isOpen) {
                    this.trapFocus(e);
                }
            });

            // Responsive behavior
            window.addEventListener('resize', this.debounce(() => this.handleResize(), 250));
        }

        handleResize() {
            if (window.innerWidth >= this.config.breakpoint) {
                // Desktop: close menu and reset styles
                if (this.isOpen) {
                    this.close();
                }
            }
        }

        toggle() {
            if (this.isOpen) {
                this.close();
            } else {
                this.open();
            }
        }

        open() {
            if (this.isOpen) return;

            this.previousActiveElement = document.activeElement;
            this.isOpen = true;

            // Update toggle buttons
            this.toggleBtns.forEach(btn => {
                btn.setAttribute('aria-expanded', 'true');
            });

            // Show menu
            this.menu.classList.add('open');
            this.menu.style.transform = 'translateX(0)';
            this.menu.setAttribute('aria-hidden', 'false');

            // Show backdrop
            if (this.backdrop) {
                this.backdrop.style.opacity = '1';
                this.backdrop.style.visibility = 'visible';
            }

            // Lock body scroll
            document.body.style.overflow = 'hidden';

            // Focus first focusable element
            const focusable = this.getFocusableElements();
            if (focusable.length > 0) {
                setTimeout(() => focusable[0].focus(), 300);
            }

            // Dispatch event
            this.menu.dispatchEvent(new CustomEvent('mobile-menu-open', {
                detail: { menuId: this.menuId }
            }));
        }

        close() {
            if (!this.isOpen) return;

            this.isOpen = false;

            // Update toggle buttons
            this.toggleBtns.forEach(btn => {
                btn.setAttribute('aria-expanded', 'false');
            });

            // Hide menu
            this.menu.classList.remove('open');
            if (this.config.direction === 'left') {
                this.menu.style.transform = 'translateX(-100%)';
            } else {
                this.menu.style.transform = 'translateX(100%)';
            }
            this.menu.setAttribute('aria-hidden', 'true');

            // Hide backdrop
            if (this.backdrop) {
                this.backdrop.style.opacity = '0';
                this.backdrop.style.visibility = 'hidden';
            }

            // Unlock body scroll
            document.body.style.overflow = '';

            // Restore focus
            if (this.previousActiveElement) {
                this.previousActiveElement.focus();
            }

            // Dispatch event
            this.menu.dispatchEvent(new CustomEvent('mobile-menu-close', {
                detail: { menuId: this.menuId }
            }));
        }

        getFocusableElements() {
            const selector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
            return Array.from(this.menu.querySelectorAll(selector))
                .filter(el => !el.disabled && el.offsetParent !== null);
        }

        trapFocus(e) {
            const focusable = this.getFocusableElements();
            if (focusable.length === 0) return;

            const firstElement = focusable[0];
            const lastElement = focusable[focusable.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }

        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }
    }

    // Auto-initialize
    function initMobileMenus() {
        document.querySelectorAll('[data-mobile-menu]').forEach(el => {
            if (!el._mobileMenu) {
                el._mobileMenu = new MobileMenu(el);
            }
        });
    }

    // Export
    window.MobileMenu = MobileMenu;
    window.initMobileMenus = initMobileMenus;

    // Auto-init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobileMenus);
    } else {
        initMobileMenus();
    }
})();
