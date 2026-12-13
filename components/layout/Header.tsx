"use client";
import Image from "next/image";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { links, slug, services } from "@/data/clinic";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
export function Book({ name = "" }: { name?: string }) {
  return (
    <a
      className="cta"
      href="/location#consultation"
      onClick={() =>
        window.dispatchEvent(new CustomEvent("selectService", { detail: name }))
      }
    >
      Book Consultation <ArrowUpRight size={19} />
    </a>
  );
}
export default function Header() {
  const [open, set] = useState(false),
    [drop, show] = useState(false),
    [active, mark] = useState("home");
  const pathname = usePathname();
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => { mark(pathname === "/" ? "home" : pathname.slice(1)); }, [pathname]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open) menu.current?.focus();
          set(false);
          show(false);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          show(false);
          set(false);
        }
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          show(false);
          set(false);
        }
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <a href="/">
        <Image
          className="brand"
          src="/logo/logo2.png"
          alt="Brampton Laser Clinic"
          width={350}
          height={112}
          priority
          unoptimized
        />
      </a>
      <button
        className="burger"
        aria-label="Menu"
        ref={menu}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        data-lenis-prevent
        id="nav"
        className={open ? "opened" : ""}
        aria-label="Main"
      >
        {links.map((l) => (
          <div key={l} onMouseLeave={() => show(false)}>
            <a
              className={active === slug(l) ? "current" : ""}
              href={l === "Home" ? "/" : "/" + slug(l)}
            >
              {l}
            </a>
            {l === "Treatments" && (
              <>
                <button
                  aria-label="Treatment list"
                  aria-expanded={drop}
                  onClick={() => show(!drop)}
                >
                  <ChevronDown size={15} />
                </button>
                {drop && (
                  <aside>
                    {services.map((s, i) => (
                      <a
                        key={s.name}
                        onClick={() =>
                          window.dispatchEvent(
                            new CustomEvent("preview", { detail: i }),
                          )
                        }
                        href="/treatments#treatments"
                      >
                        {s.name}
                      </a>
                    ))}
                  </aside>
                )}
              </>
            )}
          </div>
        ))}
      </nav>
      <Book />
    </header>
  );
}
