import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import yBanner1 from "@/assets/yazhili/banner_1.jpg";
import yBanner2 from "@/assets/yazhili/banner_2.jpg";
import yMaxi from "@/assets/yazhili/maxi_banner.jpg";
import yCol1 from "@/assets/yazhili/col_1.jpg";
import yCol2 from "@/assets/yazhili/col_2.jpg";
import yCol3 from "@/assets/yazhili/col_3.jpg";
import yCol4 from "@/assets/yazhili/col_4.jpg";
import yCol5 from "@/assets/yazhili/col_5.jpg";
import yCol6 from "@/assets/yazhili/col_6.jpg";

import dEid from "@/assets/deepoo/eid_sale_banner.jpg";
import dJune from "@/assets/deepoo/june_3rd_week_banner.jpg";
import dMay from "@/assets/deepoo/may_3rd_banner.jpg";
import dApril from "@/assets/deepoo/april_offer_banner.jpg";

import pJuly from "@/assets/pearloze/july_banner.jpg";
import pYearEnd from "@/assets/pearloze/year_end_sale_banner.jpg";

import psSharara from "@/assets/pinkstories/sharara_suit.jpg";
import psSale from "@/assets/pinkstories/pink_big_sale.jpg";

import rAug from "@/assets/reviash/aug_new_arrival.jpg";
import rNew from "@/assets/reviash/new_collection_banner.jpg";

import lSummer from "@/assets/lifa/summer_collection_banner.jpg";
import lUnisex from "@/assets/lifa/unisex_banner.jpg";
import lBoys from "@/assets/lifa/kids_boy_banner.jpg";

import wepixLogo from "@/assets/wepix/logo.jpg";
import allProjectsCover from "@/assets/all-projects-cover.jpg";

import wbFit1 from "@/assets/weblanks/every_fit_1.jpg";
import wbFit2 from "@/assets/weblanks/every_fit_2.jpg";
import wbFit3 from "@/assets/weblanks/every_fit_3.jpg";
import wbFit4 from "@/assets/weblanks/every_fit_4.jpg";
import wbBeige from "@/assets/weblanks/crew_neck_beige.jpg";
import wbLavender from "@/assets/weblanks/crew_neck_lavender.jpg";
import wbWhiteBlue from "@/assets/weblanks/crew_neck_white_blue.jpg";
import wbRed from "@/assets/weblanks/crew_neck_red.jpg";
import wbMaroonBlack from "@/assets/weblanks/crew_neck_maroon_black.jpg";

