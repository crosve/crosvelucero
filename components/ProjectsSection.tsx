import Image from "next/image";
import { LuArrowUpRight, LuGithub } from "react-icons/lu";
import Appear from "./Appear";
import SectionHeading from "./SectionHeading";
import { TechTags } from "./Tags";

type Project = {
  name: string;
  description: string;
  github?: string;
  link?: string;
};

/** Large text-only cards at the top of the section. */
type FeaturedProject = Project & { kicker: string; tech: string[] };

/** The lead project: full-width card with a highlights column. */
type LeadProject = FeaturedProject & { highlights: { label: string; value?: string; text: string }[] };

/** Screenshot cards in the grid. Images live in /public. */
type GridProject = Project & { image: string };

const lead: LeadProject = {
  name: "Riptide",
  kicker: "Featured · In progress",
  description:
    "Connects a company’s internal documents — PDFs, CSVs, spreadsheets, scanned files — to any LLM. Uploads are ingested and cleaned via API, then served as permission-aware semantic search through an MCP server.",
  tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "S3", "Redis", "MCP"],
  github: "https://github.com/crosve/riptide",
  highlights: [
    {
      label: "Retrieval recall@10",
      value: "64% → 87%",
      text: "Hybrid search (vector + BM25), cross-encoder reranking and structure-aware chunking, measured on 200 labeled queries.",
    },
    {
      label: "Tenant isolation",
      text: "Team-based RBAC, Postgres row-level security and per-tenant envelope encryption, verified by cross-tenant leakage tests in CI.",
    },
  ],
};

// Add new featured work here (most recent first).
const featured: FeaturedProject[] = [
  {
    name: "Csphere",
    kicker: "Featured · Full-stack",
    description:
      "Scalable bookmark app with cloud storage that cut media retrieval latency by 35%. GPT-powered summaries, automatic categorization, and vector search over PostgreSQL embeddings.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "AWS S3", "Docker"],
    github: "https://github.com/crosve/csphere",
  },
  {
    name: "Michi",
    kicker: "Featured · AI agent",
    description:
      "Autonomous Slack agent built on smolagents and Gemini for end-to-end meeting orchestration — multi-step reasoning and automatic conflict resolution, used daily by my team.",
    tech: ["Python", "smolagents", "Gemini", "Slack API"],
  },
];

// Add new screenshot projects here.
const projects: GridProject[] = [
  {
    name: "Mocha Mentors",
    description: "Connects students with mentors in the tech industry. My capstone project.",
    image: "/mocha.png",
    github: "https://github.com/wangtony4005/coffeechat",
  },
  {
    name: "Wander",
    description: "Share travel experiences. Cornell Red Hackathon — won Best Use of MongoDB.",
    image: "/wander.jpg",
    github: "https://github.com/crosve/wander",
  },
  {
    name: "LA’CUNY Compass",
    description: "AI chatbot and map that pinpoints CUNY resources at each local college.",
    image: "/ctp-hackathon.png",
    github: "https://github.com/crosve/CTP-Hack",
    link: "https://ctp-hack.vercel.app/",
  },
  {
    name: "Samuel",
    description: "Portfolio site designed and built for a client, with a picture gallery.",
    image: "/samuel.png",
    github: "https://github.com/crosve/samuel",
    link: "https://samuellucero.vercel.app/",
  },
];

function SourceLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent transition-opacity duration-200 hover:opacity-80"
    >
      <LuGithub aria-hidden="true" size={18} />
      Source
    </a>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex gap-4">
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} live site`}
          className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-muted transition-colors duration-200 hover:text-cream"
        >
          Live <LuArrowUpRight aria-hidden="true" size={13} />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} source code`}
          className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-muted transition-colors duration-200 hover:text-cream"
        >
          Source <LuArrowUpRight aria-hidden="true" size={13} />
        </a>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-line">
      <div className="container-page py-24 md:py-28">
        <SectionHeading number={3} label="Projects" title="Things I’ve built" className="mb-14" />

        {/* Lead project */}
        <Appear className="mb-6">
          <article className="grid gap-8 rounded-[10px] border border-line bg-surface p-7 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-12 md:p-9">
            <div className="flex flex-col gap-5">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
                {lead.kicker}
              </p>
              <h3 className="font-display text-[44px] font-semibold leading-[1.1] text-cream">
                {lead.name}
              </h3>
              <p className="leading-[1.7] text-muted">{lead.description}</p>
              <TechTags items={lead.tech} />
              {lead.github && (
                <div className="mt-auto">
                  <SourceLink href={lead.github} />
                </div>
              )}
            </div>
            <dl className="flex flex-col gap-7 border-line md:border-l md:pl-12">
              {lead.highlights.map((h) => (
                <div key={h.label}>
                  <dt className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
                    {h.label}
                  </dt>
                  {h.value && (
                    <dd className="mt-2 font-display text-[40px] leading-none text-cream">
                      {h.value}
                    </dd>
                  )}
                  <dd className="mt-3 text-[15px] leading-[1.65] text-muted">{h.text}</dd>
                </div>
              ))}
            </dl>
          </article>
        </Appear>

        <div className="mb-10 grid gap-6 md:grid-cols-2">
          {featured.map((project, i) => (
            <Appear key={project.name} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col gap-5 rounded-[10px] border border-line bg-surface p-7 md:p-9">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
                  {project.kicker}
                </p>
                <h3 className="font-display text-[40px] font-semibold leading-[1.1] text-cream">
                  {project.name}
                </h3>
                <p className="leading-[1.7] text-muted">{project.description}</p>
                <TechTags items={project.tech} />
                <div className="mt-auto">
                  {project.github ? (
                    <SourceLink href={project.github} />
                  ) : (
                    <p className="flex min-h-[44px] items-center font-mono text-xs text-subtle">
                      Private repository
                    </p>
                  )}
                </div>
              </article>
            </Appear>
          ))}
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Appear key={project.name} delay={(i % 2) * 0.08}>
              <article className="flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-raised">
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.name}`}
                    fill
                    sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">
                  <h3 className="text-[19px] font-semibold text-cream">{project.name}</h3>
                  <ProjectLinks project={project} />
                </div>
                <p className="text-[15px] leading-[1.65] text-muted">{project.description}</p>
              </article>
            </Appear>
          ))}
        </div>

        <p className="mt-10 text-[15px] text-subtle">
          More — including a Covid-19 case tracker — on{" "}
          <a
            href="https://github.com/crosve"
            target="_blank"
            rel="noreferrer"
            className="text-accent underline underline-offset-[3px] transition-opacity duration-200 hover:opacity-80"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
