import { LuMail } from "react-icons/lu";
import { SITE } from "@/lib/site";
import { Reveal } from "./PageTransition";
import SectionHeading from "./SectionHeading";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-line bg-ink-alt">
      <div className="container-page pb-16 pt-24 md:pt-[120px]">
        <SectionHeading
          number={4}
          label="Contact"
          title={
            <>
              Let’s grab a <span className="italic text-accent">coffee.</span>
            </>
          }
          titleClassName="max-w-[820px] text-[clamp(44px,6.5vw,80px)] leading-[1.02] tracking-[-0.01em]"
        />
        <Reveal delay={0.6}>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-muted">
            Whether it’s a project, a role, or a coffee-shop recommendation — I’d love to hear from
            you.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-accent px-6 text-[15px] font-semibold text-ink transition-opacity duration-200 hover:opacity-90"
            >
              <LuMail aria-hidden="true" size={18} />
              {SITE.email}
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center rounded-md border border-line-strong px-6 text-[15px] font-medium text-cream transition-colors duration-200 hover:border-subtle"
            >
              LinkedIn
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center rounded-md border border-line-strong px-6 text-[15px] font-medium text-cream transition-colors duration-200 hover:border-subtle"
            >
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
