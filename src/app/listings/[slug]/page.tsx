import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageGallery } from "@/components/property/ImageGallery";
import {
  formatPrice,
  getBySlug,
  properties,
} from "@/data/properties";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.tagline,
  };
}

export default async function ListingDetailPage({ params }: Props) {
  const { slug } = await params;
  const p = getBySlug(slug);
  if (!p) notFound();

  return (
    <main className="flex-1 px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/listings/"
          className="text-xs uppercase tracking-[0.22em] text-fog transition hover:text-gold-bright"
        >
          ← Back to listings
        </Link>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-4xl text-parchment sm:text-5xl">
              {p.title}
            </h1>
            <p className="mt-2 text-fog">{p.location}</p>
          </div>
          <p className="font-serif text-2xl text-gold sm:text-3xl">
            {formatPrice(p.price)}
          </p>
        </div>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-parchment-muted">
          {p.tagline}
        </p>
        <div className="mt-10 flex flex-wrap gap-6 border-y border-white/10 py-6 text-xs uppercase tracking-[0.18em] text-fog">
          <span>{p.beds} bedrooms</span>
          <span>{p.baths} bathrooms</span>
          <span>{p.sqft.toLocaleString()} interior sqft</span>
        </div>
        <div className="mt-12">
          <ImageGallery images={p.images} title={p.title} />
        </div>
        <div className="mt-14 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center rounded-full bg-parchment px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ink transition hover:bg-gold-bright"
          >
            Request a viewing
          </Link>
          <Link
            href="/agents/"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-parchment-muted transition hover:border-gold/50 hover:text-gold-bright"
          >
            Meet our partners
          </Link>
        </div>
      </div>
    </main>
  );
}
