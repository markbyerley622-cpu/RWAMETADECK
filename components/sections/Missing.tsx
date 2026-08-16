"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell } from "@/components/deck/Scene";
import { Signal } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { missing } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 08 — THE FINDING
 *
 * The single memorable number-moment of the deck, so it gets a whole scene and
 * almost no copy.
 *
 * Three figures land one at a time — 6, then 0, then 1 — because the sequence
 * IS the argument and a viewer who sees all three at once gets a statistic
 * instead of a realisation. The 0 is the one that has to hurt; it is the only
 * amber thing in the deck, and it holds the frame alone for a beat before the 1
 * resolves it.
 *
 * Nothing is boxed. At this size the numerals are the composition, and a border
 * around them would only make them smaller.
 */
export function Missing() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const head = scrub ? range(p, 0.02, 0.14) : 1;
  const figures = scrub ? range(p, 0.14, 0.66) : 1;
  const body = scrub ? range(p, 0.66, 0.9) : 1;
  const out = scrub ? range(p, 0.9, 1) : 1;

  const TONE = {
    ink: "text-[var(--color-ink)]",
    warn: "text-[var(--color-warn)]",
    signal: "text-[var(--color-signal)]",
  } as const;

  return (
    <Scene sceneRef={ref} id="missing" index="08" title="Six, zero, one" height="380vh">
      <SceneStage>
        <SceneShell>
          <div style={{ opacity: head }}>
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-6 shrink-0 bg-[var(--color-hairline-strong)]" />
              <span className="drk-label drk-mono text-[var(--color-signal)]">08</span>
              <span className="drk-label">{missing.eyebrow}</span>
            </div>
            <h3 className="drk-display mt-[clamp(1.1rem,2.2vh,1.75rem)] max-w-[24ch] text-[clamp(1.9rem,3.8vw,3.3rem)]">
              {missing.headline}
            </h3>
          </div>

          {/* ---------------- 6 / 0 / 1 ---------------- */}
          <div className="mt-[clamp(1.5rem,4vh,3rem)] grid gap-x-[clamp(1rem,3vw,3rem)] gap-y-8 lg:grid-cols-3">
            {missing.figures.map((f, i) => {
              const on = range(figures, i * 0.3, i * 0.3 + 0.34);
              return (
                <div
                  key={f.k}
                  className="relative"
                  style={{
                    opacity: 0.12 + on * 0.88,
                    transform: `translateY(${(1 - on) * 18}px)`,
                  }}
                >
                  <span
                    aria-hidden
                    className={cn("mb-4 block h-px transition-all", TW.state)}
                    style={{
                      width: `${on * 100}%`,
                      background:
                        f.tone === "warn"
                          ? "var(--color-warn)"
                          : f.tone === "signal"
                            ? "var(--color-signal)"
                            : "var(--color-hairline-strong)",
                    }}
                  />
                  <span
                    className={cn(
                      "block font-[family-name:var(--font-display)] text-[clamp(4.5rem,11vw,9.5rem)] font-bold leading-[0.82] tracking-[-0.055em] drk-tnum",
                      TONE[f.tone as keyof typeof TONE],
                    )}
                  >
                    {f.fig}
                  </span>
                  <span className="drk-label mt-4 block">{f.cap}</span>
                  <p className="mt-2.5 max-w-[34ch] text-[0.88rem] leading-snug text-[var(--color-muted)]">
                    {f.note}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ---------------- what it costs / what is proposed ---------------- */}
          <div
            className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-6 border-t border-[var(--color-hairline)] pt-[clamp(1rem,2.5vh,1.75rem)] lg:grid-cols-2"
            style={{ opacity: 0.3 + body * 0.7 }}
          >
            <div>
              <span className="drk-label text-[var(--color-warn)]">{missing.cost.title}</span>
              <p className="mt-2.5 max-w-[52ch] text-[clamp(0.92rem,1.15vw,1.05rem)] leading-relaxed text-[var(--color-muted)]">
                {missing.cost.body}
              </p>
            </div>
            <div>
              <span className="drk-label text-[var(--color-signal)]">{missing.offer.title}</span>
              <p className="mt-2.5 max-w-[52ch] text-[clamp(0.92rem,1.15vw,1.05rem)] leading-relaxed text-[var(--color-ink-soft)]">
                {missing.offer.body}
              </p>
            </div>
          </div>

          <p
            className="mt-[clamp(1.25rem,3vh,2rem)] text-[clamp(1rem,1.9vw,1.5rem)] font-medium leading-snug tracking-[-0.02em] text-[var(--color-ink)]"
            style={{ opacity: out }}
          >
            {missing.conclusion} <Signal>{missing.conclusionSignal}</Signal>
            {missing.conclusionTail}
          </p>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
