# Automation Scripts

Utility scripts for the Landing Components Library.

## Scripts Overview

| Script | Description |
|--------|-------------|
| `serve.py` | HTTP server for local development |
| `generate_screenshots.py` | Automated screenshot generation with Playwright |

---

## generate_screenshots.py

Generates screenshots of all 110+ components automatically in 3 viewports (Desktop, Tablet, Mobile).

### Prerequisites

```bash
# Install Python dependencies
pip install -r requirements.txt

# Install Chromium browser for Playwright
playwright install chromium
```

### Usage

**Terminal 1** - Start the server:
```bash
python3 serve.py
```

**Terminal 2** - Run the screenshot generator:
```bash
python3 generate_screenshots.py
```

### Output

Screenshots are saved to `assets/screenshots/` organized by category:

```
assets/screenshots/
├── navigation/
│   ├── navbar-transparent-desktop.png
│   ├── navbar-transparent-tablet.png
│   ├── navbar-transparent-mobile.png
│   ├── navbar-solid-desktop.png
│   └── ...
├── heroes/
│   ├── hero-centered-desktop.png
│   ├── hero-centered-tablet.png
│   ├── hero-centered-mobile.png
│   └── ...
├── features/
├── testimonials/
├── cta/
├── forms/
├── pricing/
├── teams/
├── stats/
├── content/
├── footers/
├── funnels/
│   ├── landing-pages/
│   ├── sales-pages/
│   ├── checkout/
│   ├── upsells/
│   ├── thank-you/
│   ├── scarcity/
│   ├── social-proof/
│   ├── lead-magnets/
│   ├── webinar-funnel/
│   ├── lead-magnet-funnel/
│   ├── consultation-funnel/
│   └── product-funnel/
└── ...
```

**Total Expected:** ~370 screenshots (110+ components × 3 viewports)

### Configuration

Edit variables at the top of `generate_screenshots.py`:

```python
# Viewport configurations
VIEWPORTS = {
    "desktop": {"width": 1920, "height": 1080},
    "tablet": {"width": 768, "height": 1024},
    "mobile": {"width": 375, "height": 812},
}

# Server URL
BASE_URL = "http://localhost:8000"

# Timeout settings (milliseconds)
PAGE_TIMEOUT = 30000
ANIMATION_WAIT = 500
```

### Progress Output

The script shows real-time progress:

```
============================================================
Screenshot Generator for Landing Components Library
============================================================

Discovering components...
Found 115 components

Created 22 category directories

Launching browser...
Starting screenshot capture...
------------------------------------------------------------

[1/115] navigation/navbar-transparent.html
  ✓ Desktop  (1920x1080) → assets/screenshots/navigation/navbar-transparent-desktop.png
  ✓ Tablet   (768x1024) → assets/screenshots/navigation/navbar-transparent-tablet.png
  ✓ Mobile   (375x812) → assets/screenshots/navigation/navbar-transparent-mobile.png

[2/115] navigation/navbar-solid.html
  ✓ Desktop  (1920x1080) → assets/screenshots/navigation/navbar-solid-desktop.png
...

============================================================
SUMMARY
============================================================
Total Components:     115
Total Screenshots:    345
Successful:           345
Failed:               0
Time Elapsed:         127.34 seconds

Screenshots saved to: /path/to/repo_components/assets/screenshots

All screenshots generated successfully!
```

---

## serve.py

Simple HTTP server for previewing components locally.

### Usage

```bash
# Start server on default port 8000
python3 serve.py

# Start on custom port
python3 serve.py 3000
```

### Features

- Opens browser automatically at `http://localhost:8000/demo/`
- CORS headers enabled
- Cache disabled for development
- Serves static files from project root

---

## Troubleshooting

### Error: "Connection refused"

**Problem:** The screenshot script can't connect to the server.

**Solution:** Make sure the server is running before starting the screenshot generator.

```bash
# Terminal 1
python3 serve.py

# Wait for "Serving at http://localhost:8000"
# Then in Terminal 2
python3 generate_screenshots.py
```

### Error: "Chromium not found" or "Browser not installed"

**Problem:** Playwright browsers are not installed.

**Solution:** Install Chromium for Playwright:

```bash
playwright install chromium
```

### Screenshots appear blank or broken

**Problem:** Components aren't rendering properly.

**Possible causes:**
1. Server not running
2. Preview system not loading CSS
3. Component has JavaScript errors

**Solutions:**
1. Verify server is running at `http://localhost:8000`
2. Check `demo/preview.html` loads correctly in browser
3. Open the component URL directly and check browser console for errors

Example component URL:
```
http://localhost:8000/demo/preview.html?component=../components/heroes/hero-centered.html
```

### Timeout errors

**Problem:** Some components take too long to load.

**Solution:** Increase timeout values in the script:

```python
PAGE_TIMEOUT = 60000  # 60 seconds
ANIMATION_WAIT = 1000  # 1 second
```

### Permission denied on screenshots directory

**Problem:** Can't write to assets/screenshots/.

**Solution:** Create the directory with proper permissions:

```bash
mkdir -p assets/screenshots
chmod 755 assets/screenshots
```

### Memory issues with large batches

**Problem:** Browser crashes when generating many screenshots.

**Solution:** The script reuses a single browser instance and closes pages after each screenshot. If still experiencing issues, you can modify the script to restart the browser periodically.

---

## Dependencies

### requirements.txt

```
playwright>=1.40.0
Pillow>=10.0.0
```

Install with:

```bash
pip install -r requirements.txt
```

---

## Tips

### Running from Project Root

All scripts should be run from the project root or scripts directory:

```bash
cd /path/to/repo_components
python3 scripts/serve.py
python3 scripts/generate_screenshots.py
```

### Creating Screenshots for Documentation

Generate all screenshots first:

```bash
python3 scripts/generate_screenshots.py
```

Then optionally optimize images:

```bash
# Using optipng (cross-platform)
find assets/screenshots -name "*.png" -exec optipng -o5 {} \;

# Or using pngquant for lossy compression
find assets/screenshots -name "*.png" -exec pngquant --force --quality=80-90 {} \;
```

### Live Reload Development

For development with live reload, use browser-sync:

```bash
npx browser-sync start --server --files "**/*.html, assets/**/*"
```

Or use VS Code Live Server extension.

### Generating Specific Viewports Only

To generate only desktop screenshots, modify the VIEWPORTS dict:

```python
VIEWPORTS = {
    "desktop": {"width": 1920, "height": 1080},
    # Comment out other viewports
    # "tablet": {"width": 768, "height": 1024},
    # "mobile": {"width": 375, "height": 812},
}
```
