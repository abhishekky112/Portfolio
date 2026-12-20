import { useRef } from "react";

export default function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
  onClick,
  ...rest
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card rounded-2xl border border-zinc-200/90 bg-white/85 shadow-sm backdrop-blur-sm transition-all duration-300 dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-none ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
