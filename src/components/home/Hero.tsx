"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16 md:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px] sm:h-[640px] sm:w-[640px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-gold-dim/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] uppercase tracking-[0.35em] text-gold"
        >
          Private real estate advisory
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl font-serif text-[2.35rem] leading-[1.08] tracking-tight text-parchment sm:text-5xl md:text-6xl lg:text-[3.75rem]"
        >
          Residences of quiet distinction, curated without compromise.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-fog sm:text-lg"
        >
          From skyline penthouses to coastal compounds, we represent
          exceptional homes with discretion, architectural rigor, and a
          mobile-first experience worthy of the address.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Link
            href="/listings/"
            className="inline-flex items-center justify-center rounded-full bg-parchment px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ink transition hover:bg-gold-bright"
          >
            View listings
          </Link>
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-parchment-muted transition hover:border-gold/50 hover:text-gold-bright"
          >
            Request access
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
