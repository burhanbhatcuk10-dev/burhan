import { useEffect, useRef } from "react";
import { work } from "../data.js";
import { prefersReducedMotion } from "../hooks.js";
import { TLink } from "./Link.jsx";

/** 3D carousel: spins on its own, drag or swipe to turn it. */
export default function Ring() {
  const ring = useRef(null);
  const drag = useRef({ on: false, x: 0, v: 0, moved: 0, a: 0 });

  useEffect(() => {
    let raf;
    const auto = prefersReducedMotion() ? 0 : 0.11;
    const tick = () => {
      const d = drag.current;
      if (!d.on) {
        d.a += d.v + auto;
        d.v *= 0.94;
      }
      ring.current?.style.setProperty("--a", `${d.a}deg`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const move = (e) => {
      const d = drag.current;
      if (!d.on) return;
      const dx = e.clientX - d.x;
      d.x = e.clientX;
      d.moved += Math.abs(dx);
      d.v = dx * 0.18;
      d.a += d.v;
    };
    const up = () => (drag.current.on = false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  const items = [...work.map((w) => ({ w, src: w.art })), ...work.map((w) => ({ w, src: w.gallery[0] }))];
  return (
    <div
      className="ring-stage"
      data-cursor="Drag"
      onPointerDown={(e) => Object.assign(drag.current, { on: true, x: e.clientX, moved: 0, v: 0 })}
      onClickCapture={(e) => {
        if (drag.current.moved > 8) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      <div className="ring" ref={ring}>
        {items.map(({ w, src }, i) => (
          <TLink key={src} to={`/work/${w.slug}`} className="ring-item" style={{ "--i": i }} tabIndex={i < 6 ? 0 : -1} draggable="false">
            <img src={src} alt={w.title} draggable="false" />
            <span>{w.title}</span>
          </TLink>
        ))}
      </div>
    </div>
  );
}
