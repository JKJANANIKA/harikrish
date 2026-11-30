import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Frame } from "@/components/Frame";
import { MediaVideoGrid } from "@/components/MediaGallery";
import { DRIVE_AI_VIDEOS } from "@/lib/portfolio-media";

export const Route = createFileRoute("/works/ai-videos")({
  component: AiVideosPage,
  head: () => ({
    meta: [
      { title: "AI Videos - Generative Motion & Ads · Harikrishna" },
      {
        name: "description",
        content:
          "AI-powered commercial ad films, promotional event videos, and generative visual storytelling by Harikrishna.",
      },
      { property: "og:title", content: "AI Videos - Generative Motion by Harikrishna" },
      {
        property: "og:description",
        content:
          "Commercial AI video ads and promotional motion pieces crafted for brands and campaigns.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function AiVideosPage() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[CATEGORY 03 / AI VIDEOS]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[15vw] md:text-[10vw] leading-[0.9] mb-8"
        >
          AI Videos
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="grid md:grid-cols-12 gap-6 mb-16 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CATEGORY]</div>
            <p className="text-base">AI Video Production</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Generative Visuals · Commercial Ads · Motion Edit</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2026</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              AI-generated commercial ad films and event promos — blending generative visuals
              with crisp editorial pacing, sound design, and campaign storytelling.
            </p>
          </div>
        </motion.div>

        <div className="tag mb-6">[AI VIDEOS / {String(DRIVE_AI_VIDEOS.length).padStart(2, "0")} ITEMS]</div>

        <MediaVideoGrid items={DRIVE_AI_VIDEOS} columns="4" />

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
