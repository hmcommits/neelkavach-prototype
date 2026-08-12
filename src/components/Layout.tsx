import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Map,
  Smartphone,
  GitBranch,
  Blocks,
  Store,
  Menu,
  X,
  Radio,
} from "lucide-react";
import { ShieldMark, Wordmark } from "./Logo";

const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/registry", label: "Coastal Registry", icon: Map },
  { to: "/field-app", label: "Field Capture App", icon: Smartphone },
  { to: "/pipeline", label: "Verification Pipeline", icon: GitBranch },
  { to: "/dashboard", label: "NCCR Dashboard", icon: LayoutDashboard },
  { to: "/ledger", label: "Blockchain Ledger", icon: Blocks },
  { to: "/marketplace", label: "Credit Marketplace", icon: Store },
];

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ocean-radial text-slate-900">
      <div className="pointer-events-none fixed inset-0 grid-overlay opacity-60" />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-900/[0.07] bg-white/85 backdrop-blur-xl lg:flex">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-900/[0.07] bg-white/90 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2">
          <ShieldMark size={26} />
          <Wordmark className="text-lg" />
        </div>
        <button onClick={() => setOpen(true)} className="rounded-lg p-2 text-mist hover:bg-slate-900/5">
          <Menu size={22} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white lg:hidden"
            >
              <div className="flex justify-end p-3">
                <button onClick={() => setOpen(false)} className="rounded-lg p-2 text-mist hover:bg-slate-900/5">
                  <X size={20} />
                </button>
              </div>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="relative z-10 lg:pl-64">
        <Outlet />
      </main>
    </div>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col px-4 py-6">
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <ShieldMark size={30} />
        <div>
          <Wordmark className="text-lg leading-none" />
          <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-mist/82">Blue Carbon MRV</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-gradient-to-r from-cyan-glow/12 to-teal-glow/5 text-slate-900 shadow-[inset_0_0_0_1px_rgba(8,145,178,0.25)]"
                  : "text-mist hover:bg-slate-900/[0.04] hover:text-slate-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={17} className={isActive ? "text-cyan-glow" : "text-mist/82 group-hover:text-mist"} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-xl border border-slate-900/[0.06] bg-slate-900/[0.02] p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-glow">
          <Radio size={13} className="animate-pulse" />
          Registry Live
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-mist/88">
          Hyperledger Fabric consortium · 4 validator nodes synced
        </p>
      </div>

      <div className="mt-4 px-2 text-[10px] leading-relaxed text-mist/75">
        Prototype interface · Ministry of Earth Sciences (NCCR) · SIH 2026 · PSID 25038
      </div>
    </div>
  );
}
