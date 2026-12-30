/**
 * Preview artwork for a project.
 *
 * If the project has a `thumbnail` in data/portfolio.ts, that real screenshot is
 * shown. Otherwise an illustrative interface is drawn in HTML. Names, figures and
 * results are deliberately blank bars: nothing here is real app data.
 *
 * Everything inside is sized in `em`, and the base font size scales with the tile
 * (cqw), so one drawing works at any width.
 */
import Image from "next/image";
import { Search } from "lucide-react";
import type { Project } from "@/data/portfolio";

type Size = "card" | "wide";

const bar = "block h-[0.55em] rounded-full";

function Window({ size, className = "", children }: { size: Size; className?: string; children: React.ReactNode }) {
  return (
    <div className={`absolute inset-x-0 top-[9cqw] mx-auto w-max text-[2.75cqw] ${size === "wide" ? "sm:top-[6cqw] sm:text-[2cqw]" : ""}`}>
      <div className={`w-[30em] overflow-hidden rounded-[1.1em] shadow-[0_2em_4em_-2em_rgba(16,17,21,0.3)] transition-transform duration-500 ease-soft group-hover:-translate-y-[0.6em] ${className}`}>
        {children}
      </div>
    </div>
  );
}

function Leaderboard({ size }: { size: Size }) {
  return (
    <Window size={size} className="border border-line bg-white">
      <div className="flex items-end justify-between px-[1.6em] pb-[1em] pt-[1.4em]">
        <div>
          <p className="text-[1.35em] font-semibold tracking-[-0.02em]">Kalastra Arts Fest</p>
          <p className="text-muted">Leaderboard</p>
        </div>
        <p className="flex items-center gap-[0.5em] text-accent">
          <span className="h-[0.55em] w-[0.55em] rounded-full bg-accent" /> Live
        </p>
      </div>
      <div className="grid grid-cols-[3em_6em_1fr_3em] border-y border-line bg-paper px-[1.6em] py-[0.5em] text-[0.85em] text-muted">
        <span>Rank</span>
        <span>Team</span>
        <span />
        <span className="text-right">Points</span>
      </div>
      {["A", "B", "C", "D", "E"].map((team, i) => (
        <div key={team} className="grid grid-cols-[3em_6em_1fr_3em] items-center border-b border-line px-[1.6em] py-[0.85em] last:border-0">
          <span className={`flex h-[1.8em] w-[1.8em] items-center justify-center rounded-full ${i === 0 ? "bg-accent text-white" : "border border-line"}`}>
            {i + 1}
          </span>
          <span className="font-medium">Team {team}</span>
          <span className={`${bar} bg-tile`} style={{ width: `${92 - i * 13}%` }} />
          <span className={`${bar} ml-auto w-[2em] bg-ink/15`} />
        </div>
      ))}
    </Window>
  );
}

function Standards({ size }: { size: Size }) {
  return (
    <Window size={size} className="border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-[1.6em] py-[1em]">
        <p className="font-semibold">Spec2IS</p>
        <p className="text-[0.85em] text-muted">Indian Standards Co-Pilot</p>
      </div>
      <div className="px-[1.6em] py-[1.3em]">
        <div className="flex items-center gap-[0.7em] rounded-[0.8em] border border-line py-[0.45em] pl-[0.9em] pr-[0.45em]">
          <Search className="h-[1.1em] w-[1.1em] text-muted" aria-hidden />
          <span className="flex-1 text-muted">Describe the item you are procuring</span>
          <span className="rounded-[0.5em] bg-accent px-[0.9em] py-[0.45em] text-white">Search</span>
        </div>
        <p className="mb-[0.6em] mt-[1.3em] text-[0.85em] text-muted">Matching standards from BIS records</p>
        {[0, 1, 2].map((i) => (
          <div key={i} className={`mb-[0.7em] flex gap-[1.2em] rounded-[0.8em] border p-[1em] ${i === 0 ? "border-accent/50 bg-accent/[0.04]" : "border-line"}`}>
            <span className={`h-fit rounded-[0.4em] px-[0.6em] py-[0.2em] font-mono text-[0.85em] ${i === 0 ? "bg-accent text-white" : "bg-tile"}`}>
              IS ····
            </span>
            <span className="flex-1 space-y-[0.6em] pt-[0.2em]">
              <span className={`${bar} w-[70%] bg-ink/25`} />
              <span className={`${bar} w-full bg-tile`} />
              <span className={`${bar} w-[82%] bg-tile`} />
            </span>
          </div>
        ))}
      </div>
    </Window>
  );
}

