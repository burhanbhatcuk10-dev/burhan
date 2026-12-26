import { useParams } from "react-router-dom";
import { work } from "../data.js";
import Img from "../components/Img.jsx";
import Flow from "../components/Flow.jsx";
import { ScrubText, Title } from "../components/Text.jsx";
import { TLink } from "../components/Link.jsx";
import NotFound from "./NotFound.jsx";

export default function Project() {
  const { slug } = useParams();
  const i = work.findIndex((w) => w.slug === slug);
  if (i < 0) return <NotFound />;
  const w = work[i];
  const next = work[(i + 1) % work.length];

  return (
    <>
      <header className="phead project">
        <Flow hue={i * 0.16} />
        <div className="wrap">
          <TLink to="/work" className="back">All work</TLink>
          <Title as="h1" className="giant">{w.title}</Title>
          <dl className="meta" data-anim="stagger">
            <div><dt>When</dt><dd>{w.year}</dd></div>
            <div><dt>Discipline</dt><dd>{w.group}</dd></div>
            <div><dt>Tools and focus</dt><dd>{w.tags.join(", ")}</dd></div>
            <div><dt>Outcome</dt><dd>{w.result}</dd></div>
          </dl>
        </div>
      </header>
      <section className="wrap">
        <div className="wide" data-anim="wipe">
          <Img art={w.art} alt={`3D illustration for ${w.title}`} eager />
        </div>
      </section>
      <section className="section wrap">
        <ScrubText text={w.description} />
      </section>
      <section className="section wrap split">
        <div data-speed="0.3">
          <div className="tall" data-anim="wipe">
            <Img art={w.gallery[0]} />
          </div>
        </div>
        <div>
          <Title>What I did</Title>
          <ul className="did" data-anim="stagger">
            {w.did.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap duo">
        <div data-anim="wipe"><Img art={w.gallery[1]} /></div>
        <div data-anim="wipe"><Img art={w.art} photo={w.photo} alt={w.alt} /></div>
      </section>
      <section className="section wrap">
        <TLink to={`/work/${next.slug}`} className="next" data-cursor="Next">
          <Img art={next.art} />
          <span>Next project</span>
          <strong>{next.title}</strong>
        </TLink>
      </section>
    </>
  );
}
