import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowUpRight } from "lucide-react";

import yazhiliThumb from "@/assets/yazhili/banner_1.jpg";
import pearlozeThumb from "@/assets/pearloze/july_banner.jpg";
import deepooThumb from "@/assets/deepoo/eid_sale_banner.jpg";
import pinkstoriesThumb from "@/assets/pinkstories/sharara_suit.jpg";
import reviashThumb from "@/assets/reviash/aug_new_arrival.jpg";
import wepixThumb from "@/assets/wepix/logo.jpg";
import lifaThumb from "@/assets/lifa/summer_collection_banner.jpg";
import weblanksThumb from "@/assets/weblanks/every_fit_2.jpg";
import allProjectsThumb from "@/assets/all-projects-cover.jpg";
import graphicsThumb from "@/assets/graphics/black_friday_sale.jpg";
import logosThumb from "@/assets/logos/label_pvr_brand_board.png";
import aiVideosThumb from "@/assets/ai-videos-cover.jpg";
import videoEditingThumb from "@/assets/video-editing-cover.jpg";
import thumbnailThumb from "@/assets/thumbnails/w48_a1.jpg";

export const Route = createFileRoute("/works/")({
  component: Works,
  head: () => ({
    meta: [
      { title: "Works - Harikrishna" },
      { name: "description", content: "Selected design and motion projects by Harikrishna across brand, social, and digital advertising." },
      { property: "og:title", content: "Works - Harikrishna" },
      { property: "og:description", content: "Selected design and motion projects by Harikrishna across brand, social, and digital advertising." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const PROJECTS: {
  id: string;
  title: string;
  cat: string;
  year: string;
  href: string;
  thumb?: string;
  imgPos?: string;
}[] = [
  { id: "00", title: "All Projects", cat: "Archive · Every Piece", year: "2026", href: "/works/all", thumb: allProjectsThumb },
  { id: "01", title: "Graphics", cat: "Banners · Social · Campaigns", year: "2026", href: "/works/graphics", thumb: graphicsThumb },
  { id: "02", title: "Logos", cat: "Brand Identity · Marks", year: "2026", href: "/works/logos", thumb: logosThumb, imgPos: "object-top" },
  { id: "03", title: "AI Videos", cat: "Generative · Commercial Ads", year: "2026", href: "/works/ai-videos", thumb: aiVideosThumb },
  { id: "04", title: "Video Editing", cat: "Reels · Ad Cutdowns · Motion", year: "2026", href: "/works/video-editing", thumb: videoEditingThumb },
  { id: "05", title: "Thumbnail", cat: "Reel Covers · Hook Design", year: "2026", href: "/works/thumbnail", thumb: thumbnailThumb, imgPos: "object-top" },
  { id: "06", title: "Wepix", cat: "Brand · Identity", year: "2024", href: "/works/wepix", thumb: wepixThumb },
  { id: "07", title: "Yazhili", cat: "Ad Creatives · Banners", year: "2024", href: "/works/yazhili", thumb: yazhiliThumb },
  { id: "08", title: "Pearloze", cat: "Brand · Visual", year: "2024", href: "/works/pearloze", thumb: pearlozeThumb },
  { id: "09", title: "Deepoo Designer", cat: "Identity · Design", year: "2023", href: "/works/deepoo", thumb: deepooThumb },
  { id: "10", title: "Pinkstories", cat: "Social · Creative", year: "2023", href: "/works/pinkstories", thumb: pinkstoriesThumb },
  { id: "11", title: "Reviash", cat: "Brand · Digital", year: "2022", href: "/works/reviash", thumb: reviashThumb },
  { id: "12", title: "Lifa", cat: "Ad Creatives · Kidswear", year: "2024", href: "/works/lifa", thumb: lifaThumb },
  { id: "13", title: "WeBlanks", cat: "Campaign · Social", year: "2024", href: "/works/weblanks", thumb: weblanksThumb },
];

function Works() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <div className="tag mb-4">[INDEX / {String(PROJECTS.length).padStart(2, "0")} ITEMS]</div>
        <h1 className="serif-display text-6xl md:text-8xl mb-8">Selected <span className="italic">works</span></h1>

        <Link
          to="/works/all"
          className="group inline-flex items-center gap-3 border border-border rounded-sm px-5 py-3 mb-16 hover:bg-secondary/40 transition-colors"
        >
          <span className="tag">[ALL PROJECTS]</span>
          <span className="serif-display text-xl">Browse the full archive by type</span>
          <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100" />
        </Link>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
            >
              <Link
                to={p.href}
                className="group relative flex h-full flex-col border border-border rounded-sm overflow-hidden transition-colors hover:bg-secondary/40 cursor-pointer"
              >
                <div className="aspect-[4/3] bg-secondary border-b border-border overflow-hidden">
                  {p.thumb ? (
                    <img
                      src={p.thumb}
                      alt={`${p.title} - cover`}
                      loading={i < 6 ? "eager" : "lazy"}
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${p.imgPos ?? ""}`}
                    />
                  ) : null}
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between tag">
                    <span>{p.id}</span>
                    <span className="flex items-center gap-1">{p.year}<ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" /></span>
                  </div>
                  <span className="serif-display text-2xl md:text-3xl group-hover:italic transition-all">{p.title}</span>
                  <div className="text-sm text-muted-foreground">{p.cat}</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="tag mt-10 text-muted-foreground">
          Full case studies available on request - reach out via <Link to="/contact" className="underline hover:text-foreground">/contact</Link>.
        </p>
      </div>
    </Frame>
  );
}
