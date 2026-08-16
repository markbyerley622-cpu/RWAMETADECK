"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal, Takeaway } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { pipeline } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 04 — THE SYSTEM
 *
 * This is the scene that has to make a specialist chain legible to someone who
 * is not a specialist, so the ordering is inverted from every version of this
 * material that came before it.
 *
 * Each stage leads with the QUESTION a normal executive would ask — "what is
 * this worth?", "who is allowed to trade it?" — and the technical name arrives
 * afterwards, as the label on the answer. Fair Value, Risk, Liquidity,
 * Execution, Settlement, Reporting are still all present and still in order;
 * they are just no longer the price of entry to understanding the slide.
 *
 * The six advance in sequence and stay lit, so by the end the whole chain is
 * visible at once — which is the claim: DRK owns all six, not a fragment.
 */
export function Pipeline() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const build = scrub ? range(p, 0.06, 0.88) : 1;
  const out = scrub ? range(p, 0.88, 1) : 1;

  return (
    <Scene sceneRef={ref} id="pipeline" index="04" title="Six questions, one chain" height="400vh">
      <SceneStage>
        <SceneShell>
          <SceneHead index="04" eyebrow={pipeline.eyebrow} lede={pipeline.lede} size="h2">
            {pipeline.headline}
          </SceneHead>

          {/* ---------------- the chain ----------------
              Desktop: six columns, a continuous rail beneath them, filling
              left to right as the stages light.
              Mobile: the same six as a vertical run — recomposed, not squeezed. */}
          <div className="relative mt-[clamp(1.75rem,4.5vh,3rem)]">
            {/* the rail */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-[2.35rem] hidden h-px bg-[var(--color-hairline)] lg:block"
            >
              <div
                className="h-full bg-[var(--color-signal)] shadow-[0_0_10px_0_rgba(0,224,96,0.5)]"
                style={{ width: `${build * 100}%`, transition: "width 120ms linear" }}
              />
            </div>

            <ol className="grid gap-x-[clamp(0.75rem,1.6vw,1.5rem)] gap-y-6 sm:grid-cols-2 lg:grid-cols-6">
              {pipeline.stages.map((stage, i) => {
                const on = range(build, i * 0.155, i * 0.155 + 0.26);
                const live = on > 0.7;
                return (
                  <li key={stage.k} className="relative">
                    <span
                      className={cn(
                        "drk-mono block text-[0.66rem] transition-colors",
                        TW.state,
                        live ? "text-[var(--color-signal)]" : "text-[var(--color-faint)]",
                      )}
                    >
                      {stage.n}
                    </span>

                    {/* the node sits ON the rail */}
                    <span
                      aria-hidden
                      className={cn(
                        "mt-[0.9rem] mb-[0.9rem] block size-[7px] rounded-full transition-all",
                        TW.state,
                      )}
                      style={{
                        background: live ? "var(--color-signal)" : "var(--color-hairline-strong)",
                        boxShadow: live ? "0 0 12px 0 rgba(0,224,96,0.75)" : "none",
                        transform: `scale(${0.7 + on * 0.3})`,
                      }}
                    />

                    {/* THE QUESTION — the thing a non-specialist reads first */}
                    <p
                      className={cn(
                        "text-[clamp(0.98rem,1.25vw,1.14rem)] font-semibold leading-[1.25] tracking-[-0.015em] transition-colors",
                        TW.state,
                        live ? "text-[var(--color-ink)]" : "text-[var(--color-muted)]",
                      )}
                      style={{ transform: `translateY(${(1 - on) * 10}px)`, opacity: 0.45 + on * 0.55 }}
                    >
                      {stage.plain}
                    </p>

                    {/* the technical name, as annotation */}
                    <p
                      className={cn("drk-label mt-2 transition-colors", TW.state)}
                      style={{ opacity: on, color: live ? "var(--color-signal)" : undefined }}
                    >
                      {stage.term}
                    </p>

                    <p
                      className="mt-2 text-[0.82rem] leading-snug text-[var(--color-muted)]"
                      style={{ opacity: 0.3 + on * 0.7 }}
                    >
                      {stage.note}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          <Takeaway className="mt-[clamp(1.5rem,3.5vh,2.5rem)]">
            <span style={{ opacity: out }}>
              {pipeline.conclusion} <Signal>{pipeline.conclusionSignal}</Signal>
            </span>
          </Takeaway>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
