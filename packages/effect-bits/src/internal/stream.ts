import { Effect, Stream, pipe } from 'effect';
import { dual } from 'effect/Function';
import { hasProperty } from 'effect/Predicate';

// From https://github.com/Effect-TS/effect/blob/0800e15c041eb79e864f9dce6f38dc50cd066f0a/packages/effect/src/internal/stream.ts#L89-L91
export const isStream = (
  u: unknown,
): u is Stream.Stream<unknown, unknown, unknown> =>
  hasProperty(u, Stream.StreamTypeId) || Effect.isEffect(u);

export const decodeText = dual<
  (
    ...opts: ConstructorParameters<typeof TextDecoder>
  ) => <E, R>(
    self: Stream.Stream<Uint8Array, E, R>,
  ) => Stream.Stream<string, E, R>,
  <E, R>(
    self: Stream.Stream<Uint8Array, E, R>,
    ...opts: ConstructorParameters<typeof TextDecoder>
  ) => Stream.Stream<string, E, R>
>(
  (args) => isStream(args[0]),
  (self, ...opts) => {
    const decoder = new TextDecoder(...opts);
    return pipe(
      self,
      Stream.map((buffer) => decoder.decode(buffer, { stream: true })),
      Stream.concat(
        Stream.sync(() => decoder.decode(new Uint8Array(), { stream: false })),
      ),
    );
  },
);
