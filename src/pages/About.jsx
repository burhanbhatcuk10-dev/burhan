import { aboutImages, aboutText, art, education, facts, photo, profile } from "../data.js";
import Img from "../components/Img.jsx";
import { ScrubText, Title } from "../components/Text.jsx";
import { Cta, Marquee, PageHead } from "../components/Common.jsx";

const gallery = [
  [art("orbit", 2), photo("photo-1522071820081-009f0129c71c"), "Team collaborating"],
  [art("azure", 2), photo("photo-1558494949-ef010cbdcc31"), "Data center racks"],
  [art("design", 2), photo("photo-1561070791-2526d30994b8"), "Design workspace"],
  [art("react", 3), photo("photo-1461749280684-dccba630e2f6"), "Code on a monitor"],
  [art("seo", 2), photo("photo-1460925895917-afdab827c52f"), "Analytics on a laptop"],
];

export default function About() {
  return (
    <>
      <PageHead
        title="About me"
        intro={`I’m ${profile.name}, a ${profile.title.toLowerCase()} based in ${profile.location}.`}
        hue={0.55}
        images={[art("orbit", 1), art("orbit", 3), art("network", 1)]}
      />
      <section className="section wrap">
        <ScrubText text={aboutText} />
      </section>

      <section className="section wrap split">
        <div className="collage">
          {aboutImages.map((im, i) => (
            <div key={i} className={`c${i}`} data-speed={[0.2, 0.7, 0.45][i]}>
              <div data-anim="wipe">
                <Img art={art(["network", "qa", "react"][i], 2)} photo={im.src} alt={im.alt} />
              </div>
            </div>
          ))}
        </div>
        <div>
          <dl className="facts" data-anim="stagger">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <Title className="sub">Education</Title>
          <ul className="facts" data-anim="stagger">
            {education.map((e) => (
              <li key={e.degree}>
                <b>{e.degree}</b>
                <span>{e.school}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Marquee />

      <section className="section">
        <div className="wrap">
          <Title>The world I work in</Title>
        </div>
        <div className="strip">
          {gallery.map(([a, p, alt], i) => (
            <div key={a} data-speed={i % 2 ? 0.8 : -0.2}>
              <div data-anim="wipe">
                <Img art={a} photo={p} alt={alt} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
