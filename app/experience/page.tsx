import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { experienceCategories, experiences, formatPeriod, type Experience, type Position } from "@/data/portfolio";

const intro = "The communities I've contributed to, the roles I've taken on, and the things I've worked towards.";

export const metadata: Metadata = { title: "Experience & Involvement", description: intro };

function Responsibilities({ position }: { position: Position }) {
  return (
    <>
      {position.description && <p className="mt-3 text-muted">{position.description}</p>}
      {position.responsibilities.length > 0 && (
        <ul className="mt-3 max-w-[38rem] space-y-1.5 text-[0.9375rem] leading-relaxed text-ink/75">
          {position.responsibilities.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      )}
      {position.skills.length > 0 && (
        <p className="meta mt-3">
          <span className="sr-only">Skills: </span>
          {position.skills.join(" / ")}
        </p>
      )}
    </>
  );
}

function Entry({ item }: { item: Experience }) {
  const single = item.positions.length === 1;
  return (
    <li className="relative border-l border-line pb-12 pl-7 last:pb-0 sm:pl-9">
      {/* filled dot: still in this role */}
      <span aria-hidden className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full ${item.endDate ? "border border-ink/30 bg-paper" : "bg-accent"}`} />
      <p className="meta">{formatPeriod(item.startDate, item.endDate)}</p>
      <h3 className="mt-1 text-2xl font-semibold tracking-[-0.025em]">
        {single ? item.positions[0].title : item.organization}
      </h3>
      <p className="text-muted">{single ? item.organization : item.organizationNote}</p>

      {single ? (
        <Responsibilities position={item.positions[0]} />
      ) : (
        <div className="mt-5 divide-y divide-line border-t border-line">
          {item.positions.map((position) => (
            <div key={position.title} className="py-5 last:pb-0">
              <h4 className="font-semibold">{position.title}</h4>
              <Responsibilities position={position} />
            </div>
          ))}
        </div>
      )}
    </li>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageIntro title="Experience & Involvement">{intro}</PageIntro>
      <div className="wrap mt-14">
        {experienceCategories.map((category) => {
          const items = experiences.filter((e) => e.category === category.id).sort((a, b) => a.order - b.order);
          if (!items.length) return null;
          return (
            <section key={category.id} aria-labelledby={category.id} className="grid gap-8 border-t border-line py-12 md:grid-cols-12">
              <h2 id={category.id} className="section-title h-fit max-w-[14rem] md:sticky md:top-24 md:col-span-4">
                {category.title}
              </h2>
              <ol className="md:col-span-8">
                {items.map((item) => (
                  <Entry key={item.id} item={item} />
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
