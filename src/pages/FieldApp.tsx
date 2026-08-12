import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  Waves,
  Wifi,
  ScanEye,
  Leaf,
  Lock,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Signal,
  BatteryFull,
  ChevronLeft,
  Zap,
  ZapOff,
  SwitchCamera,
  Video,
  Image as ImageOff,
} from "lucide-react";
import { Card, SectionKicker } from "../components/ui";
import PhoneFrame from "../components/PhoneFrame";

type Stage = "camera" | "captured" | "verifying" | "done";
type MediaType = "photo" | "video";

const CHECKS = [
  { key: "gps", icon: MapPin, label: "GPS fix locked", detail: "Fused location · mock-provider check passed" },
  { key: "network", icon: Wifi, label: "WiFi / cell cross-check", detail: "3 BSSIDs resolve within 40m of GPS coordinate" },
  { key: "tide", icon: Waves, label: "Tide cross-check", detail: "INCOIS prediction: 0.8m, low tide — consistent" },
  { key: "forgery", icon: ScanEye, label: "Forgery scan clean", detail: "No copy-move clusters or AI-generation artifacts" },
  { key: "species", icon: Leaf, label: "Species match", detail: "Leaf/bark structure confirms Avicennia marina" },
  { key: "hash", icon: Lock, label: "Hashed & sealed", detail: "C2PA credential signed at 14:32:08 IST" },
] as const;

const speciesOptions = ["Avicennia marina", "Rhizophora mucronata", "Sonneratia alba"];

export default function FieldApp() {
  const [stage, setStage] = useState<Stage>("camera");
  const [species, setSpecies] = useState(speciesOptions[0]);
  const [passedChecks, setPassedChecks] = useState<string[]>([]);
  const [mode, setMode] = useState<MediaType>("photo");
  const [mediaType, setMediaType] = useState<MediaType>("photo");
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (stage !== "verifying") return;
    setPassedChecks([]);
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setPassedChecks(CHECKS.slice(0, i).map((c) => c.key));
      if (i >= CHECKS.length) {
        clearInterval(interval);
        setTimeout(() => setStage("done"), 500);
      }
    }, 550);
    return () => clearInterval(interval);
  }, [stage]);

  useEffect(() => {
    if (!recording) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [recording]);

  useEffect(() => {
    if (recording && seconds >= 12) stopRecording();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, recording]);

  function proceedToVerify() {
    setStage("captured");
    setTimeout(() => setStage("verifying"), 550);
  }

  function onShutterPress() {
    if (mode === "photo") {
      setMediaType("photo");
      proceedToVerify();
    } else if (!recording) {
      setRecording(true);
      setSeconds(0);
    } else {
      stopRecording();
    }
  }

  function stopRecording() {
    setRecording(false);
    setMediaType("video");
    proceedToVerify();
  }

  function reset() {
    setStage("camera");
    setPassedChecks([]);
    setRecording(false);
    setSeconds(0);
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <SectionKicker>Field Capture App</SectionKicker>
      <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
        Tamper-resistant, by construction.
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist/78">
        The mobile app used by NGOs, panchayats, and community verifiers in the field. In-app
        camera only — no gallery uploads. Try the simulated capture flow on the right.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px] lg:items-start">
        <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1">
          {[
            {
              icon: ImageOff,
              title: "In-app camera only",
              desc: "Closes the “submit an old or unrelated photo” loophole immediately — there is no gallery picker anywhere in the flow.",
            },
            {
              icon: MapPin,
              title: "GPS + independent cross-check",
              desc: "FusedLocationProviderClient with mock-provider detection, cross-checked against visible WiFi BSSIDs and cell tower IDs.",
            },
            {
              icon: Waves,
              title: "Tide-signed capture",
              desc: "Every photo or clip tagged with the predicted water level from INCOIS at that exact time/place — bundled offline as a regional tide table.",
            },
            {
              icon: Lock,
              title: "Hashed the instant it's taken",
              desc: "Photo/video + GPS + metadata hashed immediately at capture using C2PA Content Credentials — a tamper-evident fingerprint of that moment.",
            },
          ].map((f) => (
            <Card key={f.title} className="p-5" hover>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-glow/10 text-cyan-glow">
                <f.icon size={16} />
              </div>
              <h3 className="mt-3 font-display text-sm font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-mist/75">{f.desc}</p>
            </Card>
          ))}

          <Card className="p-5 sm:col-span-2" strong>
            <p className="text-xs font-semibold uppercase tracking-wider text-mist/65">Declared species for this capture</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {speciesOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => setSpecies(s)}
                  disabled={stage !== "camera"}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40 ${
                    species === s
                      ? "border-cyan-glow/40 bg-cyan-glow/10 text-cyan-glow"
                      : "border-slate-900/10 text-mist/75 hover:text-slate-900"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-mist/72">
              The pre-registration advisory already confirmed this species is viable for this
              region's salinity/tidal profile — the AI verification layer below will independently
              confirm it from the capture itself.
            </p>
          </Card>
        </div>

        <div className="order-1 lg:order-2">
          <PhoneFrame>
            <PhoneStatusBar />
            <AnimatePresence mode="wait">
              {stage === "camera" && (
                <CameraScreen
                  key="camera"
                  species={species}
                  mode={mode}
                  setMode={setMode}
                  recording={recording}
                  seconds={seconds}
                  onShutterPress={onShutterPress}
                />
              )}
              {stage === "captured" && <FlashScreen key="flash" />}
              {stage === "verifying" && <VerifyScreen key="verify" passed={passedChecks} mediaType={mediaType} />}
              {stage === "done" && (
                <DoneScreen key="done" species={species} mediaType={mediaType} seconds={seconds} onReset={reset} />
              )}
            </AnimatePresence>
          </PhoneFrame>
          <p className="mt-4 text-center text-[11px] text-mist/62">
            Simulated flow · no camera or GPS is actually accessed
          </p>
        </div>
      </div>
    </div>
  );
}

