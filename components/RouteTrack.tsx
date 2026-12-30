"use client";
import { motion, Variants } from "framer-motion";

export type StopKind = "upcoming" | "current" | "work" | "school";

// Vertical position (px) of each stop's center, aligned with the period line.
const STOP_CENTER = 35;
const EASE = [0.65, 0, 0.35, 1] as const;

const DASHED = {
  backgroundImage: "repeating-linear-gradient(to bottom, currentColor 0 6px, transparent 6px 12px)",
};

const segmentAbove: Variants = {
  hidden: { scaleY: 0 },
  shown: { scaleY: 1, transition: { duration: 0.35, ease: EASE } },
};
const segmentBelow: Variants = {
  hidden: { scaleY: 0 },
  shown: { scaleY: 1, transition: { duration: 0.6, delay: 0.45, ease: EASE } },
};
const marker: Variants = {
  hidden: { scale: 0, opacity: 0 },
  shown: {
    scale: 1,
    opacity: 1,
    transition: { delay: 0.3, type: "spring", stiffness: 420, damping: 18 },
  },
};

const MARKER_STYLES: Record<StopKind, string> = {
  upcoming: "border-2 border-dashed border-current bg-ink-alt",
  current: "border-4 border-current bg-ink-alt",
  work: "bg-current",
  school: "border-2 border-current bg-ink-alt",
};

interface Props {
  kind: StopKind;
  prevKind?: StopKind;
  nextKind?: StopKind;
}

/**
 * One stop's slice of the route. When it scrolls into view the line draws down to the stop,
 * the stop pops in, then the line continues toward the next stop ("Route draws in").
 * Segments touching an upcoming stop are dashed.
 */
export default function RouteTrack({ kind, prevKind, nextKind }: Props) {
  const size = kind === "current" ? 24 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="relative w-6 shrink-0 text-accent"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-80px" }}
    >
      {prevKind && (
        <Segment
          variants={segmentAbove}
          dashed={prevKind === "upcoming" || kind === "upcoming"}
          placement={{ top: 0, height: STOP_CENTER }}
        />
      )}
      {nextKind && (
        <Segment
          variants={segmentBelow}
          dashed={kind === "upcoming" || nextKind === "upcoming"}
          placement={{ top: STOP_CENTER, bottom: 0 }}
        />
      )}
      {/* Static wrapper positions the stop; the inner element animates scale */}
      <span
        className="absolute left-1/2 -translate-x-1/2"
        style={{ width: size, height: size, top: STOP_CENTER - size / 2 }}
      >
        <motion.span
          variants={marker}
          className={`block h-full w-full rounded-full ${MARKER_STYLES[kind]}`}
        />
      </span>
    </motion.div>
  );
}

function Segment({
  variants,
  dashed,
  placement,
}: {
  variants: Variants;
  dashed: boolean;
  placement: React.CSSProperties;
}) {
  return (
    <motion.span
      variants={variants}
      className={`absolute left-[calc(50%-1px)] w-0.5 origin-top ${
        dashed ? "opacity-60" : "bg-current opacity-[0.45]"
      }`}
      style={dashed ? { ...placement, ...DASHED } : placement}
    />
  );
}
