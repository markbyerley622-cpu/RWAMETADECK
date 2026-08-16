"use client";

import { useRef } from "react";
import { Scene, SceneStage, SceneShell } from "@/components/deck/Scene";
import { StatusNote } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { intro, status, brand } from "@/content/deck";
import { range } from "@/lib/utils";

/**
 * SCENE 01 — THE OPENING
 *
 * The whole deck is one reversal, and the opening states it as one: a claim
 * everyone agrees with, then the clause that undoes it.
 *
 * "Tokenisation solved issuance." arrives alone and holds — long enough to read
 * as the whole statement. Then the second line wipes in beneath it and the
 * first recedes. The viewer is not reading a headline; they are watching a
 * sentence turn.
 *
 * Nothing else may appear until that turn has landed.
 */
export function Intro() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const first = scrub ? range(p, 0.0, 0.1) : 1;
  const turn = scrub ? range(p, 0.24, 0.46) : 1;
  const settle = scrub ? range(p, 0.5, 0.68) : 1;
  const tail = scrub ? range(p, 0.7, 0.9) : 1;

  return (
    <Scene sceneRef={ref} id="intro" index="01" title="Tokenisation solved issuance" height="260vh">
      <SceneStage>
        <SceneShell>
          <div
            className="flex items-center gap-3"
            style={{ opacity: first }}
          >
            <span aria-hidden className="h-px w-6 shrink-0 bg-[var(--color-signal)]" />
            <span className="drk-label text-[var(--color-signal)]">{intro.eyebrow}</span>
          </div>

          {/* ---------- the reversal ---------- */}
          <div className="mt-[clamp(1.5rem,4vh,2.75rem)]">
            {/* Line one holds the frame alone, then steps back so the
                contradiction below it is the thing being read. */}
            <p
              className="drk-display text-[clamp(2.4rem,6.4vw,5.6rem)]"
              style={{
                opacity: 0.24 + first * (1 - turn * 0.55) * 0.76,
                transition: "opacity 120ms linear",
              }}
            >
              {intro.line1}{" "}
              <span className="text-[var(--color-muted)]">{intro.line1b}</span>
            </p>

            <div className="mt-[clamp(0.35rem,1vh,0.75rem)] overflow-hidden">
              <p
                className="drk-display text-[clamp(2.4rem,6.4vw,5.6rem)]"
                style={{
                  transform: `translateY(${(1 - turn) * 104}%)`,
                  opacity: turn,
                }}
              >
                {intro.line2}{" "}
                <span className="text-[var(--color-signal)]">{intro.line2b}</span>
              </p>
            </div>
          </div>

          {/* ---------- who resolves it ---------- */}
          <div
            className="mt-[clamp(1.75rem,4vh,3rem)] max-w-[54ch]"
            style={{ opacity: settle, transform: `translateY(${(1 - settle) * 14}px)` }}
          >
            <span aria-hidden className="mb-[clamp(1.1rem,2.2vh,1.6rem)] block h-px w-12 bg-[var(--color-signal)]" />
            <p className="text-[var(--step-lead)] leading-relaxed text-[var(--color-ink-soft)]">
              {intro.lede}
            </p>
          </div>

          {/* ---------- the three words the senior developer chose ---------- */}
          <div
            className="mt-[clamp(1.5rem,3.5vh,2.5rem)] flex flex-wrap items-center gap-x-1 gap-y-2"
            style={{ opacity: tail }}
          >
            {intro.pillars.map((pillar, i) => (
              <span key={pillar} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden className="px-3 text-[var(--color-signal)] sm:px-4">
                    ·
                  </span>
                )}
                <span className="drk-label text-[var(--color-ink-soft)]">{pillar}</span>
              </span>
            ))}
          </div>

          <StatusNote className="mt-[clamp(2.25rem,5.5vh,3.5rem)] max-w-[64ch]">
            <span className="text-[var(--color-muted)]">{brand.deck} — opportunity brief.</span>{" "}
            {status.full}
          </StatusNote>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
