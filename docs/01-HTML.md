# 01 — Semantic and accessible HTML

This stage adds the portfolio page structure in `index.html`. Visual styling and JavaScript behaviour are intentionally left for later stages.

## Purpose

The page is a single-page professional portfolio for Steve, a software developer with experience in C#, .NET and web development, and independent Android app and game development under Bez Leda Studios.

Content is limited to:

- Facts stated for this project
- Publicly available project repositories and Google Play listings
- Clearly marked placeholders where confirmation is still required

The page does not invent qualifications, employment history, project statistics or personal contact details.

## Document setup

`index.html` uses:

- `<!DOCTYPE html>` and `lang="en"`
- UTF-8 character encoding
- Viewport metadata for responsive layout in a later CSS stage
- A meaningful page title: `Steve | Software Developer Portfolio`
- A meta description that summarises the portfolio owner and focus areas
- Linked `styles.css` and `script.js`

`styles.css` and `script.js` remain placeholders. No visual design or interactive behaviour is implemented yet.

## Page landmarks

| Landmark | Element | Role |
| --- | --- | --- |
| Skip link | `<a class="skip-link" href="#main-content">` | Moves keyboard users past repeated header content |
| Banner | `<header class="site-header">` | Site identity and primary navigation |
| Navigation | `<nav aria-label="Primary">` | In-page section links |
| Main content | `<main id="main-content">` | Skip-link target and unique page content |
| Sections | `<section>` | Hero, About Me, Projects, Technical Skills and Contact |
| Complementary project items | `<article>` | One article per project |
| Content info | `<footer class="site-footer">` | Closing note and secondary navigation |

## Section structure

### Header and navigation

The header contains the site title and primary navigation. Navigation is a list of in-page links:

- Home (`#hero`)
- About Me (`#about`)
- Projects (`#projects`)
- Technical Skills (`#skills`)
- Contact (`#contact`)

A native `<button>` is included for later mobile navigation. It already exposes:

- `aria-controls="primary-navigation"`
- `aria-expanded="false"`
- An accessible name, `Open navigation menu`

Until JavaScript is added, the navigation list remains in the document and keyboard accessible.

### Introduction and hero

The hero uses a single `<h1>` for Steve and supporting text for role and summary. Calls to action are ordinary links to `#projects` and `#contact`.

A `<figure>` contains the portrait placeholder image and a `<figcaption>`. The image `alt` text states that the portrait is a placeholder.

### About Me

The About Me section uses an `<h2>` and factual paragraphs. Unconfirmed professional background, employment history and qualifications are marked with visible placeholders.

### Projects

Projects are presented as a list of `<article>` elements. Each article includes:

- A `<figure>` with a lightbox trigger button, image and `<figcaption>`
- An `<h3>` project title
- A short verified description
- Technology or platform tags
- An external project link

Featured projects requested for this portfolio:

- Inventory Management System — [GitHub](https://github.com/primedecho/InventoryManagementSystem)
- Library Management System — [GitHub](https://github.com/primedecho/LibraryManagementSystem)
- User Management API — [GitHub](https://github.com/primedecho/coursera-backend-dev-net)
- One Pixel — [Google Play](https://play.google.com/store/apps/details?id=com.bezledastudios.onepixel)

Other included Bez Leda Studios titles were checked against public Google Play listings for the Bez Leda Studios developer account.

#### Filtering hooks

Each project article has a `data-category` value for later JavaScript filtering:

| `data-category` | Meaning |
| --- | --- |
| `dotnet` | C# / .NET projects |
| `android-app` | Bez Leda Studios Android apps |
| `android-game` | Bez Leda Studios Android games |

Filter controls are native buttons with:

- `data-filter="all|dotnet|android-app|android-game"`
- `aria-pressed` to show the current selection
- A wrapping `role="group"` labelled by the filter heading

A polite live region, `#project-filter-status`, is reserved for later filter result announcements.

#### Lightbox hooks

Each project image is wrapped in a `<button>` so it can be opened from the keyboard. The button provides:

- `data-lightbox-src`
- `data-lightbox-alt`
- `data-lightbox-caption`
- `aria-label` naming the project image
- `aria-haspopup="dialog"`
- `aria-controls="project-lightbox"`

The lightbox itself is a native `<dialog id="project-lightbox">` with:

- `aria-labelledby="project-lightbox-heading"`
- A close control using `<form method="dialog">`
- A `<figure>`, image and `<figcaption>` for the enlarged project image

JavaScript in a later stage will copy the selected image source, alternative text and caption into the dialog and open it.

### Technical Skills

Skills are grouped under `<h3>` headings that match the experience described on the page:

- C# and .NET
- Web development
- Android and game development

Unconfirmed additional skills are left as a placeholder.

### Contact form

The contact section includes placeholder contact details and a form with associated labels:

- Name — `text`, `autocomplete="name"`
- Email — `email`, `autocomplete="email"`
- Subject — `text`
- Message — `textarea`

Every control has a visible `<label for="...">`, a matching `id`, `required` and `aria-required="true"`. The submit control is a native `<button type="submit">`.

`#contact-form-status` is a polite live region reserved for later validation or submission messages.

The form currently uses `action="#"` because no confirmed form endpoint exists yet.

### Footer

The footer contains a short closing note and a second navigation landmark labelled `Footer`.

## Heading hierarchy

1. `h1` — Steve
2. `h2` — About Me, Projects, Technical Skills, Contact, and the lightbox title
3. `h3` — Filter projects, skill groups and individual project titles

The hierarchy does not skip levels.

## Accessibility features

- Skip-to-content link as the first focusable element
- Landmark elements for header, navigation, main and footer
- Unique `aria-label` values on the primary and footer navigation
- Logical heading order
- Descriptive image alternative text, including placeholder status
- Visible form labels connected to controls
- Native links, buttons, inputs and dialog controls for keyboard access
- External links that open in a new tab include `(opens in a new tab)` and `rel="noopener noreferrer"`
- `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-haspopup`, `aria-required`, `aria-live` and `aria-labelledby` used where they add information
- Placeholder text is visible in the page, not only in attributes

## Placeholders still requiring confirmation

- Portrait photograph
- Project screenshots
- Professional background
- Employment history
- Qualifications
- Additional technical skills
- Email address
- Location
- LinkedIn URL
- Contact form destination

GitHub profile and public project URLs are included because they are already published.

## Out of scope for this stage

- Visual styling in `styles.css`
- Mobile menu behaviour
- Project filtering behaviour
- Lightbox open and close behaviour
- Contact form validation or submission handling

## Content update

The finished portfolio uses Steven Jagurić's CV for the professional name, About Me, experience, education, certifications, skills and contact details. The page includes Experience and Selected professional work sections, a downloadable CV, and no remaining confirmation placeholders.
