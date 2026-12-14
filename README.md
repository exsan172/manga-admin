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
| `docs/buttons.html` | Primary, secondary, and disabled buttons |
| `docs/alerts-toasts.html` | Dismissible and restorable alerts, live toast notifications |
| `docs/cards.html` | A card with local artwork and a demo action |
| `docs/forms.html` | A working validation example |
| `docs/tables.html` | A complete DataTables example |
| `docs/modals.html` | A confirmation dialog with Escape and focus management |
| `docs/navigation.html` | Breadcrumb, Bootstrap tabs, mobile sidebar guidance |

Every component reference includes usage guidance, a working demo, and a copyable HTML snippet. Examples use the shared styles and scripts described below. Toast actions need the `#appToast` markup from the complete pages. Give duplicated components unique IDs. When copying the card example out of `docs/`, adjust its `../assets/` image path to match the destination page.

## File structure

```text
index.html, login.html, forgot-password.html,
reset-password.html, register.html, tables.html, forms.html
docs/                        # Seven component reference pages
assets/
  css/
    tokens.css               # Theme tokens and local @font-face
    layout.css               # Application shell, sidebar, auth, breakpoints
    components/              # Buttons, cards, forms, feedback, modals,
                             # tables, documentation, navigation
    dashboard.css            # Hero, statistics, chart, activity
    vendor/                  # Bootstrap and DataTables CSS; Bootstrap license
  js/
    theme.js                 # Initial theme and preference persistence
    components.js            # Shared notifications, copying, sidebar, alerts
    forms.js                 # Form validation and password controls
    tables.js                # DataTables setup and English labels
    dashboard.js             # Sample chart period controls
    vendor/                  # Bootstrap bundle, jQuery, DataTables, licenses
  image/                     # Original manga-artist.svg and favicon.svg
  font/                      # Barlow Condensed 700 WOFF2 and OFL license
LICENSE                      # MIT license for original template code and art
```

## Loading the components

Load `assets/js/theme.js` in the document head before the stylesheets. CSS order is Bootstrap, DataTables when needed, tokens, layout, the component stylesheets, then dashboard. At the end of the body, load jQuery, the Bootstrap bundle, DataTables, components, forms, tables, and dashboard. The complete pages include these consistently. You may omit jQuery, DataTables, and `tables.js` on pages without an interactive table.

- **Theme:** A `data-theme-toggle` button changes `data-bs-theme` on `<html>`. The `sumi-theme` localStorage key stores `light` or `dark`. All pages, including auth and docs, share this preference. The default is light. If storage is blocked, the toggle still works for the current page. Delete the key in your browser's site storage settings to reset the preference.
- **Toast:** Add `data-toast="Your message"` to a button. It uses `#appToast` and `components.js`.
- **Copy:** Add `data-copy="code-id"` to a button with a matching `<code id="code-id">`. The handler uses the Clipboard API in a secure context, with a selection-based fallback where supported. If both are blocked, it explains how to copy manually.
- **Forms:** Use `data-demo-form="editor"` or `"auth"`, `novalidate`, a `.feedback-region`, and native constraints such as `required`, `minlength`, and `min`. The handler prevents submission, checks validity, focuses the first invalid field, and announces the result. Password confirmation fields use `name="confirm"`; password fields use `name="password"`.
- **Tables:** Add `data-datatable` to a table with a `thead` and `tbody`. DataTables runs locally without AJAX. All labels and pagination accessibility names are English.
- **Sidebar:** Bootstrap `offcanvas-lg` becomes a drawer below 992 px. Menu controls are labeled, `aria-expanded` is synchronized, focus stays inside the open drawer, and closing it returns focus to the menu button. Escape and the backdrop close it.
- **Modal, tabs, alerts, and toast:** These use genuine Bootstrap 5 behavior. Tabs support keyboard navigation. Animations respect `prefers-reduced-motion`.

Form feedback and password matching are shared between the auth and editorial pages. The alert restore action clones the original alert instead of repeating its markup in JavaScript. There are no inline event handlers or runtime source-generation dependencies.

## Customizing the appearance

Edit `--paper`, `--surface`, `--ink`, `--muted`, `--soft`, and `--line` in `tokens.css`. Check contrast in both themes after changes. Barlow is used for headings, while body text uses a system font without network requests. The Japanese ink logomark is decorative artwork; all interface text is English. Device font fallback supplies its glyph.

Source HTML, CSS, and JavaScript use consistent two-space formatting. Shared CSS is split by component, and scripts use named setup functions with descriptive English identifiers. Vendor bundles retain their upstream formatting and licenses.

## Dependencies and licenses

| Dependency | Version | License | Download source |
| --- | --- | --- | --- |
| Bootstrap CSS and bundle, including Popper | 5.3.3 | MIT | cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/ |
| DataTables core and CSS | 2.1.8 | MIT | cdn.datatables.net/2.1.8/ |
| jQuery | 3.7.1 | MIT | code.jquery.com/jquery-3.7.1.min.js |
| Barlow Condensed bold Latin | 700 normal | SIL OFL 1.1 | cdn.jsdelivr.net/fontsource/fonts/barlow-condensed@latest/latin-700-normal.woff2 |

Dependencies were downloaded and bundled on December 14, 2026. Vendor licenses are included alongside their assets; the font license is `assets/font/OFL-barlow.txt`. Original SUMI code and both SVG illustrations are licensed under MIT in `LICENSE`. No third-party manga characters or artwork are used. Source-map comments in vendor bundles are optional developer tooling references and are not needed for offline operation.

## Demo limitations

All titles, names, statistics, activity, and chart values are fixed illustrative data. There is no API, database, login session, account creation, recovery email, reset token, upload, or persistent form storage. A valid submission displays simulation feedback and resets the form. Do not use a real password. The login checkbox is a demo form control and does not create a session. Only the theme preference is stored. Table filtering and sorting run in memory and reset on reload. A production application needs a separately implemented backend and authorization.

## Manual verification

1. Open every listed page. Toggle the theme, navigate, and reload; include auth and documentation pages.
2. Search the table for `Ronin` to get one result. Clear the search, sort by Manga title so `Ink and Stars` appears first, navigate to rows 6–10, and change the page length.
3. Submit an empty form, try a chapter count below 1 or a short synopsis, then enter valid sample data. On registration and reset pages, try different confirmation passwords before matching them.
4. Dismiss and restore an alert, show and close a toast, copy a snippet, open a modal and try Escape/Cancel/Confirm, and switch tabs.
5. Check a 390 px phone layout and a desktop layout. The drawer must open from the menu, keep focus inside, close, and return focus. Wide tables must scroll inside their panels without widening the page.
6. Disconnect the network and reload. CSS, JavaScript, the font, and artwork remain local. Storage and clipboard restrictions on local files vary by browser; use a local HTTP preview for more consistent behavior.
