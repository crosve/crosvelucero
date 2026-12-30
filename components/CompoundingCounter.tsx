"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const DAYS = 365;

/**
 * "Compounding counter": 1.01ⁿ counting from day 0 to 365 the first time it scrolls into view.
 * Renders the final value on the server (and for reduced motion), resets to day 0 just before
 * it enters the viewport, then counts up once it's visible.
 */
export default function CompoundingCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const near = useInView(ref, { once: true, margin: "0px 0px 300px 0px" });
  const visible = useInView(ref, { once: true, amount: 0.6 });
  const [day, setDay] = useState(DAYS);
  const armed = useRef(false);

  // Reset while still just below the fold, so the count-up is never seen jumping backwards.
  useEffect(() => {
    if (near && !visible && !reduceMotion && !armed.current) {
      armed.current = true;
      setDay(0);
    }
  }, [near, visible, reduceMotion]);

  useEffect(() => {
    if (!visible || !armed.current) return;
    const controls = animate(0, DAYS, {
      duration: 1.8,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (v) => setDay(Math.round(v)),
    });
    return () => controls.stop();
  }, [visible]);

  const value = Math.pow(1.01, day).toFixed(day >= DAYS ? 1 : 2);

  return (
    <div ref={ref} className="mt-4">
      <p className="font-display text-[32px] leading-tight text-cream tabular-nums">
        <span className="sr-only">1.01 to the power of 365 is about 37.8</span>
        <span aria-hidden="true">
          1.01<sup className="inline-block min-w-[2.2em] text-[15px]">{day}</sup>
          <span className="text-subtle">≈</span> {value}
        </span>
      </p>
      <div aria-hidden="true" className="mt-3 h-0.5 max-w-[320px] bg-line">
        <div className="h-full bg-accent" style={{ width: `${(day / DAYS) * 100}%` }} />
      </div>
      <p aria-hidden="true" className="mt-2 font-mono text-xs text-subtle">
        Day {day} of {DAYS} — one percent, compounded.
      </p>
    </div>
  );
}
