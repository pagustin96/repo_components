# Landing Components Library

A comprehensive collection of **110+ production-ready HTML components** for landing pages, service pages, and sales funnels. Built with Tailwind CSS, CSS Variables, and minimal JavaScript.

## Features

- **110+ Components** - Navigation, heroes, features, testimonials, CTAs, forms, pricing, and more
- **Funnel-Optimized** - Scarcity, social proof, upsells, checkout, and conversion components
- **4 Complete Funnels** - Ready-to-use multi-page funnel templates
- **Mobile-First** - Responsive design for all screen sizes
- **Customizable** - CSS Variables for easy theming
- **Django Ready** - Template includes for easy integration
- **No Dependencies** - Vanilla JavaScript, no heavy frameworks

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Build CSS

```bash
npm run build
```

Or watch for changes:

```bash
npm run watch
```

### 3. Preview Components

Open `demo/index.html` in your browser to see all components.

Or start a local server:

```bash
python scripts/serve.py
# Open http://localhost:8000/demo/
```

## Project Structure

```
repo_components/
├── assets/
│   ├── css/
│   │   ├── input.css        # Tailwind source
│   │   ├── output.css       # Compiled CSS
│   │   └── variables.css    # CSS custom properties
│   └── js/
│       └── main.js          # Minimal vanilla JS
├── components/
│   ├── navigation/          # 7 navbar components
│   ├── heroes/              # 10 hero sections
│   ├── features/            # 8 feature layouts
│   ├── testimonials/        # 5 testimonial styles
│   ├── cta/                 # 6 call-to-action sections
│   ├── forms/               # 5 form components
│   ├── pricing/             # 4 pricing tables
│   ├── teams/               # 3 team sections
│   ├── stats/               # 3 statistics displays
│   ├── content/             # 5 content blocks
│   ├── footers/             # 4 footer layouts
│   └── funnels/
│       ├── landing-pages/   # 6 landing page components
│       ├── sales-pages/     # 6 sales page sections
│       ├── checkout/        # 11 checkout components
│       ├── upsells/         # 6 upsell sections
│       ├── thank-you/       # 5 thank you pages
│       ├── scarcity/        # 8 urgency elements
│       ├── social-proof/    # 10 trust components
│       └── lead-magnets/    # 5 lead capture tools
├── templates/
│   ├── base.html            # Base template
│   └── complete-funnels/
│       ├── webinar-funnel/      # 3 pages
│       ├── lead-magnet-funnel/  # 2 pages
│       ├── consultation-funnel/ # 3 pages
│       └── product-funnel/      # 5 pages (coming soon)
├── demo/
│   ├── index.html           # Component showcase
│   └── assets/
│       └── demo.css         # Demo styles
├── scripts/
│   ├── serve.py             # Simple HTTP server
│   ├── generate_screenshots.py
│   └── requirements.txt
├── package.json
├── tailwind.config.js
└── README.md
```

## Usage

### Using Components in Django

Include components in your Django templates:

```django
{% extends "templates/base.html" %}

{% block content %}
    {% include "components/heroes/hero-centered.html" %}
    {% include "components/features/features-grid-3col.html" %}
    {% include "components/testimonials/testimonials-carousel.html" %}
    {% include "components/cta/cta-simple.html" %}
    {% include "components/footers/footer-multicolumn.html" %}
{% endblock %}
```

### Customizing with CSS Variables

Edit `assets/css/variables.css` to customize colors, typography, and spacing:

```css
:root {
    /* Colors */
    --color-primary: #3b82f6;
    --color-primary-dark: #2563eb;
    --color-secondary: #64748b;
    --color-accent: #f59e0b;
    --color-success: #22c55e;
    --color-error: #ef4444;
    --color-background: #ffffff;
    --color-surface: #f8fafc;
    --color-text: #1e293b;
    --color-text-muted: #64748b;

    /* Typography */
    --font-family: 'Inter', sans-serif;
    --font-size-base: 1rem;

    /* Spacing */
    --spacing-section: 5rem;
    --spacing-component: 2rem;

    /* Borders */
    --border-radius: 0.5rem;
    --border-color: #e2e8f0;

    /* Shadows */
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
    --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
    --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
}
```

## Component Categories

### Core Components (60)

| Category | Count | Description |
|----------|-------|-------------|
| Navigation | 7 | Navbars, mobile menus, tabs, breadcrumbs |
| Heroes | 10 | Landing page hero sections |
| Features | 8 | Feature grids, accordions, comparisons |
| Testimonials | 5 | Reviews, carousels, video testimonials |
| CTA | 6 | Call-to-action sections |
| Forms | 5 | Contact, newsletter, multi-step forms |
| Pricing | 4 | Pricing cards and tables |
| Teams | 3 | Team member displays |
| Stats | 3 | Statistics and metrics |
| Content | 5 | FAQ, blog, process steps |
| Footers | 4 | Footer layouts |

### Funnel Components (57)

| Category | Count | Description |
|----------|-------|-------------|
| Landing Pages | 6 | Lead magnets, webinars, free trials |
| Sales Pages | 6 | Long-form, short-form, courses |
| Checkout | 11 | Forms, order bumps, trust badges |
| Upsells | 6 | Post-purchase offers |
| Thank You | 5 | Confirmation and onboarding |
| Scarcity | 8 | Countdowns, stock counters |
| Social Proof | 10 | Reviews, logos, certifications |
| Lead Magnets | 5 | Calculators, quizzes, downloads |

### Complete Funnels (13 pages)

1. **Webinar Funnel** (3 pages) - Registration, confirmation, thank you
2. **Lead Magnet Funnel** (2 pages) - Landing, download
3. **Consultation Funnel** (3 pages) - Application, booking, confirmation
4. **Product Funnel** (5 pages) - Landing, sales, checkout, upsell, thank you

## Technology Stack

- **HTML5** - Semantic markup
- **Tailwind CSS 3.4+** - Utility-first CSS
- **CSS Variables** - Customizable theming
- **Vanilla JavaScript** - No framework dependencies
- **Django Templates** - Ready for Django integration

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Scripts

### Build CSS
```bash
npm run build
```

### Watch for Changes
```bash
npm run watch
```

### Start Development Server
```bash
python scripts/serve.py
```

### Generate Screenshots
```bash
pip install -r scripts/requirements.txt
python scripts/generate_screenshots.py
```

## Contributing

1. Follow the existing component structure
2. Use Tailwind CSS utility classes
3. Ensure responsive design (mobile-first)
4. Include appropriate ARIA attributes
5. Test in all supported browsers

## License

MIT License - Free for personal and commercial use.
