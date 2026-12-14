# Thali design system (source: app/index.html, current build)

## 1. Colour tokens
Defined on `.phone` (light) and `.phone.dk` (dark). Values below are the code values.

| Token | Light | Dark | Role |
|---|---|---|---|
| --bg | #F6F4EF | #101412 | Screen ground |
| --surf | #FFFFFF | #1A201D | Cards, sheets, inputs |
| --ink | #17201B | #E8EDE9 | Primary text |
| --mute | #5B645E | #A3ADA7 | Secondary text, labels |
| --line | #E3E0D8 | #2A322E | Card borders, row dividers |
| --bd | #CFCAC0 | #3A443F | Control borders (chips, inputs) |
| --soft | #EFECE5 | #232A26 | Tertiary button fill, icon tiles |
| --seg | #ECE9E2 | #232A26 | Segmented control track |
| --cta | #141414 | #FFFFFF | Primary button fill |
| --ctatx | #FFFFFF | #141414 | Text on primary button |
| --acc | #5719B8 | #B98AF0 | Focus, selected state, links |
| --brandgrad | 135deg #7A3FD6 → #5719B8 → #3D1383 | same | Hero card, FAB |
| --o / --od / --ot | #B5540F / #7A3606 / #FCEBDD | #B55A18 / #F3AE7C / #3A2416 | Over budget |
| --gt / --gd | #E3F1E8 / #3B1A6E | #2A1A44 / #D6C2FA | Tint and text for tiffin / brand |

Category tints (light): Order #E9E4F6/#4B3A86, Groceries/Cooked #E1EEF6/#1F4E6B, Snack/No-cook #FCEBDD/#B5540F.

