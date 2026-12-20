import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data";
import {
  IconArrowRight,
  IconCheck,
  IconCopy,
  IconDownload,
  IconFileText,
  IconGithub,
  IconLinkedin,
  IconMoon,
  IconSearch,
  IconSun,
} from "./Icons";

export default function CommandPalette({ open, onClose, dark, onToggleTheme }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const actions = useMemo(
    () => [
      {
        group: "Navigate",
        label: "About",
        icon: IconArrowRight,
        run: () => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        group: "Navigate",
        label: "Selected Projects",
        icon: IconArrowRight,
        run: () => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        group: "Navigate",
        label: "Experience Timeline",
        icon: IconArrowRight,
        run: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        group: "Navigate",
        label: "Technical Skills",
        icon: IconArrowRight,
        run: () => {
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        group: "Navigate",
        label: "How I Work",
        icon: IconArrowRight,
        run: () => {
          document.getElementById("process")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        group: "Navigate",
        label: "Education & Certifications",
        icon: IconArrowRight,
        run: () => {
          document.getElementById("credentials")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        group: "Navigate",
        label: "Contact",
        icon: IconArrowRight,
        run: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        group: "Actions",
        label: copied ? "Email Copied!" : `Copy Email (${profile.email})`,
        icon: copied ? IconCheck : IconCopy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 700);
          } catch {
            onClose();
          }
        },
      },
      {
        group: "Actions",
        label: "View Resume (PDF)",
        icon: IconFileText,
        run: () => {
          window.open(profile.resumeUrl, "_blank", "noreferrer");
          onClose();
        },
      },
      {
        group: "Actions",
        label: "Download Resume",
        icon: IconDownload,
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = profile.resumeFileName;
          a.click();
          onClose();
        },
      },
      {
        group: "Actions",
        label: "Open GitHub Profile",
        icon: IconGithub,
        run: () => {
          window.open(profile.github, "_blank", "noreferrer");
          onClose();
        },
      },
      {
        group: "Actions",
        label: "Open LinkedIn Profile",
        icon: IconLinkedin,
        run: () => {
          window.open(profile.linkedin, "_blank", "noreferrer");
          onClose();
        },
      },
      {
        group: "Preferences",
        label: dark ? "Switch to Light Mode" : "Switch to Dark Mode",
        icon: dark ? IconSun : IconMoon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ],
    [copied, dark, onClose, onToggleTheme]
  );

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? actions.filter(
        (a) =>
          a.label.toLowerCase().includes(trimmed) ||
          a.group.toLowerCase().includes(trimmed)
      )
    : actions;

  const groups = [...new Set(filtered.map((a) => a.group))];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/70 px-4 pt-[12vh] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#101013]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-white/[0.08]">
          <IconSearch className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or run an action..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
          />
          <kbd className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {groups.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No matching commands found.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                  {group}
                </div>
                {filtered
                  .filter((a) => a.group === group)
                  .map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.label}
                        type="button"
                        onClick={action.run}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      >
                        <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span>{action.label}</span>
                      </button>
                    );
                  })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
