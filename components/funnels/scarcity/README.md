# Scarcity Components

Urgency and scarcity elements for conversion optimization.

## Components

1. **countdown-inline.html** - Inline countdown timers
2. **countdown-circular.html** - Circular/radial countdown timers
3. **limited-spots-badge.html** - Limited availability indicators
4. **stock-counter.html** - Stock level indicators
5. **flash-sale-banner.html** - Flash sale announcements
6. **exit-intent-popup.html** - Last chance offers
7. **sticky-countdown-bar.html** - Fixed countdown banners
8. **seasonal-urgency.html** - Holiday/event-based urgency

## Usage

```html
{% include "components/funnels/scarcity/countdown-inline.html" %}
```

## Countdown Timer

Use the countdown functionality from `main.js`:

```html
<div data-countdown="2025-12-31T23:59:59">
    <span data-countdown-days>00</span>
    <span data-countdown-hours>00</span>
    <span data-countdown-minutes>00</span>
    <span data-countdown-seconds>00</span>
</div>
```

## Scarcity Types

- Time-based (countdown timers)
- Quantity-based (stock counters)
- Access-based (limited spots)
- Seasonal (holiday sales)
- Flash sales (short windows)

## Best Practices

1. Use real, legitimate deadlines
2. Be honest about availability
3. Don't overuse urgency tactics
4. Make countdowns prominent but not annoying
5. Test different urgency messages
6. Combine with social proof for impact
