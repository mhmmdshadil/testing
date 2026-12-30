import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects, profile } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <section className="wrap pt-14 md:pt-20">
        <p className="meta rise">{profile.label}</p>
        <h1 className="display mt-5">
          <span className="rise block" style={{ animationDelay: "60ms" }}>{profile.headline[0]}</span>
          <span className="rise block text-ink/40" style={{ animationDelay: "160ms" }}>{profile.headline[1]}</span>
        </h1>

        <div className="rise mt-8 grid gap-8 md:grid-cols-12" style={{ animationDelay: "240ms" }}>
          <div className="md:col-span-7">
            <div className="max-w-[36rem] space-y-3 text-[1.0625rem] leading-relaxed text-muted">
              {profile.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/work" className="btn btn-primary">Explore My Work</Link>
              <Link href="/contact" className="btn btn-quiet">Get in Touch</Link>
            </div>
          </div>
          <dl className="self-end text-sm md:col-span-4 md:col-start-9">
            <div className="border-t border-line py-3">
              <dt className="meta">Studying</dt>
              <dd className="mt-1">{profile.studyLine}</dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="meta">Based in</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap mt-16 md:mt-20" aria-labelledby="selected-work">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="selected-work" className="section-title">Selected work</h2>
          <Link href="/work" className="text-link text-sm">View all projects</Link>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} compact headingLevel="h3" />
          ))}
        </div>
      </section>
    </>
  );
}
