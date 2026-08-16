"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal, Takeaway } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { gap } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 02 — THE GAP
 *
 * The argument is asymmetry, so the composition is asymmetric. The left column
 * fills in — every line lights, every marker is live. The right column is
 * populated with the same rhythm but never lights: its markers stay dead and
 * its text stays muted.
 *
 * The viewer registers the imbalance before reading a word of it. That is the
 * point: one side of this market was built and the other was not.
 *
 * Then the compounding chain runs underneath, because "it doesn't trade" is an
 * inconvenience and "it constrains the programme" is a reason to act.
 */
export function Gap() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const columns = scrub ? range(p, 0.08, 0.5) : 1;
  const chain = scrub ? range(p, 0.52, 0.86) : 1;
  const out = scrub ? range(p, 0.88, 1) : 1;

  return (
    <Scene sceneRef={ref} id="gap" index="02" title="Issued well, then barely traded" height="340vh">
      <SceneStage>
        <SceneShell>
          <SceneHead index="02" eyebrow={gap.eyebrow} lede={gap.lede} size="h2">
            {gap.headline}
            <br />
            <Signal>{gap.headlineSignal}</Signal>
          </SceneHead>

          {/* ---------------- the asymmetry ---------------- */}
          <div className="mt-[clamp(1.75rem,4vh,2.75rem)] grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-8 lg:grid-cols-2">
            <Column
              title={gap.works.title}
              items={gap.works.items}
              progress={columns}
              live
            />
            <Column
              title={gap.fails.title}
              items={gap.fails.items}
              progress={columns}
              live={false}
            />
          </div>

          {/* ---------------- why it is expensive ---------------- */}
          <ol
            className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid gap-px overflow-hidden border-y border-[var(--color-hairline)] sm:grid-cols-2 lg:grid-cols-4"
            style={{ opacity: 0.35 + chain * 0.65 }}
          >
            {gap.chain.map((step, i) => {
              const on = range(chain, i * 0.2, i * 0.2 + 0.34);
              return (
                <li
                  key={step.k}
                  className={cn(
                    "relative py-[clamp(0.85rem,2vh,1.2rem)] transition-colors lg:pr-6",
                    TW.state,
                  )}
                  style={{ opacity: 0.4 + on * 0.6 }}
                >
                  {/* the descending stair: each step sits a little lower */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-px bg-[var(--color-warn)] transition-all"
                    style={{ width: `${on * 100}%`, opacity: 0.5 }}
                  />
                  <span className="drk-mono text-[0.66rem] text-[var(--color-faint)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1.5 text-[clamp(0.95rem,1.3vw,1.1rem)] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-ink)]">
                    {step.label}
                  </p>
                  <p className="mt-1.5 max-w-[30ch] text-[0.84rem] leading-snug text-[var(--color-muted)]">
                    {step.note}
                  </p>
                </li>
              );
            })}
          </ol>

          <Takeaway className="mt-[clamp(1.25rem,3vh,2rem)]" >
            <span style={{ opacity: out }}>
              {gap.conclusion} <Signal>{gap.conclusionSignal}</Signal>
            </span>
          </Takeaway>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * One side of the asymmetry.
 *
 * `live` is the whole component. The two columns share layout, rhythm and item
 * count; only the markers and the text weight differ. A dead marker beside a
 * live one, five times, is a more legible argument than any amount of copy
 * about liquidity being absent.
 */
function Column({
  title,
  items,
  progress,
  live,
}: {
  title: string;
  items: readonly string[];
  progress: number;
  live: boolean;
}) {
  return (
    <div>
      <div className="flex items-baseline gap-3 border-b border-[var(--color-hairline)] pb-3">
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            live
              ? "bg-[var(--color-signal)] shadow-[0_0_10px_0_rgba(0,224,96,0.7)]"
              : "bg-[var(--color-dim)]",
          )}
        />
        <h4
          className={cn(
            "text-[clamp(1.05rem,1.6vw,1.35rem)] font-semibold tracking-[-0.015em]",
            live ? "text-[var(--color-ink)]" : "text-[var(--color-warn)]",
          )}
        >
          {title}
        </h4>
      </div>

      <ul className="mt-1">
        {items.map((item, i) => {
          const on = range(progress, i * 0.14, i * 0.14 + 0.3);
          return (
            <li
              key={item}
              className={cn("drk-row flex items-start gap-3 py-[clamp(0.6rem,1.4vh,0.9rem)] transition-colors", TW.state)}
              style={{ opacity: 0.4 + on * 0.6 }}
            >
              <span
                aria-hidden
                className={cn(
                  "mt-[0.55rem] block h-px shrink-0 transition-all",
                  TW.state,
                  live ? "bg-[var(--color-signal)]" : "bg-[var(--color-dim)]",
                )}
                style={{ width: live ? 10 + on * 12 : 10 }}
              />
              <span
                className={cn(
                  "text-[clamp(0.92rem,1.15vw,1.05rem)] leading-snug",
                  live ? "text-[var(--color-ink-soft)]" : "text-[var(--color-muted)]",
                )}
              >
                {item}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
