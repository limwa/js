import { Sink } from 'effect';
import * as internal from './internal/sink.js';

export const collectBytes: Sink.Sink<Uint8Array, Uint8Array> =
  internal.collectBytes;

export const decodeText: (
  ...args: ConstructorParameters<typeof TextDecoder>
) => Sink.Sink<string, Uint8Array> = internal.decodeText;