Findings:
- The CSS header comment still says "deep green = on budget, burnt orange = over". The accent is purple. Update the comment or the tokens.
- `--gd` and `--gt` are declared twice on `.phone`. The second declaration wins. Keep one.
- Primary button is near-black (#141414), not the purple brand. Purple is for selection and the FAB. This is intentional, but write it down as the rule.

## 2. Type scale (as used)
Font: Inter 400/500/600/700/800 (Google Fonts). Base 16px / 1.45.

| Step | Size | Weight | Used for |
|---|---|---|---|
| Display | 46px / 40px | 800 | Big money figures |
| Hero figure | 44px | 800 | Insights hero |
| H1 large | 28px | 800 | Screen titles on Home |
| H1 | 24px | 700 / 800 | Screen titles, sheet titles |
| Title | 18px / 17px | 700 | Meal names, sheet primary button |
| Body | 16px | 500–600 | Inputs, buttons |
| Body small | 15px / 14px | 600–700 | Row titles, labels, chips |
| Caption | 13px | 400–600 | Sub text |
| Micro | 12px / 11px | 600–700 | Eyebrow labels, nav labels |

Findings: 14 sizes in use (11, 12, 13, 14, 15, 16, 17, 18, 22, 24, 28, 40, 44, 46). A scale of 6 would cover it. Nav labels are 11px, below the 12px floor. Cut 15 and 17 unless a specific need exists.

## 3. Spacing and radius
Gap values in use: 2, 3, 4, 6, 8, 10, 12, 14, 16. Page padding 20px sides, 14px top. Card padding 12px 14px. Sheet body padding 16px 20px 0.

Recommended scale: 4, 8, 12, 16, 20 (page margin). Map 2/3/6 to 4 or 8 unless needed. Map 10/14 to 8/12 or 16.

Radius in use: 3, 11, 12, 14, 16, 20, 22, 24, 28, 999.
Recommended set: 12 (input, small tile), 16 (card, meal), 22 (chip, pill), 24 (sheet top), 999 (nav, FAB). Drop 11, 14, 20, 28 unless they carry meaning.

Shadows: nav `0 18px 40px -14px rgba(20,12,40,.45)` plus inset highlight. FAB `0 10px 22px -8px rgba(87,25,184,.6)`. No card shadows. Cards use a border (`--line`), which fits the common-region rule.

## 4. Buttons (hierarchy)
| Variant | Class | Style | Use |
|---|---|---|---|
| Primary | `.btn.pri` / `.dark` | Fill --cta, text --ctatx, 52px | One per screen: Save, Log, Plan |
| Secondary | `.btn.sec` | 1.5px outline --cta, transparent | Second choice beside a primary |
| Tertiary | `.btn.ter` | Fill --soft, text --cta | Low-stakes options (View recipe) |
| Text | `.txt` | No fill, text --cta, 44px tall | Cancel, inline actions |
| Link | `.lnk` | Text --acc, 44px touch area | Inline links |

Heights in code: 44 (chips, text), 48 (search), 52 (btn, input, nav tab), 56 (sheet footer button). Pick two: 52 for all in-page buttons, 56 for sheet footers.

Disabled: opacity .45, cursor default.

Finding: the primary button has three class names (`.pri`, `.dark`, `.wht`) with the same look. Keep one (`.pri`) and map the others.

## 5. Chips and segmented control
- Chip: min 44px, padding 0 14px, radius 22, border 1px --bd. Selected: 2px --acc border, 12% acc tint, acc text.
- Filter rail: `.chips.rail`, horizontal scroll, `flex:none` so it keeps 48px height.
- Segmented: track --seg, radius 14, padding 4, options 42px tall, radius 11. Selected option: --surf fill, bold ink.

Rule: chips filter or toggle, the segmented control switches views. Do not mix them in one row.

## 6. Form controls
- Field: label 14px 600, gap 6px. Input 52px, radius 12, border --bd, padding 0 14px, font 16px (prevents iOS zoom).
- Search: `.srch` (entry button, 48px) and `.sbox` (inline field, 48px, radius 14, focus ring 3px acc at 18%). The native clear X is hidden. The app's own clear button is 44px.
- Option row: `.opt`, radius 14, border --line, 2px acc border when selected, 20px native radio/check tinted with --acc.

## 7. Bottom nav and FAB
- Nav: glass capsule (`.nav`), radius 999, 5 columns, margin 14px sides, backdrop blur 18px. Tabs: 52px min tap, labels 11px 600. Current tab: ink #141414 (white in dark), bold label, icon stroke 2.5. Icons are always outlines, never filled.
- FAB: 58px circle, --brandgrad, white plus icon 26px, sits in the centre column. Action: `newlog`.

Finding: active-tab colour is hard-coded (#141414 light, #FFFFFF dark) instead of using --ink.

## 8. Bottom sheets
- Container: `.sheet`, surf fill, top radius 24 (flat sheet 28), max height 92%.
- Flat sheet: header `.shh` (sticky, 24px title 800, 1px bottom border), body `.shb` (scroll, 16px 20px 0, gap 12), footer `.shf` (gap 10).
- Scrim via `.over-wrap`.
- Close: `.back` button, 44px, top-left. Escape closes. Focus moves to the sheet title on open and returns to the opener on close.

Finding: the sheet title sits 24px from the left edge while body content sits at 20px. Align to 20px, or leave and document as intentional.

## 9. Meal card and thumbnail
- Card `.meal`: surf, 1px --line, radius 16, padding 12px 14px, gap 6px, press scale .98 (80ms), reduced-motion off.
- Row `.meal .mr`: thumbnail slot 72 × 64, then 10px gap, then text. The row resets padding and min-height, because a menu row elsewhere in the app also uses the class `.mr`.
- Thumbnail: the sprite renders at 72px (`IM(kind, 72)`) for both the still frame and the animation. Do not resize `.th img` with CSS: it splits the still frame from the animation strip.
- Left alignment: each sprite has a transparent left margin (4–15%, measured across all frames). The `INK` table in the app holds it per sprite, and the card shifts the sprite left by that amount, so every illustration starts on the card's content edge. Re-measure `INK` if the artwork changes.
- Name 16px bold, price 18px bold, right-aligned, nowrap. Fits pill: purple tint, 12px.

## 10. Checks before release
1. Every colour is a token, except the two sprite palettes and the nav gradient.
2. Font sizes come from the scale in section 2.
3. Gaps and radii come from sections 3.
4. Each screen has one primary button.
5. Light and dark both render (`colorScheme` light and dark in the emulator).
6. Tap targets 44px or more, checked by measurement.

## Font

Inter (Google Fonts, OFL). Weights 400, 500, 600, 700, 800. Full specimen in the Typography component.

## Open items
- Replace the stale comment in the CSS header.
- Remove the duplicate --gd/--gt.
- Move nav active colour to --ink.
- Rename the menu row class `.mr` so it no longer collides with the meal card row.
- Light-mode Fits pill uses the old green tint (--gt #E3F1E8) with purple text; dark mode is purple. Pick one.
- Decide sheet title alignment (24px or 20px).
- Trim the type scale to 6 steps and the radius set to 5.