function PhoneStatusBar() {
  return (
    <div className="relative z-10 flex items-center justify-between px-6 pt-3 text-[10px] font-medium text-white/70">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={11} />
        <Wifi size={11} />
        <BatteryFull size={13} />
      </div>
    </div>
  );
}

function MangroveViewfinder() {
  const trees = [
    { x: 46, s: 0.85 },
    { x: 96, s: 1.05 },
    { x: 150, s: 0.75 },
    { x: 196, s: 1.15 },
    { x: 246, s: 0.9 },
  ];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="fa-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a2530" />
          <stop offset="100%" stopColor="#0f3a44" />
        </linearGradient>
        <linearGradient id="fa-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e3540" />
          <stop offset="100%" stopColor="#04141a" />
        </linearGradient>
      </defs>
      <rect width="300" height="460" fill="url(#fa-sky)" />
      <rect y="300" width="300" height="160" fill="url(#fa-water)" />
      <path d="M0 320 Q40 314 80 320 T160 320 T240 320 T300 320" stroke="#22d3ee" strokeOpacity="0.18" strokeWidth="1.5" fill="none" />
      <path d="M0 348 Q40 342 80 348 T160 348 T240 348 T300 348" stroke="#22d3ee" strokeOpacity="0.12" strokeWidth="1.5" fill="none" />
      <path d="M0 378 Q40 372 80 378 T160 378 T240 378 T300 378" stroke="#22d3ee" strokeOpacity="0.08" strokeWidth="1.5" fill="none" />

      {trees.map((t, i) => (
        <g key={i} transform={`translate(${t.x} 300) scale(${t.s})`}>
          <g opacity="0.22" transform="scale(1 -0.55) translate(0 -520)">
            <ellipse cx="0" cy="-95" rx="34" ry="24" fill="#0f766e" />
            <ellipse cx="-15" cy="-80" rx="21" ry="16" fill="#115e59" />
            <ellipse cx="16" cy="-84" rx="19" ry="15" fill="#134e4a" />
          </g>
          <line x1="0" y1="-72" x2="0" y2="-8" stroke="#07211e" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M0 -8 Q -13 2 -21 15 M0 -8 Q -4 4 -6 17 M0 -8 Q 4 4 6 17 M0 -8 Q 13 2 21 15"
            stroke="#07211e"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx="0" cy="-95" rx="34" ry="24" fill="#0f766e" opacity="0.92" />
          <ellipse cx="-15" cy="-80" rx="21" ry="16" fill="#115e59" opacity="0.88" />
          <ellipse cx="16" cy="-84" rx="19" ry="15" fill="#134e4a" opacity="0.88" />
        </g>
      ))}
    </svg>
  );
}

