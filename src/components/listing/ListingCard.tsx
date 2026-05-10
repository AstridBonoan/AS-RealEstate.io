"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Property } from "@/data/properties";
import { formatPrice } from "@/data/properties";

type Props = {
  property: Property;
  index?: number;
};

export function ListingCard({ property, index = 0 }: Props) {
  const cover = property.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-soft/80 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.9)]"
    >
      <Link href={`/listings/${property.slug}/`} className="flex flex-1 flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={cover}
            alt=""
            fill
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80" />
          {property.featured ? (
            <span className="absolute left-4 top-4 rounded-full border border-gold/40 bg-ink/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-bright backdrop-blur-sm">
              Featured
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-parchment transition-colors group-hover:text-gold-bright sm:text-[1.65rem]">
                {property.title}
              </h2>
              <p className="mt-1 text-sm text-fog">{property.location}</p>
            </div>
            <p className="shrink-0 text-right font-serif text-lg text-gold sm:text-xl">
              {formatPrice(property.price)}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-parchment-muted">
            {property.tagline}
          </p>
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.18em] text-fog">
            <span>{property.beds} beds</span>
            <span>{property.baths} baths</span>
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
