"use client";

import { Scene, SceneStage, SceneShell } from "@/components/deck/Scene";
import { Reveal, MaskLine } from "@/components/motion/Reveal";
import { StatusNote } from "@/components/ui/primitives";
import { close, status, brand } from "@/content/deck";

/**
 * SCENE 13 — THE CLOSE
 *
 * Three lines, and the third is the only green thing on screen.
 *
 * This scene does not scrub. Everything else in the deck is driven by scroll
 * position; the close arrives on entry and stays, because the viewer has
 * finished travelling and the last thing they should be doing is operating a
 * mechanism. It composes its own bottom edge, so no instrument strip.
 *
 * The starting points are labelled PROPOSED, NOT AGREED in the eyebrow and the
 * status line is repeated in full underneath. Both are deliberate: this is the
 * screen most likely to be forwarded on its own.
 */
export function Close() {
  return (
    <Scene id="close" index="13" title="The connecting layer" height="100vh">
      {/* The close is the one composition taller than a viewport — three
          display lines, five starting points and two contact blocks. It flows
          rather than pinning, so none of it is clipped. */}
      <SceneStage strip={false} pin={false}>
        <SceneShell>
          {/* ---------------- the thesis ----------------
              The measure is set in rem, not ch: `ch` resolves against the
              WRAPPER's font-size, not the display size inside it, so a ch-based
              max-width collapses these lines into a narrow column. */}
          <div className="max-w-[54rem]">
            <MaskLine>
              <span className="drk-display block text-[clamp(1.5rem,3.3vw,2.9rem)]">
                {close.line1}
              </span>
            </MaskLine>
            <MaskLine delay={0.1}>
              <span className="drk-display block text-[clamp(1.5rem,3.3vw,2.9rem)]">
                {close.line2}
              </span>
            </MaskLine>
            <MaskLine delay={0.22}>
              <span className="drk-display block text-[clamp(1.5rem,3.3vw,2.9rem)] text-[var(--color-signal)]">
                {close.line3}
              </span>
            </MaskLine>
            <MaskLine delay={0.3}>
              <span className="drk-display block text-[clamp(1.5rem,3.3vw,2.9rem)] text-[var(--color-signal)]">
                {close.line4}
              </span>
            </MaskLine>
          </div>

          <Reveal delay={0.34}>
            <span aria-hidden className="mt-[clamp(1.75rem,4vh,3rem)] block h-px w-full bg-[var(--color-hairline)]" />
          </Reveal>

          <div className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            {/* ---------------- starting points ---------------- */}
            <Reveal delay={0.4}>
              <span className="drk-label block text-[var(--color-signal)]">
                {close.startingPoints.sub}
              </span>
              <h4 className="mt-2 text-[clamp(1.05rem,1.5vw,1.35rem)] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                {close.startingPoints.title}
              </h4>

              <ol className="mt-3">
                {close.startingPoints.items.map((item, i) => (
                  <li
                    key={item.k}
                    className="drk-row flex items-baseline gap-3 py-[clamp(0.5rem,1.2vh,0.8rem)]"
                  >
                    <span className="drk-mono shrink-0 text-[0.66rem] text-[var(--color-faint)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[clamp(0.92rem,1.15vw,1.05rem)] font-medium leading-tight text-[var(--color-ink-soft)]">
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[0.82rem] leading-snug text-[var(--color-muted)]">
                        {item.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* ---------------- contacts ---------------- */}
            <Reveal delay={0.48}>
              <span className="drk-label block">Contact</span>
              <ul className="mt-3 flex flex-col gap-4">
                {close.contacts.map((c) => (
                  <li key={c.k} className="drk-note py-1">
                    <span className="block text-[clamp(1.05rem,1.4vw,1.25rem)] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                      {c.name}
                    </span>
                    <ul className="mt-1.5">
                      {c.lines.map((l) => (
                        <li key={l.label} className="flex gap-3">
                          <span className="drk-label w-[4.5rem] shrink-0">{l.label}</span>
                          <span className="drk-mono text-[0.86rem] text-[var(--color-muted)]">
                            {l.value}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>

              <StatusNote className="mt-6">{status.full}</StatusNote>
            </Reveal>
          </div>

          {/* ---------------- the bottom edge ---------------- */}
          <Reveal delay={0.56}>
            <div className="mt-[clamp(1.75rem,4vh,3rem)] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[var(--color-hairline)] pt-4">
              <span className="font-[family-name:var(--font-display)] text-[1.15rem] font-bold tracking-[-0.05em] text-[var(--color-ink)]">
                DRK<span className="text-[var(--color-signal)]">.</span>
              </span>
              <span className="drk-label">{brand.discipline}</span>
              <span className="drk-label">{brand.confidentiality}</span>
            </div>
          </Reveal>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
