import Header from "./components/Header";
import Section from "./components/Section";
import Footer from "./components/Footer";
import { data } from "./data";

// Each card takes the next color in this list (edit freely).
const cardColors = [
  { bg: "bg-sky-100",     border: "border-sky-500",     title: "text-sky-800" },
  { bg: "bg-emerald-100", border: "border-emerald-500", title: "text-emerald-800" },
  { bg: "bg-amber-100",   border: "border-amber-500",   title: "text-amber-800" },
  { bg: "bg-rose-100",    border: "border-rose-500",    title: "text-rose-800" },
  { bg: "bg-violet-100",  border: "border-violet-500",  title: "text-violet-800" },
];

const skillColors = [
  { bg: "bg-sky-50",     border: "border-sky-500",     title: "text-sky-800",     chip: "border-sky-300" },
  { bg: "bg-emerald-50", border: "border-emerald-500", title: "text-emerald-800", chip: "border-emerald-300" },
  { bg: "bg-amber-50",   border: "border-amber-500",   title: "text-amber-800",   chip: "border-amber-300" },
  { bg: "bg-rose-50",    border: "border-rose-500",    title: "text-rose-800",    chip: "border-rose-300" },
  { bg: "bg-violet-50",  border: "border-violet-500",  title: "text-violet-800",  chip: "border-violet-300" },
  { bg: "bg-teal-50",    border: "border-teal-500",    title: "text-teal-800",    chip: "border-teal-300" },
];

const BulletList = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1 text-gray-900">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export default function App() {
  return (
    <div className="max-w-5xl mx-auto my-6 bg-slate-100 text-gray-900">
      <Header />

      <main className="bg-gray-50 shadow-xl border border-gray-200 p-6 space-y-5">
        <Section title="Summary">
          <p className="text-gray-900">{data.summary}</p>
        </Section>

      <Section title="Technical Skills">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {data.skills.map((group, i) => {
      const c = skillColors[i % skillColors.length];
      return (
        <div
          key={group.category}
          className={`${c.bg} ${c.border} border-t-4 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-4`}
        >
          <h3 className={`font-bold mb-3 ${c.title}`}>{group.category}</h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((skill) => (
              <span
                key={skill}
                className={`px-2.5 py-1 rounded-full bg-white border ${c.chip} text-gray-900 text-xs sm:text-sm font-medium`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      );
    })}
  </div>
</Section>
        
         <Section title="How I Work">
  <p className="text-lg font-semibold text-cyan-800">
    {data.workProcessIntro.heading}
  </p>
  <p className="text-gray-700 mb-4">{data.workProcessIntro.text}</p>

  <ol className="relative border-l-4 border-cyan-300 ml-5 space-y-6">
    {data.workProcess.map((step) => (
      <li key={step.number} className="ml-8 relative">
        {/* numbered point on the line */}
        <span className="absolute -left-[54px] top-3 flex items-center justify-center w-10 h-10 rounded-full bg-cyan-600 text-white font-bold ring-4 ring-cyan-50">
          {step.number}
        </span>

        {/* step card */}
        <div className="bg-white border border-cyan-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-4">
          <p className="text-xs font-bold tracking-widest text-cyan-600">
            {step.phase}
          </p>
          <h3 className="text-lg font-bold text-gray-900 uppercase">
            {step.title}
          </h3>
          <p className="text-gray-800 mt-1">{step.text}</p>
        </div>
      </li>
    ))}
  </ol>
</Section>
        <Section title="Projects">
          {data.projects.map((p, i) => {
            const c = cardColors[i % cardColors.length];
            return (
              <div
                key={p.title}
                className={`${c.bg} ${c.border} text-gray-900 border-l-4 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 mb-3 p-4`}
              >
                <h3 className={`text-lg font-bold mb-2 ${c.title}`}>{p.title}</h3>
                <BulletList items={p.points} />
              </div>
            );
          })}
        </Section>

        <Section title="Experience">
          {data.experience.map((job, i) => {
            const c = cardColors[(i + 3) % cardColors.length];
            return (
              <div
                key={job.title}
                className={`${c.bg} ${c.border} text-gray-900 border-l-4 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 mb-3 p-4`}
              >
                <h3 className={`font-semibold text-lg ${c.title}`}>{job.title}</h3>
                <p className="text-sm text-gray-700 mb-2">
                  {job.location}
                  {job.duration && ` | ${job.duration}`}
                </p>
                <BulletList items={job.points} />
              </div>
            );
          })}
        </Section>

        <Section title="Education">
          <BulletList items={data.education} />
        </Section>

        <Section title="Certifications">
          <BulletList items={data.certifications} />
        </Section>

        <Section title="Achievements">
          <BulletList items={data.achievements} />
        </Section>

        <Section title="Languages & Interests">
          <p className="text-gray-900"><b>Languages:</b> Hindi, English, Marathi</p>
          <p className="text-gray-900"><b>Hobbies:</b> Early morning running, physical activities</p>
          <p className="text-gray-900"><b>Interests:</b> Problem solving, learning new technologies, defence topics</p>
        </Section>
      </main>

      <Footer />
    </div>
  );
}