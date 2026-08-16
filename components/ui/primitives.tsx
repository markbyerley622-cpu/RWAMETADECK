"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* ========================================================================== */
/* SECTION LABEL — system telemetry, not a heading                             */
/* ========================================================================== */

export function SectionLabel({
  index,
  children,
  className,
  tone = "faint",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
  tone?: "faint" | "signal";
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        aria-hidden
        className={cn(
          "h-px w-6 shrink-0",
          tone === "signal" ? "bg-[var(--color-signal)]" : "bg-[var(--color-hairline-strong)]",
        )}
      />
      {index && <span className="drk-label drk-mono text-[var(--color-signal)]">{index}</span>}
      <span className={cn("drk-label", tone === "signal" && "text-[var(--color-signal)]")}>
        {children}
      </span>
    </div>
  );
}

/* ========================================================================== */
/* TYPE                                                                        */
/* ========================================================================== */

export function Signal({ children }: { children: ReactNode }) {
  return <span className="text-[var(--color-signal)]">{children}</span>;
}

export function Warn({ children }: { children: ReactNode }) {
  return <span className="text-[var(--color-warn)]">{children}</span>;
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "max-w-[52ch] text-[var(--step-lead)] leading-relaxed text-[var(--color-muted)]",
        className,
      )}
    >
      {children}
    </p>
  );
}

/**
 * The closing statement of a scene. One line, no box — a hairline above and the
 * signal clause carrying the point.
 */
export function Takeaway({
  children,
  className,
  align = "left",
}: {
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <p
      className={cn(
        "border-t border-[var(--color-hairline)] pt-[clamp(0.9rem,2vh,1.4rem)] text-[clamp(1rem,1.9vw,1.5rem)] font-medium leading-snug tracking-[-0.02em] text-[var(--color-ink)]",
        align === "center" && "text-center",
        className,
      )}
    >
      {children}
    </p>
  );
}

/* ========================================================================== */
/* SURFACES                                                                    */
/* ========================================================================== */

export function GlassPanel({
  children,
  className,
  active = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag
      className={cn(
        "drk-glass transition-colors duration-[260ms] ease-[cubic-bezier(0.2,0.7,0.3,1)]",
        active && "drk-glass-active",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/* ========================================================================== */
/* STATUS                                                                      */
/* ========================================================================== */

export function StatusDot({
  state = "active",
  label,
  className,
}: {
  state?: "active" | "idle" | "locked" | "complete";
  label?: string;
  className?: string;
}) {
  const map = {
    active: {
      dot: "bg-[var(--color-signal)]",
      ring: "shadow-[0_0_10px_0_rgba(0,224,96,0.7)]",
      text: "text-[var(--color-signal)]",
    },
    complete: { dot: "bg-[var(--color-signal-mid)]", ring: "", text: "text-[var(--color-signal-mid)]" },
    idle: { dot: "bg-[var(--color-dim)]", ring: "", text: "text-[var(--color-faint)]" },
    locked: { dot: "bg-[var(--color-warn)]", ring: "", text: "text-[var(--color-warn)]" },
  }[state];

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", map.dot, map.ring)} />
      {label && <span className={cn("drk-label", map.text)}>{label}</span>}
    </span>
  );
}

/** The recurring route/graph joint. */
export function DataNode({ active = false, size = 9 }: { active?: boolean; size?: number }) {
  return (
    <span
      aria-hidden
      className="relative inline-block shrink-0 rounded-full transition-all duration-[260ms] ease-[cubic-bezier(0.2,0.7,0.3,1)]"
      style={{
        width: size,
        height: size,
        background: active ? "var(--color-signal)" : "var(--color-hairline-strong)",
        boxShadow: active ? "0 0 12px 0 rgba(0,224,96,0.75)" : "none",
      }}
    />
  );
}

/* ========================================================================== */
/* HAIRLINE + PROGRESS                                                         */
/* ========================================================================== */

export function Hairline({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-px w-full bg-[var(--color-hairline)]", className)} />;
}

export function StepProgress({
  count,
  active,
  className,
  labels,
}: {
  count: number;
  active: number;
  className?: string;
  labels?: string[];
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="block h-px"
          animate={{
            width: i === active ? 34 : 16,
            backgroundColor: i <= active ? "var(--color-signal)" : "var(--color-hairline-strong)",
            opacity: i <= active ? 1 : 0.7,
          }}
          transition={MOTION.reconfigure}
        />
      ))}
      {labels?.[active] && (
        <span className="drk-label ml-2 text-[var(--color-signal)]">{labels[active]}</span>
      )}
    </div>
  );
}

/* ========================================================================== */
/* STATUS NOTE — the hedged-claim marker                                       */
/* ========================================================================== */

/**
 * Used wherever the deck states something about Metaplanet. Deliberately plain:
 * an opportunity brief that dresses up its own status is worse than one that
 * states it flatly.
 */
export function StatusNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "border-l border-[var(--color-hairline-strong)] pl-3 text-[0.78rem] leading-relaxed text-[var(--color-fineprint)]",
        className,
      )}
    >
      {children}
    </p>
  );
}