export const Route = createFileRoute("/works/all")({
  component: AllProjects,
  head: () => ({
    meta: [
      { title: "All Projects - Harikrishna" },
      {
        name: "description",
        content:
          "Every project by Harikrishna in one place - videos and reels, campaign banners, collection visuals and brand identity work.",
      },
      { property: "og:title", content: "All Projects - Harikrishna" },
      {
        property: "og:description",
        content:
          "A complete archive of design and motion work organised by type: videos, banners, collections and branding.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

type Img = { src: string; label: string; brand: string; href: string };
type Reel = { id: string; label: string; brand: string; href: string };

const BANNERS: Img[] = [
  { src: yBanner1, label: "Hero Banner / 01", brand: "Yazhili", href: "/works/yazhili" },
  { src: yBanner2, label: "Hero Banner / 02", brand: "Yazhili", href: "/works/yazhili" },
  { src: yMaxi, label: "Maxi Collection", brand: "Yazhili", href: "/works/yazhili" },
  { src: dEid, label: "Eid Special Sale", brand: "Deepoo Designer", href: "/works/deepoo" },
  { src: dJune, label: "Grace in Every Drape", brand: "Deepoo Designer", href: "/works/deepoo" },
  { src: dMay, label: "Akila Premium Designer", brand: "Deepoo Designer", href: "/works/deepoo" },
  { src: dApril, label: "Bigger Purchases, Bigger Savings", brand: "Deepoo Designer", href: "/works/deepoo" },
  { src: pJuly, label: "Gingham Fever / July", brand: "Pearloze", href: "/works/pearloze" },
  { src: pYearEnd, label: "End of Season Sale", brand: "Pearloze", href: "/works/pearloze" },
  { src: psSharara, label: "Sharara Suit / Crepe Silk", brand: "Pinkstories", href: "/works/pinkstories" },
  { src: psSale, label: "Pink Big Sale / Upto 50%", brand: "Pinkstories", href: "/works/pinkstories" },
  { src: rAug, label: "Fresh Drops / August", brand: "Reviash", href: "/works/reviash" },
  { src: rNew, label: "These Sell Out Fast", brand: "Reviash", href: "/works/reviash" },
  { src: lSummer, label: "Summer Collections", brand: "Lifa", href: "/works/lifa" },
  { src: lUnisex, label: "Made for Every Adventure", brand: "Lifa", href: "/works/lifa" },
  { src: lBoys, label: "Tiny Trendsetters / Boys", brand: "Lifa", href: "/works/lifa" },
  { src: wbFit2, label: "Every Fit. Your Way. / 01", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbFit1, label: "Every Fit. Your Way. / 02", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbFit3, label: "Every Fit. Your Way. / 03", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbFit4, label: "Every Fit. Your Way. / 04", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbBeige, label: "Crew Neck / Beige", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbLavender, label: "Crew Neck / Lavender", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbWhiteBlue, label: "Crew Neck / White, Royal Blue", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbRed, label: "Crew Neck / Red", brand: "WeBlanks", href: "/works/weblanks" },
  { src: wbMaroonBlack, label: "Crew Neck / Maroon, Black", brand: "WeBlanks", href: "/works/weblanks" },
];

const COLLECTIONS: Img[] = [
  { src: yCol1, label: "Kalyani / Collection", brand: "Yazhili", href: "/works/yazhili" },
  { src: yCol2, label: "Malar / Collection", brand: "Yazhili", href: "/works/yazhili" },
  { src: yCol3, label: "Neha / Collection", brand: "Yazhili", href: "/works/yazhili" },
  { src: yCol4, label: "Saindhavi / Collection", brand: "Yazhili", href: "/works/yazhili" },
  { src: yCol5, label: "Kayal / Collection", brand: "Yazhili", href: "/works/yazhili" },
  { src: yCol6, label: "Ilakiya / Collection", brand: "Yazhili", href: "/works/yazhili" },
];

const BRANDING: Img[] = [
  { src: wepixLogo, label: "Wepix / Logo & Identity", brand: "Wepix", href: "/works/wepix" },
];

const VIDEOS: Reel[] = [
  { id: "m6ad3nq7o1", label: "Reel 01", brand: "Wepix", href: "/works/wepix" },
  { id: "j759aurxiq", label: "Reel 02", brand: "Wepix", href: "/works/wepix" },
  { id: "xmexl10ofp", label: "Reel 03", brand: "Wepix", href: "/works/wepix" },
  { id: "yqlvkp1y1q", label: "Reel 01", brand: "Lifa", href: "/works/lifa" },
  { id: "h629oupf8p", label: "Reel 02", brand: "Lifa", href: "/works/lifa" },
  { id: "u7qx28atth", label: "Reel 01", brand: "Pinkstories", href: "/works/pinkstories" },
  { id: "yje6veomx0", label: "Reel 02", brand: "Pinkstories", href: "/works/pinkstories" },
  { id: "qi8037qyj2", label: "Reel 03", brand: "Pinkstories", href: "/works/pinkstories" },
  { id: "656t5h4ek9", label: "Reel 01", brand: "Reviash", href: "/works/reviash" },
  { id: "b028mozdqu", label: "Reel 02", brand: "Reviash", href: "/works/reviash" },
  { id: "5yfr2tfr4l", label: "Reel 03", brand: "Reviash", href: "/works/reviash" },
  { id: "sx84iyqri7", label: "Reel 01", brand: "Pearloze", href: "/works/pearloze" },
  { id: "4m6pki0c9r", label: "Reel 02", brand: "Pearloze", href: "/works/pearloze" },
];

const CATEGORIES = [
  { key: "all", label: "ALL", count: VIDEOS.length + BANNERS.length + COLLECTIONS.length + BRANDING.length },
  { key: "videos", label: "VIDEOS", count: VIDEOS.length },
  { key: "banners", label: "BANNERS", count: BANNERS.length },
  { key: "collections", label: "COLLECTIONS", count: COLLECTIONS.length },
  { key: "branding", label: "BRANDING", count: BRANDING.length },
] as const;

type CatKey = (typeof CATEGORIES)[number]["key"];

function ImageGrid({ items }: { items: Img[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, i) => (
        <motion.figure
          key={`${item.brand}-${item.label}`}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: (i % 6) * 0.04 }}
          className="group"
        >
          <div className="border border-border bg-secondary overflow-hidden">
            <img
              src={item.src}
              alt={`${item.brand} - ${item.label}`}
              loading="lazy"
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <figcaption className="tag mt-3 flex items-center justify-between gap-3">
            <span className="truncate">{item.label}</span>
            <Link to={item.href} className="opacity-60 hover:opacity-100 whitespace-nowrap">
              {item.brand} ↗
            </Link>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

function VideoGrid({ items }: { items: Reel[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((reel, i) => (
        <motion.figure
          key={reel.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: (i % 8) * 0.04 }}
          className="relative"
        >
          <span className="hud-corner tl" />
          <span className="hud-corner tr" />
          <span className="hud-corner bl" />
          <span className="hud-corner br" />
          <div className="relative w-full border border-border bg-secondary" style={{ paddingTop: "177.78%" }}>
            <iframe
              src={`https://fast.wistia.net/embed/iframe/${reel.id}?seo=true&videoFoam=true`}
              title={`${reel.brand} - ${reel.label}`}
              allow="autoplay; fullscreen"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 w-full h-full"
            />
          </div>
          <figcaption className="tag mt-3 flex items-center justify-between gap-3">
            <span className="truncate">{reel.label}</span>
            <Link to={reel.href} className="opacity-60 hover:opacity-100 whitespace-nowrap">
              {reel.brand} ↗
            </Link>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-20">
      <div className="flex items-baseline justify-between border-b border-border pb-3 mb-8">
        <h2 className="serif-display text-3xl md:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function AllProjects() {
  const [cat, setCat] = useState<CatKey>("all");
  const show = (k: CatKey) => cat === "all" || cat === k;

  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link to="/works" className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground">
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[ARCHIVE / ALL PROJECTS]</div>
        <h1 className="serif-display text-6xl md:text-8xl mb-6">
          All <span className="italic">projects</span>
        </h1>

        <div className="border border-border bg-secondary overflow-hidden mb-8">
          <img
            src={allProjectsCover}
            alt="All projects - archive cover collage"
            width={1200}
            height={912}
            className="w-full h-auto object-cover"
          />
        </div>

        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-10">
          Every piece across all clients, grouped by the type of work - videos and reels, campaign banners,
          collection visuals and brand identity.
        </p>


        <div className="flex flex-wrap gap-2 mb-16">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCat(c.key)}
              className={`tag border border-border px-3 py-1.5 rounded-sm transition-colors ${
                cat === c.key ? "bg-foreground text-background" : "hover:bg-secondary"
              }`}
            >
              {c.label} ({String(c.count).padStart(2, "0")})
            </button>
          ))}
        </div>

        {show("videos") && (
          <Section id="videos" title="Videos">
            <VideoGrid items={VIDEOS} />
          </Section>
        )}

        {show("banners") && (
          <Section id="banners" title="Banners">
            <ImageGrid items={BANNERS} />
          </Section>
        )}

        {show("collections") && (
          <Section id="collections" title="Collections">
            <ImageGrid items={COLLECTIONS} />
          </Section>
        )}

        {show("branding") && (
          <Section id="branding" title="Branding">
            <ImageGrid items={BRANDING} />
          </Section>
        )}

        <div className="dashed-line h-px my-16" />
        <Link to="/works" className="tag bracket inline-flex items-center gap-2 hover:text-foreground">
          <ArrowLeft className="w-3 h-3" /> ALL WORKS
        </Link>
      </div>
    </Frame>
  );
}
