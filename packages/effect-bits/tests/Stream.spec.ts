import { should, describe, expect, it } from 'vitest';
import * as StreamBits from '../src/Stream.js';
import {
  Effect,
  Schedule,
  Stream,
  TestClock,
  TestContext,
  Fiber,
  String,
} from 'effect';

const assets = {
  // The sequence "ABCDE"
  makeAsciiStream: () => Stream.make(new Uint8Array([65, 66, 67, 68, 69])),
  // The sequence "ABCDEF", but split into three chunks
  makeMultiAsciiStream: () =>
    Stream.make(
      new Uint8Array([65, 66]),
      new Uint8Array([67, 68, 69]),
      new Uint8Array([70]),
    ),
  // The sequence "André". "é" is encoded as two bytes.
  makeUtf8Stream: () =>
    Stream.make(new Uint8Array([65, 110, 100, 114, 195, 169])),
  // The sequence "André", but split into five chunks (one for each letter).
  makeMultiUtf8Stream: () =>
    Stream.make(
      new Uint8Array([65]),
      new Uint8Array([110]),
      new Uint8Array([100]),
      new Uint8Array([114]),
      new Uint8Array([195, 169]),
    ),
  // The sequence "André", but the bytes from "é" are split into two chunks.
  makeSplitUtf8Stream: () =>
    Stream.make(
      new Uint8Array([65, 110]),
      new Uint8Array([100]),
      new Uint8Array([114, 195]),
      new Uint8Array([169]),
    ),
  makeInterleavedAsciiStreams: () => ({
    stream1: Stream.schedule(
      assets.makeMultiAsciiStream(),
      Schedule.fromDelay('100 millis').pipe(
        Schedule.andThen(Schedule.fixed('100 millis')),
      ),
    ),
    stream2: Stream.schedule(
      assets.makeMultiAsciiStream(),
      Schedule.fromDelay('50 millis').pipe(
        Schedule.andThen(Schedule.fixed('100 millis')),
      ),
    ),
    stream3: Stream.schedule(
      assets.makeMultiAsciiStream(),
      Schedule.fromDelay('150 millis').pipe(
        Schedule.andThen(Schedule.fixed('100 millis')),
      ),
    ),
  }),
  makeInterleavedUtf8Streams: () => ({
    stream1: Stream.schedule(
      assets.makeMultiUtf8Stream(),
      Schedule.fromDelay('100 millis').pipe(
        Schedule.andThen(Schedule.fixed('100 millis')),
      ),
    ),
    stream2: Stream.schedule(
      assets.makeSplitUtf8Stream(),
      Schedule.fromDelay('50 millis').pipe(
        Schedule.andThen(Schedule.fixed('100 millis')),
      ),
    ),
    stream3: Stream.schedule(
      assets.makeMultiUtf8Stream(),
      Schedule.fromDelay('150 millis').pipe(
        Schedule.andThen(Schedule.fixed('100 millis')),
      ),
    ),
  }),
};

const encodings = {
  ascii: 'ascii',
  utf8: 'utf-8',
};

describe('exports', () => {
  it('should have an export in the package manifest', () => {
    should().not.throw(() => import.meta.resolve('@limwa/effect-bits/Stream'));
  });
});

