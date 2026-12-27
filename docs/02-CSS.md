# 02 — Visual design and responsive CSS

This stage adds the portfolio presentation in `styles.css`. The page remains a single HTML document with no framework, preprocessor or build step. JavaScript behaviour for the hamburger menu, project filters, lightbox and form validation is still reserved for a later stage. The stylesheet already prepares the visual states those features will use.

## Visual design

The portfolio uses a dark navy and charcoal palette with cyan accents.

| Token | Role |
| --- | --- |
| `--color-bg` | Page background |
| `--color-bg-elevated` | Header, about, skills and contact surfaces |
| `--color-bg-card` | Project cards, skill groups and form controls nearby |
| `--color-text` | Primary reading text |
| `--color-text-muted` | Supporting copy |
| `--color-accent` / `--color-accent-strong` | Links, labels, featured borders and primary buttons |
| `--color-focus` | Keyboard focus ring |
| `--color-danger` / `--color-success` | Form validation messages |
| `--color-placeholder` | Unconfirmed content that still needs review |

Spacing, radii, shadows, content width and type stacks are also stored as custom properties so repeated values stay consistent.

Typography uses a system sans-serif stack. Headings scale with `clamp()` so the hero title stays prominent on large screens and readable on small screens. Body text is set at `1.05rem` with a `1.65` line height.

The header is sticky. The hero, about, projects, skills and contact sections share the same content width and vertical rhythm. Project cards, skill groups and the contact form sit on elevated surfaces with a consistent border and radius.

## Custom properties

`:root` defines the reusable design values:

- Colour tokens for backgrounds, text, accents, focus and validation
- Spacing scale from `--space-2xs` to `--space-2xl`
- Radius, shadow, header height and content width
- Transition duration used by buttons and cards

Components then consume those tokens instead of repeating raw colour or spacing values.

## Flexbox

Flexbox is used for one-dimensional alignment:

- Header inner row: site title, hamburger button and navigation
- Primary navigation list and footer link list
- Hero action buttons
- Project filter buttons
- Project card internal column, so the external link stays at the bottom of each card
- Project tags
- Footer content

The header uses `justify-content: space-between` on larger screens. At `768px` and below, the header wraps so the navigation can occupy a full row under the title and menu button.

## Grid

CSS Grid is used for two-dimensional page structure:

- `main` stacks the page sections with a shared gap
- Hero: two columns on desktop, one column on tablet and mobile
- Project list: three columns on desktop, two columns up to `1024px`, one column at `768px`
- Skill groups: the same three / two / one column pattern as the project list
- Contact: details and form side by side on desktop, stacked below `1024px`
- Contact form fields: label above control
- Lightbox content: close control, image and caption

Project cards use `minmax(0, 1fr)` so long titles or screenshots cannot force the grid wider than the viewport.

## Images

Every image uses:

```css
img {
  max-width: 100%;
  height: auto;
}
```

That keeps screenshots inside their containers and preserves aspect ratio. Project card images also use `object-fit: contain` and a maximum height so portrait phone screenshots and landscape console captures can sit in the same card layout.

Local images used on the page:

- `assets/images/steve-mark.svg` — geometric monogram, used because no confirmed personal photograph is included
- Console and API screenshots generated from local runs of Inventory Management System, Library Management System and User Management API
- Google Play listing screenshots for the published Bez Leda Studios titles

The previous SVG placeholders are no longer referenced.

## Media queries

Two layout breakpoints are used, plus a motion preference query.

### Tablet: `max-width: 1024px`

- Hero and contact become single-column layouts
- Projects and skills drop from three columns to two

### Navigation and projects: `max-width: 768px`

This is the explicit breakpoint requested for this stage.

- The hamburger button becomes visible
- Navigation links stack vertically and remain in the document, so the menu is still usable before JavaScript is added
- Project cards and skill groups become a single column
- Hero actions, filter buttons and the form submit button stretch to the available width

Later JavaScript can add a `.js` class and toggle `.is-open` / `aria-expanded`. The stylesheet already includes `.js .primary-navigation:not(.is-open) { display: none; }` at this breakpoint so the collapsed menu can be introduced without changing the no-JavaScript fallback.

### Reduced motion: `prefers-reduced-motion: reduce`

Smooth scrolling, transitions and animations are disabled for people who request reduced motion.

## Prepared interactive styles

These styles are present even though the matching JavaScript is not implemented yet:

| Feature | CSS preparation |
| --- | --- |
| Hamburger navigation | Hidden on desktop, shown at `768px`, with a CSS hamburger icon and hover / expanded border treatment |
| Project filters | Pill buttons, hover state, and selected state from `[aria-pressed="true"]` |
| Hidden projects | `.project-list > li.is-hidden` and `.project-card[hidden]` |
| Image lightbox | Native `dialog` surface, backdrop, close button, contained image and caption |
| Form validation | `:user-invalid`, `[aria-invalid="true"]`, `.contact-form.is-invalid`, `.contact-form__status.is-error`, `.contact-form__status.is-success` and field error text |

## Accessibility

- Text and accent colours were checked against the dark backgrounds. Primary text is above 16:1. Muted text, accents, button labels, placeholder notes and validation colours all remain above WCAG AA for normal text.
- Keyboard focus uses `:focus-visible` with a high-contrast cyan outline and offset.
- The skip link stays off-screen until it receives focus.
- Interactive controls keep a minimum height near `2.75rem` so they remain easy to activate.
- Hover styles are paired with keyboard-visible focus styles.
- Colour is not the only selected-state cue: pressed filter buttons also change border and text colour, and the HTML already exposes `aria-pressed`.
- Placeholder confirmation notes remain visible and use a contrasting amber colour.
- Images keep descriptive alternative text. The monogram caption states that a personal photograph is not included.

## Browser compatibility

The stylesheet targets current Chrome, Edge, Firefox and Safari. It uses widely supported features:

- Custom properties
- Flexbox and Grid, including `gap`
- `clamp()`, `min()` and `minmax()`
- `:focus-visible`
- `prefers-reduced-motion`
- `dialog` and `::backdrop`
- `:user-invalid`

`-webkit-backdrop-filter` is included beside `backdrop-filter` for Safari. `color-scheme: dark` helps native form controls match the page. If a browser does not support `:user-invalid`, the later JavaScript stage can still apply `aria-invalid="true"` or `.contact-form.is-invalid`, both of which are already styled.

## Out of scope for this stage

- Hamburger open and close behaviour
- Project filtering behaviour
- Lightbox open and close behaviour
- Contact form validation or submission handling
