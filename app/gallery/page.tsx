import Image from "next/image";
import PageShell from "@/components/layout/PageShell";
import { originalImages } from "@/data/originalImages";
import styles from "./gallery.module.css";

export const metadata = {
  title: "Image Gallery | Brampton Laser Clinic",
  description:
    "Explore the photographs and treatment visuals published on the original Brampton Laser Clinic website.",
  alternates: { canonical: "/gallery" },
};

const archive = originalImages.filter(
  (item) => item.kind === "photo" || item.kind === "thumbnail",
);
const grouped = Object.groupBy(archive, (item) => item.category);
const names = Object.keys(grouped);
const displayName = (value: string) =>
  value
    .replaceAll(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
const imageLabel = (item: {
  category: string;
  label: string;
  variant: string;
}) =>
  `${displayName(item.category)} image ${item.label}${item.variant === "thumbnail" ? " (thumbnail variant)" : ""} from the original clinic website`;

export default function Gallery() {
  return (
    <PageShell title="Image Gallery" kicker="From the original clinic website">
      <section className={`blockpad ${styles.galleryPage}`}>
        <div className={styles.intro}>
          <div>
            <h2>
              A closer <em>look.</em>
            </h2>
            <p>
              Explore the imagery published across the original Brampton Laser
              Clinic website. Some clinical examples are credited to outside
              practitioners on their source pages and are not documented results
              from this clinic.
            </p>
          </div>
          <div className={styles.count}>
            <strong>{archive.length}</strong>
            <span>images in this collection</span>
          </div>
        </div>
        <nav aria-label="Gallery categories" className={styles.categories}>
          {names.map((name) => (
            <a key={name} href={"#gallery-" + name}>
              {displayName(name)} <small>{grouped[name]?.length}</small>
            </a>
          ))}
        </nav>
        {names.map((name) => (
          <section id={"gallery-" + name} className={styles.section} key={name}>
            <div className={styles.sectionHeading}>
              <h3>{displayName(name)}</h3>
              <span>{grouped[name]?.length} images</span>
            </div>
            <div className={styles.grid}>
              {grouped[name]?.map((item, index) => (
                <figure key={item.src}>
                  <div className={styles.frame}>
                    <Image
                      src={item.src}
                      alt={imageLabel(item)}
                      fill
                      sizes="(max-width:600px) 45vw, (max-width:1100px) 30vw, 21vw"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    {imageLabel(item)}{" "}
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </section>
    </PageShell>
  );
}
