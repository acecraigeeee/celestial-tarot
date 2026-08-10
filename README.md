# Celestial Tarot

A tarot reading site — React + Vite, cosmic aesthetic, working draws.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
```

## Structure

- `src/data/tarot.js` — all 22 Major Arcana (upright + reversed readings), the three spread
  definitions, and the Fisher–Yates shuffle used by every draw.
- `src/components/Starfield.jsx` — canvas star layer: parallax drift, twinkle, shooting stars.
  Pauses on tab hide, honors `prefers-reduced-motion`.
- `src/components/Reading.jsx` — spread picker, question field, shuffle state, interpretation panel.
- `src/components/TarotCard.jsx` — 3D flip card; faces and backs are inline SVG (no image assets).
- `src/components/Reveal.jsx` — IntersectionObserver scroll-in wrapper.
- `src/styles.css` — the whole design system: tokens at `:root`, then sections in page order.

## Adding cards

Push objects onto `DECK` in `src/data/tarot.js` with the same shape (`id`, `name`, `numeral`,
`glyph`, `essence`, `keywords`, `upright`, `reversed`). Nothing else needs to change — the deck
length is read at draw time.

## Adding a spread

Add an entry to `SPREADS` with a `positions` array. The grid lays out automatically; add a
`.spread-grid--<key>` rule in `styles.css` only if you want a custom arrangement.
