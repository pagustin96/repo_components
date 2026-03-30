# Landing Components Library - Especificaciones Completas

## Descripción del Proyecto

Repositorio de componentes reutilizables para crear landing pages, páginas de servicios y embudos de ventas completos. Cada componente es standalone, completamente responsive, minimalista y moderno, construido con Django templates, Tailwind CSS y CSS Variables.

El repositorio incluye documentación completa con screenshots automáticos de cada componente en tres breakpoints (desktop, tablet, mobile) generados mediante Playwright.

---

## Objetivos del Proyecto

1. **Biblioteca de 110-140 componentes** HTML reutilizables
2. **Screenshots automáticos** de cada componente en 3 viewports
3. **Documentación completa** con ejemplos de uso
4. **Sistema de demo** para visualizar todos los componentes
5. **Customización fácil** mediante CSS Variables
6. **Diseño minimalista** y moderno sin código innecesario

---

## Stack Tecnológico

### Frontend
- **HTML5** con sintaxis de Django templates
- **Tailwind CSS 3.4+** (CLI para compilación)
- **CSS Variables** para customización
- **Vanilla JavaScript** (solo donde sea estrictamente necesario)
- **Google Fonts** (Inter como tipografía base)

### Herramientas
- **Node.js + npm** para gestión de Tailwind
- **Python 3.11+** para scripts de automatización
- **Playwright** para generación de screenshots
- **HTTP Server simple** para servir componentes

### Deployment
- Todo estático, sin backend
- Compatible con cualquier hosting estático
- Sin dependencias de runtime

---

## Estructura del Repositorio

```
landing-components-library/
│
├── README.md                          # Documentación principal
├── LICENSE
├── .gitignore
│
├── package.json                       # Dependencias de Node/Tailwind
├── package-lock.json
├── tailwind.config.js                 # Configuración Tailwind
│
├── assets/
│   ├── css/
│   │   ├── input.css                 # Source CSS con Tailwind
│   │   ├── output.css                # CSS compilado (generado)
│   │   └── variables.css             # Variables CSS customizables
│   │
│   ├── js/
│   │   └── main.js                   # Scripts mínimos (mobile menu, etc)
│   │
│   └── screenshots/                   # Screenshots generados automáticamente
│       ├── navigation/
│       ├── heroes/
│       ├── features/
│       ├── testimonials/
│       ├── cta/
│       ├── forms/
│       ├── pricing/
│       ├── teams/
│       ├── stats/
│       ├── footers/
│       └── funnels/
│           ├── landing-pages/
│           ├── sales-pages/
│           ├── checkout/
│           ├── upsells/
│           ├── thank-you/
│           ├── scarcity/
│           ├── social-proof/
│           └── lead-magnets/
│
├── components/
│   ├── navigation/
│   │   ├── navbar-transparent.html
│   │   ├── navbar-solid.html
│   │   ├── navbar-centered.html
│   │   ├── navbar-mega-menu.html
│   │   ├── mobile-sidebar.html
│   │   ├── breadcrumbs.html
│   │   ├── tabs-navigation.html
│   │   └── README.md
│   │
│   ├── heroes/
│   │   ├── hero-centered.html
│   │   ├── hero-split.html
│   │   ├── hero-video-bg.html
│   │   ├── hero-minimal.html
│   │   ├── hero-with-form.html
│   │   ├── hero-with-search.html
│   │   ├── hero-slider.html
│   │   ├── hero-with-stats.html
│   │   ├── hero-parallax.html
│   │   ├── hero-testimonial.html
│   │   └── README.md
│   │
│   ├── features/
│   │   ├── features-grid-3col.html
│   │   ├── features-alternating.html
│   │   ├── features-tabbed.html
│   │   ├── features-timeline.html
│   │   ├── features-cards-hover.html
│   │   ├── features-accordion.html
│   │   ├── features-comparison.html
│   │   ├── features-with-pattern.html
│   │   └── README.md
│   │
│   ├── testimonials/
│   │   ├── testimonials-grid.html
│   │   ├── testimonials-carousel.html
│   │   ├── testimonial-featured.html
│   │   ├── testimonials-video.html
│   │   ├── testimonials-wall.html
│   │   └── README.md
│   │
│   ├── cta/
│   │   ├── cta-simple.html
│   │   ├── cta-split-form.html
│   │   ├── cta-banner-fullwidth.html
│   │   ├── cta-card-highlight.html
│   │   ├── cta-countdown.html
│   │   ├── cta-sticky-bottom.html
│   │   └── README.md
│   │
│   ├── forms/
│   │   ├── contact-simple.html
│   │   ├── contact-with-map.html
│   │   ├── newsletter-inline.html
│   │   ├── multistep-wizard.html
│   │   ├── login-register.html
│   │   └── README.md
│   │
│   ├── pricing/
│   │   ├── pricing-cards.html
│   │   ├── pricing-table.html
│   │   ├── pricing-toggle.html
│   │   ├── pricing-simple.html
│   │   └── README.md
│   │
│   ├── teams/
│   │   ├── team-grid.html
│   │   ├── team-list.html
│   │   ├── team-cards-social.html
│   │   └── README.md
│   │
│   ├── stats/
│   │   ├── stats-centered.html
│   │   ├── stats-grid-icons.html
│   │   ├── stats-timeline.html
│   │   └── README.md
│   │
│   ├── content/
│   │   ├── content-text-image.html
│   │   ├── blog-grid.html
│   │   ├── faq-accordion.html
│   │   ├── logos-clients.html
│   │   ├── process-steps.html
│   │   └── README.md
│   │
│   ├── footers/
│   │   ├── footer-multicolumn.html
│   │   ├── footer-minimal.html
│   │   ├── footer-newsletter.html
│   │   ├── footer-sticky-social.html
│   │   └── README.md
│   │
│   └── funnels/
│       │
│       ├── landing-pages/
│       │   ├── lead-magnet-landing.html
│       │   ├── webinar-registration.html
│       │   ├── free-trial-signup.html
│       │   ├── consultation-landing.html
│       │   ├── quiz-assessment.html
│       │   ├── vsl-video-sales.html
│       │   └── README.md
│       │
│       ├── sales-pages/
│       │   ├── sales-longform.html
│       │   ├── sales-shortform.html
│       │   ├── service-presentation.html
│       │   ├── course-landing.html
│       │   ├── saas-pricing-page.html
│       │   ├── event-registration.html
│       │   └── README.md
│       │
│       ├── checkout/
│       │   ├── checkout-single-product.html
│       │   ├── checkout-multistep.html
│       │   ├── order-bump-section.html
│       │   ├── payment-form.html
│       │   ├── trust-badges.html
│       │   ├── guarantee-section.html
│       │   ├── order-summary.html
│       │   ├── shipping-calculator.html
│       │   ├── coupon-input.html
│       │   ├── payment-methods.html
│       │   ├── cart-totals.html
│       │   └── README.md
│       │
│       ├── upsells/
│       │   ├── upsell-one-click.html
│       │   ├── upsell-comparison.html
│       │   ├── bundle-discount.html
│       │   ├── related-products.html
│       │   ├── also-bought.html
│       │   ├── upsell-countdown.html
│       │   └── README.md
│       │
│       ├── thank-you/
│       │   ├── confirmation-animated.html
│       │   ├── next-steps-checklist.html
│       │   ├── onboarding-video.html
│       │   ├── social-share.html
│       │   ├── referral-program.html
│       │   └── README.md
│       │
│       ├── scarcity/
│       │   ├── countdown-circular.html
│       │   ├── countdown-inline.html
│       │   ├── limited-spots-badge.html
│       │   ├── stock-counter.html
│       │   ├── flash-sale-banner.html
│       │   ├── exit-intent-popup.html
│       │   ├── sticky-countdown-bar.html
│       │   ├── seasonal-urgency.html
│       │   └── README.md
│       │
│       ├── social-proof/
│       │   ├── live-notifications.html
│       │   ├── review-carousel-ratings.html
│       │   ├── video-testimonials-grid.html
│       │   ├── case-study-cards.html
│       │   ├── logo-wall-clients.html
│       │   ├── trust-badges-row.html
│       │   ├── certification-seals.html
│       │   ├── money-back-guarantee.html
│       │   ├── press-mentions.html
│       │   ├── user-counter.html
│       │   └── README.md
│       │
│       └── lead-magnets/
│           ├── pdf-preview-download.html
│           ├── email-course-signup.html
│           ├── calculator-tool.html
│           ├── quiz-assessment-steps.html
│           ├── resource-library-grid.html
│           └── README.md
│
├── templates/
│   ├── base.html                      # Template base con head/scripts
│   │
│   └── complete-funnels/              # Ejemplos de embudos completos
│       │
│       ├── webinar-funnel/
│       │   ├── 1-landing.html
│       │   ├── 2-registration.html
│       │   ├── 3-thank-you.html
│       │   └── README.md
│       │
│       ├── product-funnel/
│       │   ├── 1-landing.html
│       │   ├── 2-sales-page.html
│       │   ├── 3-checkout.html
│       │   ├── 4-upsell.html
│       │   ├── 5-thank-you.html
│       │   └── README.md
│       │
│       ├── lead-magnet-funnel/
│       │   ├── 1-landing.html
│       │   ├── 2-thank-you-download.html
│       │   └── README.md
│       │
│       └── consultation-funnel/
│           ├── 1-landing.html
│           ├── 2-application-form.html
│           ├── 3-confirmation.html
│           └── README.md
│
├── demo/
│   ├── index.html                     # Showcase de todos los componentes
│   └── assets/
│       └── demo.css                   # Estilos específicos del demo
│
└── scripts/
    ├── requirements.txt               # Playwright + dependencias Python
    ├── generate_screenshots.py        # Script para generar screenshots
    ├── serve.py                       # Servidor HTTP simple
    └── README.md                      # Instrucciones de uso de scripts

```

