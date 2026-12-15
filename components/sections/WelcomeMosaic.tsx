"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function WelcomeMosaic({
  children,
}: {
  children: React.ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = section.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setProgress(
        Math.max(
          0,
          Math.min(1, (innerHeight * 0.85 - rect.top) / (innerHeight * 0.8)),
        ),
      );
    };
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <section
      ref={section}
      id="welcome"
      className="blockpad split welcome-mosaic"
      aria-label="Welcome to Brampton Laser Clinic"
    >
      <div className="editorial editorial-mosaic">
        <Image
          src="/images/glossy-chocolate-mask.png"
          fill
          alt="Chocolate facial mask treatment"
          sizes="(max-width:760px) 100vw, 43vw"
        />
        <div className="mosaic-tiles" aria-hidden="true">
          {Array.from({ length: 100 }, (_, index) => {
            const column = index % 10;
            const row = Math.floor(index / 10);
            const threshold = (column + row * 0.7) / 17;
            const visible = Math.max(
              0,
              Math.min(1, (threshold - progress) * 18),
            );
            return (
              <i
                key={index}
                style={{
                  opacity: visible,
                  backgroundImage: "url('/images/serene-spa-facial.png')",
                  backgroundSize: "1000% 1000%",
                  backgroundPosition: `${(column * 100) / 9}% ${(row * 100) / 9}%`,
                }}
              />
            );
          })}
        </div>
      </div>
      {children}
    </section>
  );
}
