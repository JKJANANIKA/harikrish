import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Frame } from "@/components/Frame";
import { MediaImageGrid } from "@/components/MediaGallery";
import {
  ALL_GRAPHICS_IMAGES,
  DRIVE_GRAPHICS_BANNERS,
  EXISTING_BRAND_BANNERS,
  EXISTING_BRANDING_IMAGES,
  EXISTING_COLLECTIONS,
  EXISTING_SOCIAL_CAROUSELS,
} from "@/lib/portfolio-media";

export const Route = createFileRoute("/works/graphics")({
  component: GraphicsPage,
  head: () => ({
    meta: [
      { title: "Graphics - Banners & Visual Creatives · Harikrishna" },
      {
        name: "description",
        content:
          "Campaign banners, seasonal sale graphics, social carousels, and collection visuals designed by Harikrishna.",
      },
      { property: "og:title", content: "Graphics - Project Category by Harikrishna" },
      {
        property: "og:description",
        content:
          "Complete showcase of web banners, sale campaigns, social creatives, and collection graphics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const COLLECTIONS_AND_IDENTITY = [...EXISTING_COLLECTIONS, ...EXISTING_BRANDING_IMAGES];

const FILTERS = [
  { key: "all", label: "ALL", count: ALL_GRAPHICS_IMAGES.length },
  { key: "featured", label: "NEW CAMPAIGNS", count: DRIVE_GRAPHICS_BANNERS.length },
  { key: "banners", label: "BRAND BANNERS", count: EXISTING_BRAND_BANNERS.length },
  { key: "social", label: "SOCIAL & CAROUSELS", count: EXISTING_SOCIAL_CAROUSELS.length },
  { key: "collections", label: "COLLECTIONS & IDENTITY", count: COLLECTIONS_AND_IDENTITY.length },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

function SectionBlock({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-20">
      <div className="flex items-baseline justify-between border-b border-border pb-3 mb-8">
        <h2 className="serif-display text-3xl md:text-5xl">{title}</h2>
        <span className="tag">[{String(count).padStart(2, "0")} ITEMS]</span>
      </div>
      {children}
    </section>
  );
}

function GraphicsPage() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const show = (k: FilterKey) => filter === "all" || filter === k;

  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[CATEGORY 01 / GRAPHICS]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[16vw] md:text-[10vw] leading-[0.9] mb-8"
        >
          Graphics
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="grid md:grid-cols-12 gap-6 mb-14 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CATEGORY]</div>
            <p className="text-base">Graphics &amp; Campaign Banners</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Web Banners · Social Ads · Collection Visuals</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[ARCHIVE]</div>
            <p className="text-base">{ALL_GRAPHICS_IMAGES.length} Pieces · 2022 - 2026</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Hero banners, festive &amp; Black Friday sale campaigns, social carousels, and
              seasonal lookbook visuals crafted for digital storefronts and paid performance.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-16">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`tag border border-border px-3 py-1.5 rounded-sm transition-colors ${
                filter === f.key ? "bg-foreground text-background" : "hover:bg-secondary"
              }`}
            >
              {f.label} ({String(f.count).padStart(2, "0")})
            </button>
          ))}
        </div>

        {show("featured") && (
          <SectionBlock title="Featured Campaign Banners" count={DRIVE_GRAPHICS_BANNERS.length}>
            <MediaImageGrid items={DRIVE_GRAPHICS_BANNERS} columns="2" />
          </SectionBlock>
        )}

        {show("banners") && (
          <SectionBlock title="Brand & Seasonal Banners" count={EXISTING_BRAND_BANNERS.length}>
            <MediaImageGrid items={EXISTING_BRAND_BANNERS} columns="2" />
          </SectionBlock>
        )}

        {show("social") && (
          <SectionBlock title="Social Creatives & Carousels" count={EXISTING_SOCIAL_CAROUSELS.length}>
            <MediaImageGrid items={EXISTING_SOCIAL_CAROUSELS} columns="2" />
          </SectionBlock>
        )}

        {show("collections") && (
          <SectionBlock title="Collections & Visual Identity" count={COLLECTIONS_AND_IDENTITY.length}>
            <MediaImageGrid items={COLLECTIONS_AND_IDENTITY} columns="2" />
          </SectionBlock>
        )}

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