---

## Descripción Detallada de Componentes

### 1. Navigation Components (7 componentes)

#### navbar-transparent.html
- **Descripción**: Navbar con background transparente que se vuelve sólido al hacer scroll
- **Props**: logo_url, logo_text, menu_items (list), cta_text, cta_url
- **Características**:
  - Transition suave de transparente a sólido en scroll
  - Hamburger menu responsive en mobile
  - Hover effects en items del menú
  - CTA button destacado
  - Z-index alto para overlay sobre hero

#### navbar-solid.html
- **Descripción**: Navbar con background sólido desde el inicio
- **Props**: logo_url, logo_text, menu_items (list), cta_text, cta_url, background_color
- **Características**:
  - Background color customizable vía CSS variable
  - Sticky positioning
  - Mobile hamburger menu
  - Active state en item actual

#### navbar-centered.html
- **Descripción**: Navbar con logo centrado y menú dividido
- **Props**: logo_url, logo_text, left_menu_items, right_menu_items
- **Características**:
  - Logo en el centro
  - Menú split (mitad izquierda, mitad derecha)
  - Responsive collapse en mobile
  - Aesthetic layout para marcas premium

#### navbar-mega-menu.html
- **Descripción**: Navbar con mega menú dropdown
- **Props**: logo_url, logo_text, menu_items_with_submenus (nested list)
- **Características**:
  - Dropdown con grid de subcategorías
  - Imágenes/iconos en submenu items
  - Hover delay para mejor UX
  - Full-width dropdown panel

#### mobile-sidebar.html
- **Descripción**: Sidebar deslizable para navegación mobile
- **Props**: logo_url, menu_items, social_links
- **Características**:
  - Slide-in desde la izquierda
  - Overlay backdrop con blur
  - Animación suave de entrada/salida
  - Links de redes sociales al final

#### breadcrumbs.html
- **Descripción**: Breadcrumb navigation trail
- **Props**: items (list de {name, url})
- **Características**:
  - Separadores con iconos (chevron o slash)
  - Current page sin link
  - Truncate en mobile si muy largo
  - Structured data markup para SEO

#### tabs-navigation.html
- **Descripción**: Navegación por tabs horizontal
- **Props**: tabs (list de {name, content_id, active})
- **Características**:
  - Active state visual
  - Underline animado que se mueve
  - Scroll horizontal en mobile
  - Integración con content sections

---

### 2. Heroes Components (10 componentes)

#### hero-centered.html
- **Descripción**: Hero con contenido centrado y CTA
- **Props**: title, subtitle, cta_primary_text, cta_primary_url, cta_secondary_text, cta_secondary_url, background_type, image_url
- **Características**:
  - Texto perfectamente centrado vertical y horizontal
  - Dos CTAs (primary y secondary con estilos diferentes)
  - Background flexible: solid color, gradient, o imagen
  - Padding responsive
  - Height: min-height 100vh opcional

#### hero-split.html
- **Descripción**: Hero con layout split (texto lado izquierdo, imagen/video lado derecho)
- **Props**: title, subtitle, cta_text, cta_url, media_url, media_type (image/video)
- **Características**:
  - Grid 50/50 en desktop
  - Stack vertical en mobile (texto primero)
  - Video con autoplay muted loop si media_type='video'
  - Imagen con object-fit cover
  - Alineación vertical del texto

#### hero-video-bg.html
- **Descripción**: Hero con video de background full-screen
- **Props**: video_url, title, subtitle, cta_text, cta_url, overlay_opacity
- **Características**:
  - Video autoplay muted loop como background
  - Overlay oscuro ajustable (opacity variable)
  - Texto con buen contraste sobre video
  - Fallback a imagen si video no carga
  - Controls ocultos del video

