# Pricing Components

Pricing display components for SaaS and product pages.

## Components

1. **pricing-cards.html** - Three-tier pricing cards with highlighted option
2. **pricing-table.html** - Detailed comparison table
3. **pricing-toggle.html** - Monthly/Annual toggle with pricing cards
4. **pricing-simple.html** - Minimal single-tier or two-tier pricing

## Usage

```html
{% include "components/pricing/pricing-cards.html" %}
```

## JavaScript Features

### Pricing Toggle
The toggle component updates prices dynamically:

```html
<span data-price-monthly="19" data-price-annual="15">$19</span>
```

Data attributes:
- `data-pricing-toggle` - Toggle container
- `data-toggle-option="monthly|annual"` - Toggle buttons
- `data-price-monthly` / `data-price-annual` - Price values
- `data-annual-note` - Annual billing note (shown when annual is selected)

## Customization

### Highlighting Popular Plan
Add visual emphasis to the recommended plan:

```html
<div class="bg-primary-600 rounded-2xl p-8 relative scale-105">
    <div class="absolute -top-4 left-1/2 -translate-x-1/2">
        <span class="bg-yellow-400 text-yellow-900 text-sm font-semibold px-4 py-1 rounded-full">
            Most Popular
        </span>
    </div>
    ...
</div>
```

### Check/X Icons
Use consistent icons for feature lists:

```html
<!-- Included -->
<svg class="w-5 h-5 text-green-500">
    <path d="M5 13l4 4L19 7"/>
</svg>

<!-- Not Included -->
<svg class="w-5 h-5 text-gray-300">
    <path d="M6 18L18 6M6 6l12 12"/>
</svg>
```

## Best Practices

- Highlight the recommended/popular plan
- Show clear feature comparisons
- Include trust signals (money-back guarantee, etc.)
- Make pricing easy to understand at a glance
- Use annual discount as an incentive
