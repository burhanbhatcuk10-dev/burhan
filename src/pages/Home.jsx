import { aboutImages, profile, roles, stats, work } from "../data.js";
import { useClock } from "../hooks.js";
import Lake from "../components/Lake.jsx";
import Ring from "../components/Ring.jsx";
import Img from "../components/Img.jsx";
import { Counter, RoleCycle, ScrubText, Title } from "../components/Text.jsx";
import { Cta, Marquee, WorkCard } from "../components/Common.jsx";
import { Magnet, TLink } from "../components/Link.jsx";
import { art } from "../data.js";

export default function Home({ theme }) {
  const clock = useClock();
  return (
    <>
      <section className="hero">
        <Lake theme={theme} />
        <div className="hero-ui wrap">
          <div>
            <p className="avail"><i />Available for new projects. Srinagar, {clock} IST</p>
            <p className="hero-role">
              {profile.title} leading <RoleCycle words={roles} />
            </p>
          </div>
          <div className="row">
            <Magnet>
              <TLink to="/work" className="btn primary">See the work</TLink>
            </Magnet>
            <a className="btn" href={profile.resume} download>Download CV</a>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <ScrubText text={profile.summary} />
        <dl className="stats" data-anim="stagger">
          {stats.map((s) => (
            <div key={s.label}>
              <dd><Counter value={s.value} /></dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <Marquee />

      <section className="section ring-section">
        <div className="wrap">
          <Title className="giant">Turn through the work</Title>
          <p className="lede" data-anim="up">Drag the carousel, then open any project to read about it.</p>
        </div>
        <Ring />
      </section>

      <section className="section wrap">
        <div className="head-row">
          <Title>Selected projects</Title>
          <TLink to="/work" className="btn">All six projects</TLink>
        </div>
        <div className="cards three">
          {work.slice(0, 3).map((w, i) => (
            <WorkCard key={w.id} w={w} speed={i === 1 ? 0.6 : 0} />
          ))}
        </div>
      </section>

      <section className="section wrap split">
        <div className="collage">
          {aboutImages.map((im, i) => (
            <div key={i} className={`c${i}`} data-speed={[0.2, 0.7, 0.45][i]}>
              <div data-anim="wipe">
                <Img art={art(["orbit", "react", "network"][i], i + 1)} photo={im.src} alt={im.alt} />
              </div>
            </div>
          ))}
        </div>
        <div>
          <Title>Engineering, design and growth in one person</Title>
          <p className="lede" data-anim="up">
            From UI/UX and QA automation to leading engineering, design and AI teams, each step shaped how I deliver today.
          </p>
          <div className="row" data-anim="up">
            <TLink to="/about" className="btn primary">About me</TLink>
            <TLink to="/experience" className="btn">My experience</TLink>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