#### hero-minimal.html
- **Descripción**: Hero minimalista solo con texto y CTA, sin imágenes
- **Props**: title, subtitle, cta_text, cta_url
- **Características**:
  - Mucho whitespace
  - Tipografía grande y bold
  - Background color sólido o gradiente sutil
  - Layout ultra clean
  - Foco total en el mensaje

#### hero-with-form.html
- **Descripción**: Hero con formulario de captura inline
- **Props**: title, subtitle, form_fields (list), submit_text, privacy_text
- **Características**:
  - Formulario integrado en el hero
  - Campos inline en desktop, stack en mobile
  - Validación HTML5
  - Privacy notice pequeño debajo del form
  - Submit button destacado

#### hero-with-search.html
- **Descripción**: Hero con barra de búsqueda prominente
- **Props**: title, subtitle, search_placeholder, search_suggestions (list)
- **Características**:
  - Search bar grande y centrada
  - Sugerencias/categorías populares debajo
  - Autocomplete/dropdown opcional
  - Icono de búsqueda
  - Útil para directorios, marketplaces

#### hero-slider.html
- **Descripción**: Hero con slider/carousel de imágenes o contenido
- **Props**: slides (list de {image, title, subtitle, cta})
- **Características**:
  - Slider automático con controles manuales
  - Dots indicator de posición
  - Flechas prev/next
  - Transición fade o slide
  - Pause on hover

#### hero-with-stats.html
- **Descripción**: Hero con estadísticas/números destacados
- **Props**: title, subtitle, cta_text, cta_url, stats (list de {number, label})
- **Características**:
  - Stats en grid horizontal debajo del texto
  - Números grandes y bold
  - Animación counter (opcional)
  - 3-4 stats típicamente
  - Social proof inmediato

#### hero-parallax.html
- **Descripción**: Hero con efecto parallax en background
- **Props**: title, subtitle, cta_text, cta_url, background_image_url, parallax_speed
- **Características**:
  - Background image con parallax scroll effect
  - Velocidad ajustable del parallax
  - Overlay para legibilidad
  - Smooth scroll
  - Fallback sin parallax en mobile

#### hero-testimonial.html
- **Descripción**: Hero con testimonial destacado integrado
- **Props**: title, subtitle, cta_text, cta_url, testimonial_text, testimonial_author, testimonial_role, testimonial_image
- **Características**:
  - Quote del testimonio visible prominentemente
  - Avatar/foto del autor
  - Nombre y rol/empresa
  - Quote marks estilizadas
  - Credibilidad desde el inicio

---

### 3. Features Components (8 componentes)

#### features-grid-3col.html
- **Descripción**: Grid de features en 3 columnas con iconos
- **Props**: heading, subheading, features (list de {icon, title, description})
- **Características**:
  - Grid responsive: 3 cols desktop, 2 tablet, 1 mobile
  - Iconos centrados arriba de cada feature
  - Título y descripción debajo
  - Hover effect sutil en cada card
  - Spacing consistente

#### features-alternating.html
- **Descripción**: Features con layout alternado imagen-texto
- **Props**: heading, features (list de {title, description, image_url, image_position})
- **Características**:
  - Cada feature alterna posición de imagen (left/right)
  - Stack vertical en mobile
  - Imágenes con aspect ratio consistente
  - Padding generoso entre features
  - Orden lógico de lectura

#### features-tabbed.html
- **Descripción**: Features organizadas en tabs
- **Props**: heading, tabs (list de {name, content, image_url})
- **Características**:
  - Tab navigation horizontal
  - Contenido cambia al seleccionar tab
  - Imagen asociada a cada tab
  - Active state visual en tab seleccionado
  - Smooth transition entre tabs

#### features-timeline.html
- **Descripción**: Features en formato timeline vertical
- **Props**: heading, timeline_items (list de {title, description, date/step, icon})
- **Características**:
  - Línea vertical conectando items
  - Iconos o números en cada step
  - Descripción a la derecha de la línea
  - Responsive: línea a la izquierda en mobile
  - Útil para procesos, roadmaps

#### features-cards-hover.html
- **Descripción**: Features en cards con efectos de hover avanzados
- **Props**: heading, features (list de {icon, title, description})
- **Características**:
  - Cards con shadow elevation en hover
  - Transform scale o lift effect
  - Icon color change en hover
  - Border/glow effect
  - Grid responsive

#### features-accordion.html
- **Descripción**: Features en formato accordion/collapsible
- **Props**: heading, items (list de {title, content, default_open})
- **Características**:
  - Click para expandir/colapsar
  - Smooth height transition
  - Chevron icon que rota
  - Solo un item abierto a la vez (opcional)
  - Útil para FAQs también

#### features-comparison.html
- **Descripción**: Comparación lado a lado de features (ej: plan básico vs premium)
- **Props**: heading, columns (list de {title, features (list)})
- **Características**:
  - 2-3 columnas comparativas
  - Checkmarks/X para indicar inclusión
  - Highlighted column (ej: plan recomendado)
  - Responsive: stack en mobile
  - CTA button en cada columna

#### features-with-pattern.html
- **Descripción**: Features con background pattern decorativo
- **Props**: heading, subheading, features (list), pattern_type
- **Características**:
  - Background con pattern sutil (dots, lines, grid)
  - Pattern no interfiere con legibilidad
  - Features sobre el pattern
  - Pattern customizable vía CSS
  - Modern aesthetic

---

### 4. Testimonials Components (5 componentes)

#### testimonials-grid.html
- **Descripción**: Grid de testimonials en cards
- **Props**: heading, testimonials (list de {text, author, role, company, avatar_url, rating})
- **Características**:
  - Grid 3 cols desktop, 2 tablet, 1 mobile
  - Quote marks estilizadas
  - Avatar circular del autor
  - Rating con estrellas (si aplica)
  - Card con subtle shadow

#### testimonials-carousel.html
- **Descripción**: Carousel/slider de testimonials
- **Props**: heading, testimonials (list de {text, author, role, avatar_url})
- **Características**:
  - Slider con un testimonial visible a la vez
  - Flechas prev/next
  - Dots indicator
  - Auto-rotation opcional
  - Centered content

#### testimonial-featured.html
- **Descripción**: Un testimonial grande y destacado
- **Props**: text, author, role, company, avatar_url, logo_url
- **Características**:
  - Testimonial de gran tamaño
  - Quote prominente
  - Avatar grande del autor
  - Logo de la empresa (si aplica)
  - Background de contraste

#### testimonials-video.html
- **Descripción**: Grid de video testimonials
- **Props**: heading, videos (list de {thumbnail_url, video_url, author, role})
- **Características**:
  - Thumbnails de videos en grid
  - Play button overlay
  - Modal o inline player al click
  - Author info debajo de cada video
  - Lazy load de videos

