/**
 * Forms Enhancement Module
 * Real-time validation, credit card formatting, multi-step wizards
 *
 * Usage:
 *   <form data-validate>
 *     <input type="email" data-validate-rule="email" data-required="true">
 *     <div data-error-for="email">Invalid email</div>
 *   </form>
 */

(function() {
    'use strict';

    // Validation rules
    const validators = {
        email: {
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            pattern: /^[\d\s\-\+\(\)]{10,}$/,
            message: 'Please enter a valid phone number'
        },
        url: {
            pattern: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
            message: 'Please enter a valid URL'
        },
        number: {
            pattern: /^\d+$/,
            message: 'Please enter a valid number'
        },
        card: {
            validate: (value) => validateCreditCard(value.replace(/\s/g, '')),
            message: 'Please enter a valid card number'
        }
    };

    // Luhn algorithm for credit card validation
    function validateCreditCard(number) {
        if (!/^\d{13,19}$/.test(number)) return false;

        let sum = 0;
        let isEven = false;

        for (let i = number.length - 1; i >= 0; i--) {
            let digit = parseInt(number[i], 10);

            if (isEven) {
                digit *= 2;
                if (digit > 9) digit -= 9;
            }

            sum += digit;
            isEven = !isEven;
        }

        return sum % 10 === 0;
    }

    // Detect card type from number
    function detectCardType(number) {
        const patterns = {
            visa: /^4/,
            mastercard: /^5[1-5]/,
            amex: /^3[47]/,
            discover: /^6(?:011|5)/,
            diners: /^3(?:0[0-5]|[68])/,
            jcb: /^(?:2131|1800|35)/
        };

        for (const [type, pattern] of Object.entries(patterns)) {
            if (pattern.test(number)) return type;
        }
        return null;
    }

    class FormValidator {
        constructor(form) {
            this.form = form;
            this.fields = form.querySelectorAll('[data-validate-rule], [data-required]');

            // Configuration
            this.config = {
                validateOn: form.getAttribute('data-validate-on') || 'blur',
                showSuccess: form.getAttribute('data-validate-show-success') !== 'false'
            };

            this.init();
        }

        init() {
            this.bindEvents();
            this.setupCreditCardFormatting();
        }

        bindEvents() {
            // Field validation
            this.fields.forEach(field => {
                const validateOn = field.getAttribute('data-validate-on') || this.config.validateOn;

                if (validateOn === 'input' || validateOn === 'both') {
                    field.addEventListener('input', this.debounce(() => this.validateField(field), 300));
                }
                if (validateOn === 'blur' || validateOn === 'both') {
                    field.addEventListener('blur', () => this.validateField(field));
                }
            });

            // Form submit
            this.form.addEventListener('submit', (e) => {
                if (!this.validateForm()) {
                    e.preventDefault();
                    this.focusFirstError();
                }
            });
        }

        setupCreditCardFormatting() {
            const cardInputs = this.form.querySelectorAll('[data-validate-rule="card"], [data-format="card"]');

            cardInputs.forEach(input => {
                input.addEventListener('input', (e) => {
                    let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');

                    // Detect card type
                    const cardType = detectCardType(value);
                    if (cardType) {
                        input.setAttribute('data-card-type', cardType);
                    }

                    // Format with spaces
                    if (cardType === 'amex') {
                        // AMEX: 4-6-5 format
                        value = value.replace(/(\d{4})(\d{6})(\d{5})/, '$1 $2 $3');
                    } else {
                        // Others: 4-4-4-4 format
                        value = value.match(/.{1,4}/g)?.join(' ') || value;
                    }

                    e.target.value = value;
                });

                // Set max length
                input.setAttribute('maxlength', '19');
            });

            // Expiry date formatting
            const expiryInputs = this.form.querySelectorAll('[data-format="expiry"]');
            expiryInputs.forEach(input => {
                input.addEventListener('input', (e) => {
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                    }
                    e.target.value = value;
                });
                input.setAttribute('maxlength', '5');
            });

            // CVV formatting
            const cvvInputs = this.form.querySelectorAll('[data-format="cvv"]');
            cvvInputs.forEach(input => {
                input.addEventListener('input', (e) => {
                    e.target.value = e.target.value.replace(/\D/g, '');
                });
                input.setAttribute('maxlength', '4');
            });
        }

        validateField(field) {
            const value = field.value.trim();
            const isRequired = field.hasAttribute('data-required') || field.hasAttribute('required');
            const rule = field.getAttribute('data-validate-rule');
            const customMessage = field.getAttribute('data-error-message');

            let isValid = true;
            let errorMessage = '';

            // Required check
            if (isRequired && !value) {
                isValid = false;
                errorMessage = customMessage || 'This field is required';
            }
            // Rule validation
            else if (value && rule && validators[rule]) {
                const validator = validators[rule];

                if (validator.validate) {
                    isValid = validator.validate(value);
                } else if (validator.pattern) {
                    isValid = validator.pattern.test(value);
                }

                if (!isValid) {
                    errorMessage = customMessage || validator.message;
                }
            }

            this.setFieldState(field, isValid, errorMessage);
            return isValid;
        }

        validateForm() {
            let isValid = true;

            this.fields.forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            return isValid;
        }

        setFieldState(field, isValid, errorMessage) {
            const errorEl = this.form.querySelector(`[data-error-for="${field.name || field.id}"]`) ||
                           field.parentElement.querySelector('.error-message');

            // Remove existing states
            field.classList.remove('error', 'success');

            if (!isValid) {
                field.classList.add('error');
                if (errorEl) {
                    errorEl.textContent = errorMessage;
                    errorEl.classList.remove('hidden');
                }
            } else {
                if (this.config.showSuccess && field.value.trim()) {
                    field.classList.add('success');
                }
                if (errorEl) {
                    errorEl.classList.add('hidden');
                }
            }
        }

        focusFirstError() {
            const firstError = this.form.querySelector('.error');
            if (firstError) {
                firstError.focus();
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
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

    // Multi-step wizard
    class MultiStepForm {
        constructor(form) {
            this.form = form;
            this.steps = form.querySelectorAll('[data-step]');
            this.prevBtn = form.querySelector('[data-step-prev]');
            this.nextBtn = form.querySelector('[data-step-next]');
            this.submitBtn = form.querySelector('[type="submit"]');
            this.progress = form.querySelector('[data-step-progress]');

            this.currentStep = 0;
            this.validator = new FormValidator(form);

            this.init();
        }

        init() {
            this.showStep(0);
            this.bindEvents();
        }

        bindEvents() {
            if (this.prevBtn) {
                this.prevBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.prev();
                });
            }

            if (this.nextBtn) {
                this.nextBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.next();
                });
            }
        }

        showStep(index) {
            this.steps.forEach((step, i) => {
                step.classList.toggle('active', i === index);
                step.hidden = i !== index;
            });

            this.currentStep = index;

            // Update navigation buttons
            if (this.prevBtn) {
                this.prevBtn.disabled = index === 0;
            }
            if (this.nextBtn) {
                this.nextBtn.style.display = index === this.steps.length - 1 ? 'none' : '';
            }
            if (this.submitBtn) {
                this.submitBtn.style.display = index === this.steps.length - 1 ? '' : 'none';
            }

            // Update progress
            if (this.progress) {
                const progressPercent = ((index + 1) / this.steps.length) * 100;
                this.progress.style.width = `${progressPercent}%`;
            }
        }

        validateCurrentStep() {
            const currentStepEl = this.steps[this.currentStep];
            const fields = currentStepEl.querySelectorAll('[data-validate-rule], [data-required]');
            let isValid = true;

            fields.forEach(field => {
                if (!this.validator.validateField(field)) {
                    isValid = false;
                }
            });

            return isValid;
        }

        prev() {
            if (this.currentStep > 0) {
                this.showStep(this.currentStep - 1);
            }
        }

        next() {
            if (this.validateCurrentStep()) {
                if (this.currentStep < this.steps.length - 1) {
                    this.showStep(this.currentStep + 1);
                }
            }
        }
    }

    // Order calculator for checkout
    class OrderCalculator {
        constructor(form) {
            this.form = form;
            this.basePrice = parseFloat(form.getAttribute('data-order-base') || 0);
            this.taxRate = parseFloat(form.getAttribute('data-order-tax-rate') || 0);

            this.subtotalEl = form.querySelector('[data-order-subtotal]');
            this.taxEl = form.querySelector('[data-order-tax]');
            this.totalEl = form.querySelector('[data-order-total]');

            this.init();
        }

        init() {
            this.bindEvents();
            this.calculate();
        }

        bindEvents() {
            // Order bumps
            const bumps = this.form.querySelectorAll('[data-order-bump]');
            bumps.forEach(bump => {
                bump.addEventListener('change', () => this.calculate());
            });

            // Quantity inputs
            const quantities = this.form.querySelectorAll('[data-order-quantity]');
            quantities.forEach(qty => {
                qty.addEventListener('input', () => this.calculate());
            });

            // Coupon
            const couponBtn = this.form.querySelector('[data-order-apply-coupon]');
            if (couponBtn) {
                couponBtn.addEventListener('click', () => this.applyCoupon());
            }
        }

        calculate() {
            let subtotal = this.basePrice;

            // Add order bumps
            const bumps = this.form.querySelectorAll('[data-order-bump]:checked');
            bumps.forEach(bump => {
                subtotal += parseFloat(bump.getAttribute('data-order-bump-price') || 0);
            });

            // Apply quantity
            const quantityEl = this.form.querySelector('[data-order-quantity]');
            if (quantityEl) {
                subtotal *= parseInt(quantityEl.value) || 1;
            }

            // Apply discount
            const discount = this.discount || 0;
            subtotal -= discount;

            // Calculate tax
            const tax = subtotal * this.taxRate;

            // Total
            const total = subtotal + tax;

            // Update display
            if (this.subtotalEl) this.subtotalEl.textContent = this.formatCurrency(subtotal);
            if (this.taxEl) this.taxEl.textContent = this.formatCurrency(tax);
            if (this.totalEl) this.totalEl.textContent = this.formatCurrency(total);

            // Dispatch event
            this.form.dispatchEvent(new CustomEvent('order-updated', {
                detail: { subtotal, tax, total, discount }
            }));
        }

        applyCoupon() {
            const couponInput = this.form.querySelector('[data-order-coupon]');
            if (!couponInput) return;

            const code = couponInput.value.trim().toUpperCase();
            const coupons = JSON.parse(this.form.getAttribute('data-order-coupons') || '{}');

            if (coupons[code]) {
                const coupon = coupons[code];
                if (coupon.type === 'percent') {
                    this.discount = this.basePrice * (coupon.value / 100);
                } else {
                    this.discount = coupon.value;
                }
                this.calculate();

                // Show success
                this.showCouponMessage('Coupon applied!', 'success');
            } else {
                this.discount = 0;
                this.calculate();
                this.showCouponMessage('Invalid coupon code', 'error');
            }
        }

        showCouponMessage(message, type) {
            const messageEl = this.form.querySelector('[data-order-coupon-message]');
            if (messageEl) {
                messageEl.textContent = message;
                messageEl.className = `coupon-message ${type}`;
            }
        }

        formatCurrency(amount) {
            return '$' + amount.toFixed(2);
        }
    }

    // Auto-initialize
    function initForms() {
        document.querySelectorAll('[data-validate]').forEach(form => {
            if (!form._validator) {
                form._validator = new FormValidator(form);
            }
        });

        document.querySelectorAll('[data-multistep]').forEach(form => {
            if (!form._multistep) {
                form._multistep = new MultiStepForm(form);
            }
        });

        document.querySelectorAll('[data-order-calculator]').forEach(form => {
            if (!form._calculator) {
                form._calculator = new OrderCalculator(form);
            }
        });
    }

    // Export
    window.FormValidator = FormValidator;
    window.MultiStepForm = MultiStepForm;
    window.OrderCalculator = OrderCalculator;
    window.initForms = initForms;
    window.detectCardType = detectCardType;

    // Auto-init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initForms);
    } else {
        initForms();
    }
})();
