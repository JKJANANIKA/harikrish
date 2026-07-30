import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import hariAbout from "@/assets/hari_about.jpeg";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Harikrishna" },
      { name: "description", content: "About Harikrishna — graphic designer and video editor based in Tiruppur, India, with experience at Wepix Digital Media and Spictex." },
    ],
  }),
});

const EXPERIENCE = [
  {
    co: "Wepix Digital Media",
    role: "Graphic Designer / Video Editor",
    range: "2023 — 2026",
    bullets: [
      "Designed website banners, logos, and digital marketing creatives reinforcing brand identity across web and online campaigns.",
      "Created social media creatives and video content for multiple brands — optimizing for Instagram, Facebook, and other channels.",
      "Produced and edited promotional videos and ad creatives used across paid social and digital marketing initiatives.",
      "Collaborated with the marketing team on visual assets for social and Google Ads, contributing to brand awareness and engagement.",
    ],
  },
  {
    co: "Spictex",
    role: "Graphic Designer",
    range: "2021 — 2023",
    bullets: [
      "Conceptualized branding materials — logos, brochures, social assets — using Photoshop, Illustrator, and CorelDraw.",
      "Collaborated cross-functionally on client-focused designs, increasing customer acquisition by ~15%.",
      "Led presentations and design reviews aligning creative strategy with marketing and business goals.",
      "Applied user-centered principles and responsive layouts that supported company growth and retention.",
    ],
  },
];

const SKILLS_TECH = ["Photoshop", "Illustrator", "CorelDraw", "Premiere Pro", "CapCut", "Adobe XD", "Figma", "Canva"];
const SKILLS_SOFT = ["Collaboration", "Creativity", "Empathy", "Flexibility"];

function About() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 mb-10 items-start">
          <div className="md:col-span-5">
            <img
              src={hariAbout}
              alt="Harikrishna portrait"
              className="w-full h-auto object-cover border border-border"
            />
          </div>
          <div className="md:col-span-7">
            <div className="tag mb-4">[FILE 002 / PROFILE]</div>
            <h1 className="serif-display text-6xl md:text-8xl mb-8">
              About <span className="italic text-accent">me</span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl leading-relaxed font-sans"
            >
              Creative graphic designer and video editor with{" "}
              <em className="text-accent not-italic font-medium">5+ years</em> producing visual content for digital
              marketing and brand communication — fluent in Adobe Creative Suite, motion editing,
              and visual storytelling for fast-paced teams.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          <Field label="LOCATION" value="Tiruppur, IN — 641602" />
          <Field label="EMAIL" value="siddarthsidhu352@gmail.com" />
          <Field label="PHONE" value="+91 96776 14330" />
        </div>

        {/* Experience */}
        <section className="mb-24">
          <div className="dashed-line h-px mb-6" />
          <div className="grid md:grid-cols-12 gap-6 mb-10">
            <div className="md:col-span-4 tag">[EXPERIENCE]</div>
            <h2 className="md:col-span-8 serif-display text-4xl md:text-5xl">Work history</h2>
          </div>

          <div className="space-y-12">
            {EXPERIENCE.map((e, i) => (
              <motion.article
                key={e.co}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="grid md:grid-cols-12 gap-6 border-t border-border pt-8"
              >
                <div className="md:col-span-4">
                  <div className="serif-display text-3xl">{e.co}</div>
                  <div className="tag mt-2">{e.range}</div>
                  <div className="text-sm text-muted-foreground mt-1">{e.role}</div>
                </div>
                <ul className="md:col-span-8 space-y-3">
                  {e.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-sm md:text-base text-muted-foreground">
                      <span className="tag mt-1.5 shrink-0">0{j + 1}</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Skills + Education */}
        <section className="grid md:grid-cols-2 gap-12 mb-24">
          <div>
            <div className="tag mb-6">[SKILLS / TECHNICAL]</div>
            <div className="flex flex-wrap gap-2">
              {SKILLS_TECH.map((s) => (
                <span key={s} className="border border-border px-3 py-1.5 text-sm hover:border-foreground transition-colors">
                  {s}
                </span>
              ))}
            </div>
            <div className="tag mb-4 mt-10">[SKILLS / SOFT]</div>
            <div className="flex flex-wrap gap-2">
              {SKILLS_SOFT.map((s) => (
                <span key={s} className="serif-display italic text-2xl mr-4">{s}.</span>
              ))}
            </div>
          </div>

          <div>
            <div className="tag mb-6">[EDUCATION]</div>
            <div className="border-t border-border pt-6">
              <div className="serif-display text-2xl">Dr. N.G.P. Arts and Science College</div>
              <div className="text-muted-foreground mt-1">B.Com — Banking and Insurance</div>
              <div className="tag mt-2">2016 — 2019</div>
            </div>

            <div className="tag mb-6 mt-12">[AWARDS]</div>
            <div className="border-t border-border pt-6 space-y-4">
              <div>
                <div className="serif-display text-xl">Employee of the Year</div>
                <div className="tag mt-1">WEPIX DIGITAL MEDIA</div>
              </div>
              <div>
                <div className="serif-display text-xl">Best Graphic Designer & Video Editor</div>
                <div className="tag mt-1">WEPIX DIGITAL MEDIA</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Frame>
  );
}

function Field({ label, value, dot }: { label: string; value: string; dot?: boolean }) {
  return (
    <div className="border-t border-border pt-3">
      <div className="tag mb-1 flex items-center gap-2">
        {dot && <span className="w-1.5 h-1.5 rounded-full bg-signal pulse-dot" />}
        {label}
      </div>
      <div className="text-sm">{value}</div>
    </div>
  );
}
