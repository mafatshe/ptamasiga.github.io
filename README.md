# phemelo-tamasiga.github.io

Personal academic website of Prof. Dr. Phemelo Tamasiga, energy economist (BUAN, IDOS, AISESA, University of Johannesburg).

Plain HTML, CSS and JavaScript. There is no build step, no framework and nothing to install, so GitHub Pages serves the files exactly as they are.

## Files

```
index.html        page structure, metadata and the hero diagram
assets/data.js    all content (career, publications, briefs, teaching, tools)
assets/main.js    rendering, publication search and filters, copy buttons, menu
assets/style.css  design (Cormorant Garamond and Jost; light and dark themes follow the visitor's system setting)
favicon.svg       site icon
assets/portrait.jpg  your photo (add this yourself)
404.html          page shown for broken links
.nojekyll         tells GitHub Pages to skip Jekyll processing
robots.txt        allows search engines
```

## Publish on GitHub Pages

1. Create a GitHub account if you do not have one, then create a new public repository.
   - Name it `YOUR-USERNAME.github.io` to get the address `https://YOUR-USERNAME.github.io`.
   - Any other name works too and gives `https://YOUR-USERNAME.github.io/REPO-NAME/`.
2. Upload every file in this folder to the repository root (on github.com use Add file, then Upload files, and drag the whole folder contents in, including the `assets` folder and `.nojekyll`).
3. Open Settings, then Pages. Under Build and deployment choose Deploy from a branch, select `main` and `/ (root)`, and save.
4. The site goes live within a minute or two at the address shown on that page.

From the command line instead:

```bash
git init
git add .
git commit -m "Personal website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

### Custom domain (optional)

Buy a domain such as `tamasiga.com`, add a file named `CNAME` containing just the domain, and point the domain's DNS to GitHub Pages as described at https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site. Tick Enforce HTTPS once the certificate is issued.

## Updating content

Everything visible on the page lives in `assets/data.js`.

- New article: copy one line in `publications` and edit it. `area` is one of `energy`, `trade`, `food` or `review`; add `wp: true` for a working paper. The facts band and the filter counts update themselves.
- New policy brief, talk or chapter: add an entry to `briefs`, `talks` or `chapters`.
- Profile links: fill in `profiles` at the top of the file (Google Scholar, ORCID, LinkedIn, ResearchGate). Only entries you add are shown.
- New job: add it to the top of `career` with `now: true` while it is current.

Commit the change and GitHub Pages republishes automatically.

## Before going live

- Add your Google Scholar, ORCID and LinkedIn addresses to `profiles` in `assets/data.js`.
- If you know the final address, add `<link rel="canonical" href="https://...">` and `<meta property="og:url" content="https://...">` to the head of `index.html`.
- Add your portrait. Save it as `assets/portrait.jpg` (portrait orientation, about 1200 by 1500 pixels, under 400 KB) and upload it to the `assets` folder. The site shows it in black and white, softening to colour on hover, and uses it as the preview image when the link is shared. Until the file exists, a PT monogram fills the frame.
