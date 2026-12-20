import { useEffect, useState } from "react";
import { data } from "../data";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconX,
} from "./Icons";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

const categories = ["All", "Geospatial & 3D", "Frontend", "Full-Stack"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(null);

  const filtered =
    filter === "All"
      ? data.projects
      : data.projects.filter((p) => p.category === filter);

  const selectedIndex = data.projects.findIndex((p) => p.id === selectedId);
  const selectedProject =
    selectedIndex >= 0 ? data.projects[selectedIndex] : null;

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowRight") {
        setSelectedId(
          data.projects[(selectedIndex + 1) % data.projects.length].id
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedId(
          data.projects[
            (selectedIndex - 1 + data.projects.length) % data.projects.length
          ].id
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject, selectedIndex]);

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects & engineering case studies."
            description="Production features shipped at Ornet Technology alongside full-stack web applications built end to end."
            right={
              <div className="flex flex-wrap gap-1.5 rounded-xl border border-zinc-200/80 bg-white/70 p-1 backdrop-blur-sm dark:border-white/[0.08] dark:bg-zinc-900/50">
                {categories.map((cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilter(cat)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950"
                          : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            }
          />
        </Reveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {filtered.map((project, idx) => {
            const isLarge = filter === "All" && project.featured;
            const colSpan = isLarge ? "md:col-span-3" : "md:col-span-2";

            return (
              <Reveal key={project.id} delay={idx * 60} className={colSpan}>
                <SpotlightCard
                  as="button"
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className="group flex h-full w-full flex-col p-5 text-left transition-transform duration-300 hover:-translate-y-0.5 sm:p-6"
                >
                  <div className="flex h-full flex-col">
                    <ProjectVisual variant={project.visual} />

                    {/* Meta row */}
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          {project.index}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">/</span>
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          {project.category}
                        </span>
                        {project.company && (
                          <span className="rounded-md border border-emerald-500/20 bg-emerald-500/[0.08] px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                            {project.company}
                          </span>
                        )}
                      </div>
                      <IconArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                    </div>

                    {/* Title & description */}
                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400 sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>

                    {/* Tech stack pills */}
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {project.tech.slice(0, isLarge ? 5 : 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-zinc-200/80 bg-zinc-100/80 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700 dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > (isLarge ? 5 : 3) && (
                        <span className="rounded-md border border-zinc-200/80 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/[0.07] dark:text-zinc-400">
                          +{project.tech.length - (isLarge ? 5 : 3)}
                        </span>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#101013] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:text-zinc-900 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              <IconX className="h-4 w-4" />
            </button>

            <div className="mb-4 flex flex-wrap items-center gap-2 pr-10">
              <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                PROJECT {selectedProject.index}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {selectedProject.category}
              </span>
              {selectedProject.company && (
                <span className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                  {selectedProject.company}
                </span>
              )}
            </div>

            <h3
              id="project-modal-title"
              className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl"
            >
              {selectedProject.title}
            </h3>

            <div className="mt-5">
              <ProjectVisual variant={selectedProject.visual} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {selectedProject.description}
            </p>

            {/* Key highlights */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                Key Contributions
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Prev / Next navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-zinc-200 pt-5 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() =>
                  setSelectedId(
                    data.projects[
                      (selectedIndex - 1 + data.projects.length) %
                        data.projects.length
                    ].id
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.06]"
              >
                <IconArrowLeft className="h-3.5 w-3.5" />
                Previous
              </button>
              <span className="font-mono text-[11px] text-zinc-400">
                {selectedIndex + 1} / {data.projects.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedId(
                    data.projects[(selectedIndex + 1) % data.projects.length].id
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.06]"
              >
                Next
                <IconArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
