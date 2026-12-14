# Manga Admin

A complete static **general business admin template** in English. Its content covers projects, customers, orders, revenue, and team activity. Its **visual style** is Japanese manga-inspired: monochrome ink borders, halftone, strong typography, and an original ink illustration. The product name does not make this a manga or publishing management application.

All runtime assets are local. No npm, build step, CDN, backend, or internet connection is required.

## Getting started

Open `index.html` in a modern browser, or use a local static preview. In Orchestrator: `ao preview index.html`. Keep the complete folder structure so relative links resolve. Browsers can restrict clipboard/storage on `file://`; use a local HTTP preview when those APIs are restricted.

## Inventory: 37 pages and 35 assets

| File | Contents |
| --- | --- |
| `index.html` | Business dashboard: 248 customers, 24 active projects, $128,430 monthly revenue, 72 open orders; period-controlled revenue chart and team activity |
| `login.html` | Sign-in simulation, validation, icon-aware password visibility |
| `forgot-password.html` | Recovery-request simulation and link to reset demo |
| `reset-password.html` | Password length and confirmation validation |
| `register.html` | Workspace-registration simulation and acknowledgment |
| `tables.html` | 15 sample business projects: ID, project, customer, due date, budget, status; real DataTables |
| `forms.html` | New-project form: customer, budget, due date, brief, status, attachment, confirmation |
| `docs/index.html` | Searchable catalog for 29 component references |
| `docs/buttons.html` | Buttons: Primary, secondary, disabled actions and shared notifications. |
| `docs/alerts-toasts.html` | Alerts & toasts: Dismissible notices, restored alerts, and live notifications. |
| `docs/cards.html` | Cards: Project cards with original artwork and actions. |
| `docs/forms.html` | Forms: Complete project controls, validation, and customer/budget/date contracts. |
| `docs/tables.html` | Tables: Business project tables with native variants and genuine DataTables. |
| `docs/modals.html` | Modals: Accessible modal confirmation and focus management. |
| `docs/navigation.html` | Navigation: Application sidebar, breadcrumb, and tab contracts. |
| `docs/accordion.html` | Accordion: Expand one project phase at a time. The planning phase starts open. |
| `docs/tabs-pills.html` | Tabs & pills: Two genuine Bootstrap tab groups with separate content panels and selection state. |
| `docs/dropdowns.html` | Dropdowns: Open an action menu and try a local demo command. |
| `docs/tooltips.html` | Tooltips: Hover or focus the button to reveal a short hint. Tooltips never carry essential instructions. |
| `docs/popovers.html` | Popovers: Click the button to open a richer contextual note. Click again or press Escape to dismiss. |
| `docs/badges.html` | Badges: Use restrained labels and counts to describe publication state. Meaning remains available in text. |
| `docs/breadcrumbs.html` | Breadcrumbs: Show a real path back to the dashboard and catalog. The current item is not a link. |
| `docs/button-groups.html` | Button groups: Choose a workspace density using a radio group, then try a grouped command. |
| `docs/carousel.html` | Carousel: A manually controlled carousel of business highlights. Autoplay is intentionally disabled. |
| `docs/collapse.html` | Collapse: Toggle extra project context while keeping the primary layout compact. |
| `docs/list-groups.html` | List groups: Selectable list-group tabs and a native checkbox list. |
| `docs/navbars.html` | Navbars: A responsive navbar with a real collapse toggle and local navigation links. |
| `docs/offcanvas.html` | Offcanvas: Open an independent project drawer on every screen size. |
| `docs/pagination.html` | Pagination: An accessible client-side pager that changes the displayed sample project. |
| `docs/placeholders.html` | Placeholders: Switch between a decorative loading skeleton and the loaded project summary. |
| `docs/progress.html` | Progress: Adjust an accessible progress bar through real range input. |
| `docs/scrollspy.html` | Scrollspy: Scroll the bordered project pane. The active workflow link tracks the visible section. |
| `docs/spinners.html` | Spinners: Start and stop a local busy state. Border and grow indicators are both available. |
| `docs/close-button.html` | Close button: Dismiss an project notice with the conventional close icon, then restore it. |
| `docs/grid.html` | Grid & layout: Resize the window to see responsive column spans, gutters, and ordering. |
| `docs/typography.html` | Typography & utilities: Barlow headings, system body text, monospace metadata, and restrained spacing utilities. |
| `docs/icons.html` | Icons: Bootstrap Icons 1.11.3, bundled locally as CSS and WOFF2/WOFF fonts. Recognizable glyphs inherit the current theme color. |

Every component reference contains live demos, dependency/initialization and accessibility notes, and escaped readable HTML snippets with copy controls. Forms cover text/email/number/date, textarea, select, disabled states, checkbox/radio/switch, input groups, floating labels, range, local file selection, and validation. Tables include native variants and actual DataTables. All examples use business content.

