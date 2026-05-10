import type { Metadata } from "next";
import { AgentCard } from "@/components/agents/AgentCard";
import { agents } from "@/data/agents";

export const metadata: Metadata = {
  title: "Agents",
  description: "Principal advisors and private client partners.",
};

export default function AgentsPage() {
  return (
    <main className="flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
          The firm
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl text-parchment sm:text-5xl">
          Agents of record
        </h1>
        <p className="mt-4 max-w-2xl text-fog">
          Seasoned principals who combine market fluency with architectural
          literacy—representing you, not the transaction volume.
        </p>
        <div className="mt-14 flex flex-col gap-8">
          {agents.map((a, i) => (
            <AgentCard key={a.id} agent={a} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
