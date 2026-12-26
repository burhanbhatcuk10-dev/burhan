import { art, photo, services, skillGroups } from "../data.js";
import Img from "../components/Img.jsx";
import { Title } from "../components/Text.jsx";
import { Cta, Marquee, PageHead } from "../components/Common.jsx";
import { TLink, Tilt } from "../components/Link.jsx";

const SERVICE_PICS = [
  [art("erp", 1), photo("photo-1519389950473-47ba0277781c")],
  [art("azure", 3), photo("photo-1555066931-4365d14bab8c")],
  [art("seo", 1), photo("photo-1460925895917-afdab827c52f")],
];
const SKILL_PICS = [art("orbit", 2), art("react", 1), art("network", 3), art("design", 3)];

export default function Services() {
  return (
    <>
      <PageHead title="Services and skills" intro="Three ways I can help, and the toolkit behind them." hue={0.32} images={[art("seo", 3), art("react", 2), art("network", 2)]} />
      <section className="section wrap stackcards">
        {services.map((s, i) => (
          <article key={s.title} className="service" style={{ "--i": i }}>
            <div>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <TLink to="/contact" className="btn primary">Start a conversation</TLink>
            </div>
            <div className="service-pic">
              <Img art={SERVICE_PICS[i][0]} photo={SERVICE_PICS[i][1]} />
            </div>
          </article>
        ))}
      </section>
      <Marquee />
      <section className="section wrap">
        <Title>Skills that ship</Title>
        <div className="cards two">
          {skillGroups.map((g, i) => (
            <div key={g.title} data-anim="up">
              <Tilt className="skill" tilt={6}>
                <div className="skill-pic"><Img art={SKILL_PICS[i]} /></div>
                <h3>{g.title}</h3>
                <ul data-anim="stagger">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Tilt>
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
