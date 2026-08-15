# DRK × Metaplanet — RWA Liquidity Infrastructure

Opportunity brief, built as a static deck. Sixteen slides.

> Metaplanet is a mapped deployment target. No mandate, agreement or engagement is in place.

## The argument

1. Tokenisation solved issuance. It did not solve trading.
2. It stays unsolved because regulated assets and permissionless liquidity make opposite assumptions — and the cost compounds at every future issue, not once.
3. DRK owns one chain end to end: fair value → liquidity → risk → execution → settlement → reporting.
4. The moat is not any single mechanism. It is the engine that **selects** among seven liquidity paths per transaction.
5. Metaplanet has assembled six layers of a tokenised-securities business. Every one is an *issuance* layer. None is a secondary-market layer.
6. JPYC is the wedge — startable now, independent of Project NOVA's timetable, fundable at current scale.

## Running it

No build step, no dependencies. Open `index.html`, or serve the directory:

```bash
python -m http.server 8000
# or
npx serve .
```

## Navigation

| Input | Action |
| --- | --- |
| `→` `↓` `Space` `PageDown` | Next slide |
| `←` `↑` `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| Type a number | Jump to that slide |
| Click right / left half | Next / previous |
| Swipe, scroll | Next / previous |

The URL hash tracks the slide (`#9`), so a specific slide can be linked directly.

## Exporting to PDF

Print from Chrome — landscape, no margins, background graphics on. `@media print` lays each slide out as its own 1600×900 page.

## Deployment

Static. Vercel auto-detects it — no framework preset, no build command, output directory is the repo root. `vercel.json` only sets `cleanUrls` and a `noindex` header, since this is discussion material rather than a public page.

## Structure

```
index.html    all sixteen slides, authored inline
styles.css    design tokens + slide primitives
deck.js       runtime: 1600×900 stage scaling, navigation, deep links
vercel.json   headers and clean URLs
```

Slides are authored at a fixed 1600×900 stage and scaled to the viewport, so typography is identical at every window size and matches the PDF masters.

## Design tokens

Carried over from the DRK interactive deck system: ground is a neutral black biased a hair green (`#050705`), green is a signal rather than wallpaper (`#00e060`), radii are machined rather than soft (8/6/3px), and type is Inter Tight / Inter / JetBrains Mono.
