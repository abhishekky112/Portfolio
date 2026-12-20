import { data } from "../data";
import { SkillIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Stack"
            title="Tools & technologies I build with."
            description="A balanced full-stack toolkit spanning modern frontend engineering, backend APIs, databases, and 3D geospatial visualization."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.skills.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 55}>
              <SpotlightCard className="h-full p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100/80 text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-emerald-400">
                      <SkillIcon name={group.icon} className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/[0.06] hover:text-zinc-900 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-emerald-500/35 dark:hover:bg-emerald-500/[0.08] dark:hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
