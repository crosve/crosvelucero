"use client";
import { motion } from "framer-motion";
import { LuArrowUpRight, LuGithub, LuLinkedin, LuMail } from "react-icons/lu";
import { SITE } from "@/lib/site";
import Logo from "./Logo";
import NightSky from "./NightSky";

// Shown in the "Field notes" card. Keep each value short — one line on desktop.
const fieldNotes: { label: string; value: string; motto?: boolean }[] = [
  { label: "Studying", value: "MS CS, NYU · Dec 2027" },
  { label: "Building", value: "Distributed systems & AI tools" },
  { label: "Rule", value: "1.01³⁶⁵ ≈ 37.8", motto: true },
];

// Notebook ruling — #221F1A is the `rule` color token (theme() isn't available in inline styles).
const RULED_LINES = {
  backgroundImage:
    "repeating-linear-gradient(transparent, transparent 43px, #221F1A 43px, #221F1A 44px)",
};

const EASE = [0.215, 0.61, 0.355, 1] as const;

/** Fade-up on page load (not on scroll) for the hero's supporting elements. */
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

/** "Masked name reveal": each line slides up from behind its own overflow-hidden mask. */
function NameLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <NightSky />

      <div className="container-page relative flex flex-wrap items-center gap-14 pb-24 pt-20 md:pb-[104px] md:pt-28">
        <div className="min-w-0 flex-[1_1_560px]">
          <motion.p
            {...fadeUp(0.05)}
            className="mb-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] uppercase tracking-[0.06em]"
          >
            <span className="text-accent">MS Computer Science @ NYU</span>
            <span className="text-subtle">40.7295° N, 73.9965° W</span>
          </motion.p>

          <h1 className="font-display text-[clamp(56px,8vw,104px)] font-semibold leading-none tracking-[-0.02em] text-cream">
            <NameLine delay={0.15}>Crosve</NameLine>{" "}
            <NameLine delay={0.3}>
              Lucero
              <motion.span
                className="inline-block text-accent"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.95, type: "spring", stiffness: 420, damping: 16 }}
              >
                .
              </motion.span>
            </NameLine>
          </h1>

          <motion.p
            {...fadeUp(0.55)}
            className="mt-8 max-w-[560px] text-[19px] leading-relaxed text-muted"
          >
            Grad student at <span className="font-medium text-cream">New York University</span> who
            likes building distributed systems and AI-powered tooling. Off the keyboard, I’m running
            the streets of New York or hunting down the city’s best coffee.
          </motion.p>

          <motion.div {...fadeUp(0.7)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent px-6 text-[15px] font-semibold text-ink transition-opacity duration-200 hover:opacity-90"
            >
              See my work
              <LuArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a
              href="#route"
              className="inline-flex min-h-[48px] items-center rounded-md border border-line-strong px-6 text-[15px] font-medium text-cream transition-colors duration-200 hover:border-subtle"
            >
              The route so far
            </a>
            <div className="flex items-center">
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-12 w-12 items-center justify-center text-muted transition-colors duration-200 hover:text-cream"
              >
                <LuGithub aria-hidden="true" size={22} />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center text-muted transition-colors duration-200 hover:text-cream"
              >
                <LuLinkedin aria-hidden="true" size={22} />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label={`Email ${SITE.email}`}
                className="inline-flex h-12 w-12 items-center justify-center text-muted transition-colors duration-200 hover:text-cream"
              >
                <LuMail aria-hidden="true" size={22} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.85)} className="flex-[1_1_340px] md:max-w-[420px]">
          <aside
            aria-label="Field notes"
            className="rotate-1 rounded-[10px] border border-line bg-surface bg-[position:0_20px] px-7 pb-5 pt-6"
            style={RULED_LINES}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-[22px] italic text-cream">Field notes</p>
              <Logo size={40} title="Night Skyline logo" className="text-cream" />
            </div>
            <dl>
              {fieldNotes.map((note) => (
                <div key={note.label} className="flex min-h-[44px] items-baseline gap-4 pt-2.5">
                  <dt className="w-[84px] shrink-0 font-mono text-xs uppercase tracking-[0.06em] text-subtle">
                    {note.label}
                  </dt>
                  <dd
                    className={
                      note.motto ? "font-display text-lg text-accent" : "text-[15px] text-cream"
                    }
                  >
                    {note.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
