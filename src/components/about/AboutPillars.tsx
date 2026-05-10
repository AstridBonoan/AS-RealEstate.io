"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    title: "Discretion",
    body: "Quiet marketing, invitation-only viewings, and correspondence that respects your public profile.",
  },
  {
    title: "Design literacy",
    body: "We read plans like blueprints and light like a medium—pairing architecture with the right buyer.",
  },
  {
    title: "Global fluency",
    body: "Coordinated acquisitions across time zones with local counsel and tax-aware structuring.",
  },
];

export function AboutPillars() {
  return (
    <div className="mt-16 grid gap-10 md:grid-cols-3">
      {pillars.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="rounded-2xl border border-white/10 bg-ink-soft/40 p-7"
        >
          <h2 className="font-serif text-2xl text-gold-bright">{item.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-fog">{item.body}</p>
        </motion.div>
      ))}
    </div>
  );
}
