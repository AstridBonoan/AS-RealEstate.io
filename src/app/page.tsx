import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { FeaturedShowcase } from "@/components/home/FeaturedShowcase";
import { ListingCard } from "@/components/listing/ListingCard";
import { MortgageCalculator } from "@/components/mortgage/MortgageCalculator";
import { getFeatured } from "@/data/properties";

export default function HomePage() {
  const featured = getFeatured();

  return (
    <>
      <Hero />
      <section className="px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
                Curated portfolio
              </p>
              <h2 className="mt-3 font-serif text-3xl text-parchment sm:text-4xl">
                Featured luxury properties
              </h2>
            </div>
            <Link
              href="/listings/"
              className="shrink-0 text-xs uppercase tracking-[0.22em] text-parchment-muted transition hover:text-gold-bright"
            >
              All listings →
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ListingCard key={p.slug} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <FeaturedShowcase />

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <MortgageCalculator />
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-gradient-to-br from-ink-soft/80 to-ink/80 p-8 sm:p-12">
          <h2 className="max-w-xl font-serif text-3xl text-parchment sm:text-4xl">
            A private introduction, on your schedule.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-fog">
            Share your objectives. We assemble off-market opportunities,
            architectural context, and a viewing path designed around your time.
          </p>
          <Link
            href="/contact/"
            className="mt-8 inline-flex rounded-full border border-gold/40 px-7 py-3 text-xs uppercase tracking-[0.24em] text-gold-bright transition hover:border-gold hover:bg-gold/10"
          >
            Begin a conversation
          </Link>
        </div>
      </section>
    </>
  );
}
