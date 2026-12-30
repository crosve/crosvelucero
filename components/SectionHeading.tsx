"use client";
import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";

interface Props {
  /** Route-stop number shown in the accent circle. */
  number: number;
  label: string;
  title: ReactNode;
  className?: string;
  /** Override the default h2 sizing (e.g. the larger Contact headline). */
  titleClassName?: string;
}

const DEFAULT_TITLE = "text-[clamp(36px,4.5vw,52px)] leading-[1.1]";
const EASE = [0.215, 0.61, 0.355, 1] as const;

// "Station arrival": the number circle fills in, then the label slides in, then the title rises.
const fill: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  shown: { opacity: 1, scale: 1, transition: { duration: 0.45, delay: 0.1, ease: EASE } },
};
const label: Variants = {
  hidden: { opacity: 0, x: -10 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.4, delay: 0.35, ease: EASE } },
};
const heading: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5, ease: EASE } },
};

export default function SectionHeading({
  number,
  label: labelText,
  title,
  className = "",
  titleClassName = DEFAULT_TITLE,
}: Props) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-80px" }}
    >
      <p className="mb-4 flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.08em] text-muted">
        {/* Outline stop with a cream number; the filled layer grows over it on arrival */}
        <span
          aria-hidden="true"
          className="relative inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-accent text-sm font-bold tracking-normal text-cream"
        >
          {number}
          <motion.span
            variants={fill}
            className="absolute -inset-0.5 inline-flex items-center justify-center rounded-full bg-accent text-ink"
          >
            {number}
          </motion.span>
        </span>
        <motion.span variants={label}>{labelText}</motion.span>
      </p>
      <motion.h2
        variants={heading}
        className={`font-display font-semibold text-cream ${titleClassName}`}
      >
        {title}
      </motion.h2>
    </motion.div>
  );
}
