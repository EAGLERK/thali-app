# Typography

Font: Inter, loaded from Google Fonts with weights 400, 500, 600, 700 and 800. Fallback: system-ui, then sans-serif.

Base: 16px with line height 1.45. Money figures use the display style with negative tracking.

Rules:
- Use only the styles in tokens.json. The app currently uses 14 sizes. Trim to the six listed in the type scale.
- Numbers that change (prices, balances) should use tabular figures so they don't shift width. Not yet applied in the app.
- Nav labels are 11px in the app, below the 12px floor. Raise them to 12px or get an exception.
- Inter is free under the SIL Open Font License, so it can ship in the app and in exported assets.
