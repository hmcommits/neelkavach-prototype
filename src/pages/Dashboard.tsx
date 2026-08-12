import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Waves,
  ShieldCheck,
  Flag,
  Leaf,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpRight,
  Sparkles,
  X,
  ArrowRight,
  Users,
} from "lucide-react";
import {
  creditTimeSeries,
  ecosystemBreakdown,
  stateAggregates,
  verificationQueue,
  reputationLeaderboard,
  projects,
} from "../data/mock";
import { Card, SectionKicker, Badge, statusTone } from "../components/ui";

const totalHa = projects.reduce((s, p) => s + p.areaHa, 0);
const totalCredits = projects.reduce((s, p) => s + p.creditsIssued, 0);
const flaggedCount = projects.filter((p) => p.status === "Flagged" || p.status === "Drone Dispatched").length;

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-xs">
      <p className="mb-1 font-semibold text-slate-900">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: <span className="font-mono text-slate-900">{p.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const maxState = Math.max(...stateAggregates.map((s) => s.credits));
  const [showNewEntries, setShowNewEntries] = useState(false);
  const navigate = useNavigate();

  const newEntries = useMemo(
    () =>
      projects
        .slice()
        .sort((a, b) => new Date(b.registeredOn).getTime() - new Date(a.registeredOn).getTime())
        .slice(0, 6),
    []
  );
  const freshIds = new Set(newEntries.slice(0, 3).map((p) => p.id));

  function openOnMap(id: string) {
    setShowNewEntries(false);
    navigate("/registry", { state: { selectedProjectId: id } });
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionKicker>NCCR Command Console</SectionKicker>
          <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">Registry Overview</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist/78">
            National-level visibility across every registered restoration site, credit issued, and claim under review.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowNewEntries(true)}
            className="relative flex items-center gap-2 rounded-full border border-cyan-glow/25 bg-cyan-glow/5 px-4 py-2 text-xs font-semibold text-cyan-glow transition-colors hover:bg-cyan-glow/10"
          >
            <Sparkles size={13} />
            New Entries
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-glow px-1 text-[10px] font-bold text-[#03191c]">
              {freshIds.size}
            </span>
          </button>
          <Badge tone="emerald"><ShieldCheck size={12} /> 4/4 validator nodes healthy</Badge>
        </div>
      </div>

      <AnimatePresence>
        {showNewEntries && (
          <NewEntriesPanel
            entries={newEntries}
            freshIds={freshIds}
            onClose={() => setShowNewEntries(false)}
            onOpenOnMap={openOnMap}
          />
        )}
      </AnimatePresence>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5" hover>
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-mist/82">Hectares Restored</p>
            <Waves size={15} className="text-cyan-glow" />
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-900">{totalHa.toFixed(1)}</p>
          <p className="mt-1.5 flex items-center gap-1 text-xs text-emerald-glow"><ArrowUpRight size={12} /> +12.4% this quarter</p>
        </Card>
        <Card className="p-5" hover>
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-mist/82">Credits Issued</p>
            <ShieldCheck size={15} className="text-teal-glow" />
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-900">{totalCredits.toLocaleString()}</p>
          <p className="mt-1.5 flex items-center gap-1 text-xs text-emerald-glow"><ArrowUpRight size={12} /> +1,420 vs. last month</p>
        </Card>
        <Card className="p-5" hover>
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-mist/82">Active Projects</p>
            <Leaf size={15} className="text-emerald-glow" />
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-900">{projects.length}</p>
          <p className="mt-1.5 text-xs text-mist/68">across 10 coastal states</p>
        </Card>
        <Card className="p-5" hover>
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-mist/82">Flagged / Escalated</p>
            <Flag size={15} className="text-coral" />
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-900">{flaggedCount}</p>
          <p className="mt-1.5 text-xs text-coral/80">requires triage</p>
        </Card>
      </div>

      {/* Charts row */}
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">Credits Issued vs. Retired</p>
              <p className="text-xs text-mist/68">Monthly, 2026</p>
            </div>
            <div className="flex gap-3 text-[11px]">
              <span className="flex items-center gap-1.5 text-mist/75"><span className="h-2 w-2 rounded-full bg-cyan-glow" /> Issued</span>
              <span className="flex items-center gap-1.5 text-mist/75"><span className="h-2 w-2 rounded-full bg-emerald-glow" /> Retired</span>
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={creditTimeSeries} margin={{ left: -20, right: 10, top: 10 }}>
                <defs>
                  <linearGradient id="issuedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0891b2" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#0891b2" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="retiredGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#059669" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,45,51,0.1)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#5b7480", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#5b7480", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="issued" name="Issued" stroke="#0891b2" strokeWidth={2} fill="url(#issuedGrad)" />
                <Area type="monotone" dataKey="retired" name="Retired" stroke="#059669" strokeWidth={2} fill="url(#retiredGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <p className="text-sm font-semibold text-slate-900">Ecosystem Mix</p>
          <p className="text-xs text-mist/68">Share of verified area</p>
          <div className="relative mt-2 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ecosystemBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={80}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {ecosystemBreakdown.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="font-display text-2xl font-semibold text-slate-900">605<span className="text-sm text-mist/68"> ha</span></p>
              <p className="text-[10px] text-mist/65">total verified</p>
            </div>
          </div>
          <div className="mt-1 space-y-1.5">
            {ecosystemBreakdown.map((e) => (
              <div key={e.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-mist/78">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: e.color }} /> {e.name}
                </span>
                <span className="font-mono text-slate-900">{e.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* State-wise + Queue */}
      <div className="mt-5 grid gap-4 lg:grid-cols-5">
        <Card className="p-6 lg:col-span-2">
          <p className="text-sm font-semibold text-slate-900">Credits by State</p>
          <div className="mt-4 space-y-3.5">
            {stateAggregates
              .slice()
              .sort((a, b) => b.credits - a.credits)
              .map((s) => (
                <div key={s.state}>
                  <div className="flex justify-between text-xs text-mist/78">
                    <span>{s.state}</span>
                    <span className="font-mono text-slate-900">{s.credits.toLocaleString()}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-900/[0.08]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-glow to-cyan-glow"
                      style={{ width: `${(s.credits / maxState) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </Card>

        <Card className="p-6 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">Verification Queue</p>
            <Badge tone="rose">{verificationQueue.length} open</Badge>
          </div>
          <div className="mt-4 space-y-2.5 overflow-y-auto pr-1" style={{ maxHeight: 340 }}>
            {verificationQueue.map((q) => (
              <div key={q.id} className="rounded-xl border border-slate-900/[0.06] bg-slate-900/[0.02] p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">{q.projectName}</p>
                    <p className="mt-0.5 text-[11px] text-mist/72">{q.issue}</p>
                  </div>
                  <SeverityBadge severity={q.severity} />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[10.5px] text-mist/65">
                  <span>{q.flaggedBy}</span>
                  <span>·</span>
                  <span>{q.submittedAgo}</span>
                  <span className="ml-auto rounded-full bg-slate-900/[0.05] px-2 py-0.5 text-mist/78">{q.action}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Reputation leaderboard */}
      <Card className="mt-5 p-6">
        <p className="text-sm font-semibold text-slate-900">Reputation Leaderboard</p>
        <p className="text-xs text-mist/68">NGOs and community verifiers, ranked by tracked accuracy</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="text-[10.5px] uppercase tracking-wider text-mist/62">
                <th className="pb-2 font-medium">Name</th>
                <th className="pb-2 font-medium">Type</th>
                <th className="pb-2 font-medium">Region</th>
                <th className="pb-2 font-medium">Claims</th>
                <th className="pb-2 font-medium">Score</th>
                <th className="pb-2 font-medium">Trend</th>
              </tr>
            </thead>
            <tbody>
              {reputationLeaderboard.map((r) => (
                <tr key={r.name} className="border-t border-slate-900/[0.06]">
                  <td className="py-2.5 pr-3 font-medium text-slate-900">{r.name}</td>
                  <td className="py-2.5 pr-3 text-mist/75">{r.type}</td>
                  <td className="py-2.5 pr-3 text-mist/75">{r.region}</td>
                  <td className="py-2.5 pr-3 font-mono text-mist/75">{r.claimsSubmitted}</td>
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-900/[0.08]">
                        <div
                          className={`h-full rounded-full ${r.score >= 80 ? "bg-emerald-glow" : r.score >= 60 ? "bg-sand" : "bg-coral"}`}
                          style={{ width: `${r.score}%` }}
                        />
                      </div>
                      <span className="font-mono text-slate-900">{r.score}</span>
                    </div>
                  </td>
                  <td className="py-2.5">
                    {r.trend === "up" && <TrendingUp size={14} className="text-emerald-glow" />}
                    {r.trend === "down" && <TrendingDown size={14} className="text-coral" />}
                    {r.trend === "flat" && <Minus size={14} className="text-mist/62" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: "High" | "Medium" | "Low" }) {
  const tone = severity === "High" ? "rose" : severity === "Medium" ? "amber" : "slate";
  return <Badge tone={tone as any}>{severity}</Badge>;
}

function NewEntriesPanel({
  entries,
  freshIds,
  onClose,
  onOpenOnMap,
}: {
  entries: (typeof projects)[number][];
  freshIds: Set<string>;
  onClose: () => void;
  onOpenOnMap: (id: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex justify-end bg-black/60 backdrop-blur-sm"
    >
      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 40, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="h-full w-full max-w-md overflow-y-auto glass-strong p-6"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-glow">
              <Sparkles size={13} /> New Registry Entries
            </p>
            <p className="mt-1.5 text-xs text-mist/72">Most recently submitted projects, newest first.</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-mist/68 hover:bg-slate-900/5 hover:text-slate-900">
            <X size={16} />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {entries.map((p) => (
            <button key={p.id} onClick={() => onOpenOnMap(p.id)} className="block w-full text-left">
              <Card className="p-4" hover>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-slate-900">{p.name}</p>
                      {freshIds.has(p.id) && (
                        <span className="flex shrink-0 items-center gap-1 rounded-full bg-cyan-glow/15 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-cyan-glow">
                          <span className="h-1 w-1 animate-pulse rounded-full bg-cyan-glow" /> New
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-mist/68">
                      {p.ecosystem} · {p.state}
                    </p>
                  </div>
                  <Badge tone={statusTone(p.status)}>{p.status}</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between text-[10.5px] text-mist/65">
                  <span className="flex items-center gap-1.5">
                    <Users size={11} /> {p.ngo}
                  </span>
                  <span>Registered {p.registeredOn}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-1 text-[11px] font-semibold text-cyan-glow">
                  View on coastal map <ArrowRight size={12} />
                </div>
              </Card>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
