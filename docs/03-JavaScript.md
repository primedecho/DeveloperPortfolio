# 03 — Interactive JavaScript

This stage adds the portfolio behaviour in `script.js`. The code uses vanilla JavaScript only: named functions, event listeners, DOM updates and conditional checks. There are no frameworks, packages or build tools.

The site is intended for GitHub Pages and has no backend. The contact form is a client-side validation demonstration. It does not send messages.

## Progressive enhancement

`script.js` adds a `js` class to the `<html>` element when it runs. CSS already keeps the navigation visible if JavaScript is unavailable. After the class is added, the mobile menu can collapse.

The contact form also keeps native `required` attributes. JavaScript sets `noValidate` so the page can show its own accessible error messages instead of relying only on the browser tooltip.

## Mobile navigation

Relevant markup:

- `.nav-toggle`
- `#primary-navigation`
- `aria-expanded` and `aria-controls`

How it works:

1. On load, the menu starts closed and `aria-expanded` is `false`.
2. Clicking the menu button toggles `.is-open` on the navigation.
3. `aria-expanded` and the button label switch between open and closed states.
4. At `768px` and below, CSS hides the menu unless `.is-open` is present.
5. Choosing a navigation link closes the menu.
6. Pressing `Escape` closes an open menu and returns focus to the menu button.
7. Resizing above the mobile breakpoint resets the menu state.

Desktop navigation stays visible because the collapsing CSS applies only inside the `768px` media query.

## Smooth section navigation

In-page links such as `#projects` and `#contact` are handled in JavaScript:

- The matching section is found from the link hash.
- The page scrolls to that section.
- Scrolling is smooth unless the user prefers reduced motion, in which case the jump is immediate.
- The URL hash is updated with `history.pushState`.
- The target section receives focus so keyboard users land in the new content.

This applies to the header links, hero buttons, site title, footer links and skip link.

## Project filtering

Filter buttons already include:

- `data-filter="all|dotnet|android-app|android-game"`
- `aria-pressed`

Each project card has a matching `data-category`.

When a filter is selected:

1. Project list items that do not match receive `.is-hidden`.
2. The selected button gets `aria-pressed="true"`.
3. The other filter buttons get `aria-pressed="false"`.
4. The polite live region `#project-filter-status` announces how many projects are visible.

The visible selected style comes from the existing CSS rule for `[aria-pressed="true"]`.

## Project image lightbox

Each project image button stores:

- `data-lightbox-src`
- `data-lightbox-alt`
- `data-lightbox-caption`

Opening a project image:

1. Copies those values into `#project-lightbox`.
2. Opens the native `<dialog>` with `showModal()`.
3. Moves focus to the Close button.

Closing the lightbox:

- Close button
- `Escape`, which the native dialog handles
- A click on the dialog backdrop

When the dialog closes, focus returns to the project image button that opened it. Native `showModal()` also keeps keyboard focus inside the dialog while it is open.

## Contact form validation

The form validates:

- Name: required, at least 2 characters
- Email: required, simple email pattern
- Subject: required, because the field is part of the form
- Message: required, at least 10 characters

Feedback is real-time after a field is blurred, and immediately while typing if that field is already invalid or the form has been submitted.

Invalid fields receive:

- `aria-invalid="true"`
- A visible error message connected with `aria-describedby`
- The existing invalid border styles

On submit, JavaScript always calls `preventDefault()` so the browser does not attempt a network request.

If any field is invalid:

- Submission stops
- The form status region reports that the message was not sent
- Focus moves to the first invalid field

If every field is valid, the form still does not send anything. The status message states that the form is a client-side demonstration and that no backend is available. It does not claim that a message was delivered.

## Initialisation

`script.js` is loaded at the end of `<body>`, so the document is already parsed when the script starts:

- `initialiseNavigation()`
- `initialiseProjectFilters()`
- `initialiseLightbox()`
- `initialiseContactForm()`

Each feature checks for its required elements and exits quietly if they are missing.

## Out of scope

- Sending email or storing form submissions
- A server, database or third-party form service
- Frameworks or build tooling
