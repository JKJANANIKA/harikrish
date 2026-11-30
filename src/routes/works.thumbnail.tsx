import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Frame } from "@/components/Frame";
import { MediaImageGrid } from "@/components/MediaGallery";
import { DRIVE_THUMBNAIL_IMAGES } from "@/lib/portfolio-media";

export const Route = createFileRoute("/works/thumbnail")({
  component: ThumbnailPage,
  head: () => ({
    meta: [
      { title: "Thumbnail - Social & Reel Cover Design · Harikrishna" },
      {
        name: "description",
        content:
          "High-converting social media, Reels, and YouTube Shorts cover thumbnails designed by Harikrishna.",
      },
      { property: "og:title", content: "Thumbnail Design - Harikrishna" },
      {
        property: "og:description",
        content:
          "Scroll-stopping vertical thumbnails with bold typography, lighting, and visual hooks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function ThumbnailPage() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[CATEGORY 05 / THUMBNAIL]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[15vw] md:text-[10vw] leading-[0.9] mb-8"
        >
          Thumbnail
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="grid md:grid-cols-12 gap-6 mb-16 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CATEGORY]</div>
            <p className="text-base">Reel &amp; Video Thumbnails</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Hook Typography · Portrait Retouching · CTR Design</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2026</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              High-contrast cover thumbnails built for Instagram Reels and social video — pairing
              studio rim-lighting, expressive portraiture, and bold typographic hooks designed to
              win clicks in crowded feeds.
            </p>
          </div>
        </motion.div>

        <div className="tag mb-6">[THUMBNAILS / {String(DRIVE_THUMBNAIL_IMAGES.length).padStart(2, "0")} ITEMS]</div>

        <MediaImageGrid items={DRIVE_THUMBNAIL_IMAGES} columns="4" />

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
