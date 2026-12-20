export default function ProjectVisual({ variant }) {
  if (variant === "canopy") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 sm:h-52 dark:border-white/[0.06]">
        {/* Isometric map grid */}
        <svg viewBox="0 0 480 220" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="canopyGlow" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="rgb(16 185 129)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="rgb(16 185 129)" stopOpacity="0" />
            </radialGradient>
            <pattern id="isoGrid" width="32" height="18" patternUnits="userSpaceOnUse">
              <path
                d="M16 0 L32 9 L16 18 L0 9 Z"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="480" height="220" fill="url(#isoGrid)" />
          <rect width="480" height="220" fill="url(#canopyGlow)" />

          {/* Road / parcel contours */}
          <path
            d="M40 185 L180 120 L315 155 L445 85"
            stroke="rgba(56,189,248,0.28)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M95 205 L235 140 L370 175"
            stroke="rgba(16,185,129,0.25)"
            strokeWidth="1.2"
          />

          {/* Stylized 3D tree canopy pins */}
          {[
            { x: 140, y: 122, s: 1.05 },
            { x: 205, y: 98, s: 1.25 },
            { x: 255, y: 132, s: 0.95 },
            { x: 300, y: 102, s: 1.1 },
            { x: 350, y: 128, s: 0.85 },
            { x: 185, y: 152, s: 0.8 },
            { x: 235, y: 74, s: 0.72 },
          ].map((t, i) => (
            <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
              <ellipse cx="0" cy="18" rx="11" ry="4.5" fill="rgba(16,185,129,0.18)" />
              <line x1="0" y1="18" x2="0" y2="2" stroke="#52525b" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="0" cy="-6" r="12" fill="rgba(16,185,129,0.22)" stroke="#10b981" strokeWidth="1" />
              <circle cx="-3" cy="-9" r="6" fill="rgba(52,211,153,0.45)" />
            </g>
          ))}
        </svg>

        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md border border-white/10 bg-zinc-900/80 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          3D LAYER · GEOSERVER
        </div>
        <div className="absolute bottom-3 right-3 rounded-md border border-white/10 bg-zinc-900/80 px-2 py-0.5 font-mono text-[10px] text-zinc-400 backdrop-blur-md">
          MapLibre GL · Three.js
        </div>
      </div>
    );
  }

  if (variant === "dashboard") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 p-4 sm:h-52 dark:border-white/[0.06]">
        <div className="flex h-full flex-col justify-between gap-3">
          {/* Top chrome */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-[10px] text-zinc-400">
                account-dashboard / modules
              </span>
            </div>
            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] text-sky-300">
              REST API
            </span>
          </div>

          {/* Two module cards */}
          <div className="grid flex-1 grid-cols-2 gap-3">
            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                  Sales Perf.
                </span>
                <span className="h-1.5 w-6 rounded-full bg-emerald-500/40" />
              </div>
              <div className="flex items-end gap-1.5 pt-2">
                {[38, 62, 48, 78, 66, 92, 74].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h * 0.55}px` }}
                    className={`flex-1 rounded-sm ${
                      i === 5
                        ? "bg-emerald-400"
                        : "bg-emerald-500/35"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-wider text-sky-400">
                  Liability
                </span>
                <span className="h-1.5 w-6 rounded-full bg-sky-500/40" />
              </div>
              <div className="space-y-2 pt-2">
                <div className="space-y-1">
                  <div className="h-1.5 w-4/5 rounded-full bg-white/10">
                    <div className="h-full w-3/4 rounded-full bg-sky-400/80" />
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10">
                  <div className="h-full w-1/2 rounded-full bg-emerald-400/70" />
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-zinc-400/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "crm") {
    return (
      <div className="flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 p-3.5 dark:border-white/[0.06]">
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>lead-pipeline</span>
          <span className="text-emerald-400">CRUD · Auth</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["New", "Active", "Closed"].map((col, idx) => (
            <div key={col} className="space-y-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] p-2">
              <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-500">
                {col}
              </div>
              <div className={`h-2 w-full rounded-sm ${idx === 2 ? "bg-emerald-500/45" : "bg-white/10"}`} />
              <div className="h-2 w-4/5 rounded-sm bg-white/[0.07]" />
              {idx < 2 && <div className="h-2 w-3/5 rounded-sm bg-white/[0.05]" />}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "webdrive") {
    return (
      <div className="flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 p-3.5 dark:border-white/[0.06]">
        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>cloud-storage</span>
          <span className="text-sky-400">Firebase</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["Documents", "Media", "Shared", "Backups"].map((folder, i) => (
            <div
              key={folder}
              className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.025] px-2.5 py-2"
            >
              <span
                className={`h-2.5 w-3 rounded-sm ${
                  i === 0 ? "bg-emerald-400/75" : i === 1 ? "bg-sky-400/70" : "bg-zinc-500/60"
                }`}
              />
              <span className="font-mono text-[9px] text-zinc-300">{folder}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 p-3.5 dark:border-white/[0.06]">
      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
        <span>editorial-cms</span>
        <span className="text-emerald-400">AJAX · SQL</span>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2.5 rounded-md border border-white/[0.06] bg-white/[0.03] p-2">
          <div className="h-7 w-10 shrink-0 rounded-sm bg-emerald-500/20" />
          <div className="flex-1 space-y-1">
            <div className="h-2 w-4/5 rounded-sm bg-white/15" />
            <div className="h-1.5 w-3/5 rounded-sm bg-white/[0.07]" />
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-md border border-white/[0.06] bg-white/[0.02] p-2">
          <div className="h-7 w-10 shrink-0 rounded-sm bg-sky-500/20" />
          <div className="flex-1 space-y-1">
            <div className="h-2 w-3/4 rounded-sm bg-white/15" />
            <div className="h-1.5 w-1/2 rounded-sm bg-white/[0.07]" />
          </div>
        </div>
      </div>
    </div>
  );
}
