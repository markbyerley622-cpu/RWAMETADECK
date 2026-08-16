"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal, Takeaway } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { wedge } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 09 — THE WEDGE
 *
 * The commercially useful scene, and the one where over-claiming would do the
 * most damage — so the division of labour is drawn explicitly. What DRK would
 * run sits opposite what the licensed entity keeps, and the second column is
 * deliberately the more complete-looking of the two.
 *
 * A counterparty reading this needs to see that nothing regulated moves. The
 * fastest way to establish that is to show what is NOT being asked for.
 *
 * The eyebrow says PROPOSED FIRST STEP, not FIRST DEPLOYMENT, and the three
 * "why now" beats are reasons the step is available — not evidence that it has
 * been agreed.
 */
export function Wedge() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const pairs = scrub ? range(p, 0.08, 0.34) : 1;
  const split = scrub ? range(p, 0.32, 0.64) : 1;
  const why = scrub ? range(p, 0.62, 0.88) : 1;
  const out = scrub ? range(p, 0.88, 1) : 1;

  return (
    <Scene sceneRef={ref} id="wedge" index="09" title="Start at the cash leg" height="400vh">
      <SceneStage>
        <SceneShell>
          <SceneHead index="09" eyebrow={wedge.eyebrow} lede={wedge.lede} size="h2" rule={false}>
            {wedge.headline} <Signal>{wedge.headlineSignal}</Signal>
          </SceneHead>

          {/* ---------------- the cash leg itself ---------------- */}
          <div
            className="mt-[clamp(1.5rem,3.5vh,2.5rem)] flex flex-wrap items-center gap-x-[clamp(1rem,3vw,3rem)] gap-y-3 border-y border-[var(--color-hairline)] py-[clamp(0.85rem,2vh,1.35rem)]"
            style={{ opacity: 0.3 + pairs * 0.7 }}
          >
            <span className="drk-label shrink-0 text-[var(--color-signal)]">Pairs</span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {wedge.pairs.map((pair, i) => {
                const on = range(pairs, i * 0.2, i * 0.2 + 0.4);
                return (
                  <li
                    key={pair}
                    className={cn(
                      "drk-mono text-[clamp(0.95rem,1.3vw,1.15rem)] transition-colors",
                      TW.state,
                    )}
                    style={{ color: on > 0.7 ? "var(--color-ink)" : "var(--color-faint)" }}
                  >
                    {pair}
                  </li>
                );
              })}
            </ul>
            <span aria-hidden className="hidden h-4 w-px bg-[var(--color-hairline-strong)] lg:block" />
            <span className="drk-label shrink-0">Live on</span>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {wedge.chains.map((chain) => (
                <li key={chain} className="drk-label text-[var(--color-ink-soft)]">
                  {chain}
                </li>
              ))}
            </ul>
          </div>

          {/* ---------------- the division of labour ---------------- */}
          <div
            className="mt-[clamp(1.25rem,3vh,2rem)] grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-6 lg:grid-cols-2"
            style={{ opacity: 0.3 + split * 0.7 }}
          >
            <SplitColumn
              title={wedge.drkRuns.title}
              items={wedge.drkRuns.items}
              progress={split}
              tone="signal"
            />
            <SplitColumn
              title={wedge.entityKeeps.title}
              items={wedge.entityKeeps.items}
              progress={split}
              tone="neutral"
            />
          </div>

          {/* ---------------- why this step is available now ---------------- */}
          <div
            className="mt-[clamp(1.25rem,3vh,2rem)] grid gap-x-[clamp(1rem,2.5vw,2.5rem)] gap-y-5 border-t border-[var(--color-hairline)] pt-[clamp(0.9rem,2vh,1.4rem)] lg:grid-cols-3"
            style={{ opacity: 0.3 + why * 0.7 }}
          >
            {wedge.why.map((w, i) => {
              const on = range(why, i * 0.2, i * 0.2 + 0.4);
              return (
                <div key={w.k} style={{ opacity: 0.4 + on * 0.6 }}>
                  <div className="flex items-baseline gap-2.5">
                    <span className="drk-mono text-[0.66rem] text-[var(--color-signal)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[clamp(0.92rem,1.15vw,1.05rem)] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-ink)]">
                      {w.title}
                    </p>
                  </div>
                  <p className="mt-1.5 pl-[1.7rem] text-[0.84rem] leading-snug text-[var(--color-muted)]">
                    {w.note}
                  </p>
                </div>
              );
            })}
          </div>

          <Takeaway className="mt-[clamp(1.25rem,3vh,2rem)]">
            <span style={{ opacity: out }}>
              {wedge.conclusion} <Signal>{wedge.conclusionSignal}</Signal>
            </span>
          </Takeaway>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}

/* -------------------------------------------------------------------------- */

function SplitColumn({
  title,
  items,
  progress,
  tone,
}: {
  title: string;
  items: readonly string[];
  progress: number;
  tone: "signal" | "neutral";
}) {
  const signal = tone === "signal";
  return (
    <div>
      <h4
        className={cn(
          "border-b pb-2 text-[clamp(1rem,1.4vw,1.25rem)] font-semibold tracking-[-0.015em]",
          signal
            ? "border-[var(--color-hairline-signal)] text-[var(--color-signal)]"
            : "border-[var(--color-hairline-strong)] text-[var(--color-muted)]",
        )}
      >
        {title}
      </h4>
      <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
        {items.map((item, i) => {
          const on = range(progress, i * 0.1, i * 0.1 + 0.3);
          return (
            <li
              key={item}
              className={cn("drk-label border px-2.5 py-1.5 transition-colors", TW.state)}
              style={{
                opacity: 0.4 + on * 0.6,
                borderColor: signal
                  ? on > 0.7
                    ? "var(--color-hairline-signal)"
                    : "var(--color-hairline)"
                  : "var(--color-hairline)",
                background: signal && on > 0.7 ? "color-mix(in srgb, var(--color-signal) 7%, transparent)" : "transparent",
                color: on > 0.7 ? "var(--color-ink-soft)" : undefined,
              }}
            >
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
