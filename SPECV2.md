# Landing Components Library - Especificaciones V2

## Resumen Ejecutivo

Esta especificación V2 completa las **3 funcionalidades pendientes** del proyecto Landing Components Library:

1. ✅ **Product Funnel Completo** (5 páginas)
2. ✅ **Sistema de Screenshots Automático** (Playwright)
3. ✅ **JavaScript Interactivo** (Carousels, Accordions, Tabs, Modals)

**Estado Actual:** 110+ componentes implementados, demo funcional, documentación completa
**Objetivo:** Completar funcionalidades interactivas y automatización

---

## Contexto del Proyecto

### Estructura Actual
```
repo_components/
├── assets/
│   ├── css/
│   │   ├── input.css
│   │   ├── output.css
│   │   └── variables.css
│   ├── js/
│   │   └── main.js              # JavaScript básico actual
│   └── screenshots/              # VACÍO - pendiente generar
│
├── components/                   # 110+ componentes implementados
│   ├── navigation/ (7)
│   ├── heroes/ (10)
│   ├── features/ (8)
│   ├── testimonials/ (5)
│   ├── cta/ (6)
│   ├── forms/ (5)
│   ├── pricing/ (4)
│   ├── teams/ (3)
│   ├── stats/ (3)
│   ├── content/ (5)
│   ├── footers/ (4)
│   └── funnels/ (57)
│
├── templates/
│   ├── base.html
│   └── complete-funnels/
│       ├── webinar-funnel/ (✅ 3 páginas)
│       ├── lead-magnet-funnel/ (✅ 2 páginas)
│       ├── consultation-funnel/ (✅ 3 páginas)
│       └── product-funnel/      # ❌ PENDIENTE (5 páginas)
│
├── demo/
│   ├── index.html               # ✅ Funcional
│   ├── preview.html             # ✅ Funcional
│   └── docs.html                # ✅ Funcional
│
├── scripts/
│   ├── serve.py                 # ✅ Funcional
│   ├── generate_screenshots.py  # ❌ PENDIENTE implementar
│   ├── requirements.txt         # ❌ PENDIENTE crear
│   └── README.md                # ⚠️ PENDIENTE actualizar
│
├── package.json                 # ✅ Funcional
├── tailwind.config.js           # ✅ Funcional
└── README.md                    # ✅ Funcional
```

---

## TAREA 1: Product Funnel Completo

### Objetivo
Crear las **5 páginas faltantes** del embudo de producto completo en `templates/complete-funnels/product-funnel/`, siguiendo la estructura y estilo de los otros funnels implementados (webinar, lead-magnet, consultation).

### Archivos a Crear
```
templates/complete-funnels/product-funnel/
├── 1-landing.html
├── 2-sales-page.html
├── 3-checkout.html
├── 4-upsell.html
├── 5-thank-you.html
└── README.md
```

---

### Página 1: Landing Page (`1-landing.html`)

**Propósito:** Captura inicial de interés, awareness del problema/solución

**Componentes a Incluir:**
1. Hero centrado con título impactante, subtítulo, 2 CTAs (primario y secundario)
2. Features grid de 3 columnas con iconos y descripciones
3. Logo wall de clientes ("Trusted by")
4. Carousel de testimonials con ratings y avatares
5. Stats centrados (3-4 números impactantes)
6. CTA split con formulario de captura (nombre + email)
7. Footer minimal

**Características Específicas:**
- Hero con background gradient
- Scroll suave entre secciones
- CTAs apuntando a sales page
- Mobile-first responsive en todos los componentes
- Animaciones sutiles (fadeIn al scroll)

**Variables de Contexto Requeridas:**
- `hero`: title, subtitle, cta_primary_text, cta_primary_url, cta_secondary_text, cta_secondary_url, background_type
- `features`: lista de {icon, title, description}
- `stats`: lista de {number, label}
- `testimonials`: lista de {text, author, rating, avatar_url}
- `footer`: company_name, links, copyright_text

**Link de Navegación:**
- CTA principal debe apuntar a `2-sales-page.html`

---

### Página 2: Sales Page (`2-sales-page.html`)

**Propósito:** Venta profunda con storytelling, long-form content persuasivo

**Componentes a Incluir:**
1. Hero split con imagen/video del producto
2. Sección "El Problema" (custom HTML) - descripción del pain point, agitación
3. Sección "La Solución" (custom HTML) - presentación del producto, diferenciadores
4. Features alternating (4-6 features con imágenes)
5. Video testimonials grid (3-6 testimonials)
6. Case study cards (2-3 casos con antes/después)
7. Pricing cards (2-3 opciones, plan destacado)
8. FAQ accordion (8-12 preguntas)
9. Money-back guarantee badge/section
10. CTA simple grande final
11. Footer multicolumn completo

