import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowLeft } from "lucide-react";

import eidBannerAsset from "@/assets/deepoo/eid_sale_banner.jpg.asset.json";
const eidBanner = eidBannerAsset.url;
import juneBannerAsset from "@/assets/deepoo/june_3rd_week_banner.jpg.asset.json";
const juneBanner = juneBannerAsset.url;
import mayBannerAsset from "@/assets/deepoo/may_3rd_banner.jpg.asset.json";
const mayBanner = mayBannerAsset.url;
import aprilBannerAsset from "@/assets/deepoo/april_offer_banner.jpg.asset.json";
const aprilBanner = aprilBannerAsset.url;

export const Route = createFileRoute("/works/deepoo")({
  component: Deepoo,
  head: () => ({
    meta: [
      { title: "Deepoo Designer - Identity · Design · Harikrishna" },
      { name: "description", content: "Deepoo Designer - seasonal campaign banners and visual identity by Harikrishna." },
      { property: "og:title", content: "Deepoo Designer - Project by Harikrishna" },
      { property: "og:image", content: eidBanner },
    ],
  }),
});

const ADS = [
  { src: eidBanner, label: "Eid Special Sale / Campaign" },
  { src: juneBanner, label: "Grace in Every Drape / June" },
  { src: mayBanner, label: "Akila Premium Designer / May" },
  { src: aprilBanner, label: "Bigger Purchases, Bigger Savings / April" },
];

function Deepoo() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[PROJECT 04 / 2023]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[16vw] md:text-[10vw] leading-[0.9] mb-8"
        >
          Deepoo Designer
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-12 gap-6 mb-20 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CLIENT]</div>
            <p className="text-base">Deepoo Designer</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Identity · Design · Campaign Banners</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2023</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Seasonal campaign banners for Deepoo Designer - blending traditional
              ethnic aesthetics with modern editorial layouts across festive
              moments and monthly drops.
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
                alt={`Deepoo Designer - ${ad.label}`}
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
