# Buttons

Five variants, one rule: at most one primary on a screen or sheet.

| Variant | Class | Look | Use for | Example |
|---|---|---|---|---|
| Primary | `.btn.pri` | Solid `--cta` (#141414 light, #FFFFFF dark), `--ctatx` text | The one action the screen exists for | Save ₹120 · Yes, log ₹120 · Next |
| Secondary | `.btn.sec` | Transparent, 1.5px `--cta` outline | The second choice next to a primary, or the main action of a card that sits under the screen's real primary | No, I skipped it · Log ₹120 (home card) · Mark settled |
| Tertiary | `.btn.ter` | Soft fill `--soft`, no border | Low-stakes or "no" options, and actions inside rows | I skipped it · Not now · Takeaway · + Add a place |
| Text | `.btn.txt` | No fill, 700 weight, centred, auto width | Skipping an optional step in a full screen | Skip for now |
| Destructive | `.btn.dng` | Solid `--o` (#B5540F), white text, 4.95:1 | Irreversible actions, always paired with a secondary Cancel | Delete |

Size modifier: `.btn.sm` makes a compact, auto-width button (44px, 15px text) for actions inside a row or under a field: Log ₹120 in the dinner row, Change to ₹90 under the amount.

## Rules

- **A sheet asks one question and offers at most two answers.** Yes is primary, No is secondary. Anything else goes elsewhere: a wrong amount is fixed with the Edit link on the summary row; "ask me later" is what the close button does (the check-in sheet snoozes 30 minutes and says so in a toast). The X is always there, so it never needs a button of its own.
- **One primary.** A card that needs its own action uses secondary + tertiary, so it never competes with the screen's primary or the + button. Pairs: Log / I skipped it, Add to next week / Not now, Order tiffin / Takeaway.
- **Destructive pair:** Cancel (secondary) on the left, Delete (destructive) on the right. Never a primary on a delete sheet.
- **Two-up buttons share one height** and must fit on one line at 390px: about 14 characters at 17px. Longer labels stack full width instead.
- **No inline size overrides.** Height and font come from the variant, never from a `style` attribute.

## Shape and size

| Where | Height | Radius | Text |
|---|---|---|---|
| Page | 52px | 14px | 16px / 600 |
| Sheet (flat and hero) | 56px | pill (999px) | 17px / 600 |
| `.sm` in page | 44px | 12px | 15px / 600 |
| `.sm` in sheet | 44px | pill | 15px / 600 |
| Text button | 44px | none visible | 16px / 700 |
| Sheet close (X) | 44 × 44px | circle | icon |

Disabled: opacity 0.45, no pointer.

Family for every component: Inter (Google Fonts). See the Typography component.
