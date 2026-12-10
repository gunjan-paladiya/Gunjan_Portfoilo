"use client";

import { useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES, ProjectItem } from "@/lib/data";
import { IllustrativeUI } from "./IllustrativeUI";

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const activeProject: ProjectItem =
    filteredProjects.find((p) => p.id === activeId) || filteredProjects[0];

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const nextList =
      cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  };

  return (
    <section id="work" className="py-24 border-t border-black/5 bg-[#fefefe]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Section Heading Tag */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-black/50 uppercase tracking-widest mb-2">
            <span>03</span>
            <span>&mdash;</span>
            <span>Selected work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter text-black">
            Things I&apos;ve{" "}
            <span className="font-serif italic font-normal text-neutral-500">
              built.
            </span>
          </h2>
          <p className="text-sm text-black/60 mt-2 max-w-2xl">
            All {PROJECTS.length} analytics platforms, ML forecasting pipelines, agentic AI systems, and hackathon prototypes. Filter by domain or select any project to inspect outcomes and architecture.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-2 ${
                  isSelected
                    ? "bg-black text-white shadow-xs"
                    : "border border-black/10 text-black/70 hover:bg-black/5"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-black/5 text-black/50"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Interactive Master-Detail Showcase */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Rail: All Matching Projects List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {filteredProjects.map((project) => {
              const isOpen = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  onMouseEnter={() => setActiveId(project.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${
                    isOpen
                      ? "bg-black text-white border-black shadow-[0_12px_30px_rgba(0,0,0,0.12)] translate-x-1"
                      : "bg-white text-black border-black/10 hover:border-black/30 hover:bg-neutral-50"
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold mt-0.5 shrink-0 ${
                        isOpen ? "text-neutral-400" : "text-black/40"
                      }`}
                    >
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold tracking-tight truncate">
                        {project.title}
                      </h3>
                      <p
                        className={`font-mono text-[10px] mt-0.5 truncate ${
                          isOpen ? "text-neutral-400" : "text-black/50"
                        }`}
                      >
                        {project.kicker}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-sm shrink-0 transition-transform duration-300 ${
                      isOpen ? "text-white translate-x-0.5" : "text-black/30"
                    }`}
                  >
                    &rarr;
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Expanded Detail Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-8 flex flex-col justify-between gap-6">
            <div>
              {/* Kicker & Index */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3 font-mono text-xs text-black/40">
                  <span className="font-bold text-black">{activeProject.index}</span>
                  <span>&middot;</span>
                  <span className="uppercase tracking-wider font-semibold text-black/60">
                    {activeProject.kicker}
                  </span>
                </div>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full border border-black/10 bg-neutral-50 text-black/70">
                  {activeProject.role}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-black mb-3">
                {activeProject.title}
              </h3>

              <p className="text-sm text-black/75 leading-relaxed mb-5">
                {activeProject.description}
              </p>

              {/* Key Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-2xl bg-neutral-50 border border-black/5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-black/45 block">
                      {m.label}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-black mt-0.5 block">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Capabilities / Impact */}
              <div className="space-y-2 mb-6">
                <span className="font-mono text-[10px] uppercase tracking-wider text-black/40 block">
                  Key Outcomes &amp; Architecture
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-black/75">
                  {activeProject.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded-xl border border-black/5"
                    >
                      <span className="text-black font-bold text-xs">&bull;</span>
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Illustrative Mini-UI */}
              <IllustrativeUI type={activeProject.uiType} />
            </div>

            {/* Tech Chips & Repo Links */}
            <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-black/5 text-[11px] font-mono font-medium text-black/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {(activeProject.github || activeProject.link) && (
                <a
                  href={activeProject.github || activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-full bg-black text-white hover:bg-black/80 transition-all shrink-0"
                >
                  <span>View Repository</span>
                  <span>&nearr;</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="flex flex-col gap-4 lg:hidden">
          {filteredProjects.map((project) => {
            const isOpen = activeId === project.id;
            return (
              <div
                key={project.id}
                className="rounded-2xl border border-black/10 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? "" : project.id)}
                  className="w-full p-5 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3 min-w-0 pr-3">
                    <span className="font-mono text-xs text-black/40 shrink-0">
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <span className="font-bold text-black text-base block truncate">
                        {project.title}
                      </span>
                      <span className="font-mono text-[10px] text-black/50 block truncate">
                        {project.kicker}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-lg text-black/40 shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="p-5 pt-3 border-t border-black/5 space-y-4">
                    <p className="text-xs text-black/75 leading-relaxed">
                      {project.description}
                    </p>
                    <ul className="space-y-1.5 text-xs text-black/70 list-disc pl-4">
                      {project.features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                    <IllustrativeUI type={project.uiType} />
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-full bg-black/5 text-[10px] font-mono text-black/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {(project.github || project.link) && (
                      <a
                        href={project.github || project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-black text-white"
                      >
                        <span>View Repository</span>
                        <span>&nearr;</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
