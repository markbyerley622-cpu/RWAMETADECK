/**
 * DRK MOTION GRAMMAR
 * ============================================================================
 * One physical language for the whole experience. No component invents its own
 * easing or picks its own duration; components choose a BEHAVIOUR, and the
 * behaviour carries the physics.
 *
 * THE FIVE BEHAVIOURS
 *
 *   FLOW         capital or signal travels through a route
 *   ACTIVATE     dormant infrastructure powers on
 *   ROUTE        a system establishes a connection
 *   RECONFIGURE  the same infrastructure changes operating state
 *   RESOLVE      complexity collapses into a clear final state
 *
 * If an animation cannot be described with one of those verbs, it is decoration
 * and does not belong.
 *
 * Nothing here springs, bounces or overshoots. Machined equipment does not
 * wobble, and a trading firm's interface should not either.
 */

export type Easing = readonly [number, number, number, number];

/* -------------------------------------------------------------------------- */
/* CURVES                                                                      */
/* -------------------------------------------------------------------------- */

export const EASE = {
  /** Arriving mass: quick commitment, long controlled settle. */
  enter: [0.16, 0.84, 0.24, 1] as Easing,
  /** Leaving: decisive, no lingering. */
  exit: [0.6, 0.04, 0.98, 0.34] as Easing,
  /** A signal travelling a route. Nearly linear — liquidity does not ease. */
  route: [0.42, 0.0, 0.58, 1] as Easing,
  /** Interface response. Fast and precise; the machine answers immediately. */
  ui: [0.2, 0.7, 0.3, 1] as Easing,
  /** Camera. Long, even, cinematic. */
  camera: [0.5, 0.0, 0.2, 1] as Easing,
} as const;

export const CSS_EASE = Object.fromEntries(
  Object.entries(EASE).map(([k, v]) => [k, `cubic-bezier(${v.join(",")})`]),
) as Record<keyof typeof EASE, string>;

/* -------------------------------------------------------------------------- */
/* DURATION LADDER                                                             */
/* -------------------------------------------------------------------------- */

/** Five steps, each roughly 1.6x the last. Every duration is one of these. */
export const DUR = {
  /** 160ms — micro: a tick lights, a value commits. */
  tick: 0.16,
  /** 260ms — UI: a selection answers, a panel swaps. */
  ui: 0.26,
  /** 420ms — reconfigure: a system changes operating state. */
  state: 0.42,
  /** 680ms — section: content arrives. */
  section: 0.68,
  /** 1100ms — scene: the camera moves, a route draws. */
  scene: 1.1,
} as const;

/* -------------------------------------------------------------------------- */
/* BEHAVIOURS                                                                  */
/* -------------------------------------------------------------------------- */

export const MOTION = {
  flow: { duration: DUR.scene, ease: EASE.route },
  activate: { duration: DUR.section, ease: EASE.enter },
  route: { duration: DUR.state, ease: EASE.route },
  reconfigure: { duration: DUR.state, ease: EASE.enter },
  resolve: { duration: DUR.section, ease: EASE.camera },
  ui: { duration: DUR.ui, ease: EASE.ui },
  tick: { duration: DUR.tick, ease: EASE.ui },
  exit: { duration: DUR.ui, ease: EASE.exit },
} as const;

export type Behaviour = keyof typeof MOTION;

/* -------------------------------------------------------------------------- */
/* TAILWIND HELPERS — so no component writes `duration-300 ease-out` by hand    */
/* -------------------------------------------------------------------------- */

export const TW = {
  tick: "duration-[160ms] ease-[cubic-bezier(0.2,0.7,0.3,1)]",
  ui: "duration-[260ms] ease-[cubic-bezier(0.2,0.7,0.3,1)]",
  state: "duration-[420ms] ease-[cubic-bezier(0.16,0.84,0.24,1)]",
  route: "duration-[420ms] ease-[cubic-bezier(0.42,0,0.58,1)]",
  section: "duration-[680ms] ease-[cubic-bezier(0.16,0.84,0.24,1)]",
} as const;
