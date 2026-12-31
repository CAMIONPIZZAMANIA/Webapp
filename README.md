# Camion Pizza Mania — Webapp

React 19 + TypeScript + Vite application.

## Development

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

## Design implementation status

The Figma file contains ten mobile frames (Samsung S23 Ultra, 412 × 917) forming a splash sequence. The first nine frames transition automatically after approximately 0.4 seconds, with the final transition after approximately 0.8 seconds. The final frame displays the bottom navigation for Pizzas, Calendar and Settings.

The React shell implements the mobile viewport, splash timing and navigation state. The exact Figma image assets (background texture, logo and navigation icons) still need to be added under `public/assets/` and wired into `src/App.tsx`. The Figma asset download endpoint was unavailable from this execution environment, so this repository currently uses CSS approximations rather than the source artwork.
