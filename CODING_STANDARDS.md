# Coding Standards

These rules are the default engineering contract for every project created from this monorepo.

## Naming Conventions

- Use `PascalCase` for React components, TypeScript classes, Sequelize models, and exported type names.
- Use `camelCase` for variables, functions, object properties, hooks, service methods, and local constants.
- Use `UPPER_SNAKE_CASE` for environment variable names and immutable process-level constants.
- Use `kebab-case` for route paths and feature folder names when a folder contains multiple files.
- Use `*.types.ts` for feature-specific types, `*.service.ts` for service modules, `*.controller.ts` for controllers, and `*.model.ts` for Sequelize models.
- React hooks must start with `use`, for example `useAuthSession`.

## File And Folder Structure

- Keep frontend code inside `apps/frontend/src`.
- Keep backend code inside `apps/backend/src`.
- Keep cross-app contracts inside `packages/shared/src`.
- Do not import backend-only code into frontend code.
- Do not duplicate shared request/response types in apps. Move them to `packages/shared`.
- Keep files focused. If a file mixes routing, business logic, database access, and validation, split it.
- Prefer feature-oriented frontend folders under `pages`, `components`, `hooks`, `services`, and `types`.
- Prefer layer-oriented backend folders: `routes`, `controllers`, `services`, `models`, `middleware`, `config`, `types`.

## TypeScript Rules

- `strict` mode must stay enabled.
- Do not use `any`. Use `unknown`, generics, discriminated unions, or a specific interface.
- Public functions must have explicit return types.
- Prefer `type` imports: `import type { User } from "./user.types";`.
- Avoid non-null assertions (`!`) unless the invariant is proven directly above the line.
- Avoid type assertions (`as`) unless interacting with an external API that cannot be typed safely.
- Model nullable fields explicitly with `null`, not optional properties, when the database can store `NULL`.
- Use shared types for API contracts so frontend and backend cannot drift.

## Error Handling

- Backend controllers must pass unexpected errors to `next(error)`.
- Use typed application errors for expected failures such as validation, authentication, authorization, and not found.
- Never return raw error objects to clients.
- Log server-side details, but return safe client messages.
- Frontend API calls must normalize failures before UI code receives them.
- UI code should display clear user-facing messages, not transport-layer details.

## Standard API Response Format

All JSON APIs should return one of these shared shapes:

```ts
type ApiSuccess<T> = {
  success: true;
  data: T;
  message?: string;
};

type ApiFailure = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};
```

Use HTTP status codes correctly:

- `200` for successful reads and updates.
- `201` for successful creates.
- `204` for successful deletes with no response body.
- `400` for validation errors.
- `401` for missing or invalid authentication.
- `403` for authenticated users without permission.
- `404` for missing resources.
- `409` for conflicts.
- `500` for unexpected server failures.

## Sequelize Model And Migration Conventions

- Every table must have `createdAt` and `updatedAt`.
- Use plural table names, for example `users`, `invoice_items`.
- Use snake_case database columns and camelCase TypeScript model attributes when practical.
- Every schema change must be represented by a migration.
- Never edit an already-applied migration. Create a new migration instead.
- Seeders must be deterministic and safe to run in local development.
- Add indexes for foreign keys and frequently filtered columns.
- Define associations in model initialization code, not inside route handlers or services.
- Keep database access in services or repositories, never directly in controllers.

## Git Commit Conventions

Use Conventional Commits:

- `feat: add invoice creation flow`
- `fix: handle expired auth token`
- `refactor: simplify invoice totals service`
- `test: add invoice controller tests`
- `docs: update setup guide`
- `chore: update dependencies`

Rules:

- Use the imperative mood: `add`, `fix`, `update`, not `added` or `fixed`.
- Keep the subject under 72 characters.
- One commit should represent one logical change.
- Include a body when the reason for the change is not obvious.
