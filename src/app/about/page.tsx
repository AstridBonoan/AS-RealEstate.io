import type { Metadata } from "next";
import { AboutPillars } from "@/components/about/AboutPillars";

export const metadata: Metadata = {
  title: "About",
  description: "Our philosophy, process, and standards of representation.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
          Philosophy
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl text-parchment sm:text-5xl">
          A standard measured in permanence
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-parchment-muted">
          Astrid & Stone advises a small circle of clients acquiring and
          divesting significant homes. We privilege craft over volume, and
          relationships over listings.
        </p>
        <AboutPillars />
      </div>
    </main>
  );
}
