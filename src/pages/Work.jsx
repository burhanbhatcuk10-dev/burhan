import { useEffect, useMemo, useState } from "react";
import { art, work } from "../data.js";
import Preview from "../components/Preview.jsx";
import { Title } from "../components/Text.jsx";
import { Cta, PageHead, WorkCard } from "../components/Common.jsx";
import { TLink } from "../components/Link.jsx";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GROUPS = ["All", "Delivery", "Engineering", "Growth and design"];

export default function Work() {
  const [active, setActive] = useState(0);
  const [group, setGroup] = useState("All");
  const images = useMemo(() => work.map((w) => w.art), []);
  const list = work.filter((w) => group === "All" || w.group === group);
  useEffect(() => ScrollTrigger.refresh(), [group]);

  return (
    <>
      <PageHead title="Work" intro="Six areas of delivery, from ERP rollouts to brand design." hue={0.08} images={[art("erp", 2), art("qa", 3), art("design", 1)]} />

      <section className="section wrap index">
        <ul data-anim="stagger">
          {work.map((w, i) => (
            <li key={w.id}>
              <TLink to={`/work/${w.slug}`} className={i === active ? "on" : ""} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <img src={w.art} alt="" />
                <span>{w.title}</span>
                <small>{w.year}</small>
              </TLink>
            </li>
          ))}
        </ul>
        <div className="index-preview">
          <Preview images={images} index={active} />
          <p>{work[active].description}</p>
        </div>
      </section>

      <section className="section wrap">
        <div className="head-row">
          <Title>Browse by discipline</Title>
          <div className="filters" role="group" aria-label="Filter projects">
            {GROUPS.map((g) => (
              <button key={g} className={g === group ? "on" : ""} aria-pressed={g === group} onClick={() => setGroup(g)}>
                {g}
              </button>
            ))}
          </div>
        </div>
        <div className="cards two filtered" key={group}>
          {list.map((w) => (
            <WorkCard key={w.id} w={w} />
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
