# Meal card

Surface, 1px line border, radius 16, padding 12px 14px. Press scales to 0.98 in 80ms.

Thumbnail slot 64 by 64, 12px from the text. The sprite is cropped to its solid drawing (the `CROP` table: union of all 24 frames, alpha above 24) and fitted inside the slot with `IMC(kind, 64, 64)`. Still frame and animation share one size. Never resize the image with CSS.

The cropped object is centred in the slot. The soft shadow is not part of the crop and may spill past the slot; it is never clipped. Tall objects (tiffin, bag) are limited by the slot height, so they stay narrower than round ones (chaat, thali): measured object-to-text gap on iPhone 13 is 27px for the tiffin and 15px for the chaat bowl. That difference is the object's shape, not padding.

The row (`.meal .mr`) resets padding and min-height. A menu row elsewhere in the app also uses `.mr`, and its 18px left padding used to leak into the card.

Font: Inter 600 for the kind label (12px), 700 for the name (16px) and price (18px), 600 for the footer (13px).

Family for every component: Inter (Google Fonts). See the Typography component.
