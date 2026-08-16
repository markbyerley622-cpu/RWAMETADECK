"use client";

import { useEffect, useState } from "react";
import { useScroll, useReducedMotion, type MotionValue } from "motion/react";

/**
 * Scene progress: 0 when the scene's top hits the viewport top, 1 when its
 * bottom does. Used by every sticky scene.
 *
 * State is DERIVED from this ratio, never accumulated from a timeline — so
 * scrubbing, fast scrolling, reloading mid-page and back/forward all land on a
 * valid rendered state.
 */
export function useSceneProgress(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  return scrollYProgress;
}

/** Plain-number mirror of a MotionValue, for logic that must branch in React. */
export function useMotionNumber(mv: MotionValue<number>, precision = 3) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const round = (n: number) => Number(n.toFixed(precision));
    setV(round(mv.get()));
    return mv.on("change", (n) => setV(round(n)));
  }, [mv, precision]);
  return v;
}

/**
 * Motion's reducedMotion signal, normalised to a boolean.
 *
 * Held at `false` until after mount so the first client render is
 * byte-identical to the server render. Without this, a reduced-motion visitor
 * hydrates a tree whose scene state differs from the server's and React reports
 * a mismatch.
 */
export function usePrefersReducedMotion(): boolean {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? (reduced ?? false) : false;
}

/** Pause ambient loops while a scene is offscreen. */
export function useOffscreenFlag(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => el.setAttribute("data-offscreen", e.isIntersecting ? "false" : "true"),
      { rootMargin: "10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

/**
 * Media query as boolean, SSR-safe.
 *
 * `initial` is used for the server render AND the first client render, so
 * hydration always matches. It defaults to the desktop assumption because this
 * is a desktop-first presentation: starting desktop-true means the primary
 * target never sees a layout flash on load.
 */
export function useMediaQuery(query: string, initial = false): boolean {
  const [matches, setMatches] = useState(initial);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const on = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

export function useIsDesktop() {
  return useMediaQuery("(min-width: 1024px)", true);
}

/**
 * Scene narrative state — the single contract every scrubbed scene uses.
 *
 *  - desktop, motion allowed  -> `p` scrubs 0..1 with scroll (pinned narrative)
 *  - mobile OR reduced motion -> `p` is 1: the scene renders fully composed,
 *    and entrance is handled by `Reveal` (in-view), not by scrub.
 *
 * This is what keeps mobile a genuine recomposition instead of a pinned desktop
 * scene squeezed onto a phone, and it guarantees content parity under
 * `prefers-reduced-motion`.
 */
export function useSceneNarrative(ref: React.RefObject<HTMLElement | null>) {
  const mv = useSceneProgress(ref);
  const raw = useMotionNumber(mv);
  const reduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const scrub = isDesktop && !reduced;
  return { p: scrub ? raw : 1, raw, scrub, isDesktop, reduced };
}
