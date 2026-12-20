---
version: 1
slug: "ui-html"
primary_target: "ui.html"
related_targets: []
---

# Surface brief: ui.html (plugin parameter panel)

- **Scope:** the 280x312 Figma plugin panel of Shape Blur Gradient (whole surface; redesign of the visual world; branch polish/parameter-panel, owner reviews uncommitted).
- **Mode:** Operate. The world lends type, palette, density, and one signature move only; standard controls stay standard; layout, ids, texts, payload are fixed by the owner's brief.
- **Audience:** designers in Figma (Community distribution) making soft layered gradient backgrounds in seconds; they tune three values and press one button.
- **Job:** turn a selection into an editable blurred-shape gradient overlay; state truth (selection, validation, replace contract, created/error) must stay readable at a glance.
- **Proof:** honest palette preview with captions; invariant heights (scrollH 312, CTA 259-291); AA pairs in both themes, numerically verified; standalone render survives without host tokens.
- **Constraints (binding, from the owner):** bold, expressive, high-contrast, authored, with character; no clutter; both Figma themes; offline (no network fonts - faces ship embedded); refinement must not leak back in; the incumbent look is anti-reference.
- **Direction:** unattended round - the owner's task delegates the world choice ("you choose a replacement world and document it"); roll key ed41ae1a8ca5a44cb1ad57c66a2b4da7, telemetry declined by owner.

## Direction contract

- **THESIS:** The panel is a specimen sheet - the color-exercise card every designer owns: every value a cataloged specimen on paper, set in ink. It refuses the anonymous gray utility panel and refuses gradient ornament on the one product that owns gradients.
- **OWN-WORLD:** Two inks - letterpress black and bone paper - plus full-strength specimen swatches taken from the product's own output hues. Anton poster caps for display, Archivo tracked caps for captions, tabular figures for values; die-cut square units with hard ink rims; one hairline seam; no shadows, no glows, no gradient decoration. Recognizable with content removed.
- **STORY:** The designer reads the sheet top to bottom: what it makes (title + three-shape specimen mark), the numbers as catalog values (count, blur, opacity), the swatches as proof (palette preview), the contract (status lines), and presses the single ink board (CTA) to print the effect onto the selection.
- **FIRST VIEWPORT:** The whole panel is the first viewport (280x312): flush-left Anton title line with the three-shape specimen mark (ellipse/rect/triangle in the output's own hues) at its right end; four inline parameter rows (count, blur, opacity, background) — captions left, boxed count field and value displays at the rows' right end; swatch slot; status block behind a hairline seam; full-width ink CTA board at the bottom edge. (Background pass: the count row left its caption-over-control stack and the blur hint folded into its label's tooltip to fund the background row; the 280x312 invariant holds.)
- **FORM:** assigned direction (position 3 of the grounded list, Color-Aid specimen sheet); seed:828f2e31ce2e7328.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance".

## Raises (donations from declined challengers, named)

- From the zoo-gardens guide map (declined): **fields, not accents** - the committed ground and the ink CTA board are structural color fields, not accent scatter on gray.
- From the dark-first console (declined): **seam discipline** - zones divide by hairline seams, never shadows; the replace contract line gets deliberate isolation behind the seam.
- From the acetate manual (declined): **vermilion held out** - one full-strength hue region per zone, and vermilion is reserved strictly for error; state changes step in 90 ms machine steps, no soft fades.
- From the boarding pass (declined): **tabular figures everywhere** numbers exist (applied where CSS reaches; the created status cannot take a weight class without touching JS the owner froze).
- From the Saville sleeve (declined): **one element owns the field** - the CTA is the single loudest mass; margins stay vast at this size.
- From the emission-line rail (declined): **state in form, not hue alone** - rims, weight and fill double every state signal.

## Open decisions

- None; the owner reviews the uncommitted result.
