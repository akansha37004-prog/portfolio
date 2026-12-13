# Akansha — Developer Portfolio

Personal portfolio of **Akansha**, backend developer and Associate Software Engineer (PHP, Python, FastAPI, MySQL).

A fast, dependency-free static site: plain HTML, CSS and JavaScript, with no build step.

## Features

- Dark and light themes (the choice is remembered)
- Responsive layout for mobile, tablet and desktop
- Scroll-reveal animations, an animated API terminal in the hero and count-up stats, all off when the visitor's system asks for reduced motion
- Project screenshot gallery with a full-size lightbox
- Recruiter-friendly: one-click resume download, copyable email, semantic HTML, meta tags and `schema.org/Person` structured data

## Structure

```
index.html              all page content
css/styles.css          design tokens, layout, components, responsive rules
js/main.js              theme, navigation, animations, gallery, copy-email
assets/
  Akansha_Resume.pdf    downloadable resume
  favicon.svg
  img/                  SiteMind AI screenshots (960px and 1600px JPEG)
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```bash
python -m http.server 8000
```

## Deploy with GitHub Pages

1. Push this folder to a GitHub repository (for example, `akansha37004-prog.github.io` to get the address `https://akansha37004-prog.github.io`).
2. In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. Once it's live, change `og:image` in `index.html` to the full URL of `assets/img/chat.png`, so link previews on LinkedIn and WhatsApp show the image.

## Updating content

- **Resume:** replace `assets/Akansha_Resume.pdf` and keep the same file name.
- **Text:** every section is in `index.html`, marked with `<!-- ============ SECTION ============ -->` comments.
- **Colours:** change the variables at the top of `css/styles.css` (`--accent`, `--accent-2`).
