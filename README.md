# Developer Portfolio

A personal portfolio website for Steven Jagurić, a software developer specialising in C#, .NET, application development and integrations, based in Zagreb, Croatia.

The site is a single-page portfolio. It uses only HTML5, CSS3 and vanilla JavaScript. There are no frameworks, npm packages or build tools.

## Live website

The verified GitHub Pages deployment is:

[https://primedecho.github.io/DeveloperPortfolio/](https://primedecho.github.io/DeveloperPortfolio/)

## Features

- Semantic page structure with a skip link, labelled landmarks and a logical heading order
- About, experience, education, certifications and contact details taken from the CV
- Responsive layout for mobile, tablet and desktop screens
- Sticky header with desktop navigation and a mobile hamburger menu
- Smooth in-page navigation that respects reduced-motion preferences
- Project cards for public C# / .NET work and Bez Leda Studios Android apps and games
- Selected commercial work described from the CV
- Category filters for All, C# / .NET, Android apps and Android games
- Accessible image lightbox with Close, Escape and backdrop dismissal
- Contact form with client-side validation and clear error messages
- Keyboard focus styles and visible skip-link behaviour
- Locally stored project screenshots, a downloadable CV and a site monogram
- Relative asset paths so the site can be served from a GitHub Pages repository subdirectory

The contact form is a browser-only demonstration. This project has no backend, so messages are not sent. Use the published email address or LinkedIn profile for direct contact.

## Technologies

- HTML5
- CSS3, including custom properties, Flexbox, Grid and media queries
- Vanilla JavaScript

## Project structure

```
DeveloperPortfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
├── .gitignore
├── .nojekyll
├── assets/
│   ├── Steven_Jaguric_CV.pdf
│   └── images/
├── docs/
│   ├── 01-HTML.md
│   ├── 02-CSS.md
│   ├── 03-JavaScript.md
│   ├── 04-Testing.md
│   └── 05-Deployment.md
└── submission/
    └── Submission.md
```

## Run the website locally

Python is enough to serve the files. From the repository root:

```bash
python -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/) in a browser.

You can also open `index.html` directly. A local server is recommended because it matches normal hosting more closely.

To check GitHub Pages-style subdirectory hosting, serve the parent folder and open the repository path, for example `http://127.0.0.1:8090/DeveloperPortfolio/`.

## Documentation

- [docs/01-HTML.md](docs/01-HTML.md) describes the page structure and accessibility markup.
- [docs/02-CSS.md](docs/02-CSS.md) describes the visual design and responsive layout.
- [docs/03-JavaScript.md](docs/03-JavaScript.md) describes the interactive features.
- [docs/04-Testing.md](docs/04-Testing.md) records the integration tests, results and corrections.
- [docs/05-Deployment.md](docs/05-Deployment.md) records the GitHub Pages deployment and live-site verification.
- [submission/Submission.md](submission/Submission.md) contains the Coursera submission details and grading checklist.
