# Gaia Catalog

Catálogo web de Gaia Joyas: una tienda de joyas artesanales en plata 925, construida con React, TypeScript y Vite.

## Stack

- [React 19](https://react.dev/) + [React Router](https://reactrouter.com/) para el routing
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) como bundler y dev server
- [Tailwind CSS](https://tailwindcss.com/) para estilos
- [Zustand](https://zustand-demo.pmnd.rs/) para el estado del carrito
- [Oxlint](https://oxc.rs) para linting

## Desarrollo

```bash
npm install
npm run dev
```

## Scripts disponibles

- `npm run dev` — levanta el servidor de desarrollo con HMR
- `npm run build` — chequea tipos y genera el build de producción
- `npm run lint` — corre Oxlint sobre el proyecto
- `npm run preview` — sirve localmente el build de producción

## Estructura

- `src/pages` — páginas (Home, Catálogo)
- `src/components` — componentes de UI (Navbar, Footer, ProductGrid, CartDrawer, etc.)
- `src/store` — estado global (carrito) con Zustand
- `src/data` — catálogo de productos
- `src/types` — tipos compartidos

## Expandiendo la configuración de Oxlint

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
