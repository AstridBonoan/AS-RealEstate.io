import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Private inquiries and viewing requests.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Contact
          </p>
          <h1 className="mt-3 font-serif text-4xl text-parchment sm:text-5xl">
            Begin quietly
          </h1>
          <p className="mt-5 max-w-md text-fog">
            Share your objectives in confidence. We respond personally—never
            with automated funnels.
          </p>
          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
                New York
              </dt>
              <dd className="mt-1 text-parchment">+1 (212) 555-0148</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
                Los Angeles
              </dt>
              <dd className="mt-1 text-parchment">+1 (310) 555-0193</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
                Concierge
              </dt>
              <dd className="mt-1 text-parchment">concierge@astridstone.estate</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink-soft/40 p-6 sm:p-8">
          <InquiryForm />
        </div>
      </div>
    </main>
  );
}
