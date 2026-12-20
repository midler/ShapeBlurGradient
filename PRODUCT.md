# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary user: a designer working in Figma who needs a soft, layered gradient background (covers, hero blocks, illustrations) in seconds, and who expects to keep hand-editing the result afterwards. Confirmed with the owner.

## Product Purpose

A Figma plugin that generates a gradient effect out of blurred standard shapes (ellipses, rectangles, triangles) placed over the selected object. It exists to make expressive, organic gradients fast without leaving Figma, and without custom vector junk that cannot be edited later. Success: used by Figma Community designers; the plugin is intended for Figma Community distribution (owner confirmed).

## Positioning

Everything it produces stays native and fully editable: only standard Figma objects (Ellipse, Rectangle, Polygon triangle), no custom paths, blobs, or complex vector contours. The overlay exactly repeats the target: position, size, rotation, and nesting inside groups are preserved. Re-running replaces the previous overlay in place instead of stacking duplicates. Works fully offline (manifest networkAccess: none).

## Operating Context

Runs inside Figma Desktop or Web on the current selection (frame, shape, image, or group). Distributed through Figma Community (listing assets in docs/: cover 1920x1080, icons). Parameters are tuned in the plugin panel, then applied with one button.

## Capabilities and Constraints

- 1-300 shapes per overlay; blur amount 0-400 (0 = a random radius per shape); opacity 10-100%.
- Random colors (HSL, s 0.8 / l 0.6), an evenly spaced hue palette, or 2-6 custom color stops (interpolated evenly across the shapes) previewed in the UI.
- The overlay is a frame named "Blur Gradient" placed inside a selected frame, or as a sibling above any other node.
- Cannot insert inside instances or boolean groups.
- Editor: Figma only (editorType figma, documentAccess dynamic-page). No network access.
- Input is validated on both the UI and the plugin side.

## Brand Commitments

Name: "Shape Blur Gradient". README voice: concise, plain English. No other binding identity constraints (owner: nothing further to preserve).

## Evidence on Hand

- docs/example.svg - illustrative rendering of the effect
- docs/cover-1920x1080.png, docs/cover.svg, docs/icon.svg, docs/icon-128.png - Community listing assets
- README.md - features, usage, and development workflow (npm run build / watch / lint)

## Product Principles

- Native and editable beats clever: if it cannot be edited as a normal Figma object, it does not ship.
- Predictable geometry: the effect lands exactly on the target and updates in place.
- Offline simplicity: no network, no runtime dependencies, one panel of controls.
