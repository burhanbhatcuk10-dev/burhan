import { createContext, useContext } from "react";
import { useMagnetic, usePointerFx } from "../hooks.js";

export const Go = createContext(() => {});

/** Internal link that plays the wave page transition. */
export function TLink({ to, children, onClick, ...rest }) {
  const go = useContext(Go);
  return (
    <a
      href={to}
      {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.(e);
        go(to);
      }}
    >
      {children}
    </a>
  );
}

export function Magnet({ children }) {
  const ref = useMagnetic(0.3);
  return (
    <span ref={ref} className="magnet">
      {children}
    </span>
  );
}

export function Tilt({ children, className = "", tilt = 8 }) {
  const ref = usePointerFx({ tilt });
  return (
    <div ref={ref} className={`tilt ${className}`}>
      {children}
    </div>
  );
}
