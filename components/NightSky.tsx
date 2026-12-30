// Faint twinkling stars behind the hero. Positions are fixed so server and client render the same,
// and placed in the gutters/gaps around the text and the field-notes card so no star sits on a letter.
// [left %, top %, size px, delay s, duration s]
const STARS: [number, number, number, number, number][] = [
  [4, 12, 2, 0, 3.2],
  [7, 58, 2, 1.4, 4.2],
  [3, 82, 2, 3.4, 4],
  [17, 6, 3, 2.2, 3.6],
  [30, 4, 2, 0.6, 4],
  [38, 9, 2, 1.8, 3],
  [47, 5, 2, 2.9, 4.4],
  [55, 22, 2, 0.9, 3.4],
  [57, 80, 2, 2.1, 3.8],
  [62, 12, 3, 0.3, 3.8],
  [70, 24, 2, 2.5, 3.2],
  [76, 8, 2, 1.1, 4.6],
  [83, 20, 2, 3.1, 3.6],
  [93, 30, 3, 0.5, 4.2],
  [96, 64, 2, 2.4, 3.8],
  [91, 82, 2, 1.7, 3],
  [66, 88, 2, 0.2, 4.4],
  [44, 94, 2, 1.2, 3.4],
  [24, 93, 2, 2.7, 3.6],
];

// On phones the text spans the full width and the hero is much taller, so only stars in the
// top and bottom padding are shown there.
const showsOnMobile = (top: number) => top <= 6 || top >= 93;

export default function NightSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map(([left, top, size, delay, duration]) => (
        <span
          key={`${left}-${top}`}
          className={`star absolute rounded-full bg-cream ${showsOnMobile(top) ? "" : "hidden md:block"}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        />
      ))}
    </div>
  );
}
