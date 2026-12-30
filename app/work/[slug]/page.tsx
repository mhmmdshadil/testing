import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { DodgeButton } from "@/components/dodge-button";
import { ProjectVisual } from "@/components/project-visual";
import { isPlaceholder, publishedProjects, visible } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = publishedProjects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.description } : {};
}

function Text({ value }: { value: string }) {
  return isPlaceholder(value) ? (
    <span className="rounded-md border border-dashed border-accent/50 px-2 py-0.5 font-mono text-sm text-accent">{value}</span>
  ) : (
    <>{value}</>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
      <h2 className="section-title md:col-span-4">{title}</h2>
      <div className="max-w-[40rem] leading-relaxed text-ink/80 md:col-span-8">{children}</div>
    </section>
  );
}

function Prose({ title, items }: { title: string; items: string[] }) {
  const shown = visible(items);
  if (!shown.length) return null;
  return (
    <Section title={title}>
      <div className="space-y-4">
        {shown.map((item) => (
          <p key={item}><Text value={item} /></p>
        ))}
      </div>
    </Section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = publishedProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = publishedProjects[index];
  const next = publishedProjects[(index + 1) % publishedProjects.length];
  const features = visible(project.features);
  const isSimulator = project.slug === "cursor-anxiety-simulator";

  const facts = [
    { label: "Year", value: project.year },
    { label: "Role", value: project.role },
    { label: "Status", value: project.status },
    { label: "Stack", value: project.technologies.join(", ") },
  ].filter((f) => visible([f.value]).length);

  return (
    <article className="wrap pt-10 md:pt-14">
      <Link href="/work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
        <ArrowLeft size={15} aria-hidden /> All projects
      </Link>

      <header className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="meta">{project.category}</p>
          <h1 className="page-title rise mt-3">{project.title}</h1>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-muted">{project.description}</p>
        </div>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0 self-start md:self-auto">
            Visit live site <ArrowUpRight size={16} aria-hidden />
          </a>
        )}
      </header>

      <figure className="group mt-10">
        <div className="overflow-hidden rounded-2xl bg-tile">
          <ProjectVisual project={project} size="wide" priority />
        </div>
        <figcaption className="meta mt-3">
          {project.thumbnail ? "Screenshot from the project" : "Illustrative interface, not a screenshot"}
        </figcaption>
      </figure>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 pb-10 md:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="meta">{fact.label}</dt>
            <dd className="mt-1 text-[0.9375rem]"><Text value={fact.value} /></dd>
          </div>
        ))}
      </dl>

      <Prose title="Overview" items={[project.longDescription]} />
      <Prose title="Motivation" items={project.motivation} />
      <Prose title="Approach" items={project.approach} />

      {features.length > 0 && (
        <Section title={isSimulator ? "The thirteen tasks" : "Main features"}>
          {isSimulator ? (
            // a real sequence, so it is numbered
            <ol className="grid list-decimal gap-x-10 gap-y-2 pl-5 marker:font-mono marker:text-xs marker:text-muted sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="pl-2"><Text value={f} /></li>
              ))}
            </ol>
          ) : (
            <ul className="divide-y divide-line">
              {features.map((f) => (
                <li key={f} className="py-3 first:pt-0"><Text value={f} /></li>
              ))}
            </ul>
          )}
        </Section>
      )}

      <Prose title="My contribution" items={project.contribution} />
      <Prose title="Outcome and learnings" items={project.outcome} />

      {project.gallery.length > 0 && (
        <section className="border-t border-line py-10" aria-labelledby="screens">
          <h2 id="screens" className="section-title mb-6">Screens</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {project.gallery.map((image, i) => (
              <figure key={image.src} className={i === 0 ? "md:col-span-2" : ""}>
                <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={i === 0 ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 768px) 540px, 100vw"} className="h-auto w-full rounded-xl" />
                <figcaption className="mt-2 text-sm text-muted">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {isSimulator && project.liveUrl && (
        <Section title="Feel it for yourself">
          <p className="mb-4">A small recreation of Task 12, the dodging button.</p>
          <DodgeButton href={project.liveUrl} />
        </Section>
      )}

      {(project.liveUrl || project.repoUrl) && (
        <Section title="Links">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {project.liveUrl && (
              <li><a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live website</a></li>
            )}
            {project.repoUrl && (
              <li><a className="text-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">Source on GitHub</a></li>
            )}
          </ul>
        </Section>
      )}

      <nav aria-label="Projects" className="flex items-end justify-between gap-6 border-t border-line pt-8">
        <Link href="/work" className="text-sm text-muted transition-colors hover:text-accent">Back to all projects</Link>
        <Link href={`/work/${next.slug}`} className="group text-right">
          <span className="meta block">Next project</span>
          <span className="mt-1 inline-flex items-center gap-2 text-2xl font-semibold tracking-[-0.025em] transition-colors group-hover:text-accent">
            {next.title}
            <ArrowRight size={20} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
