import type { SectionId } from "@/content/deck";
import { clamp01, lerp, smoothPath, smoothstep } from "@/lib/utils";

/**
 * THE DRK LIQUIDITY SIGNAL
 * ============================================================================
 * One continuous green line runs beneath the entire experience. It is not
 * thirteen decorations — it is a single object whose SHAPE changes as the
 * viewer scrolls, so the same signal that comes online in Scene 01 is the one
 * that flatlines when the asset stops trading, collides in the mismatch, runs
 * the pipeline, branches at the engine, oscillates with the collateral, steps
 * down the Metaplanet stack, finds the floor, and resolves at the close.
 *
 * Each scene contributes one keyframe: nine control points in a 0..100
 * viewport-relative box, rendered with preserveAspectRatio="none" so x tracks
 * viewport width and y tracks viewport height. Every keyframe has the SAME
 * point count, so morphing is a straight per-point interpolation.
 *
 * Narrative time `t` runs 0 .. 12 across the thirteen scenes. Because the value
 * is derived purely from scroll position, any scroll state — fast, slow,
 * reversed, restored from a reload — renders a valid, continuous signal.
 */

export const SIGNAL_POINTS = 9;

const X = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100];

type Keyframe = {
  id: SectionId;
  /** Nine y values, top-down (0 = top of viewport). */
  y: number[];
  note: string;
  /**
   * How present the signal is, 0..1. Loudest where the line IS the composition;
   * quietest behind dense reading, where a bright line would be noise.
   */
  i: number;
};

/* -------------------------------------------------------------------------- */
/* KEYFRAMES — one per scene, in narrative order                               */
/* -------------------------------------------------------------------------- */

export const SIGNAL_KEYFRAMES: Keyframe[] = [
  {
    id: "intro",
    i: 1.0,
    note: "Activation. The signal rises out of the floor and climbs.",
    y: [96, 92, 84, 74, 64, 54, 44, 34, 26],
  },
  {
    id: "gap",
    i: 0.6,
    note: "Issued well, then nothing. The line climbs and flatlines.",
    y: [88, 74, 60, 50, 46, 45, 45, 45, 45],
  },
  {
    id: "mismatch",
    i: 0.42,
    note: "Collision. The line meets an assumption it cannot satisfy and falls away.",
    y: [46, 45, 44, 44, 45, 62, 74, 81, 85],
  },
  {
    id: "pipeline",
    i: 0.85,
    note: "Machined. Six stations, one even climb — the chain running properly.",
    y: [72, 69, 66, 63, 60, 57, 54, 51, 48],
  },
  {
    id: "engine",
    i: 1.0,
    note: "The decision. The line kinks at the router and takes a different path.",
    y: [62, 60, 58, 50, 40, 50, 58, 44, 34],
  },
  {
    id: "pricing",
    i: 0.9,
    note: "Collateral. The line oscillates as the backing asset moves through it.",
    y: [58, 44, 63, 41, 66, 39, 58, 43, 50],
  },
  {
    id: "stack",
    i: 0.55,
    note: "The stack. The line steps down through six assembled layers.",
    y: [20, 29, 38, 47, 56, 65, 74, 83, 90],
  },
  {
    id: "missing",
    i: 0.8,
    note: "The floor. Flat, low, with the one gap the stack does not close.",
    y: [84, 84, 84, 86, 95, 86, 84, 84, 84],
  },
  {
    id: "wedge",
    i: 0.85,
    note: "The wedge. A single early entry at the left edge, then steady.",
    y: [80, 66, 58, 56, 55, 55, 55, 55, 55],
  },
  {
    id: "transaction",
    i: 1.0,
    note: "One ticket traversing the whole system, left to right.",
    y: [58, 55, 51, 46, 41, 38, 34, 30, 27],
  },
  {
    id: "architecture",
    i: 0.55,
    note: "Contained. Precise, bounded, deliberately quiet under dense reading.",
    y: [50, 50, 48, 48, 46, 46, 44, 44, 42],
  },
  {
    id: "expansion",
    i: 0.95,
    note: "Compounding. The line accelerates away as more assets use the rail.",
    y: [60, 57, 52, 45, 37, 28, 20, 13, 7],
  },
  {
    id: "close",
    i: 1.0,
    note: "Resolved. One clean, connecting climb.",
    y: [74, 66, 58, 50, 42, 34, 27, 21, 16],
  },
];

