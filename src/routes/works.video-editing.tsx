import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Frame } from "@/components/Frame";
import { MediaVideoGrid } from "@/components/MediaGallery";
import {
  ALL_VIDEO_EDITING_VIDEOS,
  DRIVE_REEL_VIDEOS,
  EXISTING_WISTIA_VIDEOS,
} from "@/lib/portfolio-media";

export const Route = createFileRoute("/works/video-editing")({
  component: VideoEditingPage,
  head: () => ({
    meta: [
      { title: "Video Editing - Reels, Commercial Cuts & Motion · Harikrishna" },
      {
        name: "description",
        content:
          "Short-form reels, paid social ad edits, founder stories, and fashion campaign videos edited by Harikrishna.",
      },
      { property: "og:title", content: "Video Editing - Reels & Ads by Harikrishna" },
      {
        property: "og:description",
        content:
          "Complete showcase of vertical reels, promotional ad cutdowns, and brand video edits.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const FILTERS = [
  { key: "all", label: "ALL VIDEOS", count: ALL_VIDEO_EDITING_VIDEOS.length },
  { key: "featured", label: "NEW REELS & ADS", count: DRIVE_REEL_VIDEOS.length },
  { key: "brands", label: "BRAND REELS", count: EXISTING_WISTIA_VIDEOS.length },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

function VideoEditingPage() {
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

        <div className="tag mb-4">[CATEGORY 04 / VIDEO EDITING]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[13vw] md:text-[9vw] leading-[0.9] mb-8"
        >
          Video Editing
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="grid md:grid-cols-12 gap-6 mb-14 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CATEGORY]</div>
            <p className="text-base">Video Editing &amp; Motion Reels</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Reels · Ad Cutdowns · Pacing, Captions &amp; Grade</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[ARCHIVE]</div>
            <p className="text-base">{ALL_VIDEO_EDITING_VIDEOS.length} Edits · 2023 - 2026</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              High-retention vertical reels, fashion lookbook edits, founder storytelling, and
              paid performance video ads engineered to hold attention past the first second.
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
          <section className="mb-20">
            <div className="flex items-baseline justify-between border-b border-border pb-3 mb-8">
              <h2 className="serif-display text-3xl md:text-5xl">Featured Reels &amp; Campaign Edits</h2>
              <span className="tag">[{String(DRIVE_REEL_VIDEOS.length).padStart(2, "0")} ITEMS]</span>
            </div>
            <MediaVideoGrid items={DRIVE_REEL_VIDEOS} columns="3" />
          </section>
        )}

        {show("brands") && (
          <section className="mb-20">
            <div className="flex items-baseline justify-between border-b border-border pb-3 mb-8">
              <h2 className="serif-display text-3xl md:text-5xl">Client &amp; Brand Reels</h2>
              <span className="tag">[{String(EXISTING_WISTIA_VIDEOS.length).padStart(2, "0")} ITEMS]</span>
            </div>
            <MediaVideoGrid items={EXISTING_WISTIA_VIDEOS} columns="3" />
          </section>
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
