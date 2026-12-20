import { useState } from "react";
import { profile } from "../data";
import {
  IconCheck,
  IconCopy,
  IconDownload,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
} from "./Icons";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white/90 p-8 shadow-sm dark:border-white/[0.09] dark:bg-zinc-900/60 sm:p-12 lg:p-16">
            {/* Subtle background mesh glow */}
            <div className="pointer-events-none absolute inset-0 -z-0">
              <div className="bg-dot-pattern absolute inset-0 opacity-60" />
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-[90px]" />
              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-500/10 blur-[90px]" />
            </div>

            <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Get in touch
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
                  Let&apos;s build something meaningful together.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Open to discussing engineering opportunities, interesting web &
                  geospatial projects, or collaborating on open-source work.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    <IconMail className="h-4 w-4" />
                    Send an Email
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-white/20"
                  >
                    {copied ? (
                      <>
                        <IconCheck className="h-4 w-4 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <IconCopy className="h-4 w-4" />
                        Copy Email
                      </>
                    )}
                  </button>

                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-white/20"
                  >
                    <IconDownload className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Resume
                  </a>
                </div>
              </div>

              {/* Direct details card */}
              <div className="w-full max-w-sm space-y-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-5 backdrop-blur-sm dark:border-white/[0.08] dark:bg-zinc-950/70">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-lg p-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
                >
                  <IconMail className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="truncate font-mono text-xs">{profile.email}</span>
                </a>

                <a
                  href={profile.phoneHref}
                  className="flex items-center gap-3 rounded-lg p-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
                >
                  <IconPhone className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-mono text-xs">{profile.phone}</span>
                </a>

                <div className="flex items-center gap-3 rounded-lg p-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <IconMapPin className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs">{profile.location}</span>
                </div>

                <div className="mt-2 flex gap-2 border-t border-zinc-200/80 pt-3 dark:border-white/[0.07]">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
                  >
                    <IconGithub className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
                  >
                    <IconLinkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
