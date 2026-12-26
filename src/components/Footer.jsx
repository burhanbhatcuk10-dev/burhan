import { profile } from "../data.js";
import { useClock } from "../hooks.js";
import { PAGES } from "./Nav.jsx";
import { TLink } from "./Link.jsx";

export default function Footer() {
  const clock = useClock();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
          <p>Srinagar, {clock} IST</p>
        </div>
        <nav aria-label="Footer">
          {PAGES.map(([to, label]) => (
            <TLink key={to} to={to}>{label}</TLink>
          ))}
        </nav>
        <p>
          © {new Date().getFullYear()} {profile.name}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>
        </p>
      </div>
      <div className="footer-name" aria-hidden="true" data-speed="-0.3">{profile.name}</div>
    </footer>
  );
}
