import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Frame } from "@/components/Frame";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE, CATEGORIES, countBy, type CategoryId } from "@/lib/archive.data";

export const Route = createFileRoute("/archive")({
  component: Archive,
  head: () => ({
    meta: [
      { title: "Archive - Every Project by Type | Harikrishna" },
      {
        name: "description",
        content:
          "The complete archive of Harikrishna's work - reels, campaign banners, collection visuals and branding, organized by type of work.",
      },
      { property: "og:title", content: "Archive - Every Project by Type | Harikrishna" },
      {
        property: "og:description",
        content: "Videos, banners, collections and branding across every client project - in one organized archive.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

type Filter = "all" | CategoryId;

function Archive() {
  const [filter, setFilter] = useState<Filter>("all");
  const items = filter === "all" ? ARCHIVE : ARCHIVE.filter((i) => i.category === filter);
  const active = CATEGORIES.find((c) => c.id === filter);

  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <div className="tag mb-4">[ARCHIVE / {ARCHIVE.length} PIECES / 7 CLIENTS]</div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="serif-display text-6xl md:text-8xl mb-6"
        >
          The <span className="italic">archive</span>
        </motion.h1>

        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-12">
          Every project gathered in one place and sorted by the type of work rather than the client -
          videos, banners, collections and branding.
        </p>

        {/* Category summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={`text-left border border-border rounded-sm p-4 transition-colors ${
                filter === c.id ? "bg-secondary" : "hover:bg-secondary/40"
              }`}
            >
              <div className="tag mb-2">{String(countBy(c.id)).padStart(2, "0")} ITEMS</div>
              <div className="serif-display text-2xl mb-1">{c.label}</div>
              <div className="text-xs text-muted-foreground leading-relaxed">{c.blurb}</div>
            </button>
          ))}
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-border">
          {(["all", ...CATEGORIES.map((c) => c.id)] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`tag border border-border rounded-full px-4 py-1.5 transition-colors ${
                filter === f ? "bg-foreground text-background" : "hover:bg-secondary"
              }`}
            >
              {f === "all" ? `ALL / ${ARCHIVE.length}` : `${f.toUpperCase()} / ${countBy(f as CategoryId)}`}
            </button>
          ))}
        </div>

        {active ? <div className="tag mb-6 text-muted-foreground">[{active.label.toUpperCase()}] {active.blurb}</div> : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.figure
              key={`${item.kind}-${item.kind === "video" ? item.id : item.src}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.04 }}
              className="relative"
            >
              <span className="hud-corner tl" />
              <span className="hud-corner tr" />
              <span className="hud-corner bl" />
              <span className="hud-corner br" />

              {item.kind === "video" ? (
                <div
                  className="relative w-full border border-border bg-secondary overflow-hidden"
                  style={{ paddingTop: "177.78%" }}
                >
                  <iframe
                    src={`https://fast.wistia.net/embed/iframe/${item.id}?seo=true&videoFoam=true`}
                    title={`${item.client} - ${item.label}`}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              ) : (
                <div className="w-full border border-border bg-secondary overflow-hidden">
                  <img
                    src={item.src}
                    alt={`${item.client} - ${item.label}`}
                    loading={i < 6 ? "eager" : "lazy"}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <figcaption className="tag mt-3 flex items-center justify-between gap-2">
                <span className="truncate">
                  {item.client} / {item.label}
                </span>
                <a href={item.href} className="inline-flex items-center gap-1 opacity-60 hover:opacity-100 shrink-0">
                  CASE <ArrowUpRight className="w-3 h-3" />
                </a>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="dashed-line h-px my-16" />
        <Link to="/works" className="tag bracket inline-flex items-center gap-2 hover:text-foreground">
          BROWSE BY CLIENT →
        </Link>
      </div>
    </Frame>
  );
}
