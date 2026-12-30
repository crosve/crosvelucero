"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  children?: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Slightly larger fade-up for cards and images.
 * Reduced motion is handled globally by <MotionProvider> (fade only, no slide).
 */
export default function Appear({ children, delay = 0, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay, ease: [0.215, 0.61, 0.355, 1] }}
    >
      {children}
    </motion.div>
  );
}
