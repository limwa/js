import { it, describe, expect } from 'vitest';
import { Effect, Stream } from 'effect';
import { SinkToolkit } from './index.js';

describe('README/Usage', () => {
  it('should have a working example', () => {
    const stream = Stream.make(
      new Uint8Array([64, 108, 105, 109, 119, 97]),
      new Uint8Array([47, 101, 102, 102, 101, 99]),
      new Uint8Array([116, 45, 116, 111, 111, 108]),
      new Uint8Array([107, 105, 116]),
    );

    const text = stream.pipe(
      Stream.run(SinkToolkit.decodeText('utf-8')),
      Effect.runSync,
    );

    expect(text).toEqual('@limwa/effect-toolkit');
  });
});
