# 05 — GitHub Pages deployment

This stage publishes the completed portfolio with GitHub Pages and verifies the public website.

## Repository

- Owner and name: `primedecho/DeveloperPortfolio`
- Visibility: public
- Default branch: `main`
- Site entry file: `index.html` at the repository root
- Source files: HTML, CSS, JavaScript and image assets committed on `main`

GitHub Pages serves a project site from a repository subdirectory. All internal asset references remain relative, so `styles.css`, `script.js`, the favicon and images resolve under `/DeveloperPortfolio/`.

## Why `.nojekyll` is included

The website is a static HTML/CSS/JavaScript site. A root `.nojekyll` file tells GitHub Pages to publish the files as-is and skip Jekyll processing. That avoids unnecessary Jekyll handling of folders such as `docs/` and keeps the deployment a direct copy of the repository root.

## Automated configuration

GitHub Pages was configured with the authenticated GitHub CLI as `primedecho`.

Checked before enabling Pages:

```bash
gh repo view primedecho/DeveloperPortfolio --json name,visibility,isPrivate,url,defaultBranchRef
gh api repos/primedecho/DeveloperPortfolio/pages
```

The repository was public. Pages returned 404 because the site had not been created yet.

Pages was then created from the `main` branch and repository root:

```bash
gh api --method POST repos/primedecho/DeveloperPortfolio/pages \
  -H "Accept: application/vnd.github+json" \
  -f "build_type=legacy" \
  -f "source[branch]=main" \
  -f "source[path]=/"
```

The API response confirmed:

- `html_url`: `https://primedecho.github.io/DeveloperPortfolio/`
- `source.branch`: `main`
- `source.path`: `/`
- `public`: `true`
- `https_enforced`: `true`

## Manual configuration steps

If the GitHub CLI or API is unavailable, use the repository settings page:

1. Open [https://github.com/primedecho/DeveloperPortfolio](https://github.com/primedecho/DeveloperPortfolio).
2. Confirm the repository is public and `index.html` is in the repository root on `main`.
3. Open **Settings**.
4. Open **Pages** in the left sidebar.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
6. Set the branch to **main** and the folder to **/ (root)**.
7. Save the Pages settings.
8. Wait until GitHub reports that the site is published.
9. Open `https://primedecho.github.io/DeveloperPortfolio/` and confirm that CSS, JavaScript and images load.

## Deployment verification

Date of verification: 27 December 2026.

The first Pages build used commit `20403bd23ed96478888cfcbf175e82e14c254422`. The Pages status moved from `building` to `built`. The public URL initially returned 404 while the build was in progress, then returned HTTP 200 after deployment completed.

Verified public URL:

[https://primedecho.github.io/DeveloperPortfolio/](https://primedecho.github.io/DeveloperPortfolio/)

### Subdirectory asset checks

HTTP requests to the live site returned 200 for:

- `/DeveloperPortfolio/`
- `/DeveloperPortfolio/index.html`
- `/DeveloperPortfolio/styles.css`
- `/DeveloperPortfolio/script.js`
- `/DeveloperPortfolio/assets/images/steve-mark.svg`
- every project JPEG under `/DeveloperPortfolio/assets/images/`

The published HTML still links `styles.css` and `script.js` with relative paths. No internal asset path begins with `/`.

In the browser, the loaded stylesheet URL was `https://primedecho.github.io/DeveloperPortfolio/styles.css` and the loaded script URL was `https://primedecho.github.io/DeveloperPortfolio/script.js`.

### Live website checks

The published site was opened at the public URL and tested in Chromium:

- The page title was `Steve | Software Developer Portfolio`.
- CSS loaded: the dark background and styled buttons were present.
- JavaScript loaded: the document had the `js` class.
- All 22 images loaded, with no broken images.
- The mobile menu opened and set `aria-expanded="true"`.
- The **Projects** menu link navigated to `#projects` and closed the menu.
- The **C# / .NET** filter showed 3 projects.
- The Inventory Management System lightbox opened and loaded `https://primedecho.github.io/DeveloperPortfolio/assets/images/inventory-management-system.jpg`.
- `Escape` closed the lightbox.
- An empty contact form submission showed `Please correct the highlighted fields. Your message was not sent.`
- No JavaScript console errors or failed asset requests were recorded during the automated live check.

## Later updates

Pushes to `main` trigger a new GitHub Pages build. After documentation or configuration changes, wait for the Pages status to return to `built`, then reload the public URL and confirm that CSS, JavaScript and images still load.
