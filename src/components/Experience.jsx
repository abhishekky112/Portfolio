import { data } from "../data";
import { IconMapPin } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Career timeline & impact."
            description="Hands-on engineering experience shipping React applications, geospatial 3D interfaces, and full-stack REST APIs."
          />
        </Reveal>

        <div className="relative space-y-6">
          {/* Vertical hairline rail on desktop */}
          <div className="pointer-events-none absolute bottom-4 left-[19px] top-4 hidden w-px bg-zinc-200 dark:bg-white/[0.08] md:left-[220px] md:block" />

          {data.experience.map((job, idx) => (
            <Reveal key={job.company} delay={idx * 90}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-[200px_40px_1fr] md:gap-0">
                {/* Date column */}
                <div className="flex flex-col md:items-end md:pr-4 md:pt-6 md:text-right">
                  <span className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {job.duration}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <IconMapPin className="h-3 w-3 text-emerald-500" />
                    {job.location}
                  </span>
                </div>

                {/* Timeline node */}
                <div className="hidden justify-center pt-7 md:flex">
                  <span
                    className={`relative z-10 h-3 w-3 rounded-full ring-4 ring-zinc-50 dark:ring-[#09090b] ${
                      job.current
                        ? "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.65)]"
                        : "bg-zinc-400 dark:bg-zinc-600"
                    }`}
                  />
                </div>

                {/* Experience card */}
                <SpotlightCard className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-xl">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                        {job.company}
                      </p>
                    </div>
                    {job.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Active Role
                      </span>
                    )}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
