import PageShell from "@/components/layout/PageShell";
import { facialDetails } from "@/data/clinic";
import Image from "next/image";
import { Book } from "@/components/layout/Header";
import Visual from "@/components/three/Visual";
import styles from "./Facials.module.css";
export const metadata = {
  title: "Dermaloca Facials | Brampton Laser Clinic",
  description:
    "Explore five Dermaloca facial treatments with photos, descriptions, durations and published prices.",
  alternates: { canonical: "/dermaloca-facials" },
};
export default function Page() {
  return (
    <PageShell title="Dermaloca Facials" kicker="Five facial experiences">
      <section
        className={styles.banner}
        aria-label="Dermaloca Facials photography"
      >
        <Image
          src="/original-images/images/header/facial.jpg"
          alt="Facial mask being applied during a beauty treatment"
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.bannerCopy}>
          <span>Brampton Laser Clinic</span>
          <strong>Time for your skin.</strong>
        </div>
      </section>
      <section className="blockpad split facial-intro">
        <div>
          <h2>
            Care for your <em>skin.</em>
          </h2>
          <p>
            Explore five facial options from the clinic’s published menu. Each
            treatment has its own focus, time and price. The clinic says it uses
            Dermalogica products for these facials.
          </p>
          <Book name="Dermaloca Facials" />
        </div>
        <div className="facial-orbit">
          <Visual skin index={0} />
          <span>
            Explore skin layers in an illustrative 3D scene. It does not show
            treatment effects.
          </span>
        </div>
      </section>
      <section className="facial-list blockpad" aria-label="Facial treatments">
        {facialDetails.map((item, i) => (
          <article
            className="facial-item"
            key={item.name}
            id={"facial-" + (i + 1)}
          >
            <div className="facial-image">
              <Image
                src={"/images/facials/" + item.image + ".jpg"}
                alt={
                  item.name + " editorial photograph from the clinic website"
                }
                fill
                sizes="(max-width:760px) 90vw, 45vw"
              />
            </div>
            <div className="facial-copy">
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
              <Book name={item.name} />
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
