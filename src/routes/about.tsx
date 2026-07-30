import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { PORTFOLIO } from "@/lib/portfolio.config";
import hariAbout from "@/assets/hari_about.jpeg";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: `About — ${PORTFOLIO.name.full}` },
      { name: "description", content: `About ${PORTFOLIO.name.full} — ${PORTFOLIO.role.short.toLowerCase()} based in ${PORTFOLIO.location.city}, ${PORTFOLIO.location.country}, with experience at ${PORTFOLIO.experience[0]?.company ?? ""}.` },
    ],
  }),
});

const EXPERIENCE = PORTFOLIO.experience.map((e) => ({
  co: e.company,
  role: e.role,
  range: e.range,
  bullets: e.bullets,
}));

const SKILLS_TECH = PORTFOLIO.skills.technical;
const SKILLS_SOFT = PORTFOLIO.skills.soft;

function About() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 mb-10 items-start">
          <div className="md:col-span-5">
            <img
              src={hariAbout}
              alt={PORTFOLIO.about.imageAlt}
              className="w-full h-auto object-cover border border-border"
            />
          </div>
          <div className="md:col-span-7">
            <div className="tag mb-4">[FILE 002 / PROFILE]</div>
            <h1 className="serif-display text-6xl md:text-8xl mb-8">
              {PORTFOLIO.about.headline.split(" ")[0]} <span className="italic text-accent">{PORTFOLIO.about.headline.split(" ").slice(1).join(" ")}</span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl leading-relaxed font-sans"
            >
              {PORTFOLIO.about.bio.replace("{years}", PORTFOLIO.about.years).split(" ").map((word, i) =>
                word === PORTFOLIO.about.years ? (
                  <em key={i} className="text-accent not-italic font-medium">{word} </em>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          <Field label="LOCATION" value={PORTFOLIO.location.full} />
          <Field label="EMAIL" value={PORTFOLIO.contact.email} />
          <Field label="PHONE" value={PORTFOLIO.contact.phone} />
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