**Características Específicas:**
- Página larga (múltiples scrolls)
- CTAs estratégicamente ubicados cada 2-3 secciones
- Sticky CTA bar que aparece después de 500px de scroll
- Rich content (imágenes, videos, testimonials intercalados)
- Storytelling structure: Problema → Agitación → Solución → Proof → Oferta
- Mobile optimizado con stack vertical

**JavaScript Necesario:**
- Sticky CTA bar activado por scroll
- Video modals para testimonials (click abre modal)
- Accordion funcional en FAQ
- Smooth scroll a secciones

**Variables de Contexto Requeridas:**
- `hero`: title, subtitle, media_url, media_type
- `features`: lista de features detalladas con imágenes
- `testimonials`: lista de videos con thumbnails
- `case_studies`: lista con challenge, solution, results
- `pricing_plans`: lista de planes con features y precios
- `faqs`: lista de {question, answer}

**Link de Navegación:**
- CTAs deben apuntar a `3-checkout.html`

---

### Página 3: Checkout (`3-checkout.html`)

**Propósito:** Captura de información de pago y finalización de compra

**Layout:** 2 columnas (main content + sidebar en desktop, stack en mobile)

**Componentes - Columna Izquierda:**
1. Header simple con logo y progress indicator
2. Checkout form (billing + shipping)
3. Payment form (card fields, CVV, expiry, billing address)
4. Order bump section (checkbox para agregar producto adicional)
5. Coupon input (collapsible)

**Componentes - Columna Derecha (Sidebar):**
1. Order summary (sticky en desktop)
   - Product info, quantity, subtotal, shipping, tax, total
2. Trust badges row
3. Guarantee section reminder

**Componentes - Footer:**
- Footer minimal con solo links legales (Terms, Privacy)

**Características Específicas:**
- Layout responsive: 2 columnas en desktop, stack en mobile
- Order summary sticky en desktop, colapsable al inicio en mobile
- Validación de formularios (HTML5 + JavaScript)
- Indicadores de loading en submit button
- Error states visuales en campos
- Order summary actualizable en tiempo real
- Coupon application dinámica (actualiza total)
- Order bump checkbox actualiza total al togglear
- Security badges prominentes para confianza

**JavaScript Necesario:**
- Form validation completa
- Order total calculator dinámico
- Coupon code application
- Order bump toggle (actualiza precio)
- Card number formatting automático
- Submit button state management (loading, disabled)
- Error/success messages display

**Variables de Contexto Requeridas:**
- `product`: name, price, image_url
- `shipping_methods`: lista de opciones con precios
- `trust_badges`: lista de badges
- `guarantee`: días, texto

**Link de Navegación:**
- Submit button lleva a `4-upsell.html`

---

### Página 4: Upsell (`4-upsell.html`)

**Propósito:** One-time offer post-purchase para maximizar AOV (Average Order Value)

**Componentes a Incluir:**
1. Header simple con logo y "Special One-Time Offer"
2. Upsell one-click card grande:
   - "Wait! Before you go..." headline
   - Producto destacado con imagen grande
   - Beneficios en bullet points
   - Precio con descuento visible
   - "Add to Order" button grande
   - "No Thanks" link pequeño debajo
3. Countdown timer circular (urgencia)
4. Testimonial featured del producto upsell
5. Trust badges row
6. Sección "What You Get" (lista con checkmarks de todo incluido)
7. Footer minimal

**Características Específicas:**
- Single-column layout centrado
- Background con subtle gradient
- Foco total en la oferta (sin navbar distractora)
- Mobile optimizado
- Countdown timer funcional con JavaScript
- One-click "Add to Order" (sin re-ingreso de datos de pago)
- Clear decline option ("No Thanks" link)

**JavaScript Necesario:**
- Countdown timer funcional (actualización en tiempo real)
- One-click add to order functionality
- "No thanks" redirect a thank you page
- Timer expiration behavior (redirect o disable offer)

**Variables de Contexto Requeridas:**
- `upsell_product`: name, description, image_url, price, discount_percentage
- `countdown_end`: datetime para countdown
- `testimonial`: text, author, role, avatar_url
- `whats_included`: lista de items incluidos

**Links de Navegación:**
- "Add to Order" → `5-thank-you.html`
- "No Thanks" → `5-thank-you.html`

---

### Página 5: Thank You (`5-thank-you.html`)

**Propósito:** Confirmación de compra, onboarding inicial, referral incentive

**Componentes a Incluir:**
1. Confirmation animated (checkmark grande animado, "Order Confirmed!")
2. Order details section (custom HTML):
   - Order number visible
   - Resumen de productos comprados
   - Total pagado
   - Información de envío (si aplica)
   - "You'll receive an email confirmation"
