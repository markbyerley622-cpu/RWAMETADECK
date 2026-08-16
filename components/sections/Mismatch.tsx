"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal, Takeaway } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { mismatch } from "@/content/deck";
import { cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 03 — THE MISMATCH
 *
 * The two designs are rendered as two walls advancing on each other, with their
 * assumptions written on the facing edges. Line 1 on the left contradicts line 1
 * on the right; line 2 contradicts line 2; and so on down all four rows.
 *
 * The rows are paired deliberately — "anyone may hold the asset" sits directly
 * opposite "whitelisted holders only". Reading across a row IS the argument, so
 * a viewer who reads nothing else still gets it.
 *
 * The centre seam carries the verdict. It is the only thing between them.
 */
export function Mismatch() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const walls = scrub ? range(p, 0.08, 0.42) : 1;
  const rows = scrub ? range(p, 0.3, 0.76) : 1;
  const verdict = scrub ? range(p, 0.72, 0.92) : 1;
  const out = scrub ? range(p, 0.9, 1) : 1;

  const left = mismatch.permissionless;
  const right = mismatch.regulated;

  return (
    <Scene
      sceneRef={ref}
      id="mismatch"
      index="03"
      title="Two designs that cannot reconcile"
      height="320vh"
    >
      <SceneStage>
        <SceneShell>
          <SceneHead index="03" eyebrow={mismatch.eyebrow} lede={mismatch.lede} size="h2">
            {mismatch.headline}
          </SceneHead>

          {/* ---------------- the two walls ---------------- */}
          <div className="mt-[clamp(1.75rem,4vh,2.75rem)]">
            {/* headers */}
            <div className="grid items-end gap-3 lg:grid-cols-[1fr_auto_1fr]">
              <WallHead
                title={left.title}
                sub={left.sub}
                tone="dim"
                align="left"
                shift={(1 - walls) * -28}
              />
              <span aria-hidden className="hidden lg:block lg:w-[clamp(3rem,7vw,7rem)]" />
              <WallHead
                title={right.title}
                sub={right.sub}
                tone="signal"
                align="right"
                shift={(1 - walls) * 28}
              />
            </div>

            {/* the four contradicting rows */}
            <ul className="mt-2">
              {left.items.map((item, i) => {
                const on = range(rows, i * 0.16, i * 0.16 + 0.34);
                return (
                  <li
                    key={item}
                    className={cn(
                      "drk-row grid items-center gap-x-3 gap-y-1 py-[clamp(0.65rem,1.6vh,1rem)] transition-opacity lg:grid-cols-[1fr_auto_1fr]",
                      TW.state,
                    )}
                    style={{ opacity: 0.35 + on * 0.65 }}
                  >
                    <span
                      className="text-[clamp(0.9rem,1.15vw,1.05rem)] leading-snug text-[var(--color-muted)] lg:text-right"
                      style={{ transform: `translateX(${(1 - on) * -14}px)` }}
                    >
                      {item}
                    </span>

                    {/* the seam: two marks that never meet */}
                    <span
                      aria-hidden
                      className="hidden items-center justify-center gap-1 lg:flex lg:w-[clamp(3rem,7vw,7rem)]"
                    >
                      <span
                        className="block h-px bg-[var(--color-dim)] transition-all"
                        style={{ width: 8 + on * 10 }}
                      />
                      <span
                        className="block size-1 rotate-45 transition-colors"
                        style={{
                          background: on > 0.75 ? "var(--color-warn)" : "var(--color-hairline-strong)",
                        }}
                      />
                      <span
                        className="block h-px bg-[var(--color-signal-deep)] transition-all"
                        style={{ width: 8 + on * 10 }}
                      />
                    </span>

                    <span
                      className="text-[clamp(0.9rem,1.15vw,1.05rem)] leading-snug text-[var(--color-ink-soft)]"
                      style={{ transform: `translateX(${(1 - on) * 14}px)` }}
                    >
                      {right.items[i]}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ---------------- the verdict ---------------- */}
          <div
            className="mt-[clamp(1.25rem,3vh,2rem)] flex items-center justify-center gap-4"
            style={{ opacity: verdict }}
          >
            <span aria-hidden className="h-px flex-1 bg-[var(--color-hairline)]" />
            <span className="drk-label whitespace-nowrap text-[var(--color-warn)]">
              No configuration satisfies both
            </span>
            <span aria-hidden className="h-px flex-1 bg-[var(--color-hairline)]" />
          </div>

          <Takeaway className="mt-[clamp(1rem,2.5vh,1.6rem)]" align="center">
            <span style={{ opacity: out }}>
              {mismatch.conclusion} <Signal>{mismatch.conclusionSignal}</Signal>
            </span>
          </Takeaway>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}

/* -------------------------------------------------------------------------- */

function WallHead({
  title,
  sub,
  tone,
  align,
  shift,
}: {
  title: string;
  sub: string;
  tone: "dim" | "signal";
  align: "left" | "right";
  shift: number;
}) {
  return (
    <div
      className={cn("border-b pb-3", align === "right" ? "lg:text-right" : "lg:text-left")}
      style={{
        transform: `translateX(${shift}px)`,
        borderColor: tone === "signal" ? "var(--color-hairline-signal)" : "var(--color-hairline-strong)",
      }}
    >
      <span
        className={cn(
          "drk-label",
          tone === "signal" ? "text-[var(--color-signal)]" : "text-[var(--color-faint)]",
        )}
      >
        {sub}
      </span>
      <h4 className="mt-2 text-[clamp(1rem,1.5vw,1.3rem)] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
        {title}
      </h4>
    </div>
  );
}
