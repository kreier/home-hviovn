# timeline

- **Repository**: [github.com/hviovn/timeline](https://github.com/hviovn/timeline) (fork of [`kreier/timeline`](https://github.com/kreier/timeline))
- **GitHub Pages**: [hviovn.github.io/timeline](https://hviovn.github.io/timeline/)
- **Type**: Forked repository

## Overview

Generates a graphical **overview of human history as a PDF file** using Python and `fpdf2` (replacing the earlier `reportlab` backend).

- **Evolution**: Started as v1.1 in 2009 on a single page; v3.5 expanded the layout; v4.2 (early 2024) added images; v5.10 (2025) brings a consistent millimeter-per-year scale and much richer detail.
- **Translations**: Language strings, colors, and data are separated from code in UTF-8 `.csv` files (since v3.4). Translations rely on cloud APIs (Azure, Google Translate), CJK-capable font files, and manual review.
- **Related tools**:
  - [`web-editor`](/projects/web-editor) — browser-based dictionary editor for the `db` folder.
  - [`server.home`](/infrastructure/server-home) — local `translategemma:27b` model explored for translating timeline strings across 55 languages.
