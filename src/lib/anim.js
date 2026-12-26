import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../hooks.js";

gsap.registerPlugin(ScrollTrigger);

/** Wires up every data-anim element inside the returned ref. */
export function useAnims(dep) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context((self) => {
      const q = self.selector;
      const at = (el, start = "top 88%") => ({ trigger: el, start, once: true });
      q('[data-anim="chars"]').forEach((el) =>
        gsap.from(el.querySelectorAll(".ch"), { yPercent: 115, rotate: 9, duration: 1, ease: "expo.out", stagger: 0.028, scrollTrigger: at(el) })
      );
      q('[data-anim="up"]').forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: at(el, "top 92%") }));
      q('[data-anim="stagger"]').forEach((el) =>
        gsap.from(el.children, { x: -36, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, scrollTrigger: at(el) })
      );
      q('[data-anim="wipe"]').forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.3, ease: "expo.inOut", scrollTrigger: at(el) });
        const inner = el.querySelector(".img");
        if (inner) gsap.from(inner, { scale: 1.4, duration: 1.8, ease: "expo.out", scrollTrigger: at(el) });
      });
      q("[data-speed]").forEach((el) =>
        gsap.fromTo(el, { y: () => 90 * el.dataset.speed }, { y: () => -90 * el.dataset.speed, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } })
      );
      q('[data-anim="scrub"]').forEach((el) =>
        gsap.fromTo(el.children, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 50%", scrub: true } })
      );
      q('[data-anim="line"]').forEach((el) =>
        gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 65%", end: "bottom 65%", scrub: true } })
      );
    }, ref);
    return () => ctx.revert();
  }, [dep]);
  return ref;
}