describe('decodeText', () => {
  it('should decode an ASCII stream with a single chunk', () => {
    const stream = assets.makeAsciiStream();
    const decoder = StreamBits.decodeText(encodings.ascii);

    const text = Effect.runSync(
      stream.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    expect(text).toEqual('ABCDE');
  });

  it('should decode an ASCII stream with multiple chunks', () => {
    const stream = assets.makeMultiAsciiStream();
    const decoder = StreamBits.decodeText(encodings.ascii);

    const text = Effect.runSync(
      stream.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    expect(text).toEqual('ABCDEF');
  });

  it('should decode an UTF-8 stream with a single chunk', () => {
    const stream = assets.makeUtf8Stream();
    const decoder = StreamBits.decodeText(encodings.utf8);

    const text = Effect.runSync(
      stream.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    expect(text).toEqual('André');
  });

  it('should decode an UTF-8 stream with multiple chunks', () => {
    const stream = assets.makeMultiUtf8Stream();
    const decoder = StreamBits.decodeText(encodings.utf8);

    const text = Effect.runSync(
      stream.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    expect(text).toEqual('André');
  });

  it('should decode an UTF-8 stream with bytes split across chunks', () => {
    const stream = assets.makeSplitUtf8Stream();
    const decoder = StreamBits.decodeText(encodings.utf8);

    const text = Effect.runSync(
      stream.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    expect(text).toEqual('André');
  });

  it('should decode multiple ASCII streams in sequence', () => {
    const decoder = StreamBits.decodeText(encodings.ascii);

    const stream1 = assets.makeAsciiStream();
    const text1 = Effect.runSync(
      stream1.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    const stream2 = assets.makeMultiAsciiStream();
    const text2 = Effect.runSync(
      stream2.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    const stream3 = assets.makeAsciiStream();
    const text3 = Effect.runSync(
      stream3.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    expect(text1).toEqual('ABCDE');
    expect(text2).toEqual('ABCDEF');
    expect(text3).toEqual('ABCDE');
  });

  it('should decode multiple UTF-8 streams in sequence', () => {
    const decoder = StreamBits.decodeText(encodings.utf8);

    const stream1 = assets.makeUtf8Stream();
    const text1 = Effect.runSync(
      stream1.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    const stream2 = assets.makeMultiUtf8Stream();
    const text2 = Effect.runSync(
      stream2.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    const stream3 = assets.makeSplitUtf8Stream();
    const text3 = Effect.runSync(
      stream3.pipe(decoder, Stream.runFold(String.empty, String.concat)),
    );

    expect(text1).toEqual('André');
    expect(text2).toEqual('André');
    expect(text3).toEqual('André');
  });

  it('should decode multiple ASCII streams concurrently', async () => {
    const decoder = StreamBits.decodeText(encodings.ascii);

    const { stream1, stream2, stream3 } = assets.makeInterleavedAsciiStreams();

    const [text1, text2, text3] = await Effect.runPromise(
      Effect.gen(function* () {
        const fiber = yield* Effect.fork(
          Effect.all(
            [
              stream1.pipe(
                decoder,
                Stream.runFold(String.empty, String.concat),
              ),
              stream2.pipe(
                decoder,
                Stream.runFold(String.empty, String.concat),
              ),
              stream3.pipe(
                decoder,
                Stream.runFold(String.empty, String.concat),
              ),
            ],
            {
              concurrency: 'unbounded',
            },
          ),
        );

        yield* TestClock.adjust('1 second');

        return yield* Fiber.join(fiber);
      }).pipe(Effect.provide(TestContext.TestContext)),
    );

    expect(text1).toEqual('ABCDEF');
    expect(text2).toEqual('ABCDEF');
    expect(text3).toEqual('ABCDEF');
  });

  it('should decode multiple UTF-8 streams concurrently', async () => {
    const decoder = StreamBits.decodeText(encodings.utf8);
    const { stream1, stream2, stream3 } = assets.makeInterleavedUtf8Streams();

    const [text1, text2, text3] = await Effect.runPromise(
      Effect.gen(function* () {
        const fiber = yield* Effect.fork(
          Effect.all(
            [
              stream1.pipe(
                decoder,
                Stream.runFold(String.empty, String.concat),
              ),
              stream2.pipe(
                decoder,
                Stream.runFold(String.empty, String.concat),
              ),
              stream3.pipe(
                decoder,
                Stream.runFold(String.empty, String.concat),
              ),
            ],
            {
              concurrency: 'unbounded',
            },
          ),
        );

        yield* TestClock.adjust('1 second');

        return yield* Fiber.join(fiber);
      }).pipe(Effect.provide(TestContext.TestContext)),
    );

    expect(text1).toEqual('André');
    expect(text2).toEqual('André');
    expect(text3).toEqual('André');
  });
});
