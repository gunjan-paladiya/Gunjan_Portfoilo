"use client";

import Image from "next/image";
import { PROFILE } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[#fefefe]"
    >
      {/* Background Giant Outlined Ghost Word */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <span
          className="text-[18vw] font-black uppercase tracking-tighter text-transparent"
          style={{
            WebkitTextStroke: "1.5px rgba(0, 0, 0, 0.05)",
            transform: "translateY(-5%)",
          }}
        >
          {PROFILE.ghostWord}
        </span>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-4 sm:px-8 flex-1 flex flex-col items-center justify-center text-center">
        {/* Status Indicator Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/10 bg-white/80 backdrop-blur-sm mb-8 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px] tracking-wide text-black/70 uppercase">
            {PROFILE.availability}
          </span>
        </div>

        {/* Clean Editorial Avatar Centerpiece */}
        <div className="relative flex flex-col items-center justify-center my-2">
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border border-black/10 bg-[#fefefe] shadow-[0_20px_60px_rgba(0,0,0,0.07)]">
            <Image
              src={PROFILE.avatarPath}
              alt={PROFILE.name}
              fill
              sizes="(max-width: 768px) 176px, 256px"
              className="object-cover object-top mix-blend-multiply"
              priority
            />
          </div>

          {/* Minimalist Impact Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-5 font-mono text-[11px] text-black/65">
            <span className="px-3 py-1 rounded-full border border-black/10 bg-white/90">
              3+ Yrs Experience
            </span>
            <span className="px-3 py-1 rounded-full border border-black/10 bg-white/90">
              M.P.S. Analytics &middot; 3.97 GPA
            </span>
            <span className="px-3 py-1 rounded-full border border-black/10 bg-white/90">
              9% Revenue &middot; +15% Forecast Lift
            </span>
          </div>
        </div>

        {/* Headline from Résumé */}
        <div className="max-w-3xl mx-auto mt-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-black leading-[1.08]">
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-base sm:text-xl text-black/65 font-medium tracking-tight">
            {PROFILE.headline}
          </p>
          <p className="mt-2.5 text-xs sm:text-sm text-black/50 max-w-2xl mx-auto leading-relaxed">
            Python &amp; SQL &middot; Power BI &amp; Tableau &middot; AWS SageMaker &amp; LangGraph &middot; Based in {PROFILE.location}
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <a
            href="#work"
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-black text-white hover:bg-black/85 transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full border border-black/20 bg-white text-black hover:bg-black/5 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Connect
          </a>
          <a
            href={PROFILE.resumePath}
            download="Gunjan_Paladiya_Resume.pdf"
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full border border-black/20 bg-white text-black hover:bg-black/5 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            R&eacute;sum&eacute; &darr;
          </a>
        </div>
      </div>
    </section>
  );
}
