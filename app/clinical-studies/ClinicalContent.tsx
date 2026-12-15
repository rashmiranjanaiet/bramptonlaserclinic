"use client";

import useHorizontalCardScroll from "@/components/animations/useHorizontalCardScroll";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { beforeAfterPath, skinTypingPath } from "@/data/clinic";
import styles from "./clinical-studies.module.css";

const topics = [
  [
    "Vascular Lesions",
    "/images/service-selector/08.png",
    "/clinical-studies/vascular-lesions",
  ],
  [
    "Hair Removal",
    "/images/service-selector/01.png",
    "/clinical-studies/hair-removal",
  ],
  ["Skin Typing", "/images/service-selector/07.png", skinTypingPath],
  ["Before & After", "/images/gallery-before-after.webp", beforeAfterPath],
  [
    "Photorejuvenation",
    "/images/service-selector/05.png",
    "/clinical-studies/photorejuvenation",
  ],
];

export default function ClinicalContent() {
  const { rail, move } = useHorizontalCardScroll();

  return (
    <section id="research-intro" className={`blockpad ${styles.cardsSection}`}>
      <div className="eyebrow">
        <span />
        Research library
      </div>
      <h2>Clinical Studies</h2>
      <div className={styles.railHeader}>
        <p>
          Explore research by treatment topic. These publications describe
          technology and do not predict individual results.
        </p>
        <div className={styles.railButtons}>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous clinical study topic"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next clinical study topic"
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={rail} className={styles.cards} data-lenis-prevent-horizontal>
        {topics.map(([name, src, href]) => (
          <a className={styles.studyCard} href={href} key={name}>
            <span className={styles.cardImage} data-scroll-card-image>
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width:760px) 80vw, 31vw"
              />
            </span>
            <span className={styles.cardLabel}>
              {name}
              <ArrowUpRight size={22} aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
