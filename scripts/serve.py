#!/usr/bin/env python3
"""
Simple HTTP server for previewing components.

Usage:
    python scripts/serve.py [port]

Default port: 8000
Opens browser at: http://localhost:8000/demo/
"""

import http.server
import socketserver
import os
import sys
import webbrowser
from pathlib import Path


def get_project_root():
    """Get the project root directory."""
    script_dir = Path(__file__).parent
    return script_dir.parent


def serve(port=8000):
    """Start the HTTP server."""
    project_root = get_project_root()
    os.chdir(project_root)

    handler = http.server.SimpleHTTPRequestHandler

    # Add MIME types for better compatibility
    handler.extensions_map.update({
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json',
        '.svg': 'image/svg+xml',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2',
    })

    with socketserver.TCPServer(("", port), handler) as httpd:
        url = f"http://localhost:{port}/demo/"
        print(f"\n  Landing Components Library")
        print(f"  ===========================")
        print(f"\n  Server running at: http://localhost:{port}/")
        print(f"  Demo page: {url}")
        print(f"\n  Press Ctrl+C to stop.\n")

        # Open browser
        try:
            webbrowser.open(url)
        except Exception:
            pass

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n  Server stopped.\n")
            sys.exit(0)


if __name__ == "__main__":
    port = 8000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"Invalid port: {sys.argv[1]}")
            sys.exit(1)

    serve(port)
