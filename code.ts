// Shape Blur Gradient — a Figma plugin that generates a soft gradient from
// blurred shapes (ellipse, rectangle, triangle) inside the selected object.

const OVERLAY_NAME = "Blur Gradient";
const MIN_SHAPES = 1;
const MAX_SHAPES = 300;
const MIN_BLUR = 0;
const MAX_BLUR = 400;
const MIN_OPACITY = 10;
const MAX_OPACITY = 100;
const DEFAULT_COUNT = 5;
const DEFAULT_BLUR = 150;
const DEFAULT_OPACITY = 70; // panel units: percent
const SETTINGS_KEY = "settings";
const SHAPE_TYPES = ["ELLIPSE", "RECTANGLE", "TRIANGLE"] as const;
const COLOR_MODES = ["random", "palette", "custom"];

interface CreateMessage {
  type: "create-blur-gradient";
  count: number;
  blur: number;
  opacity: number;
  random: boolean;
  // Versioned-additive (owner-authorized, see DESIGN.md): mode, when present,
  // decides the coloring; colors carries the CUSTOM stops. Both absent means
  // a legacy panel: the random boolean then decides, exactly as before.
  mode?: "random" | "palette" | "custom";
  colors?: string[];
  // Versioned-additive (owner-authorized): optional background base for the
  // overlay frame, a hex string like the CUSTOM stops. Absent, "none" or
  // anything invalid leaves the overlay transparent, exactly as before.
  bg?: string;
}

// The panel cannot touch clientStorage: it asks on load, the plugin answers.
interface GetSettingsMessage {
  type: "get-settings";
}

type PluginMessage = CreateMessage | GetSettingsMessage;

// Plugin -> panel: the outcome of a create attempt. The panel acknowledges
// both in its status line, so a fire-and-forget send is never silent there.
interface CreatedMessage {
  type: "created";
  target: string;
  replaced: boolean;
  // Additive: true when CUSTOM colors were invalid and the even palette was
  // used instead, so the panel can name the substitution in its status line.
  colorsFallback?: boolean;
}

interface CreateErrorMessage {
  type: "create-error";
  reason: string;
}

// Saved between runs, in the panel's own units (opacity in percent).
// mode/colors are additive and absent in settings saved by older builds;
// random stays as the legacy mirror ("random" on/off) so old records and
// old restores keep working unchanged.
interface StoredSettings {
  count: number;
  blur: number;
  opacity: number;
  random: boolean;
  mode?: "random" | "palette" | "custom";
  colors?: string[];
  // Additive: the background base of the last create, normalized to
  // "#RRGGBB", or absent for NONE (records saved by older builds).
  bg?: string;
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

// CUSTOM stops (additive): hex strings as the panel's stop editor sends
// them, 3 or 6 digits with or without the leading "#", 2-6 entries. The
// list is all-or-nothing: one malformed entry invalidates the whole list,
// and the create falls back to the even palette.
const HEX_COLOR = /^#?(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function normalizeHexColors(colors: unknown): string[] | null {
  if (!Array.isArray(colors) || colors.length < 2 || colors.length > 6) return null;
  const out: string[] = [];
  for (const c of colors) {
    if (typeof c !== "string" || !HEX_COLOR.test(c)) return null;
    const body = c.startsWith("#") ? c.slice(1) : c;
    const full = body.length === 3 ? body[0] + body[0] + body[1] + body[1] + body[2] + body[2] : body;
    out.push("#" + full.toUpperCase());
  }
  return out;
}

// One hex color for the additive background base: the same shape language
// as the stop list, normalized to "#RRGGBB", or null when it is not a
// color. Kept alongside normalizeHexColors so the stop-list path itself is
// untouched.
function normalizeHexColor(color: unknown): string | null {
  if (typeof color !== "string" || !HEX_COLOR.test(color)) return null;
  const body = color.startsWith("#") ? color.slice(1) : color;
  const full =
    body.length === 3
      ? body[0] + body[0] + body[1] + body[1] + body[2] + body[2]
      : body;
  return "#" + full.toUpperCase();
}

