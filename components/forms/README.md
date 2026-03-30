# Form Components

Form components for lead capture, contact, and authentication.

## Components

1. **contact-simple.html** - Basic contact form with validation
2. **contact-with-map.html** - Two-column contact with embedded map
3. **newsletter-inline.html** - Inline email subscription variants
4. **multistep-wizard.html** - Multi-step form with progress indicator
5. **login-register.html** - Combined login and registration forms

## Usage

```html
{% include "components/forms/contact-simple.html" %}
```

## Form Styling

All forms use the `.input` class for consistent styling:

```html
<input type="text" class="input" placeholder="Enter text">
<select class="input">...</select>
<textarea class="input">...</textarea>
```

## JavaScript Features

### Newsletter Forms
Forms with `data-form="newsletter"` can be hooked into your submission handler.

### Multistep Wizard
The wizard uses data attributes for navigation:
- `data-wizard-form` - Form container
- `data-wizard-step="N"` - Step content (N = step number)
- `data-wizard-prev` / `data-wizard-next` - Navigation buttons
- `data-step-indicator="N"` - Progress indicators

### Auth Tabs
Login/Register tabs use:
- `data-auth-tab="login|register"` - Tab buttons
- `data-auth-form="login|register"` - Form containers

## Customization

### Validation
Add your own validation logic:

```javascript
const form = document.querySelector('[data-form="contact"]');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Your validation logic
});
```

### Success Messages
Show success state after submission:

```javascript
const successEl = form.querySelector('[data-form-success]');
successEl.classList.remove('hidden');
```

## Best Practices

- Always include labels for accessibility
- Use proper input types (email, tel, etc.)
- Include clear error states
- Provide feedback on submission
- Make required fields obvious