/* -------------------------------------------------------------------------- */
/* INTERPOLATION                                                               */
/* -------------------------------------------------------------------------- */

function frameAt(t: number) {
  const n = SIGNAL_KEYFRAMES.length;
  const clamped = Math.max(0, Math.min(n - 1, t));
  const i = Math.min(n - 2, Math.floor(clamped));
  return { i, f: smoothstep(clamped - i) };
}

/** The signal's path at narrative time `t`. */
export function signalPathAt(t: number): string {
  const { i, f } = frameAt(t);
  const a = SIGNAL_KEYFRAMES[i].y;
  const b = SIGNAL_KEYFRAMES[i + 1].y;
  const pts = X.map((x, k) => [x, lerp(a[k], b[k], f)] as [number, number]);
  return smoothPath(pts);
}

/** Signal presence at narrative time `t`. */
export function signalIntensityAt(t: number): number {
  const { i, f } = frameAt(t);
  return lerp(SIGNAL_KEYFRAMES[i].i, SIGNAL_KEYFRAMES[i + 1].i, f);
}

/* -------------------------------------------------------------------------- */
/* SYSTEM STATE — the machine's own readout                                    */
/* -------------------------------------------------------------------------- */

/**
 * What the system is doing right now. Shown as persistent telemetry so the
 * viewer is always aware they are inside one running argument rather than
 * paging through slides. Each string describes a state of the SAME system.
 */
export const SYSTEM_STATE: Record<SectionId, { state: string; detail: string }> = {
  intro: { state: "ACTIVATING", detail: "LIQUIDITY LAYER COMING ONLINE" },
  gap: { state: "NO BID", detail: "ISSUED / NOT TRADING" },
  mismatch: { state: "INCOMPATIBLE", detail: "TRANSFER RESTRICTED" },
  pipeline: { state: "CHAIN INTACT", detail: "SIX STAGES / ONE OWNER" },
  engine: { state: "ROUTING", detail: "SEVEN PATHS AVAILABLE" },
  pricing: { state: "REPRICING", detail: "COLLATERAL FEED LIVE" },
  stack: { state: "SURVEYED", detail: "SIX LAYERS MAPPED" },
  missing: { state: "GAP FOUND", detail: "NO SECONDARY LAYER" },
  wedge: { state: "ENTRY POINT", detail: "CASH LEG / PROPOSED" },
  transaction: { state: "EXECUTING", detail: "ONE TICKET IN FLIGHT" },
  architecture: { state: "PERMISSIONED", detail: "ELIGIBILITY ENFORCED" },
  expansion: { state: "COMPOUNDING", detail: "SAME RAIL / MORE ASSETS" },
  close: { state: "RESOLVED", detail: "ASSETS ↔ CAPITAL" },
};

/**
 * Ambient light position per scene, as viewport percentages. The world carries
 * ONE light. It travels; it is never re-lit per section. Keeping it in one
 * place is what stops thirteen independent green washes from appearing.
 */
export const AMBIENT: Record<SectionId, { x: number; y: number; i: number }> = {
  intro: { x: 70, y: 58, i: 0.95 },
  gap: { x: 44, y: 52, i: 0.4 },
  mismatch: { x: 50, y: 50, i: 0.32 },
  pipeline: { x: 58, y: 54, i: 0.75 },
  engine: { x: 50, y: 50, i: 1 },
  pricing: { x: 64, y: 50, i: 0.85 },
  stack: { x: 36, y: 50, i: 0.5 },
  missing: { x: 50, y: 62, i: 0.8 },
  wedge: { x: 32, y: 54, i: 0.85 },
  transaction: { x: 62, y: 48, i: 0.9 },
  architecture: { x: 54, y: 50, i: 0.5 },
  expansion: { x: 74, y: 42, i: 0.9 },
  close: { x: 68, y: 56, i: 1 },
};

const AMBIENT_ORDER = SIGNAL_KEYFRAMES.map((k) => AMBIENT[k.id]);

/** The single travelling light, interpolated between scenes. */
export function ambientAt(t: number): { x: number; y: number; i: number } {
  const { i, f } = frameAt(t);
  const a = AMBIENT_ORDER[i];
  const b = AMBIENT_ORDER[i + 1];
  return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), i: lerp(a.i, b.i, f) };
}

export { clamp01 };
