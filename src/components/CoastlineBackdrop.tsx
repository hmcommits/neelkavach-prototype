export default function CoastlineBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[110vh] overflow-hidden">
      <div className="animate-drift absolute -left-32 -top-20 h-[520px] w-[520px] rounded-full bg-cyan-glow/[0.14] blur-[120px]" />
      <div
        className="animate-drift absolute -right-24 top-24 h-[460px] w-[460px] rounded-full bg-emerald-glow/[0.12] blur-[120px]"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="animate-drift absolute left-1/3 top-[60%] h-[420px] w-[420px] rounded-full bg-teal-glow/[0.13] blur-[130px]"
        style={{ animationDelay: "6s" }}
      />

      <svg
        className="absolute inset-x-0 bottom-0 w-full opacity-[0.35]"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
      >
        <path
          d="M0 140 C 180 180, 360 80, 540 120 S 900 180, 1080 110 S 1320 60, 1440 130 V240 H0 Z"
          fill="none"
          stroke="url(#waveGrad)"
          strokeWidth="1.5"
        />
        <path
          d="M0 180 C 200 140, 380 210, 560 170 S 920 120, 1100 175 S 1340 210, 1440 170"
          fill="none"
          stroke="url(#waveGrad)"
          strokeWidth="1"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0891b2" stopOpacity="0" />
            <stop offset="50%" stopColor="#0891b2" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
