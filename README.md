# Business Landing Page

A responsive, zero-dependency business landing page built with semantic HTML, modern CSS, and vanilla JavaScript.

## Files

- `index.html` — Page structure and sections (Hero, Metrics, Solutions, How It Works, Testimonials, Pricing, FAQ, Contact, Footer)
- `styles.css` — Design tokens (`:root` custom properties), responsive layout, and component styling
- `script.js` — Mobile navigation drawer, monthly/annual pricing toggle, FAQ accordion, and contact form validation
- `favicon.svg` — Vector brand icon

## Preview Locally

Open `index.html` directly in your browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Quick Customization

1. **Brand Name & Copy**: Update "Meridian", navigation links, and section content in `index.html`.
2. **Colors & Typography**: Adjust the CSS variables at the top of `styles.css` (`--color-primary`, `--color-accent`, `--font-sans`).
3. **Contact Form**: Connect `initContactForm()` in `script.js` to your backend endpoint or form service (such as Formspree).
