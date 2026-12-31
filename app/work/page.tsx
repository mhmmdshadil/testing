import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { collaborations, publishedProjects } from "@/data/portfolio";

const intro = "A collection of things I've built, experimented with, and contributed to.";

export const metadata: Metadata = { title: "Selected Work", description: intro };

export default function WorkPage() {
  return (
    <>
      <PageIntro title="Selected Work">{intro}</PageIntro>

      <section className="wrap mt-12 grid gap-x-7 gap-y-14 md:grid-cols-2" aria-label="Projects">
        {publishedProjects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.08}>
            <ProjectCard project={project} priority={i < 2} />
          </Reveal>
        ))}
      </section>

      <section className="wrap mt-24" aria-labelledby="collaborative">
        <div className="relative overflow-hidden rounded-3xl bg-night text-white md:grid md:grid-cols-12">
          {/* one soft blue light, borrowed from the dark product references */}
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl" />
          <div className="relative border-white/10 p-7 sm:p-10 md:col-span-5 md:border-r">
            <h2 id="collaborative" className="text-3xl font-semibold leading-tight tracking-[-0.03em]">
              Collaborative Development
            </h2>
            <p className="mt-4 max-w-[24rem] leading-relaxed text-white/65">
              Contributing to websites and digital platforms across campus communities.
            </p>
            <p className="mt-6 max-w-[24rem] text-sm leading-relaxed text-white/65">
              These sites were built together with other developers. What is listed beside each one is my part.
            </p>
          </div>
          <ul className="relative divide-y divide-white/10 px-7 sm:px-10 md:col-span-7">
            {collaborations.map((site) => (
              <li key={site.name} className="py-7">
                <h3 className="text-lg font-medium tracking-[-0.01em]">
                  {site.url ? (
                    <a href={site.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{site.name}</a>
                  ) : (
                    site.name
                  )}
                </h3>
                <p className="mt-1 text-sm text-white/55">{site.summary}</p>
                <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-white/85">
                  {site.contributions.map((c) => (
                    <li key={c} className="flex gap-3">
                      <span aria-hidden className="mt-[0.62em] h-1 w-1 shrink-0 rounded-full bg-[#7c9bff]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
