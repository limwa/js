import { it, describe, expect } from 'vitest';
import { Effect, Stream } from 'effect';
import { SinkBits } from '../src/index.js';

describe('README/Usage', () => {
  it('should have a working example', () => {
    const stream = Stream.make(
      new Uint8Array([64, 108, 105, 109, 119, 97]),
      new Uint8Array([47, 101, 102, 102, 101, 99]),
      new Uint8Array([116, 45, 98, 105, 116, 115]),
    );

    const text = stream.pipe(
      Stream.run(SinkBits.decodeText('utf-8')),
      Effect.runSync,
    );

    expect(text).toEqual('@limwa/effect-bits');
  });
});
