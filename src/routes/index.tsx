import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/lib/portfolio.config";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  return (
    <Frame>
      <section className="relative max-w-6xl mx-auto pt-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="tag flex items-center gap-3 mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot" />
          {PORTFOLIO.hero.tagline}
        </motion.div>

        {/* HERO */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="px-2 md:px-6"
          >
            <h1 className="serif-display italic text-[14vw] md:text-[10vw] leading-[0.9]">
              {PORTFOLIO.name.first}
            </h1>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="serif-display text-[22vw] md:text-[16vw] leading-[0.85] tracking-tight text-center select-none"
          >
            {PORTFOLIO.name.last.slice(0, -1).toUpperCase()}
            <span className="italic text-accent">{PORTFOLIO.name.last.slice(-1).toUpperCase()}</span>
          </motion.h2>
        </div>

        {/* Footer row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-5">
            <div className="tag mb-2">[ROLE]</div>
            <p className="text-lg md:text-xl leading-snug">
              {PORTFOLIO.role.title}<br />
              <span className="text-muted-foreground">{PORTFOLIO.role.subtitle}</span>
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="tag mb-2">[INTRO]</div>
            <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
              {PORTFOLIO.hero.intro}
            </p>
          </div>
          <div className="md:col-span-2">
            <Link
              to="/works"
              className="group flex items-center justify-between border border-border hover:bg-foreground hover:text-background transition-all p-4"
            >
              <span className="tag bracket group-hover:text-current">WORKS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="tag mt-10"
        >
          {PORTFOLIO.hero.disciplines}
        </motion.div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-8 md:mt-24 max-w-6xl mx-auto"
      >
        <div className="dashed-line h-px mb-6" />
        <div className="grid grid-cols-4 gap-4 md:gap-8">
          {PORTFOLIO.hero.stats.map(([n, l]) => (
            <div key={l}>
              <div className="serif-display text-3xl md:text-5xl">{n}</div>
              <div className="tag mt-2 text-xs md:text-sm">{l}</div>
            </div>
          ))}
        </div>
      </motion.section>
    </Frame>
  );
}