#### testimonials-wall.html
- **Descripción**: Wall de múltiples testimonials cortos estilo masonry
- **Props**: testimonials (list de {text, author, rating})
- **Características**:
  - Masonry/grid layout denso
  - Testimonials de diferentes alturas
  - Muchos testimonials visibles (15-20)
  - Social proof por volumen
  - Scroll infinito opcional

---

### 5. CTA Components (6 componentes)

#### cta-simple.html
- **Descripción**: CTA simple centrado
- **Props**: heading, subheading, button_text, button_url
- **Características**:
  - Texto centrado
  - Button grande y destacado
  - Background de contraste (ej: primary color)
  - Padding generoso
  - Simple y directo

#### cta-split-form.html
- **Descripción**: CTA con formulario lado a lado
- **Props**: heading, description, form_fields (list), submit_text, image_url
- **Características**:
  - Split layout: texto izquierda, form derecha
  - Imagen opcional
  - Form inline simple (email típicamente)
  - Stack vertical en mobile
  - Conversion-focused

#### cta-banner-fullwidth.html
- **Descripción**: Banner CTA full-width
- **Props**: text, button_text, button_url, background_color
- **Características**:
  - Full-width banner
  - Background color destacado
  - Texto y button en la misma línea (desktop)
  - Stack en mobile
  - Puede ser sticky top/bottom

#### cta-card-highlight.html
- **Descripción**: CTA en formato card destacado con shadow/border
- **Props**: heading, benefits (list), button_text, button_url, highlight_text
- **Características**:
  - Card con elevation/shadow
  - Lista de benefits con checkmarks
  - Badge de highlight (ej: "Oferta Limitada")
  - Button prominente
  - Center-aligned

#### cta-countdown.html
- **Descripción**: CTA con countdown timer de urgencia
- **Props**: heading, subheading, end_datetime, button_text, button_url
- **Características**:
  - Countdown timer visible (días, horas, minutos, segundos)
  - Timer actualizado con JavaScript
  - Texto de urgencia
  - Button destacado
  - Scarcity psychology

#### cta-sticky-bottom.html
- **Descripción**: CTA sticky que aparece en bottom al hacer scroll
- **Props**: text, button_text, button_url, trigger_scroll_position
- **Características**:
  - Aparece después de cierto scroll
  - Fixed position bottom
  - Full-width bar
  - Close button (X)
  - Slide-up animation

---

### 6. Forms Components (5 componentes)

#### contact-simple.html
- **Descripción**: Formulario de contacto simple
- **Props**: heading, fields (name, email, phone, message), submit_text, submit_url
- **Características**:
  - Campos: nombre, email, teléfono (opcional), mensaje
  - Labels claros
  - Validación HTML5
  - Submit button destacado
  - Success/error messages area
  - CSRF token placeholder para Django

#### contact-with-map.html
- **Descripción**: Formulario de contacto con mapa y dirección
- **Props**: heading, form_fields, address, phone, email, map_embed_url
- **Características**:
  - Split layout: form izquierda, info+mapa derecha
  - Formulario completo
  - Google Maps embed (iframe)
  - Contact info con iconos
  - Responsive stack

#### newsletter-inline.html
- **Descripción**: Newsletter signup inline simple
- **Props**: heading, subheading, placeholder, button_text, privacy_text
- **Características**:
  - Email input + submit button inline
  - Diseño compacto
  - Privacy notice pequeño
  - Success state visual
  - Puede usarse en footer también

#### multistep-wizard.html
- **Descripción**: Formulario multi-paso con wizard
- **Props**: steps (list de {title, fields}), submit_text
- **Características**:
  - Progress indicator (steps)
  - Next/Previous buttons
  - Validación por paso
  - Step titles claros
  - Save progress (localStorage opcional)
  - Final submit en último step

#### login-register.html
- **Descripción**: Forms de login y registro con tabs
- **Props**: login_fields, register_fields, forgot_password_url
- **Características**:
  - Tabs para switch entre login/register
  - Login: email + password
  - Register: nombre, email, password, confirm password
  - "Forgot password?" link
  - Social login buttons (opcional)
  - Show/hide password icon

---

### 7. Pricing Components (4 componentes)

#### pricing-cards.html
- **Descripción**: Pricing en cards comparativas
- **Props**: heading, plans (list de {name, price, period, features (list), cta_text, highlighted})
- **Características**:
  - 2-4 cards lado a lado
  - Plan destacado (highlighted) con border/badge
  - Features con checkmarks
  - Price grande y bold
  - CTA button en cada card
  - "Most Popular" badge en destacado

#### pricing-table.html
- **Descripción**: Pricing en formato tabla comparativa
- **Props**: heading, plans (list), features (list de {name, plan_values})
- **Características**:
  - Tabla con planes como columnas
  - Features como filas
  - Checkmarks/X/valores en celdas
  - Header con precios
  - CTA buttons en footer de cada columna
  - Responsive: scroll horizontal en mobile

#### pricing-toggle.html
- **Descripción**: Pricing con toggle mensual/anual
- **Props**: heading, plans (list de {name, monthly_price, annual_price, features}), discount_text
- **Características**:
  - Toggle switch mensual/anual
  - Precios cambian al toggle
  - Badge de descuento anual (ej: "Ahorra 20%")
  - Transición suave de precios
  - Cards comparativas

#### pricing-simple.html
- **Descripción**: Pricing simple en lista
- **Props**: heading, price, period, features (list), cta_text, cta_url
- **Características**:
  - Un solo plan presentado
  - Lista vertical de features
  - Price destacado arriba
  - CTA button prominente
  - Útil para productos con un solo tier

---

### 8. Teams Components (3 componentes)

#### team-grid.html
- **Descripción**: Team members en grid con fotos
- **Props**: heading, members (list de {name, role, photo_url, bio})
- **Características**:
  - Grid 3-4 cols desktop
  - Fotos circulares o cuadradas
  - Nombre y rol debajo
  - Hover effect: muestra bio o social links
  - Responsive grid

#### team-list.html
- **Descripción**: Team members en lista horizontal
- **Props**: heading, members (list de {name, role, photo_url, description})
- **Características**:
  - Lista con foto + info lado a lado
  - Descripción más larga visible
  - Alternating layout (foto left/right)
  - Stack vertical en mobile
  - Más detalle que grid

#### team-cards-social.html
- **Descripción**: Team cards con social media links
- **Props**: heading, members (list de {name, role, photo_url, social_links})
- **Características**:
  - Cards elevadas con shadow
  - Social icons (LinkedIn, Twitter, etc) en card
  - Hover effect elegante
  - Grid responsive
  - Professional look

---

### 9. Stats/Metrics Components (3 componentes)

