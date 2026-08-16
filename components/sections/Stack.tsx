"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { StatusNote } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { stack, status } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 07 — THE STACK
 *
 * An architecture drawing, not a table. Six layers land top-down in the order
 * Metaplanet assembled them, each one a real row on a real stack — and then the
 * run stops, and a gap opens where the next layer should be.
 *
 * The gap is drawn as an absence with an outline around it, not as a DRK
 * advertisement sitting in the stack. That distinction matters: this deck is
 * describing a hole it observed, and the honest rendering of a hole is empty
 * space. The DRK label sits beside it as an annotation.
 *
 * The status line is repeated here rather than left to the opening, because
 * this is the scene most likely to be screenshotted out of context.
 */
export function Stack() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const layers = scrub ? range(p, 0.06, 0.62) : 1;
  const gapRow = scrub ? range(p, 0.62, 0.82) : 1;
  const demand = scrub ? range(p, 0.84, 1) : 1;

  return (
    <Scene
      sceneRef={ref}
      id="stack"
      index="07"
      title="Metaplanet's issuance layers"
      height="420vh"
    >
      <SceneStage>
        <SceneShell>
          <SceneHead index="07" eyebrow={stack.eyebrow} lede={stack.lede} size="h2">
            {stack.headline}
          </SceneHead>

          <ol className="mt-[clamp(1.25rem,3vh,2rem)]">
            {stack.layers.map((layer, i) => {
              const on = range(layers, i * 0.13, i * 0.13 + 0.3);
              const live = on > 0.7;
              return (
                <li
                  key={layer.k}
                  className={cn(
                    "drk-row grid items-baseline gap-x-4 gap-y-1 py-[clamp(0.34rem,0.88vh,0.58rem)] transition-opacity lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_minmax(0,11rem)]",
                    TW.state,
                  )}
                  style={{ opacity: 0.35 + on * 0.65 }}
                >
                  <span className="flex items-baseline gap-2.5">
                    <span
                      aria-hidden
                      className={cn("block h-px shrink-0 transition-all", TW.state)}
                      style={{
                        width: live ? 18 : 8,
                        background: live ? "var(--color-signal-deep)" : "var(--color-hairline-strong)",
                      }}
                    />
                    <span className="text-[clamp(0.98rem,1.3vw,1.15rem)] font-semibold leading-tight tracking-[-0.015em] text-[var(--color-ink)]">
                      {layer.name}
                    </span>
                  </span>
                  <span className="text-[0.86rem] leading-snug text-[var(--color-muted)]">
                    {layer.note}
                  </span>
                  <span className="drk-label lg:text-right">{layer.role}</span>
                </li>
              );
            })}
          </ol>

          {/* ---------------- the gap ----------------
              An absence, drawn as one: a dashed outline around empty space,
              with the DRK annotation beside it rather than inside it. */}
          <div
            className="mt-[clamp(0.6rem,1.5vh,1.1rem)]"
            style={{ opacity: 0.25 + gapRow * 0.75 }}
          >
            <div
              className="grid items-center gap-x-4 gap-y-2 rounded-[var(--radius-row)] border border-dashed px-4 py-[clamp(0.85rem,2vh,1.35rem)] lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_minmax(0,11rem)]"
              style={{
                borderColor: gapRow > 0.5 ? "var(--color-signal-deep)" : "var(--color-hairline-strong)",
                background:
                  gapRow > 0.5
                    ? "linear-gradient(90deg, color-mix(in srgb, var(--color-signal) 7%, transparent), transparent 70%)"
                    : "transparent",
                transition: "border-color 420ms ease, background 420ms ease",
              }}
            >
              <span className="flex items-baseline gap-2.5">
                <span
                  aria-hidden
                  className="block h-px w-[18px] shrink-0"
                  style={{ background: "var(--color-signal)" }}
                />
                <span className="text-[clamp(0.98rem,1.3vw,1.15rem)] font-semibold leading-tight tracking-[-0.015em] text-[var(--color-signal)]">
                  {stack.missing.name}
                </span>
              </span>
              <span className="text-[0.86rem] leading-snug text-[var(--color-ink-soft)]">
                {stack.missing.note}
              </span>
              <span className="drk-label text-[var(--color-warn)] lg:text-right">
                {stack.missing.role}
              </span>
            </div>

            <p className="drk-label mt-2 pl-4 text-[var(--color-signal)]">
              ↑ {stack.missing.drk}
            </p>
          </div>

          {/* ---------------- who is waiting below ---------------- */}
          <div
            className="mt-[clamp(0.6rem,1.5vh,1.1rem)] grid items-baseline gap-x-4 gap-y-1 border-t border-[var(--color-hairline)] pt-[clamp(0.75rem,1.8vh,1.15rem)] lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_minmax(0,11rem)]"
            style={{ opacity: 0.3 + demand * 0.7 }}
          >
            <span className="pl-[1.65rem] text-[clamp(0.98rem,1.3vw,1.15rem)] font-semibold leading-tight tracking-[-0.015em] text-[var(--color-muted)]">
              {stack.demand.name}
            </span>
            <span className="text-[0.86rem] leading-snug text-[var(--color-muted)]">
              {stack.demand.note}
            </span>
            <span className="drk-label lg:text-right">{stack.demand.role}</span>
          </div>

          <StatusNote className="mt-[clamp(0.7rem,1.6vh,1.1rem)] max-w-[76ch]">
            {status.full}
          </StatusNote>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
