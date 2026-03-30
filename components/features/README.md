# Features Components

A collection of feature showcase components for highlighting product capabilities, benefits, and differentiators.

## Components

### 1. Features Grid 3-Column (`features-grid-3col.html`)
Classic 3-column grid layout with icon, title, and description for each feature.

**Best for:** Product feature overviews, capability showcases

**Features:**
- Hover effects with icon color transitions
- Colored icon backgrounds
- Optional CTA at bottom

### 2. Features Alternating (`features-alternating.html`)
Zigzag layout with alternating image and content placement.

**Best for:** Detailed feature explanations, process flows

**Features:**
- Numbered steps
- Feature checklists
- Decorative background elements
- Image placeholders

### 3. Features Tabbed (`features-tabbed.html`)
Tab-based interface for organizing multiple feature categories.

**Best for:** Complex products, SaaS platforms with multiple modules

**Features:**
- Icon tabs
- Panel content with images
- Feature bullet lists
- Smooth transitions

### 4. Features Timeline (`features-timeline.html`)
Vertical timeline showing features as a process or journey.

**Best for:** How it works sections, onboarding flows, process explanations

**Features:**
- Centered timeline on desktop
- Left-aligned on mobile
- Color-coded steps
- Connecting line

### 5. Features Cards Hover (`features-cards-hover.html`)
Dark theme cards with colorful hover effects.

**Best for:** Modern tech products, SaaS landing pages

**Features:**
- Gradient hover overlays
- Icon scale animations
- Multi-colored accents
- Learn more links

### 6. Features Accordion (`features-accordion.html`)
Expandable accordion with feature details alongside an image.

**Best for:** Detailed feature explanations without overwhelming users

**Features:**
- Expand/collapse functionality
- Icon indicators
- Feature bullet points
- Side image with floating stats

### 7. Features Comparison (`features-comparison.html`)
Before/after or us vs. competitors comparison layout.

**Best for:** Conversion-focused pages, competitive differentiation

**Features:**
- Two-column comparison cards
- Visual distinction (red X vs green check)
- Results statistics
- Clear CTA

### 8. Features with Pattern (`features-with-pattern.html`)
Features section with decorative background patterns and blobs.

**Best for:** Premium products, design-focused brands

**Features:**
- Highlighted main feature
- Secondary features grid
- Background decorations
- Bottom stats bar

## Usage

### Basic Include
```html
{% include "components/features/features-grid-3col.html" %}
```

### With Context Variables (Django)
```html
{% include "components/features/features-grid-3col.html" with
    section_title="Our Features"
    section_subtitle="Discover what we offer"
%}
```

## Customization

### Colors
All feature components use CSS variables:

```css
:root {
    --color-primary: #3b82f6;
    --color-success: #22c55e;
    --color-accent: #f59e0b;
}
```

### Icons
Components use inline SVG icons from Heroicons. Replace with your own icons:

```html
<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <!-- Your icon path -->
</svg>
```

## JavaScript Dependencies

Some components require main.js for:
- Tab switching (`features-tabbed.html`)
- Accordion expand/collapse (`features-accordion.html`)

## Best Practices

1. **Limit features**: Show 3-6 features per section for clarity
2. **Use icons**: Visual cues help users scan content
3. **Be specific**: Focus on benefits, not just features
4. **Include proof**: Add stats or social proof when possible
5. **Add CTAs**: Guide users to learn more or take action

## Accessibility

All components include:
- Semantic HTML structure
- ARIA attributes for interactive elements
- Keyboard navigation support
- Sufficient color contrast
