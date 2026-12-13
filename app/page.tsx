import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import { Compare } from "@/components/sections/Explore";
import HomeTreatmentCarousel from "@/components/sections/HomeTreatmentCarousel";
import Motion from "@/components/animations/Motion";
import {
  site,
  phone,
  tel,
  address,
  links,
  navigationHref,
} from "@/data/clinic";
import WelcomeMosaic from "@/components/sections/WelcomeMosaic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";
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
              ["Skin Typing", "/clinical-studies/skin-typing"],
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
      <footer id="location" className="blockpad">
        <div>
          <a href="/">
            <Image
              src="/logo/logo.png"
              alt="Brampton Laser Clinic"
              width={235}
              height={75}
              unoptimized
            />
          </a>
          <div>
            <h2>Location</h2>
            <a
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent('Brampton Laser Clinic, '+address+', Canada')
              }
            >
              <MapPin />
              {address}
            </a>
            <a href={tel}>
              <Phone />
              {phone}
            </a>
            <a href="https://www.google.com/maps/search/?api=1&query=Brampton%20Laser%20Clinic%2C%2010416%20Airport%20Rd%2C%20Brampton%2C%20ON%20L6R%203J6%2C%20Canada" target="_blank" rel="noopener noreferrer">Read Google reviews ↗</a>
          </div>
          <div>
            {links.map((l) => (
              <a key={l} href={navigationHref(l)}>
                {l}
              </a>
            ))}
          </div>
        </div>
        <small>© Brampton Laser Clinic</small>
      </footer>
      <Motion />
    </div>
  );
}