#### stats-centered.html
- **Descripción**: Stats grandes centradas
- **Props**: stats (list de {number, label, suffix})
- **Características**:
  - Números muy grandes y bold
  - 3-4 stats en línea horizontal
  - Labels descriptivos debajo
  - Suffix (ej: "+", "%", "K")
  - Centrado en la página
  - Counter animation opcional

#### stats-grid-icons.html
- **Descripción**: Stats en grid con iconos
- **Props**: heading, stats (list de {number, label, icon})
- **Características**:
  - Grid 2x2 o 3x1
  - Icono para cada stat
  - Número prominente
  - Label descriptivo
  - Background subtle por stat

#### stats-timeline.html
- **Descripción**: Stats en formato timeline/milestones
- **Props**: heading, milestones (list de {year, number, description})
- **Características**:
  - Timeline horizontal
  - Año/fecha en cada milestone
  - Stat asociado
  - Descripción breve
  - Línea conectando milestones
  - History/growth narrative

---

### 10. Content Components (5 componentes)

#### content-text-image.html
- **Descripción**: Sección de contenido con texto e imagen alternados
- **Props**: heading, sections (list de {title, text, image_url, image_position})
- **Características**:
  - Layout split 50/50
  - Alterna imagen left/right entre sections
  - Imagen con aspect ratio
  - Stack vertical en mobile
  - Multiple sections posibles

#### blog-grid.html
- **Descripción**: Grid de blog posts/artículos
- **Props**: heading, posts (list de {title, excerpt, image_url, date, author, url})
- **Características**:
  - Grid 3 cols desktop, 2 tablet, 1 mobile
  - Featured image en cada card
  - Title, excerpt, metadata
  - Read more link/button
  - Hover effects en cards

#### faq-accordion.html
- **Descripción**: FAQ en formato accordion
- **Props**: heading, faqs (list de {question, answer})
- **Características**:
  - Questions colapsables
  - Click para expand/collapse
  - Chevron icon indicator
  - Smooth height transition
  - Search/filter opcional

#### logos-clients.html
- **Descripción**: Grid de logos de clientes
- **Props**: heading, logos (list de {image_url, alt_text, url})
- **Características**:
  - Grid responsive de logos
  - Logos en grayscale, color en hover
  - Tamaños consistentes
  - Links opcionales a sitios
  - Social proof visual

#### process-steps.html
- **Descripción**: Process/steps con números
- **Props**: heading, steps (list de {number, title, description})
- **Características**:
  - Números grandes destacados
  - Title y description por step
  - Layout horizontal o vertical
  - Connecting lines entre steps
  - Clear progression visual

---

### 11. Footers Components (4 componentes)

#### footer-multicolumn.html
- **Descripción**: Footer completo multi-columna
- **Props**: company_name, company_info, columns (list de {title, links (list)}), social_links, copyright_text
- **Características**:
  - 3-4 columnas de links
  - Company info en primera columna
  - Social media icons
  - Copyright bar at bottom
  - Responsive: stack en mobile

#### footer-minimal.html
- **Descripción**: Footer minimalista centrado
- **Props**: company_name, links (list), social_links, copyright_text
- **Características**:
  - Links en una sola línea horizontal
  - Copyright centrado debajo
  - Social icons centrados
  - Simple y clean
  - Poco espacio vertical

#### footer-newsletter.html
- **Descripción**: Footer con newsletter signup
- **Props**: company_name, newsletter_heading, newsletter_text, links, social_links, copyright_text
- **Características**:
  - Newsletter form prominente
  - Columnas de links
  - Social icons
  - Copyright bar
  - Encourage subscriptions

#### footer-sticky-social.html
- **Descripción**: Footer con social icons sticky
- **Props**: social_links, copyright_text
- **Características**:
  - Social icons fixed en lado (desktop)
  - Footer normal con minimal info
  - Icons verticales en sidebar
  - Hover effects
  - Always visible social

---

### 12. Funnel Components - Landing Pages (6 componentes)

#### lead-magnet-landing.html
- **Descripción**: Landing page para lead magnet (descarga gratuita)
- **Props**: heading, subheading, benefits (list), preview_image, form_fields, privacy_text
- **Características**:
  - Hero con título del lead magnet
  - Preview visual (ebook cover, etc)
  - Beneficios en bullet points
  - Form de captura prominente
  - Trust badges
  - Single page, focused

#### webinar-registration.html
- **Descripción**: Landing para registro de webinar
- **Props**: webinar_title, date_time, host_info, topics (list), form_fields, urgency_text
- **Características**:
  - Webinar details destacados
  - Host photo y bio
  - Agenda/topics covered
  - Registration form inline
  - Countdown timer (si aplica)
  - Social proof (attendees count)

#### free-trial-signup.html
- **Descripción**: Landing para free trial de producto/servicio
- **Props**: product_name, trial_duration, features (list), testimonials, form_fields, cta_text
- **Características**:
  - Beneficios del producto
  - "No credit card required" badge
  - Features showcase
  - Quick testimonials
  - Simple signup form
  - Clear CTA

#### consultation-landing.html
- **Descripción**: Landing para agendar consulta gratuita
- **Props**: service_name, consultant_info, process_steps, calendar_embed_url, form_fields
- **Características**:
  - Consultant credentials
  - Process de la consulta
  - Calendar integration (Calendly, etc)
  - Application/qualifying questions
  - Trust signals

#### quiz-assessment.html
- **Descripción**: Landing con quiz/assessment interactivo
- **Props**: quiz_title, questions (list de {text, options}), result_types
- **Características**:
  - Multi-step quiz interface
  - Progress bar
  - Question con opciones (radio/checkbox)
  - Result page con recommendation
  - Email gate antes de result (opcional)

#### vsl-video-sales.html
- **Descripción**: Video Sales Letter page
- **Props**: video_url, headline, subheadline, cta_text, cta_url, hide_controls
- **Características**:
  - Video player prominente y grande
  - Controles ocultos o limitados
  - CTA aparece después de X minutos (opcional)
  - Minimal distractions
  - Full focus en video

---

### 13. Funnel Components - Sales Pages (6 componentes)

#### sales-longform.html
- **Descripción**: Long-form sales page
- **Props**: headline, subheadline, sections (list de {type, content}), testimonials, pricing, guarantee, faqs, cta_buttons
- **Características**:
  - Muy larga (multiple screens)
  - Storytelling structure
  - Problem-Agitate-Solution
  - Multiple CTAs a lo largo
  - Testimonials intercalados
  - Sticky CTA bar
  - Comprehensive content

#### sales-shortform.html
- **Descripción**: Short-form product page
- **Props**: product_name, hero_image, features (list), price, cta_text, social_proof
- **Características**:
  - Concisa y al punto
  - Product images/gallery
  - Key features destacadas
  - Single CTA principal
  - Quick social proof
  - 2-3 scrolls de altura

