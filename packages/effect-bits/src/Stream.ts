import type { Stream } from 'effect';
import * as internal from './internal/stream.js';

export const isStream: (
  u: unknown,
) => u is Stream.Stream<unknown, unknown, unknown> = internal.isStream;

export const decodeText: {
  (
    ...opts: ConstructorParameters<typeof TextDecoder>
  ): <E, R>(
    self: Stream.Stream<Uint8Array, E, R>,
  ) => Stream.Stream<string, E, R>;
  <E, R>(
    self: Stream.Stream<Uint8Array, E, R>,
    ...opts: ConstructorParameters<typeof TextDecoder>
  ): Stream.Stream<string, E, R>;
} = internal.decodeText;
