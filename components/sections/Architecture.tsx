"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { useSceneNarrative } from "@/hooks/useScene";
import { architecture } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 11 — ARCHITECTURE
 *
 * The credibility scene. It has two halves and they do opposite work.
 *
 * The left half assembles: four components sum into one named thing. Drawn as
 * an actual sum, because "permissioned RWA liquidity" is not a slogan here — it
 * is the result of four specific decisions, and showing the arithmetic is what
 * separates an architecture from a positioning line.
 *
 * The right half subtracts: four things DRK will not do. This is the half a
 * regulated counterparty reads first, so it is given equal weight and stated
 * flatly, in the negative, with no softening. Volunteering the boundary is what
 * makes the rest of the deck credible.
 */
export function Architecture() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const terms = scrub ? range(p, 0.06, 0.46) : 1;
  const result = scrub ? range(p, 0.44, 0.6) : 1;
  const limits = scrub ? range(p, 0.56, 0.94) : 1;

  return (
    <Scene
      sceneRef={ref}
      id="architecture"
      index="11"
      title="Permissioned liquidity"
      height="360vh"
    >
      <SceneStage>
        <SceneShell>
          <SceneHead index="11" eyebrow={architecture.eyebrow} lede={architecture.lede} size="h2">
            {architecture.headline}
          </SceneHead>

          <div className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-8 lg:grid-cols-2">
            {/* ---------------- the sum ---------------- */}
            <div>
              <ol>
                {architecture.terms.map((term, i) => {
                  const on = range(terms, i * 0.2, i * 0.2 + 0.36);
                  const live = on > 0.7;
                  return (
                    <li key={term.k}>
                      <div
                        className={cn(
                          "flex items-baseline gap-3 py-[clamp(0.5rem,1.2vh,0.8rem)] transition-opacity",
                          TW.state,
                        )}
                        style={{ opacity: 0.35 + on * 0.65 }}
                      >
                        <span
                          aria-hidden
                          className={cn("mt-1 block size-1 shrink-0 rounded-full transition-colors", TW.state)}
                          style={{
                            background: live ? "var(--color-signal)" : "var(--color-hairline-strong)",
                            boxShadow: live ? "0 0 8px 0 rgba(0,224,96,0.7)" : "none",
                          }}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[clamp(0.98rem,1.3vw,1.15rem)] font-medium leading-tight tracking-[-0.015em] text-[var(--color-ink)]">
                            {term.label}
                          </span>
                          <span className="mt-1 block text-[0.8rem] leading-snug text-[var(--color-faint)]">
                            {term.note}
                          </span>
                        </span>
                      </div>
                      {i < architecture.terms.length - 1 && (
                        <span
                          aria-hidden
                          className="block pl-[0.15rem] text-[var(--color-signal-deep)]"
                          style={{ opacity: on }}
                        >
                          +
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>

              <div
                className="mt-3 flex items-center gap-3 border-t border-[var(--color-hairline-signal)] pt-3"
                style={{ opacity: result }}
              >
                <span aria-hidden className="text-[var(--color-signal-deep)]">=</span>
                <span className="font-[family-name:var(--font-display)] text-[clamp(1.15rem,1.9vw,1.6rem)] font-semibold tracking-[-0.025em] text-[var(--color-signal)]">
                  {architecture.result}
                </span>
              </div>
            </div>

            {/* ---------------- the boundary ---------------- */}
            <div style={{ opacity: 0.3 + limits * 0.7 }}>
              <div className="border-b border-[var(--color-hairline-strong)] pb-2">
                <span className="drk-label text-[var(--color-warn)]">
                  {architecture.constraints.sub}
                </span>
                <h4 className="mt-2 text-[clamp(1.05rem,1.5vw,1.35rem)] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                  {architecture.constraints.title}
                </h4>
              </div>

              <ul className="mt-1">
                {architecture.constraints.items.map((item, i) => {
                  const on = range(limits, i * 0.16, i * 0.16 + 0.36);
                  return (
                    <li
                      key={item.k}
                      className={cn("drk-row flex items-baseline gap-3 py-[clamp(0.55rem,1.3vh,0.85rem)] transition-opacity", TW.state)}
                      style={{ opacity: 0.4 + on * 0.6 }}
                    >
                      <span
                        aria-hidden
                        className="mt-0.5 shrink-0 text-[0.8rem] leading-none text-[var(--color-warn)]"
                      >
                        ✕
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[clamp(0.92rem,1.15vw,1.05rem)] font-medium leading-tight text-[var(--color-ink-soft)]">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[0.82rem] leading-snug text-[var(--color-muted)]">
                          {item.note}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
