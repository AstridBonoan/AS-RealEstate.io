"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

function formatMoney(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function MortgageCalculator() {
  const [price, setPrice] = useState(4_500_000);
  const [downPct, setDownPct] = useState(25);
  const [rate, setRate] = useState(6.25);
  const [years, setYears] = useState(30);

  const monthly = useMemo(() => {
    const principal = price * (1 - downPct / 100);
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) return principal / n;
    const pow = (1 + r) ** n;
    return (principal * r * pow) / (pow - 1);
  }, [price, downPct, rate, years]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-ink-soft/60 p-6 sm:p-10"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Financing
          </p>
          <h2 className="mt-2 font-serif text-3xl text-parchment sm:text-4xl">
            Mortgage estimator
          </h2>
          <p className="mt-2 max-w-md text-sm text-fog">
            Illustrative monthly principal & interest. Taxes, insurance, and
            HOA are excluded.
          </p>
        </div>
        <p className="font-serif text-3xl text-gold-bright sm:text-4xl">
          {formatMoney(monthly)}
          <span className="text-base text-fog"> / mo</span>
        </p>
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <label className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
            Purchase price
          </span>
          <input
            type="range"
            min={1_500_000}
            max={35_000_000}
            step={100_000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="accent-gold"
          />
          <span className="text-sm text-parchment">{formatMoney(price)}</span>
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
            Down payment ({downPct}%)
          </span>
          <input
            type="range"
            min={10}
            max={60}
            step={1}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="accent-gold"
          />
          <span className="text-sm text-parchment">
            {formatMoney(price * (downPct / 100))} down
          </span>
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
            Interest rate ({rate.toFixed(2)}%)
          </span>
          <input
            type="range"
            min={3}
            max={9.5}
            step={0.05}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="accent-gold"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-parchment-muted">
            Term ({years} years)
          </span>
          <input
            type="range"
            min={15}
            max={30}
            step={5}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="accent-gold"
          />
        </label>
      </div>
    </motion.section>
  );
}
