import { useState } from "react";

/** Local artwork underneath; an optional online photo fades in above it. */
export default function Img({ art, photo, alt = "", eager = false, className = "" }) {
  const [ok, setOk] = useState(false);
  const loading = eager ? "eager" : "lazy";
  return (
    <span className={`img ${className}`}>
      <img src={art} alt={ok ? "" : alt} loading={loading} draggable="false" />
      {photo && (
        <img
          className={`ph ${ok ? "ok" : ""}`}
          src={photo}
          alt={ok ? alt : ""}
          loading={loading}
          draggable="false"
          ref={(el) => el?.complete && el.naturalWidth > 0 && !ok && setOk(true)}
          onLoad={() => setOk(true)}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}
    </span>
  );
}
