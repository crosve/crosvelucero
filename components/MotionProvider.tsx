"use client";
import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

/**
 * Honors the OS "reduce motion" setting for every Framer Motion animation:
 * transforms are skipped (content fades in place) instead of sliding.
 * Done here rather than per component so server and client render the same markup.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
