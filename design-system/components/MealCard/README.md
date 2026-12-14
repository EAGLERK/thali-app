# Meal card

Surface, 1px line border, radius 16, padding 12px 14px. Press scales to 0.98 in 80ms.

Thumbnail: a 64 by 64 tile, radius 14, `--soft` fill (#EFECE5 light, #232A26 dark), 12px from the text. The sprite is cropped to its solid drawing (the `CROP` table: union of all 24 frames, alpha above 24) and fitted inside the tile with a 5px inset: `IMC(kind, 54, 54)`. Still frame and animation share one size. Never resize the image with CSS.

The tile, not the object, is the shape the eye lines up, so tall objects (tiffin 28px wide) and round ones (chaat 51px wide) no longer leave different gaps before the text. The soft shadow stays inside the tile, so nothing is clipped and steam can rise above it.

Entry rows on Home use the same treatment at 36px (`.ico.pic`, object fitted in 30px).

The row (`.meal .mr`) resets padding and min-height. A menu row elsewhere in the app also uses `.mr`, and its 18px left padding used to leak into the card.

Font: Inter 600 for the kind label (12px), 700 for the name (16px) and price (18px), 600 for the footer (13px).

Family for every component: Inter (Google Fonts). See the Typography component.
