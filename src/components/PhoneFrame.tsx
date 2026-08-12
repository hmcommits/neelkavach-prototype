import type { ReactNode } from "react";

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[300px]">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-b from-cyan-glow/10 to-transparent blur-2xl" />
      <div className="relative rounded-[2.6rem] border-[6px] border-[#0c1f24] bg-[#040f13] p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7),0_0_0_1px_rgba(148,197,204,0.08)]">
        <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-[#040f13]" />
        <div className="relative h-[600px] overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-[#062229] to-[#020a0c]">
          {children}
        </div>
      </div>
      <div className="absolute -right-[7px] top-28 h-14 w-[3px] rounded-full bg-[#0c1f24]" />
      <div className="absolute -left-[7px] top-24 h-8 w-[3px] rounded-full bg-[#0c1f24]" />
      <div className="absolute -left-[7px] top-36 h-12 w-[3px] rounded-full bg-[#0c1f24]" />
    </div>
  );
}
