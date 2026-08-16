"use client";

import { useEffect, useRef, useState } from "react";
import { Scene, SceneStage, SceneShell, SceneHead } from "@/components/deck/Scene";
import { Signal } from "@/components/ui/primitives";
import { useSceneNarrative } from "@/hooks/useScene";
import { engine } from "@/content/deck";
import { activeIndex, cn, range } from "@/lib/utils";
import { TW } from "@/lib/motion";

/**
 * SCENE 05 — THE ENGINE
 *
 * The moat, and the one scene that must not be a grid of seven cards.
 *
 * Seven cards say "we offer seven services", which is the opposite of the
 * claim. The claim is that there is a LAYER ABOVE the seven that picks between
 * them per transaction — so the composition is a decision, not a menu:
 *
 *      inputs  ->  [ router ]  ->  one route lit, six dark
 *
 * Scroll cycles the selection. Every cycle re-lights a different route while
 * the inputs and the router stay exactly where they are, so what the viewer
 * watches change is the OUTPUT of a fixed system. On desktop they can also
 * select a route directly and read why it would be chosen; a manual selection
 * releases when the scroll moves on.
 *
 * The capital note is the last beat rather than its own scene: capital widens
 * the set of branches the router may select and changes nothing else about the
 * architecture.
 */
export function Engine() {
  const ref = useRef<HTMLElement>(null);
  const { p, scrub } = useSceneNarrative(ref);

  const inputs = scrub ? range(p, 0.05, 0.28) : 1;
  const core = scrub ? range(p, 0.2, 0.36) : 1;
  const cycleP = scrub ? range(p, 0.34, 0.86) : 1;
  const capital = scrub ? range(p, 0.86, 1) : 1;

  const scrollRoute = scrub ? activeIndex(cycleP, engine.routes.length) : 0;

  /* Manual selection, released whenever the scroll moves the cycle on. */
  const [pinned, setPinned] = useState<number | null>(null);
  const lastScroll = useRef(scrollRoute);
  useEffect(() => {
    if (lastScroll.current !== scrollRoute) {
      lastScroll.current = scrollRoute;
      setPinned(null);
    }
  }, [scrollRoute]);

  const selected = pinned ?? scrollRoute;
  const route = engine.routes[selected];

  return (
    <Scene sceneRef={ref} id="engine" index="05" title="How an asset is made liquid" height="460vh">
      <SceneStage>
        <SceneShell>
          <SceneHead index="05" eyebrow={engine.eyebrow} lede={engine.lede} size="h2" rule={false}>
            {engine.headline}
            <br />
            <Signal>{engine.headlineSignal}</Signal>
          </SceneHead>

          <div className="mt-[clamp(1rem,2.4vh,1.75rem)] grid items-start gap-x-[clamp(1rem,2.5vw,2.5rem)] gap-y-5 lg:grid-cols-[minmax(0,0.78fr)_auto_minmax(0,1.12fr)]">
            {/* ---------------- inputs the router reads ---------------- */}
            <div>
              <span className="drk-label block border-b border-[var(--color-hairline)] pb-2 text-[var(--color-faint)]">
                What the router reads
              </span>
              <ul className="mt-1">
                {engine.inputs.map((input, i) => {
                  const on = range(inputs, i * 0.11, i * 0.11 + 0.26);
                  const live = on > 0.7;
                  return (
                    <li
                      key={input.k}
                      className={cn("drk-row flex items-baseline gap-2.5 py-[clamp(0.26rem,0.68vh,0.42rem)] transition-opacity", TW.state)}
                      style={{ opacity: 0.4 + on * 0.6 }}
                    >
                      <span
                        aria-hidden
                        className={cn("block size-1 shrink-0 rounded-full transition-colors", TW.state)}
                        style={{
                          background: live ? "var(--color-signal)" : "var(--color-hairline-strong)",
                          boxShadow: live ? "0 0 8px 0 rgba(0,224,96,0.7)" : "none",
                        }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[clamp(0.86rem,1.05vw,0.98rem)] font-medium leading-tight text-[var(--color-ink-soft)]">
                          {input.label}
                        </span>
                        <span className="mt-0.5 block text-[0.76rem] leading-snug text-[var(--color-faint)]">
                          {input.hint}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* ---------------- the router itself ----------------
                Never re-mounted, never moved. It is the constant; the routes
                are what change. */}
            <div
              className="relative flex flex-col items-center justify-center py-2"
              style={{ opacity: core, transform: `scale(${0.92 + core * 0.08})` }}
            >
              {/* feeds in and out */}
              {[-1, 1].map((dir) => (
                <span
                  key={dir}
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 hidden h-px bg-[var(--color-signal)] lg:block",
                    dir === -1 ? "right-full" : "left-full",
                  )}
                  style={{
                    width: "clamp(0.75rem, 2vw, 2rem)",
                    opacity: dir === -1 ? inputs : cycleP > 0 ? 1 : 0,
                    boxShadow: "0 0 8px 0 rgba(0,224,96,0.5)",
                  }}
                />
              ))}

              <div className="relative flex size-[clamp(6rem,9vw,8rem)] items-center justify-center">
                {/* two rings: the outer one carries the cycle position */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke="var(--color-hairline-strong)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke="var(--color-signal)"
                    strokeWidth="1.5"
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={1 - (selected + 1) / engine.routes.length}
                    transform="rotate(-90 50 50)"
                    style={{ transition: "stroke-dashoffset 420ms cubic-bezier(0.16,0.84,0.24,1)" }}
                  />
                  <circle cx="50" cy="50" r="30" fill="none" stroke="var(--color-hairline)" strokeWidth="1" />
                </svg>
                <span className="drk-label text-center leading-[1.5] text-[var(--color-signal)]">
                  LIQUIDITY
                  <br />
                  ROUTER
                </span>
              </div>

              <span className="drk-mono mt-3 text-[0.66rem] text-[var(--color-faint)]">
                {String(selected + 1).padStart(2, "0")} / {String(engine.routes.length).padStart(2, "0")}
              </span>
            </div>

            {/* ---------------- the seven routes ---------------- */}
            <div>
              <span className="drk-label block border-b border-[var(--color-hairline)] pb-2 text-[var(--color-faint)]">
                What it may select
              </span>
              <ul className="mt-1" role="listbox" aria-label="Liquidity routes">
                {engine.routes.map((r, i) => {
                  const on = i === selected;
                  return (
                    <li key={r.k}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={on}
                        onClick={() => setPinned(i)}
                        className={cn(
                          "drk-row group flex w-full items-baseline gap-3 py-[clamp(0.26rem,0.68vh,0.42rem)] text-left transition-colors",
                          TW.state,
                        )}
                      >
                        <span
                          className={cn(
                            "drk-mono shrink-0 text-[0.66rem] transition-colors",
                            TW.state,
                            on ? "text-[var(--color-signal)]" : "text-[var(--color-dim)]",
                          )}
                        >
                          {r.n}
                        </span>
                        <span
                          aria-hidden
                          className={cn("block h-px shrink-0 transition-all", TW.state)}
                          style={{
                            width: on ? 26 : 10,
                            background: on ? "var(--color-signal)" : "var(--color-hairline-strong)",
                            boxShadow: on ? "0 0 8px 0 rgba(0,224,96,0.7)" : "none",
                            transform: "translateY(-0.3rem)",
                          }}
                        />
                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block text-[clamp(0.9rem,1.15vw,1.05rem)] font-medium leading-tight transition-colors",
                              TW.state,
                              on
                                ? "text-[var(--color-ink)]"
                                : "text-[var(--color-faint)] group-hover:text-[var(--color-muted)]",
                            )}
                          >
                            {r.name}
                          </span>
                          {/*
                            On desktop only the SELECTED route carries its
                            description. Seven descriptions at once is a menu —
                            and a menu is the reading this scene exists to
                            prevent. Off-scrub (phone, reduced motion) every
                            route keeps its note, so content parity holds.
                          */}
                          {(!scrub || on) && (
                            <span
                              className={cn(
                                "mt-0.5 block text-[0.8rem] leading-snug transition-colors",
                                TW.state,
                                on ? "text-[var(--color-muted)]" : "text-[var(--color-dim)]",
                              )}
                            >
                              {r.note}
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* why THIS one — the router's stated reason */}
              <div className="drk-note mt-2 py-0.5">
                <span className="drk-label text-[var(--color-signal)]">Selected because</span>
                <p className="mt-1.5 text-[clamp(0.9rem,1.15vw,1.05rem)] leading-snug text-[var(--color-ink-soft)]">
                  {route.when}
                </p>
              </div>
            </div>
          </div>

          {/* ---------------- the pivot ---------------- */}
          <p className="mt-[clamp(0.7rem,1.8vh,1.1rem)] border-t border-[var(--color-hairline)] pt-[clamp(0.55rem,1.3vh,0.9rem)] text-[clamp(0.95rem,1.6vw,1.32rem)] font-medium leading-snug tracking-[-0.02em] text-[var(--color-ink)]">
            {engine.pivot.label} <Signal>{engine.pivot.signal}</Signal>
          </p>

          {/* ---------------- infrastructure first ---------------- */}
          <div
            className="mt-[clamp(0.45rem,1.1vh,0.8rem)] grid gap-x-[clamp(1rem,3vw,3rem)] gap-y-1 lg:grid-cols-[auto_minmax(0,1fr)]"
            style={{ opacity: 0.35 + capital * 0.65 }}
          >
            <span className="drk-label whitespace-nowrap text-[var(--color-signal)]">
              {engine.capital.title}
            </span>
            <p className="max-w-[80ch] text-[0.8rem] leading-snug text-[var(--color-muted)]">
              {engine.capital.body}
            </p>
          </div>
        </SceneShell>
      </SceneStage>
    </Scene>
  );
}
