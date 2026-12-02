# Kopi Nook

A responsive café website built with React, TypeScript, and Vite. It features a curated coffee menu, location and reservation sections, an Our Story dialog, and subtle entrance and scroll-reveal animations.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```powershell
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Type-check and create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

## Production build

```powershell
npm run build
npm run preview
```

The generated static site is in `dist/` and can be deployed to Vercel using its Vite framework preset and default build settings.

## Project structure

- `src/` — React application and styles.
- `untitled-assets/` — Images, fonts, and other assets used by the site.
- `index.html` — HTML entry point and page metadata.
- `vite.config.ts` — Vite configuration.
