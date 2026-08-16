import { WorldProvider } from "@/hooks/useWorld";
import { DrkWorld } from "@/components/world/DrkWorld";
import { DeckNav } from "@/components/deck/DeckNav";

import { Intro } from "@/components/sections/Intro";
import { Gap } from "@/components/sections/Gap";
import { Mismatch } from "@/components/sections/Mismatch";
import { Pipeline } from "@/components/sections/Pipeline";
import { Engine } from "@/components/sections/Engine";
import { Pricing } from "@/components/sections/Pricing";
import { Stack } from "@/components/sections/Stack";
import { Missing } from "@/components/sections/Missing";
import { Wedge } from "@/components/sections/Wedge";
import { Transaction } from "@/components/sections/Transaction";
import { Architecture } from "@/components/sections/Architecture";
import { Expansion } from "@/components/sections/Expansion";
import { Close } from "@/components/sections/Close";

/**
 * DRK × Metaplanet — the opportunity brief.
 *
 * Thirteen scenes, one argument, in four acts:
 *
 *   I   01-03  THE PROBLEM     issuance works, trading does not, and here is
 *                              the structural reason it stays that way
 *   II  04-06  WHAT DRK IS     the chain, the router that is the moat, and the
 *                              pricing loop neither incumbent can run
 *   III 07-10  WHY METAPLANET  the stack they built, the layer they did not,
 *                              the wedge that is available now, and a ticket
 *                              carried end to end
 *   IV  11-13  THE TERMS       the architecture and its stated limits, how it
 *                              compounds and earns, and what to discuss next
 *
 * Metaplanet is a mapped deployment target throughout. No mandate, agreement or
 * engagement is in place — see `content/deck.ts`, which is the only place any
 * claim in this experience is allowed to live.
 */
export default function Page() {
  return (
    <WorldProvider>
      {/* One persistent world beneath everything: one ground, one light, one
          liquidity signal whose shape morphs across all thirteen scenes. */}
      <DrkWorld />
      <DeckNav />

      <main id="main">
        <h1 className="sr-only-focusable">
          DRK × Metaplanet — RWA liquidity infrastructure
        </h1>

        {/* ACT I — the problem */}
        <Intro />
        <Gap />
        <Mismatch />

        {/* ACT II — what DRK is */}
        <Pipeline />
        <Engine />
        <Pricing />

        {/* ACT III — why Metaplanet */}
        <Stack />
        <Missing />
        <Wedge />
        <Transaction />

        {/* ACT IV — the terms */}
        <Architecture />
        <Expansion />
        <Close />
      </main>
    </WorldProvider>
  );
}
