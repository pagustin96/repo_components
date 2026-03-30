# Hero Components

A collection of hero section components for landing pages. These are typically placed at the top of the page and serve as the primary visual introduction to your site or product.

## Components

### 1. Hero Centered (`hero-centered.html`)
Classic centered hero with headline, description, CTAs, social proof, and optional screenshot.

**Best for:** SaaS products, apps, general landing pages

**Features:**
- Gradient background with decorative blurs
- Animated badge
- Social proof with avatars and ratings
- Hero image/screenshot placeholder

### 2. Hero Split (`hero-split.html`)
Two-column layout with content on one side and image/visual on the other.

**Best for:** Product showcases, B2B services, app launches

**Features:**
- Feature checklist
- Floating stat cards
- Trust badges row
- Responsive stacking

### 3. Hero Video Background (`hero-video-bg.html`)
Full-screen video background with content overlay.

**Best for:** Brand pages, product launches, immersive experiences

**Features:**
- Autoplay muted video
- Dark overlay for readability
- Video modal for additional content
- Stats row
- Scroll indicator

### 4. Hero Minimal (`hero-minimal.html`)
Clean, typography-focused hero with minimal distractions.

**Best for:** Portfolios, agencies, simple landing pages

**Features:**
- Multiple variants (left-aligned, centered, with accent)
- Email capture option
- Clean typography hierarchy

### 5. Hero with Form (`hero-with-form.html`)
Lead capture hero with integrated signup form.

**Best for:** Lead generation, B2B, free trial signups

**Features:**
- Embedded lead capture form
- Benefits list
- Trust indicators
- Gradient background

### 6. Hero with Search (`hero-with-search.html`)
Search-focused hero for directories and marketplaces.

**Best for:** Real estate, job boards, directories, marketplaces

**Features:**
- Multi-field search form
- Category tabs
- Popular searches
- Stats bar

### 7. Hero Slider (`hero-slider.html`)
Carousel hero with multiple slides.

**Best for:** E-commerce, fashion, multi-product showcases

**Features:**
- Auto-advancing slides
- Navigation arrows
- Dot indicators
- Touch support
- Progress bar

### 8. Hero with Stats (`hero-with-stats.html`)
Hero section with prominent statistics.

**Best for:** Established businesses, B2B, enterprise

**Features:**
- Multiple stat displays
- Floating stat cards
- Dashboard preview
- Extended stats bar

### 9. Hero Parallax (`hero-parallax.html`)
Hero with parallax scrolling effects.

**Best for:** Creative agencies, modern brands, portfolios

**Features:**
- Multi-layer parallax
- Gradient overlays
- Floating decorations
- Glass-morphism cards

### 10. Hero Testimonial (`hero-testimonial.html`)
Hero featuring a prominent customer testimonial.

**Best for:** Trust-focused pages, case studies, social proof

**Features:**
- Large testimonial card
- Author details
- Client logos
- Decorative layered cards

## Usage

### Basic Include
```html
{% include "components/heroes/hero-centered.html" %}
```

### With Custom Variables (Django)
```html
{% include "components/heroes/hero-centered.html" with
    headline="Your Custom Headline"
    subheadline="Your description here"
    cta_text="Get Started"
    cta_url="/signup"
%}
```

## Customization

### Colors
All heroes use CSS variables for easy customization:

```css
:root {
    --color-primary: #3b82f6;
    --color-primary-dark: #2563eb;
    --color-accent: #f59e0b;
}
```

### Responsive Behavior
- All heroes are mobile-first responsive
- Images stack below content on mobile
- Font sizes scale appropriately
- CTAs become full-width on mobile

### Animations
Heroes include subtle animations:
- `animate-fade-in` - Fade in on load
- `animate-slide-up` - Slide up on load
- `animate-pulse` - Pulsing badges
- `animation-delay-*` - Staggered animations

## Best Practices

1. **Headlines**: Keep them concise (6-12 words), benefit-focused
2. **Descriptions**: 2-3 sentences max, focus on value proposition
3. **CTAs**: Use action verbs, limit to 2 buttons max
4. **Images**: Use high-quality, relevant visuals
5. **Social Proof**: Include real numbers and customer logos
6. **Mobile**: Test thoroughly on small screens

## JavaScript Dependencies

Some heroes require main.js for:
- Slider/carousel functionality
- Video modal
- Parallax scrolling
- Scroll animations

Make sure to include:
```html
<script src="/assets/js/main.js"></script>
```
