import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import banner1Asset from "@/assets/yazhili/banner_1.jpg.asset.json";
const banner1 = banner1Asset.url;
import banner2Asset from "@/assets/yazhili/banner_2.jpg.asset.json";
const banner2 = banner2Asset.url;
import maxiBannerAsset from "@/assets/yazhili/maxi_banner.jpg.asset.json";
const maxiBanner = maxiBannerAsset.url;
import col1Asset from "@/assets/yazhili/col_1.jpg.asset.json";
const col1 = col1Asset.url;
import col2Asset from "@/assets/yazhili/col_2.jpg.asset.json";
const col2 = col2Asset.url;
import col3Asset from "@/assets/yazhili/col_3.jpg.asset.json";
const col3 = col3Asset.url;
import col4Asset from "@/assets/yazhili/col_4.jpg.asset.json";
const col4 = col4Asset.url;
import col5Asset from "@/assets/yazhili/col_5.jpg.asset.json";
const col5 = col5Asset.url;
import col6Asset from "@/assets/yazhili/col_6.jpg.asset.json";
const col6 = col6Asset.url;

export const Route = createFileRoute("/works/yazhili")({
  component: Yazhili,
  head: () => ({
    meta: [
      { title: "Yazhili - Ad Creatives · Harikrishna" },
      { name: "description", content: "Yazhili - banner ads, collection visuals and creative direction by Harikrishna." },
      { property: "og:title", content: "Yazhili - Project by Harikrishna" },
      { property: "og:image", content: banner1 },
    ],
  }),
});

const ADS = [
  { src: banner1, label: "Hero Banner / 01" },
  { src: banner2, label: "Hero Banner / 02" },
  { src: maxiBanner, label: "Maxi Collection / Banner" },
];

const COLLECTIONS = [
  { src: col1, label: "Kalyani / Collection" },
  { src: col2, label: "Malar / Collection" },
  { src: col3, label: "Neha / Collection" },
  { src: col4, label: "Saindhavi / Collection" },
  { src: col5, label: "Kayal / Collection" },
  { src: col6, label: "Urvasi / Collection" },
];

function Yazhili() {
  const [slide, setSlide] = useState(0);
  const total = COLLECTIONS.length;
  const go = (d: number) => setSlide((s) => (s + d + total) % total);
  const current = COLLECTIONS[slide];
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[PROJECT 01 / 2024]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[18vw] md:text-[12vw] leading-[0.9] mb-8"
        >
          Yazhili
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-12 gap-6 mb-20 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CLIENT]</div>
            <p className="text-base">Yazhili</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Ad Creatives · Banners · Collection Visuals</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2024</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              A series of hero banners and collection ad creatives crafted for Yazhili -
              translating ethnic craftsmanship into modern digital storytelling across web,
              social, and paid campaigns.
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
                alt={`Yazhili - ${ad.label}`}
                loading={i < 2 ? "eager" : "lazy"}
                className="w-full h-auto block border border-border"
              />
              <figcaption className="tag mt-3 flex items-center justify-between">
                <span>{ad.label}</span>
                <span className="opacity-60">0{i + 1} / 0{ADS.length}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="dashed-line h-px my-16" />

        <div className="tag mb-6 flex items-center justify-between">
          <span>[COLLECTIONS / {total} ITEMS]</span>
          <span className="opacity-60">
            0{slide + 1} / 0{total}
          </span>
        </div>

        <motion.div
          key={current.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <span className="hud-corner tl" />
          <span className="hud-corner tr" />
          <span className="hud-corner bl" />
          <span className="hud-corner br" />
          <img
            src={current.src}
            alt={`Yazhili - ${current.label}`}
            className="w-full h-auto block border border-border"
          />
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous collection"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/80 border border-border hover:bg-foreground hover:text-background transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next collection"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background/80 border border-border hover:bg-foreground hover:text-background transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>

        <div className="tag mt-3 flex items-center justify-between">
          <span>{current.label}</span>
          <div className="flex gap-1.5">
            {COLLECTIONS.map((c, i) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setSlide(i)}
                aria-label={`Go to ${c.label}`}
                className={`h-1.5 transition-all ${
                  i === slide ? "w-6 bg-foreground" : "w-3 bg-border hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>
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
