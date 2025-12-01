import { pipe, Chunk, Sink, Effect } from 'effect';
import { TextDecoder } from 'node:util';

const emptyBuffer = new Uint8Array();

// From https://github.com/Effect-TS/effect/blob/0800e15c041eb79e864f9dce6f38dc50cd066f0a/packages/platform/src/internal/commandExecutor.ts#L62-L71
export const collectBytes: Sink.Sink<Uint8Array, Uint8Array> =
  Sink.foldLeftChunks(emptyBuffer, (bytes, chunk: Chunk.Chunk<Uint8Array>) =>
    Chunk.reduce(chunk, bytes, (acc, curr) => {
      const newArray = new Uint8Array(acc.length + curr.length);
      newArray.set(acc);
      newArray.set(curr, acc.length);
      return newArray;
    }),
  );

export function decodeText(
  ...args: ConstructorParameters<typeof TextDecoder>
): Sink.Sink<string, Uint8Array> {
  return Sink.unwrap(
    Effect.sync(() => {
      const decoder = new TextDecoder(...args);

      return pipe(
        Sink.foldLeftChunks(
          Chunk.empty<string>(),
          (partials, chunk: Chunk.Chunk<Uint8Array>) =>
            Chunk.reduce(chunk, partials, (acc, curr) => {
              const partial = decoder.decode(curr, { stream: true });
              return Chunk.append(acc, partial);
            }),
        ),
        // According to the spec, the text decoder should be called with
        // `stream` set to `false` for the last chunk.
        Sink.map((partials) =>
          Chunk.append(
            partials,
            decoder.decode(emptyBuffer, { stream: false }),
          ),
        ),
        Sink.map(Chunk.join('')),
      );
    }),
  );
}
