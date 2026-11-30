import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Frame } from "@/components/Frame";
import { MediaImageGrid } from "@/components/MediaGallery";
import { DRIVE_LOGO_BOARDS } from "@/lib/portfolio-media";

export const Route = createFileRoute("/works/logos")({
  component: LogosPage,
  head: () => ({
    meta: [
      { title: "Logos - Brand Identity & Marks · Harikrishna" },
      {
        name: "description",
        content:
          "Logo marks, brand identity boards, typography systems, and collateral mockups by Harikrishna.",
      },
      { property: "og:title", content: "Logos - Brand Identity by Harikrishna" },
      {
        property: "og:description",
        content:
          "Logo design concepts, color palettes, typography pairings, and brand identity systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function LogosPage() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <Link
          to="/works"
          className="tag bracket inline-flex items-center gap-2 mb-8 hover:text-foreground"
        >
          <ArrowLeft className="w-3 h-3" /> BACK TO WORKS
        </Link>

        <div className="tag mb-4">[CATEGORY 02 / LOGOS]</div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-[16vw] md:text-[10vw] leading-[0.9] mb-8"
        >
          Logos
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="grid md:grid-cols-12 gap-6 mb-16 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CATEGORY]</div>
            <p className="text-base">Logo Design &amp; Brand Identity</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Logomarks · Brand Boards · Packaging &amp; Collateral</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2026</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Complete brand identity boards exploring mark construction, geometric grids,
              colour systems, typography pairings, and real-world applications across signage,
              apparel tags, and packaging. Click any board to inspect at full resolution.
            </p>
          </div>
        </motion.div>

        <div className="tag mb-6">[BRAND IDENTITY BOARDS / {String(DRIVE_LOGO_BOARDS.length).padStart(2, "0")} ITEMS]</div>

        <MediaImageGrid items={DRIVE_LOGO_BOARDS} columns="3" />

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
