import CompoundingCounter from "./CompoundingCounter";
import { Reveal } from "./PageTransition";
import SectionHeading from "./SectionHeading";
import { SkillChips } from "./Tags";

// Add or reorder skills here. Mirrors the Technical Skills section of the resume.
const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "Go", "C++", "Java", "SQL"],
  },
  {
    title: "Frameworks",
    skills: ["React", "Next.js", "Express.js", "NestJS", "FastAPI", "Flask", "Prisma"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "pgvector", "MySQL", "MongoDB", "Redis"],
  },
  {
    title: "Cloud & Tools",
    skills: [
      "AWS",
      "Docker",
      "Linux",
      "Nginx",
      "GitHub Actions",
      "BullMQ",
      "ActiveMQ",
      "Apache Solr",
      "Git",
    ],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-line">
      <div className="container-page flex flex-wrap gap-16 py-24 md:py-28">
        <div className="min-w-0 flex-[1_1_480px]">
          <SectionHeading number={1} label="About" title="Get to know me" className="mb-8" />
          <Reveal delay={0.3} className="space-y-5 text-[17px] leading-[1.7] text-muted">
            <p>
              Hi — I’m Crosve, a highly ambitious, self-motivated software engineer based in New
              York City.
            </p>
            <p>
              I graduated from Hunter College in 2025 with a BA in Computer Science and a Minor in
              Mathematics, and I’m now pursuing my MS in Computer Science at NYU, graduating
              December 2027.
            </p>
            <p>
              When I’m not coding, you’ll find me running through the streets of NYC or hunting for
              the city’s best coffee shops — a future blog is definitely in the works.
            </p>
          </Reveal>
          <Reveal>
            <figure className="mt-9 border-t border-line pt-6">
              <blockquote className="font-display text-[26px] italic leading-[1.35] text-cream">
                “Growth is a privilege I never want to take for granted. One percent better, every
                day.”
              </blockquote>
              <figcaption>
                <CompoundingCounter />
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex min-w-0 flex-[1_1_420px] flex-col gap-8 pt-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-subtle">
                {group.title}
              </h3>
              <SkillChips items={group.skills} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
