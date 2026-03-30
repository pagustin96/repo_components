# Team Components

Display team members and company personnel.

## Components

1. **team-grid.html** - Grid layout with hover social links overlay
2. **team-list.html** - Horizontal list with detailed bios
3. **team-cards-social.html** - Card style with prominent social links

## Usage

```html
{% include "components/teams/team-grid.html" %}
```

## Image Guidelines

- Use square images (1:1 ratio) for grid layout
- Use 4:3 ratio for card layouts
- Recommended sizes: 400x400px (grid), 400x300px (cards)
- Ensure consistent image style across team

## Social Links

Common social icons included:
- LinkedIn
- Twitter/X
- GitHub
- Email

## Customization

### Adding Team Members
Duplicate the member block and update:
- Image source and alt text
- Name
- Role/Title
- Bio (for list layout)
- Social links

### Changing Hover Effect
The grid component uses an overlay on hover:

```html
<div class="absolute inset-0 bg-primary-600/80 opacity-0 group-hover:opacity-100 transition-opacity">
    <!-- Social links -->
</div>
```

## Best Practices

- Use professional, consistent photography
- Include relevant social profiles
- Keep bios concise but informative
- Consider adding a "Join our team" CTA
