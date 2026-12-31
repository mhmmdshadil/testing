import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { featuredProjects, profile } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <section className="wrap pt-16 md:pt-24 lg:flex lg:items-end lg:justify-between lg:gap-12">
        <h1 className="hero-name">
          {profile.nameLines.map((line, i) => (
            <span key={line} className="line-mask">
              <span className="line-up" style={{ animationDelay: `${i * 110}ms` }}>{line} </span>
            </span>
          ))}
        </h1>

        <div className="rise mt-7 md:mt-9 lg:mt-0 lg:max-w-[28rem] lg:pb-2" style={{ animationDelay: "300ms" }}>
          <p className="max-w-[34rem] text-balance text-[1.375rem] font-medium leading-snug tracking-[-0.02em] md:text-[1.75rem]">
            {profile.headline.join(" ")}
          </p>
          <p className="mt-3 max-w-[32rem] leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/work" className="btn btn-primary">Explore My Work</Link>
            <Link href="/contact" className="btn btn-quiet">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="wrap mt-20 md:mt-28" aria-labelledby="selected-work">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="selected-work" className="section-title">Selected work</h2>
          <Link href="/work" className="text-link text-sm">View all projects</Link>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} compact headingLevel="h3" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