#### service-presentation.html
- **Descripción**: Service presentation/portfolio page
- **Props**: service_name, description, portfolio_items (list), process_steps, testimonials, cta_text
- **Características**:
  - Service overview
  - Portfolio/work examples
  - Process explanation
  - Client testimonials
  - Pricing (opcional)
  - Contact CTA

#### course-landing.html
- **Descripción**: Online course landing page
- **Props**: course_name, instructor_info, curriculum (list), duration, format, price, testimonials, cta_text
- **Características**:
  - Course curriculum expandible
  - Instructor bio y credentials
  - Video de preview del curso
  - Student testimonials
  - Course details (duration, format)
  - Enrollment CTA

#### saas-pricing-page.html
- **Descripción**: SaaS product pricing page completa
- **Props**: product_name, plans (list), features_comparison, testimonials, faqs, cta_texts
- **Características**:
  - Multiple pricing tiers
  - Feature comparison table
  - Toggle monthly/annual
  - Free trial option
  - FAQs section
  - Enterprise contact option

#### event-registration.html
- **Descripción**: Event registration page
- **Props**: event_name, date_location, agenda, speakers (list), pricing, form_fields, benefits
- **Características**:
  - Event details destacados
  - Agenda/schedule
  - Speaker bios con fotos
  - Pricing options (early bird, etc)
  - Registration form
  - Venue map

---

### 14. Funnel Components - Checkout (12 componentes)

#### checkout-single-product.html
- **Descripción**: Checkout page para un solo producto
- **Props**: product_info, price, form_fields (billing, shipping), payment_fields
- **Características**:
  - Product summary visible
  - Billing/shipping forms
  - Payment method selection
  - Order total breakdown
  - Trust badges
  - Submit order button

#### checkout-multistep.html
- **Descripción**: Checkout multi-paso
- **Props**: steps (list), product_info, form_fields_by_step
- **Características**:
  - Progress indicator
  - Step 1: Contact info
  - Step 2: Shipping
  - Step 3: Payment
  - Back/Next navigation
  - Summary sidebar persistent

#### order-bump-section.html
- **Descripción**: Order bump checkbox en checkout
- **Props**: bump_product_name, bump_price, bump_description, bump_image
- **Características**:
  - Checkbox destacado
  - Product thumbnail
  - "Add to order" CTA
  - Price visible
  - Discount badge (si aplica)
  - Positioned en checkout flow

#### payment-form.html
- **Descripción**: Payment form standalone
- **Props**: accepted_methods, card_fields, billing_fields
- **Características**:
  - Credit card number, expiry, CVV
  - Cardholder name
  - Payment icons (Visa, MC, etc)
  - Secure badges
  - Validation visual feedback
  - Save payment method checkbox (opcional)

#### trust-badges.html
- **Descripción**: Trust badges row para checkout
- **Props**: badges (list de {icon, text})
- **Características**:
  - Money-back guarantee
  - Secure payment
  - Free shipping
  - 24/7 support
  - Icons + text
  - Horizontal layout

#### guarantee-section.html
- **Descripción**: Guarantee/refund policy section
- **Props**: guarantee_days, guarantee_text, badge_icon
- **Características**:
  - Large guarantee badge
  - Clear policy text
  - Deadline clarity
  - Refund process explained
  - Builds trust at checkout

#### order-summary.html
- **Descripción**: Order summary sidebar
- **Props**: items (list), subtotal, shipping, tax, total, coupon_applied
- **Características**:
  - Product list con thumbnails
  - Quantity y price por item
  - Subtotal, shipping, tax breakdown
  - Grand total destacado
  - Edit cart link
  - Sticky sidebar (desktop)

#### shipping-calculator.html
- **Descripción**: Shipping cost calculator
- **Props**: shipping_methods (list de {name, price, delivery_time}), form_fields
- **Características**:
  - Zip code input
  - Calculate button
  - Shipping options con radio buttons
  - Delivery time estimates
  - Selected method highlighted
  - Updates order total

#### coupon-input.html
- **Descripción**: Coupon/discount code input
- **Props**: placeholder, apply_button_text
- **Características**:
  - Input field prominente
  - Apply button
  - Success/error states
  - Discount amount visible tras aplicar
  - Remove coupon option
  - Collapsible (opcional)

#### payment-methods.html
- **Descripción**: Payment method icons display
- **Props**: methods (list de {name, icon_url})
- **Características**:
  - Icons de tarjetas aceptadas
  - PayPal, Stripe, etc logos
  - Horizontal row
  - Grayscale o color
  - Builds trust sobre métodos disponibles

#### cart-totals.html
- **Descripción**: Cart totals breakdown table
- **Props**: subtotal, shipping, tax, discount, total
- **Características**:
  - Line items claros
  - Subtotal, envío, impuestos
  - Descuentos en negativo
  - Total final destacado
  - Clear typography
  - Currency formatting

---

### 15. Funnel Components - Upsells (6 componentes)

#### upsell-one-click.html
- **Descripción**: One-click upsell offer post-purchase
- **Props**: product_name, product_description, price, discount_text, image_url
- **Características**:
  - "Wait! Special Offer" headline
  - Product benefits
  - Discounted price
  - "Add to Order" button (one-click)
  - "No Thanks" link
  - Urgency text

#### upsell-comparison.html
- **Descripción**: Comparison upsell (upgrade a mejor versión)
- **Props**: current_product, upgrade_product, comparison_features, upgrade_cta
- **Características**:
  - Side-by-side comparison
  - Current vs Upgraded
  - Feature differential
  - Price difference
  - Upgrade CTA destacado
  - Show value of upgrade

#### bundle-discount.html
- **Descripción**: Bundle discount offer
- **Props**: bundle_name, products (list), original_price, bundle_price, savings
- **Características**:
  - Multiple products en bundle
  - Original price crossed out
  - Bundle price destacado
  - Savings amount highlighted
  - "Buy Bundle" CTA
  - Product thumbnails

#### related-products.html
- **Descripción**: Related products upsell
- **Props**: heading, products (list de {name, price, image_url, url})
- **Características**:
  - Grid de productos relacionados
  - Product cards con add to cart
  - "Frequently Bought Together"
  - Quick add functionality
  - 3-4 products típicamente

#### also-bought.html
- **Descripción**: "Customers Also Bought" section
- **Props**: products (list)
- **Características**:
  - Horizontal carousel
  - Product cards
  - Social proof implicit
  - Quick add buttons
  - Star ratings visible

#### upsell-countdown.html
- **Descripción**: Upsell con countdown timer urgency
- **Props**: product_info, offer_end_time, discount_percentage, cta_text
- **Características**:
  - Countdown timer prominente
  - Urgency messaging
  - One-time offer text
  - Discount badge
  - Accept/Decline buttons
  - Scarcity psychology

---

### 16. Funnel Components - Thank You Pages (5 componentes)

