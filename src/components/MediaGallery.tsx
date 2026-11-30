import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  getVideoEmbedUrl,
  getVideoExternalUrl,
  type MediaImage,
  type MediaVideo,
} from "@/lib/portfolio-media";

export function MediaImageGrid({
  items,
  columns = "3",
}: {
  items: MediaImage[];
  columns?: "1" | "2" | "3" | "4";
}) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % items.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((idx) => (idx === null ? null : (idx - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, items.length]);

  const gridClass =
    columns === "1"
      ? "grid grid-cols-1 gap-10"
      : columns === "2"
        ? "grid grid-cols-1 md:grid-cols-2 gap-8"
        : columns === "4"
          ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6";

  const active = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <>
      <div className={gridClass}>
        {items.map((item, i) => (
          <motion.figure
            key={`${item.brand}-${item.label}-${i}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 6) * 0.04 }}
            className="group relative"
          >
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <button
              type="button"
              onClick={() => setLightboxIdx(i)}
              className="block w-full text-left border border-border bg-secondary overflow-hidden cursor-zoom-in"
              aria-label={`Preview ${item.label}`}
            >
              <img
                src={item.src}
                alt={`${item.brand} - ${item.label}`}
                loading={i < 4 ? "eager" : "lazy"}
                className="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </button>
            <figcaption className="tag mt-3 flex items-center justify-between gap-3">
              <span className="truncate">{item.label}</span>
              {item.href ? (
                <Link to={item.href} className="opacity-60 hover:opacity-100 whitespace-nowrap">
                  {item.brand} ↗
                </Link>
              ) : (
                <span className="opacity-60 whitespace-nowrap">{item.brand}</span>
              )}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <AnimatePresence>
        {active && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-md p-4 md:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:text-accent transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:text-accent transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % items.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:text-accent transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-5xl flex-col items-center"
            >
              <img
                src={active.src}
                alt={`${active.brand} - ${active.label}`}
                className="max-h-[80vh] w-auto max-w-full border border-border object-contain"
              />
              <div className="tag mt-3 flex w-full items-center justify-between gap-4">
                <span>{active.label}</span>
                <span className="opacity-70">
                  {String(lightboxIdx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function VideoCard({ video, index }: { video: MediaVideo; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(index < 4);

  useEffect(() => {
    if (inView) return;
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 8) * 0.04 }}
      className="relative"
    >
      <span className="hud-corner tl" />
      <span className="hud-corner tr" />
      <span className="hud-corner bl" />
      <span className="hud-corner br" />
      <div
        ref={containerRef}
        className="relative w-full border border-border bg-secondary overflow-hidden"
        style={{ paddingTop: "177.78%" }}
      >
        {inView ? (
          <iframe
            src={getVideoEmbedUrl(video)}
            title={`${video.brand} - ${video.label}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setInView(true)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground hover:text-accent transition-colors"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card">
              <Play className="h-4 w-4 fill-current" />
            </span>
            <span className="tag px-4 text-center">{video.label}</span>
          </button>
        )}
      </div>
      <figcaption className="tag mt-3 flex items-center justify-between gap-3">
        <span className="truncate">{video.label}</span>
        {video.href ? (
          <Link to={video.href} className="opacity-60 hover:opacity-100 whitespace-nowrap">
            {video.brand} ↗
          </Link>
        ) : (
          <a
            href={getVideoExternalUrl(video)}
            target="_blank"
            rel="noreferrer"
            className="opacity-60 hover:opacity-100 whitespace-nowrap"
          >
            {video.brand} ↗
          </a>
        )}
      </figcaption>
    </motion.figure>
  );
}

export function MediaVideoGrid({
  items,
  columns = "4",
}: {
  items: MediaVideo[];
  columns?: "3" | "4";
}) {
  const gridClass =
    columns === "3"
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6";

  return (
    <div className={gridClass}>
      {items.map((video, i) => (
        <VideoCard key={`${video.provider}-${video.id}`} video={video} index={i} />
      ))}
    </div>
  );
}
