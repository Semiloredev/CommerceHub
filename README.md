# CommerceHub — E-Commerce Admin & Analytics Dashboard

CommerceHub is a responsive frontend prototype for an e-commerce administration workspace. It includes dashboard summaries, product catalog management, inventory updates, order management, customer records, basic analytics, CSV exports, and local store preferences.

> **Prototype and data notice:** This project does not include a production backend, shared database, payment processing, or real authentication. Records are sample data and editable records are stored in the current browser's `localStorage`. Data does not sync between browsers or devices. Do not enter real customer, payment, or confidential business information. Dashboard sales charts and some summary figures are illustrative sample data.

## Technology

- React 19 and React DOM
- TypeScript with strict checking
- Vite and the React Compiler plugin
- React Router 7 for client-side navigation
- TanStack Query v5 provider foundation
- Tailwind CSS v4
- Base UI primitives and shadcn/ui configuration
- Lucide React icons and Recharts
- `react-error-boundary` for application-level fallback UI
- `@unhead/react` for document metadata
- Vitest, Testing Library, and MSW v2 testing infrastructure

**Implementation notes:** Product catalog data is managed through TanStack Query and persisted in the current browser's local storage using a local mock repository. The application includes role-based navigation views (Administrator, Manager, Staff), typed MSW v2 API handlers used by integration tests, and a shared Base UI button primitive. The sample API is intentionally local: it is not a production backend, and role selection is a demonstration UI rather than server-enforced authorization. Inventory, order, customer, and settings records remain browser-local prototype data.

## Requirements

- Node.js 20.19+ or 22.12+ recommended
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality scripts

```bash
npm run lint
npm run test:run
npm run build
npm run preview
```

`npm run build` runs TypeScript project checks before creating the production bundle.

## Main areas

- `src/App.tsx` — dashboard shell, navigation, dashboard view, and product view
- `src/ManagementPages.tsx` — inventory, orders, customers, analytics, and settings
- `src/lib/navigation.ts` — typed page-to-path mapping
- `src/components/ui/` — shared Base UI wrapper primitives
- `src/mocks/` — MSW v2 API handlers and test server; handler integration tests
- `src/test/` — shared test setup
- `vite.config.ts` — Vite, React Compiler, Tailwind, and Vitest configuration

## Data and security limitations

This is a frontend demonstration only. `localStorage` is not a secure database and must not be used for sensitive information. There is no server-side validation, authorization, authentication, or multi-user synchronization. The app should be connected to a secured backend before being used for real commerce operations.

## Deployment

For Vercel or another static host:

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

The included `vercel.json` configures an SPA fallback for client-side routes. Verify all nested routes on the deployed URL before submission.

## Architecture and security

- **Server-state boundary:** the Products view uses TanStack Query (`['products']`) to load and cache catalog records; edits update the query cache and persist to local storage.
- **Client state:** page navigation is handled by React Router; transient form and search state is kept close to the components that use it. The role selector demonstrates view-level navigation permissions only.
- **Mock API:** MSW v2 intercepts `/api/products` and `/api/orders` in the Vitest environment. This demonstrates API contract testing without implying a deployed backend.
- **Resilience and metadata:** the root application uses `react-error-boundary`; `@unhead/react` updates page titles and descriptions.

## Before assessment submission

1. Run `npm install` from the project root.
2. Run `npm run lint`, `npm run test:run`, and `npm run build`.
3. Manually test product, inventory, order, customer, and settings workflows.
4. Test direct navigation and refresh on each route, plus mobile layout and keyboard focus.
5. Keep the repository private if required and invite the course collaborator specified in the assignment.
6. Include the live deployment URL and any required screenshots/demo evidence in the submission.
