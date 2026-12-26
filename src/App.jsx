import { useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { prefersReducedMotion } from "./hooks.js";
import { useAnims } from "./lib/anim.js";
import { Go } from "./components/Link.jsx";
import Nav, { PAGES } from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Work from "./pages/Work.jsx";
import Project from "./pages/Project.jsx";
import Experience from "./pages/Experience.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { work } from "./data.js";

const readTheme = () => {
  try {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
};

export default function App() {
  const raw = useLocation().pathname;
  const pathname = raw.replace(/(.)\/+$/, "$1");
  const navigate = useNavigate();
  const [theme, setTheme] = useState(readTheme);
  const [loading, setLoading] = useState(() => !prefersReducedMotion());
  const lenis = useRef(null);
  const wipe = useRef(null);
  const busy = useRef(false);
  // Animations start once the loader has gone.
  const page = useAnims(loading ? "loading" : pathname);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const l = new Lenis({ lerp: 0.1 });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--p", max > 0 ? scrollY / max : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const name = PAGES.find(([to]) => to === pathname)?.[1] || work.find((w) => pathname === `/work/${w.slug}`)?.title;
    document.title = pathname === "/" ? "Burhan Bhat | Project Manager, IT, Web and Digital Operations" : `${name || "Page not found"} | Burhan Bhat`;
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(id);
  }, [pathname]);

  const go = useCallback(
    (to) => {
      if (to === location.pathname || busy.current) return;
      if (prefersReducedMotion()) return navigate(to);
      busy.current = true;
      gsap
        .timeline({ onComplete: () => (busy.current = false) })
        .set(wipe.current, { yPercent: 100, display: "grid" })
        .to(wipe.current, { yPercent: 0, duration: 0.6, ease: "expo.inOut" })
        .add(() => navigate(to))
        .to(wipe.current, { yPercent: -100, duration: 0.7, ease: "expo.inOut" }, "+=0.15")
        .set(wipe.current, { display: "none" });
    },
    [navigate]
  );

  const done = useCallback(() => setTimeout(() => setLoading(false), 450), []);

  return (
    <Go.Provider value={go}>
      {loading && <Loader onDone={done} />}
      <div className="wipe" ref={wipe} aria-hidden="true">
        <span>Burhan Bhat</span>
      </div>
      <div className="progress" aria-hidden="true" />
      <Cursor />
      <Nav theme={theme} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <div ref={page}>
        <main key={loading ? "wait" : pathname}>
          <Routes>
            <Route path="/" element={<Home theme={theme} />} />
            <Route path="/about" element={<About />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<Project />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Go.Provider>
  );
}
