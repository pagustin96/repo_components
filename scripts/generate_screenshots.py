#!/usr/bin/env python3
"""
Screenshot Generator for Landing Components Library

Generates screenshots of all HTML components in multiple viewports (Desktop, Tablet, Mobile)
using Playwright. Screenshots are organized by category in assets/screenshots/.

Usage:
    1. Start the local server: python3 serve.py
    2. Run this script: python3 generate_screenshots.py

Prerequisites:
    pip install -r requirements.txt
    playwright install chromium
"""

import os
import sys
import time
from pathlib import Path
from datetime import datetime
from urllib.parse import quote

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("Error: Playwright is not installed.")
    print("Run: pip install -r requirements.txt && playwright install chromium")
    sys.exit(1)


# Configuration
COMPONENTS_DIR = Path(__file__).parent.parent / "components"
TEMPLATES_DIR = Path(__file__).parent.parent / "templates" / "complete-funnels"
SCREENSHOTS_DIR = Path(__file__).parent.parent / "assets" / "screenshots"
BASE_URL = "http://localhost:8080"
PREVIEW_URL = f"{BASE_URL}/demo/preview.html"

# Viewport configurations
# Only desktop for thumbnails in demo/index.html
VIEWPORTS = {
    "desktop": {"width": 1920, "height": 1080},
}

# Files to exclude from screenshot generation
EXCLUDE_FILES = {"README.md", "readme.md", "index.html"}

# Timeout settings (milliseconds)
PAGE_TIMEOUT = 30000
ANIMATION_WAIT = 500


def discover_components(base_dir: Path, prefix: str = "") -> list[tuple[Path, str]]:
    """
    Recursively discover all HTML component files.

    Returns:
        List of tuples: (file_path, category)
    """
    components = []

    for html_file in base_dir.rglob("*.html"):
        if html_file.name.lower() in [f.lower() for f in EXCLUDE_FILES]:
            continue

        # Determine category from directory structure
        relative_path = html_file.relative_to(base_dir)
        parts = relative_path.parts

        if len(parts) > 1:
            category = prefix + "/".join(parts[:-1]) if prefix else "/".join(parts[:-1])
        else:
            category = prefix.rstrip("/") if prefix else "root"

        components.append((html_file, category))

    # Sort by category then by name
    components.sort(key=lambda x: (x[1], x[0].name))
    return components


def ensure_directories(categories: set[str]):
    """Create screenshot directories for all categories."""
    SCREENSHOTS_DIR.mkdir(parents=True, exist_ok=True)

    for category in categories:
        category_dir = SCREENSHOTS_DIR / category
        category_dir.mkdir(parents=True, exist_ok=True)


def get_component_url(component_path: Path, base_dir: Path) -> str:
    """Generate the preview URL for a component."""
    relative_to_root = component_path.relative_to(base_dir)
    # URL encode the component path (../ becomes ..%2F)
    component_param = quote(f"../{relative_to_root}", safe='')
    return f"{PREVIEW_URL}?component={component_param}"


def capture_screenshot(page, component_path: Path, base_dir: Path, category: str, viewport_name: str, viewport_config: dict) -> tuple[bool, str]:
    """
    Capture a screenshot of a component at a specific viewport.

    Returns:
        Tuple of (success: bool, message: str)
    """
    try:
        # Set viewport
        page.set_viewport_size(viewport_config)

        # Navigate to component
        url = get_component_url(component_path, base_dir)
        page.goto(url, wait_until="networkidle", timeout=PAGE_TIMEOUT)

        # Wait for component to load - same logic as manual test
        page.wait_for_function(
            "document.getElementById('componentContainer').innerHTML.length > 100",
            timeout=5000
        )
        
        # Wait for animations
        page.wait_for_timeout(500)

        # Generate output path
        component_name = component_path.stem
        output_dir = SCREENSHOTS_DIR / category
        output_path = output_dir / f"{component_name}-{viewport_name}.png"

        # Capture screenshot
        page.screenshot(path=str(output_path), full_page=True)

        return True, str(output_path.relative_to(SCREENSHOTS_DIR.parent.parent))

    except Exception as e:
        return False, str(e)


