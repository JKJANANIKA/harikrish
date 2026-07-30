import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Frame } from "@/components/Frame";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Harikrishna" },
      { name: "description", content: "Get in touch with Harikrishna for graphic design and video editing projects." },
    ],
  }),
});

function Contact() {
  return (
    <Frame>
      <div className="max-w-6xl mx-auto">
        <div className="tag mb-4">[FILE 003 / SIGNAL]</div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="serif-display text-6xl md:text-[10vw] leading-[0.9] mb-12"
        >
          Let's <span className="italic text-accent">make</span><br />something.
        </motion.h1>

        <div className="space-y-6">
          <a href="mailto:siddarthsidhu352@gmail.com" className="group block border border-border p-6 hover:bg-secondary/40 transition-colors">
            <div className="tag mb-3 flex items-center gap-2"><Mail className="w-3 h-3" /> EMAIL</div>
            <div className="serif-display text-2xl md:text-4xl group-hover:italic transition-all flex items-center justify-between">
              siddarthsidhu352@gmail.com
              <ArrowUpRight className="w-6 h-6 shrink-0" />
            </div>
          </a>
          <a href="tel:+919677614330" className="group block border border-border p-6 hover:bg-secondary/40 transition-colors">
            <div className="tag mb-3 flex items-center gap-2"><Phone className="w-3 h-3" /> PHONE</div>
            <div className="serif-display text-2xl md:text-4xl group-hover:italic transition-all flex items-center justify-between">
              +91 96776 14330
              <ArrowUpRight className="w-6 h-6 shrink-0" />
            </div>
          </a>
          <div className="border border-border p-6">
            <div className="tag mb-3 flex items-center gap-2"><MapPin className="w-3 h-3" /> LOCATION</div>
            <div className="serif-display text-2xl md:text-4xl">Tiruppur, IN — 641602</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
