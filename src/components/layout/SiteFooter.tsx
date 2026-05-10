import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl tracking-[0.08em] text-parchment">
            Astrid & Stone
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-fog">
            Private advisory for exceptional homes. Licensed partners in select
            global markets.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-parchment-muted">
          <Link href="/listings/" className="hover:text-gold-bright">
            Listings
          </Link>
          <Link href="/contact/" className="hover:text-gold-bright">
            Inquiries
          </Link>
          <a
            href="https://github.com/AstridBonoan/AS-RealEstate.io"
            className="hover:text-gold-bright"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-[11px] uppercase tracking-[0.28em] text-fog">
        © {new Date().getFullYear()} Astrid & Stone. All rights reserved.
      </div>
    </footer>
  );
}
