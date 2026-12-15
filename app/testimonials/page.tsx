import PageShell from "@/components/layout/PageShell";
import Image from "next/image";
export const metadata = {
  title: "Testimonials | Brampton Laser Clinic",
  description:
    "Client testimonials page for Brampton Laser Clinic. Contact the team with questions about treatments.",
  alternates: { canonical: "/testimonials" },
};
export default function Page() {
  return (
    <PageShell title="Testimonials" kicker="Client stories" hideHero>
      <section className="testimonials-hero">
        <Image
          src="/images/testimonials-spa-portrait.png"
          alt="Relaxed spa portrait"
          fill
          priority
          sizes="100vw"
        />
        <div className="testimonials-hero-copy">
          <div className="eyebrow">
            <span />
            Client stories
          </div>
          <h1>Testimonials</h1>
          <p className="coming-soon">Coming soon</p>
        </div>
      </section>
    </PageShell>
  );
}
