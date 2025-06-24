# Shape Blur Gradient — Figma Plugin

Generate complex gradients using a set of blurred standard shapes (circles, squares, triangles) inside a selected frame in Figma. The plugin allows you to flexibly control the number of shapes, blur strength, opacity, and color randomness.

## Features
- Generates only standard Figma objects: Ellipse, Rectangle, Polygon (triangle)
- Modern UI for adjusting shape count, blur, opacity, and color randomness
- All shapes remain fully editable after generation
- No custom paths, blobs, or complex vector contours

## How to Use
1. Select a frame or object where you want to create the gradient.
2. Run the Shape Blur Gradient plugin.
3. Adjust the parameters in the UI:
   - Number of shapes
   - Blur amount
   - Opacity
   - Random colors (toggle random or palette)
4. Click **Create Effect** — the shapes will appear inside the selected frame.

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
3. Load the plugin in Figma via **Plugins > Development > Import plugin from manifest...** and select `manifest.json`.

## Project Structure
- `code.ts` — main logic for shape generation and Figma API interaction
- `ui.html` — modern UI for parameter control
- `manifest.json` — Figma plugin manifest
- `package.json`, `tsconfig.json` — build configuration

## Requirements
- Node.js and npm
- Figma Desktop or Web

## License
MIT
