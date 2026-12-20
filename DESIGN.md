---
name: Shape Blur Gradient
description: A Figma plugin that turns standard blurred shapes into soft, editable gradient overlays.
colors:
  ink-ground: "#161513"
  bone-paper: "#F2EFE7"
  bone-ink: "#F2EFE7"
  letterpress-ink: "#191713"
  raised-well-dark: "#201E19"
  raised-well-light: "#FAF8F1"
  hairline-dark: "#4E4A40"
  hairline-light: "#7A7565"
  quiet-caption-dark: "#B5AFA1"
  quiet-caption-light: "#57523F"
  hover-rim-dark: "#9A948A"
  hover-rim-light: "#7A7565"
  vermilion-error-dark: "#FF8A73"
  vermilion-error-light: "#B3301F"
  amber-change-dark: "#E9A53C"
  amber-change-light: "#7A4E00"
  specimen-red: "#EB4747"
  specimen-blue: "#4789EB"
  specimen-yellow: "#CAEB47"
typography:
  display:
    fontFamily: "Anton, Archivo, 'Segoe UI', system-ui, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "0.015em"
  label:
    fontFamily: "Anton, Archivo, 'Segoe UI', system-ui, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: "14px"
    letterSpacing: "0.05em"
  values:
    fontFamily: "Archivo, 'Segoe UI', system-ui, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: "18px"
  body:
    fontFamily: "Archivo, 'Segoe UI', system-ui, Arial, sans-serif"
    fontSize: "10.8px"
    fontWeight: 500
    lineHeight: "13px"
  fineprint:
    fontFamily: "Archivo, 'Segoe UI', system-ui, Arial, sans-serif"
    fontSize: "9.6px"
    fontWeight: 500
    lineHeight: "13px"
rounded:
  chip: "2px"
  field: "3px"
  press: "3px"
spacing:
  container: "14px 14px 12px"
  group-gap: "8px"
  caption-gap: "3px"
  seam-block: "1px rule + 7px padding"
  button-gap: "6px"
components:
  press-primary:
    backgroundColor: "{colors.letterpress-ink}"
    textColor: "{colors.bone-paper}"
    rounded: "{rounded.press}"
    padding: "9px 0"
    size: "252x32"
  number-input:
    backgroundColor: "transparent"
    textColor: "{colors.letterpress-ink}"
    rounded: "{rounded.field}"
    padding: "4.5px 8px"
    size: "252x26"
  chip-swatch:
    backgroundColor: "runtime hsl(hue, 80%, 60%)"
    rounded: "{rounded.chip}"
    size: "16x16 + 1px ink rim"
---

# Design System: Shape Blur Gradient

## Overview
**Creative North Star: "The Specimen Sheet"**

The panel is the color-exercise card every designer owns: a neutral sheet carrying saturated swatches, every value cataloged like a specimen, everything set in ink. The world replaced the incumbent gray utility panel in a redesign on branch polish/parameter-panel (direction roll seed 828f2e31ce2e7328, mode Operate, assigned direction 3 - the Color-Aid/Albers specimen grammar; six catalog challengers were weighed and declined, each donating a named discipline recorded in .impeccable/surfaces/ui-html.md). The sheet refuses two things by construction: the anonymous neutral-plugin look it replaced, and gradient decoration of any kind - this is the one product that owns gradients, so the chrome stays two-ink print and lets the swatches carry all color.

The world is deliberately decoupled from Figma's injected --figma-color-* values: the panel reads only the figma-light / figma-dark class Figma puts on <html> and renders its own two inks, so a standalone render (no host, no tokens) is pixel-identical to the hosted one. Both themes are authored pairs, every text pair AA-verified numerically (see Colors).