## Structure and loading order

```text
index.html, login.html, forgot-password.html, reset-password.html,
register.html, tables.html, forms.html
docs/                        # Catalog index + 29 references
assets/
  css/
    tokens.css               # Exact light/dark tokens and local Barlow font
    layout.css               # Shared shell, branding, auth, responsive rules
    dashboard.css            # Business hero, metrics, revenue, team activity
    components/              # Buttons/cards/forms/feedback/modals/tables/
                             # documentation/navigation/catalog
    vendor/                  # Bootstrap, DataTables, Bootstrap Icons CSS
  js/
    icons.js                 # MangaAdminUI helper preserves icon/label nodes
    theme.js                 # Preference restore, migration, toggles
    components.js            # Toast, copying, drawer state, alert restore
    forms.js                 # Local auth/project validation and password controls
    tables.js                # Genuine DataTables with English labels
    dashboard.js             # Fixed monthly/weekly revenue data
    catalog.js               # Bootstrap setup and reusable demo state controls
    vendor/                  # jQuery, Bootstrap bundle, DataTables, licenses
  image/                     # Original manga-inspired illustration, MA favicon
  font/                      # Barlow, Bootstrap Icons fonts and licenses
README.md, LICENSE
```

Head JavaScript order: `assets/js/icons.js`, then `assets/js/theme.js`, before CSS. CSS order: `vendor/bootstrap.min.css`, `vendor/dataTables.min.css`, `vendor/bootstrap-icons.min.css`, `tokens.css`, `layout.css`, component files `buttons.css`, `cards.css`, `forms.css`, `feedback.css`, `modals.css`, `tables.css`, `documentation.css`, `navigation.css`, then `dashboard.css`, `components/catalog.css`.

Body JavaScript order: `vendor/jquery.min.js`, `vendor/bootstrap.bundle.min.js`, `vendor/dataTables.min.js`, `components.js`, `forms.js`, `tables.js`, `dashboard.js`, `catalog.js`. Documentation uses `../assets/` paths. No fetch, ES modules, runtime-generated includes, or remote requests are required. Pages without DataTables may omit jQuery/DataTables/tables.js, but keep the shared shell dependencies.

## Theme and preference migration

Every page uses `data-bs-theme` on `<html>` and `[data-theme-toggle]`. The final key is **`manga-admin-theme`**, with `light` or `dark`; default light. The initial theme is restored before CSS loads. If the new key is missing/invalid and the previous `sumi-theme` key contains a valid preference, it is copied to the new key and removed only after a successful write. A valid new preference takes priority. The old key appears in code only for this compatibility migration. Storage failures are caught; the current-page toggle still works.

The theme control preserves its `[data-theme-icon]` and `[data-theme-label]` children, swaps sun/moon icons, and updates its accessible name and pressed state. All auth and component pages use the same contract.

## Component and data contracts

- `window.MangaAdminUI.setButtonLabel(button, text, iconName)` updates a label span and existing icon without replacing the button structure.
- `[data-toast]` sends its English message to `#appToast`; `components.js` uses Bootstrap Toast.
- `[data-copy]` references a code element ID. Clipboard API is used in secure contexts, with a selection fallback. If blocked, the UI explains manual copying. Copied/check2 state resets to clipboard after two seconds.
- `[data-demo-form="project"]` and `[data-demo-form="auth"]` require `novalidate`, native constraints, and a `.feedback-region`. Submission is prevented. Invalid fields receive focus; success is announced and resets the form. Auth password confirmation uses `name="password"` / `name="confirm"`.
- Project form IDs are `projectName`, `projectCustomer`, `projectBudget`, `projectDueDate`, `projectBrief`, `projectPlanning`, `projectInProgress`, `projectAttachment`, and `projectConfirmed`. Names are 3–100 characters, budget $100–$1,000,000 with cents allowed, date required, brief at least 15 characters, and confirmation required. Status is Planning or In progress.
- `[data-datatable]` marks the project tables. Options: page length 5, lengths `[5,10,25]`, first-column ascending order, explicit English labels/ARIA. Data is embedded in HTML; no AJAX. Budget cells use numeric `data-order` values. Dates are ISO strings. Fixtures range from PRJ-1001 to PRJ-1015; Atlas Website belongs to Northstar Labs.
- `[data-period="month"/"week"]` controls revenue: `$128,430` monthly and `$32,180` weekly, separate chart paths/ticks, and pressed state.
- Bootstrap data APIs drive accordion/collapse, tabs/pills/list groups, dropdowns, modal, navbar, offcanvas, and dismissible alerts. Native semantics and keyboard interaction remain available.
- `catalog.js` initializes tooltips/popovers, manual carousels (`interval:false`), and `[data-project-scrollspy]` with a target navigation, 260 px viewport, `rootMargin: '0px 0px -35%'`, thresholds `[0.1,0.5,1]`, and reduced-motion-aware scrolling. It refreshes after load.
- Catalog-only hooks are `[data-catalog-search]`, `[data-demo-pagination]` / `[data-demo-page]`, `[data-placeholder-toggle]`, `[data-progress-input]`, `[data-range-output]`, `[data-busy-toggle]`. These update visible state and accessible attributes locally. Each page documents required IDs.
- `[data-revive-alert]` restores a clone of the original alert markup instead of duplicating HTML in JavaScript.

