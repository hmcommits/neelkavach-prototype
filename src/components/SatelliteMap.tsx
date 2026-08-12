import type { CoastalProject } from "../data/mock";

const stageSize: Record<string, number> = {
  Planted: 7,
  "Survival (40cm)": 8.5,
  "Canopy Maturity": 10,
};

const statusColor: Record<string, string> = {
  Verified: "#34d399",
  "Under Review": "#f0b45c",
  Flagged: "#fb7185",
  "Drone Dispatched": "#a78bfa",
};

export default function SatelliteMap({
  selected,
  onSelect,
  projects,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
  projects: CoastalProject[];
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl">
      <img
        src="/images/coastal-satellite.png"
        alt="Drone survey of a mangrove creek restoration corridor"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/35" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

      {projects.map((p) => {
        const size = stageSize[p.stage] ?? 8;
        const color = statusColor[p.status] ?? "#22d3ee";
        const isSelected = selected === p.id;
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className="group absolute z-0 -translate-x-1/2 -translate-y-1/2 hover:z-20 focus:z-20"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            aria-label={p.name}
          >
            {isSelected && (
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                style={{ width: size + 10, height: size + 10, borderColor: color, opacity: 0.85 }}
              />
            )}
            <span
              className="block rounded-full border transition-transform duration-150 ease-out group-hover:scale-[1.35]"
              style={{
                width: size,
                height: size,
                backgroundColor: color,
                borderColor: "rgba(3,15,18,0.85)",
                borderWidth: isSelected ? 1.75 : 1.25,
                boxShadow: "0 1px 3px rgba(0,0,0,0.65)",
              }}
            />

            <span
              className={`pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-black/85 px-1.5 py-0.5 text-[9.5px] font-medium text-white opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100 ${
                isSelected ? "opacity-100" : ""
              }`}
            >
              {p.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
