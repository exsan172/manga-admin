# SUMI / 墨 — Manga Admin

A static Bootstrap 5 admin template in English, with bold ink borders, monochrome panels, halftone textures, a local heading font, and original manga SVG artwork. All runtime assets are bundled locally. No npm, build step, CDN, or internet connection is required.

## Getting started

Open `index.html` in a modern browser, or use a local static preview. All page and asset links are relative, so you can move the complete folder. In Orchestrator, run `ao preview index.html`. No application server is needed. If your browser restricts clipboard access or localStorage on `file://`, use a local HTTP preview. Keep the documentation inside the supplied folder structure.

## Page inventory

| File | Contents |
| --- | --- |
| `index.html` | Dashboard, sample statistics, SVG chart with Week/Month controls, activity, modal |
| `login.html` | Sign-in simulation, validation, password visibility control |
| `forgot-password.html` | Recovery request simulation and a link to the reset demo |
| `reset-password.html` | Password length and confirmation validation |
| `register.html` | Registration simulation with matching passwords and demo acknowledgment |
| `tables.html` | 15 sample manga titles; genuine DataTables search, sort, pagination, page length |
| `forms.html` | Editorial form: genre, chapters, synopsis, status, cover picker, validation |
| `docs/index.html` | Searchable catalog of 29 component references |
| `docs/buttons.html` | Buttons: Primary, secondary, disabled actions and shared notifications. |
| `docs/alerts-toasts.html` | Alerts & toasts: Dismissible notices, restored alerts, and live notifications. |
| `docs/cards.html` | Cards: Editorial cards with original artwork and actions. |
| `docs/forms.html` | Forms: Complete native controls, validation, and editorial form contracts. |
| `docs/tables.html` | Tables: Native table variants and genuine DataTables interactions. |
| `docs/modals.html` | Modals: Accessible modal confirmation and focus management. |
| `docs/navigation.html` | Navigation: Application sidebar, breadcrumb, and tab contracts. |
| `docs/accordion.html` | Accordion: Expand one chapter at a time. The first panel starts open. |
| `docs/tabs-pills.html` | Tabs & pills: Two genuine Bootstrap tab groups with separate content panels and selection state. |
| `docs/dropdowns.html` | Dropdowns: Open an action menu and try a local demo command. |
| `docs/tooltips.html` | Tooltips: Hover or focus the button to reveal a short hint. Tooltips never carry essential instructions. |
| `docs/popovers.html` | Popovers: Click the button to open a richer contextual note. Click again or press Escape to dismiss. |
| `docs/badges.html` | Badges: Use restrained labels and counts to describe publication state. Meaning remains available in text. |
| `docs/breadcrumbs.html` | Breadcrumbs: Show a real path back to the dashboard and catalog. The current item is not a link. |
| `docs/button-groups.html` | Button groups: Choose a reading density using a radio group, then try a grouped command. |
| `docs/carousel.html` | Carousel: A manually controlled, three-panel carousel. Autoplay is intentionally disabled. |
| `docs/collapse.html` | Collapse: Toggle extra editorial context while keeping the primary layout compact. |
| `docs/list-groups.html` | List groups: Selectable list-group tabs and a native checkbox list. |
| `docs/navbars.html` | Navbars: A responsive navbar with a real collapse toggle and local navigation links. |
| `docs/offcanvas.html` | Offcanvas: Open an independent editorial drawer on every screen size. |
| `docs/pagination.html` | Pagination: An accessible client-side pager that changes the displayed sample chapter. |
| `docs/placeholders.html` | Placeholders: Switch between a decorative loading skeleton and the loaded story summary. |
| `docs/progress.html` | Progress: Adjust an accessible progress bar through real range input. |
| `docs/scrollspy.html` | Scrollspy: Scroll the bordered reading pane. The active chapter link tracks the visible section. |
| `docs/spinners.html` | Spinners: Start and stop a local busy state. Border and grow indicators are both available. |
| `docs/close-button.html` | Close button: Dismiss an editorial notice with the conventional close icon, then restore it. |
| `docs/grid.html` | Grid & layout: Resize the window to see responsive column spans, gutters, and ordering. |
| `docs/typography.html` | Typography & utilities: Barlow headings, system body text, monospace metadata, and restrained spacing utilities. |
| `docs/icons.html` | Icons: Bootstrap Icons 1.11.3, bundled locally as CSS and WOFF2/WOFF fonts. Recognizable glyphs inherit the current theme color. |

Every component reference includes usage guidance, a working demo, and a copyable HTML snippet. Examples use the shared styles and scripts described below. Toast actions need the `#appToast` markup from the complete pages. Give duplicated components unique IDs. When copying the card example out of `docs/`, adjust its `../assets/` image path to match the destination page.

## File structure

