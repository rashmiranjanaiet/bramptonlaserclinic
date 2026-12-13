import Header from "@/components/layout/Header";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/sections/Hero";
import { Compare } from "@/components/sections/Explore";
import HomeTreatmentCarousel from "@/components/sections/HomeTreatmentCarousel";
import Motion from "@/components/animations/Motion";
import {
  site,
  phone,
  tel,
  address,
  skinTypingPath,
} from "@/data/clinic";
import WelcomeMosaic from "@/components/sections/WelcomeMosaic";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
export default function Home() {
  return (
    <div id="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Brampton Laser Clinic",
            url: site,
            telephone: "+16477092737",
            address,
            logo: site + "/logo/logo2.png",
          }),
        }}
      />
      <noscript>
        <style>
          {
            ".slides,.spot,.burger,nav button,form,#treatments .split,.model button,.results button,.compare input,.compare svg{display:none} .compare div{width:50%;clip-path:none!important}.compare div:nth-child(2){left:50%;overflow:hidden} @media(max-width:990px){header{position:relative}nav{display:none}}"
          }
        </style>
      </noscript>
      <Header />
      <main id="main">
        <Hero />
        <WelcomeMosaic>
          <div>
            <div className="eyebrow">
              <span />
              Brampton, Ontario
            </div>
            <h2>
              Welcome to <em>Our Website!</em>
            </h2>
            <p>
              At Brampton Laser Clinic, you’ll find beauty treatments in a
              private and relaxing atmosphere. From laser hair removal to lash
              lifts, our team can help you explore your options.
            </p>
            <a className="textlink" href={tel}>
              <Phone size={18} />
              {phone}
            </a>
          </div>
        </WelcomeMosaic>
        <HomeTreatmentCarousel />
        <section className="blockpad split" id="clinical-studies">
          <div>
            <div className="eyebrow">
              <span />
              Research library
            </div>
            <h2>Clinical Studies</h2>
            {[
              ["Hair Removal", "/clinical-studies/hair-removal"],
              ["Vascular Lesions", "/clinical-studies/vascular-lesions"],
              ["Skin Typing", skinTypingPath],
              ["Photorejuvenation", "/clinical-studies/photorejuvenation"],
            ].map(([l, href]) => (
              <Link key={l} href={href} className="row">
                {l}
                <ArrowUpRight />
              </Link>
            ))}
          </div>
          <Compare />
        </section>
      </main>
      <SiteFooter id="location" />
      <Motion />
    </div>
  );
}
