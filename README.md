# Generative Art Doodler

**Live demo: [clowery651-creator.github.io/generative-art-doodler](https://clowery651-creator.github.io/generative-art-doodler/)**

A single-file canvas drawing toy with trail/spray/ribbon brushes, kaleidoscope symmetry, and a slow ambient fade effect. Draw with your mouse or finger — turn up symmetry for kaleidoscope mode.

## Running locally

Open `index.html` directly in a browser. No build step or dependencies.

## Tests

The symmetry rotation math lives in `logic.js` (shared by the browser and Node) so it can be unit tested. Run with Node's built-in test runner — no npm install needed:

```bash
node --test
```
