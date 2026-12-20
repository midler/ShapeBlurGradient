# Changelog

All notable changes to the Shape Blur Gradient Figma plugin are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 1.2.0

The panel was redesigned into a new visual world ("Specimen Sheet") and hardened through three design-critique passes (Design Health Score 27/40 -> 32/40). The blur-generation machine is unchanged: the overlay is still built only from standard, fully editable Figma objects.

### Added

- **Custom color stops.** New CUSTOM color mode alongside RANDOM and the evenly spaced PALETTE: pick 2-6 stops, and shapes interpolate evenly across them (two stops = a classic from-to gradient). Segmented control RANDOM / PALETTE / CUSTOM; stops are edited in the preview slot with add/remove, honest boundary disabling, and labeled preview chips.
- **Background fill.** The overlay can now carry a base fill under the blurred shapes (NONE / SOLID with a color picker) - the classic mesh-gradient look: solid base + colored blobs. NONE stays the default and reproduces the previous behavior exactly.
- **Settings persistence.** Count, blur, opacity, color mode, custom stops and background are saved via figma.clientStorage on a successful create and restored on startup; legacy saved settings without the new fields keep working.
- **Precise input.** Blur and opacity value displays are inline inputs synced two-way with the sliders (invalid input falls back to the last valid value); ArrowUp/ArrowDown step by 1, Shift+Arrow by 10; Enter submits the create flow.
- **In-panel feedback loop.** After a successful create the status line confirms "Created on <target> - Undo reverts" (or "Replaced on <target> ..."); plugin-side rejections (instances, boolean groups, errors) reach the panel as inline errors instead of vanishing canvas toasts; rejected inline edits flash a warning border; status changes are announced via aria-live.
- **Selection awareness.** The panel watches the Figma selection: the status line shows the target (or asks for one), and the create button gates on a valid selection.
- **Honest previews.** The palette preview spreads hues over the full wheel at any count and captions itself ("All N evenly spaced hues", "8 of N evenly spaced hues", "Illustrative preview" when the count is invalid).
- **DESIGN.md** documenting the Specimen Sheet visual world, and **PRODUCT.md** capturing product truth.

### Changed

- **New visual world.** The panel is a color-aid specimen sheet: two inks (typographic black vs bone paper), poster-grade Anton headline + Archivo variable type embedded as data-URI subsets (~44KB, keeps the offline manifest), a header mark built from the three shape primitives, die-cut controls and swatch rims, a hairline seam above the status zone. No shadows, glows or gradient decoration.
- **Full light/dark theme support.** The panel no longer hardcodes dark colors; themes switch with Figma's injected classes, and standalone rendering matches the in-host render. Plugin window resized 420x380 -> 280x312 so the panel fills it edge to edge.
- **Overlay placement.** The overlay opts out of auto-layout flow (layoutPositioning: ABSOLUTE) so "fill container"/"hug" parents cannot stretch or move it, and follows later frame resizes via SCALE constraints instead of spilling past a smaller frame.
- **Copy.** Toasts are grammatical and actionable ("Can't add layers inside an instance - select the frame above it"); heading uses real h1 semantics; sliders signal adjustability with cursor and visible hover states; min/max range captions sit inside the slider rows.
- **Tooling.** The Impeccable design skill, DESIGN.md sidecar configuration and critique evidence screenshots are committed for reproducibility.

### Fixed

- The blur overlay could end up larger than or misaligned with the selected frame in auto-layout parents or after resizing the frame.
- The palette preview showed near-identical red chips for counts above 8 while claiming to preview the palette.
- An empty count field silently disabled the create button with no explanation; 301 was diagnosed as "not an integer" instead of "out of range".
- Re-running the plugin deleted the previous overlay - including manual edits - without any warning; Ctrl+Z was referenced as hardcoded Ctrl even on macOS.
- Contrast failures in the light theme (button gradient text 1.98:1, collapsing label/hint roles); all shipped pairs are now AA-verified numerically in both themes.