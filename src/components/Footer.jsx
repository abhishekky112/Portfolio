import { profile } from "../data";
import { IconArrowUp, IconGithub, IconLinkedin, IconMail } from "./Icons";

export default function Footer({ onOpenCommand }) {
  return (
    <footer className="border-t border-zinc-200/80 py-8 dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>

        <button
          type="button"
          onClick={onOpenCommand}
          className="hidden items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-zinc-500 transition-colors hover:text-zinc-900 dark:border-white/[0.07] dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:text-white sm:inline-flex"
        >
          <span>Press</span>
          <kbd className="rounded bg-zinc-200/80 px-1.5 py-0.5 text-[10px] text-zinc-700 dark:bg-white/10 dark:text-zinc-200">
            Ctrl K
          </kbd>
          <span>to navigate</span>
        </button>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
          >
            <IconGithub className="h-3.5 w-3.5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
          >
            <IconLinkedin className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
          >
            <IconMail className="h-3.5 w-3.5" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 text-zinc-500 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
          >
            <IconArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
