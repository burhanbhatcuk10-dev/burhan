import { useState } from "react";
import { art, profile } from "../data.js";
import { useClock } from "../hooks.js";
import Img from "../components/Img.jsx";
import { PageHead } from "../components/Common.jsx";

export default function Contact() {
  const clock = useClock();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const field = (k) => ({ name: k, required: true, value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) });

  const submit = (e) => {
    e.preventDefault();
    const q = (s) => encodeURIComponent(s);
    window.location.href = `mailto:${profile.email}?subject=${q(`Project enquiry from ${form.name}`)}&body=${q(`${form.message}\n\n${form.name}\n${form.email}`)}`;
    setSent(true);
  };
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });

  return (
    <>
      <PageHead title="Say hello" intro="Tell me what you are building. I’m available for new projects." hue={0.95} images={[art("orbit", 3), art("design", 2), art("seo", 2)]} />
      <section className="section wrap">
        <div className="mail" data-anim="up">
          <a href={`mailto:${profile.email}`} data-cursor="Write">{profile.email}</a>
          <button className="btn" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy email"}</button>
        </div>
      </section>
      <section className="section wrap split">
        <div>
          <dl className="facts" data-anim="stagger">
            <div><dt>Phone</dt><dd><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a></dd></div>
            <div><dt>Based in</dt><dd>{profile.location}</dd></div>
            <div><dt>Local time</dt><dd>{clock} IST</dd></div>
          </dl>
          <div className="wide small" data-anim="wipe"><Img art={art("network", 1)} /></div>
          <div className="row">
            <a className="btn" href={profile.resume} download>Download résumé (PDF)</a>
          </div>
        </div>
        <form className="form" onSubmit={submit} data-anim="up">
          <label>Name<input {...field("name")} autoComplete="name" /></label>
          <label>Email<input type="email" {...field("email")} autoComplete="email" /></label>
          <label>Message<textarea rows="6" {...field("message")} /></label>
          <button className="btn primary">Open email with message</button>
          {sent && <p role="status">Your email app should open with the message ready. If it doesn’t, copy the address above.</p>}
        </form>
      </section>
    </>
  );
}
