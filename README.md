# paulobunga.github.io

Personal portfolio for **Paul Obunga** — fullstack software developer, Kampala, Uganda.

Live at **https://paulobunga.github.io**

## Stack

Plain HTML, CSS and a little JavaScript. No build step, no dependencies, no framework. GitHub Pages serves the repository root directly, so every push to `master` is live in about a minute.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole site: hero, work, stack, about, contact |
| `styles.css` | Design system (colours, type, layout, motion) |
| `main.js` | Scroll state, reveal animations, copy-email |
| `og.html` | 1200×630 social preview source, rendered to `og.png` |
| `signature.png` | Handwritten signature mark (transparent), header and footer |
| `404.html` | Custom not-found page |
| `favicon.svg` | Monogram icon |
| `robots.txt`, `sitemap.xml` | Search engine basics |

## Editing

All copy lives in `index.html`. Design tokens live at the top of `styles.css`:

```css
--bg: #0a0b0d;
--accent: #d7ff6a;
--maxw: 1180px;
```

Change those five values and the whole site follows.

## Publishing

```bash
git add -A
git commit -m "Update portfolio"
git push origin master
```

GitHub Pages rebuilds automatically. Check status with:

```bash
gh api repos/paulobunga/paulobunga.github.io/pages
```

## Rules for this repo

- **Never commit client source code, student or exam data, government logos, or screenshots containing real names.**
- Client systems are described in words only; proof is offered as a reference letter.
- No invented links, metrics or dates.

## Regenerating the social image

`og.html` is a 1200×630 canvas. Screenshot it with headless Chrome:

```bash
chrome --headless --disable-gpu --screenshot=og.png --window-size=1200,630 og.html
```

## Future additions

- Optional: a headshot, and 1–2 client quotes once reference letters arrive
- Optional: a sanitised public demo of the offline-first pattern, using fake data