#### confirmation-animated.html
- **Descripción**: Thank you page con animación de confirmación
- **Props**: order_number, customer_name, next_steps (list)
- **Características**:
  - Animated checkmark/success icon
  - Order confirmation message
  - Order number destacado
  - Email confirmation notice
  - Next steps list
  - Download/access links (si aplica)

#### next-steps-checklist.html
- **Descripción**: Checklist de próximos pasos post-purchase
- **Props**: heading, steps (list de {title, description, completed})
- **Características**:
  - Interactive checklist
  - Steps numerados
  - Check icon al completar
  - Links a recursos
  - Onboarding guidance
  - Progress visible

#### onboarding-video.html
- **Descripción**: Thank you con video de onboarding
- **Props**: video_url, heading, description, additional_resources (list)
- **Características**:
  - Welcome video embed
  - "Getting Started" focus
  - Video autoplay (muted) opcional
  - Resources links debajo
  - Friendly, welcoming tone

#### social-share.html
- **Descripción**: Thank you con incentivo para compartir
- **Props**: share_heading, share_incentive, social_platforms (list)
- **Características**:
  - "Share and Get X" message
  - Social share buttons (FB, Twitter, etc)
  - Referral link generator
  - Discount code para compartir
  - Viral loop mechanics

#### referral-program.html
- **Descripción**: Thank you con programa de referidos
- **Props**: referral_incentive, referral_link, share_methods
- **Características**:
  - Unique referral link
  - Copy link button
  - Incentive explanation (10% off, etc)
  - Share via email/social
  - Referral tracking dashboard link
  - Gamification elements

---

### 17. Funnel Components - Scarcity/Urgency (8 componentes)

#### countdown-circular.html
- **Descripción**: Countdown timer circular/reloj
- **Props**: end_datetime, heading, subheading
- **Características**:
  - Circular timer design
  - Días, horas, minutos, segundos
  - Animated circle fill
  - Large numbers
  - Heading arriba del timer
  - Visual urgency

#### countdown-inline.html
- **Descripción**: Countdown timer inline simple
- **Props**: end_datetime, prefix_text
- **Características**:
  - Inline con texto (ej: "Offer ends in:")
  - Boxes para días/horas/min/seg
  - Compact design
  - Can be placed anywhere
  - Real-time JavaScript update

#### limited-spots-badge.html
- **Descripción**: Badge de spots limitados
- **Props**: spots_remaining, total_spots
- **Características**:
  - "Only X spots left!" message
  - Progress bar visual
  - Spots remaining number
  - Color coding (red cuando pocos)
  - Badge/pill design
  - Dynamic update (opcional)

#### stock-counter.html
- **Descripción**: Stock counter bar
- **Props**: items_remaining, total_items, low_stock_threshold
- **Características**:
  - "Only X left in stock" text
  - Progress bar de stock
  - Color change cuando bajo stock
  - Inventory scarcity
  - Positioned cerca de CTA

#### flash-sale-banner.html
- **Descripción**: Flash sale banner prominente
- **Props**: sale_text, discount_percentage, end_time, cta_text
- **Características**:
  - Full-width banner destacado
  - Bright colors (red, yellow)
  - Discount % grande
  - Countdown inline
  - CTA button en banner
  - Closeable (opcional)

#### exit-intent-popup.html
- **Descripción**: Exit intent popup con oferta
- **Props**: heading, offer_text, discount_code, form_fields, close_button
- **Características**:
  - Triggers al intentar salir de página
  - Overlay modal
  - Special offer (discount, etc)
  - Email capture form
  - Close X button
  - One-time display (cookie)

#### sticky-countdown-bar.html
- **Descripción**: Sticky countdown bar top/bottom
- **Props**: message, end_datetime, cta_text, cta_url, position
- **Características**:
  - Fixed position top o bottom
  - Countdown timer inline
  - CTA button en bar
  - Always visible al scroll
  - Slide-in animation
  - Collapsible option

#### seasonal-urgency.html
- **Descripción**: Seasonal urgency message (ej: Black Friday)
- **Props**: event_name, end_date, benefits (list), cta_text
- **Características**:
  - Event-themed design
  - Countdown to event end
  - Special offer highlights
  - Festive aesthetic
  - Banner or section format

---

### 18. Funnel Components - Social Proof (10 componentes)

#### live-notifications.html
- **Descripción**: Notificaciones live de compras/registros
- **Props**: notifications (list de {name, action, time_ago, location})
- **Características**:
  - Small popup bottom-left/right
  - "Juan from Buenos Aires just purchased..."
  - Avatar/icon
  - Fade in/out animation
  - Multiple notifications cycling
  - Real or simulated data

#### review-carousel-ratings.html
- **Descripción**: Carousel de reviews con ratings
- **Props**: reviews (list de {text, author, rating, date})
- **Características**:
  - Slider de reviews
  - Star ratings visible
  - Author name y fecha
  - Avatar opcional
  - Navigation arrows/dots
  - Auto-rotate

#### video-testimonials-grid.html
- **Descripción**: Grid de video testimonials
- **Props**: heading, videos (list de {thumbnail, video_url, author, company})
- **Características**:
  - Video thumbnails en grid
  - Play overlay icon
  - Modal video player al click
  - Author info debajo
  - 2-3 cols layout
  - Compelling thumbnails

#### case-study-cards.html
- **Descripción**: Case study cards con resultados
- **Props**: heading, case_studies (list de {client, challenge, solution, results, logo})
- **Características**:
  - Card por case study
  - Client logo
  - Before/after o results destacados
  - Read full case study link
  - Grid o carousel
  - Quantified results

#### logo-wall-clients.html
- **Descripción**: Wall de logos de clientes
- **Props**: heading, logos (list de {image_url, alt_text})
- **Características**:
  - Grid denso de logos
  - "Trusted by" heading
  - Logos grayscale, color en hover
  - Responsive grid
  - Equal sizing/spacing
  - Link a sitios clientes (opcional)

#### trust-badges-row.html
- **Descripción**: Row de trust badges
- **Props**: badges (list de {icon, text})
- **Características**:
  - Badges en línea horizontal
  - "Secure Payment", "Money-Back", etc
  - Icon + text
  - Equal spacing
  - Centered layout
  - Positioned estratégicamente

#### certification-seals.html
- **Descripción**: Certification/award seals
- **Props**: seals (list de {image_url, description})
- **Características**:
  - Certificaciones oficiales
  - Awards/recognitions
  - Seal images
  - Tooltips con descripción
  - Horizontal layout
  - Build authority

#### money-back-guarantee.html
- **Descripción**: Money-back guarantee badge
- **Props**: guarantee_days, guarantee_text, badge_design
- **Características**:
  - Large guarantee seal/badge
  - "30-day money-back" prominent
  - Policy explanation
  - Visual badge design (seal, shield)
  - Clickable para más info
  - Risk reversal

