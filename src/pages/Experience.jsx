import { art, education, experience, profile } from "../data.js";
import Img from "../components/Img.jsx";
import { Title } from "../components/Text.jsx";
import { Cta, PageHead } from "../components/Common.jsx";

const PICS = [["orbit", "erp"], ["qa", "azure"], ["design", "react"]];

export default function Experience() {
  return (
    <>
      <PageHead title="Experience" intro="Ten years across three disciplines: design, automation and technical leadership." hue={0.78} images={[art("azure", 1), art("erp", 3), art("qa", 1)]} />
      <section className="section wrap">
        <div className="timeline">
          <span className="tl-line" data-anim="line" />
          {experience.map((e, i) => (
            <article key={e.role} className="job">
              <div className="job-side">
                <div className="sticky">
                  <p className="period">{e.period}</p>
                  <div className="job-pics">
                    {PICS[i].map((k, n) => (
                      <div key={k} data-anim="wipe">
                        <Img art={art(k, n + 2)} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <Title>{e.role}</Title>
                <p className="lede">{e.team}</p>
                <ul className="did" data-anim="stagger">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section wrap">
        <Title>Education</Title>
        <div className="cards two">
          {education.map((ed, i) => (
            <div key={ed.degree} className="edu" data-anim="up">
              <Img art={art("network", i + 2)} />
              <h3>{ed.degree}</h3>
              <p>{ed.school}</p>
            </div>
          ))}
        </div>
        <div className="row" data-anim="up">
          <a className="btn primary" href={profile.resume} download>Download résumé (PDF)</a>
        </div>
      </section>
      <Cta />
    </>
  );
}
