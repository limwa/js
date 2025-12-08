---
'@limwa/effect-bits': minor
---

Added a new module for `Stream` utilities, called StreamBits.

Includes a streaming version of `SinkBits.decodeText`, which can decode large streams of text with a small memory footprint.
Furthermore, includes a `isStream` function, which can determine if a value is an `effect` stream.
