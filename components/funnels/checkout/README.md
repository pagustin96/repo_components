# Checkout Components

Components for building conversion-optimized checkout pages.

## Components

1. **checkout-single-product.html** - Complete single product checkout page
2. **order-bump-section.html** - Add-on offer during checkout
3. **payment-form.html** - Payment details form with card/PayPal
4. **trust-badges.html** - Trust indicators and security badges
5. **guarantee-section.html** - Money-back guarantee displays
6. **order-summary.html** - Order summary with totals
7. **coupon-input.html** - Discount code input

## Usage

```html
{% include "components/funnels/checkout/checkout-single-product.html" %}
```

## Key Elements

### Order Bump
Increase AOV with relevant add-ons:
- Highlight the discount
- Use "Yes, add this" language
- Keep it simple - one checkbox
- Show value proposition clearly

### Trust Badges
Essential trust elements:
- SSL/security indicator
- Money-back guarantee
- Payment method logos
- Customer count/reviews

### Payment Form
Best practices:
- Card number formatting
- Real-time validation
- Multiple payment options
- Clear error messages

### Order Summary
Include:
- Product image and name
- Line items with prices
- Coupon code input
- Clear total

## Conversion Tips

1. Remove navigation - reduce distractions
2. Show security badges prominently
3. Display guarantee near buy button
4. Use progress indicators for multi-step
5. Offer multiple payment methods
6. Show what's included in purchase
7. Add urgency when appropriate
