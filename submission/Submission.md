# Developer Portfolio

## Project title

Developer Portfolio

## Verified public GitHub Pages URL

https://primedecho.github.io/DeveloperPortfolio/

The published site was opened without signing in. The homepage, `styles.css`, `script.js` and image assets returned HTTP 200 for an unauthenticated request.

## GitHub repository URL

https://github.com/primedecho/DeveloperPortfolio

The repository is public. GitHub Pages deploys from the `main` branch and the repository root.

## Grading criteria checklist

### 5 points: HTML website structure

**Status:** Met

**Files and code:**

- `index.html` lines 1-10: HTML5 doctype, `lang="en"`, charset, viewport, title, linked `styles.css` and `script.js`
- `index.html` lines 14-40: `<header>` with site title and primary `<nav>`
- `index.html` lines 42-64: hero `<section>` with the page `<h1>`
- `index.html` lines 66-88: About Me `<section>`
- `index.html` lines 90-910: Projects `<section>` with project `<article>` cards, figures and lists
- `index.html` lines 912-952: Technical Skills `<section>`
- `index.html` lines 954-1046: Contact `<section>` with a labelled form
- `index.html` lines 1049-1059: `<footer>` with secondary navigation

The published page contains the required portfolio landmarks and sections: header, navigation, introduction, About Me, Projects, Technical Skills, Contact and footer.

### 3 points: HTML accessibility features, including image alt attributes

**Status:** Met

**Files and code:**

- `index.html` line 12: skip link to `#main-content`
- `index.html` lines 20-28: mobile menu button with `aria-controls`, `aria-expanded` and an accessible name
- `index.html` lines 30 and 1051: labelled navigation landmarks
- `index.html` lines 56-61: hero image with descriptive `alt` text
- `index.html` project images, for example lines 122-127: each project screenshot has descriptive `alt` text
- `index.html` lines 988-1038: visible `<label for>` elements matching the name, email, subject and message controls
- `index.html` lines 1068-1073: lightbox image with descriptive `alt` text
- `styles.css` lines 81-84: visible `:focus-visible` styles

All 22 images on the published page include an `alt` attribute. The lightbox image now has a descriptive default alternative text instead of an empty `alt` value.

### 5 points: Consistent CSS styling

**Status:** Met

**Files and code:**

- `styles.css` lines 5-36: shared colour, spacing, radius and typography tokens
- `styles.css` lines 52-84: consistent body, link, image and focus styles
- `styles.css` lines 161-257: shared header, navigation and list styling
- `styles.css` lines 327-364: consistent button styles
- `styles.css` lines 409-488: consistent project card layout
- `styles.css` lines 527-598: consistent contact form styling
- `styles.css` lines 605-665: footer and lightbox styling

The published site uses one external stylesheet, a consistent dark navy and cyan visual system, shared spacing, and matching hover and focus states.

### 5 points: Functional JavaScript interactivity

**Status:** Met

**Files and code:**

- `index.html` line 1080: `script.js` linked at the end of the document
- `script.js` lines 37-133: hamburger menu toggle, `aria-expanded` updates, close on link selection and Escape
- `script.js` lines 82-106: in-page section navigation
- `script.js` lines 146-180: project category filtering and live status text
- `script.js` lines 182-243: project image lightbox with Close, Escape, backdrop click and focus return
- `script.js` lines 254-402: contact form validation, accessible error messages and submit handling

On the published site, navigation, filtering, the lightbox and form validation all worked. An empty form submission showed `Please correct the highlighted fields. Your message was not sent.`

### 2 points: Responsive CSS across screen sizes

**Status:** Met

**Files and code:**

- `index.html` line 5: viewport metadata
- `styles.css` lines 65-69: responsive images
- `styles.css` lines 409-413: three-column project grid on large screens
- `styles.css` lines 671-681: two-column layout at `max-width: 1024px`
- `styles.css` lines 683-730: hamburger navigation and single-column layout at `max-width: 768px`

Published-site checks:

| Width | Result |
| --- | --- |
| 375px | Hamburger menu, one-column projects, no horizontal overflow |
| 768px | Hamburger menu, one-column projects, no horizontal overflow |
| 1024px | Desktop navigation, two-column projects, no horizontal overflow |
| 1440px | Desktop navigation, three-column projects, no horizontal overflow |

## Summary of completed features

- Semantic single-page portfolio for Steve, covering C#, .NET, web development and Bez Leda Studios Android work
- Accessible navigation, skip link, image alternative text and labelled contact form
- Consistent responsive styling with CSS custom properties, Flexbox, Grid and media queries
- JavaScript hamburger menu, smooth section navigation, project filtering, image lightbox and contact-form validation
- Client-side contact form only; the site has no backend, so messages are not sent
- Public GitHub Pages deployment from `main` and the repository root

Unconfirmed personal details remain marked as placeholders. No qualifications, employment history, project statistics or contact details were invented for this submission.
