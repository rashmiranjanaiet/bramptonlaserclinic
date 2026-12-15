import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
import OneShotImage from "@/components/sections/OneShotImage";
import StudyPdfLink from "@/components/sections/StudyPdfLink";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { pdfLibrary } from "@/data/pdfLibrary";
import styles from "../clinical-studies.module.css";

const topics = [
  {
    slug: "vascular-lesions",
    name: "Vascular Lesions",
    image: "/images/vascular-legs-portrait.png",
    index: 0,
  },
  {
    slug: "hair-removal",
    name: "Hair Removal",
    image: "/images/hair-removal-research.png",
    index: 1,
  },
  {
    slug: "skin-typing",
    name: "Skin Typing",
    image: "/images/service-selector/07.png",
    index: 2,
  },
  {
    slug: "photorejuvenation",
    name: "Photorejuvenation",
    image: "/images/service-selector/05.png",
    index: 3,
  },
];
export function generateStaticParams() {
  return topics.map(({ slug }) => ({ topic: slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const selected = topics.find((item) => item.slug === topic);
  if (!selected) notFound();
  const group = pdfLibrary[selected.index];
  const pdfItems = (
    <div className={styles.detailItems}>
      {group.items.map((item, n) =>
        "subject" in item ? (
          <StudyPdfLink key={item.file} {...item} />
        ) : (
          <a
            key={item.file}
            href={"/pdf/" + item.file}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{String(n + 1).padStart(2, "0")}</span>
            <Image
              src="/images/pdf-artwork.png"
              alt="PDF"
              width={38}
              height={38}
              className={styles.pdfIcon}
            />
            <strong>{item.title}</strong>
            <ArrowUpRight size={20} />
          </a>
        ),
      )}
    </div>
  );
  return (
    <PageShell title={selected.name} kicker="Clinical Studies" hideHero>
      <section className={`blockpad ${styles.detail}`}>
        <a className={styles.back} href="/clinical-studies">
          <ArrowLeft size={18} /> All Clinical Studies
        </a>
        {topic === "vascular-lesions" ? (
          <div className={styles.vascularLayout}>
            <div className={styles.vascularPhoto}>
              <Image
                src={selected.image}
                alt="Leg treatment illustration"
                fill
                priority
                sizes="(max-width:760px) 90vw, 34vw"
              />
            </div>
            {pdfItems}
            <div className={styles.vascularTitle}>
              <h1>{selected.name}</h1>
            </div>
          </div>
        ) : (
          <>
            {topic === "hair-removal" ? (
              <div className={`${styles.detailLead} ${styles.hairLead}`}>
                <div className={styles.detailImage}>
                  <OneShotImage
                    animation="/images/treatment-overview/overview-animation.gif"
                    final={selected.image}
                    duration={2000}
                    alt={`${selected.name} research imagery`}
                  />
                  <h1 className={styles.hairTitle}>{selected.name}</h1>
                </div>
              </div>
            ) : (
              <div className={styles.detailLead}>
                <div>
                  <h1>{selected.name}</h1>
                </div>
                <div className={styles.detailImage}>
                  <OneShotImage
                    animation="/images/treatment-overview/overview-animation.gif"
                    final={selected.image}
                    duration={2000}
                    alt={`${selected.name} research imagery`}
                  />
                </div>
              </div>
            )}
            {pdfItems}
          </>
        )}
      </section>
    </PageShell>
  );
}
