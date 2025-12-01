# @limwa/js

A monorepo containing TypeScript libraries and utilities for modern JavaScript development.

[![CI](https://github.com/limwa/js/actions/workflows/ci.yml/badge.svg)](https://github.com/limwa/js/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

This repository houses a collection of high-quality TypeScript libraries designed to enhance JavaScript development workflows. Each package is independently versioned and published, providing focused solutions for specific use cases.

## Prerequisites

- **Node.js**: >=20.19.0
- **pnpm**: 10.20.0 (managed via `packageManager` field)

The repository uses [pnpm](https://pnpm.io/) as the package manager and [Nx](https://nx.dev/) as the build system for managing the monorepo.

## Installation

Install dependencies using pnpm:

```bash
pnpm install
```

## Packages

### [@limwa/effect-bits](./packages/effect-bits)

[![npm version](https://img.shields.io/npm/v/@limwa/effect-bits.svg)](https://www.npmjs.com/package/@limwa/effect-bits)

A utility library for working with [Effect](https://effect.website/), the powerful TypeScript library for building robust and type-safe applications. Provides enhanced Sink utilities for stream processing.

**Features:**

- `SinkBits.collectBytes` - Collect byte streams into a single `Uint8Array`
- `SinkBits.decodeText` - Decode byte streams into text with proper handling of multi-byte characters across chunk boundaries

**Installation:**

```bash
npm install @limwa/effect-bits
# or
yarn add @limwa/effect-bits
# or
pnpm add @limwa/effect-bits
```

**Quick Example:**

```typescript
import { Effect, Stream } from 'effect';
import { SinkBits } from '@limwa/effect-bits';

const stream = Stream.make(
  new Uint8Array([72, 101, 108, 108, 111]),
  new Uint8Array([32, 87, 111, 114, 108, 100]),
);

const text = stream.pipe(
  Stream.run(SinkBits.decodeText('utf-8')),
  Effect.runSync,
);

console.log(text); // "Hello World"
```

## Development

### Project Structure

This monorepo uses Nx for task orchestration and caching. Each package in `packages/` is independently managed with its own:

- `package.json` - Package metadata and dependencies
- `tsconfig.json` - TypeScript configuration
- `vitest.config.ts` - Test configuration
- `README.md` - Package-specific documentation

### Available Commands

```bash
# Show all projects in the workspace
pnpm nx show projects

# Build a specific package
pnpm nx build @limwa/effect-bits

# Run tests for a specific package
pnpm nx test @limwa/effect-bits

# Run tests for all packages
pnpm nx run-many -t test

# Lint a specific package
pnpm nx lint @limwa/effect-bits

# Type check a specific package
pnpm nx typecheck @limwa/effect-bits
```

### Building

Build individual packages or the entire workspace:

```bash
# Build a specific package
pnpm nx build @limwa/effect-bits

# Build all packages
pnpm nx run-many -t build
```

### Testing

Run tests using Vitest:

```bash
# Test a specific package
pnpm nx test @limwa/effect-bits

# Test all packages
pnpm nx run-many -t test

# Test with coverage
pnpm nx test @limwa/effect-bits --coverage
```

### Linting

Lint the codebase using ESLint:

```bash
# Lint a specific package
pnpm nx lint @limwa/effect-bits

# Lint all packages
pnpm nx run-many -t lint
```

### Code Formatting

Format code using Prettier:

```bash
# Format all files
pnpm prettier --write .

# Check formatting
pnpm prettier --check .
```

## Release Process

This repository uses Nx's release management with independent versioning for packages. Releases are automatically created on GitHub when version plans are merged.

**Key features:**

- Conventional commits for automatic changelog generation
- Independent package versioning
- Automated GitHub releases
- Version plans for coordinated releases

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

When contributing:

1. Follow the existing code style (enforced by ESLint and Prettier)
2. Add tests for new features
3. Ensure all tests pass before submitting
4. Use conventional commit messages

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Copyright (c) 2025 André Lima

## Links

- [Effect Documentation](https://effect.website/)
- [Nx Documentation](https://nx.dev/)
- [pnpm Documentation](https://pnpm.io/)
