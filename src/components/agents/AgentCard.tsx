"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Agent } from "@/data/agents";

type Props = {
  agent: Agent;
  index?: number;
};

export function AgentCard({ agent, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-soft/50 sm:flex-row"
    >
      <div className="relative aspect-[4/5] w-full sm:aspect-auto sm:w-[220px] sm:shrink-0 md:w-[260px]">
        <Image
          src={agent.image}
          alt={agent.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 260px"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent sm:bg-gradient-to-r" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-4 p-7 sm:p-8">
        <div>
          <h2 className="font-serif text-2xl text-parchment md:text-3xl">
            {agent.name}
          </h2>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-gold">
            {agent.role}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-parchment-muted">{agent.bio}</p>
        <div className="flex flex-wrap gap-2">
          {agent.markets.map((m) => (
            <span
              key={m}
              className="rounded-full border border-white/10 bg-ink/40 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-fog"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