**Key Characteristics:**
- Two inks only - letterpress black and bone paper - plus full-strength specimen swatches borrowed from the product's own output hues.
- Two type voices: Anton poster caps for everything that names (title, labels, CTA), Archivo for everything that counts and explains (values, hints, statuses), embedded as woff2 data URIs (manifest has networkAccess: none).
- Die-cut print language: hard 1px/1.5px ink rims, square chips and thumbs, a drawn checkbox, no shadows, no glows, no gradient chrome.
- One hairline seam divides the setup zone from the output zone; the CTA is the single loudest mass.

## Colors
The sheet carries two inks per theme and reserves vermilion strictly for error. All pairs below were measured in the shipped build (WCAG 2.1, in-page computed styles, both themes): text pairs >= 4.5:1, component rims >= 3:1, with one documented exception (the slider rest-track, matching the incumbent's ~2.1:1 track precedent).

### Neutral
- **Ink ground** (#161513, dark) / **Bone paper** (#F2EFE7, light): the sheet itself. Ink is slightly warm, a deliberate half-step from Figma's neutral chrome so the panel reads as a placed object, not a hole in the host.
- **Bone ink / Letterpress ink** (#F2EFE7 on dark, #191713 on light): all names, values, and rims. 15.88:1 on dark, 15.58:1 on light.
- **Quiet caption** (#B5AFA1 dark / #57523F light): hints, range end-caps, status and fine print. 8.35:1 dark, 6.81:1 light.
- **Raised well** (#201E19 dark / #FAF8F1 light): hover/focus wells only, never a resting fill.
- **Hairline** (#4E4A40 dark / #7A7565 light): the seam and slider rest-track; 2.07:1 dark (track precedent), 4.01:1 light.

### Accent and state
- **Vermilion error** (#FF8A73 dark / #B3301F light): validation and plugin errors only - never decoration. 7.94:1 dark, 5.44:1 light.
- **Amber change** (#E9A53C dark / #7A4E00 light): the escalated replace contract and the rollback flash. 8.61:1 dark, 6.26:1 light.
- **Specimen hues** (#EB4747, #4789EB, #CAEB47 and the runtime hsl(hue, 80%, 60%) chips): content, not chrome - they come from the effect's own palette (docs/example.svg) and only ever appear inside swatch units.

### Named Rules
**The Two-Inks Rule.** If an element is not a specimen swatch, it is ink on paper: no third hue in the chrome, no gray-with-accent scatter.

**The Vermilion Is Held Out Rule.** Vermilion appears exactly where the plugin says no. Anything that is not an error never takes it.

**The Fields-Not-Accents Rule.** The committed ground and the full-ink press are structural fields; color never appears as scattered accent moments.

## Typography
**Display voice - Anton** (embedded, woff2 subset): poster caps for everything that names. Uppercase by text-transform (source strings stay untouched).
**Body voice - Archivo** (embedded, variable wght 100-900 subset): everything that counts and explains, with tabular numerals on values and captions.

### Hierarchy
- **Display / title** - Anton 16px/16px, +0.015em, flush left, one line with the specimen mark at the right end.
- **Labels** - Anton 11px/14px, +0.05em, uppercase, full ink; the caption leads, the hint falls quiet.
- **Values** - Archivo 700 11px (value displays, fixed 34x20 reserved-rim box), Archivo 600 11.4px in the count field.
- **Body / status** - Archivo 500 10.8px/13px; error and warning lines take 600.
- **Fine print** - Archivo 500 9.6px/13px: sized so the replace contract never wraps or truncates (verified in both themes, including the 600-weight escalated line).

**The Two Voices Rule.** Anton names, Archivo counts. No element mixes the voices; no third family enters the sheet.

## Layout
Fixed 280x312 iframe; content column 252px; container padding 14/14/12; 8px flex gap between rows. The vertical budget is invariant - scrollHeight stays 312 and the CTA board spans 259-291 in every reachable state (verified across the full state matrix in headless QA). The status seam (1px rule + 7px padding) is funded by reclaimed pixels above it: title bottom margin 6->2, caption gap 4->3, hint lead 2->0, checkbox lead 2->1. More space sits above the sheet head than below it (2px above the Anton line, seam-separated zones below).

## Elevation & Depth
No shadows, no glows, no gradient chrome - anywhere. Depth is print depth: rims, weight, wells. The one depth move permitted is the press's inner paper keyline on hover (2px inset ring in the ground color); pressed state keeps the incumbent 1px translate.

## Shapes
Die-cut geometry: 2px radii on chips, thumbs, checkbox and value boxes; 3px on fields and the press. Slider thumbs are 14px ink squares with a 2px ground-colored keyline (the die-cut gap), never circles, never shadowed. The checkbox is drawn (appearance: none): a 2px ink rim that fills with ink and stamps a paper check. The specimen mark is the only organic geometry - three crisp shapes (ellipse, rectangle, triangle) in the effect's own hues, outlined by nothing, aria-hidden.

## Components
- **Press (primary button)** - the single loudest mass: full ink board, Anton caps 15px, letter-spacing 0.045em. Hover stamps an inner 2px ground-color keyline; active translates 1px and drops the keyline; disabled stays opacity .5 (honest gating); focus-visible is a 2px ink outline offset 2px.
- **Number input** - transparent paper field, 1.5px ink rim, 26px tall, Archivo 600 tabular value; hover/focus fills the raised well, focus doubles the rim via 1px box-shadow; invalid takes vermilion rim + ring and clears the well.
- **Value display** - 34x20 inline entry with a reserved 1px transparent rim (hover rim -> hairline step, focus rim -> ink + well); a rejected edit flashes the amber rim for ~600ms with no layout movement.
- **Range slider** - 4px track, ink fill on hairline rest, square 14px die-cut thumb, hover scale 1.15 (90ms machine step, never a soft ease); focus rings are ground-gap + ink.
- **Checkbox** - drawn die-cut box as described under Shapes; label in Anton caps.
- **Chip (specimen swatch)** - 16x16 runtime-hue square with 1px full-ink rim, 2px radius; invalid count dims the row to 0.4 opacity behind the "Illustrative preview" caption; the 18px slot is hard-reserved.
- **Status block** - hard-reserved 28px text zone behind the hairline seam with one polite aria-live region; error 600 vermilion, warning 600 amber, fine print 9.6px sized to never truncate.
- **Specimen mark** - the signature: ellipse, rectangle, triangle in the output's hues riding the title line's right end; aria-hidden, decorative, never separated from the title.

## Do's and Don'ts
### Do:
- **Do** keep both themes as authored pairs and re-verify contrast numerically after any color change (current pairs listed in Colors).
- **Do** keep heights invariant: any new element must be funded by reclaiming pixels elsewhere; re-run the 280x312 state matrix after layout edits.
- **Do** set type through the two voices: Anton for names (uppercase via text-transform), Archivo for numbers and prose.
- **Do** extend the state vocabulary through form before hue (weight, rims, wells) so states survive for color-blind users.
- **Do** keep the sheet self-contained: fonts embedded as data URIs, no host token reads, standalone render identical to hosted.

### Don't:
- **Don't** introduce gradient decoration, glass, blur, or glowing edges - the product owns gradients; the chrome is print.
- **Don't** add shadows or colored glows for depth; depth is rims, wells, and weight.
- **Don't** spend vermilion outside error, or amber outside change/rollback.
- **Don't** touch the machine to restyle it: ids, texts, and the create payload stay frozen by the owner (verified byte-identical, md5 4eeb842aa8955c3a2e42330f54ea0258). The script block is no longer hard-frozen: the owner authorizes additive behavioral patches - new behavior added alongside the existing, never restyling or rewriting what is there - and each patch must be verified before it lands by the Node-vm mock regression plus the full 280x312 state matrix in the headless browser.
- **Don't** trust document.fonts.check or width probes alone when embedding fonts - verify glyph coverage in the subset (hmtx/name-table dump); a glyph-less face silently renders fallback text.
