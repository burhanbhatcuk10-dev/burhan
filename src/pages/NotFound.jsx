import { art } from "../data.js";
import { PageHead } from "../components/Common.jsx";
import { TLink } from "../components/Link.jsx";

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" intro="This address doesn’t match any page here." hue={0.6} images={[art("network", 3), art("orbit", 2)]} />
      <section className="section wrap">
        <TLink to="/" className="btn primary">Go to the home page</TLink>
      </section>
    </>
  );
}
