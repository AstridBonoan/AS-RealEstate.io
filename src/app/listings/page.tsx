import type { Metadata } from "next";
import { ListingCard } from "@/components/listing/ListingCard";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Listings",
  description: "Signature estates, penthouses, and coastal compounds.",
};

export default function ListingsPage() {
  return (
    <main className="flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
          Inventory
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl text-parchment sm:text-5xl">
          Current offerings
        </h1>
        <p className="mt-4 max-w-2xl text-fog">
          Each residence is presented with photography, provenance, and market
          context. Select a property to explore the full gallery.
        </p>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {properties.map((p, i) => (
            <ListingCard key={p.slug} property={p} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
