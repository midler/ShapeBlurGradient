// Shape Blur Gradient — a Figma plugin that generates a soft gradient from
// blurred shapes (ellipse, rectangle, triangle) inside the selected object.

const OVERLAY_NAME = "Blur Gradient";
const MIN_SHAPES = 1;
const MAX_SHAPES = 300;
const DEFAULT_BLUR = 150;
const SHAPE_TYPES = ["ELLIPSE", "RECTANGLE", "TRIANGLE"] as const;

interface BlurGradientMessage {
  type: string;
  count: number;
  blur: number;
  opacity: number;
  random: boolean;
}

// HSL -> RGB. h in degrees, s and l in [0, 1].
function hslToRgb(h: number, s: number, l: number): RGB {
  const sector = (h % 360) / 60;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((sector % 2) - 1));
  const m = l - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;
  if (sector < 1) { r = c; g = x; }
  else if (sector < 2) { r = x; g = c; }
  else if (sector < 3) { g = c; b = x; }
  else if (sector < 4) { g = x; b = c; }
  else if (sector < 5) { r = x; b = c; }
  else { r = c; b = x; }

  return { r: r + m, g: g + m, b: b + m };
}

// Evenly spaced hues read better than fully random RGB, which tends to mud.
function getRandomColor(): RGB {
  return hslToRgb(Math.random() * 360, 0.8, 0.6);
}

// The palette spans the whole hue wheel across the requested shape count.
function getPredefinedColor(index: number, total: number): RGB {
  return hslToRgb((index / total) * 360, 0.8, 0.6);
}

// A previous run's overlay for this target: a child named "Blur Gradient"
// inside a frame target, otherwise a sibling of the target above it.
function findExistingOverlay(target: SceneNode): FrameNode | undefined {
  const parent: BaseNode & ChildrenMixin =
    target.type === "FRAME" ? target : target.parent ?? figma.currentPage;
  return parent.children.find(
    (child): child is FrameNode => child.type === "FRAME" && child.name === OVERLAY_NAME
  );
}

if (figma.editorType === "figma") {
  figma.showUI(__html__, { width: 280, height: 312 });

  // Mirror the selection into the panel: it names the target and gates the
  // Create button (plugin precondition: exactly one selected object).
  const postSelection = (): void => {
    const selection = figma.currentPage.selection;
    const single = selection.length === 1;
    figma.ui.postMessage({
      type: "selection-changed",
      selected: selection.length,
      name: single ? selection[0].name : null,
    });
    // Let the panel escalate the replace contract before the user clicks:
    // true only for a single target that already carries an overlay.
    figma.ui.postMessage({
      type: "overlay-exists",
      exists: single ? findExistingOverlay(selection[0]) !== undefined : false,
    });
  };
  figma.on("selectionchange", postSelection);
  postSelection();

  figma.ui.onmessage = (msg: BlurGradientMessage) => {
    if (msg.type !== "create-blur-gradient") return;

    // Never trust the UI: validate and clamp everything here too.
    const count = Math.floor(msg.count);
    if (!Number.isFinite(count) || count < MIN_SHAPES || count > MAX_SHAPES) {
      figma.notify("Number of shapes must be between " + MIN_SHAPES + " and " + MAX_SHAPES);
      return;
    }
    const opacity = Number.isFinite(msg.opacity)
      ? Math.min(1, Math.max(0.01, msg.opacity))
      : 0.7;
    const blur = Number.isFinite(msg.blur) && msg.blur >= 0 ? msg.blur : DEFAULT_BLUR;

    try {
      const selection = figma.currentPage.selection;
      if (selection.length !== 1) {
        figma.notify("Please select exactly one object");
        return;
      }
      const target = selection[0];
      const isFrameTarget = target.type === "FRAME";
      // A selected frame gets the overlay inside, on top of its content;
      // any other object gets a sibling overlay right above it.
      const parent: BaseNode & ChildrenMixin = isFrameTarget
        ? target
        : target.parent ?? figma.currentPage;

      if (parent.type === "INSTANCE" || parent.type === "BOOLEAN_OPERATION") {
        figma.notify("Cannot add layers inside a " + (parent.type === "INSTANCE" ? "instance" : "boolean group"));
        return;
      }

      // A previous run's overlay is removed first, so repeated clicks update
      // the effect in place instead of stacking duplicate frames. Removing it
      // before computing the insert index keeps the z-order stable.
      const previous = findExistingOverlay(target);
      const replaced = previous !== undefined;
      if (previous) previous.remove();

      const frame = figma.createFrame();
      frame.name = OVERLAY_NAME;
      frame.fills = [];
      frame.clipsContent = true;
      frame.resize(target.width, target.height);

      const insertIndex = isFrameTarget
        ? parent.children.length
        : parent.children.indexOf(target) + 1;
      parent.insertChild(insertIndex, frame);

      if (isFrameTarget) {
        // The overlay is a child of the frame: children live in the frame's
        // own coordinate space, which already absorbs the frame's rotation.
        frame.x = 0;
        frame.y = 0;
      } else {
        // The overlay and the target share the same parent, so their
        // relativeTransform values use the same reference frame: copying the
        // target's matrix verbatim lands the overlay exactly on top of it —
        // position, rotation and group nesting included. (Per the Figma docs,
        // children of a GROUP or BOOLEAN_OPERATION are positioned relative to
        // the group's container; both nodes share that container, so this
        // holds there as well.)
        frame.relativeTransform = target.relativeTransform;
      }

      const created: SceneNode[] = [];
      for (let i = 0; i < count; i++) {
        const kind = SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)];
        const size = Math.min(target.width, target.height) * (0.3 + Math.random() * 0.5);

        let shape: SceneNode;
        if (kind === "ELLIPSE") {
          shape = figma.createEllipse();
        } else if (kind === "RECTANGLE") {
          shape = figma.createRectangle();
        } else {
          const polygon = figma.createPolygon();
          polygon.pointCount = 3;
          shape = polygon;
        }

        shape.resize(size, size);
        shape.x = Math.random() * Math.max(0, target.width - size);
        shape.y = Math.random() * Math.max(0, target.height - size);
        shape.fills = [{
          type: "SOLID",
          color: msg.random ? getRandomColor() : getPredefinedColor(i, count),
          opacity: opacity
        }];
        shape.effects = [{
          type: "LAYER_BLUR",
          // blur = 0 means "pick a random radius per shape" (hinted in the UI).
          radius: blur > 0 ? blur : 200 + Math.random() * 200,
          visible: true
        } as BlurEffect];
        frame.appendChild(shape);
        created.push(shape);
      }

      figma.currentPage.selection = created;
      figma.viewport.scrollAndZoomIntoView([frame]);
      // Tell the user when a previous overlay was actually replaced, since
      // its hand edits are gone (Undo brings the old overlay back).
      figma.notify(
        replaced
          ? "Replaced the previous overlay — Undo restores it"
          : count + (count === 1 ? " blur shape created" : " blur shapes created")
      );
    } catch (err) {
      figma.notify("Plugin error: " + (err instanceof Error ? err.message : String(err)));
    }
  };
}
