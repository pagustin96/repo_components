# Navigation Components

A collection of responsive navigation components for landing pages and web applications.

## Components

### 1. Navbar Transparent (`navbar-transparent.html`)
A transparent navbar ideal for hero sections with background images or videos.

**Features:**
- Transparent background that becomes solid on scroll
- Mobile menu with slide-in animation
- Sticky header behavior
- Smooth color transitions

**Usage:**
```html
{% include "components/navigation/navbar-transparent.html" %}
```

### 2. Navbar Solid (`navbar-solid.html`)
Standard navigation bar with a solid white background.

**Features:**
- Clean, professional design
- Responsive mobile menu
- Hover states on links
- Call-to-action buttons

**Usage:**
```html
{% include "components/navigation/navbar-solid.html" %}
```

### 3. Navbar Centered (`navbar-centered.html`)
Navigation with a centered logo and split navigation links.

**Features:**
- Logo centered with navigation on both sides
- Elegant, balanced layout
- Perfect for brand-focused sites

**Usage:**
```html
{% include "components/navigation/navbar-centered.html" %}
```

### 4. Navbar Mega Menu (`navbar-mega-menu.html`)
Complex navigation with dropdown mega menus for extensive navigation needs.

**Features:**
- Multi-column dropdown menus
- Icon support for menu items
- Descriptions for each link
- Mobile-friendly accordion version

**Usage:**
```html
{% include "components/navigation/navbar-mega-menu.html" %}
```

### 5. Mobile Sidebar (`mobile-sidebar.html`)
Slide-out sidebar navigation for mobile devices.

**Features:**
- User profile section
- Categorized navigation links
- Smooth slide animation
- Backdrop overlay

**Usage:**
```html
{% include "components/navigation/mobile-sidebar.html" %}
```

### 6. Breadcrumbs (`breadcrumbs.html`)
Multiple breadcrumb navigation styles for showing page hierarchy.

**Styles included:**
- Simple with slashes
- With chevron icons
- Background pills
- Compact with dots
- Full-width with background

**Usage:**
```html
{% include "components/navigation/breadcrumbs.html" %}
```

### 7. Tabs Navigation (`tabs-navigation.html`)
Horizontal and vertical tab navigation patterns.

**Styles included:**
- Underline tabs
- Pills tabs
- Boxed tabs with icons
- Full-width tabs
- Vertical tabs (sidebar style)

**Usage:**
```html
{% include "components/navigation/tabs-navigation.html" %}
```

## JavaScript Requirements

All interactive navigation components require the main.js file which provides:
- Mobile menu toggle functionality
- Accordion behavior
- Tab switching
- Dropdown interactions
- Sticky header behavior

## Customization

### CSS Variables

Navigation components use the following CSS variables that can be customized:

```css
:root {
  --color-primary: #3b82f6;
  --color-text: #1e293b;
  --color-text-muted: #64748b;
  --border-color: #e2e8f0;
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --transition-fast: 150ms ease;
}
```

### Data Attributes

- `data-sticky-header` - Makes header sticky with scroll behavior
- `data-sticky-threshold="100"` - Pixels to scroll before applying sticky styles
- `data-menu-toggle="menu-id"` - Toggles mobile menu by ID
- `data-tabs` - Container for tab navigation
- `data-tab="tab-id"` - Tab trigger button
- `data-tab-panel="tab-id"` - Tab content panel
- `data-dropdown` - Dropdown container
- `data-accordion` - Accordion container

## Accessibility

All navigation components include:
- Proper ARIA roles and attributes
- Keyboard navigation support
- Focus management
- Screen reader friendly markup
- Skip to main content link in base template
