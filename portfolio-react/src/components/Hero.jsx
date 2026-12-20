import { useState } from "react";
import { profile, roles } from "../data";
import useTyping from "../hooks/useTyping";
import {
  IconArrowRight,
  IconCheck,
  IconCopy,
  IconDownload,
  IconFileText,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconMapPin,
} from "./Icons";

export default function Hero() {
  const role = useTyping(roles);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-36 lg:pt-40"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-pattern mask-radial-fade absolute inset-0 opacity-75" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.09] blur-[110px] dark:bg-emerald-500/[0.11]" />
        <div className="absolute right-[10%] top-[18%] h-[280px] w-[320px] rounded-full bg-sky-500/[0.07] blur-[100px] dark:bg-sky-500/[0.08]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7 xl:col-span-8">
            {/* Status pill */}
            <div className="animate-fade-up mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/[0.08] dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>
                {profile.currentRole} @ {profile.currentCompany}
              </span>
              <span className="text-emerald-500/40">•</span>
              <span className="font-mono text-[11px] opacity-90">
                {profile.shortLocation}
              </span>
            </div>

            {/* Monumental heading */}
            <h1
              className="animate-fade-up text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-zinc-900 dark:text-zinc-50 sm:text-6xl lg:text-[4.25rem]"
              style={{ animationDelay: "70ms" }}
            >
              {profile.firstName}
              <br />
              <span className="bg-gradient-to-r from-zinc-900 via-zinc-600 to-zinc-400 bg-clip-text text-transparent dark:from-zinc-100 dark:via-zinc-300 dark:to-zinc-500">
                {profile.lastName}
              </span>
              <span className="text-emerald-500">.</span>
            </h1>

            {/* Typed role line */}
            <div
              className="animate-fade-up mt-5 flex items-center gap-2 font-mono text-sm text-zinc-600 dark:text-zinc-400 sm:text-base"
              style={{ animationDelay: "140ms" }}
            >
              <span className="text-emerald-600 dark:text-emerald-400">&gt;</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                {role || "\u00A0"}
              </span>
              <span className="inline-block h-4 w-[2px] animate-pulse bg-emerald-500" />
            </div>

            {/* Short editorial pitch */}
            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
              style={{ animationDelay: "210ms" }}
            >
              Crafting crisp{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                React.js
              </span>{" "}
              interfaces,{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                3D geospatial map visualizations
              </span>
              , and full-stack web applications engineered for clarity, speed, and
              scale.
            </p>

            {/* Primary CTA row */}
            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "280ms" }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                Explore Work
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-5 py-3 text-sm font-medium text-zinc-800 backdrop-blur-sm transition-all hover:border-zinc-300 hover:bg-white dark:border-white/[0.1] dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-zinc-900"
              >
                <IconDownload className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-3.5 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
              >
                {copied ? (
                  <>
                    <IconCheck className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Email copied
                    </span>
                  </>
                ) : (
                  <>
                    <IconCopy className="h-4 w-4" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Minimal social strip */}
            <div
              className="animate-fade-up mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-zinc-200/80 pt-6 text-xs font-medium text-zinc-500 dark:border-white/[0.07] dark:text-zinc-400"
              style={{ animationDelay: "350ms" }}
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <IconGithub className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <IconLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <IconMail className="h-4 w-4" />
                {profile.email}
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <IconFileText className="h-4 w-4" />
                View PDF
              </a>
            </div>
          </div>

          {/* Right editorial portrait card */}
          <div
            className="animate-fade-up lg:col-span-5 xl:col-span-4"
            style={{ animationDelay: "180ms" }}
          >
            <div className="relative mx-auto max-w-[330px] lg:ml-auto lg:mr-0">
              {/* Soft backplate glow */}
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-emerald-500/20 via-transparent to-sky-500/20 opacity-70 blur-2xl" />

              {/* Framed portrait card */}
              <div className="relative overflow-hidden rounded-[24px] border border-zinc-200/90 bg-white/80 p-2.5 shadow-xl backdrop-blur-sm dark:border-white/[0.1] dark:bg-zinc-900/70 dark:shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-zinc-200 dark:bg-zinc-800">
                  <img
                    src={profile.photoUrl}
                    alt={profile.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Subtle vignette at bottom for caption legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/85 via-zinc-950/30 to-transparent" />

                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-sm font-semibold tracking-tight">
                        {profile.shortLocation}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 font-mono text-[10px] text-zinc-300">
                        <IconMapPin className="h-3 w-3 text-emerald-400" />
                        {profile.coordinates}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compact footer strip inside card */}
                <div className="mt-2.5 flex items-center justify-between px-1.5 py-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    B.Sc. CS · 8.53 CGPA
                  </span>
                  <span>IN · IST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