3. Next steps checklist interactivo:
   - "Check your email"
   - "Download resources"
   - "Join our community"
   - Checkboxes interactivos
4. Onboarding video embed:
   - "Getting Started with [Product]"
   - Welcome video 2-5 minutos
5. Referral program section:
   - "Share and earn X% off"
   - Unique referral link generado
   - Copy link button
   - Social share buttons
6. CTA simple: "Join our Community" o engagement
7. Footer minimal

**Características Específicas:**
- Tone celebratorio y welcoming
- Clear next steps para reducir buyer's remorse
- Onboarding content prominente
- Referral incentive bien visible
- Mobile responsive en todos los elementos
- No pressure, solo value agregado

**JavaScript Necesario:**
- Animated checkmark (trigger CSS animation)
- Copy referral link functionality (clipboard API)
- Checklist interactivo con localStorage para persistir estado
- Video player básico (controles nativos)

**Variables de Contexto Requeridas:**
- `order`: order_number, items, total, shipping_info
- `customer_name`: para personalización
- `next_steps`: lista de steps
- `onboarding_video_url`: URL del video
- `referral_link`: unique link generado
- `referral_incentive`: texto del incentivo

**No hay navegación adicional** - es página final del funnel

---

### README.md del Product Funnel

**Contenido Requerido:**

1. **Título y Descripción**
   - Nombre: "Product Funnel - 5 Páginas"
   - Descripción del embudo completo

2. **Páginas del Funnel**
   - Lista de las 5 páginas con descripción breve de cada una
   - Objetivo de cada página
   - Componentes principales incluidos
   - CTA principal de cada página

3. **Flujo Completo**
   - Diagrama de texto mostrando: Landing → Sales → Checkout → Upsell → Thank You

4. **Variables de Contexto**
   - Referencia a que cada archivo HTML documenta sus variables

5. **Uso**
   - Instrucciones básicas de implementación
   - Conexión a backend necesaria
   - Integración payment processor
   - Setup de emails y analytics

---

## TAREA 2: Sistema de Screenshots Automático con Playwright

### Objetivo
Implementar script de Python con Playwright que genere screenshots automáticos de **todos los 110+ componentes** en 3 viewports (Desktop, Tablet, Mobile).

### Archivos a Crear/Modificar

```
scripts/
├── generate_screenshots.py     # Crear nuevo
├── requirements.txt            # Crear nuevo
├── serve.py                    # Ya existe (verificar funcionalidad)
└── README.md                   # Actualizar documentación
```

```
assets/
└── screenshots/                # Directorio output
    ├── navigation/
    ├── heroes/
    ├── features/
    ├── testimonials/
    ├── cta/
    ├── forms/
    ├── pricing/
    ├── teams/
    ├── stats/
    ├── content/
    ├── footers/
    └── funnels/
        ├── landing-pages/
        ├── sales-pages/
        ├── checkout/
        ├── upsells/
        ├── thank-you/
        ├── scarcity/
        ├── social-proof/
        └── lead-magnets/
```

---

### requirements.txt

**Dependencias a incluir:**
- playwright==1.40.0
- pathlib (builtin)

**Nota post-instalación:** Documento debe indicar que después de `pip install -r requirements.txt` se debe ejecutar `playwright install chromium`

---

### generate_screenshots.py - Especificaciones

**Configuración Base:**
- COMPONENTS_DIR = Path('components')
- SCREENSHOTS_DIR = Path('assets/screenshots')
- BASE_URL = 'http://localhost:8000'
- VIEWPORTS = {'desktop': 1920x1080, 'tablet': 768x1024, 'mobile': 375x812}

**Funcionalidad Principal:**

1. **Descubrimiento de Componentes**
   - Recorrer recursivamente directorio `components/`
   - Encontrar todos los archivos `.html`
   - Excluir archivos que no sean componentes (README, base, etc)
   - Retornar lista de paths de componentes

2. **Extracción de Metadata**
   - Determinar categoría desde path del componente
   - Ejemplo: `components/heroes/hero-centered.html` → categoría = 'heroes'
   - Nombre del componente desde filename sin extensión

3. **Gestión de Directorios**
   - Crear automáticamente directorios en `assets/screenshots/` si no existen
   - Mantener estructura de carpetas idéntica a `components/`

4. **Inicialización de Playwright**
   - Usar Chromium en modo headless
   - Configurar browser con opciones básicas

5. **Captura de Screenshots**
   - Para cada componente encontrado:
     - Para cada viewport (desktop, tablet, mobile):
       - Crear nueva página con viewport específico
       - Navegar a URL del componente via preview system
       - Esperar network idle
       - Esperar 500ms adicional para animaciones
       - Capturar screenshot full-page
       - Guardar con nombre: `{component-name}-{viewport}.png`
       - Cerrar página

