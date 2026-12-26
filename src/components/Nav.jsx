import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { profile } from "../data.js";
import { TLink } from "./Link.jsx";

export const PAGES = [
  ["/", "Home"],
  ["/about", "About"],
  ["/work", "Work"],
  ["/experience", "Experience"],
  ["/services", "Services"],
  ["/contact", "Contact"],
];

export default function Nav({ theme, onToggle }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const isOn = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const key = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  return (
    <>
      <header className="nav">
        <TLink to="/" className="brand" aria-label={`${profile.name}, home`}>B</TLink>
        <nav className="pill" aria-label="Primary">
          {PAGES.map(([to, label]) => (
            <TLink key={to} to={to} className={isOn(to) ? "on" : ""} aria-current={isOn(to) ? "page" : undefined}>
              {label}
            </TLink>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="round" onClick={onToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            <span className={`orb ${theme}`} />
          </button>
          <button className={`round burger ${open ? "open" : ""}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <div className={`menu ${open ? "open" : ""}`}>
        <nav aria-label="Mobile">
          {PAGES.map(([to, label], i) => (
            <TLink key={to} to={to} style={{ "--i": i }} className={isOn(to) ? "on" : ""} onClick={() => setOpen(false)}>
              {label}
            </TLink>
          ))}
        </nav>
        <p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
        </p>
      </div>
    </>
  );
}
