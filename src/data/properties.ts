export type Property = {
  slug: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  tagline: string;
  featured: boolean;
  images: string[];
};

export const properties: Property[] = [
  {
    slug: "skyline-penthouse",
    title: "Skyline Penthouse",
    location: "Manhattan, New York",
    price: 18500000,
    beds: 4,
    baths: 4.5,
    sqft: 6200,
    tagline: "Full-floor glass residence above the park.",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "pacific-villa",
    title: "Pacific Villa",
    location: "Malibu, California",
    price: 24750000,
    beds: 6,
    baths: 7,
    sqft: 9800,
    tagline: "Oceanfront architecture with infinity horizon.",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "marble-row-house",
    title: "Marble Row Townhouse",
    location: "London, United Kingdom",
    price: 12950000,
    beds: 5,
    baths: 5.5,
    sqft: 7200,
    tagline: "Heritage façade, contemporary gallery interiors.",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "alpine-lodge",
    title: "Alpine Lodge",
    location: "Aspen, Colorado",
    price: 8950000,
    beds: 5,
    baths: 6,
    sqft: 8100,
    tagline: "Timber, stone, and panoramic alpine light.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "desert-compound",
    title: "Desert Compound",
    location: "Scottsdale, Arizona",
    price: 11200000,
    beds: 6,
    baths: 6.5,
    sqft: 10500,
    tagline: "Courtyard living framed by sculptural light.",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1600&q=80",
    ],
  },
];

export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function getFeatured() {
  return properties.filter((p) => p.featured);
}

export function getBySlug(slug: string) {
  return properties.find((p) => p.slug === slug);
}