```text
index.html, login.html, forgot-password.html,
reset-password.html, register.html, tables.html, forms.html
docs/                        # Catalog index and 29 component references
assets/
  css/
    tokens.css               # Theme tokens and local @font-face
    layout.css               # Application shell, sidebar, auth, breakpoints
    components/              # Buttons, cards, forms, feedback, modals,
                             # tables, documentation, navigation
    dashboard.css            # Hero, statistics, chart, activity
    components/catalog.css   # Catalog layout and monochrome Bootstrap adaptations
    vendor/                  # Bootstrap, DataTables, Bootstrap Icons CSS
  js/
    theme.js                 # Initial theme and preference persistence
    icons.js                 # Label/icon updates without replacing button structure
    catalog.js               # Catalog search and reusable Bootstrap demo setup
    components.js            # Shared notifications, copying, sidebar, alerts
    forms.js                 # Form validation and password controls
    tables.js                # DataTables setup and English labels
    dashboard.js             # Sample chart period controls
    vendor/                  # Bootstrap bundle, jQuery, DataTables, licenses
  image/                     # Original manga-artist.svg and favicon.svg
  font/                      # Barlow WOFF2, Bootstrap Icons WOFF2/WOFF and licenses
LICENSE                      # MIT license for original template code and art
```

## Loading the components

Load `assets/js/icons.js`, then `assets/js/theme.js`, in the document head before styles. CSS order: `vendor/bootstrap.min.css`, `vendor/dataTables.min.css`, `vendor/bootstrap-icons.min.css`, `tokens.css`, `layout.css`, the component files `buttons.css`, `cards.css`, `forms.css`, `feedback.css`, `modals.css`, `tables.css`, `documentation.css`, `navigation.css`, then `dashboard.css` and `components/catalog.css`.

At the end of the body load `vendor/jquery.min.js`, `vendor/bootstrap.bundle.min.js`, `vendor/dataTables.min.js`, `components.js`, `forms.js`, `tables.js`, `dashboard.js`, and `catalog.js`, in that order. All paths start at `assets/js/` or `assets/css/`; documentation uses `../assets/`. `icons.js` loads first in the head so the theme callback can preserve its icon/label structure. No ES modules, fetch, AJAX, runtime CDN, or build dependencies are used. You may omit jQuery, DataTables, and tables.js on pages without an interactive table; keep Bootstrap, icons, and shared components for the common shell.

- **Theme:** A `data-theme-toggle` button changes `data-bs-theme` on `<html>`. The `sumi-theme` localStorage key stores `light` or `dark`. All pages, including auth and docs, share this preference. The default is light. If storage is blocked, the toggle still works for the current page. Delete the key in your browser's site storage settings to reset the preference.
- **Toast:** Add `data-toast="Your message"` to a button. It uses `#appToast` and `components.js`.
- **Copy:** Add `data-copy="code-id"` to a button with a matching `<code id="code-id">`. The handler uses the Clipboard API in a secure context, with a selection-based fallback where supported. If both are blocked, it explains how to copy manually.
- **Forms:** Use `data-demo-form="editor"` or `"auth"`, `novalidate`, a `.feedback-region`, and native constraints such as `required`, `minlength`, and `min`. The handler prevents submission, checks validity, focuses the first invalid field, and announces the result. Password confirmation fields use `name="confirm"`; password fields use `name="password"`.
- **Tables:** Add `data-datatable` to a table with a `thead` and `tbody`. DataTables runs locally without AJAX. All labels and pagination accessibility names are English.
- **Sidebar:** Bootstrap `offcanvas-lg` becomes a drawer below 992 px. Menu controls are labeled, `aria-expanded` is synchronized, focus stays inside the open drawer, and closing it returns focus to the menu button. Escape and the backdrop close it.
- **Modal, tabs, alerts, and toast:** These use genuine Bootstrap 5 behavior. Tabs support keyboard navigation. Tooltips, popovers, carousels, and scrollspy are initialized in catalog.js; other Bootstrap data APIs initialize on interaction. Animations respect `prefers-reduced-motion`.

Form feedback and password matching are shared between the auth and editorial pages. The alert restore action clones the original alert instead of repeating its markup in JavaScript. There are no inline event handlers or runtime source-generation dependencies.

## Component demo contracts

`catalog.js` initializes `[data-bs-toggle="tooltip"]`, `[data-bs-toggle="popover"]`, `.carousel`, and `[data-sumi-scrollspy]`. The bundled Bootstrap JS includes Popper. Popovers support Escape and synchronize expanded state. Carousels are manual (`interval: false`) and announce the current panel. Scrollspy uses a 260 px scroll viewport, a target navigation selector, and refreshes after window load.

