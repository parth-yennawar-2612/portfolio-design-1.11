# Office of the Director — Institutional Leadership Portal (Mock Template)

A dignified, executive institutional leadership website crafted for the **Director or Principal** of an engineering, science, or higher education institute.

> **Mock Data Notice:** All names (using **Dr. A. P. J. Abdul Kalam** as an illustrative example), portrait and campus visuals, publications, patents, and institutional metrics are mock placeholder data.

## Key Features

- **Executive Academic Design:** Oxford Ivory light theme and Midnight Archive dark theme with Chancellor Navy and Antique Gold accents, classical serif display typography (`Cormorant Garamond`), crisp reading sans (`Source Sans 3`), and clean archival metadata (`IBM Plex Mono`).
- **Zero-Flash Theme Persistence & Print Support:** Restores saved theme before first paint, matches native scrollbars/inputs with `color-scheme`, and includes a clean `@media print` stylesheet for official PDF export.
- **Mandatory Mock Profile Picture:** Framed formal academic portrait (`assets/director-portrait.jpg` — **59.63 KB**) paired with an institutional campus atrium photograph (`assets/campus-atrium.jpg` — **124.99 KB**), both well under **500 KB** and stripped of metadata.
- **Interactive Institutional Sections:**
  - Director’s Address & Institutional Key Indicators (aligned with the 38+ year mock tenure ledger)
  - Filterable Strategic Initiatives grid with non-overlapping card headers and an accessible Executive Dossier modal (`Prev` / `Next`, keyboard `Esc` / arrow navigation, focus trap, and scroll reset)
  - Four Pillars of Vision & Governance switcher
  - Academic, Research & Advisory Portfolio inspector
  - Chronological Leadership Tenure Ledger (1988–Present), Institutional Voices carousel, and Honours strip
  - Official Correspondence inquiry form (mock local validation) with ARIA radiogroup selector, `autocomplete` hints, and clipboard copy fallback for `file://` usage
- **Back to Top Navigation:** Includes both a floating **Back to Top** button (hidden automatically when overlays open) and a footer Back to Top action.
- **WCAG AA Accessibility:** High-contrast light-theme gold and muted text tokens, visible `:focus-visible` outlines, sticky-header `scroll-margin-top` anchors, and responsive mobile drawer focus handling.
- **Footer Attribution:** Credits and links directly to [Incubation Center, DYPCOEI](https://dypcoeiincubationcentre.com/index.html).
- **Zero Individual Developer Names:** Free of any individual developer attribution across all files.

## Project Structure

- `index.html` — Semantic HTML5 institutional layout, zero-flash theme script, utility bar, executive hero, footer credit, and floating back-to-top button.
- `css/styles.css` — Oxford Ivory & Midnight Archive design tokens, WCAG AA contrast, responsive layout grids, accessible focus states, reduced-motion support, and print stylesheet.
- `js/data.js` — Centralized mock leadership data (initiatives, pillars, portfolio domains, 38+ year tenure ledger, institutional voices, honours).
- `js/canvas.js` — Subtle architectural meridian grid & compass arc background with `ResizeObserver` support.
- `js/app.js` — Theme switcher, scroll state & scroll-spy, floating back-to-top control, dossier modal with focus trap, filters, clipboard fallback, and form validation.
- `assets/director-portrait.jpg` — Compressed mock portrait photograph (59.63 KB, 640×800).
- `assets/campus-atrium.jpg` — Compressed mock campus courtyard photograph (124.99 KB, 1200×675).
- `server.js` — Optional lightweight local static HTTP server supporting `GET`/`HEAD`, `/favicon.ico` `204`, and `X-Content-Type-Options: nosniff` (requires Node.js).

## Preview Locally

You can open `index.html` directly in any modern browser, or serve the folder over HTTP using Node.js:

```powershell
node server.js
```

Then visit `http://127.0.0.1:4173`.
