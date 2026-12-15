"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.matchMedia();
    ctx.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.14 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.utils.toArray<HTMLElement>("h2,.editorial").forEach((el) =>
        gsap.from(el, {
          y: 32,
          opacity: 0.24,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        }),
      );
      gsap.to(".portrait>img", {
        scale: 1.09,
        yPercent: 4,
        scrollTrigger: {
          trigger: ".hero",
          scrub: true,
          start: "top top",
          end: "bottom top",
        },
      });
      function magnet(e: PointerEvent) {
        if (e.pointerType !== "mouse") return;
        document.querySelectorAll<HTMLElement>(".cta").forEach((el) => {
          const r = el.getBoundingClientRect(),
            x = e.clientX - r.x - r.width / 2,
            y = e.clientY - r.y - r.height / 2,
            near = Math.abs(x) < r.width * 0.6 && Math.abs(y) < r.height * 0.7;
          el.style.translate = near
            ? x * 0.06 + "px " + y * 0.1 + "px"
            : "0px 0px";
        });
      }
      window.addEventListener("pointermove", magnet);
      return () => {
        lenis.destroy();
        window.removeEventListener("pointermove", magnet);
      };
    });
    return () => ctx.revert();
  }, []);
  return null;
}
