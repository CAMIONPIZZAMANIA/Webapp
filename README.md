# Camion Pizza Mania — Webapp

React 19 + Next.js App Router + TypeScript.

## Requirements

- Node.js 18.18 or later
- pnpm

## Development

```bash
pnpm install
pnpm dev
```

The development server listens on `0.0.0.0:3000`.

## Production

```bash
pnpm build
pnpm start
```

## Project structure

```text
app/
├── globals.css
├── layout.tsx
└── page.tsx
next-env.d.ts
next.config.ts (optional)
tsconfig.json
package.json
```

## Brand assets

The splash screen uses the official assets hosted by the Camion Pizza Mania website:

- Logo: https://camionpizzamania.ch/assets/imgs/logo.png
- Dark background texture: https://camionpizzamania.ch/assets/imgs/style-4-dark.png

These assets are referenced remotely rather than copied into the repository. The browser therefore needs access to the source website to load them.

## Design implementation status

The splash screen and bottom navigation are a first-pass implementation of the Figma mobile design. Calendar, pizza management and settings screens remain to be implemented.
