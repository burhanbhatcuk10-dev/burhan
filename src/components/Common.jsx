import { marqueeA, marqueeB, profile } from "../data.js";
import Flow from "./Flow.jsx";
import { Title } from "./Text.jsx";
import { Magnet, TLink, Tilt } from "./Link.jsx";
import Img from "./Img.jsx";

export function PageHead({ title, intro, hue, images }) {
  return (
    <header className="phead">
      <Flow hue={hue} />
      <div className="wrap phead-in">
        <div>
          <Title as="h1" className="giant">{title}</Title>
          <p className="lede" data-anim="up">{intro}</p>
        </div>
        {images && (
          <div className="stack" data-anim="up">
            {images.map((src, i) => (
              <div key={src} className={`stack-item s${i}`} data-speed={0.4 + i * 0.35}>
                <div className="bob">
                  <Img art={src} eager />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

export function Marquee() {
  return (
    <section className="marquee" aria-label="Core skills">
      {[marqueeA, marqueeB].map((items, r) => (
        <div key={r} className={`mq ${r ? "rev" : ""}`}>
          <div className="mq-track">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1}>
                {[...items, ...items].map((t, i) => (
                  <span key={i}>
                    {t}
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function WorkCard({ w, speed }) {
  return (
    <div data-speed={speed}>
      <TLink to={`/work/${w.slug}`} className="card" data-cursor="Open">
        <Tilt>
          <div className="card-media" data-anim="wipe">
            <Img art={w.art} alt={`3D illustration for ${w.title}`} />
          </div>
        </Tilt>
        <h3>{w.title}</h3>
        <p>{w.result}</p>
        <span className="card-year">{w.year}</span>
      </TLink>
    </div>
  );
}

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <Title className="giant">Let’s build something remarkable together.</Title>
        <div className="row" data-anim="up">
          <Magnet>
            <TLink to="/contact" className="btn primary">Start a conversation</TLink>
          </Magnet>
          <a className="btn" href={profile.resume} download>Download résumé</a>
        </div>
      </div>
    </section>
  );
}
