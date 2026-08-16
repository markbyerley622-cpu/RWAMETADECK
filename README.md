# DRK × Metaplanet — RWA Liquidity Infrastructure

An interactive opportunity brief. Thirteen scenes, one argument, built on the DRK
interactive-deck design system.

> **Status.** Metaplanet is a mapped deployment target. No mandate, agreement or
> engagement is in place. Every reference to Metaplanet in this deck is written
> as opportunity, never as relationship — anything that reads as an existing
> engagement is a bug, not a flourish.

## The argument

Four acts.

**I — The problem (01–03).** Tokenisation solved issuance; it did not solve
trading. Issuance infrastructure works and secondary infrastructure does not, and
the reason is structural: a public liquidity pool assumes anyone may hold and
transfer the asset, and a security token assumes precisely the opposite. The cost
compounds — an asset that does not trade prices worse at issue, which caps issue
size, which constrains every issue behind it.

**II — What DRK is (04–06).** Six questions stand between an issued asset and a
working market, and DRK answers all six rather than a fragment. The moat is not
any one mechanism — it is the router that selects among seven liquidity paths per
transaction. For collateral-linked credit the pricing loop closes: the collateral
price feeds coverage, coverage feeds the credit adjustment, and the hedge is
sized from the same model that produced the quote.

**III — Why Metaplanet (07–10).** Six assembled layers — treasury, instrument,
licence, issuance rails, cash leg, issuer pipeline. Every one of them is an
issuance layer; none is a secondary-market layer. JPYC is the near-term wedge
because it needs no regulatory answer and waits on no other programme. A ¥50M
ticket is then carried end to end to show the chain resolving.

**IV — The terms (11–13).** The permissioned-liquidity architecture and the four
things DRK explicitly will not do; how the same rail compounds across issuers and
how it earns; and what could be discussed next.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run typecheck    # tsc --noEmit
```

## Deployment

Vercel, framework preset **Next.js**, no build overrides. Fully static —
every route prerenders. `vercel.json` only adds a `noindex` header, since this
is discussion material rather than a public page.

## Architecture

```
content/deck.ts          every factual claim in the experience, in one file
lib/motion.ts            the motion grammar: five behaviours, five durations
lib/world.ts             signal keyframes, system telemetry, ambient light
hooks/useWorld.tsx       one scroll observer; frame channel + state channel
hooks/useScene.ts        per-scene progress, reduced motion, breakpoint
components/world/        the persistent ground, light and liquidity signal
components/deck/         Scene / SceneStage / SceneHead / DeckNav
components/sections/     the thirteen scenes
```

### Rules the code holds

**No component hardcodes a business fact.** Everything is imported from
`content/deck.ts`, which also carries the `unverified` register — claims taken
from the strategy brief that have not been independently confirmed, and which the
copy therefore hedges.

**One world, not thirteen backgrounds.** Scenes never paint their own ground. A
single fixed layer owns the floor, the travelling light and the liquidity signal,
whose shape morphs continuously with scroll. The frame loop writes straight to
DOM attributes and never triggers a React render.

**Scene state is derived, never accumulated.** Every scrubbed scene reads its
0..1 progress from scroll position, so fast scrolling, a mid-page reload and
back/forward all resolve to a valid rendered state.

**Mobile is a recomposition, not a squeeze.** Off-scrub — phone or reduced
motion — scenes render fully composed and reveal on entry instead of scrubbing.
Content parity is absolute: 446 text nodes verified visible under
`prefers-reduced-motion: reduce`.

**A pinned stage clips.** `SceneStage` is `overflow: hidden` while pinned, so a
composition taller than the viewport is silently cut at both ends. Any scene that
cannot fit passes `pin={false}` and flows instead — that is what the close does.
All pinned scenes are verified to fit at 1280×800, 1440×900 and 1920×1080.

## Vocabulary

Programmatic trading, liquidity infrastructure, market operations, structured
execution, fair value, market health. The deck never says "market maker" — that
is a licensed role implying quoting obligations DRK does not take on. Specialist
terms are introduced by the question they answer before they are named.
