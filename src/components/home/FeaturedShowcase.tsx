"use client";

import { motion } from "framer-motion";
import { ImageGallery } from "@/components/property/ImageGallery";
import { getFeatured } from "@/data/properties";
import Link from "next/link";

export function FeaturedShowcase() {
  const [primary] = getFeatured();

  if (!primary) return null;

  return (
    <section className="border-y border-white/10 bg-ink-soft/30 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[11px] uppercase tracking-[0.28em] text-gold"
          >
            Featured residence
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-4 font-serif text-3xl text-parchment sm:text-4xl"
          >
            {primary.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-3 text-fog"
          >
            {primary.location} · {primary.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-8"
          >
            <Link
              href={`/listings/${primary.slug}/`}
              className="text-xs uppercase tracking-[0.24em] text-gold-bright underline-offset-8 transition hover:underline"
            >
              Open property dossier
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          <ImageGallery images={primary.images} title={primary.title} />
        </motion.div>
      </div>
    </section>
  );
}
