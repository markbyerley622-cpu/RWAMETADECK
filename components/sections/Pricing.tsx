"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal, Takeaway } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { pricing } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 06 — PRICING
 *
 * Two arguments, and they belong together because the second is only credible
 * once the first is on screen.
 *
 * First: the collateral loop. Six steps that CLOSE — the hedge feeds back into
 * the price, which is why it is drawn as a return path rather than a list. A
 * chain that ends is a process; a chain that returns is a live system, and the
 * distinction is the entire technical claim.
 *
 * Second: why neither incumbent can run that loop. A credit desk owns the left
 * half of it, a public pool owns the right half, and the instrument needs both.
 * That is not a slur on either — it is a structural observation, and it reads
 * better as three aligned inventories than as a competitor table.
 */
export function Pricing() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const loop = scrub ? range(p, 0.06, 0.5) : 1;
  const close = scrub ? range(p, 0.44, 0.58) : 1;
  const compare = scrub ? range(p, 0.56, 0.88) : 1;
  const out = scrub ? range(p, 0.88, 1) : 1;

  return (
    <Scene
      sceneRef={ref}
      id="pricing"
      index="06"
      title="Credit and collateral in one loop"
      height="400vh"
    >
      <SceneStage>
        <SceneShell>
          <SceneHead index="06" eyebrow={pricing.eyebrow} lede={pricing.lede} size="h2">
            {pricing.headline}
          </SceneHead>

          {/* ---------------- the loop ---------------- */}
          <div className="relative mt-[clamp(1.5rem,3.5vh,2.5rem)]">
            <ol className="grid gap-x-[clamp(0.6rem,1.4vw,1.25rem)] gap-y-5 sm:grid-cols-2 lg:grid-cols-6">
              {pricing.loop.map((step, i) => {
                const on = range(loop, i * 0.15, i * 0.15 + 0.28);
                const live = on > 0.7;
                return (
                  <li key={step.k} className="relative">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "drk-mono text-[0.66rem] transition-colors",
                          TW.state,
                          live ? "text-[var(--color-signal)]" : "text-[var(--color-faint)]",
                        )}
                      >
                        {step.n}
                      </span>
                      {/* connector to the next node */}
                      {i < pricing.loop.length - 1 && (
                        <span
                          aria-hidden
                          className="hidden h-px flex-1 bg-[var(--color-hairline)] lg:block"
                        >
                          <span
                            className="block h-full bg-[var(--color-signal)]"
                            style={{ width: `${on * 100}%` }}
                          />
                        </span>
                      )}
                    </div>

                    <p
                      className={cn(
                        "mt-2.5 text-[clamp(0.92rem,1.15vw,1.05rem)] font-semibold leading-tight tracking-[-0.01em] transition-colors",
                        TW.state,
                        live ? "text-[var(--color-ink)]" : "text-[var(--color-muted)]",
                      )}
                      style={{ transform: `translateY(${(1 - on) * 8}px)`, opacity: 0.45 + on * 0.55 }}
                    >
                      {step.label}
                    </p>
                    <p
                      className="mt-1 text-[0.78rem] leading-snug text-[var(--color-faint)]"
                      style={{ opacity: 0.3 + on * 0.7 }}
                    >
                      {step.note}
                    </p>
                  </li>
                );
              })}
            </ol>

            {/* the return path — what makes it a loop rather than a list */}
            <div
              className="mt-4 flex items-center gap-3"
              style={{ opacity: close }}
            >
              <span aria-hidden className="text-[var(--color-signal)]">↺</span>
              <span aria-hidden className="h-px flex-1 bg-[var(--color-signal-deep)]" />
              <span className="drk-label whitespace-nowrap text-[var(--color-signal)]">
                The hedge feeds back into the price — continuously
              </span>
              <span aria-hidden className="h-px flex-1 bg-[var(--color-signal-deep)]" />
            </div>
          </div>

          {/* ---------------- why neither incumbent runs it ---------------- */}
          <div
            className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid gap-x-[clamp(1rem,2.5vw,2.5rem)] gap-y-6 lg:grid-cols-3"
            style={{ opacity: 0.3 + compare * 0.7 }}
          >
            {pricing.incumbents.map((inc, i) => {
              const on = range(compare, i * 0.16, i * 0.16 + 0.4);
              return (
                <div key={inc.k} style={{ opacity: 0.45 + on * 0.55 }}>
                  <h4 className="border-b border-[var(--color-hairline-strong)] pb-2 text-[clamp(0.98rem,1.35vw,1.2rem)] font-semibold tracking-[-0.015em] text-[var(--color-muted)]">
                    {inc.who}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                    {inc.has.map((h) => (
                      <li
                        key={h}
                        className="drk-label border border-[var(--color-hairline-strong)] px-2 py-1 text-[var(--color-muted)]"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex gap-2 text-[0.84rem] leading-snug text-[var(--color-warn)]">
                    <span aria-hidden>—</span>
                    <span>{inc.lacks}</span>
                  </p>
                </div>
              );
            })}

            {/* DRK: the same inventory shape, complete */}
            <div style={{ opacity: 0.45 + range(compare, 0.36, 0.8) * 0.55 }}>
              <h4 className="border-b border-[var(--color-hairline-signal)] pb-2 text-[clamp(0.98rem,1.35vw,1.2rem)] font-semibold tracking-[-0.015em] text-[var(--color-signal)]">
                {pricing.drk.who}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                {pricing.drk.has.map((h) => (
                  <li
                    key={h}
                    className="drk-label border border-[var(--color-hairline-signal)] bg-[color-mix(in_srgb,var(--color-signal)_8%,transparent)] px-2 py-1 text-[var(--color-ink-soft)]"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.84rem] leading-snug text-[var(--color-muted)]">
                {pricing.drk.note}
              </p>
            </div>
          </div>

          <Takeaway className="mt-[clamp(1.25rem,3vh,2rem)]">
            <span style={{ opacity: out }}>
              {pricing.conclusion} <Signal>{pricing.conclusionSignal}</Signal>
            </span>
          </Takeaway>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
