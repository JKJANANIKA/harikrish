import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/works/wepix")({
  component: Wepix,
  head: () => ({
    meta: [
      { title: "Wepix - Brand · Identity · Harikrishna" },
      { name: "description", content: "Wepix - short-form reels and visual direction by Harikrishna." },
      { property: "og:title", content: "Wepix - Project by Harikrishna" },
      { property: "og:description", content: "Wepix - short-form reels and visual direction by Harikrishna." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const REELS = [
  { id: "m6ad3nq7o1", label: "Wepix / Reel 01" },
  { id: "j759aurxiq", label: "Wepix / Reel 02" },
  { id: "xmexl10ofp", label: "Wepix / Reel 03" },
];

function Wepix() {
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
          Wepix
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-12 gap-6 mb-20 pb-10 border-b border-border"
        >
          <div className="md:col-span-4">
            <div className="tag mb-2">[CLIENT]</div>
            <p className="text-base">Wepix</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[DISCIPLINE]</div>
            <p className="text-base">Brand · Identity · Short-form Reels</p>
          </div>
          <div className="md:col-span-4">
            <div className="tag mb-2">[YEAR]</div>
            <p className="text-base">2024</p>
          </div>
          <div className="md:col-span-12 mt-4">
            <div className="tag mb-2">[ABOUT]</div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Vertical reels crafted for Wepix - pacing, type and motion tuned
              for thumb-stopping social delivery.
            </p>
          </div>
        </motion.div>

        <div className="tag mb-6">[REELS / {REELS.length} ITEMS]</div>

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
