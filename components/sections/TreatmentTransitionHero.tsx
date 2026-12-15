"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const images = {
  "lash-lift": [
    "/images/lashes/lift-open.png",
    "/images/lashes/lift-closed.png",
  ],
  "lash-extensions": [
    "/images/lashes/extensions-before.png",
    "/images/lashes/extensions-after.png",
  ],
  microblading: [
    "/images/microblading/mirrored-blonde.png",
    "/images/microblading/blue-eyes.png",
  ],
} as const;

export default function TreatmentTransitionHero({
  kind,
}: {
  kind: keyof typeof images;
}) {
  const section = useRef<HTMLElement>(null);
  const [showAfter, setShowAfter] = useState(false);
  useEffect(() => {
    const target = section.current;
    if (!target) return;
    let timer: number | undefined;
    let entered = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !entered) {
          entered = true;
          setShowAfter(false);
          timer = window.setTimeout(() => setShowAfter(true), 2000);
        } else if (!entry.isIntersecting && entered) {
          entered = false;
          window.clearTimeout(timer);
          setShowAfter(false);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);
  const [before, after] = images[kind];
  const title =
    kind === "lash-lift"
      ? "Lash Lift"
      : kind === "lash-extensions"
        ? "Lash Extensions"
        : "Microblading";
  return (
    <section
      ref={section}
      className="lash-transition-hero"
      aria-label={`${title} imagery`}
    >
      <Image
        src={before}
        alt={`${title} before treatment`}
        fill
        priority
        sizes="100vw"
      />
      <Image
        src={after}
        alt={`${title} after treatment`}
        fill
        sizes="100vw"
        className={showAfter ? "is-visible" : ""}
      />
    </section>
  );
}
