# paulobunga.github.io

Personal portfolio for **Paul Obunga** — Next.js & Node.js full-stack developer, Kampala, Uganda.

Live at **https://paulobunga.github.io**

## Structure

This is now a multi-page static site. No build step, no dependencies, no framework. GitHub Pages serves the repository root directly, so every push to `master` is live in about a minute.

### Pages

| File | Purpose |
|---|---|
| `index.html` | Home/landing page — hero, work overview, about, contact |
| `work.html` | Selected work / case studies |
| `about.html` | About page — background, focus, availability |
| `blog/index.html` | Blog archive / listing page |
| `blog/welcome-to-the-blog.html` | Sample blog post — Next.js/Node.js full-stack development |
| `404.html` | Custom not-found page |
| `favicon.svg` | Monogram icon |
| `og.html` | 1200×630 social preview source, rendered to `og.png` |
| `signature.png` | Handwritten signature mark (transparent), header and footer |
| `styles.css` | Design system (colours, type, layout, motion) |
| `main.js` | Scroll state, reveal animations, copy-email |
| `sitemap.xml` | Search engine basics |
| `robots.txt` | Search engine basics |

### Blog

The blog section lives in the `blog/` directory:

- **`blog/index.html`** — Blog archive with post listings
- **`blog/welcome-to-the-blog.html`** — Sample first post about Next.js & Node.js full-stack for remote teams

Each blog page includes full front-matter for social preview and structured data.

### Editing

All copy lives in the individual HTML files. Design tokens live at the top of `styles.css`:

```css
--bg: #0a0b0d;
--accent: #d7ff6a;
--maxw: 1180px;
```

Change those five values and the whole site follows the same dark editorial system.

### Publishing

```bash
git add -A
git commit -m "Update portfolio"
git push origin master
```

GitHub Pages rebuilds automatically. Check status with:

```bash
gh api repos/paulobunga/paulobunga.github.io/pages
```

### Rules for this repo

- **Never commit client source code, student or exam data, government logos, or screenshots containing real names.**
- Client systems are described in words only; proof is offered as a reference letter.
- No invented links, metrics or dates.

### Regenerating the social image

`og.html` is a 1200×630 canvas. Screenshot it with headless Chrome:

```bash
chrome --headless --disable-gpu --screenshot=og.png --window-size=1200,630 og.html
```

### Future additions

- More blog posts in the `blog/` directory
- Optional: a headshot, and 1–2 client quotes once reference letters arrive
- Optional: a sanitised public demo of the Next.js/Node.js pattern, using fake data