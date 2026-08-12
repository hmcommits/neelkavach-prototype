import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Leaf,
  Ruler,
  Users,
  CalendarClock,
  ShieldCheck,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { projects, type CoastalProject } from "../data/mock";
import { Card, SectionKicker, Badge, ProgressBar, statusTone } from "../components/ui";
import SatelliteMap from "../components/SatelliteMap";

const ecosystems = ["All", "Mangrove", "Seagrass", "Salt Marsh"] as const;
const statuses = ["All", "Verified", "Under Review", "Flagged", "Drone Dispatched"] as const;

export default function Registry() {
  const location = useLocation();
  const incomingId = (location.state as { selectedProjectId?: string } | null)?.selectedProjectId;
  const [selected, setSelected] = useState<string | null>(incomingId ?? "NK-WB-002");
  const [ecoFilter, setEcoFilter] = useState<(typeof ecosystems)[number]>("All");
  const [statusFilter, setStatusFilter] = useState<(typeof statuses)[number]>("All");

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (ecoFilter === "All" || p.ecosystem === ecoFilter) &&
          (statusFilter === "All" || p.status === statusFilter)
      ),
    [ecoFilter, statusFilter]
  );

  const activeProject = projects.find((p) => p.id === selected) ?? null;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionKicker>Live Coastal Registry</SectionKicker>
          <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
            The map <span className="text-mist/68">is</span> the interface.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist/78">
            Drone imagery of a monitored mangrove corridor — every pin is a registered plot along
            the creek. Verified patches thicken as growth is confirmed, from a first planting
            tranche to full canopy maturity.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterGroup label="Ecosystem" options={ecosystems} value={ecoFilter} onChange={setEcoFilter} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <FilterGroup label="Status" options={statuses} value={statusFilter} onChange={setStatusFilter} />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_380px]">
        {/* Map */}
        <Card className="relative overflow-hidden p-0" strong>
          <div className="relative h-[520px] sm:h-[600px] lg:h-[680px]">
            {/* blurred backdrop fill, since the source photo is portrait-oriented */}
            <img
              src="/images/coastal-satellite.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-3xl"
            />
            <div className="absolute inset-0 bg-abyss/45" />

            {/* framed foreground photo + pins, true to the image's own aspect ratio */}
            <div className="relative mx-auto h-full aspect-[2/3] overflow-hidden rounded-xl shadow-2xl ring-1 ring-slate-900/10">
              <SatelliteMap projects={filtered} selected={selected} onSelect={setSelected} />
            </div>
          </div>

          {/* Legend */}
          <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-900/[0.08] px-4 py-4 text-[11px] text-mist/75 sm:px-6">
            <span className="font-semibold uppercase tracking-wider text-mist/62">Status</span>
            <LegendDot color="#34d399" label="Verified" />
            <LegendDot color="#f0b45c" label="Under Review" />
            <LegendDot color="#fb7185" label="Flagged" />
            <LegendDot color="#a78bfa" label="Drone Dispatched" />
            <span className="ml-0 font-semibold uppercase tracking-wider text-mist/62 sm:ml-4">Size</span>
            <span>Planted → Survival → Canopy Maturity</span>
          </div>
        </Card>

        {/* Detail panel */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <AnimatePresence mode="wait">
            {activeProject ? (
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectDetail project={activeProject} onClose={() => setSelected(null)} />
              </motion.div>
            ) : (
              <Card className="flex h-full min-h-[300px] items-center justify-center p-8 text-center text-sm text-mist/68">
                Select a site on the map to view its verification record.
              </Card>
            )}
          </AnimatePresence>

          <Card className="mt-4 max-h-[320px] overflow-y-auto p-3">
            <p className="px-2 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-mist/62">
              {filtered.length} sites
            </p>
            <div className="space-y-1">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                    selected === p.id ? "bg-cyan-glow/10 text-slate-900" : "text-mist/82 hover:bg-slate-900/[0.04]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          p.status === "Verified"
                            ? "#34d399"
                            : p.status === "Under Review"
                              ? "#f0b45c"
                              : p.status === "Flagged"
                                ? "#fb7185"
                                : "#a78bfa",
                      }}
                    />
                    {p.name}
                  </span>
                  <ChevronRight size={13} className="text-mist/58" />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900/[0.02] p-1">
      <span className="pl-2.5 pr-1 text-[10px] font-semibold uppercase tracking-wider text-mist/62">{label}</span>
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            value === opt ? "bg-cyan-glow/15 text-cyan-glow" : "text-mist/75 hover:text-slate-900"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

const stageProgress: Record<string, number> = {
  Planted: 20,
  "Survival (40cm)": 60,
  "Canopy Maturity": 100,
};

function ProjectDetail({ project, onClose }: { project: CoastalProject; onClose: () => void }) {
  return (
    <Card strong className="overflow-hidden p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] text-cyan-glow/70">{project.id}</p>
          <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-slate-900">{project.name}</h3>
          <p className="mt-0.5 text-xs text-mist/72">
            {project.state} · {project.coast} coast
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs italic text-emerald-glow/90">
            <Leaf size={11} /> {project.species}
          </p>
        </div>
        <button onClick={onClose} className="rounded-lg p-1.5 text-mist/68 hover:bg-slate-900/5 hover:text-slate-900">
          <X size={16} />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge tone={statusTone(project.status)}>{project.status}</Badge>
        <Badge tone="slate"><Leaf size={11} /> {project.ecosystem}</Badge>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px] text-mist/72">
          <span>Milestone progress</span>
          <span className="font-semibold text-slate-900">{project.stage}</span>
        </div>
        <div className="mt-2">
          <ProgressBar value={stageProgress[project.stage]} tone={project.status === "Flagged" ? "rose" : "cyan"} />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-mist/62">
          <span>Planted</span>
          <span>Survival (40cm)</span>
          <span>Canopy Maturity</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Metric icon={Ruler} label="Verified Area" value={`${project.areaHa} ha`} sub={`claimed ${project.areaClaimedHa} ha`} />
        <Metric icon={TrendingUp} label="Survival Rate" value={`${project.survivalRate}%`} />
        <Metric icon={ShieldCheck} label="Credits Issued" value={project.creditsIssued.toLocaleString()} sub={`${project.co2Tonnes.toLocaleString()} tCO₂e total`} />
        <Metric icon={Users} label="Reputation" value={`${project.reputationScore}/100`} />
      </div>

      <div className="mt-5 space-y-2 border-t border-slate-900/[0.08] pt-4 text-xs text-mist/75">
        <div className="flex items-center gap-2">
          <Users size={13} className="text-mist/62" /> Submitted by <span className="text-mist/90">{project.ngo}</span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarClock size={13} className="text-mist/62" /> Registered {project.registeredOn} · last verified {project.lastVerified}
        </div>
      </div>
    </Card>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: typeof Ruler;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-slate-900/[0.06] bg-slate-900/[0.02] p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-mist/65">
        <Icon size={11} /> {label}
      </div>
      <p className="mt-1.5 font-display text-base font-semibold text-slate-900">{value}</p>
      {sub && <p className="text-[10px] text-mist/65">{sub}</p>}
    </div>
  );
}
