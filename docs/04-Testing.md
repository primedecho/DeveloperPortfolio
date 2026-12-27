# 04 — Integration and quality assurance

This stage checks that the HTML, CSS and JavaScript work together across the required screen widths and browsers. The review used a local server, static file checks, browser automation and screenshots.

## Test environment

- Site under test: the repository root served over HTTP
- Root URL: `http://127.0.0.1:8080/`
- GitHub Pages subdirectory simulation: `http://127.0.0.1:8090/DeveloperPortfolio/index.html`
- Cursor IDE browser: Chromium
- Installed browsers: Google Chrome 159.0.8154.113, Microsoft Edge 159.0.4402.78, Mozilla Firefox 149.0
- Playwright Chromium and Playwright Firefox 141.0
- Date of testing: 27 December 2026

The live GitHub Pages URL was not tested. The repository Pages API returned 404, so Pages is not enabled for this project yet. Subdirectory hosting was simulated locally instead.

## What was checked

1. HTML, CSS and JavaScript are linked with relative paths and load together.
2. Navigation links and the hamburger menu.
3. Project category filtering.
4. Project lightbox interactions.
5. Contact form validation.
6. Keyboard navigation and visible focus indicators.
7. Image `alt` attributes and form labels.
8. Text contrast.
9. Responsive layouts and horizontal overflow at 375px, 768px, 1024px and 1440px.
10. Missing assets, broken links and JavaScript console errors.
11. Chromium and Firefox compatibility.

## Static and HTTP checks

The static audit confirmed:

- `index.html` links `styles.css` and `script.js` with relative paths.
- All internal image and icon paths are relative.
- No internal path begins with `/`.
- All 22 images have an `alt` attribute.
- The four contact form labels match `contact-name`, `contact-email`, `contact-subject` and `contact-message`.
- The stylesheet includes the 768px media query, `:focus-visible` styles and a reduced-motion media query.

HTTP checks returned 200 for `index.html`, `styles.css`, `script.js` and every image at both the repository root and the `/DeveloperPortfolio/` subdirectory.

All 22 external GitHub and Google Play links returned HTTP 200.

Contrast checks against WCAG AA for normal text all passed:

| Pair | Ratio |
| --- | --- |
| Body text on page background | 16.04 |
| Muted text on page background | 10.67 |
| Muted text on section background | 9.91 |
| Muted text on card background | 9.09 |
| Link accent on page background | 11.09 |
| Link accent on card background | 9.45 |
| Button text on accent | 8.26 |
| Placeholder text on section background | 10.79 |
| Error text on section background | 7.71 |
| Focus colour on page background | 13.20 |

## Viewport results

Measurements were taken in the Cursor Chromium browser and repeated with Playwright in Chromium and Firefox. `document.documentElement.scrollWidth` did not exceed the viewport width at any required size.

| Width | Navigation | Project columns | Other layout notes | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 375px | Hamburger visible, menu closed by default | 1 | Hero, skills and contact stack to one column | None |
| 768px | Hamburger visible, menu closed by default | 1 | Filter buttons stack full width | None |
| 1024px | Desktop navigation, hamburger hidden | 2 | Hero and contact stack to one column | None |
| 1440px | Desktop navigation, hamburger hidden | 3 | Hero and contact use two columns | None |

The same layout pattern appeared in Playwright Firefox at all four widths.

## Interaction results

These checks were performed in the Cursor Chromium browser and repeated with Playwright in Chromium and Firefox at each required width.

### Navigation and hamburger menu

- At 375px and 768px the menu button opened the navigation and set `aria-expanded="true"`.
- Choosing **Projects** closed the menu, updated the hash to `#projects` and left `aria-expanded="false"`.
- `Escape` closed an open menu and returned the button label to **Open navigation menu**.
- At 1024px and 1440px the desktop links were visible and **Projects** navigated to `#projects`.

### Project filtering

- **C# / .NET** showed 3 projects and the status `Showing 3 C# / .NET projects.`
- **Android games** showed 9 projects.
- **Android apps** showed 8 projects.
- **All** restored 20 projects.
- The active filter button kept `aria-pressed="true"`.

### Lightbox

- Opening **One Pixel** showed the dialog, set the image `alt` text and moved focus to **Close**.
- The portrait lightbox fitted the viewport at 375px, 768px, 1024px and 1440px.
- `Escape`, the **Close** button and a backdrop click each closed the dialog.
- After `Escape`, focus returned to the original **View larger image** button.

### Contact form

- Submitting an empty form showed field errors, set `aria-invalid="true"` and moved focus to the name field.
- After the failed submit, the name field remained visible below the sticky header at 375px.
- A one-character name, an invalid email and a short message each produced the matching error.
- A complete valid form showed: `This form is a client-side demonstration only. Your message was not sent because this website has no backend.`

### Keyboard and focus

- The first `Tab` stop was the skip link, which became visible with a 3px cyan focus ring.
- After opening the mobile menu, `Tab` moved to **Home** with a visible focus ring.
- Form fields showed a visible focus ring when focused.

## Browser compatibility

| Browser | Result |
| --- | --- |
| Cursor Chromium | Layouts and interactions passed at all four widths |
| Playwright Chromium | Layouts and interactions passed at all four widths |
| Google Chrome 159 | Page load, 22 images, filtering and overflow checks passed at 1440px and 375px |
| Microsoft Edge 159 | Styled 768px layout loaded after a delayed headless capture; later 375px checks passed |
| Playwright Firefox 141 | Layouts and interactions passed at all four widths |
| Installed Firefox 149 | Version confirmed. Headless `--screenshot` did not produce image files, so interactive Firefox checks used Playwright Firefox |

Installed Chrome and Edge initially logged a console 404 for `/favicon.ico`. After the favicon correction, Chrome, Edge, Playwright Chromium and Playwright Firefox loaded the page with no console errors. The favicon request resolved to `assets/images/steve-mark.svg` with HTTP 200 under the subdirectory URL.

## Corrections

One issue was found and fixed:

- The page did not declare an icon, so browsers requested `/favicon.ico` and logged a 404. A relative icon link was added: `assets/images/steve-mark.svg`. This path stays inside the repository and continues to work if the site is published under a GitHub Pages project subdirectory.

No other functional, layout, contrast or path issues were found during this review.

## Tests that could not be performed

- Live GitHub Pages hosting, because Pages is not enabled for the repository.
- Screen reader testing with NVDA, JAWS or VoiceOver.
- Safari or other WebKit browsers. Playwright WebKit is installed locally, but Safari itself is not available on this Windows machine and was not part of the requested browser set.
- Automated screenshot capture from the installed Firefox 149 binary. The Firefox headless screenshot command exited without writing image files.
- Manual visual inspection of every project card at every width. Card layout was checked from screenshots of the first visible projects and from grid-column measurements.

Placeholder contact details, employment history and qualifications remain unchanged because they still need confirmation.
