import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CursorPill } from "@/components/cursor-pill";
import SpotlightCard from "@/components/spotlight-card";
import { ProjectVisual } from "@/components/project-visual";
import type { Project } from "@/data/portfolio";

export function ProjectCard({
  project,
  compact = false,
  priority,
  headingLevel: Heading = "h2",
}: {
  project: Project;
  compact?: boolean;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className="group relative">
      <div className="relative">
        <SpotlightCard theme="light" spotlightColor="#2f5cf2" intensity={0.3} spotlightSize={220} borderGlow={0.5} proximity={0} flare={false} className="rounded-2xl" style={{ "--spotlight-card-surface": "var(--color-tile)", "--spotlight-card-shadow": "none" } as React.CSSProperties}>
          <ProjectVisual project={project} priority={priority} />
        </SpotlightCard>
        {/* sits above the stretched link so the whole picture stays clickable */}
        <Link href={`/work/${project.slug}`} tabIndex={-1} aria-hidden className="absolute inset-0 z-[5] cursor-pointer rounded-2xl">
          <CursorPill label="View project" />
        </Link>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <Heading className="text-lg font-semibold tracking-[-0.02em]">
          {/* The link stretches over the whole card. */}
          <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-1.5 rounded-sm after:absolute after:inset-0 after:rounded-2xl">
            {project.title}
            <ArrowRight size={16} aria-hidden className="text-muted transition-transform duration-300 ease-soft group-hover:translate-x-1 group-hover:text-accent" />
          </Link>
        </Heading>
        <span className="meta">{project.year}</span>
      </div>

      <p className="mt-1 max-w-[34rem] text-[0.9375rem] leading-relaxed text-muted">
        {compact ? project.summary : project.description}
      </p>
      <p className="meta mt-3">{project.category}</p>
      {!compact && <p className="mt-1 text-sm text-ink/75">{project.technologies.join(", ")}</p>}
    </article>
  );
}
