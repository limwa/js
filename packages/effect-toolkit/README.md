# `@limwa/effect-toolkit`

This is a library composed of utilities for working with [effect](https://github.com/effect-ts/effect).

## Installation

### NPM

```bash
npm install @limwa/effect-toolkit
```

### Yarn

```bash
yarn add @limwa/effect-toolkit
```

### pnpm

```bash
pnpm add @limwa/effect-toolkit
```

## Usage

```ts
import { Effect, Stream } from 'effect';
import { SinkToolkit } from '@limwa/effect-toolkit';

const stream = Stream.make(
    new Uint8Array([64, 108, 105, 109, 119, 97]),
    new Uint8Array([47, 101, 102, 102, 101, 99]),
    new Uint8Array([116, 45, 116, 111, 111, 108]),
    new Uint8Array([107, 105, 116]),
);

const text = stream.pipe(
    Stream.run(SinkToolkit.decodeText('utf-8')),
    Effect.runSync
);
```