When copying a component, keep IDs unique and update all related data/ARIA selectors. Include the shared toast markup when copying notification actions. Adjust `../assets/` image paths to the destination page.

## Design and accessibility

Exact token palettes are in `tokens.css`: light paper `#f6f5f0`, surface `#fff`, ink `#191919`, muted `#686860`, soft `#eeede6`, line `#222`; dark paper `#151515`, surface `#202020`, ink `#f3f1e8`, muted `#b2b1a8`, soft `#2d2d2b`, line `#bdbcb3`. Body text is Arial/Helvetica at 14 px; headings use local Barlow Condensed 700. The desktop sidebar is 238 px; below 992 px it becomes an accessible offcanvas drawer. Monochrome form errors use explicit text and border weight, not color alone.

Bootstrap Icons 1.11.3 is bundled in `assets/css/vendor/bootstrap-icons.min.css` with local WOFF2/WOFF under `assets/font/`. Use `<i class="bi bi-briefcase" aria-hidden="true"></i>` for decorative glyphs. Give icon-only controls an accessible name. Theme, visibility, copy, close, navigation, and action controls use recognizable icons and preserve labels/state. See `docs/icons.html`.

Maintain skip links, labels, unique IDs, one H1, live regions, focus traps/return, and reduced-motion support. Keep project-owned HTML/CSS/JS consistently formatted with two spaces, descriptive English identifiers, modular CSS and shared functions. No inline event handlers or static inline styles. The illustration is decorative style, not business functionality.

## Dependencies and licensing

| Dependency | Version | License | Source |
| --- | --- | --- | --- |
| Bootstrap CSS and bundle (Popper included) | 5.3.3 | MIT | cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/ |
| DataTables core and CSS | 2.1.8 | MIT | cdn.datatables.net/2.1.8/ |
| jQuery | 3.7.1 | MIT | code.jquery.com/jquery-3.7.1.min.js |
| Bootstrap Icons CSS, WOFF2/WOFF | 1.11.3 | MIT | cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/ |
| Barlow Condensed Latin bold | 700 normal | SIL OFL 1.1 | cdn.jsdelivr.net/fontsource/fonts/barlow-condensed@latest/latin-700-normal.woff2 |

Dependencies were bundled on December 14, 2026. The Barlow binary is supplied locally; copy it as-is for exact reproduction because its original package URL used latest. Vendor license files are included alongside assets; the font and icon licenses are under `assets/font/`. Original Manga Admin code and SVGs use MIT in `LICENSE`. No third-party manga characters are used. Vendor source-map comments are optional tooling references, not runtime dependencies.

## Demo boundaries

All projects, customers, dates, budgets, orders, revenue and activity are illustrative fixtures. There is no account creation, login session, email delivery, token verification, database, payment processing, file upload, or persistent project storage. Valid forms show simulation feedback and reset. Use sample passwords only. The remember checkbox is a demo control. Only the theme preference persists. Table state resets on reload. A production application requires separately implemented backend, authorization and real data handling.

## Focused verification

1. Open dashboard, auth, and documentation pages in both themes. Reload and navigate; check the new key and legacy preference migration.
2. Search projects for `Atlas` (one row), clear the query, sort Project ascending (`Atlas Website`) and descending (`Oak Scheduling`), paginate, and change lengths 5/10/25. Sort Budget numerically and Due date chronologically.
3. Validate empty/invalid project values, then fill a customer, a valid budget/date/brief, and confirmation. Check every label, ID, and English feedback. Test auth password mismatch/match and visibility icons.
4. Test copied business snippets and the controls affected by renamed targets: project accordion, tasks tabs, project action dropdown, project carousel, project notes collapse, project drawer, workflow scrollspy, list-group queues, and project pager.
5. Check 1550 px desktop and 390 px mobile, local icon fonts, no horizontal overflow, menu focus/expanded/return, and offline loading. Existing baseline component behavior remains genuine Bootstrap.

## AI replication guide

The separate registered artifact **`manga-admin-ai-replication-guide.html`** is the complete English handoff: general business content versus manga-inspired style, exact design tokens and measurements, all page/assets and loading order, component contracts, ordered build steps, original asset/licensing guidance, ready-to-copy AI master prompt, acceptance checklist, and complete final project-owned source appendix. It lives outside the git workspace in the session Artifacts directory.