def main():
    """Main execution function."""
    start_time = time.time()

    print("=" * 60)
    print("Screenshot Generator for Landing Components Library")
    print("=" * 60)
    print()

    # Check if components directory exists
    if not COMPONENTS_DIR.exists():
        print(f"Error: Components directory not found: {COMPONENTS_DIR}")
        sys.exit(1)

    # Discover components
    print("Discovering components...")
    components = discover_components(COMPONENTS_DIR)

    # Discover funnel templates
    if TEMPLATES_DIR.exists():
        funnel_components = discover_components(TEMPLATES_DIR, "funnels/")
        components.extend(funnel_components)

    total_components = len(components)

    if total_components == 0:
        print("No components found!")
        sys.exit(1)

    print(f"Found {total_components} components")
    print()

    # Create directories
    categories = {cat for _, cat in components}
    ensure_directories(categories)
    print(f"Created {len(categories)} category directories")
    print()

    # Statistics
    stats = {
        "total_components": total_components,
        "total_screenshots": 0,
        "successful": 0,
        "failed": 0,
        "failed_components": []
    }

    # Launch browser
    print("Launching browser...")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        print("Starting screenshot capture...")
        print("-" * 60)
        print()

        for idx, (component_path, category) in enumerate(components, 1):
            component_name = component_path.stem
            print(f"[{idx}/{total_components}] {category}/{component_name}.html")

            component_failed = False

            # Determine base directory for URL generation
            if "funnels/" in category:
                base_dir = TEMPLATES_DIR.parent
            else:
                base_dir = COMPONENTS_DIR.parent

            for viewport_name, viewport_config in VIEWPORTS.items():
                success, message = capture_screenshot(
                    page, component_path, base_dir, category, viewport_name, viewport_config
                )

                viewport_display = f"{viewport_config['width']}x{viewport_config['height']}"

                if success:
                    stats["successful"] += 1
                    stats["total_screenshots"] += 1
                    print(f"  ✓ {viewport_name.capitalize():8} ({viewport_display}) → {message}")
                else:
                    stats["failed"] += 1
                    stats["total_screenshots"] += 1
                    component_failed = True
                    print(f"  ✗ {viewport_name.capitalize():8} ({viewport_display}) → Error: {message}")

            if component_failed:
                stats["failed_components"].append(f"{category}/{component_name}.html")

            print()

        browser.close()

    # Summary
    elapsed_time = time.time() - start_time

    print("=" * 60)
    print("SUMMARY")
    print("=" * 60)
    print(f"Total Components:     {stats['total_components']}")
    print(f"Total Screenshots:    {stats['total_screenshots']}")
    print(f"Successful:           {stats['successful']}")
    print(f"Failed:               {stats['failed']}")
    print(f"Time Elapsed:         {elapsed_time:.2f} seconds")
    print()

    if stats["failed_components"]:
        print("Failed Components:")
        for comp in stats["failed_components"]:
            print(f"  - {comp}")
        print()

    print(f"Screenshots saved to: {SCREENSHOTS_DIR}")
    print()

    # Return exit code based on failures
    if stats["failed"] > 0:
        print(f"Warning: {stats['failed']} screenshots failed to generate.")
        return 1
    else:
        print("All screenshots generated successfully!")
        return 0


if __name__ == "__main__":
    # Check if server is running
    import urllib.request
    try:
        urllib.request.urlopen(BASE_URL, timeout=2)
    except Exception:
        print("Error: Local server is not running.")
        print(f"Please start the server first: python3 serve.py")
        print(f"The server should be running at {BASE_URL}")
        sys.exit(1)

    sys.exit(main())