6. **Preview URL Structure**
   - Los componentes deben abrirse via: `http://localhost:8000/demo/preview.html?component=components/{category}/{component-name}.html`
   - Esto asegura que tengan estilos CSS cargados correctamente

7. **Screenshot Configuration**
   - Full page capture habilitado
   - Formato PNG
   - Wait until 'networkidle'
   - Timeout de 30 segundos por componente

8. **Logging y Progreso**
   - Mostrar progreso en tiempo real:
     - `[X/110] components/category/component-name.html`
     - `  ✓ Desktop (1920x1080) → path/to/screenshot.png`
     - `  ✓ Tablet (768x1024) → path/to/screenshot.png`
     - `  ✓ Mobile (375x812) → path/to/screenshot.png`
   - Resumen final con estadísticas:
     - Total componentes procesados
     - Total screenshots generados
     - Componentes fallidos (si hay)
     - Tiempo total elapsed

9. **Manejo de Errores**
   - Try-catch por cada componente (un error no debe detener todo)
   - Log de errores específicos con componente y razón
   - Continuar con siguiente componente después de error
   - Al final, mostrar lista de componentes fallidos

10. **Optimizaciones**
    - Reutilizar instancia de browser para todos los screenshots
    - Cerrar páginas después de cada screenshot para liberar memoria
    - Progress updates cada componente completado

**Output Esperado:**

Screenshots guardados en:
```
assets/screenshots/
  navigation/
    navbar-transparent-desktop.png
    navbar-transparent-tablet.png
    navbar-transparent-mobile.png
    navbar-solid-desktop.png
    ...
  heroes/
    hero-centered-desktop.png
    hero-centered-tablet.png
    hero-centered-mobile.png
    ...
```

**Total:** Aproximadamente 330 screenshots (110 componentes × 3 viewports)

---

### scripts/README.md - Documentación

**Contenido Requerido:**

1. **Título:** "Scripts de Automatización"

2. **Sección: generate_screenshots.py**
   - Descripción: Genera screenshots automáticos de todos los componentes en 3 viewports
   - Prerequisitos:
     - Instalación de dependencias: `pip install -r requirements.txt`
     - Instalación de Chromium: `playwright install chromium`
   - Uso:
     - Terminal 1: Levantar servidor con `python3 serve.py`
     - Terminal 2: Ejecutar `python3 generate_screenshots.py`
   - Output: Screenshots en `assets/screenshots/` organizados por categoría
   - Configuración: Variables editables en el script (VIEWPORTS, TIMEOUT, etc)
   
3. **Troubleshooting Section**
   - Error "Connection refused": Verificar servidor corriendo
   - Error "Chromium not found": Ejecutar `playwright install chromium`
   - Screenshots en blanco: Verificar preview.html carga estilos correctamente

4. **Sección: serve.py**
   - Descripción: Servidor HTTP simple para desarrollo
   - Uso: `python3 serve.py [puerto]`
   - Default: http://localhost:8000
   - Características: CORS habilitado, cache deshabilitado, auto-abre browser

---

### Integración con Demo

**Actualización de `demo/index.html`:**

Cada component card debe mostrar thumbnail preview:

**Features a Agregar:**
- Thumbnail image de cada componente (screenshot desktop)
- Lazy loading de imágenes
- Hover effect en thumbnails (scale transform)
- Fallback placeholder si screenshot no existe

**CSS Necesario:**
- `.thumbnail` container con aspect-ratio 16/9
- Overflow hidden para clipping
- Border radius
- Hover transform scale(1.05)
- Transition suave

---

## TAREA 3: JavaScript Interactivo para Componentes

### Objetivo
Implementar JavaScript funcional para componentes que requieren interactividad dinámica, manteniendo código modular y ligero.

### Estructura de Archivos

```
assets/js/
├── main.js              # Ya existe - punto de entrada, importa módulos
├── carousel.js          # Nuevo - funcionalidad de carousels/sliders
├── accordion.js         # Nuevo - accordions colapsables
├── tabs.js              # Nuevo - navegación por tabs
├── modal.js             # Nuevo - modals/popups
├── countdown.js         # Nuevo - countdown timers
├── forms.js             # Nuevo - enhancements de formularios
└── mobile-menu.js       # Nuevo - mobile hamburger menu
```

**Estrategia:** Cada funcionalidad en su propio archivo, importados y inicializados en `main.js`

---

### 1. Carousel/Slider (`carousel.js`)

**Componentes Afectados:**
- `testimonials/testimonials-carousel.html`
- `heroes/hero-slider.html`
- `funnels/social-proof/review-carousel-ratings.html`

**Funcionalidades Requeridas:**

