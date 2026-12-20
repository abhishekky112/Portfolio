import { data } from "../data";
import { IconAward, IconGlobe, IconGraduationCap } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

export default function Credentials() {
  return (
    <section id="credentials" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Background"
            title="Education, certifications & interests."
            description="Academic foundations, continuous learning credentials, and the personal pursuits beyond the keyboard."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Education (5 cols) */}
          <Reveal className="lg:col-span-5">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100/80 text-emerald-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-emerald-400">
                  <IconGraduationCap className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                  Education
                </h3>
              </div>

              <div className="space-y-4">
                {data.education.map((edu, i) => (
                  <div
                    key={edu.degree}
                    className={`rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-white/[0.06] dark:bg-white/[0.025] ${
                      i === 0 ? "ring-1 ring-emerald-500/20" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {edu.period}
                      </span>
                      <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                        {edu.score}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Certifications (4 cols) */}
          <Reveal delay={70} className="lg:col-span-4">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100/80 text-emerald-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-emerald-400">
                  <IconAward className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                  Certifications
                </h3>
              </div>

              <div className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
                {data.certifications.map((cert, i) => (
                  <div
                    key={cert.title}
                    className={`flex items-start gap-3 ${
                      i === 0 ? "pb-4" : i === data.certifications.length - 1 ? "pt-4" : "py-4"
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Languages & Interests (3 cols) */}
          <Reveal delay={140} className="lg:col-span-3">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100/80 text-emerald-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-emerald-400">
                  <IconGlobe className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                  Beyond Code
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                    Languages
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.personal.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-300"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                    Hobbies
                  </p>
                  <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                    {data.personal.hobbies.map((hobby) => (
                      <li key={hobby} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-emerald-500" />
                        {hobby}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                    Interests
                  </p>
                  <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                    {data.personal.interests.map((interest) => (
                      <li key={interest} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-sky-500" />
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
