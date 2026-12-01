---
name: editorial-commerce-ui
description: Design and build editorial, interactive, commerce-grade interfaces. Use for storefronts, portfolios, landing pages, catalogs, and wireframe-to-UI work.
---

# Editorial Commerce UI

## Process
1. Inspect wireframes and images. Extract grid, hierarchy, rhythm, and tone.
2. Define tokens before components: color, type scale, spacing, motion.
3. Build the functional layer first, then the expressive layer.

## Two Layers
- **Functional** (Bershka, Google Sites): strict grid, image-led catalog, clear navigation, predictable cart and forms.
- **Expressive** (Readymag, Framer, Neocities): oversized type, asymmetry, scroll and hover storytelling, handmade details.

Expression never hurts findability, readability, or checkout.

## Visual Rules
- Derive the palette from the subject, photography, or a physical reference. Check contrast.
- Avoid purple-blue gradients, default glass cards, neon glow, and emoji as icons.
- Use one or two typefaces with real contrast in scale. Check font licenses.

## Motion
- Animate `transform` and `opacity` only. Use `will-change` sparingly.
- Prefer CSS and View Transitions before animation libraries.
- Provide a `prefers-reduced-motion` path.

## Embeds and Secrets
- Use real embeds, lazy loaded, with consent gating for trackers (LGPD).
- Hidden features (key sequences, gestures, hidden routes) stay optional, harmless, and documented.

## Done Checks
- Mobile, tablet, desktop
- Keyboard and screen reader basics, WCAG 2.2 AA
- No layout shift, responsive images, smooth scrolling on mid-range phones
- Empty, loading, and error states