function CameraScreen({
  species,
  mode,
  setMode,
  recording,
  seconds,
  onShutterPress,
}: {
  species: string;
  mode: MediaType;
  setMode: (m: MediaType) => void;
  recording: boolean;
  seconds: number;
  onShutterPress: () => void;
}) {
  const [flash, setFlash] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col"
    >
      <div className="relative flex-1 overflow-hidden">
        <MangroveViewfinder />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(52,211,153,0.14),transparent_65%)]" />

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          <FloatBadge icon={MapPin} text="9.982°N, 76.284°E" />
          <FloatBadge icon={Waves} text="Tide: 0.8m (low)" />
        </div>
        <div className="absolute right-3 top-3">
          <FloatBadge icon={Leaf} text={species.split(" ")[0]} />
        </div>

        {recording && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-1/2 top-14 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-coral/90 px-2.5 py-1 text-[10px] font-semibold text-white"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            REC {formatTime(seconds)}
          </motion.div>
        )}

        <div className="absolute inset-6 rounded-2xl border-2 border-dashed border-white/25" />
      </div>

      {/* Photo / Video mode toggle */}
      <div className="relative z-10 flex items-center justify-center bg-black/40 pt-3 backdrop-blur">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1 text-[10.5px] font-semibold">
          {(["photo", "video"] as MediaType[]).map((m) => (
            <button
              key={m}
              disabled={recording}
              onClick={() => setMode(m)}
              className={`rounded-full px-3.5 py-1.5 uppercase tracking-wide transition-colors disabled:opacity-50 ${
                mode === m ? "bg-white text-[#03191c]" : "text-white/60"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-8 bg-black/40 px-6 pb-6 pt-4 backdrop-blur">
        <button
          onClick={() => setFlash((f) => !f)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/60 transition-colors hover:text-white"
        >
          {flash ? <Zap size={16} className="text-sand" /> : <ZapOff size={16} />}
        </button>

        <button
          onClick={onShutterPress}
          className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/80 bg-white/10 transition-transform active:scale-90"
        >
          <motion.span
            animate={
              mode === "video"
                ? { borderRadius: recording ? "30%" : "50%", scale: recording ? 0.55 : 1, backgroundColor: "#fb7185" }
                : { borderRadius: "50%", scale: 1, backgroundColor: "#ffffff" }
            }
            transition={{ duration: 0.25 }}
            className="h-12 w-12"
          />
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/60 transition-colors hover:text-white">
          <SwitchCamera size={16} />
        </button>
      </div>
    </motion.div>
  );
}

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

function FloatBadge({ icon: Icon, text }: { icon: typeof MapPin; text: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[9.5px] font-medium text-white/85 backdrop-blur">
      <Icon size={10} className="text-cyan-glow" />
      {text}
    </div>
  );
}

function FlashScreen() {
  return (
    <motion.div
      key="flash"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.5, times: [0, 0.3, 1] }}
      className="absolute inset-0 bg-white"
    />
  );
}

function VerifyScreen({ passed, mediaType }: { passed: string[]; mediaType: MediaType }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col px-5 pt-6"
    >
      <div className="flex items-center gap-2 text-white">
        <Loader2 size={16} className="animate-spin text-cyan-glow" />
        <h4 className="font-display text-sm font-semibold">
          Verifying {mediaType === "video" ? "clip" : "photo"}…
        </h4>
      </div>
      <div className="mt-5 space-y-2.5">
        {CHECKS.map((c) => {
          const isPassed = passed.includes(c.key);
          const isActive = !isPassed && passed.length === CHECKS.findIndex((x) => x.key === c.key);
          return (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: isPassed || isActive ? 1 : 0.35, x: 0 }}
              className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5"
            >
              <div
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  isPassed ? "bg-emerald-glow/20 text-emerald-glow" : "bg-white/5 text-white/30"
                }`}
              >
                {isPassed ? <CheckCircle2 size={13} /> : <c.icon size={12} />}
              </div>
              <div className="min-w-0">
                <p className={`text-[11.5px] font-medium ${isPassed ? "text-white" : "text-white/50"}`}>{c.label}</p>
                {isPassed && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-[10px] leading-snug text-mist/68"
                  >
                    {c.detail}
                  </motion.p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function DoneScreen({
  species,
  mediaType,
  seconds,
  onReset,
}: {
  species: string;
  mediaType: MediaType;
  seconds: number;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-glow/15 text-emerald-glow"
      >
        {mediaType === "video" ? <Video size={26} /> : <CheckCircle2 size={30} />}
      </motion.div>
      <h4 className="mt-4 font-display text-base font-semibold text-white">
        {mediaType === "video" ? "Clip" : "Capture"} verified & sealed
      </h4>
      <p className="mt-1.5 text-[11.5px] leading-relaxed text-mist/72">
        {species} · {mediaType === "video" ? `${formatTime(seconds)} clip` : "photo"} queued for the AI
        verification layer and milestone crediting.
      </p>
      <div className="mt-4 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5 text-left font-mono text-[9.5px] text-cyan-glow/80">
        hash: 8f3a91e...c91eb2
        <br />
        c2pa: signed · 14:32:08 IST
        {mediaType === "video" && (
          <>
            <br />
            duration: {formatTime(seconds)}
          </>
        )}
      </div>
      <button
        onClick={onReset}
        className="mt-6 flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-mist/82 hover:text-white"
      >
        <RotateCcw size={12} /> New capture
      </button>
      <div className="mt-4 flex items-center gap-1 text-[10px] text-mist/60">
        <ChevronLeft size={11} /> Swipe to view submission queue
      </div>
    </motion.div>
  );
}
