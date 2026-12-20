import { useEffect, useState } from "react";
import { data, profile } from "../data";
import {
  IconArrowUpRight,
  IconBriefcase,
  IconClock,
  IconLayers,
  IconTrophy,
} from "./Icons";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

function useLocalISTTime() {
  const formatTime = () => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
    } catch {
      return "--:--";
    }
  };

  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function AboutBento() {
  const time = useLocalISTTime();

  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {/* Summary + Factual Stats (4 cols) */}
            <SpotlightCard className="p-6 sm:p-8 md:col-span-4">
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    About
                  </span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
                    Engineering reliable software with a sharp eye for detail.
                  </h2>
                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                    {data.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-zinc-200/80 pt-6 dark:border-white/[0.07] sm:grid-cols-4">
                  {profile.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-mono text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Current Role (2 cols) */}
            <SpotlightCard className="p-6 md:col-span-2">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <IconBriefcase className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Current
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    27 Jul 2026 – Present
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
                    {profile.currentRole}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {profile.currentCompany} · Ghansoli
                  </p>
                </div>

                <a
                  href="#experience"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 transition-colors hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  View experience timeline
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>

            {/* Focus: Geospatial 3D (2 cols) */}
            <SpotlightCard className="p-6 md:col-span-2">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <IconLayers className="h-3.5 w-3.5 text-emerald-500" />
                    Focus Area
                  </span>
                </div>

                {/* Minimal topographic vector motif */}
                <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100/70 dark:border-white/[0.06] dark:bg-zinc-950/70">
                  <svg
                    viewBox="0 0 260 96"
                    className="h-full w-full opacity-80"
                    fill="none"
                  >
                    <path
                      d="M-10 72 C40 42, 95 88, 150 48 C195 15, 225 58, 270 30"
                      stroke="rgb(16 185 129)"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M-10 56 C55 24, 110 70, 165 34 C205 8, 235 42, 270 18"
                      stroke="rgb(56 189 248)"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M-10 86 C45 64, 100 94, 155 68 C200 46, 230 74, 270 52"
                      stroke="rgb(16 185 129)"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                    />
                    <circle cx="88" cy="59" r="3.5" fill="rgb(16 185 129)" />
                    <circle cx="150" cy="48" r="4" fill="rgb(56 189 248)" />
                    <circle cx="150" cy="48" r="9" stroke="rgb(56 189 248)" strokeOpacity="0.35" />
                    <circle cx="212" cy="36" r="3" fill="rgb(16 185 129)" />
                  </svg>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                    3D Geospatial & GIS
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    MapLibre GL · Three.js · GeoServer
                  </p>
                </div>
              </div>
            </SpotlightCard>

            {/* Location & Local Time (2 cols) */}
            <SpotlightCard className="p-6 md:col-span-2">
              <div className="flex h-full flex-col justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <IconClock className="h-3.5 w-3.5 text-emerald-500" />
                  Local Time
                </span>

                <div>
                  <div className="font-mono text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                    {time}
                  </div>
                  <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    Asia / Kolkata (IST)
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-200/80 pt-3 text-xs dark:border-white/[0.06]">
                  <span className="text-zinc-600 dark:text-zinc-300">
                    {profile.shortLocation}, IN
                  </span>
                  <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    UTC+5:30
                  </span>
                </div>
              </div>
            </SpotlightCard>

            {/* Achievements (2 cols) */}
            <SpotlightCard className="p-6 md:col-span-2">
              <div className="flex h-full flex-col justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <IconTrophy className="h-3.5 w-3.5 text-emerald-500" />
                  Achievements
                </span>

                <ul className="space-y-3">
                  {data.achievements.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <div>
                        <p className="text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
