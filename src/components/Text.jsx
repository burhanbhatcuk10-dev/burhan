import { useEffect, useState } from "react";
import { prefersReducedMotion, useCountUp, useInView } from "../hooks.js";

/** Heading whose letters rise into place when scrolled into view. */
export function Title({ as: Tag = "h2", children, className = "" }) {
  let n = 0;
  return (
    <Tag className={`title ${className}`} data-anim="chars" aria-label={children}>
      {children.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="word">
            {[...word].map((c) => (
              <span key={n++} className="ch">
                {c}
              </span>
            ))}
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

export function ScrubText({ text }) {
  return (
    <p className="scrub" data-anim="scrub">
      {text.split(" ").map((w, i) => (
        <span key={i} className="sw">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

export function Counter({ value }) {
  const [, num = "0", suffix = ""] = String(value).match(/^(\d+)(.*)$/) || [];
  const [ref, seen] = useInView(0.2, "0px");
  const n = useCountUp(Number(num), seen);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function RoleCycle({ words, interval = 2400 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="cycle">
      <span key={i} className="cycle-word">
        {words[i]}
      </span>
    </span>
  );
}
