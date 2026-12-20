# Shape Blur Gradient — Figma Plugin

Generate soft, layered gradients out of blurred standard shapes (circles, squares, triangles) placed over any selected object in Figma. Control the number of shapes, blur strength, opacity, and color randomness.

![Example output](docs/example.svg)

## Features
- Generates only standard Figma objects: Ellipse, Rectangle, Polygon (triangle)
- The overlay repeats the target exactly: position, size, rotation, and nesting inside groups are preserved
- Re-running replaces the previous overlay instead of stacking duplicates
- Input is validated on both sides (1–300 shapes)
- All shapes remain fully editable after generation
- No custom paths, blobs, or complex vector contours

## How to Use
1. Select any object: a frame, a shape, an image, or a group.
2. Run the Shape Blur Gradient plugin.
3. Adjust the parameters in the UI:
   - Number of shapes (1–300)
   - Blur amount (0 picks a random radius per shape)
   - Opacity
   - Colors: Random, Palette (evenly spaced hues, previewed in the UI), or Custom (2–6 color stops, previewed in the UI)
   - Background: None (the overlay stays transparent) or Solid (one base fill under the shapes)
4. Click **Create Effect** — an overlay named "Blur Gradient" appears on top of the selection.

Note: the overlay is not created inside instances or boolean groups.

## Installation & Development
1. Install dependencies:
   ```sh
   npm install
   ```
2. For development, use:
   ```sh
   npm run watch
   ```
   or for a one-time build:
   ```sh
   npm run build
   ```
3. Lint the sources (ESLint 9, flat config):
   ```sh
   npm run lint
   ```
4. Load the plugin in Figma via **Plugins > Development > Import plugin from manifest...** and select `manifest.json`.

## Project Structure
- `code.ts` — main logic: validation, overlay placement, shape generation
- `ui.html` — parameter UI with palette preview and input validation
- `manifest.json` — Figma plugin manifest (Figma editor only)
- `eslint.config.mjs` — ESLint 9 flat config
- `docs/example.svg` — illustrative example of the effect
- `package.json`, `tsconfig.json` — build configuration

## Requirements
- Node.js 20+ and npm
- Figma Desktop or Web

## License
[MIT](LICENSE)
