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
  segmented-mode:
    backgroundColor: "transparent; checked segment {colors.letterpress-ink}"
    textColor: "{colors.letterpress-ink}; checked segment {colors.bone-paper}"
    rounded: "{rounded.chip}"
    size: "3 segments in the checkbox's 16px row slot"
  background-control:
    backgroundColor: "transparent; checked segment {colors.letterpress-ink}; swatch user hex (native color input)"
    textColor: "{colors.letterpress-ink}; checked segment {colors.bone-paper}"
    rounded: "{rounded.chip}"
    size: "2 segments at the track's 16px row height; swatch 16x16 + 1px ink rim"
  stop-swatch:
    backgroundColor: "user hex (native color input)"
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
- Die-cut print language: hard 1px/1.5px ink rims, square chips, thumbs and mode segments, no shadows, no glows, no gradient chrome.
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
Fixed 280x312 iframe; content column 252px; container padding 14/14/12; 8px flex gap between rows. The vertical budget is invariant - scrollHeight stays 312 and the CTA board spans 259-291 in every reachable state (verified across the full state matrix in headless QA). The status seam (1px rule + 7px padding) is funded by reclaimed pixels above it: title bottom margin 6->2, caption gap 4->3, hint lead 2->0, checkbox lead 2->1. More space sits above the sheet head than below it (2px above the Anton line, seam-separated zones below). The background pass (owner request "Давай ещё выбор фона добавим") added a fourth parameter row to the same exact budget by the same class of moves: the count row left its caption-over-control stack for the slider rows' inline arrangement (caption left, boxed field parked at the row's right end), the blur hint "0 = a random radius for each shape." folded into the blur label's title tooltip, and the preview slot grew 18->20px to balance the books. Parameter rows now read 26/20/20/20, the background row riding the slider rows' 20px.

## Elevation & Depth
No shadows, no glows, no gradient chrome - anywhere. Depth is print depth: rims, weight, wells. The one depth move permitted is the press's inner paper keyline on hover (2px inset ring in the ground color); pressed state keeps the incumbent 1px translate.

## Shapes
Die-cut geometry: 2px radii on chips, thumbs, mode segments and value boxes; 3px on fields and the press. Slider thumbs are 14px ink squares with a 2px ground-colored keyline (the die-cut gap), never circles, never shadowed. The color-mode control is a segmented track over native radios (appearance only): the checked segment fills with ink and carries paper caps; the custom stop editor recolors die-cut swatches in place behind a 1px ink rim. The specimen mark is the only organic geometry - three crisp shapes (ellipse, rectangle, triangle) in the effect's own hues, outlined by nothing, aria-hidden.

