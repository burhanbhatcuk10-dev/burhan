import { useEffect, useState } from "react";
import { profile, work } from "../data.js";

export default function Loader({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / 1600);
      setN(Math.round(100 * (1 - (1 - t) ** 2.4)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div className={`loader ${n === 100 ? "out" : ""}`} aria-hidden="true">
      <div className="loader-pics">
        {work.map((w, i) => (
          <img key={w.id} src={w.art} alt="" style={{ "--i": i }} />
        ))}
      </div>
      <p>{profile.name}</p>
      <strong>{n}</strong>
      <span className="loader-bar" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  );
}
