"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal, Takeaway } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { expansion } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 12 — EXPANSION
 *
 * Two things that belong on one scene: where the same rail goes next, and how
 * it earns. Separating them made the commercial model read as a pitch; together
 * they read as one economic argument — the infrastructure is reusable, and the
 * revenue lines are the ways reuse is captured.
 *
 * The hops widen as they go: each successive node is drawn slightly heavier
 * than the last, so the run reads as compounding rather than as a list of five
 * equivalent opportunities.
 *
 * The commercial block is deliberately plain. A rate card rendered as a
 * showpiece looks like it is hiding something.
 */
export function Expansion() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const hops = scrub ? range(p, 0.06, 0.44) : 1;
  const assets = scrub ? range(p, 0.4, 0.58) : 1;
  const commercial = scrub ? range(p, 0.56, 0.9) : 1;
  const out = scrub ? range(p, 0.9, 1) : 1;

  return (
    <Scene
      sceneRef={ref}
      id="expansion"
      index="12"
      title="Built once, deployed repeatedly"
      height="400vh"
    >
      <SceneStage>
        <SceneShell>
          <SceneHead index="12" eyebrow={expansion.eyebrow} lede={expansion.lede} size="h2">
            {expansion.headline}
          </SceneHead>

          {/* ---------------- the hops ---------------- */}
          <ol className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid gap-x-[clamp(0.6rem,1.4vw,1.25rem)] gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
            {expansion.hops.map((hop, i) => {
              const on = range(hops, i * 0.17, i * 0.17 + 0.3);
              const live = on > 0.7;
              // Each successive node is drawn heavier: the run compounds.
              const weight = 1 + i * 0.5;
              return (
                <li key={hop.k} style={{ opacity: 0.3 + on * 0.7 }}>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "drk-mono text-[0.66rem] transition-colors",
                        TW.state,
                        live ? "text-[var(--color-signal)]" : "text-[var(--color-faint)]",
                      )}
                    >
                      {hop.n}
                    </span>
                    <span aria-hidden className="hidden h-px flex-1 bg-[var(--color-hairline)] lg:block">
                      <span
                        className="block h-full bg-[var(--color-signal)]"
                        style={{ width: `${on * 100}%` }}
                      />
                    </span>
                  </div>

                  <span
                    aria-hidden
                    className={cn("mt-3 mb-3 block rounded-full transition-all", TW.state)}
                    style={{
                      height: `${weight * 2}px`,
                      width: `${18 + i * 9}px`,
                      background: live ? "var(--color-signal)" : "var(--color-hairline-strong)",
                      boxShadow: live ? "0 0 12px 0 rgba(0,224,96,0.5)" : "none",
                    }}
                  />

                  <p
                    className={cn(
                      "text-[clamp(0.92rem,1.15vw,1.05rem)] font-semibold leading-tight tracking-[-0.01em] transition-colors",
                      TW.state,
                      live ? "text-[var(--color-ink)]" : "text-[var(--color-muted)]",
                    )}
                  >
                    {hop.name}
                  </p>
                  <p className="mt-1.5 text-[0.8rem] leading-snug text-[var(--color-muted)]">
                    {hop.note}
                  </p>
                </li>
              );
            })}
          </ol>

          {/* ---------------- what rides the rail ---------------- */}
          <div
            className="mt-[clamp(1.25rem,3vh,2rem)] flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[var(--color-hairline)] py-[clamp(0.75rem,1.8vh,1.15rem)]"
            style={{ opacity: 0.3 + assets * 0.7 }}
          >
            <span className="drk-label shrink-0 text-[var(--color-signal)]">Supports</span>
            {expansion.assets.map((asset) => (
              <span
                key={asset}
                className="drk-label border border-[var(--color-hairline)] px-2.5 py-1 text-[var(--color-ink-soft)]"
              >
                {asset}
              </span>
            ))}
          </div>

          {/* ---------------- how it earns ---------------- */}
          <div
            className="mt-[clamp(1.25rem,3vh,2rem)]"
            style={{ opacity: 0.3 + commercial * 0.7 }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h4 className="text-[clamp(1.05rem,1.5vw,1.35rem)] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                {expansion.commercial.title}
              </h4>
              <p className="max-w-[58ch] text-[0.8rem] leading-snug text-[var(--color-faint)]">
                {expansion.commercial.note}
              </p>
            </div>

            <ul className="mt-3 grid gap-x-[clamp(1rem,2.5vw,2.5rem)] sm:grid-cols-2 lg:grid-cols-3">
              {expansion.commercial.lines.map((line, i) => {
                const on = range(commercial, i * 0.11, i * 0.11 + 0.32);
                return (
                  <li
                    key={line.k}
                    className={cn("drk-row py-[clamp(0.5rem,1.2vh,0.8rem)] transition-opacity", TW.state)}
                    style={{ opacity: 0.4 + on * 0.6 }}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[clamp(0.9rem,1.1vw,1.02rem)] font-medium leading-tight text-[var(--color-ink-soft)]">
                        {line.name}
                      </span>
                      <span className="drk-label shrink-0 text-[var(--color-signal-mid)]">
                        {line.kind}
                      </span>
                    </div>
                    <p className="mt-1 text-[0.8rem] leading-snug text-[var(--color-muted)]">
                      {line.note}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          <Takeaway className="mt-[clamp(1.25rem,3vh,2rem)]">
            <span style={{ opacity: out }}>
              {expansion.conclusion} <Signal>{expansion.conclusionSignal}</Signal>
            </span>
          </Takeaway>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
