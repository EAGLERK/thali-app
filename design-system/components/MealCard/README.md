# Meal card

Surface, 1px line border, radius 16, padding 12px 14px. Press scales to 0.98 in 80ms.

Thumbnail slot 72 by 64. The sprite renders at 72px for the still frame and the animation alike. Never resize the image with CSS.

Illustrations are left-aligned: each sprite is shifted left by its measured transparent margin (the `INK` table), so the visible object starts on the card's content edge, in line with the footer text.

The row (`.meal .mr`) resets padding and min-height. A menu row elsewhere in the app also uses `.mr`, and its 18px left padding used to leak into the card.

Font: Inter 600 for the kind label (12px), 700 for the name (16px) and price (18px), 600 for the footer (13px).

Family for every component: Inter (Google Fonts). See the Typography component.
