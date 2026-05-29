# Repository Guidelines

## Project Structure & Module Organization

This repository is a `pnpm` + `Nx` monorepo for small TypeScript packages. Treat it as a miscellaneous package collection, not an Effect-only workspace.

- `packages/` contains publishable libraries. Current example: `packages/effect-bits/`.
- Each package keeps its own `src/`, `tests/`, `package.json`, `README.md`, and TypeScript config.
- Root workspace config lives in `nx.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `eslint.config.js`, and `vitest.workspace.ts`.
- Nix shell files live in `nix/` for reproducible local environments.

Prefer neutral package and folder naming so unrelated utilities can coexist cleanly.

## Build, Test, and Development Commands

- `pnpm install` installs workspace dependencies.
- `pnpm nx show projects` lists workspace projects.
- `pnpm build` builds all packages through Nx.
- `pnpm nx build @limwa/effect-bits` builds one package.
- `pnpm nx test @limwa/effect-bits` runs one package test suite.
- `pnpm nx run-many -t test` runs tests across the workspace.
- `pnpm nx lint @limwa/effect-bits` lints one package.
- `pnpm prettier --check .` checks formatting.
- `pnpm prettier --write .` formats files.

## Coding Style & Naming Conventions

- Language: TypeScript with ESM.
- Formatting: Prettier (`singleQuote: true`).
- Linting: ESLint with Nx flat config and module-boundary enforcement.
- Use 2-space indentation and keep exports explicit.
- Source files use PascalCase for public modules when that is the package pattern (`Stream.ts`, `Sink.ts`); internal helpers stay lowercase in `src/internal/`.
- Keep package names and APIs generic unless they are intentionally domain-specific.

## Testing Guidelines

- Framework: Vitest with `*.spec.ts` files under `tests/`.
- Coverage uses the V8 provider; output goes to `test-output/vitest/coverage`.
- Add or update tests for every public API change and for bug fixes.
- Keep tests close to observable behavior; use package README examples as candidates for coverage where useful.

## Commit & Pull Request Guidelines

- Follow the existing conventional style seen in history: `feat: ...`, `ci: ...`, `release: ...`.
- Keep commits scoped and descriptive. Example: `feat: add byte sink helper`.
- Use Changesets for versioned package changes when appropriate.
- PRs should include a short summary, linked issue if applicable, and notes on affected packages, tests, and release impact.