function Expenses({ size }: { size: Size }) {
  return (
    <Window size={size} className="bg-[#111114] text-white">
      <div className="px-[1.8em] py-[1.4em]">
        <div className="flex items-center justify-between">
          <p className="text-[1.25em] font-semibold">CashFlow</p>
          <p className="rounded-[0.5em] border border-white/10 px-[0.8em] py-[0.25em] text-[0.85em] text-white/60">INR (₹)</p>
        </div>
        <p className="mt-[1.4em] text-center text-white/55">Total Balance</p>
        <span className="mx-auto mt-[0.7em] block h-[1.9em] w-[11em] rounded-[0.5em] bg-white/90" />
        <div className="mt-[1.4em] grid grid-cols-2 gap-[0.8em]">
          {[
            { label: "Income", color: "bg-[#10b981]" },
            { label: "Expense", color: "bg-[#ef4444]" },
          ].map((item) => (
            <div key={item.label} className="rounded-[0.8em] border border-white/10 bg-white/[0.03] p-[0.9em]">
              <p className="text-white/55">{item.label}</p>
              <span className={`${bar} mt-[0.7em] w-[60%] ${item.color}`} />
            </div>
          ))}
        </div>
        <p className="mb-[0.6em] mt-[1.4em] text-white/55">History</p>
        {[true, false, false].map((income, i) => (
          <div key={i} className="mb-[0.6em] flex items-center gap-[0.9em] rounded-[0.7em] bg-white/[0.04] p-[0.85em]">
            <span className={`h-[1.6em] w-[0.25em] rounded-full ${income ? "bg-[#10b981]" : "bg-[#ef4444]"}`} />
            <span className={`${bar} w-[9em] bg-white/25`} />
            <span className={`${bar} ml-auto w-[3.5em] ${income ? "bg-[#10b981]/70" : "bg-[#ef4444]/70"}`} />
          </div>
        ))}
      </div>
    </Window>
  );
}

/** Two real screenshots, deliberately a little out of line. */
function Layered({ image, size, priority }: { image: NonNullable<Project["thumbnail"]>; size: Size; priority?: boolean }) {
  const frame = "absolute overflow-hidden rounded-[2cqw] shadow-[0_3cqw_6cqw_-3cqw_rgba(16,17,21,0.45)] transition-transform duration-500 ease-soft";
  return (
    <>
      <div aria-hidden className={`${frame} left-[24cqw] top-[5cqw] w-[66cqw] rotate-[5deg] bg-[#24224f] group-hover:rotate-[8deg] aspect-[4/3] ${size === "wide" ? "sm:aspect-[16/10]" : ""}`} />
      <div className={`${frame} left-[9cqw] top-[10cqw] -rotate-[2.5deg] group-hover:rotate-0 w-[76cqw] ${size === "wide" ? "sm:w-[68cqw]" : ""}`}>
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          priority={priority}
          sizes={size === "wide" ? "(min-width: 1152px) 750px, 70vw" : "(min-width: 1152px) 400px, 80vw"}
          className="h-auto w-full"
        />
      </div>
    </>
  );
}

const drawings: Record<string, (props: { size: Size }) => React.ReactNode> = {
  "kalastra-leaderboard": Leaderboard,
  spec2is: Standards,
  cashflow: Expenses,
};

export function ProjectVisual({ project, size = "card", priority }: { project: Project; size?: Size; priority?: boolean }) {
  const Drawing = drawings[project.slug];

  let art: React.ReactNode;
  if (project.thumbnail) {
    art = <Layered image={project.thumbnail} size={size} priority={priority} />;
  } else if (Drawing) {
    art = (
      <div aria-hidden>
        <Drawing size={size} />
      </div>
    );
  } else {
    art = <p className="absolute inset-0 flex items-center justify-center text-[5cqw] font-semibold">{project.title}</p>;
  }

  return (
    <div className={`@container relative w-full overflow-hidden text-left ${size === "wide" ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[4/3]"}`}>
      {art}
    </div>
  );
}
