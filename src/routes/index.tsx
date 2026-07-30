import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Frame } from "@/components/Frame";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PORTFOLIO } from "@/lib/portfolio.config";
import portrait from "@/assets/hari_krish_dark.png";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: `${PORTFOLIO.name.full} — ${PORTFOLIO.role.short}` },
      { name: "description", content: PORTFOLIO.meta.description },
      { property: "og:title", content: `${PORTFOLIO.name.full} — ${PORTFOLIO.role.short}` },
      { property: "og:description", content: PORTFOLIO.meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: PORTFOLIO.meta.ogImage },
      { name: "twitter:image", content: PORTFOLIO.meta.ogImage },
    ],
  }),
});

const ease = [0.22, 1, 0.36, 1] as const;

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const springCfg = { stiffness: 120, damping: 24, mass: 0.4 } as const;

  // Parallax layers
  const textY = useSpring(useTransform(heroProgress, [0, 1], [0, -140]), springCfg);
  const portraitY = useSpring(useTransform(heroProgress, [0, 1], [0, 90]), springCfg);
  const orbY = useSpring(useTransform(heroProgress, [0, 1], [0, 220]), springCfg);
  const heroFade = useTransform(heroProgress, [0, 0.85], [1, 0]);
  const statsY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -60]), springCfg);

  return (
    <Frame>
      {/* HERO */}
      <section ref={heroRef} className="relative mx-auto max-w-6xl pb-24 pt-6">
        <motion.div style={{ y: orbY }} aria-hidden className="pointer-events-none absolute inset-0 z-0">
          <div className="glow-orb right-[6%] top-[8%] h-[420px] w-[420px] opacity-60" />
          <div className="glow-orb -left-24 bottom-0 h-[320px] w-[320px] opacity-25" />
        </motion.div>

        <div className="relative z-10 grid items-center gap-12 md:grid-cols-2">
          <motion.div style={{ y: textY, opacity: heroFade }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="tag glass-card mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2"
            >
              <Sparkles className="h-3 w-3 text-accent" />
              {PORTFOLIO.hero.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease }}
              className="serif-display text-5xl leading-[1.05] md:text-7xl"
            >
              Hi, I'm
              <br />
              <span className="italic text-accent">{PORTFOLIO.name.full}.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.24, ease }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {PORTFOLIO.hero.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.36, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/works"
                className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
              >
                See the work <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors hover:text-accent"
              >
                Start a project
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.55 }}
              className="mt-12 grid grid-cols-3 gap-6 md:max-w-md"
            >
              {PORTFOLIO.hero.stats.slice(0, 3).map(([n, l]) => (
                <div key={l}>
                  <div className="serif-display text-3xl text-accent md:text-4xl">{n}</div>
                  <div className="tag mt-1">{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Portrait with floating parallax cards */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="glow-orb left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 opacity-70" />
            <div className="glass-card relative flex min-h-[520px] items-end justify-center overflow-hidden rounded-3xl pt-16">
              <img
                src={portrait}
                alt={`${PORTFOLIO.name.full}, ${PORTFOLIO.role.short}`}
                className="max-h-[520px] w-full object-contain object-bottom"
                loading="eager"
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card absolute -left-4 top-8 rounded-2xl px-4 py-3 md:-left-10"
            >
              <div className="tag">DESIGN</div>
              <div className="text-sm font-medium">Brand · Motion · Social</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card absolute -right-3 bottom-24 rounded-2xl px-4 py-3 md:-right-8"
            >
              <div className="tag">TOOLS</div>
              <div className="text-sm font-medium">Ps · Ai · Pr</div>
            </motion.div>

            <div className="glass-card absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot" />
              <div>
                <div className="text-sm font-medium">Currently crafting</div>
                <div className="text-xs text-muted-foreground">
                  Visual systems from {PORTFOLIO.location.city}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div style={{ opacity: heroFade }} className="tag mt-12 text-center">
          SCROLL TO EXPLORE ↓
        </motion.div>
      </section>

      {/* Parallax stats band */}
      <motion.section
        style={{ y: statsY }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease }}
        className="mx-auto mt-8 max-w-6xl md:mt-20"
      >
        <div className="dashed-line mb-8 h-px" />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {PORTFOLIO.hero.stats.map(([n, l], i) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="serif-display text-4xl md:text-5xl">{n}</div>
              <div className="tag mt-2">{l}</div>
            </motion.div>
          ))}
        </div>
        <div className="tag mt-10 text-center">{PORTFOLIO.hero.disciplines}</div>
      </motion.section>
    </Frame>
  );
}
