"use client";
import { useState, useEffect } from "react";
import { services } from "@/data/clinic";
import { Book } from "../ui/Book";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
export function Treatments({ hideHeading = false }: { hideHeading?: boolean }) {
  const treatmentServices = [
    {
      name: "Overview",
      description: "Explore treatment guides for women and men.",
    },
    ...services.filter((_, index) => ![6, 7, 8].includes(index)),
  ];
  const [selectedIndex, setSelectedIndex] = useState(0),
    selectedService = treatmentServices[selectedIndex];
  const detailHref = `/treatments/${["overview", "hair-removal", "skin-rejuvenation", "lash-extensions", "lash-lift", "microblading", "facial-vessels"][selectedIndex]}`;
  useEffect(() => {
    function update(e: Event) {
      const value = (e as CustomEvent<number>).detail;
      if (value < 6) setSelectedIndex(value + 1);
    }
    window.addEventListener("preview", update);
    return () => window.removeEventListener("preview", update);
  }, []);
  return (
    <section className="blockpad" id="treatments">
      <noscript>
        {treatmentServices.map((service) => (
          <details key={service.name}>
            <summary>{service.name}</summary>
            <p>{service.description}</p>
          </details>
        ))}
      </noscript>
      {!hideHeading && (
        <>
          <div className="eyebrow">
            <span />
            Our Services
          </div>
          <h2>Treatments</h2>
        </>
      )}
      <div className="split treatment-selector">
        <div>
          {treatmentServices.map((service, serviceIndex) => (
            <button
              key={service.name}
              className="row"
              aria-pressed={selectedIndex === serviceIndex}
              onClick={() => {
                setSelectedIndex(serviceIndex);
                if (innerWidth <= 760)
                  requestAnimationFrame(() =>
                    document
                      .querySelector("#treatments article")
                      ?.scrollIntoView({
                        block: "center",
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      }),
                  );
              }}
            >
              {service.name}
              <ArrowUpRight />
            </button>
          ))}
        </div>
        <article aria-live="polite">
          <a
            className="service-reel service-reel-link"
            href={detailHref}
            aria-label={`Explore ${selectedService.name} details`}
          >
            <Image
              key={selectedIndex}
              className="service-selected-image"
              alt={selectedService.name}
              src={
                selectedIndex === 0
                  ? "/images/treatment-overview/overview-hero.png"
                  : `/images/service-selector/${String(selectedIndex).padStart(2, "0")}.png`
              }
              fill
              sizes="(max-width:760px) 95vw, 42vw"
            />
            <span>View treatment details ↗</span>
          </a>
          <h3>{selectedService.name}</h3>
          <p>{selectedService.description}</p>
          <a className="textlink" href={detailHref}>
            Explore full details →
          </a>
          <Book />
        </article>
      </div>
    </section>
  );
}
