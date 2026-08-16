"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { transaction } from "@/content/deck";
import { activeIndex, cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 10 — EXECUTION
 *
 * The proof that the previous five scenes describe one machine and not five
 * ideas. A single ticket enters and is carried all the way through.
 *
 * The ticket stays on screen the entire time. That is the whole design: the
 * viewer can always see WHAT is being worked while watching WHERE it is, so the
 * seven steps read as one object moving rather than as seven bullet points.
 * The ticket's own status line updates as it goes.
 *
 * Step 03 is the payoff. The engine looks at its own balance sheet and declines
 * it — and still fills the order. A desk that could only quote principal would
 * have had to pass, and that contrast is the argument for having a router at
 * all.
 */
export function Transaction() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const enter = scrub ? range(p, 0.03, 0.14) : 1;
  const runP = scrub ? range(p, 0.14, 0.9) : 1;
  const out = scrub ? range(p, 0.9, 1) : 1;

  const step = scrub ? activeIndex(runP, transaction.steps.length) : transaction.steps.length - 1;
  const done = scrub ? runP >= 0.98 : true;

  return (
    <Scene
      sceneRef={ref}
      id="transaction"
      index="10"
      title="A transaction through the system"
      height="440vh"
    >
      <SceneStage>
        <SceneShell>
          <SceneHead index="10" eyebrow={transaction.eyebrow} lede={transaction.lede} size="h2">
            {transaction.headline}
          </SceneHead>

          <div className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid gap-x-[clamp(1.5rem,3.5vw,3.5rem)] gap-y-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
            {/* ---------------- the ticket: present the whole way ---------------- */}
            <div
              className="lg:sticky lg:top-[clamp(6rem,14vh,9rem)] lg:self-start"
              style={{ opacity: enter, transform: `translateY(${(1 - enter) * 16}px)` }}
            >
              <div className="drk-surface p-[clamp(1rem,2.2vh,1.4rem)]">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--color-hairline)] pb-2.5">
                  <span className="drk-label text-[var(--color-warn)]">{transaction.ticket.side}</span>
                  <span className="drk-label">TICKET</span>
                </div>

                <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--color-ink)] drk-tnum">
                  {transaction.ticket.size}
                </p>
                <p className="mt-2 text-[0.86rem] leading-snug text-[var(--color-muted)]">
                  {transaction.ticket.asset}
                </p>
                <p className="drk-label mt-1">{transaction.ticket.timing}</p>

                {/* live status — the ticket knows where it is */}
                <div className="mt-4 border-t border-[var(--color-hairline)] pt-3">
                  <span className="drk-label block">Status</span>
                  <span className="mt-1.5 flex items-center gap-2">
                    <span
                      aria-hidden
                      className={cn(
                        "size-1.5 shrink-0 rounded-full",
                        done ? "bg-[var(--color-signal-mid)]" : "bg-[var(--color-signal)]",
                      )}
                      style={{ boxShadow: done ? "none" : "0 0 10px 0 rgba(0,224,96,0.7)" }}
                    />
                    <span className="drk-mono text-[0.82rem] text-[var(--color-signal)]">
                      {done ? "SETTLED" : transaction.steps[step].stage.toUpperCase()}
                    </span>
                  </span>
                  <div
                    aria-hidden
                    className="mt-3 h-px w-full bg-[var(--color-hairline)]"
                  >
                    <div
                      className="h-full bg-[var(--color-signal)]"
                      style={{
                        width: `${((step + 1) / transaction.steps.length) * 100}%`,
                        transition: "width 420ms cubic-bezier(0.16,0.84,0.24,1)",
                      }}
                    />
                  </div>
                  <span className="drk-mono mt-2 block text-[0.66rem] text-[var(--color-faint)]">
                    {String(step + 1).padStart(2, "0")} /{" "}
                    {String(transaction.steps.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>

            {/* ---------------- the run ---------------- */}
            <ol>
              {transaction.steps.map((s, i) => {
                const isPast = i < step;
                const isNow = i === step;
                const live = isPast || isNow;
                return (
                  <li
                    key={s.k}
                    className={cn(
                      "drk-row grid items-baseline gap-x-4 gap-y-1 py-[clamp(0.55rem,1.4vh,0.95rem)] transition-opacity lg:grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)_minmax(0,11rem)]",
                      TW.state,
                    )}
                    style={{ opacity: isNow ? 1 : isPast ? 0.62 : 0.26 }}
                  >
                    <span className="flex items-baseline gap-2.5">
                      <span
                        className={cn(
                          "drk-mono shrink-0 text-[0.66rem] transition-colors",
                          TW.state,
                          live ? "text-[var(--color-signal)]" : "text-[var(--color-dim)]",
                        )}
                      >
                        {s.n}
                      </span>
                      <span
                        className={cn(
                          "text-[clamp(0.92rem,1.15vw,1.05rem)] font-semibold leading-tight tracking-[-0.01em] transition-colors",
                          TW.state,
                          isNow ? "text-[var(--color-ink)]" : "text-[var(--color-muted)]",
                        )}
                      >
                        {s.stage}
                      </span>
                    </span>

                    <span className="text-[0.88rem] leading-snug text-[var(--color-muted)]">
                      {s.action}
                    </span>

                    <span
                      className={cn(
                        "drk-label transition-colors lg:text-right",
                        TW.state,
                        isNow ? "text-[var(--color-signal)]" : "text-[var(--color-faint)]",
                      )}
                    >
                      {s.out}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <p
            className="mt-[clamp(1.25rem,3vh,2rem)] border-t border-[var(--color-hairline)] pt-[clamp(0.9rem,2vh,1.4rem)] text-[clamp(1rem,1.9vw,1.5rem)] font-medium leading-snug tracking-[-0.02em] text-[var(--color-ink)]"
            style={{ opacity: out }}
          >
            {transaction.conclusion} <Signal>{transaction.conclusionSignal}</Signal>
          </p>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
