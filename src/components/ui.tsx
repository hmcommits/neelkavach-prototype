import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function Card({
  children,
  className = "",
  strong = false,
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  hover?: boolean;
}) {
  return (
    <div
      className={`relative rounded-2xl ${strong ? "glass-strong" : "glass"} ${
        hover ? "transition-all duration-300 hover:border-cyan-glow/30 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-14px_rgba(8,145,178,0.35)]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-glow/25 bg-cyan-glow/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-glow">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow shadow-[0_0_8px_2px_rgba(8,145,178,0.5)]" />
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = "cyan",
}: {
  children: ReactNode;
  tone?: "cyan" | "amber" | "rose" | "emerald" | "violet" | "slate";
}) {
  const tones: Record<string, string> = {
    cyan: "bg-cyan-glow/10 text-cyan-glow border-cyan-glow/25",
    amber: "bg-sand/10 text-sand border-sand/30",
    rose: "bg-coral/10 text-coral border-coral/30",
    emerald: "bg-emerald-glow/10 text-emerald-glow border-emerald-glow/25",
    violet: "bg-violet-500/10 text-violet-700 border-violet-500/25",
    slate: "bg-mist/10 text-mist border-mist/20",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function StatTile({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string;
  sub?: string;
  icon?: ReactNode;
}) {
  return (
    <Card className="p-5" hover>
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-mist/82">{label}</p>
        {icon}
      </div>
      <p className="mt-3 font-display text-3xl font-semibold text-slate-900">{value}</p>
      {sub && <p className="mt-1.5 text-xs text-mist/75">{sub}</p>}
    </Card>
  );
}

export function GlowButton({
  children,
  onClick,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  if (variant === "ghost") {
    return (
      <button
        onClick={onClick}
        className={`rounded-full border border-slate-900/12 bg-slate-900/[0.03] px-5 py-2.5 text-sm font-semibold text-mist transition-all hover:border-slate-900/25 hover:bg-slate-900/[0.06] hover:text-slate-900 ${className}`}
      >
        {children}
      </button>
    );
  }
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`relative rounded-full bg-gradient-to-r from-teal-glow to-cyan-glow px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(8,145,178,0.5)] transition-shadow hover:shadow-[0_12px_32px_-8px_rgba(8,145,178,0.65)] ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function ProgressBar({ value, tone = "cyan" }: { value: number; tone?: "cyan" | "amber" | "rose" | "emerald" }) {
  const tones: Record<string, string> = {
    cyan: "from-cyan-glow to-teal-glow",
    amber: "from-sand to-coral",
    rose: "from-coral to-rose-500",
    emerald: "from-emerald-glow to-teal-glow",
  };
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900/[0.08]">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`h-full rounded-full bg-gradient-to-r ${tones[tone]}`}
      />
    </div>
  );
}

export function AnimatedCounter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {value.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
    </motion.span>
  );
}

export function statusTone(status: string): "cyan" | "amber" | "rose" | "emerald" | "violet" | "slate" {
  switch (status) {
    case "Verified":
      return "emerald";
    case "Under Review":
      return "amber";
    case "Flagged":
      return "rose";
    case "Drone Dispatched":
      return "violet";
    default:
      return "slate";
  }
}
