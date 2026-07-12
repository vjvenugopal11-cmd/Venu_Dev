# Portfolio Website

A single-page, dark-themed developer portfolio with an ambient animated background (mesh blobs + grain + cursor torch), scroll-reveal sections, and a typewriter role line.

## Structure (inferred from CSS — confirm against your actual HTML)

```
index.html
├── nav                    → fixed navbar, logo + nav links, "scrolled" state on scroll
├── .hero                  → full-height intro, hero image, animated headline (.line span), typed role text (#typed)
├── #about (.about-grid)   → photo (.about-img-wrap) + bio text + facts grid
├── #skills (.skills-grid) → 3-column skill cards with chip tags
├── #projects              → list of .project-link rows (file-style label + title + description + chips)
├── #education (.edu-grid) → education card + strengths list
├── .closing                → full-bleed closing banner image + big statement text
└── footer                 → .contact-card with .contact-photo-ring (profile photo), status pill,
                              CTA buttons, .contact-link-grid (email/phone/social), foot-bottom
```

## Tech

- Plain HTML/CSS/JS — no framework, no build step
- Fonts (Google Fonts): `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (mono/labels)
- CSS custom properties in `:root` for colors (`--cyan`, `--amber`, `--bg`, etc.) — change these to re-theme the whole site
- Scroll-based effects (progress bar, reveal-on-scroll, cursor torch, zoom-wrap) need matching JS — not included in the CSS file, write separately if missing

## Responsive breakpoints

| Breakpoint | Changes |
|---|---|
| `max-width: 1024px` | footer photo shrinks, contact ring 76px |
| `max-width: 860px` | nav links hidden, grids collapse to 1 column, contact ring 68px |
| `max-width: 520px` | skills/contact grids to 1 column, contact ring 60px |
| `prefers-reduced-motion: reduce` | all animations/transitions disabled |

## Setup

1. Put `portfolio-style.css` in your project root (or `/css/`) and link it in `<head>`:
   ```html
   <link rel="stylesheet" href="portfolio-style.css">
   ```
2. Make sure your HTML uses the exact class names above (`.hero-img`, `.about-img-wrap img`, `.contact-photo-ring img`, etc.) — the CSS won't apply to mismatched classes.
3. Replace image sources: `.hero-img`, `.about-img-wrap img`, `.closing img`, `.contact-photo-ring img`.
4. If you're using scroll-reveal (`.reveal` → `.reveal.in`) or the scroll progress bar (`.progress`), you need a small JS file (IntersectionObserver + scroll listener) — not included here.

## Customizing colors

Edit the `:root` block at the top of the CSS:
```css
--cyan: #33d9e8;   /* accent 1 */
--amber: #ff9a3c;  /* accent 2 */
--bg: #05070b;      /* page background */
```

## To do / confirm

- [ ] Share the HTML so I can verify class names actually match
- [ ] Confirm whether scroll-reveal JS exists or needs to be written
- [ ] Confirm contact links (email/phone/social) content for `.contact-link-grid`