## Components
- **Press (primary button)** - the single loudest mass: full ink board, Anton caps 15px, letter-spacing 0.045em. Hover stamps an inner 2px ground-color keyline; active translates 1px and drops the keyline; disabled stays opacity .5 (honest gating); focus-visible is a 2px ink outline offset 2px.
- **Number input** - transparent paper field, 1.5px ink rim, 26px tall, Archivo 600 tabular value; hover/focus fills the raised well, focus doubles the rim via 1px box-shadow; invalid takes vermilion rim + ring and clears the well.
- **Value display** - 34x20 inline entry with a reserved 1px transparent rim (hover rim -> hairline step, focus rim -> ink + well); a rejected edit flashes the amber rim for ~600ms with no layout movement.
- **Range slider** - 4px track, ink fill on hairline rest, square 14px die-cut thumb, hover scale 1.15 (90ms machine step, never a soft ease); focus rings are ground-gap + ink.
- **Segmented mode control** - RANDOM / PALETTE / CUSTOM in the checkbox's old row: one die-cut track at exactly the checkbox's 16px, segments split by ink rules. The checked segment is a full-ink field with paper caps (the press's vocabulary); unselected segments stay ink caps on paper with the raised well on hover. Native radios underneath keep the keyboard arrows; focus is a 2px ring inside the segment (ink on paper, paper on the ink field). No new rows: the slot is exact, the CTA never moves. The track is deliberately flush - at a 16px height an 8px inset is unreachable, and padding the caps away from the rim would shrink them below legibility. The detector's accepted [cramped-padding] instances are these tracks - two of them since the background pass, the Colors and Background controls sharing the one class; the old accepted [tiny-text] (the 10.26px hint) was retired in that same pass when the hint folded into its label's tooltip.
- **Background base control** - NONE/SOLID in the same die-cut track vocabulary, riding the parameter rows' inline rhythm: Anton caption, track, and the swatch parked at the sheet's right catalog edge. NONE is the default and keeps the overlay transparent - byte-for-byte the pre-background behavior, the target's own content showing through; SOLID enables the die-cut 16x16 swatch (native color input behind a 1px full-ink rim, 2px radius, like the stop pickers) and its color paints the overlay's single base fill under the blurred shapes. At NONE the swatch dims to the pending 0.4 and disables - honest gating - but stays in the accessibility tree announcing its state. The second accepted [cramped-padding] instance is this track, same class as the first.
- **Custom stop editor** - the reserved 20px preview slot in CUSTOM mode: 2-6 die-cut 16x16 swatches the user recolors in place (native color input behind a 1px full-ink rim, 2px radius), flanked by 16px die-cut +/− presses with drawn marks (no unicode glyphs). Min 2, max 6, gated honestly - the presses disable at the bounds at opacity .5; a new stop takes the midpoint of the last two, so the ramp stays in its family. An invalid shape count dims the editor into the "Illustrative preview" state and disables it, like every chip branch.
- **Chip (specimen swatch)** - 16x16 runtime-hue square with 1px full-ink rim, 2px radius; invalid count dims the row to 0.4 opacity behind the "Illustrative preview" caption; the 20px slot is hard-reserved.
- **Status block** - hard-reserved 28px text zone behind the hairline seam with one polite aria-live region; error 600 vermilion, warning 600 amber, fine print 9.6px sized to never truncate.
- **Specimen mark** - the signature: ellipse, rectangle, triangle in the output's hues riding the title line's right end; aria-hidden, decorative, never separated from the title.

### Color modes (additive pass, owner-authorized)
The random checkbox's two states became three segments, by owner request ("can't I choose my own colors?"). Semantics:
- **RANDOM** - the preview slot hides, as the checkbox showed nothing when checked; shapes take fully random HSL. Default mode: new users, and legacy records with `random: true`, restore to it.
- **PALETTE** - the slot shows the exact evenly spaced hues (sampled above 8 shapes); legacy records with `random: false` restore to it.
- **CUSTOM** - the slot becomes the stop editor; shapes take colors interpolated evenly across the stop list by shape index (i/(count-1) mapped onto the stops, lerping between neighbors when shape count ≠ stop count; stops ordered as displayed). Stops travel as 2-6 hex strings, normalized to `#RRGGBB`.
- **Payload and status contract (versioned-additive; ids and all other copy frozen):** create gains optional `mode` ("random" | "palette" | "custom") and `colors`; a payload without them is a legacy panel and the random boolean decides, byte-for-byte as before. Invalid or missing colors in CUSTOM fall back silently to the even palette - only the created status names it ("Custom colors invalid — used even palette", carried by the additive `colorsFallback` flag on created). Settings persistence saves and restores mode and colors; unknown or invalid fields restore as legacy. The two-ink rule holds for the new control: segments, track and presses are ink-on-paper chrome; only the stop swatches carry hue, as content behind ink rims. Vermilion never appears in any of it.

### Background base (additive pass, owner-authorized)
The overlay's base fill under the blurred shapes - the classic mesh-gradient look of a solid base with colored blobs on top - by owner request ("Давай ещё выбор фона добавим"). Semantics:
- **NONE** - the default. The overlay frame keeps `fills = []`: the target shows through, byte-for-byte the pre-background behavior. Legacy saved settings without `bg` restore to it.
- **SOLID** - one SOLID paint under the blurred shapes. The die-cut swatch carries the color; the default pick when the user first turns SOLID on is the sheet's own paper hue (#F2EFE7).
- **Payload and status contract (versioned-additive; ids and all other copy frozen):** create gains optional `bg` (one hex string, parsed and normalized exactly like the stop colors). Absent, "none" or anything invalid leaves the fills empty, and no status line names it - the created status stays as is. Settings persistence saves and restores `bg` (normalized "#RRGGBB"); invalid or missing `bg` restores NONE, so older records keep working unchanged. The two-ink rule holds: track and swatch rim are ink-on-paper chrome; only the base swatch itself carries hue, as content behind its ink rim.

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
- **Don't** touch the machine to restyle it: ids, texts, and the create payload stay frozen by the owner. The script block is no longer hard-frozen: the owner authorizes additive behavioral patches - new behavior added alongside the existing, never restyling or rewriting what is there - and each patch must be verified before it lands by the Node-vm mock regression plus the full 280x312 state matrix in the headless browser. Authorization on record (custom-colors pass, owner request "А цвета больше нельзя выбрать?"): the payload may gain the optional additive fields `mode` and `colors` (2-6 hex stops), created may gain `colorsFallback`, and the RANDOM/PALETTE/CUSTOM segmented control may replace the random checkbox in its exact row slot. Authorization on record (background pass, owner request "Давай ещё выбор фона добавим"): the payload and stored settings may gain the optional additive field `bg` (one hex), a BACKGROUND parameter row (NONE/SOLID track + die-cut swatch) may join the parameter rows, the count row may take the slider rows' inline arrangement, and the blur hint may fold into its label's tooltip to fund the row. Ids and every other copy string stay byte-identical.
- **Don't** trust document.fonts.check or width probes alone when embedding fonts - verify glyph coverage in the subset (hmtx/name-table dump); a glyph-less face silently renders fallback text.
