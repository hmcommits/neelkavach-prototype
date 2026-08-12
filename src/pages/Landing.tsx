import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Satellite,
  Sparkles,
  Link2,
  ArrowRight,
  Camera,
  ScanSearch,
  Radar,
  Layers3,
} from "lucide-react";
import { heroStats, pipelineSteps } from "../data/mock";
import { Card, SectionKicker, GlowButton, Badge } from "../components/ui";
import { ShieldMark } from "../components/Logo";
import CoastlineBackdrop from "../components/CoastlineBackdrop";

const features = [
  {
    icon: Camera,
    title: "Tamper-Resistant Capture",
    desc: "In-app-only camera, GPS/WiFi cross-checked, tide-signed, and hashed the instant a photo is taken — offline-capable across remote coastlines.",
  },
  {
    icon: ScanSearch,
    title: "Layered AI Verification",
    desc: "Species classifiers, density plausibility, copy-move forgery detection, and satellite area reconciliation — before anything is ever recorded.",
  },
  {
    icon: Radar,
    title: "Drone & Community Escalation",
    desc: "Flagged claims trigger automatic drone flyovers or route to three independent, cross-village fisherman verifiers with tracked reputations.",
  },
  {
    icon: Link2,
    title: "Blockchain as the Final Layer",
    desc: "A permissioned Hyperledger chain proves the verification pipeline ran — with public anchors for buyer-facing, auditable transparency.",
  },
];

export default function Landing() {
  return (
    <div className="relative overflow-hidden">
      <CoastlineBackdrop />

      {/* Hero */}
      <section className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col items-center justify-center px-6 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionKicker>NCCR · Ministry of Earth Sciences · SIH 2026 · PSID 25038</SectionKicker>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mt-8"
        >
          <div className="absolute inset-0 -z-10 blur-3xl">
            <div className="mx-auto h-32 w-32 rounded-full bg-cyan-glow/30" />
          </div>
          <ShieldMark size={76} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-7 max-w-3xl font-display text-5xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl"
        >
          A shield for the coastline.
          <br />
          A <span className="text-gradient">shield against fraud.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-mist/88 sm:text-lg"
        >
          NeelKavach is a living, satellite-linked registry for India's mangrove, seagrass, and
          salt-marsh restoration — where every claim passes independent cryptographic, biological,
          and human verification <span className="text-slate-900">before</span> a blockchain ever
          records it as true.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/registry">
            <GlowButton>
              <span className="flex items-center gap-2">
                Explore the Coastal Registry <ArrowRight size={16} />
              </span>
            </GlowButton>
          </Link>
          <Link to="/pipeline">
            <GlowButton variant="ghost">See the Verification Pipeline</GlowButton>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-16 grid w-full grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {heroStats.map((s) => (
            <Card key={s.label} className="px-4 py-5">
              <p className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
                {s.value.toLocaleString()}
                <span className="text-cyan-glow">{s.suffix}</span>
              </p>
              <p className="mt-1 text-[11px] font-medium leading-snug text-mist/75">{s.label}</p>
            </Card>
          ))}
        </motion.div>
      </section>

      {/* Problem framing */}
      <section className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionKicker>The Problem</SectionKicker>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-slate-900">
              A blockchain only makes a record tamper-proof <span className="text-mist/68">after</span> it's entered.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mist/82">
              It does nothing to verify the record was true <em>when</em> entered — the well-documented
              "oracle problem." A system that only chains, contracts, an app, and a dashboard produces
              a highly trustworthy record of an untrustworthy claim.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
            {[
              "NGOs claiming credit for mangroves that were already growing",
              "AI-generated or manipulated images submitted as field evidence",
              "False species declared to claim a higher-value plant type",
              "No follow-up after planting — nobody checks what survived",
              "Falsified GPS geotags on submitted photos",
              "Adjacent restoration plots growing into each other, disputing credit",
            ].map((t, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <Card className="h-full p-4 text-sm leading-relaxed text-mist/85" hover>
                  {t}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative mx-auto max-w-6xl px-6 py-14">
        <SectionKicker>The Solution</SectionKicker>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight text-slate-900">
          Blockchain positioned correctly — as the final layer, not a replacement for verification.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className="h-full p-5" hover>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-glow/20 to-teal-glow/5 text-cyan-glow">
                  <f.icon size={19} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-mist/78">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pipeline preview strip */}
      <section className="relative mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionKicker>End-to-End Flow</SectionKicker>
            <h2 className="mt-4 font-display text-3xl font-semibold text-slate-900">From planting to a verified credit.</h2>
          </div>
          <Link to="/pipeline" className="flex items-center gap-1.5 text-sm font-semibold text-cyan-glow hover:text-slate-900">
            Walk through the full pipeline <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
          {pipelineSteps.map((step, i) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative"
            >
              <Card className="h-full p-4" hover>
                <span className="font-mono text-[11px] text-cyan-glow/70">0{i + 1}</span>
                <h4 className="mt-2 font-display text-sm font-semibold text-slate-900">{step.title}</h4>
                <p className="mt-1.5 text-[11px] leading-relaxed text-mist/72">{step.subtitle}</p>
              </Card>
              {i < pipelineSteps.length - 1 && (
                <div className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
                  <ArrowRight size={14} className="text-mist/55" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Beyond carbon */}
      <section className="relative mx-auto max-w-6xl px-6 py-14 pb-24">
        <Card strong className="grid gap-8 overflow-hidden p-8 sm:p-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionKicker>Beyond Carbon</SectionKicker>
            <h2 className="mt-4 font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
              Every verified patch does more than sequester CO₂.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mist/82">
              Storm-surge protection value is calculated using Verra's SD VISta co-benefit
              methodology, and an auto-generated growth-timeline video — built only from
              already-verified frames — is returned to the community for their own use.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="emerald"><Satellite size={12} /> Sentinel-1/2 · Global Mangrove Watch</Badge>
              <Badge tone="cyan"><Layers3 size={12} /> NASA GEDI canopy-height</Badge>
              <Badge tone="amber"><Sparkles size={12} /> Verra SD VISta co-benefits</Badge>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative flex h-40 w-40 items-center justify-center">
              <div className="absolute inset-0 animate-pulse-ring rounded-full border border-cyan-glow/40" />
              <div className="absolute inset-4 rounded-full border border-teal-glow/30" />
              <ShieldCheck size={52} className="text-cyan-glow" />
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
