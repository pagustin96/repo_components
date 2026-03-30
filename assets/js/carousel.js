/**
 * Carousel/Slider Module
 * Enhanced slider functionality with auto-rotation, touch gestures, and keyboard navigation
 *
 * Usage:
 *   <div data-carousel data-carousel-interval="5000" data-carousel-auto="true">
 *     <div data-carousel-track>
 *       <div data-carousel-slide>Slide 1</div>
 *       <div data-carousel-slide>Slide 2</div>
 *     </div>
 *     <button data-carousel-prev>Previous</button>
 *     <button data-carousel-next>Next</button>
 *     <div data-carousel-dots></div>
 *   </div>
 */

(function() {
    'use strict';

    class Carousel {
        constructor(element) {
            this.container = element;
            this.track = element.querySelector('[data-carousel-track]');
            this.slides = element.querySelectorAll('[data-carousel-slide]');
            this.prevBtn = element.querySelector('[data-carousel-prev]');
            this.nextBtn = element.querySelector('[data-carousel-next]');
            this.dotsContainer = element.querySelector('[data-carousel-dots]');

            if (!this.track || this.slides.length === 0) return;

            // Configuration from data attributes
            this.config = {
                autoPlay: element.getAttribute('data-carousel-auto') !== 'false',
                interval: parseInt(element.getAttribute('data-carousel-interval') || '5000'),
                pauseOnHover: element.getAttribute('data-carousel-pause-on-hover') !== 'false',
                transition: element.getAttribute('data-carousel-transition') || 'slide',
                loop: element.getAttribute('data-carousel-loop') !== 'false'
            };

            this.currentIndex = 0;
            this.slideCount = this.slides.length;
            this.autoPlayTimer = null;
            this.isAnimating = false;

            this.init();
        }

        init() {
            this.setupSlides();
            this.createDots();
            this.bindEvents();

            if (this.config.autoPlay) {
                this.startAutoPlay();
            }

            // Set initial state
            this.goToSlide(0, false);
        }

        setupSlides() {
            // Set up slide styles based on transition type
            if (this.config.transition === 'slide') {
                this.track.style.display = 'flex';
                this.track.style.transition = 'transform 0.5s ease-in-out';
                this.slides.forEach(slide => {
                    slide.style.flex = '0 0 100%';
                    slide.style.minWidth = '100%';
                });
            } else if (this.config.transition === 'fade') {
                this.track.style.position = 'relative';
                this.slides.forEach((slide, index) => {
                    slide.style.position = index === 0 ? 'relative' : 'absolute';
                    slide.style.top = '0';
                    slide.style.left = '0';
                    slide.style.width = '100%';
                    slide.style.opacity = index === 0 ? '1' : '0';
                    slide.style.transition = 'opacity 0.5s ease-in-out';
                });
            }
        }

        createDots() {
            if (!this.dotsContainer) return;

            this.dotsContainer.innerHTML = '';
            this.slides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.className = 'carousel-dot';
                dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
                dot.setAttribute('data-slide-to', index);
                if (index === 0) dot.classList.add('active');
                this.dotsContainer.appendChild(dot);
            });

            this.dots = this.dotsContainer.querySelectorAll('.carousel-dot');
        }

        bindEvents() {
            // Navigation buttons
            if (this.prevBtn) {
                this.prevBtn.addEventListener('click', () => this.prev());
            }
            if (this.nextBtn) {
                this.nextBtn.addEventListener('click', () => this.next());
            }

            // Dots
            if (this.dots) {
                this.dots.forEach((dot, index) => {
                    dot.addEventListener('click', () => this.goToSlide(index));
                });
            }

            // Keyboard navigation
            this.container.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    this.prev();
                } else if (e.key === 'ArrowRight') {
                    this.next();
                }
            });

            // Make container focusable
            if (!this.container.hasAttribute('tabindex')) {
                this.container.setAttribute('tabindex', '0');
            }

            // Pause on hover
            if (this.config.pauseOnHover) {
                this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
                this.container.addEventListener('mouseleave', () => {
                    if (this.config.autoPlay) this.startAutoPlay();
                });
            }

            // Touch gestures
            this.setupTouchEvents();
        }

        setupTouchEvents() {
            let touchStartX = 0;
            let touchEndX = 0;
            let touchStartY = 0;
            let isSwiping = false;

            this.track.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
                touchStartY = e.changedTouches[0].screenY;
                isSwiping = true;
            }, { passive: true });

            this.track.addEventListener('touchmove', (e) => {
                if (!isSwiping) return;

                const touchCurrentX = e.changedTouches[0].screenX;
                const touchCurrentY = e.changedTouches[0].screenY;
                const diffX = Math.abs(touchCurrentX - touchStartX);
                const diffY = Math.abs(touchCurrentY - touchStartY);

                // If horizontal swipe is dominant, prevent vertical scroll
                if (diffX > diffY && diffX > 10) {
                    e.preventDefault();
                }
            }, { passive: false });

            this.track.addEventListener('touchend', (e) => {
                if (!isSwiping) return;
                isSwiping = false;

                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;

                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        this.next();
                    } else {
                        this.prev();
                    }
                }
            }, { passive: true });
        }

        goToSlide(index, animate = true) {
            if (this.isAnimating) return;

            // Handle loop
            if (this.config.loop) {
                if (index < 0) index = this.slideCount - 1;
                if (index >= this.slideCount) index = 0;
            } else {
                if (index < 0) index = 0;
                if (index >= this.slideCount) index = this.slideCount - 1;
            }

            if (index === this.currentIndex && animate) return;

            this.isAnimating = true;

            // Transition
            if (this.config.transition === 'slide') {
                if (!animate) this.track.style.transition = 'none';
                this.track.style.transform = `translateX(-${index * 100}%)`;
                if (!animate) {
                    // Force reflow
                    this.track.offsetHeight;
                    this.track.style.transition = 'transform 0.5s ease-in-out';
                }
            } else if (this.config.transition === 'fade') {
                this.slides[this.currentIndex].style.opacity = '0';
                this.slides[this.currentIndex].style.position = 'absolute';
                this.slides[index].style.opacity = '1';
                this.slides[index].style.position = 'relative';
            }

            // Update dots
            if (this.dots) {
                this.dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
            }

            // Update ARIA
            this.slides.forEach((slide, i) => {
                slide.setAttribute('aria-hidden', i !== index);
            });

            this.currentIndex = index;

            // Reset autoplay timer
            if (this.config.autoPlay) {
                this.stopAutoPlay();
                this.startAutoPlay();
            }

            setTimeout(() => {
                this.isAnimating = false;
            }, 500);
        }

        prev() {
            this.goToSlide(this.currentIndex - 1);
        }

        next() {
            this.goToSlide(this.currentIndex + 1);
        }

        startAutoPlay() {
            if (this.autoPlayTimer) return;
            this.autoPlayTimer = setInterval(() => this.next(), this.config.interval);
        }

        stopAutoPlay() {
            if (this.autoPlayTimer) {
                clearInterval(this.autoPlayTimer);
                this.autoPlayTimer = null;
            }
        }
    }

    // Auto-initialize
    function initCarousels() {
        document.querySelectorAll('[data-carousel]').forEach(el => {
            if (!el._carousel) {
                el._carousel = new Carousel(el);
            }
        });
    }

    // Export for use in main.js
    window.Carousel = Carousel;
    window.initCarousels = initCarousels;

    // Auto-init on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCarousels);
    } else {
        initCarousels();
    }
})();
