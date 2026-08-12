import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link2, ShieldCheck, Clock, User, ExternalLink, Layers } from "lucide-react";
import { contractRegistry, ledgerBlocks } from "../data/mock";
import { Card, SectionKicker, Badge } from "../components/ui";

export default function Ledger() {
  const [filter, setFilter] = useState<string | null>(null);

  const blocks = useMemo(
    () => (filter ? ledgerBlocks.filter((b) => b.contract === filter) : ledgerBlocks),
    [filter]
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <SectionKicker>Blockchain Layer</SectionKicker>
      <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
        The final layer, not a shortcut.
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist/78">
        A permissioned Hyperledger Fabric registry run by an NCCR / state coastal-department /
        independent-auditor consortium, with periodic hash summaries anchored to Polygon for
        public, buyer-facing transparency.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Card className="flex items-center gap-2.5 px-4 py-2.5">
          <Layers size={14} className="text-cyan-glow" />
          <span className="text-xs text-mist/82">4 validator nodes · Hyperledger Fabric</span>
        </Card>
        <Card className="flex items-center gap-2.5 px-4 py-2.5">
          <Link2 size={14} className="text-teal-glow" />
          <span className="text-xs text-mist/82">Public anchor · Polygon, every 6 hrs</span>
        </Card>
        <Card className="flex items-center gap-2.5 px-4 py-2.5">
          <ShieldCheck size={14} className="text-emerald-glow" />
          <span className="text-xs text-mist/82">Off-chain evidence · IPFS</span>
        </Card>
      </div>

      {/* Contracts */}
      <p className="mt-10 text-xs font-semibold uppercase tracking-wider text-mist/65">Smart Contracts</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {contractRegistry.map((c) => (
          <button key={c.name} onClick={() => setFilter(filter === c.name ? null : c.name)} className="text-left">
            <Card
              className={`h-full p-5 transition-all ${filter === c.name ? "border-cyan-glow/40 shadow-[0_0_0_1px_rgba(8,145,178,0.3)]" : ""}`}
              hover
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] font-semibold" style={{ color: c.color }}>
                  {c.name}
                </span>
                <span className="font-mono text-[10px] text-mist/62">{c.txCount.toLocaleString()} tx</span>
              </div>
              <p className="mt-2.5 text-[12px] leading-relaxed text-mist/75">{c.desc}</p>
            </Card>
          </button>
        ))}
      </div>

      {/* Block explorer */}
      <div className="mt-10 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">
          Recent Blocks {filter && <span className="text-cyan-glow">· {filter}</span>}
        </p>
        {filter && (
          <button onClick={() => setFilter(null)} className="text-[11px] text-mist/68 hover:text-slate-900">
            Clear filter
          </button>
        )}
      </div>

      <div className="relative mt-4 space-y-3">
        <div className="absolute bottom-4 left-[27px] top-4 w-px bg-gradient-to-b from-cyan-glow/40 via-slate-900/10 to-transparent" />
        {blocks.map((b, i) => (
          <motion.div
            key={b.hash}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="relative flex gap-4 pl-0"
          >
            <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-900/[0.03] font-mono text-[10px] text-cyan-glow/80">
              <Link2 size={16} className="text-cyan-glow/70" />
            </div>
            <Card className="flex-1 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-900">#{b.height.toLocaleString()}</span>
                  <ContractBadge name={b.contract} />
                </div>
                {b.anchored ? (
                  <Badge tone="emerald"><ShieldCheck size={10} /> Anchored to Polygon</Badge>
                ) : (
                  <Badge tone="amber"><Clock size={10} /> Pending anchor</Badge>
                )}
              </div>
              <p className="mt-2.5 text-[13px] leading-relaxed text-mist/85">{b.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] text-mist/62">
                <span className="flex items-center gap-1"><Clock size={10} /> {b.timestamp}</span>
                <span className="flex items-center gap-1"><User size={10} /> {b.proposer}</span>
                <span className="font-mono">hash {b.hash}</span>
                <span className="font-mono">prev {b.prevHash}</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="mt-8 flex flex-wrap items-center justify-between gap-4 p-6" strong>
        <div>
          <p className="text-sm font-semibold text-slate-900">Independently verify the registry state</p>
          <p className="mt-1 text-xs text-mist/72">
            Public anchor transactions are viewable on any Polygon block explorer — auditors don't
            need consortium access to confirm the registry hasn't been altered.
          </p>
        </div>
        <span className="flex shrink-0 cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-900/12 px-4 py-2 text-xs font-medium text-mist/68">
          View on Polygonscan <ExternalLink size={12} />
        </span>
      </Card>
    </div>
  );
}

function ContractBadge({ name }: { name: string }) {
  const c = contractRegistry.find((x) => x.name === name);
  return (
    <span
      className="rounded-full border px-2 py-0.5 font-mono text-[10px]"
      style={{ borderColor: `${c?.color}40`, color: c?.color, backgroundColor: `${c?.color}12` }}
    >
      {name}
    </span>
  );
}
