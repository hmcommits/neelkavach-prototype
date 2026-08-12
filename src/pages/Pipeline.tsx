import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardCheck,
  Camera,
  ScanSearch,
  Radar,
  Coins,
  Blocks,
  Check,
  AlertTriangle,
  Plane,
  Users,
  ArrowRight,
  Sprout,
  TreeDeciduous,
} from "lucide-react";
import { Link } from "react-router-dom";
import { pipelineSteps } from "../data/mock";
import { Card, SectionKicker, Badge, ProgressBar } from "../components/ui";

const stepIcons = [ClipboardCheck, Camera, ScanSearch, Radar, Coins, Blocks];

export default function Pipeline() {
  const [active, setActive] = useState(0);
  const step = pipelineSteps[active];
  const Icon = stepIcons[active];

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <SectionKicker>Verification Pipeline</SectionKicker>
      <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
        Independently verified <span className="text-mist/68">before</span> it's ever recorded.
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist/78">
        Six stages turn a field claim into a trustworthy credit. Blockchain sits at the end, as
        the tamper-proof layer — not the verification itself.
      </p>

      {/* Stepper */}
      <div className="mt-10 overflow-x-auto pb-2">
        <div className="flex min-w-[720px] items-center">
          {pipelineSteps.map((s, i) => (
            <div key={s.key} className="flex flex-1 items-center last:flex-none">
              <button onClick={() => setActive(i)} className="group flex flex-col items-center gap-2.5">
                <div
                  className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all ${
                    i === active
                      ? "border-cyan-glow bg-cyan-glow/15 text-cyan-glow shadow-[0_0_0_6px_rgba(34,211,238,0.08)]"
                      : i < active
                        ? "border-teal-glow/60 bg-teal-glow/10 text-teal-glow"
                        : "border-slate-900/12 text-mist/62 group-hover:border-slate-900/25"
                  }`}
                >
                  {i < active ? <Check size={16} /> : i + 1}
                </div>
                <span
                  className={`max-w-[110px] text-center text-[11px] font-medium leading-tight transition-colors ${
                    i === active ? "text-slate-900" : "text-mist/68 group-hover:text-mist"
                  }`}
                >
                  {s.title}
                </span>
              </button>
              {i < pipelineSteps.length - 1 && (
                <div className="mx-1 h-[2px] flex-1 bg-slate-900/[0.08]">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-glow to-cyan-glow"
                    initial={false}
                    animate={{ width: i < active ? "100%" : "0%" }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <Card strong className="h-full p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-glow/20 to-teal-glow/5 text-cyan-glow">
                <Icon size={20} />
              </div>
              <p className="mt-4 font-mono text-[11px] text-cyan-glow/70">STEP 0{active + 1} / 0{pipelineSteps.length}</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900">{step.title}</h2>
              <p className="mt-1 text-sm font-medium text-mist/72">{step.subtitle}</p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-mist/82">{step.detail}</p>

              <div className="mt-6 flex gap-2">
                <button
                  disabled={active === 0}
                  onClick={() => setActive((a) => Math.max(0, a - 1))}
                  className="rounded-full border border-slate-900/10 px-4 py-2 text-xs font-medium text-mist/75 hover:text-slate-900 disabled:opacity-30"
                >
                  Back
                </button>
                <button
                  disabled={active === pipelineSteps.length - 1}
                  onClick={() => setActive((a) => Math.min(pipelineSteps.length - 1, a + 1))}
                  className="flex items-center gap-1 rounded-full bg-gradient-to-r from-teal-glow to-cyan-glow px-4 py-2 text-xs font-semibold text-[#03191c] disabled:opacity-30"
                >
                  Next step <ArrowRight size={13} />
                </button>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={step.key + "-visual"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <StepVisual stepKey={step.key} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function StepVisual({ stepKey }: { stepKey: string }) {
  switch (stepKey) {
    case "register":
      return (
        <Card className="h-full p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">Species-Region Advisory</p>
          <div className="mt-4 space-y-3">
            <div className="flex items-start gap-3 rounded-xl border border-emerald-glow/25 bg-emerald-glow/5 p-3.5">
              <Check size={16} className="mt-0.5 shrink-0 text-emerald-glow" />
              <div>
                <p className="text-sm font-medium text-slate-900">Avicennia marina — Kollam, Kerala</p>
                <p className="mt-0.5 text-xs text-mist/72">Matches regional salinity/tidal-inundation profile. Proceed.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-sand/25 bg-sand/5 p-3.5">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-sand" />
              <div>
                <p className="text-sm font-medium text-slate-900">Rhizophora apiculata — Kachchh, Gujarat</p>
                <p className="mt-0.5 text-xs text-mist/72">
                  Unlikely to survive this salinity range. Suggested alternative: <span className="text-slate-900">Avicennia marina</span>.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-slate-900/[0.06] bg-slate-900/[0.02] p-3.5 text-xs text-mist/72">
            Mandatory baseline "before" imagery (satellite/drone) required before registration
            completes — closes the "already-planted" additionality loophole.
          </div>
        </Card>
      );
    case "capture":
      return (
        <Card className="h-full p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">Capture Integrity Checks</p>
          <div className="mt-4 space-y-2.5">
            {[
              "In-app camera only — no gallery uploads",
              "GPS via FusedLocationProviderClient, mock-provider flagged",
              "WiFi/cell cross-check against reported coordinate",
              "Hashed immediately at capture (C2PA signed)",
              "Tide level tagged from offline INCOIS table",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2.5 rounded-lg bg-slate-900/[0.02] px-3 py-2.5 text-xs text-mist/82">
                <Check size={13} className="shrink-0 text-cyan-glow" /> {t}
              </div>
            ))}
          </div>
          <Link to="/field-app" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-glow hover:text-slate-900">
            Try the capture flow <ArrowRight size={13} />
          </Link>
        </Card>
      );
    case "ai":
      return (
        <Card className="h-full p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">AI Verification Readout</p>
          <div className="mt-4 space-y-4">
            <MetricBar label="Species match confidence" value={96} />
            <MetricBar label="Density plausibility" value={88} />
            <MetricBar label="Forgery scan (inverse risk)" value={99} />
            <div>
              <div className="flex justify-between text-xs text-mist/75">
                <span>Area reconciliation</span>
                <span className="font-mono text-slate-900">14.4 ha verified / 20 ha claimed</span>
              </div>
              <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-slate-900/[0.06]">
                <div className="h-full bg-gradient-to-r from-cyan-glow to-teal-glow" style={{ width: "72%" }} />
                <div className="h-full bg-coral/30" style={{ width: "28%" }} />
              </div>
              <p className="mt-1.5 text-[11px] text-mist/65">System only ever pays for what satellite imagery independently confirms.</p>
            </div>
          </div>
        </Card>
      );
    case "escalate":
      return (
        <Card className="h-full p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">Escalation Routing</p>
          <div className="mt-5 flex flex-col items-center gap-3">
            <Badge tone="rose"><AlertTriangle size={11} /> Claim flagged</Badge>
            <div className="h-6 w-px bg-slate-900/15" />
            <div className="grid w-full grid-cols-2 gap-3">
              <div className="rounded-xl border border-violet-500/25 bg-violet-500/5 p-4 text-center">
                <Plane size={18} className="mx-auto text-violet-600" />
                <p className="mt-2 text-xs font-semibold text-slate-900">Drone Dispatch</p>
                <p className="mt-1 text-[10.5px] leading-snug text-mist/72">Centimeter-res flyover. DGCA BVLOS corridors: Ladakh, Telangana, Andhra Pradesh coastal.</p>
              </div>
              <div className="rounded-xl border border-cyan-glow/25 bg-cyan-glow/5 p-4 text-center">
                <Users size={18} className="mx-auto text-cyan-glow" />
                <p className="mt-2 text-xs font-semibold text-slate-900">3 Fisherman Verifiers</p>
                <p className="mt-1 text-[10.5px] leading-snug text-mist/72">Randomly assigned, cross-village, blind to each other's findings.</p>
              </div>
            </div>
            <div className="h-6 w-px bg-slate-900/15" />
            <Badge tone="emerald"><Check size={11} /> Consensus recorded on-chain</Badge>
          </div>
        </Card>
      );
    case "credit":
      return (
        <Card className="h-full p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">Milestone Tranches</p>
          <div className="mt-5 space-y-5">
            <MilestoneRow icon={Sprout} label="Planting confirmed" tranche="15% tranche" value={15} tone="cyan" />
            <MilestoneRow icon={TreeDeciduous} label="Survival milestone (~40cm)" tranche="35% tranche" value={50} tone="emerald" />
            <MilestoneRow icon={Coins} label="Canopy maturity" tranche="Remaining 50%" value={100} tone="amber" />
          </div>
          <p className="mt-5 text-[11px] leading-relaxed text-mist/65">
            Mirrors Verra VM0033 / IPCC Tier 1-2 defaults: rewards survival, not just planting.
          </p>
        </Card>
      );
    case "chain":
      return (
        <Card className="h-full p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">What Gets Chained</p>
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-2">
            {["Registry", "VerifyLog", "Issuance", "BufferPool"].map((b, i, arr) => (
              <div key={b} className="flex items-center gap-1.5">
                <div className="flex h-16 w-20 shrink-0 flex-col justify-center rounded-lg border border-cyan-glow/25 bg-cyan-glow/5 px-2 text-center">
                  <p className="font-mono text-[9px] text-cyan-glow/70">#{184210 + i}</p>
                  <p className="text-[10px] font-semibold text-slate-900">{b}</p>
                </div>
                {i < arr.length - 1 && <ArrowRight size={12} className="shrink-0 text-mist/58" />}
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 text-xs text-mist/75">
            <p><span className="text-slate-900">On-chain:</span> evidence hashes, verification results, credit issuance, reputation updates.</p>
            <p><span className="text-slate-900">Off-chain (IPFS):</span> raw photo/drone/satellite files — too large to store on-chain.</p>
          </div>
          <Link to="/ledger" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-glow hover:text-slate-900">
            Open the ledger explorer <ArrowRight size={13} />
          </Link>
        </Card>
      );
    default:
      return null;
  }
}

function MetricBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-mist/75">
        <span>{label}</span>
        <span className="font-mono text-slate-900">{value}%</span>
      </div>
      <div className="mt-1.5">
        <ProgressBar value={value} />
      </div>
    </div>
  );
}

function MilestoneRow({
  icon: Icon,
  label,
  tranche,
  value,
  tone,
}: {
  icon: typeof Sprout;
  label: string;
  tranche: string;
  value: number;
  tone: "cyan" | "emerald" | "amber";
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900/[0.04] text-mist/82">
        <Icon size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-slate-900">{label}</p>
          <span className="text-[11px] text-mist/68">{tranche}</span>
        </div>
        <div className="mt-1.5">
          <ProgressBar value={value} tone={tone} />
        </div>
      </div>
    </div>
  );
}