1. **Auto-rotation**
   - Rotar slides automáticamente cada X segundos (configurable)
   - Pausar auto-rotation en hover
   - Reanudar al salir del hover
   - Reiniciar timer después de interacción manual

2. **Navegación Manual**
   - Botones prev/next funcionales
   - Click en dots indicator para saltar a slide específico
   - Keyboard navigation (arrow left/right)
   - Loop: al llegar al final volver al inicio y viceversa

3. **Touch Gestures (Mobile)**
   - Swipe left/right para cambiar slides
   - Touch-friendly con thresholds apropiados
   - Prevent scroll vertical durante swipe horizontal

4. **Transiciones Suaves**
   - Fade o slide transitions (configurable)
   - Duración de transición configurable
   - No glitches visuales

5. **Indicators**
   - Dots actualizados en sync con slide actual
   - Active state visual en dot correspondiente
   - Accesibilidad (aria-labels)

**Configuración via Data Attributes:**
- `data-carousel="true"` - Activa el carousel
- `data-carousel-interval="5000"` - Intervalo en ms
- `data-carousel-auto="true"` - Auto-rotation on/off
- `data-carousel-pause-on-hover="true"` - Pausar en hover
- `data-carousel-transition="fade"` - Tipo de transición (fade/slide)

**HTML Structure Requirements:**
- Container con `data-carousel`
- Slides con clase común y data-slide index
- Prev/next buttons con clases específicas
- Dots container con buttons individuales que tienen data-slide-to

**Inicialización:**
- Auto-detectar todos los elementos `[data-carousel]` en DOMContentLoaded
- Instanciar carousel por cada elemento encontrado
- Configuración desde data attributes

---

### 2. Accordion (`accordion.js`)

**Componentes Afectados:**
- `features/features-accordion.html`
- `content/faq-accordion.html`
- Cualquier sección FAQ

**Funcionalidades Requeridas:**

1. **Toggle Collapse/Expand**
   - Click en header alterna entre abierto/cerrado
   - Smooth height transition al expandir/colapsar
   - Chevron icon rotación 180° en transición
   - Aria-expanded actualizado

2. **Single vs Multiple Mode**
   - Single mode: solo un item abierto a la vez (cerrar otros al abrir nuevo)
   - Multiple mode: varios items pueden estar abiertos simultáneamente
   - Configurablevia data attribute

3. **Default Open State**
   - Permitir items abiertos por defecto via clase 'open'
   - Mantener estado inicial al cargar página

4. **Smooth Animations**
   - Transición suave de altura (CSS max-height)
   - Duración configurable
   - No jumps visuales

5. **Accesibilidad**
   - Keyboard navigation (Enter/Space para toggle)
   - Proper ARIA attributes (aria-expanded, aria-controls)
   - Focus management

**Configuración via Data Attributes:**
- `data-accordion="true"` - Activa accordion
- `data-accordion-single="true"` - Single mode on/off
- `data-accordion-duration="300"` - Duración transición en ms

**HTML Structure Requirements:**
- Container con `data-accordion`
- Items con `data-accordion-item`
- Headers (buttons) con `data-accordion-header`
- Content containers con `data-accordion-content`
- Chevron icon dentro del header

**CSS Requirements:**
- `.accordion-content` con max-height 0 y overflow hidden por defecto
- `.accordion-item.open .accordion-content` con max-height grande
- Transition en max-height
- Icon rotation en `.accordion-item.open .accordion-icon`

---

### 3. Tabs (`tabs.js`)

**Componentes Afectados:**
- `navigation/tabs-navigation.html`
- `features/features-tabbed.html`
- `pricing/pricing-toggle.html` (variante especial)

**Funcionalidades Requeridas:**

1. **Tab Switching**
   - Click en tab button muestra panel correspondiente
   - Oculta todos los otros panels
   - Active state visual en tab seleccionado
   - Transición suave entre tabs

