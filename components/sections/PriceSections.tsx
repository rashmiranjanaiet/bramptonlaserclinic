"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { phone, tel } from "@/data/clinic";

const sections = [
  {
    title: "Hair Removal",
    image: "hair.png",
    rows: [
      ["Upper Lips", 30, 150],
      ["Chin", 40, 200],
      ["Half Face", 60, 300],
      ["Full Face", 100, 500],
      ["Shoulders", 70, 350],
    ],
  },
  {
    title: "Arms & Legs",
    image: "arms-legs.png",
    rows: [
      ["Underarms", 60, 300],
      ["Half Arms", 80, 400],
      ["Full Arms", 150, 750],
      ["Half Legs", 100, 500],
      ["Full Legs", 200, 1000],
    ],
  },
  {
    title: "Bikini & Body",
    image: "bikini-body.png",
    rows: [
      ["Bikini Line", 60, 300],
      ["Bikini (French)", 80, 400],
      ["Brazilian", 100, 500],
      ["Chest", 80, 400],
      ["Full Back", 250, 1250],
    ],
  },
  {
    title: "Stomach & Back",
    image: "stomach-back.png",
    rows: [
      ["Stomach", 100, 500],
      ["Hands/Feet", 50, 250],
      ["Sideburns", 50, 250],
      ["Buttocks", 100, 500],
      ["Back and Shoulder", 300, 1500],
    ],
  },
  {
    title: "Photo Facials & Skin Rejuvenation",
    image: "photo-facials.png",
    rows: [
      ["Full Face", 180, 600],
      ["Full Face & Neck", 220, 790],
    ],
    facial: true,
  },
] as const;

export default function PriceSections() {
  return (
    <section className="blockpad price-sections">
      <div className="price-intro">
        <div className="eyebrow">
          <span />
          Treatment rates
        </div>
        <h2>
          Explore our <em>services.</em>
        </h2>
        <p>
          Prices shown are from the clinic’s published list. Please call to
          confirm current rates and availability.
        </p>
      </div>
      {sections.map((section, i) => (
        <motion.article
          className={`price-feature ${i % 2 ? "price-feature-reverse" : ""}`}
          key={section.title}
          initial={{ opacity: 0, scale: 0.88, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="price-feature-table">
            <span className="price-index">0{i + 1} / 05</span>
            <h3>{section.title}</h3>
            <div className="price-table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>
                      {"facial" in section ? "Single treatment" : "1 treatment"}
                    </th>
                    <th>
                      {"facial" in section ? "4 treatments" : "6 treatments"}
                      <small>Discounted</small>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {section.rows.map(([name, single, packagePrice]) => (
                    <tr key={name}>
                      <td>{name}</td>
                      <td>${single}</td>
                      <td>${packagePrice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="price-feature-image">
            <Image
              src={`/images/price-list/${section.image}`}
              alt={`${section.title} studio portrait`}
              fill
              sizes="(max-width:760px) 92vw, 43vw"
            />
          </div>
        </motion.article>
      ))}
      <div className="price-note">
        <p>
          Prices are subject to change. The clinic can help you choose a
          treatment plan for your needs.
        </p>
        <a className="textlink" href={tel}>
          <Phone size={18} />
          {phone}
        </a>
      </div>
    </section>
  );
}
