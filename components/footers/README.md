# Footer Components

Website footer components with various layouts.

## Components

1. **footer-multicolumn.html** - Full footer with multiple columns
2. **footer-minimal.html** - Simple minimal footer
3. **footer-newsletter.html** - Footer with newsletter signup
4. **footer-sticky-social.html** - Footer with prominent social/contact bar

## Usage

```html
{% include "components/footers/footer-multicolumn.html" %}
```

## Structure

### Multicolumn Footer
- Brand column with logo and description
- Multiple link columns (Product, Company, Resources, Legal)
- Social media links
- Copyright bar

### Newsletter Footer
- Newsletter signup section at top
- Standard link columns
- Social links in bottom bar

### Sticky Social Footer
- Contact bar with phone/email
- Social links prominently displayed
- Newsletter signup in sidebar
- Full navigation columns

## Customization

### Dark vs Light
- Dark: `bg-gray-900 text-gray-300`
- Light: `bg-white` or `bg-gray-50`

### Social Icons
Standard SVG icons included:
- Twitter/X
- GitHub
- LinkedIn
- YouTube
- Facebook
- Instagram

### Link Columns
Organize by category:
- Product: Features, Pricing, Integrations
- Company: About, Blog, Careers
- Resources: Documentation, Help, Community
- Legal: Privacy, Terms, Security

## Best Practices

- Include all required legal links
- Make contact information easily accessible
- Provide multiple ways to connect (social, email, phone)
- Keep navigation organized and scannable
- Consider adding newsletter signup
- Update copyright year dynamically