2. **Deep Linking (Opcional)**
   - Support para URL hash (#tab-features)
   - Al cargar página con hash, activar tab correspondiente
   - Update hash en URL al cambiar tab (sin scroll)

3. **Keyboard Navigation**
   - Arrow left/right para navegar entre tabs
   - Home/End para primer/último tab
   - Enter/Space para activar tab con focus

4. **Responsive**
   - Scroll horizontal en mobile si tabs no caben
   - Active tab indicator (underline) se mueve con animación

5. **Accesibilidad**
   - ARIA roles (tab, tabpanel, tablist)
   - aria-selected en tab activo
   - aria-controls/aria-labelledby relationships
   - Focus management

**Configuración via Data Attributes:**
- `data-tabs="true"` - Activa tabs
- `data-tabs-deep-linking="true"` - Habilita URL hash support

**HTML Structure Requirements:**
- Container con `data-tabs`
- Tab buttons con `data-tab-button` y data-tab="id"
- Tab panels con `data-tab-panel` y data-tab="id"
- Primer tab/panel con clase 'active' por defecto

**CSS Requirements:**
- Tabs no activos ocultos (display: none o opacity: 0)
- Tab activo visible
- Active indicator (underline) con transition
- Scroll horizontal behavior en mobile

---

### 4. Modal/Popup (`modal.js`)

**Componentes Afectados:**
- `funnels/scarcity/exit-intent-popup.html`
- Video testimonials (modal player)
- Cualquier componente con modal functionality

**Funcionalidades Requeridas:**

1. **Open/Close Triggers**
   - Open via click en trigger element (button, link)
   - Open programmatically via JavaScript
   - Close via:
     - Click en close button (X)
     - Click en backdrop overlay
     - Tecla Escape
     - Programmatically

2. **Animations**
   - Fade in/out de backdrop
   - Scale/slide animation del modal content
   - Smooth transitions

3. **Focus Management**
   - Trap focus dentro del modal mientras abierto
   - Focus en primer elemento interactivo al abrir
   - Restore focus a trigger element al cerrar

4. **Scroll Lock**
   - Prevenir scroll del body mientras modal abierto
   - Mantener scroll position al cerrar

5. **Multiple Modals Support**
   - Soportar múltiples modals en misma página
   - Identificación via IDs únicos

6. **Exit Intent (Especial)**
   - Detectar intención de salir de página (mouse sale por arriba)
   - Trigger modal automáticamente
   - Mostrar solo una vez por sesión (cookie o localStorage)

**Configuración via Data Attributes:**
- `data-modal-trigger="modal-id"` - En botón trigger
- `data-modal="modal-id"` - En modal container
- `data-modal-close` - En botones de cerrar
- `data-modal-exit-intent="true"` - Para exit intent behavior

**HTML Structure Requirements:**
- Modal container con `data-modal="unique-id"`
- Backdrop overlay
- Modal content wrapper
- Close button con `data-modal-close`
- Trigger element con `data-modal-trigger="unique-id"`

**CSS Requirements:**
- Modal hidden por defecto
- Modal activo con clase 'open'
- Backdrop con semi-transparent background
- Modal centrado en viewport
- Z-index apropiado
- Smooth transitions

---

### 5. Countdown Timer (`countdown.js`)

**Componentes Afectados:**
- `funnels/scarcity/countdown-circular.html`
- `funnels/scarcity/countdown-inline.html`
- `funnels/scarcity/sticky-countdown-bar.html`
- `cta/cta-countdown.html`
- `funnels/upsells/upsell-countdown.html`

**Funcionalidades Requeridas:**

1. **Display de Tiempo**
   - Días, Horas, Minutos, Segundos
   - Formato con leading zeros (09 en vez de 9)
   - Update cada segundo
   - Formato configurable (mostrar/ocultar días, etc)

2. **End Datetime Configuration**
   - Leer fecha de finalización desde data attribute
   - Format ISO 8601 o timestamp
   - Calcular diferencia con tiempo actual

3. **Update Loop**
   - setInterval para actualizar cada segundo
   - Cálculos precisos de tiempo restante
   - Clear interval al llegar a cero

4. **Expiration Behavior**
   - Al llegar a cero:
     - Mostrar mensaje "Expired" o custom text
     - Ejecutar callback opcional (ej: redirect, disable CTA)
     - Detener timer

5. **Visual Variants**
   - Circular countdown: progress ring animado
   - Inline: boxes para cada unidad de tiempo
   - Bar: progress bar horizontal

6. **Timezone Support**
   - Manejar timezones correctamente
   - Usar Date objects de JavaScript

**Configuración via Data Attributes:**
- `data-countdown="true"` - Activa countdown
- `data-countdown-end="2026-12-31T23:59:59Z"` - Fecha de fin (ISO)
- `data-countdown-format="dhms"` - Formato (d=días, h=horas, m=minutos, s=segundos)
- `data-countdown-expired-text="Offer Expired"` - Texto al expirar
- `data-countdown-on-expired="callback"` - Callback al expirar

**HTML Structure Requirements:**
- Container con `data-countdown`
- Elementos para cada unidad de tiempo con data-countdown-unit
- Ejemplo: `<span data-countdown-unit="days">00</span>`

**CSS Requirements:**
- Estilos para boxes/containers de números
- Circular: SVG circle con stroke-dashoffset animado
- Transiciones suaves en cambios de números

---

### 6. Form Enhancements (`forms.js`)

**Componentes Afectados:**
- `forms/contact-simple.html`
- `forms/contact-with-map.html`
- `forms/multistep-wizard.html`
- `funnels/checkout/checkout-single-product.html`
- `funnels/checkout/payment-form.html`

**Funcionalidades Requeridas:**

1. **Validación en Tiempo Real**
   - Validar campos mientras usuario escribe (debounced)
   - Mostrar errores inline debajo de campos
   - Iconos de error/success en campos
   - Prevenir submit si hay errores

2. **Validaciones Específicas**
   - Email: regex pattern validation
   - Phone: format validation
   - Credit card: Luhn algorithm
   - Required fields: no vacíos
   - Custom validations via data attributes

3. **Credit Card Formatting**
   - Auto-formatear número de tarjeta (espacios cada 4 dígitos)
   - Detectar tipo de tarjeta (Visa, MC, Amex) desde número
   - Formato de fecha de expiración (MM/YY)
   - CVV length validation según tipo de tarjeta

4. **Submit Handling**
   - Prevenir submit si validación falla
   - Loading state en botón de submit
   - Disable button durante submit
   - Success/error messages display después de submit
   - AJAX submit opcional (sin reload de página)

5. **Multi-step Wizard**
   - Navegación next/prev entre steps
   - Validación por step (no avanzar si hay errores)
   - Progress indicator actualizado
   - Save progress en localStorage (opcional)
   - Final submit en último step

6. **Order Total Calculator (Checkout)**
   - Calcular subtotal, shipping, tax, total
   - Update en tiempo real al cambiar cantidad
   - Apply coupon code (actualizar descuento y total)
   - Order bump toggle (agregar/quitar de total)

7. **Accesibilidad**
   - Anunciar errores a screen readers
   - Focus en primer campo con error
   - ARIA error messages
   - Clear error descriptions

**Configuración via Data Attributes:**
- `data-validate="true"` - Activa validación
- `data-validate-on="blur"` - Cuándo validar (blur, input, submit)
- `data-validation-rule="email"` - Tipo de validación
- `data-required="true"` - Campo requerido
- `data-error-message="Custom error"` - Mensaje de error personalizado

**HTML Structure Requirements:**
- Forms con `data-validate`
- Input fields con data-validation-rule
- Error message containers con data-error-for="field-id"
- Submit buttons con type="submit"

**CSS Requirements:**
- Estilos para estados: default, focus, error, success
- Error messages con color rojo
- Success con color verde
- Loading state en buttons (spinner)

---

### 7. Mobile Menu (`mobile-menu.js`)

**Componentes Afectados:**
- `navigation/navbar-transparent.html`
- `navigation/navbar-solid.html`
- `navigation/navbar-centered.html`
- `navigation/mobile-sidebar.html`

**Funcionalidades Requeridas:**

1. **Toggle Open/Close**
   - Click en hamburger icon abre menu
   - Click en close button (X) cierra menu
   - Click en backdrop overlay cierra menu
   - Click en menu link cierra menu (navegación)

2. **Animations**
   - Slide-in desde izquierda o derecha
   - Fade-in de backdrop
   - Smooth transitions
   - Transform animations

3. **Scroll Lock**
   - Prevenir scroll del body cuando menu abierto
   - Restore scroll al cerrar

4. **Focus Management**
   - Trap focus dentro del menu mientras abierto
   - Focus en primer link al abrir
   - Restore focus a hamburger al cerrar

5. **Responsive Behavior**
   - Activar solo en mobile/tablet (< 1024px)
   - Desktop: usar navbar normal
   - Auto-cerrar al cambiar a desktop size

6. **Submenu Support (Opcional)**
   - Expandir/colapsar submenus
   - Accordion-style para subcategorías

**Configuración via Data Attributes:**
- `data-mobile-menu="true"` - Activa mobile menu
- `data-mobile-menu-breakpoint="1024"` - Breakpoint en px
- `data-mobile-menu-direction="left"` - Dirección slide (left/right)

**HTML Structure Requirements:**
- Hamburger button con data-mobile-menu-toggle
- Mobile menu container con data-mobile-menu
- Close button dentro del menu
- Backdrop overlay
- Menu links list

**CSS Requirements:**
- Menu hidden por defecto (transform translateX off-screen)
- Menu activo con clase 'open'
- Backdrop overlay con transition
- Media queries para responsive

---

### 8. Integración en main.js

**Contenido de main.js:**

1. **Imports**
   - Importar todos los módulos (carousel, accordion, tabs, etc)
   - O usar script tags separados en HTML

2. **Inicialización Global**
   - DOMContentLoaded event listener
   - Inicializar cada módulo:
     - Auto-detectar elementos relevantes en DOM
     - Instanciar funcionalidades correspondientes
   - Setup de event delegation donde apropiado

3. **Utilidades Comunes**
   - Debounce function
   - Throttle function
   - Cookie/localStorage helpers
   - Smooth scroll helper

4. **Global Event Handlers**
   - Window resize handler (para responsive behaviors)
   - Scroll handler (para sticky elements, scroll-triggered animations)

**Orden de Inicialización:**
1. Mobile menu
2. Carousels
3. Accordions
4. Tabs
5. Modals
6. Countdowns
7. Forms
8. Otros

---

## Criterios de Calidad General

### Para Todas las Tareas

1. **Código Limpio**
   - Nomenclatura clara y descriptiva
   - Comentarios donde necesario
   - Indentación consistente
   - No código duplicado

2. **Responsive**
   - Mobile-first approach
   - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
   - Testear en 3 tamaños mínimo

3. **Accesibilidad**
   - HTML semántico
   - ARIA labels apropiados
   - Keyboard navigation
   - Focus management
   - Screen reader friendly

4. **Performance**
   - JavaScript vanilla (sin frameworks pesados)
   - Debounce/throttle en event handlers costosos
   - Lazy loading donde aplicable
   - Minimize DOM manipulation

5. **Cross-browser**
   - Chrome (últimas 2 versiones)
   - Firefox (últimas 2 versiones)
   - Safari (últimas 2 versiones)
   - Edge (últimas 2 versiones)

6. **Testing**
   - Testear todas las funcionalidades manualmente
   - Verificar en diferentes viewports
   - Testear flujos completos (user journeys)

---

## Documentación Requerida

### README Updates

**Actualizar README principal** con:
1. Mención de nuevo Product Funnel completado
2. Sección sobre sistema de screenshots
3. Instrucciones de generación de screenshots
4. Documentación de funcionalidades JavaScript interactivas

### Inline Documentation

**En código JavaScript:**
- JSDoc comments en funciones principales
- Descripción de parameters y return values
- Usage examples en comments

**En HTML templates:**
- Comentarios explicando secciones complejas
- Props/variables requeridas documentadas
- Usage examples en comentarios

---

## Comandos y Scripts

### Package.json Updates

**Agregar scripts útiles:**
- `npm run screenshots` - Ejecutar generate_screenshots.py
- Verificar que `npm run build` y `npm run watch` funcionen

### Ejecución del Proyecto

**Orden de comandos:**
1. `npm install` - Instalar dependencias Node
2. `npm run build` - Compilar Tailwind CSS
3. `python3 scripts/serve.py` - Levantar servidor
4. Abrir `http://localhost:8000/demo/`

**Para screenshots:**
1. Levantar servidor en terminal 1
2. En terminal 2: `python3 scripts/generate_screenshots.py`

---

## Resumen de Entregables

### Tarea 1: Product Funnel
- ✅ 5 páginas HTML completas
- ✅ README.md del funnel
- ✅ Variables de contexto documentadas
- ✅ Links de navegación funcionales

### Tarea 2: Screenshots
- ✅ Script generate_screenshots.py funcional
- ✅ requirements.txt con dependencias
- ✅ scripts/README.md actualizado
- ✅ ~330 screenshots generados
- ✅ Integración de thumbnails en demo

### Tarea 3: JavaScript Interactivo
- ✅ 7 módulos JavaScript implementados:
  - carousel.js
  - accordion.js
  - tabs.js
  - modal.js
  - countdown.js
  - forms.js
  - mobile-menu.js
- ✅ main.js actualizado con inicialización
- ✅ Componentes HTML actualizados con data attributes
- ✅ CSS necesario agregado

---

## Validación Final

### Checklist de Completitud

**Product Funnel:**
- [ ] Las 5 páginas existen y son accesibles
- [ ] Todos los componentes incluidos renderean correctamente
- [ ] Navegación entre páginas funciona
- [ ] Mobile responsive en todas las páginas
- [ ] Variables de contexto están documentadas

**Screenshots:**
- [ ] Script se ejecuta sin errores
- [ ] 330 screenshots generados correctamente
- [ ] Screenshots organizados en carpetas correctas
- [ ] Thumbnails visibles en demo
- [ ] Documentación completa en scripts/README.md

**JavaScript:**
- [ ] Todos los carousels funcionan (auto-rotate, navigation)
- [ ] Accordions expand/collapse suavemente
- [ ] Tabs switchean correctamente
- [ ] Modals abren/cierran apropiadamente
- [ ] Countdowns actualizan en tiempo real
- [ ] Forms validan correctamente
- [ ] Mobile menus funcionan en responsive
- [ ] No hay errores en consola
- [ ] Performance es buena (no lags)

---

## Notas Finales

- Este spec es exhaustivo y detallado para guiar implementación completa
- Priorizar funcionalidad sobre perfección en primera iteración
- Testear incrementalmente (por módulo/componente)
- Mantener código modular y reutilizable
- Documentar cualquier decisión de implementación no trivial

---

**Versión:** 2.0
**Fecha:** 24 de Enero, 2026
**Estado:** Especificación lista para implementación