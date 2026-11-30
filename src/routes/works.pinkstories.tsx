import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowLeft } from "lucide-react";

import shararaBanner from "@/assets/pinkstories/sharara_suit.jpg";
import pinkSaleBanner from "@/assets/pinkstories/pink_big_sale.jpg";

export const Route = createFileRoute("/works/pinkstories")({
  component: Pinkstories,
  head: () => ({
    meta: [
      { title: "Pinkstories - Social · Creative · Harikrishna" },
      { name: "description", content: "Pinkstories - campaign banners and visual direction by Harikrishna." },
      { property: "og:title", content: "Pinkstories - Project by Harikrishna" },
      { property: "og:description", content: "Pinkstories - campaign banners and visual direction by Harikrishna." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const ADS = [
  { src: shararaBanner, label: "Sharara Suit / Premium Crepe Silk" },
  { src: pinkSaleBanner, label: "Pink Big Sale / Upto 50% Offer" },
];

const REELS = [
  { id: "u7qx28atth", label: "Pinkstories / Reel 01" },
  { id: "yje6veomx0", label: "Pinkstories / Reel 02" },
  { id: "qi8037qyj2", label: "Pinkstories / Reel 03" },
];

function Pinkstories() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[PROJECT 05 / 2023]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[18vw] md:text-[12vw] leading-[0.9] mb-8"
        >
          Pinkstories
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-12 gap-6 mb-20 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CLIENT]</div>
            <p className="text-base">Pinkstories</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Social · Creative · Campaign Banners</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2023</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Social and campaign banners for Pinkstories - celebrating ethnic
              wear with elegant typography, soft palettes, and editorial
              compositions across web and social channels.
            </p>
          </div>
        </motion.div>

        <div className="tag mb-6">[ADS / {ADS.length} ITEMS]</div>

        <div className="space-y-12">
          {ADS.map((ad, i) => (
            <motion.figure
              key={ad.label}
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
                src={ad.src}
                alt={`Pinkstories - ${ad.label}`}
                loading={i < 1 ? "eager" : "lazy"}
                className="w-full h-auto block border border-border"
              />
              <figcaption className="tag mt-3 flex items-center justify-between">
                <span>{ad.label}</span>
                <span className="opacity-60">0{i + 1} / 0{ADS.length}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="tag mt-16 mb-6">[REELS / {REELS.length} ITEMS]</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {REELS.map((reel, i) => (
            <motion.figure
              key={reel.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="relative"
            >
              <span className="hud-corner tl" />
              <span className="hud-corner tr" />
              <span className="hud-corner bl" />
              <span className="hud-corner br" />
              <div
                className="relative w-full border border-border bg-secondary"
                style={{ paddingTop: "177.78%" }}
              >
                <iframe
                  src={`https://fast.wistia.net/embed/iframe/${reel.id}?seo=true&videoFoam=true`}
                  title={reel.label}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <figcaption className="tag mt-3 flex items-center justify-between">
                <span>{reel.label}</span>
                <a
                  href={`https://siddarthsidhu352.wistia.com/medias/${reel.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="opacity-60 hover:opacity-100"
                >
                  0{i + 1} / 0{REELS.length} ↗
                </a>
              </figcaption>
            </motion.figure>
          ))}
        </div>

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