function hexToRgb(hex: string): RGB {
  const n = parseInt(hex.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}

// Shapes take colors interpolated evenly across the stop list by shape
// index: i/(count-1) lands exactly on each stop when the counts align and
// lerps between the neighboring stops when they don't. Pure index math, no
// randomness; stops are ordered as displayed.
function stopColor(stops: RGB[], index: number, count: number): RGB {
  if (stops.length === 1 || count <= 1) return stops[0];
  const f = (index / (count - 1)) * (stops.length - 1);
  const a = Math.floor(f);
  const b = Math.min(a + 1, stops.length - 1);
  const t = f - a;
  return {
    r: stops[a].r + (stops[b].r - stops[a].r) * t,
    g: stops[a].g + (stops[b].g - stops[a].g) * t,
    b: stops[a].b + (stops[b].b - stops[a].b) * t,
  };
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

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

// Storage is only ever written here, but a changed schema or a corrupted
// entry must not poison the panel: every field is clamped into range or
// falls back to the shipped default. Missing fields do the same.
function clampSettings(raw: unknown): StoredSettings {
  const s = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const count = s.count;
  const blur = s.blur;
  const opacity = s.opacity;
  const clamped: StoredSettings = {
    count:
      typeof count === "number" && Number.isFinite(count)
        ? Math.round(clamp(count, MIN_SHAPES, MAX_SHAPES))
        : DEFAULT_COUNT,
    blur:
      typeof blur === "number" && Number.isFinite(blur)
        ? Math.round(clamp(blur, MIN_BLUR, MAX_BLUR))
        : DEFAULT_BLUR,
    opacity:
      typeof opacity === "number" && Number.isFinite(opacity)
        ? Math.round(clamp(opacity, MIN_OPACITY, MAX_OPACITY))
        : DEFAULT_OPACITY,
    random: typeof s.random === "boolean" ? s.random : true,
  };
  // Additive fields: kept only when valid, so a record written by an older
  // build (or a corrupted one) restores as plain legacy settings.
  if (typeof s.mode === "string" && COLOR_MODES.indexOf(s.mode) !== -1) {
    clamped.mode = s.mode as StoredSettings["mode"];
  }
  const colors = normalizeHexColors(s.colors);
  if (colors) clamped.colors = colors;
  // bg rides only when it is a real color; "none", missing or corrupt
  // restores as NONE — the overlay then simply stays transparent, the
  // behavior every pre-background record already had.
  if (typeof s.bg === "string" && s.bg !== "none") {
    const bg = normalizeHexColor(s.bg);
    if (bg) clamped.bg = bg;
  }
  return clamped;
}

// Startup restore: the panel asks on load ("get-settings"), storage answers
// with one "settings" message. A getAsync failure leaves the panel on its
// defaults instead of breaking it.
async function sendSavedSettings(): Promise<void> {
  let saved: unknown;
  try {
    saved = await figma.clientStorage.getAsync(SETTINGS_KEY);
  } catch (_err) {
    return; // unreadable storage: keep the current defaults
  }
  figma.ui.postMessage({ type: "settings", settings: clampSettings(saved) });
}

// Persist the parameters of a successful create. Best-effort: a setAsync
// failure is swallowed here so the create flow never notices.
async function persistSettings(settings: StoredSettings): Promise<void> {
  try {
    await figma.clientStorage.setAsync(SETTINGS_KEY, settings);
  } catch (_err) {
    // Storage is a convenience, not a requirement.
  }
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

  figma.ui.onmessage = (msg: PluginMessage) => {
    if (msg.type === "get-settings") {
      void sendSavedSettings();
      return;
    }
    // Backstop: only our own panel sends messages, but a rogue type must
    // never reach the create flow.
    if (msg.type !== "create-blur-gradient") return;

    // Every rejection pairs the canvas toast with a panel message, so the
    // UI can name the failure in its status line too.
    const rejectWith = (reason: string): void => {
      figma.notify(reason);
      const message: CreateErrorMessage = { type: "create-error", reason };
      figma.ui.postMessage(message);
    };

    // Never trust the UI: validate and clamp everything here too.
    const count = Math.floor(msg.count);
    if (!Number.isFinite(count) || count < MIN_SHAPES || count > MAX_SHAPES) {
      rejectWith("Number of shapes must be between " + MIN_SHAPES + " and " + MAX_SHAPES);
      return;
    }
    const opacity = Number.isFinite(msg.opacity)
      ? Math.min(1, Math.max(0.01, msg.opacity))
      : DEFAULT_OPACITY / 100;
    const blur = Number.isFinite(msg.blur) && msg.blur >= 0 ? msg.blur : DEFAULT_BLUR;

    // Coloring mode: the additive field wins; its absence is a legacy panel
    // and the random boolean decides, exactly as before. CUSTOM needs a
    // valid stop list — any defect falls back to the even palette without
    // a fuss, and only the created status names the substitution. Colors
    // are normalized whenever they are valid, whatever the mode, so the
    // user's draft stops survive a create made in another mode.
    const mode =
      msg.mode === "random" || msg.mode === "palette" || msg.mode === "custom"
        ? msg.mode
        : msg.random
        ? "random"
        : "palette";
    const draftStops = normalizeHexColors(msg.colors);
    const stops = mode === "custom" && draftStops ? draftStops.map(hexToRgb) : null;
    const usedMode: "random" | "palette" | "custom" = stops
      ? "custom"
      : mode === "random"
      ? "random"
      : "palette";
    const colorsFallback = mode === "custom" && stops === null;
    // Background base (additive): a valid hex paints one SOLID fill under
    // the shapes; "none", absent or corrupt keeps the fills empty, which is
    // byte-for-byte the pre-background behavior.
    const bgPaint = normalizeHexColor(msg.bg);

    try {
      const selection = figma.currentPage.selection;
      if (selection.length !== 1) {
        rejectWith("Please select exactly one object");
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
        rejectWith(
          parent.type === "INSTANCE"
            ? "Can't add layers inside an instance — select the frame above it"
            : "Can't add layers inside a boolean group — select the group itself"
        );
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
      frame.fills = bgPaint ? [{ type: "SOLID", color: hexToRgb(bgPaint) }] : [];
      frame.clipsContent = true;
      frame.resize(target.width, target.height);

      const insertIndex = isFrameTarget
        ? parent.children.length
        : parent.children.indexOf(target) + 1;
      parent.insertChild(insertIndex, frame);

      // An auto-layout parent repositions and may stretch inserted children
      // ("fill container" stretches the overlay past the target, "hug"
      // reshapes the frame): take the overlay out of the layout flow before
      // placing it, so it lands exactly where geometry says.
      if ("layoutMode" in parent && parent.layoutMode !== "NONE") {
        frame.layoutPositioning = "ABSOLUTE";
      }

      if (isFrameTarget) {
        // The overlay is a child of the frame: children live in the frame's
        // own coordinate space, which already absorbs the frame's rotation.
        frame.x = 0;
        frame.y = 0;
        // Follow the frame if it is resized after generation: SCALE keeps the
        // overlay fitted to the frame's box instead of freezing at MIN/MIN
        // and spilling past a smaller frame.
        frame.constraints = { horizontal: "SCALE", vertical: "SCALE" };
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
          color:
            usedMode === "custom" && stops
              ? stopColor(stops, i, count)
              : usedMode === "random"
              ? getRandomColor()
              : getPredefinedColor(i, count),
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
      // The create succeeded: remember its parameters (panel units) so the
      // next run starts where the user left off. Saved on create only —
      // never on individual input events.
      void persistSettings({
        count,
        blur: Math.round(clamp(blur, MIN_BLUR, MAX_BLUR)),
        opacity: Math.round(clamp(opacity * 100, MIN_OPACITY, MAX_OPACITY)),
        random: msg.random === true,
        mode: usedMode,
        ...(draftStops ? { colors: draftStops } : {}),
        ...(bgPaint ? { bg: bgPaint } : {}),
      });
      // Tell the user when a previous overlay was actually replaced, since
      // its hand edits are gone (Undo brings the old overlay back).
      figma.notify(
        replaced
          ? "Replaced the previous overlay — Undo restores it"
          : count + (count === 1 ? " blur shape created" : " blur shapes created")
      );
      // Panel-side acknowledgment, posted last so it lands after the
      // selection change the create itself triggers.
      const createdMessage: CreatedMessage = {
        type: "created",
        target: target.name,
        replaced,
        ...(colorsFallback ? { colorsFallback: true } : {}),
      };
      figma.ui.postMessage(createdMessage);
    } catch (err) {
      rejectWith("Plugin error: " + (err instanceof Error ? err.message : String(err)));
    }
  };
}
