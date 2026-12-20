import { useCallback, useEffect, useState } from "react";
import AboutBento from "./components/AboutBento";
import CommandPalette from "./components/CommandPalette";
import Contact from "./components/Contact";
import Credentials from "./components/Credentials";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import WorkProcess from "./components/WorkProcess";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light") return false;
    if (saved === "dark") return true;
  } catch {
    // Ignore storage errors
  }
  return true;
}

export default function App() {
  const [dark, setDark] = useState(getInitialTheme);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => setDark((d) => !d), []);
  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-100">
      <Navbar
        dark={dark}
        onToggleTheme={toggleTheme}
        onOpenCommand={openCommand}
      />

      <main>
        <Hero />
        <AboutBento />
        <Projects />
        <Experience />
        <Skills />
        <WorkProcess />
        <Credentials />
        <Contact />
      </main>

      <Footer onOpenCommand={openCommand} />

      {commandOpen && (
        <CommandPalette
          open={commandOpen}
          onClose={closeCommand}
          dark={dark}
          onToggleTheme={toggleTheme}
        />
      )}
    </div>
  );
}
