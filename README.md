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

The application uses the Next.js App Router. The splash screen and navigation are currently implemented in the client-side home page; shared document metadata and viewport settings are defined in the root layout.

## Design implementation status

The current screen is a first-pass implementation of the Figma mobile splash screen and bottom navigation. The original Figma image assets still need to be integrated to match the source design accurately. Calendar, pizza management and settings screens remain to be implemented.
