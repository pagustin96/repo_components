# Stats Components

Statistics and metrics display components.

## Components

1. **stats-centered.html** - Centered statistics with multiple background variants
2. **stats-grid-icons.html** - Statistics with icons in grid layout
3. **stats-timeline.html** - Company milestones/growth timeline

## Usage

```html
{% include "components/stats/stats-centered.html" %}
```

## Number Animation

Add counter animation with JavaScript:

```html
<div data-counter="10000">10,000+</div>
```

```javascript
// Basic counter animation
const counters = document.querySelectorAll('[data-counter]');
counters.forEach(counter => {
    const target = parseInt(counter.dataset.counter);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            counter.textContent = target.toLocaleString() + '+';
            clearInterval(timer);
        } else {
            counter.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
});
```

## Customization

### Background Variants
- White: `bg-white`
- Gray: `bg-gray-50`
- Dark: `bg-gray-900` with white text
- Gradient: `bg-gradient-to-r from-primary-600 to-purple-600`

### Icon Colors
Match icon backgrounds to their meaning:
- Primary: General metrics
- Green: Success, uptime, positive
- Yellow: Ratings, awards
- Purple: Speed, performance

## Best Practices

- Use real, verifiable numbers
- Round large numbers for readability
- Include context (e.g., "monthly", "since 2020")
- Update stats regularly
- Consider adding "as of [date]" for transparency
