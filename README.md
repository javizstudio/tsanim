# tsanim

**Create math and technical explainer videos in TypeScript.**

tsanim is a Manim-style animation library for the browser and Node.js. Describe scenes with typed TypeScript, preview them live, and render them to MP4 or PNG.

[Documentation](https://javizstudio.github.io/tsanim/) ·
[Playground](https://javizstudio.github.io/tsanim/playground.html) ·
[Tutorial](TUTORIAL.md) ·
[Examples](examples) ·

![tsanim demo](docs/media/cube-story.gif)

## Why tsanim?

- **Typed scene API** — Build animations with TypeScript and editor autocomplete.
- **2D and 3D** — Shapes, text, LaTeX, graphs, cameras, surfaces, and solids.
- **Live preview** — Scrub, pause, and inspect scenes in the browser.
- **Video export** — Render MP4s or still frames from the command line.
- **Narration and scripts** — Synchronize spoken words or use the plain-text scene language.
- **Reusable plugins** — Chess, algorithms, data structures, physics, maps, Hanzi, and more.

## Installation

```bash
npm install @javizstudio/tsanim three@0.170.0
```

MathJax is optional and is only required when using LaTeX:

```bash
npm install mathjax-full
```

## Quick start

Create a scene:

```ts
// src/scene.ts
import { defscene, play, create, write, circle, tex } from "@javizstudio/tsanim";

defscene(
  "hello",
  play(
    create("circle", circle({ radius: 1.5, color: "#58c4dd" })),
    write("formula", tex("e^{i\\pi}+1=0", { fontSize: 72 })),
  ),
);
```

Preview it in the browser:

```ts
// src/main.ts
import "./scene";
import { init } from "@javizstudio/tsanim/browser";

init();
```

```bash
npx vite
```

Render it from the command line:

```bash
npx tsanim render src/scene.ts -ql
```

The default output is `media/hello.mp4`.

## Core concepts

### Scenes

A scene is a sequence of animation steps. `defscene` registers it, while `play` combines animations that run together.

```ts
import { defscene, play, create, shift, circle } from "@javizstudio/tsanim";

defscene(
  "moving-circle",
  play(create("c", circle({ color: "blue" }))),
  play(shift("c", [3, 0])),
);
```

### Shapes and layout

Create circles, squares, triangles, arrows, axes, text, code, and LaTeX. Arrange objects with `group`, `arrange`, `nextTo`, `toEdge`, and `surroundingRect`.

```ts
import {
  defscene,
  play,
  create,
  arrange,
  circle,
  square,
  triangle,
} from "@javizstudio/tsanim";

const shapes = arrange(
  [
    circle({ color: "red", fillOpacity: 0.5 }),
    square({ color: "blue", fillOpacity: 0.5 }),
    triangle({ color: "yellow", fillOpacity: 0.5 }),
  ],
  "right",
  { buff: 0.8 },
);

defscene("layout", play(create("shapes", shapes)));
```

### Animation timing

Pass a timing object to `play` to control duration and easing.

```ts
play({ runTime: 2, rate: "linear" }, shift("c", [3, 0]));
```

Available rates include `smooth`, `linear`, `ease-in`, `ease-out`, `there-and-back`, and `wiggle`.

### 2D and 3D

Use `setCamera`, `orbitCamera`, `surface`, `sphere`, `torus`, and `cube` for three-dimensional scenes.

```ts
import {
  defscene,
  play,
  create,
  setCamera,
  surface,
  deg,
} from "@javizstudio/tsanim";

defscene(
  "surface",
  setCamera({ phi: deg(65), theta: deg(-60), projection: "persp" }),
  play(
    create(
      "surface",
      surface(
        (u, v) => [u, v, Math.sin(u) * Math.cos(v)],
        { u: [-3, 3], v: [-3, 3], color: "teal" },
      ),
    ),
  ),
);
```

## Command-line rendering

```bash
npx tsanim render src/scene.ts -ql
npx tsanim render src/scene.ts -qh
npx tsanim render src/scene.ts -s
npx tsanim render src/scene.ts --section proof
```

| Option | Description |
| --- | --- |
| `-ql` | Fast 480p render |
| `-qh` | 1080p, 60 fps render |
| `-s` | Save the final frame as PNG |
| `--section <name>` | Render one named section |

Run `npx tsanim --help` for the full command reference.

## Browser playground

The playground can browse, edit, and run the bundled examples:

```bash
npm run dev
```

Open `http://localhost:5173/playground.html`.

The repository includes approximately 120 scenes in [examples](examples), including:

- [Course lessons](examples/course) — a 12-part introduction to tsanim
- [3D showcase](examples/showcase-3d.js) — surfaces, particles, DNA, and solar systems
- [Script examples](examples/scripts) — plain-text scene scripts
- [Plugin examples](examples) — chess, algorithms, maps, physics, and data structures

## Plugins

Plugins are available from `@javizstudio/tsanim/plugins/*`:

```ts
import * as chess from "@javizstudio/tsanim/plugins/chess";
import * as physics from "@javizstudio/tsanim/plugins/physics";
```

Available plugins include chess, algorithms, data structures, physics, geography, Hanzi, cloud, and IDE helpers.

## Testing

The core animation engine can be tested without a browser:

```ts
import assert from "node:assert";
import {
  scene,
  play,
  create,
  shift,
  circle,
  stateAt,
} from "@javizstudio/tsanim";

const s = scene(
  play(create("c", circle())),
  play(shift("c", [2, 0])),
);

assert.equal(s.duration, 2);
assert.deepEqual(stateAt(s, 2).mobs.c.pos, [2, 0, 0]);
```

## Learn more

- [Tutorial: zero to hero](TUTORIAL.md)
- [Documentation site](https://javizstudio.github.io/tsanim/)
- [Interactive playground](https://javizstudio.github.io/tsanim/playground.html)
- [Source examples](examples)

## License

MIT. See [LICENSE](LICENSE) for details.

[![Support tsanim on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/javizstudio)
