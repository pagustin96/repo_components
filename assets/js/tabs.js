/**
 * Tabs Module
 * Tab navigation with keyboard support and optional deep linking
 *
 * Usage:
 *   <div data-tabs data-tabs-deep-linking="true">
 *     <div role="tablist">
 *       <button data-tab-button data-tab="tab1">Tab 1</button>
 *       <button data-tab-button data-tab="tab2">Tab 2</button>
 *     </div>
 *     <div data-tab-panel data-tab="tab1">Content 1</div>
 *     <div data-tab-panel data-tab="tab2">Content 2</div>
 *   </div>
 */

(function() {
    'use strict';

    class Tabs {
        constructor(element) {
            this.container = element;
            this.buttons = element.querySelectorAll('[data-tab-button]');
            this.panels = element.querySelectorAll('[data-tab-panel]');

            if (this.buttons.length === 0 || this.panels.length === 0) return;

            // Configuration from data attributes
            this.config = {
                deepLinking: element.getAttribute('data-tabs-deep-linking') === 'true'
            };

            this.init();
        }

        init() {
            this.setupARIA();
            this.bindEvents();

            // Check for hash in URL
            if (this.config.deepLinking && window.location.hash) {
                const tabId = window.location.hash.slice(1);
                const tabButton = this.container.querySelector(`[data-tab="${tabId}"]`);
                if (tabButton) {
                    this.activateTab(tabId);
                    return;
                }
            }

            // Activate first tab or tab with 'active' class
            const activeButton = this.container.querySelector('[data-tab-button].active') ||
                                 this.buttons[0];
            if (activeButton) {
                this.activateTab(activeButton.getAttribute('data-tab'));
            }
        }

        setupARIA() {
            // Find or create tablist
            const tablist = this.container.querySelector('[role="tablist"]') ||
                           this.buttons[0]?.parentElement;
            if (tablist && !tablist.hasAttribute('role')) {
                tablist.setAttribute('role', 'tablist');
            }

            this.buttons.forEach((button, index) => {
                const tabId = button.getAttribute('data-tab');
                const panel = this.container.querySelector(`[data-tab-panel][data-tab="${tabId}"]`);

                if (!panel) return;

                // Button ARIA
                button.setAttribute('role', 'tab');
                button.setAttribute('aria-controls', `panel-${tabId}`);
                button.setAttribute('id', `tab-${tabId}`);
                button.setAttribute('tabindex', index === 0 ? '0' : '-1');

                // Panel ARIA
                panel.setAttribute('role', 'tabpanel');
                panel.setAttribute('id', `panel-${tabId}`);
                panel.setAttribute('aria-labelledby', `tab-${tabId}`);
                panel.setAttribute('tabindex', '0');
            });
        }

        bindEvents() {
            this.buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const tabId = button.getAttribute('data-tab');
                    this.activateTab(tabId);
                });
            });

            // Keyboard navigation
            this.container.addEventListener('keydown', (e) => {
                if (!e.target.hasAttribute('data-tab-button')) return;

                const currentIndex = Array.from(this.buttons).indexOf(e.target);
                let newIndex;

                switch (e.key) {
                    case 'ArrowLeft':
                        newIndex = currentIndex - 1;
                        if (newIndex < 0) newIndex = this.buttons.length - 1;
                        break;
                    case 'ArrowRight':
                        newIndex = currentIndex + 1;
                        if (newIndex >= this.buttons.length) newIndex = 0;
                        break;
                    case 'Home':
                        newIndex = 0;
                        break;
                    case 'End':
                        newIndex = this.buttons.length - 1;
                        break;
                    default:
                        return;
                }

                e.preventDefault();
                this.buttons[newIndex].focus();
                this.activateTab(this.buttons[newIndex].getAttribute('data-tab'));
            });

            // Deep linking - listen for hash changes
            if (this.config.deepLinking) {
                window.addEventListener('hashchange', () => {
                    const tabId = window.location.hash.slice(1);
                    if (tabId && this.container.querySelector(`[data-tab="${tabId}"]`)) {
                        this.activateTab(tabId, false);
                    }
                });
            }
        }

        activateTab(tabId, updateHash = true) {
            // Deactivate all tabs
            this.buttons.forEach(button => {
                button.classList.remove('active');
                button.setAttribute('aria-selected', 'false');
                button.setAttribute('tabindex', '-1');
            });

            this.panels.forEach(panel => {
                panel.classList.remove('active');
                panel.hidden = true;
            });

            // Activate selected tab
            const selectedButton = this.container.querySelector(`[data-tab-button][data-tab="${tabId}"]`);
            const selectedPanel = this.container.querySelector(`[data-tab-panel][data-tab="${tabId}"]`);

            if (selectedButton && selectedPanel) {
                selectedButton.classList.add('active');
                selectedButton.setAttribute('aria-selected', 'true');
                selectedButton.setAttribute('tabindex', '0');

                selectedPanel.classList.add('active');
                selectedPanel.hidden = false;

                // Update URL hash
                if (this.config.deepLinking && updateHash) {
                    history.replaceState(null, null, `#${tabId}`);
                }

                // Dispatch custom event
                this.container.dispatchEvent(new CustomEvent('tab-change', {
                    detail: { tabId, button: selectedButton, panel: selectedPanel }
                }));
            }
        }
    }

    // Auto-initialize
    function initTabs() {
        document.querySelectorAll('[data-tabs]').forEach(el => {
            if (!el._tabs) {
                el._tabs = new Tabs(el);
            }
        });
    }

    // Export for use in main.js
    window.Tabs = Tabs;
    window.initTabs = initTabs;

    // Auto-init on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTabs);
    } else {
        initTabs();
    }
})();
