import { useEffect, useRef, useState } from "react";

// Each section gets its own background, heading color and left border color.
// Edit any of these freely.
const sectionStyles = {
  "Summary":               { bg: "bg-blue-50",   title: "text-blue-700",   border: "border-l-blue-600" },
  "Technical Skills":      { bg: "bg-purple-50", title: "text-purple-700", border: "border-l-purple-600" },
  "Projects":              { bg: "bg-white",     title: "text-green-700",  border: "border-l-green-600" },
  "Experience":            { bg: "bg-white",     title: "text-orange-700", border: "border-l-orange-500" },
  "Education":             { bg: "bg-pink-50",   title: "text-pink-700",   border: "border-l-pink-500" },
  "Certifications":        { bg: "bg-teal-50",   title: "text-teal-700",   border: "border-l-teal-600" },
  "Achievements":          { bg: "bg-red-50",    title: "text-red-700",    border: "border-l-red-600" },
  "Languages & Interests": { bg: "bg-indigo-50", title: "text-indigo-700", border: "border-l-indigo-600" },
    "How I Work":            { bg: "bg-cyan-50",   title: "text-cyan-700",   border: "border-l-cyan-600" },
};

const fallback = { bg: "bg-white", title: "text-blue-700", border: "border-l-blue-600" };

export default function Section({ title, children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const style = sectionStyles[title] || fallback;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`card ${style.bg} text-gray-900 border border-gray-200 border-l-[6px] ${style.border}
        shadow-sm hover:shadow-xl hover:scale-[1.01]
        transition-all duration-500
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="card-body">
        <h2 className={`card-title text-2xl font-bold ${style.title}`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}