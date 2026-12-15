"use client";
import Image from "next/image";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import {
  links,
  navigationHref,
  services,
  skinTypingPath,
  tel,
  phone,
} from "@/data/clinic";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import HeaderWalkers from "./HeaderWalkers";
import SocialLink from "./SocialLink";
export default function Header() {
  const [open, set] = useState(false),
    [drop, show] = useState(false),
    [phoneOpen, setPhoneOpen] = useState(false);
  const pathname = usePathname();
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!phoneOpen) return;
    const timeout = window.setTimeout(() => setPhoneOpen(false), 1500);
    return () => window.clearTimeout(timeout);
  }, [phoneOpen]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open) menu.current?.focus();
          set(false);
          show(false);
          setPhoneOpen(false);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          show(false);
          set(false);
          setPhoneOpen(false);
        }
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          show(false);
          set(false);
        }
      }}
    >
      <HeaderWalkers />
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
      <div className="header-socials" aria-label="Social media">
        <SocialLink platform="Facebook" />
        <div className="header-phone">
          <button
            type="button"
            aria-label="Show phone number"
            aria-expanded={phoneOpen}
            aria-controls="header-phone-number"
            onClick={() => setPhoneOpen(!phoneOpen)}
          >
            <Phone size={16} />
          </button>
          {phoneOpen && (
            <a
              id="header-phone-number"
              className="header-phone-number"
              href={tel}
            >
              {phone}
            </a>
          )}
        </div>
        <SocialLink platform="Instagram" />
      </div>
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
        {links
          .filter((l) => l !== "Before & After")
          .map((l) => (
            <div key={l} onMouseLeave={() => show(false)}>
              <a
                className={pathname === navigationHref(l) ? "current" : ""}
                href={navigationHref(l)}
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
                      <a href="/treatments/overview">Overview</a>
                      {services.map((s, i) => (
                        <a
                          key={s.name}
                          onClick={() =>
                            window.dispatchEvent(
                              new CustomEvent("preview", { detail: i }),
                            )
                          }
                          href={
                            s.name === "Skin Typing"
                              ? skinTypingPath
                              : "/treatments#treatments"
                          }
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
    </header>
  );
}
