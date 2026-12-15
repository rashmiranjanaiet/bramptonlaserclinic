"use client";
import { useEffect } from "react";
import Image from "next/image";
import styles from "./clinical-studies.module.css";

export default function ClinicalOpening() {
  useEffect(() => {
    if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const scroll = window.setTimeout(
      () =>
        document
          .getElementById("research-intro")
          ?.scrollIntoView({ behavior: "smooth" }),
      2000,
    );
    return () => clearTimeout(scroll);
  }, []);
  return (
    <section
      className={styles.opening}
      aria-label="Clinical Studies introduction"
    >
      <Image
        src="/images/clinical-opening.png"
        fill
        priority
        alt="Spa skincare portrait"
        sizes="100vw"
      />
      <div className={styles.openingShade} />
      <div className={styles.openingCopy}>
        <div className="eyebrow">
          <span />
          Resource Library
        </div>
        <h1>Clinical Studies</h1>
      </div>
    </section>
  );
}
