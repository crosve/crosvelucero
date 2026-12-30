import { useId } from "react";

interface Props {
  size?: number;
  className?: string;
  /** Accessible name. Omit when the logo is decorative (e.g. next to the visible name). */
  title?: string;
  /** Play the "lights on" intro (moon rises, building grows, antenna light blinks). CSS-only. */
  animated?: boolean;
}

/**
 * "Night Skyline" mark: a crescent-moon C beside a skyscraper L.
 * Single color — it paints with `currentColor`, so set the color via text-* classes.
 */
export default function Logo({ size = 32, className, title, animated = false }: Props) {
  const maskId = `logo-moon-${useId().replace(/:/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={animated ? { overflow: "visible" } : undefined}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <mask id={maskId}>
        <rect width="100" height="100" fill="white" />
        <circle cx="40" cy="46" r="16" fill="black" />
      </mask>
      <g className={animated ? "logo-moon" : undefined}>
        <circle cx="30" cy="50" r="20" fill="currentColor" mask={`url(#${maskId})`} />
      </g>
      <path
        className={animated ? "logo-building" : undefined}
        d="M56 88 V44 H62 V30 H66 V12 H68 V30 H72 V44 H78 V80 H92 V88 Z"
        fill="currentColor"
      />
      {animated && <circle className="logo-light" cx="67" cy="8" r="2.6" fill="currentColor" />}
    </svg>
  );
}