#### press-mentions.html
- **Descripción**: Press mentions/as seen on
- **Props**: heading, publications (list de {logo, article_url, quote})
- **Características**:
  - "As Seen On" heading
  - Publication logos
  - Links a artículos
  - Quotes excerpts (opcional)
  - Credibility boost
  - Logo grid layout

#### user-counter.html
- **Descripción**: User/customer counter
- **Props**: count, label, icon
- **Características**:
  - Large number (ej: "10,000+")
  - Label (ej: "Happy Customers")
  - Icon relevante
  - Animated counter (opcional)
  - Social proof por volumen
  - Simple y directo

---

### 19. Funnel Components - Lead Magnets (5 componentes)

#### pdf-preview-download.html
- **Descripción**: Preview de PDF con botón de descarga
- **Props**: pdf_title, pdf_description, preview_image, form_fields, download_text
- **Características**:
  - Mockup visual del PDF (ebook cover)
  - Descripción de contenido
  - Email capture form
  - Download button post-submit
  - Preview pages (opcional)
  - Instant download message

#### email-course-signup.html
- **Descripción**: Signup para email course/serie
- **Props**: course_title, course_description, lessons_count, duration, form_fields
- **Características**:
  - Course overview
  - Número de lessons
  - Duración (ej: 5 días)
  - What you'll learn list
  - Email signup form
  - Privacy assurance

#### calculator-tool.html
- **Descripción**: Calculator/tool interactivo
- **Props**: tool_name, input_fields (list), calculate_button, result_template
- **Características**:
  - Input fields relevantes
  - Calculate button
  - Result display area
  - Email gate antes de result (opcional)
  - Useful, valuable tool
  - Capture leads via utility

#### quiz-assessment-steps.html
- **Descripción**: Quiz de assessment con steps
- **Props**: quiz_title, questions (list de {text, type, options}), result_types
- **Características**:
  - Multi-step quiz
  - Progress bar
  - Question types: multiple choice, scale, etc
  - Result personalized al final
  - Email gate pre-result
  - Engagement high

#### resource-library-grid.html
- **Descripción**: Library de recursos descargables
- **Props**: heading, resources (list de {title, type, thumbnail, form_required})
- **Características**:
  - Grid de recursos (PDFs, templates, etc)
  - Thumbnail/icon por recurso
  - Resource type badge
  - Click to download (con form si aplica)
  - Search/filter (opcional)
  - Multiple lead magnets

---

### 20. Complete Funnel Templates (15-20 templates completos)

#### Webinar Funnel (3 páginas)

**1-landing.html**
- **Descripción**: Landing page de registro al webinar
- **Componentes incluidos**: hero-with-form, features-grid-3col, testimonials-carousel, stats-centered, countdown-inline, trust-badges-row, footer-minimal
- **Características**: Registro simple, beneficios del webinar, host info, countdown timer

**2-registration.html**
- **Descripción**: Confirmación de registro
- **Componentes incluidos**: confirmation-animated, next-steps-checklist, social-share, calendar integration reminder
- **Características**: Confirmación, add to calendar, reminder setup, share option

**3-thank-you.html**
- **Descripción**: Post-webinar thank you
- **Componentes incluidos**: onboarding-video, cta-simple (replay), related-products
- **Características**: Replay access, special offer, next webinar promotion

---

#### Product Funnel (5 páginas)

**1-landing.html**
- **Descripción**: Landing page de captura inicial
- **Componentes incluidos**: hero-centered, features-alternating, testimonials-grid, stats-centered, cta-split-form, footer-multicolumn
- **Características**: Awareness stage, problema identificado, solución presentada

**2-sales-page.html**
- **Descripción**: Long-form sales page
- **Componentes incluidos**: hero-split, sales-longform sections, video-testimonials-grid, pricing-cards, faq-accordion, multiple CTAs, guarantee-section
- **Características**: Deep dive del producto, storytelling, testimonials, pricing, FAQs

**3-checkout.html**
- **Descripción**: Checkout page
- **Componentes incluidos**: checkout-single-product, order-bump-section, trust-badges, payment-form, order-summary
- **Características**: Simple checkout, order bump, garantías visibles

**4-upsell.html**
- **Descripción**: One-time offer upsell
- **Componentes incluidos**: upsell-one-click, upsell-countdown, testimonial-featured
- **Características**: Special offer post-purchase, countdown urgency, one-click add

**5-thank-you.html**
- **Descripción**: Thank you y onboarding
- **Componentes incluidos**: confirmation-animated, onboarding-video, next-steps-checklist, referral-program
- **Características**: Order confirmation, getting started guide, referral incentive

---

#### Lead Magnet Funnel (2 páginas)

**1-landing.html**
- **Descripción**: Lead magnet landing page
- **Componentes incluidos**: hero-with-form, pdf-preview-download, features-grid-3col, testimonials-wall, trust-badges-row
- **Características**: Lead magnet preview, beneficios, form de captura, social proof

**2-thank-you-download.html**
- **Descripción**: Thank you con descarga
- **Componentes incluidos**: confirmation-animated, download button prominente, cta-simple (tripwire offer), email-course-signup (additional opt-in)
- **Características**: Descarga inmediata, tripwire offer, value stack

---

#### Consultation Funnel (3 páginas)

**1-landing.html**
- **Descripción**: Consultation request landing
- **Componentes incluidos**: hero-split, process-steps, team-cards-social (consultant), testimonials-carousel, contact-simple (application form)
- **Características**: Consultant credentials, process explained, qualifying questions

**2-application-form.html**
- **Descripción**: Detailed application form
- **Componentes incluidos**: multistep-wizard, progress indicator, qualifying questions
- **Características**: In-depth questionnaire, pre-qualification, calendar integration opcional

**3-confirmation.html**
- **Descripción**: Confirmation de solicitud
- **Componentes incluidos**: confirmation-animated, next-steps-checklist, contact info, video de introducción
- **Características**: Expectativas claras, próximos pasos, preparación para consulta

---

## Sistema de Screenshots Automatizado

### Funcionalidad Requerida

**Script: `scripts/generate_screenshots.py`**

El script debe:
1. Levantar un servidor HTTP local sirviendo los componentes
2. Usar Playwright para navegar a cada componente HTML
3. Tomar screenshots en 3 viewports diferentes:
   - Desktop: 1920x1080
   - Tablet: 768x1024
   - Mobile: 375x812
4. Guardar screenshots en `assets/screenshots/{categoria}/{componente}-{viewport}.png`
5. Generar screenshots con full-page capture (scroll completo)
6. Manejar errores gracefully
7. Reportar progreso en consola
8. Generar log de screenshots creados

**Script: `scripts/serve.py`**

Servidor HTTP simple que:
1. Sirve archivos estáticos desde