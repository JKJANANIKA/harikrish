import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Frame } from "@/components/Frame";
import { ArrowUpRight, Sparkles, Mail, Phone, MapPin, Download, Briefcase, GraduationCap } from "lucide-react";
import { PORTFOLIO, CONTACT_LINKS } from "@/lib/portfolio.config";
import { TOOLS } from "@/components/ToolLogos";
import portrait from "@/assets/krish3.png";
import resumePdf from "@/assets/Hari_Krishna_Sr.Graphic_Designer.pdf";

import yazhiliThumb from "@/assets/yazhili/banner_1.jpg";
import pearlozeThumb from "@/assets/pearloze/july_banner.jpg";
import deepooThumb from "@/assets/deepoo/eid_sale_banner.jpg";
import pinkstoriesThumb from "@/assets/pinkstories/sharara_suit.jpg";
import reviashThumb from "@/assets/reviash/aug_new_arrival.jpg";
import wepixThumb from "@/assets/wepix/logo.jpg";
import lifaThumb from "@/assets/lifa/summer_collection_banner.jpg";
import weblanksThumb from "@/assets/weblanks/every_fit_2.jpg";
import allProjectsThumb from "@/assets/all-projects-cover.jpg";
import graphicsThumb from "@/assets/graphics/black_friday_sale.jpg";
import logosThumb from "@/assets/logos/label_pvr_brand_board.png";
import aiVideosThumb from "@/assets/ai-videos-cover.jpg";
import videoEditingThumb from "@/assets/video-editing-cover.jpg";
import thumbnailThumb from "@/assets/thumbnails/w48_a1.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: `${PORTFOLIO.name.full} - ${PORTFOLIO.role.short}` },
      { name: "description", content: PORTFOLIO.meta.description },
      { property: "og:title", content: `${PORTFOLIO.name.full} - ${PORTFOLIO.role.short}` },
      { property: "og:description", content: PORTFOLIO.meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const ease = [0.22, 1, 0.36, 1] as const;

const PROJECTS: {
  id: string;
  title: string;
  cat: string;
  year: string;
  href: string;
  thumb: string;
  blurb: string;
  imgPos?: string;
}[] = [
  { id: "00", title: "All Projects", cat: "Archive · Every Piece", year: "2026", href: "/works/all", thumb: allProjectsThumb, blurb: "The complete archive - every banner, collection visual, reel and identity piece in one place." },
  { id: "01", title: "Graphics", cat: "Banners · Social · Campaigns", year: "2026", href: "/works/graphics", thumb: graphicsThumb, blurb: "Hero banners, festive & Black Friday sale graphics, social carousels and brand campaign visuals." },
  { id: "02", title: "Logos", cat: "Brand Identity · Marks", year: "2026", href: "/works/logos", thumb: logosThumb, imgPos: "object-top", blurb: "Logo concepts, geometric construction grids, colour systems and full brand identity boards." },
  { id: "03", title: "AI Videos", cat: "Generative · Commercial Ads", year: "2026", href: "/works/ai-videos", thumb: aiVideosThumb, blurb: "AI-crafted commercial ad films and promotional event videos blending generative visuals with motion." },
  { id: "04", title: "Video Editing", cat: "Reels · Ad Cutdowns · Motion", year: "2026", href: "/works/video-editing", thumb: videoEditingThumb, blurb: "High-retention vertical reels, paid performance ad edits, founder stories and fashion campaign cuts." },
  { id: "05", title: "Thumbnail", cat: "Reel Covers · Hook Design", year: "2026", href: "/works/thumbnail", thumb: thumbnailThumb, imgPos: "object-top", blurb: "Scroll-stopping social and Reel cover thumbnails engineered with bold hooks and studio lighting." },
  { id: "06", title: "Wepix", cat: "Brand · Identity", year: "2024", href: "/works/wepix", thumb: wepixThumb, blurb: "Full brand identity system - logo, colour, and campaign toolkit for a digital media studio." },
  { id: "07", title: "Yazhili", cat: "Ad Creatives · Banners", year: "2024", href: "/works/yazhili", thumb: yazhiliThumb, blurb: "Seasonal ad creatives and web banners built for high-velocity performance campaigns." },
  { id: "08", title: "Pearloze", cat: "Brand · Visual", year: "2024", href: "/works/pearloze", thumb: pearlozeThumb, blurb: "Editorial fashion visuals and monthly campaign artwork across social and web." },
  { id: "09", title: "Deepoo Designer", cat: "Identity · Design", year: "2023", href: "/works/deepoo", thumb: deepooThumb, blurb: "Festive sale identity and promotional design across print and digital placements." },
  { id: "10", title: "Pinkstories", cat: "Social · Creative", year: "2023", href: "/works/pinkstories", thumb: pinkstoriesThumb, blurb: "Product-led social creatives with a consistent, elegant ethnic-wear visual language." },
  { id: "11", title: "Reviash", cat: "Brand · Digital", year: "2022", href: "/works/reviash", thumb: reviashThumb, blurb: "New-arrival campaigns and digital brand assets for a growing fashion label." },
  { id: "12", title: "Lifa", cat: "Ad Creatives · Kidswear", year: "2024", href: "/works/lifa", thumb: lifaThumb, blurb: "Playful kidswear campaign banners tuned for seasonal collection launches." },
  { id: "13", title: "WeBlanks", cat: "Campaign · Social", year: "2024", href: "/works/weblanks", thumb: weblanksThumb, blurb: "Carousel campaign and crew-neck product creatives built for social-first launches." },
];

const SKILL_GROUPS = [
  { n: "01", title: "Graphic Design", items: ["Photoshop", "Illustrator", "CorelDraw", "Logo & Identity", "Brochures", "Print Layout"] },
  { n: "02", title: "Video & Motion", items: ["Premiere Pro", "CapCut", "Promo Edits", "Reels & Shorts", "Colour & Sound", "Ad Cutdowns"] },
  { n: "03", title: "Digital & UI", items: ["Figma", "Adobe XD", "Canva", "Web Banners", "Landing Visuals", "Responsive Layouts"] },
  { n: "04", title: "Craft & Team", items: [...PORTFOLIO.skills.soft, "Art Direction", "Client Reviews"] },
];

const ICONS = { Mail, Phone, MapPin, Linkedin: LinkedinIcon, MessageCircle: WhatsAppIcon } as const;

function LinkedinIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WhatsAppIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="tag mb-4">{children}</div>;
}

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const springCfg = { stiffness: 120, damping: 24, mass: 0.4 } as const;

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
              AVAILABLE FOR SELECT PROJECTS · 2026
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
              I design <span className="text-foreground">brand systems</span> and edit{" "}
              <span className="text-foreground">video that sells</span> - {PORTFOLIO.hero.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.36, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a href="#work" className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium">
                See the work <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors hover:text-accent"
              >
                Hire me
              </a>
              <a
                href={resumePdf}
                download
                className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors hover:text-accent"
              >
                Download CV <Download className="h-4 w-4" />
              </a>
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
            <div className="glass-card relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
              <img
                src={portrait}
                alt={`${PORTFOLIO.name.full}, ${PORTFOLIO.role.short}`}
                className="h-full w-full object-cover object-top"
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

      {/* WORK */}
      <section id="work" className="mx-auto mt-10 max-w-6xl scroll-mt-28 md:mt-24">
        <div className="dashed-line mb-10 h-px" />
        <SectionLabel>SELECTED WORK</SectionLabel>
        <h2 className="serif-display max-w-3xl text-4xl md:text-6xl">
          Projects across <span className="italic text-accent">every surface</span> I design for.
        </h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Brand systems, campaign creatives and video - each one shipped for a real brand.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}
            >
              <Link
                to={p.href}
                className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-border">
                  <img
                    src={p.thumb}
                    alt={`${p.title} - cover`}
                    loading={i < 6 ? "eager" : "lazy"}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${p.imgPos ?? ""}`}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center justify-between">
                    <span className="tag">{p.id} · {p.cat}</span>
                    <span className="tag">{p.year}</span>
                  </div>
                  <h3 className="serif-display text-2xl group-hover:text-accent md:text-3xl">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                  <span className="tag mt-auto inline-flex items-center gap-1 pt-3 text-accent">
                    VIEW CASE <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link to="/works" className="tag bracket hover:text-foreground">ALL WORKS</Link>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto mt-20 max-w-6xl scroll-mt-28 md:mt-28">
        <div className="dashed-line mb-10 h-px" />
        <SectionLabel>ABOUT</SectionLabel>
        <h2 className="serif-display max-w-3xl text-4xl md:text-6xl">
          A designer who cares about <span className="italic text-accent">the small things</span>.
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-muted-foreground md:text-lg">
            <p>
              I'm {PORTFOLIO.name.full} · a {PORTFOLIO.role.short.toLowerCase()} based in{" "}
              {PORTFOLIO.location.city}, India. For {PORTFOLIO.about.years} I've been obsessing over two things:
              brand visuals that feel considered, and edits that hold attention past the first second.
            </p>
            <p>
              I started with print and identity work - logos, brochures, packaging - where every millimetre of
              spacing shows. That discipline still shapes how I build social creatives, campaign banners and
              motion pieces today.
            </p>
            <p>
              Now I work across the full campaign: concept, design system, creatives and the video cutdowns
              that carry it. Every project starts with the same question - how should this feel to look at?
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <dl className="space-y-4 text-sm">
              {[
                ["Based in", PORTFOLIO.location.full],
                ["Currently", PORTFOLIO.experience[0].company],
                ["Focus", "Brand · Motion · Social"],
                ["Languages", "English · Tamil"],
                ["Approach", "Ship fast, refine slower"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
                  <dt className="tag">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <motion.section
        style={{ y: statsY }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease }}
        className="mx-auto mt-16 max-w-6xl md:mt-24"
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

      {/* TOOLS */}
      <section id="tools" className="mx-auto mt-20 max-w-6xl scroll-mt-28 md:mt-28">
        <div className="dashed-line mb-10 h-px" />
        <SectionLabel>TOOLS I USE</SectionLabel>
        <h2 className="serif-display max-w-3xl text-4xl md:text-6xl">
          Software that powers <span className="italic text-accent">my workflow.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          From pixel-perfect vector work to video cuts and UI prototypes - these are the tools I live in every day.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          {TOOLS.map((tool, i) => {
            const Logo = tool.Logo;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="glass-card group flex flex-col items-center gap-4 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="h-14 w-14 transition-transform duration-300 group-hover:scale-110">
                  <Logo />
                </div>
                <span className="text-center text-sm font-medium">{tool.name}</span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto mt-20 max-w-6xl scroll-mt-28 md:mt-28">
        <div className="dashed-line mb-10 h-px" />
        <SectionLabel>CRAFT</SectionLabel>
        <h2 className="serif-display max-w-3xl text-4xl md:text-6xl">
          A toolkit I've earned <span className="italic text-accent">one project at a time</span>.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="serif-display text-2xl md:text-3xl">{g.title}</h3>
                <span className="tag text-accent">{g.n}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="tag rounded-full border border-border px-3 py-1.5">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* JOURNEY - resume layout */}
      <section id="journey" className="mx-auto mt-20 max-w-6xl scroll-mt-28 md:mt-28">
        <div className="dashed-line mb-10 h-px" />
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between">
          <div className="min-w-0">
            <SectionLabel>
              <span className="mr-3 inline-block h-px w-8 align-middle bg-accent" />
              RESUME
            </SectionLabel>
            <h2 className="serif-display text-4xl md:text-6xl">
              Experience &amp; <span className="italic text-accent">education</span>.
            </h2>
          </div>
          <a
            href={resumePdf}
            download="Hari_Krishna_Sr.Graphic_Designer.pdf"
            className="btn-glow inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
          >
            Download CV <Download className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-12">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card">
                <Briefcase className="h-4 w-4 text-accent" />
              </span>
              <h3 className="serif-display text-2xl md:text-3xl">Experience</h3>
            </div>

            <div className="mt-8 space-y-10 border-l border-border pl-6">
              {PORTFOLIO.experience.map((e, i) => (
                <motion.div
                  key={e.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease }}
                  className="relative"
                >
                  <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-accent" />
                  <div className="tag">{e.range}</div>
                  <h4 className="mt-1 text-base font-semibold md:text-lg">{e.role}</h4>
                  <div className="text-sm text-muted-foreground">{e.company}</div>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card">
                <GraduationCap className="h-4 w-4 text-accent" />
              </span>
              <h3 className="serif-display text-2xl md:text-3xl">Education</h3>
            </div>

            <div className="mt-8 space-y-10 border-l border-border pl-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, ease }}
                className="relative"
              >
                <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-accent" />
                <div className="tag">{PORTFOLIO.education.range}</div>
                <h4 className="mt-1 text-base font-semibold md:text-lg">{PORTFOLIO.education.degree}</h4>
                <div className="text-sm text-muted-foreground">{PORTFOLIO.education.school}</div>
              </motion.div>

              {PORTFOLIO.awards.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: (i + 1) * 0.06, ease }}
                  className="relative"
                >
                  <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-accent" />
                  <div className="tag">AWARD</div>
                  <h4 className="mt-1 text-base font-semibold md:text-lg">{a.title}</h4>
                  <div className="text-sm text-muted-foreground">{a.source}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* CONTACT */}
      <section id="contact" className="mx-auto mt-20 max-w-6xl scroll-mt-28 md:mt-28">
        <div className="dashed-line mb-10 h-px" />
        <SectionLabel>CONTACT</SectionLabel>
        <h2 className="serif-display max-w-3xl text-4xl md:text-6xl">
          Let's build something <span className="italic text-accent">exceptional</span> together.
        </h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Whether it's a fresh brand identity, a campaign that needs creatives, or a video series that needs
          shaping - I'd love to hear what you're working on.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACT_LINKS.map((c) => {
            const Icon = ICONS[c.icon];
            const inner = (
              <>
                <Icon className="h-4 w-4 text-accent" />
                <div>
                  <div className="tag">{c.label}</div>
                  <div className="mt-1 text-sm font-medium break-all">{c.value}</div>
                </div>
              </>
            );
            return c.href ? (
              <a key={c.label} href={c.href} className="glass-card flex items-start gap-3 rounded-2xl p-5 transition-colors hover:text-accent">
                {inner}
              </a>
            ) : (
              <div key={c.label} className="glass-card flex items-start gap-3 rounded-2xl p-5">{inner}</div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PORTFOLIO.contact.email}`}
            className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
          >
            Hire me <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={resumePdf}
            download
            className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors hover:text-accent"
          >
            Download CV <Download className="h-4 w-4" />
          </a>
          <Link
            to="/contact"
            className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors hover:text-accent"
          >
            More ways to reach me
          </Link>
        </div>
      </section>
    </Frame>
  );
}
