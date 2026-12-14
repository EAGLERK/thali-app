# Figma flow captures

Screenshots of every flow and state of `app/index.html`, for the "Flows & States" page in Figma.

## Capture

Needs Node and Playwright with Chromium.

```bash
node figcap.js light && node figcap.js dark     # flows 01–10, 60 states -> out/figcap/
node figcap2.js light && node figcap2.js dark   # flows 11–14, 25 states -> out/figcap2/
python3 contact.py out/figcap2 light           # contact sheet -> out/ for a visual check
```

Run the two themes one after the other, not in parallel. Captures use an iPhone 13 viewport (390 × 664) at 2×, Asia/Kolkata time, and a fixed clock of 10 Dec 2026, 20:15.

## Import into Figma

File `H7ZKr7pkRMGntNvi4ixi0k`, page "Flows & States" (id `9:2`). Flows 01–10 are already there.

1. Run `figbuild2.js` with the Figma `use_figma` tool. It replaces the double-headed step connectors with one-way arrows, adds sections 11–14 below the existing ones (skipping any that exist), and returns `map`.
2. Save `map` to `map.json`. Call `upload_assets` with the frame ids from `map` as `nodeIds` (50 frames, one call).
3. Save the returned `[targetNodeId, submitUrl]` pairs to `urls.json` and run `python3 figup.py map.json out/figcap2 urls.json`. URLs expire after 10 minutes.

### Refresh flows 01–10 after a UI change

`frames-01-10.json` maps each existing frame (flows 01–10, light and dark, 120 frames) to its Figma node id. After re-running `figcap.js` for both themes:

1. Call `upload_assets` with those node ids as `nodeIds`, at most 60 per call (two calls).
2. Run `python3 figup.py frames-01-10.json out/figcap urls.json` once per call, with that call's URLs.

The new image replaces the frame's fill, so names, positions and arrows stay as they are.

The proxy has to allow `mcp.figma.com` for the upload steps.
