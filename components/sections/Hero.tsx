"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import Image from "next/image";
import { Book } from "../layout/Header";
import Visual from "../three/Visual";
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const [i, change] = useState(0),
    [open, set] = useState(false);
  const slides = [
    {
      title: "Laser Hair Removal",
      image: "/images/portrait.png",
      focus: "50% 26%",
      mobileFocus: "50% 20%",
      description:
        "Precision laser hair removal for face and body in a private, relaxing atmosphere in Brampton.",
    },
    {
      title: "Lash Extensions",
      image: "/images/hero-sequence/02-lash-extensions.png",
      focus: "84% 50%",
      mobileFocus: "88% 50%",
      zoom: 0.56,
      mobileZoom: 0.68,
      description: "Explore lash extensions with a style suited to you.",
    },
    {
      title: "Mircoblading",
      image: "/images/hero-sequence/03-microblading.png",
      focus: "55% 28%",
      mobileFocus: "52% 23%",
      description: "Explore eyebrow shaping and fine, hair-like strokes.",
    },
    {
      title: "Last Lift",
      image: "/images/hero-sequence/04-lash-lift.png",
      focus: "50% 45%",
      mobileFocus: "50% 48%",
      description: "Discover a lift for your natural lashes.",
    },
    {
      title: "Laser Hair Removal",
      image: "/images/hero-sequence/05-laser-hair-removal.png",
      focus: "68% 50%",
      mobileFocus: "70% 50%",
      description: "Explore hair removal options for face and body.",
    },
    {
      title: "Skin Typing",
      image: "/images/hero-sequence/06-skin-typing.png",
      focus: "52% 25%",
      mobileFocus: "52% 23%",
      description: "Ask how your skin type informs treatment choices.",
    },
    {
      title: "Skin Rejuvenation",
      image: "/images/hero-sequence/07-skin-rejuvenation.png",
      focus: "62% 48%",
      mobileFocus: "62% 45%",
      description: "Discuss visible skin tone and pigmentation concerns.",
    },
    {
      title: "Facial Vessels",
      image: "/images/hero-sequence/08-facial-vessels.png",
      focus: "50% 35%",
      mobileFocus: "50% 29%",
      description: "Explore options for visible facial vessels.",
    },
  ];
  const slide = slides[i];
  useEffect(() => {
    const update = () => {
      if (!section.current) return;
      const rect = section.current.getBoundingClientRect();
      const range = section.current.offsetHeight - innerHeight;
      change(Math.max(0, Math.min(7, Math.floor((-rect.top / range) * 8))));
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  function move(n: number) {
    const next = (i + n + 8) % 8;
    change(next);
    section.current?.scrollIntoView({ behavior: "smooth" });
    window.scrollTo({
      top:
        section.current!.getBoundingClientRect().top +
        window.scrollY +
        (next * (section.current!.offsetHeight - innerHeight)) / 8,
      behavior: "smooth",
    });
    set(false);
  }
  return (
    <section
      ref={section}
      className="hero hero-story"
      aria-label="Featured treatments"
    >
      <div className="hero-sticky">
        <div className="portrait">
          {slides.map((item, n) => (
            <Image
              key={item.image}
              src={item.image}
              alt={item.title + " editorial image"}
              fill
              priority={n === 0}
              sizes="(max-width:760px) 100vw, 65vw"
              quality={85}
              className="hero-slide-image"
              style={{
                opacity: i === n ? 1 : 0,
                ["--image-focus" as string]: item.focus,
                ["--image-focus-mobile" as string]: item.mobileFocus,
                ["--image-zoom" as string]: item.zoom ?? 1,
                ["--image-zoom-mobile" as string]: item.mobileZoom ?? item.zoom ?? 1,
              }}
            />
          ))}
          <Visual index={i} />
          <div className="spot">
            <button
              aria-label="About featured treatment"
              aria-expanded={open}
              onClick={() => set(!open)}
            >
              {open ? <X /> : <Plus />}
            </button>
            {open && (
              <div>
                <strong>{slide.title}</strong>
                <p>{slide.description}</p>
                <a
                  href="/treatments"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("preview", { detail: i }),
                    )
                  }
                >
                  Explore treatment ↓
                </a>
              </div>
            )}
          </div>
        </div>
        <div className="copy">
          <div className="eyebrow">
            <span />
            Brampton Laser Clinic
          </div>
          <div aria-live="polite" key={i} className="type">
            <h1 className={slide.title.length > 17 ? "long" : ""}>
              {slide.title.split(" ").slice(0, -1).join(" ")}{" "}
              <em>{slide.title.split(" ").at(-1)}</em>
            </h1>
            <p>{slide.description}</p>
          </div>
          <div className="actions">
            <Book name={slide.title} />
            <a href="/treatments">
              Explore Treatments <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <div className="slides">
          <button aria-label="Previous treatment" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next treatment" onClick={() => move(1)}>
            <ArrowRight />
          </button>
          <b>0{i + 1}</b>
          <span>
            <i style={{ width: ((i + 1) * 100) / 8 + "%" }} />
          </span>
          08
        </div>
        <a className="scroll" href="#welcome">
          <ArrowDown size={16} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
