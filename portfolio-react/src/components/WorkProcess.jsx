import { data } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function WorkProcess() {
  return (
    <section id="process" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How I Work"
            title={data.workProcessIntro.heading}
            description={data.workProcessIntro.text}
          />
        </Reveal>

        <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.workProcess.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 70}>
              <SpotlightCard className="group flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                    {step.phase}
                  </span>
                  <span className="font-mono text-3xl font-bold tracking-tighter text-zinc-200 transition-colors group-hover:text-emerald-500/35 dark:text-zinc-800 dark:group-hover:text-emerald-400/30">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {step.text}
                </p>

                {/* Subtle progress line */}
                <div className="mt-auto pt-6">
                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${(idx + 1) * 25}%` }}
                    />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
