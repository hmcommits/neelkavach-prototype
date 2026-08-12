import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Leaf,
  X,
  ShieldCheck,
  Check,
  Minus,
  Plus,
  BadgeCheck,
  Waves,
  ArrowRight,
} from "lucide-react";
import { creditBatches, type CreditBatch } from "../data/mock";
import { Card, SectionKicker, Badge, GlowButton } from "../components/ui";

const ecoColor: Record<string, string> = {
  Mangrove: "#0891b2",
  Seagrass: "#059669",
  "Salt Marsh": "#b45309",
};

export default function Marketplace() {
  const [active, setActive] = useState<CreditBatch | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <SectionKicker>Credit Marketplace</SectionKicker>
      <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
        Every credit, traceable to a patch of coastline.
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist/78">
        Verified batches available for retirement, each backed by a public, auditable
        verification trail — not just a certificate PDF.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {creditBatches.map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Card className="flex h-full flex-col p-5" hover>
              <div className="flex items-center justify-between">
                <Badge tone="slate">
                  <Leaf size={11} style={{ color: ecoColor[b.ecosystem] }} /> {b.ecosystem}
                </Badge>
                <span className="font-mono text-[10px] text-mist/62">{b.vintage}</span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-slate-900">{b.project}</h3>
              <p className="mt-1 font-mono text-[10.5px] text-mist/62">{b.id}</p>

              <div className="mt-4 flex items-center gap-1.5 text-xs text-mist/75">
                <Waves size={12} className="text-cyan-glow" />
                {b.coBenefit}
              </div>

              <div className="mt-4 flex items-end justify-between border-t border-slate-900/[0.06] pt-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-mist/62">Available</p>
                  <p className="font-display text-lg font-semibold text-slate-900">{b.tonnesAvailable.toLocaleString()} <span className="text-xs text-mist/68">tCO₂e</span></p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-mist/62">Price</p>
                  <p className="font-display text-lg font-semibold text-slate-900">₹{b.pricePerTonne.toLocaleString("en-IN")}<span className="text-xs text-mist/68">/t</span></p>
                </div>
              </div>

              <button
                onClick={() => setActive(b)}
                className="mt-4 flex items-center justify-center gap-1.5 rounded-full border border-slate-900/12 py-2 text-xs font-semibold text-mist/85 transition-colors hover:border-cyan-glow/40 hover:text-slate-900"
              >
                View transparency certificate <ArrowRight size={12} />
              </button>
            </Card>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && <CertificateModal batch={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </div>
  );
}

function CertificateModal({ batch, onClose }: { batch: CreditBatch; onClose: () => void }) {
  const [qty, setQty] = useState(10);
  const [retired, setRetired] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.97 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto"
      >
        <Card strong className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <Badge tone="slate"><Leaf size={11} style={{ color: ecoColor[batch.ecosystem] }} /> {batch.ecosystem}</Badge>
              <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-900">{batch.project}</h3>
              <p className="font-mono text-[11px] text-mist/65">{batch.id} · vintage {batch.vintage}</p>
            </div>
            <button onClick={onClose} className="rounded-lg p-1.5 text-mist/68 hover:bg-slate-900/5 hover:text-slate-900">
              <X size={16} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {!retired ? (
              <motion.div key="detail" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="mt-5 space-y-1.5">
                  {[
                    "Species verified via CV classifier from field imagery",
                    "GPS + tide-signed capture, C2PA sealed",
                    "Satellite area reconciliation passed",
                    "Milestone credits — canopy maturity tranche",
                    "Verification hashes recorded on Hyperledger Fabric",
                    "Registry state anchored to Polygon",
                  ].map((t) => (
                    <div key={t} className="flex items-center gap-2 text-xs text-mist/78">
                      <Check size={13} className="shrink-0 text-emerald-glow" /> {t}
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-900/[0.06] bg-slate-900/[0.02] p-3.5 text-xs">
                  <div>
                    <p className="text-mist/65">Buffer pool withheld</p>
                    <p className="mt-0.5 font-semibold text-slate-900">{batch.buffer}%</p>
                  </div>
                  <div>
                    <p className="text-mist/65">Co-benefit</p>
                    <p className="mt-0.5 font-semibold text-slate-900">{batch.coBenefit}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-mist/75">Tonnes to retire</p>
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 5))}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/12 text-mist/82 hover:text-slate-900"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-mono text-lg text-slate-900">{qty}</span>
                    <button
                      onClick={() => setQty((q) => Math.min(batch.tonnesAvailable, q + 5))}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/12 text-mist/82 hover:text-slate-900"
                    >
                      <Plus size={14} />
                    </button>
                    <span className="ml-auto text-sm text-mist/75">
                      = <span className="font-semibold text-slate-900">₹{(qty * batch.pricePerTonne).toLocaleString("en-IN")}</span>
                    </span>
                  </div>
                </div>

                <GlowButton className="mt-6 w-full justify-center" onClick={() => setRetired(true)}>
                  Retire {qty} tCO₂e credits
                </GlowButton>
                <p className="mt-2 text-center text-[10.5px] text-mist/60">Prototype only — no transaction is executed</p>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 flex flex-col items-center py-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-glow/15 text-emerald-glow"
                >
                  <BadgeCheck size={30} />
                </motion.div>
                <h4 className="mt-4 font-display text-lg font-semibold text-slate-900">Retirement certificate issued</h4>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-mist/72">
                  {qty} tCO₂e from {batch.project} permanently retired. Recorded via <span className="text-slate-900">CreditIssuance</span> and anchored on-chain.
                </p>
                <div className="mt-4 w-full rounded-lg border border-slate-900/[0.08] bg-slate-900/[0.03] p-3 text-left font-mono text-[10px] text-cyan-glow/80">
                  cert: NK-RET-{batch.id.slice(-4)}-{qty}
                  <br />
                  tx: 0x9e12...f0a3 · anchored
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs text-mist/68">
                  <ShieldCheck size={13} /> Independently verifiable via the ledger explorer
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>
    </motion.div>
  );
}