Local demo controls use `[data-catalog-search]`, `[data-demo-pagination]` / `[data-demo-page]`, `[data-placeholder-toggle]`, `[data-progress-input]`, `[data-range-output]`, and `[data-busy-toggle]`. These controls change visible state, accessible attributes, and live feedback without pretending to call a backend. The catalog pages document exact required IDs and markup in their snippets. Forms include inputs, textareas, selects, checkbox/radio/switch, input groups, floating labels, ranges, local file selection, and invalid/valid feedback. Tables include striped/hover/bordered/compact native variants and real DataTables.

## Local icons

Bootstrap Icons 1.11.3 is vendored in `assets/css/vendor/bootstrap-icons.min.css`, `assets/font/bootstrap-icons.woff2`, and `assets/font/bootstrap-icons.woff`. The CSS resolves those font files locally, including when opened directly. Its MIT license is `assets/font/LICENSE-bootstrap-icons.txt`.

Use `<i class="bi bi-journal-text" aria-hidden="true"></i>` for a decorative icon. Name icon-only buttons with `aria-label`; keep visible labels when helpful. The common icon size is 1.1em, button icons are 1.15em, and navigation icons occupy a 20 px slot. `window.SumiUI.setButtonLabel(button, text, iconName)` updates a label span and existing icon while preserving the button's structure. Theme buttons use `[data-theme-icon]` / `[data-theme-label]`; password controls use `[data-password-icon]` / `[data-button-label]`. Close controls retain Bootstrap's `btn-close` contract with an `x-lg` icon. See `docs/icons.html` for examples.

## Customizing the appearance

Edit `--paper`, `--surface`, `--ink`, `--muted`, `--soft`, and `--line` in `tokens.css`. Check contrast in both themes after changes. Barlow is used for headings, while body text uses a system font without network requests. The Japanese ink logomark is decorative artwork; all interface text is English. Device font fallback supplies its glyph.

Source HTML, CSS, and JavaScript use consistent two-space formatting. Shared CSS is split by component, and scripts use named setup functions with descriptive English identifiers. Vendor bundles retain their upstream formatting and licenses.

## Dependencies and licenses

| Dependency | Version | License | Download source |
| --- | --- | --- | --- |
| Bootstrap CSS and bundle, including Popper | 5.3.3 | MIT | cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/ |
| DataTables core and CSS | 2.1.8 | MIT | cdn.datatables.net/2.1.8/ |
| jQuery | 3.7.1 | MIT | code.jquery.com/jquery-3.7.1.min.js |
| Bootstrap Icons CSS and font | 1.11.3 | MIT | cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/ |
| Barlow Condensed bold Latin | 700 normal | SIL OFL 1.1 | cdn.jsdelivr.net/fontsource/fonts/barlow-condensed@latest/latin-700-normal.woff2 |

Dependencies were downloaded and bundled on December 14, 2026. Vendor licenses are included alongside their assets; the font license is `assets/font/OFL-barlow.txt`. Original SUMI code and both SVG illustrations are licensed under MIT in `LICENSE`. No third-party manga characters or artwork are used. Source-map comments in vendor bundles are optional developer tooling references and are not needed for offline operation.

## Demo limitations

All titles, names, statistics, activity, and chart values are fixed illustrative data. There is no API, database, login session, account creation, recovery email, reset token, upload, or persistent form storage. A valid submission displays simulation feedback and resets the form. Do not use a real password. The login checkbox is a demo form control and does not create a session. Only the theme preference is stored. Table filtering and sorting run in memory and reset on reload. A production application needs a separately implemented backend and authorization.

## Manual verification

1. Open every listed page. Toggle the theme, navigate, and reload; include auth and documentation pages.
2. Search the table for `Ronin` to get one result. Clear the search, sort by Manga title so `Ink and Stars` appears first, navigate to rows 6–10, and change the page length.
3. Submit an empty form, try a chapter count below 1 or a short synopsis, then enter valid sample data. On registration and reset pages, try different confirmation passwords before matching them.
4. Dismiss/restore alerts, show/close toasts, copy snippets, open/close modal and offcanvas, test accordion/collapse, dropdown keyboard controls, tooltip focus/hover, popover click/Escape, carousel buttons, tabs/pills arrow keys, navbar toggle, scrollspy, pagination, ranges/progress, placeholders, and spinners. Test icon states during theme, password, and copy interactions.
5. Check a 390 px phone layout and a desktop layout. The drawer must open from the menu, keep focus inside, close, and return focus. Wide tables must scroll inside their panels without widening the page.
6. Disconnect the network and reload. CSS, JavaScript, the font, and artwork remain local. Storage and clipboard restrictions on local files vary by browser; use a local HTTP preview for more consistent behavior.

## AI replication guide

A separate self-contained HTML deliverable, `sumi-ai-replication-guide.html`, documents the final design system, exact inventory, component contracts, source reference, ordered reproduction steps, copy-ready AI master prompt, and acceptance checklist. It is supplied through the session Artifacts tab rather than the git workspace. It covers faithful static reconstruction; it does not claim to implement a backend.
