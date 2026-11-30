import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Frame } from "@/components/Frame";
import { MediaImageGrid, MediaVideoGrid } from "@/components/MediaGallery";
import {
  ALL_GRAPHICS_IMAGES,
  ALL_VIDEO_EDITING_VIDEOS,
  DRIVE_AI_VIDEOS,
  DRIVE_LOGO_BOARDS,
  DRIVE_THUMBNAIL_IMAGES,
  EXISTING_BRANDING_IMAGES,
} from "@/lib/portfolio-media";

export const Route = createFileRoute("/works/all")({
  component: AllProjects,
  head: () => ({
    meta: [
      { title: "All Projects - Harikrishna" },
      {
        name: "description",
        content:
          "Every project by Harikrishna in one place - graphics, logos, AI videos, video editing reels, and social thumbnails.",
      },
      { property: "og:title", content: "All Projects - Harikrishna" },
      {
        property: "og:description",
        content:
          "A complete archive of design and motion work organised by category: graphics, logos, AI videos, video editing, and thumbnails.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const LOGOS_ALL = [...DRIVE_LOGO_BOARDS, ...EXISTING_BRANDING_IMAGES];
const GRAPHICS_WITHOUT_DUPLICATE_LOGO = ALL_GRAPHICS_IMAGES.filter(
  (img) => !EXISTING_BRANDING_IMAGES.some((b) => b.src === img.src)
);

const CATEGORIES = [
  {
    key: "all",
    label: "ALL",
    count:
      GRAPHICS_WITHOUT_DUPLICATE_LOGO.length +
      LOGOS_ALL.length +
      DRIVE_AI_VIDEOS.length +
      ALL_VIDEO_EDITING_VIDEOS.length +
      DRIVE_THUMBNAIL_IMAGES.length,
  },
  { key: "graphics", label: "GRAPHICS", count: GRAPHICS_WITHOUT_DUPLICATE_LOGO.length },
  { key: "logos", label: "LOGOS", count: LOGOS_ALL.length },
  { key: "ai-videos", label: "AI VIDEOS", count: DRIVE_AI_VIDEOS.length },
  { key: "video-editing", label: "VIDEO EDITING", count: ALL_VIDEO_EDITING_VIDEOS.length },
  { key: "thumbnail", label: "THUMBNAIL", count: DRIVE_THUMBNAIL_IMAGES.length },
] as const;

type CatKey = (typeof CATEGORIES)[number]["key"];

function Section({
  id,
  title,
  count,
  children,
}: {
  id: string;
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-20">
      <div className="flex items-baseline justify-between border-b border-border pb-3 mb-8">
        <h2 className="serif-display text-3xl md:text-5xl">{title}</h2>
        <span className="tag">[{String(count).padStart(2, "0")} ITEMS]</span>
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

        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-10">
          Every piece across all clients and creative disciplines — graphics &amp; campaign
          banners, brand logos, AI commercial videos, video editing reels, and social thumbnails.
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

        {show("graphics") && (
          <Section id="graphics" title="Graphics" count={GRAPHICS_WITHOUT_DUPLICATE_LOGO.length}>
            <MediaImageGrid items={GRAPHICS_WITHOUT_DUPLICATE_LOGO} columns="2" />
          </Section>
        )}

        {show("logos") && (
          <Section id="logos" title="Logos" count={LOGOS_ALL.length}>
            <MediaImageGrid items={LOGOS_ALL} columns="3" />
          </Section>
        )}

        {show("ai-videos") && (
          <Section id="ai-videos" title="AI Videos" count={DRIVE_AI_VIDEOS.length}>
            <MediaVideoGrid items={DRIVE_AI_VIDEOS} columns="4" />
          </Section>
        )}

        {show("video-editing") && (
          <Section id="video-editing" title="Video Editing" count={ALL_VIDEO_EDITING_VIDEOS.length}>
            <MediaVideoGrid items={ALL_VIDEO_EDITING_VIDEOS} columns="3" />
          </Section>
        )}

        {show("thumbnail") && (
          <Section id="thumbnail" title="Thumbnail" count={DRIVE_THUMBNAIL_IMAGES.length}>
            <MediaImageGrid items={DRIVE_THUMBNAIL_IMAGES} columns="4" />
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
