import { Reveal } from "./PageTransition";
import RouteTrack, { StopKind } from "./RouteTrack";
import SectionHeading from "./SectionHeading";
import { TechTags } from "./Tags";

/**
 * "The route so far": experience + education drawn as a subway line, newest at the top.
 * - upcoming: dashed stop + dashed line ("Next stop" / Incoming)
 * - current:  large ring ("You are here")
 * - work:     filled stop
 * - school:   hollow stop
 * The line draws in stop by stop as you scroll (see RouteTrack).
 */

interface Stop {
  kind: StopKind;
  period: string;
  role: string;
  org: string;
  points?: string[];
  tags?: string[];
}

const stops: Stop[] = [
  {
    kind: "upcoming",
    period: "Fall 2027",
    role: "Software Engineer Intern",
    org: "Perpay",
  },
  {
    kind: "upcoming",
    period: "Summer 2027",
    role: "AI Product Engineer Intern",
    org: "Trinity Life Sciences",
  },
  {
    kind: "current",
    period: "Expected Dec 2027",
    role: "MS Computer Science",
    org: "New York University",
  },
  {
    kind: "work",
    period: "Mar 2026 — Present · New York, NY",
    role: "Software + AI Engineer Intern",
    org: "Blitz Corp",
    points: [
      "Built an LLM-agnostic agent engine (NestJS, PostgreSQL, BullMQ) where the model proposes actions via tool calls and typed validators approve each step — now managing 2,000+ creator partnerships in production.",
      "Designed payout orchestration that routes 5 payout types across Stripe, PayPal and Wise as state machines, with every transition recorded in a double-entry PostgreSQL ledger.",
      "Migrated 5,000+ users and 50 GB of transactional data from Flask/SQLAlchemy to NestJS/Prisma with zero downtime, verified by automated reconciliation.",
      "Built a hybrid recommendation pipeline combining collaborative filtering with semantic matching for personalized creator discovery.",
    ],
    tags: ["NestJS", "TypeScript", "PostgreSQL", "BullMQ", "Prisma", "Python", "LLM Agents"],
  },
  {
    kind: "work",
    period: "Apr 2024 — Sep 2025 · Remote",
    role: "Software Engineer Intern",
    org: "Tip Top Technologies",
    points: [
      "Built a fault-tolerant data pipeline (Python, ActiveMQ, microservices) that validates and cleans 1,000+ social media records daily, cutting processing time by 40%.",
      "Cut release cycle time by 30% with CI/CD pipelines in GitHub Actions, Docker and Bash.",
      "Co-built a centralized ELK observability stack (Filebeat, Logstash) on Linux with Docker Compose and Nginx — one place to search logs across apps.",
      "Developed type-safe React/TypeScript dashboards from Figma designs with real-time REST integrations for media analytics.",
    ],
    tags: ["Python", "ActiveMQ", "React", "TypeScript", "Docker", "GitHub Actions", "ELK"],
  },
  {
    kind: "work",
    period: "Sep 2024 — Apr 2025 · Remote",
    role: "Data Science Fellow",
    org: "CUNY Tech Prep",
    points: [
      "Led a team of three building a CNN classifier that tells AI-generated images from real ones with 97% accuracy.",
      "Presented the model at Demo Night to 100+ attendees, explaining the approach to a mixed technical and non-technical crowd.",
    ],
    tags: ["Python", "CNN", "Machine Learning"],
  },
  {
    kind: "school",
    period: "May 2025 · where it started",
    role: "BA Computer Science, Minor in Mathematics",
    org: "Hunter College",
  },
];

function Badge({ kind }: { kind: StopKind }) {
  if (kind === "upcoming") {
    return (
      <span className="rounded-full border border-accent px-2.5 py-px text-[11px] font-bold uppercase tracking-[0.08em] text-accent">
        Incoming
      </span>
    );
  }
  if (kind === "current") {
    return (
      <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
        You are here
      </span>
    );
  }
  return null;
}

function Legend() {
  return (
    <ul className="flex flex-wrap gap-5 font-mono text-xs text-subtle">
      <li className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="h-3 w-3 rounded-full border-2 border-dashed border-accent" />
        Next stop
      </li>
      <li className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-accent" />
        Work
      </li>
      <li className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="h-3 w-3 rounded-full border-2 border-accent" />
        School
      </li>
    </ul>
  );
}

export default function MyExperiences() {
  return (
    <section id="route" className="border-t border-line bg-ink-alt">
      <div className="container-page py-24 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <SectionHeading number={2} label="Experience" title="The route so far" />
          <Legend />
        </div>

        <ol>
          {stops.map((stop, i) => {
            const prev = stops[i - 1];
            const next = stops[i + 1];
            const isLast = !next;
            return (
              <li key={`${stop.org}-${stop.role}`} className="flex gap-7">
                <RouteTrack kind={stop.kind} prevKind={prev?.kind} nextKind={next?.kind} />

                <Reveal
                  delay={0.2}
                  className={`min-w-0 flex-1 pt-[22px] ${isLast ? "pb-2" : "pb-10"}`}
                >
                  <p className="mb-1.5 flex flex-wrap items-center gap-3 font-mono text-[13px] text-subtle">
                    {stop.period}
                    <Badge kind={stop.kind} />
                  </p>
                  <h3 className="text-[21px] font-semibold text-cream">{stop.role}</h3>
                  <p className="mt-0.5 font-display text-lg italic text-accent">{stop.org}</p>

                  {stop.points && (
                    <ul className="mt-4 max-w-[780px] space-y-2.5 text-base leading-[1.65] text-muted">
                      {stop.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden="true" className="text-faint">
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {stop.tags && (
                    <div className="mt-[18px]">
                      <TechTags items={stop.tags} />
                    </div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
