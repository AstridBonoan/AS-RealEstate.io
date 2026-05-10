"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function InquiryForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
          Name
        </span>
        <input
          required
          name="name"
          className="rounded-xl border border-white/15 bg-ink/40 px-4 py-3 text-sm text-parchment outline-none ring-gold/30 transition-[border,box-shadow] placeholder:text-fog focus:border-gold/50 focus:ring-2"
          placeholder="Your name"
        />
      </label>
      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
          Email
        </span>
        <input
          required
          type="email"
          name="email"
          className="rounded-xl border border-white/15 bg-ink/40 px-4 py-3 text-sm text-parchment outline-none ring-gold/30 transition-[border,box-shadow] placeholder:text-fog focus:border-gold/50 focus:ring-2"
          placeholder="you@domain.com"
        />
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
          Interest
        </span>
        <select
          name="interest"
          className="rounded-xl border border-white/15 bg-ink/40 px-4 py-3 text-sm text-parchment outline-none ring-gold/30 focus:border-gold/50 focus:ring-2"
          defaultValue="viewing"
        >
          <option value="viewing">Schedule a private viewing</option>
          <option value="buy">Acquire a residence</option>
          <option value="sell">Represent my property</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
          Message
        </span>
        <textarea
          name="message"
          rows={4}
          className="resize-y rounded-xl border border-white/15 bg-ink/40 px-4 py-3 text-sm text-parchment outline-none ring-gold/30 transition-[border,box-shadow] placeholder:text-fog focus:border-gold/50 focus:ring-2"
          placeholder="Share timing, locations, or discretion requirements."
        />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-gradient-to-r from-gold-dim/30 to-gold/20 px-8 py-3.5 text-xs uppercase tracking-[0.28em] text-parchment transition hover:border-gold hover:from-gold/25 hover:to-gold-bright/25 sm:w-auto"
        >
          <span className="relative z-10">Send inquiry</span>
          <span className="absolute inset-0 translate-y-full bg-gold/15 transition duration-500 group-hover:translate-y-0" />
        </button>
        {sent ? (
          <p className="mt-4 text-sm text-gold-bright">
            Thank you. A partner will respond within one business day.
          </p>
        ) : null}
      </div>
    </motion.form>
  );
}
