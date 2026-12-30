import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { education, interests, profile, projectTechnologies, skills } from "@/data/portfolio";

export const metadata: Metadata = { title: "About", description: profile.about[0] };

export default function AboutPage() {
  const [lead, ...rest] = profile.about;
  return (
    <>
      <PageIntro title="A little about me." />

      <section className="wrap mt-10 grid gap-10 md:grid-cols-12">
        <div className="max-w-[38rem] md:col-span-7">
          <p className="text-2xl leading-snug tracking-[-0.02em]">{lead}</p>
          <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 text-sm">
            <Link href="/experience" className="text-link">See my roles and involvement</Link>
          </p>
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          {profile.photo && (
            <Image src={profile.photo.src} width={profile.photo.width} height={profile.photo.height} alt={profile.photo.alt} className="mb-6 h-auto w-full rounded-2xl" />
          )}
          <h2 className="meta border-t border-line pt-4">Education</h2>
          {education.map((e) => (
            <div key={e.institution} className="mt-3">
              <p className="font-semibold leading-snug">{e.institution}</p>
              <p className="mt-1 text-muted">{e.degree}</p>
              <p className="text-muted">{e.note}</p>
            </div>
          ))}
        </aside>
      </section>

      <section className="wrap mt-24" aria-labelledby="skills">
        <h2 id="skills" className="section-title mb-4">Technical skills</h2>
        <dl>
          {skills.map((s) => (
            <div key={s.group} className="grid gap-1 border-t border-line py-5 md:grid-cols-12">
              <dt className="text-muted md:col-span-4">{s.group}</dt>
              <dd className="text-lg tracking-[-0.01em] md:col-span-8">{s.items.join(", ")}</dd>
            </div>
          ))}
          <div className="grid gap-1 border-y border-line py-5 md:grid-cols-12">
            <dt className="text-muted md:col-span-4">Used across my projects</dt>
            <dd className="leading-relaxed md:col-span-8">
              {projectTechnologies.join(", ")}
              <p className="mt-2 text-sm text-muted">Listed apart from the skills above: these appear in projects, at differing levels of depth.</p>
            </dd>
          </div>
        </dl>
      </section>

      <section className="wrap mt-24" aria-labelledby="interests">
        <h2 id="interests" className="section-title mb-4">Interests</h2>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {interests.map((i) => (
            <li key={i} className="border-t border-line py-4 text-2xl font-medium tracking-[-0.03em] text-ink/85">{i}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
