# Content Components

General content display components.

## Components

1. **content-text-image.html** - Split content with text and image
2. **blog-grid.html** - Blog post cards grid
3. **faq-accordion.html** - Expandable FAQ section
4. **logos-clients.html** - Client/partner logo showcase
5. **process-steps.html** - How it works / Process explanation

## Usage

```html
{% include "components/content/faq-accordion.html" %}
```

## JavaScript Features

### FAQ Accordion
Uses the accordion functionality from `main.js`:

```html
<div data-accordion>
    <div data-accordion-item>
        <button data-accordion-trigger>Question</button>
        <div data-accordion-content>Answer</div>
    </div>
</div>
```

### Logo Scroll Animation
The scrolling logo bar uses CSS animation:

```css
@keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}
.animate-scroll {
    animation: scroll 20s linear infinite;
}
```

## Customization

### Image Positioning
For text-image sections, swap the order:
- Image left: Add `order-2 lg:order-1` to image, `order-1 lg:order-2` to text
- Image right: Default order

### Blog Categories
Use color-coded badges:
```html
<span class="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded">Category</span>
```

### Client Logos
- Use grayscale by default: `grayscale opacity-60`
- Color on hover: `hover:grayscale-0 hover:opacity-100`
- Replace placeholder SVGs with actual client logos

## Best Practices

- Keep FAQ answers concise
- Use high-quality, relevant images
- Limit process steps to 3-5
- Update blog content regularly
- Get permission before using client logos
