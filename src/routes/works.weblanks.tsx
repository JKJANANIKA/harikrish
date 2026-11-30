import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowLeft } from "lucide-react";

import everyFit1 from "@/assets/weblanks/every_fit_1.jpg";
import everyFit2 from "@/assets/weblanks/every_fit_2.jpg";
import everyFit3 from "@/assets/weblanks/every_fit_3.jpg";
import everyFit4 from "@/assets/weblanks/every_fit_4.jpg";
import crewBeige from "@/assets/weblanks/crew_neck_beige.jpg";
import crewLavender from "@/assets/weblanks/crew_neck_lavender.jpg";
import crewWhiteBlue from "@/assets/weblanks/crew_neck_white_blue.jpg";
import crewRed from "@/assets/weblanks/crew_neck_red.jpg";
import crewMaroonBlack from "@/assets/weblanks/crew_neck_maroon_black.jpg";

export const Route = createFileRoute("/works/weblanks")({
  component: WeBlanks,
  head: () => ({
    meta: [
      { title: "WeBlanks - Campaign · Social · Harikrishna" },
      { name: "description", content: "WeBlanks - social campaign carousels and product creatives by Harikrishna." },
      { property: "og:title", content: "WeBlanks - Project by Harikrishna" },
      { property: "og:description", content: "WeBlanks - social campaign carousels and product creatives by Harikrishna." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const EVERY_FIT = [
  { src: everyFit2, label: "Every Fit. Your Way. / Slide 01" },
  { src: everyFit1, label: "Every Fit. Your Way. / Slide 02" },
  { src: everyFit3, label: "Every Fit. Your Way. / Slide 03" },
  { src: everyFit4, label: "Every Fit. Your Way. / Slide 04" },
];

const CREW_NECK = [
  { src: crewBeige, label: "Crew Neck / Beige" },
  { src: crewLavender, label: "Crew Neck / Lavender" },
  { src: crewWhiteBlue, label: "Crew Neck / White, Royal Blue" },
  { src: crewRed, label: "Crew Neck / Red" },
  { src: crewMaroonBlack, label: "Crew Neck / Maroon, Black" },
];

function SlideGrid({ items }: { items: { src: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map((item, i) => (
        <motion.figure
          key={item.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: i * 0.05 }}
          className="relative"
        >
          <span className="hud-corner tl" />
          <span className="hud-corner tr" />
          <span className="hud-corner bl" />
          <span className="hud-corner br" />
          <img
            src={item.src}
            alt={`WeBlanks - ${item.label}`}
            loading={i < 2 ? "eager" : "lazy"}
            className="w-full h-auto block border border-border"
          />
          <figcaption className="tag mt-3 flex items-center justify-between">
            <span>{item.label}</span>
            <span className="opacity-60">0{i + 1} / 0{items.length}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

function WeBlanks() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[PROJECT 08 / 2024]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[18vw] md:text-[12vw] leading-[0.9] mb-8"
        >
          WeBlanks
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-12 gap-6 mb-20 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CLIENT]</div>
            <p className="text-base">WeBlanks</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Social · Campaign Carousels · Product Creatives</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2024</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Social media campaign creatives for WeBlanks - a blank apparel
              brand. Carousel ads pairing on-location photography with clean
              typographic overlays to showcase fits, colours, and fabric
              quality across Instagram.
            </p>
          </div>
        </motion.div>

        <div className="tag mb-6">[EVERY FIT. YOUR WAY. / {EVERY_FIT.length} SLIDES]</div>
        <SlideGrid items={EVERY_FIT} />

        <div className="tag mt-16 mb-6">[CREW NECK SERIES / {CREW_NECK.length} SLIDES]</div>
        <SlideGrid items={CREW_NECK} />

        <div className="dashed-line h-px my-16" />
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> ALL WORKS
        </Link>
      </div>
    </Frame>
  );
}
