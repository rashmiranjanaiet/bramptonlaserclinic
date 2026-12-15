"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { facialDetails } from "@/data/clinic";
import { Book } from "@/components/ui/Book";
import styles from "./Facials.module.css";

export default function FacialSequence() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    let lockedUntil = 0;
    let scrollFrame = 0;
    const headerHeight = () =>
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--head"),
      ) || 0;
    const step = () =>
      window.innerHeight -
      (document.querySelector("header")?.getBoundingClientRect().height ||
        headerHeight());
    const start = () => element.getBoundingClientRect().top + window.scrollY;
    const update = () => {
      if (Date.now() < lockedUntil) return;
      const progress = (window.scrollY - start()) / Math.max(step(), 1);
      setActive(
        Math.max(0, Math.min(facialDetails.length - 1, Math.round(progress))),
      );
    };
    const onWheel = (event: WheelEvent) => {
      const top = element.getBoundingClientRect().top;
      const bottom = element.getBoundingClientRect().bottom;
      const head =
        document.querySelector("header")?.getBoundingClientRect().height || 0;
      if (top > head + 4 || bottom < window.innerHeight - 4) return;
      const progress = (window.scrollY - start()) / Math.max(step(), 1);
      const current = Math.max(
        0,
        Math.min(facialDetails.length - 1, Math.round(progress)),
      );
      const next = current + Math.sign(event.deltaY);
      if (next < 0 || next >= facialDetails.length) return;
      event.preventDefault();
      if (Date.now() < lockedUntil) return;
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
        ? 0
        : 1400;
      lockedUntil = Date.now() + duration;
      setActive(next);
      const from = window.scrollY;
      const to = start() + next * step();
      if (!duration) {
        window.scrollTo(0, to);
        return;
      }
      const began = performance.now();
      const animate = (now: number) => {
        const progress = Math.min(1, (now - began) / duration);
        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        window.scrollTo(0, from + (to - from) * eased);
        if (progress < 1) scrollFrame = window.requestAnimationFrame(animate);
        else update();
      };
      scrollFrame = window.requestAnimationFrame(animate);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("scroll", update);
      element.removeEventListener("wheel", onWheel);
      window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  return (
    <section
      ref={section}
      className={styles.sequence}
      data-lenis-prevent
      aria-label="Facial treatments"
    >
      <div className={styles.sticky}>
        {facialDetails.map((item, i) => (
          <article
            className={`${styles.slide} ${active === i ? styles.active : ""}`}
            key={item.name}
            id={`facial-${i + 1}`}
            aria-hidden={active !== i}
            inert={active !== i}
          >
            <div className={styles.image}>
              <Image
                src={`/images/facials/${item.image}.jpg`}
                alt={`${item.name} editorial photograph from the clinic website`}
                fill
                sizes="(max-width:760px) 90vw, 45vw"
                priority={i === 0}
              />
            </div>
            <div className={styles.copy}>
              <div className="eyebrow">
                <span />0{i + 1} / 05
              </div>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <div className="facial-meta">
                <div>
                  <small>Duration</small>
                  <strong>{item.minutes} minutes</strong>
                </div>
                <div>
                  <small>Published price</small>
                  <strong>${item.price}</strong>
                </div>
              </div>
              <Book />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
