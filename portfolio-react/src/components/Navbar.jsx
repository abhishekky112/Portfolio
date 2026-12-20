import { useEffect, useState } from "react";
import { profile } from "../data";
import {
  IconCommand,
  IconFileText,
  IconMenu,
  IconMoon,
  IconSun,
  IconX,
} from "./Icons";

const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ dark, onToggleTheme, onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-zinc-200/80 bg-zinc-50/80 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#09090b]/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white font-mono text-xs font-bold tracking-tighter text-zinc-900 shadow-sm transition-colors group-hover:border-emerald-500/50 dark:border-white/10 dark:bg-zinc-900 dark:text-white">
            {profile.initials}
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-zinc-50 dark:ring-[#09090b]" />
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 rounded-full border border-zinc-200/80 bg-white/70 px-2 py-1 backdrop-blur-md dark:border-white/[0.07] dark:bg-zinc-900/50 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-zinc-900 text-white shadow-sm dark:bg-white/10 dark:text-white"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="hidden items-center gap-2 rounded-lg border border-zinc-200 bg-white/70 px-2.5 py-1.5 font-mono text-[11px] text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-zinc-100 sm:inline-flex"
          >
            <IconCommand className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white/70 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-zinc-100"
          >
            {dark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
          </button>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:inline-flex"
          >
            <IconFileText className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white/70 text-zinc-700 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:text-zinc-300 md:hidden"
          >
            {menuOpen ? <IconX className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-zinc-200/80 bg-zinc-50/95 px-5 py-4 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#09090b]/95 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex gap-2 border-t border-zinc-200 pt-3 dark:border-white/[0.06]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <IconCommand className="h-3.5 w-3.5" />
                Quick Menu
              </button>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
              >
                <IconFileText className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
