import { ProjectItem } from "@/lib/data";

export function IllustrativeUI({
  type,
}: {
  type: ProjectItem["uiType"];
}) {
  return (
    <div className="relative w-full h-full min-h-[290px] bg-neutral-950 rounded-2xl p-4 sm:p-5 text-white font-mono text-xs flex flex-col justify-between overflow-hidden shadow-inner border border-neutral-800">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
        </div>
        <span className="text-[10px] text-neutral-400 uppercase tracking-widest bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-md">
          System Telemetry
        </span>
      </div>

      {/* Content */}
      <div className="my-auto py-4">
        {type === "finance-kpi" && (
          <div className="space-y-3">
            <div className="flex justify-between text-[11px] text-neutral-400 border-b border-neutral-800 pb-2">
              <span>Executive KPI Semantic Layer</span>
              <span className="text-emerald-400">Reconciled ✓</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Sources</span>
                <span className="text-sm font-bold text-white">Snowflake</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Model</span>
                <span className="text-sm font-bold text-white">DAX / SQL</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Schedule</span>
                <span className="text-sm font-bold text-emerald-400">Automate</span>
              </div>
            </div>
            <div className="p-2.5 bg-neutral-900/70 rounded-xl border border-neutral-800 flex items-center justify-between text-[10px]">
              <span className="text-neutral-300">Power BI + Tableau Executive Pack</span>
              <span className="text-emerald-400">Glossary Synced</span>
            </div>
          </div>
        )}

        {type === "denver-congestion" && (
          <div className="space-y-3">
            <div className="flex justify-between text-[11px] text-neutral-400 border-b border-neutral-800 pb-2">
              <span>DEN Airport · Model Benchmark</span>
              <span className="text-emerald-400">Best: Random Forest</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">RF Class.</span>
                <span className="text-base font-bold text-emerald-400">84%</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">GBDT Class.</span>
                <span className="text-base font-bold text-white">83%</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">RF Reg. R²</span>
                <span className="text-base font-bold text-white">0.66</span>
              </div>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span className="text-neutral-300">Normal Precision / Congested Recall</span>
                <span className="text-neutral-400">86% / 42%</span>
              </div>
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span className="text-neutral-300">Regression RMSE (vs Linear R² 0.36)</span>
                <span className="text-emerald-400">3.51</span>
              </div>
            </div>
          </div>
        )}

        {type === "legal-rag" && (
          <div className="space-y-2.5">
            <div className="flex justify-between text-[11px] text-neutral-400 border-b border-neutral-800 pb-2">
              <span>LangGraph Agentic Pipeline</span>
              <span className="text-emerald-400">FastAPI · AWS</span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span>1. Ingest &rarr; Chunk &amp; Vectorize</span>
                <span className="text-neutral-400">RAG Index</span>
              </div>
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span>2. LangGraph Multi-Step Planner</span>
                <span className="text-emerald-400">Active</span>
              </div>
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span>3. K8s + Docker + GitHub Actions</span>
                <span className="text-emerald-400">CI/CD Pass</span>
              </div>
            </div>
          </div>
        )}

        {type === "cloud-ml" && (
          <div className="space-y-2.5">
            <div className="flex justify-between text-[11px] text-neutral-400 border-b border-neutral-800 pb-2">
              <span>AWS SageMaker Lifecycle</span>
              <span className="text-emerald-400">Terraform Managed</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Experiment Store</span>
                <span className="text-sm font-bold text-white">MLflow</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Release Gate</span>
                <span className="text-sm font-bold text-emerald-400">CI Validated</span>
              </div>
            </div>
            <div className="p-2 bg-neutral-900 rounded-lg flex justify-between text-[10px]">
              <span className="text-neutral-300">Feature Pipeline &rarr; Tune &rarr; Endpoint</span>
              <span className="text-neutral-400">Docker</span>
            </div>
          </div>
        )}

        {type === "yvr-vision" && (
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
              <span className="text-[11px] text-neutral-400">YVR Terminal Monitor</span>
              <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded">
                Top 5 / 20 Teams
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Accuracy Gain</span>
                <span className="text-base font-bold text-emerald-400">+20%</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Waste Classes</span>
                <span className="text-base font-bold text-white">6 Types</span>
              </div>
            </div>
            <div className="p-2 bg-neutral-900 rounded-lg flex justify-between text-[10px]">
              <span className="text-neutral-300">Unattended Baggage + Live Headcount</span>
              <span className="text-emerald-400">YOLOv9</span>
            </div>
          </div>
        )}

        {type === "vancouver-traffic" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">YOLOv9c Det.</span>
                <span className="text-base font-bold text-emerald-400">95%</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Congestion</span>
                <span className="text-base font-bold text-white">-30%</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Signal RL</span>
                <span className="text-base font-bold text-white">3DQN</span>
              </div>
            </div>
            <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800 space-y-1.5 text-[10px]">
              <div className="flex justify-between">
                <span className="text-neutral-300">TomTom + TransLink GTFS + StatsCan</span>
                <span className="text-emerald-400">+20% Insights</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-300">V2X Emergency Prioritization</span>
                <span className="text-emerald-400">+25% Acc</span>
              </div>
            </div>
          </div>
        )}

        {type === "text-finetuning" && (
          <div className="space-y-3">
            <div className="flex justify-between text-[11px] text-neutral-400 border-b border-neutral-800 pb-2">
              <span>AWD-LSTM + Random Forest</span>
              <span className="text-emerald-400">50K Records</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Baseline</span>
                <span className="text-base font-bold text-neutral-400">83.84%</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">Fine-Tuned</span>
                <span className="text-base font-bold text-emerald-400">90.53%</span>
              </div>
            </div>
            <div className="p-2 bg-neutral-900 rounded-lg flex justify-between text-[10px]">
              <span className="text-neutral-300">Sequence Embeddings &rarr; RF Ensemble</span>
              <span className="text-emerald-400">+6.69% Lift</span>
            </div>
          </div>
        )}

        {type === "inventory-alert" && (
          <div className="space-y-2.5">
            <div className="flex justify-between text-[11px] text-neutral-400 border-b border-neutral-800 pb-2">
              <span>Low-Stock Scheduler</span>
              <span className="text-emerald-400">2x Daily Active</span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span>Google Sheets Threshold Poll</span>
                <span className="text-emerald-400">Synced</span>
              </div>
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span>Slack API &rarr; Kitchen Managers</span>
                <span className="text-amber-400">Alert Sent</span>
              </div>
              <div className="p-2 bg-neutral-900 rounded-lg flex justify-between">
                <span>Unresolved &rarr; Email Ops Manager</span>
                <span className="text-neutral-400">Escalated</span>
              </div>
            </div>
          </div>
        )}

        {type === "wildfire-ai" && (
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
              <span className="text-[11px] text-neutral-400">Thunder Watch &amp; Silvanet</span>
              <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded">
                2nd / 10 Teams
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">NWT / SK Burned</span>
                <span className="text-sm font-bold text-white">18.9M / 16.0M ac</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-xl border border-neutral-800">
                <span className="text-[9px] text-neutral-400 block">BC Incidents</span>
                <span className="text-sm font-bold text-emerald-400">60K ($119M)</span>
              </div>
            </div>
            <div className="p-2 bg-neutral-900 rounded-lg flex justify-between text-[10px]">
              <span className="text-neutral-300">AI Lightning Drone + H2/CO Sensors</span>
              <span className="text-neutral-400">NEU Hackathon</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[9px] text-neutral-500 pt-2 border-t border-neutral-800">
        <span>Gunjan Paladiya &middot; Portfolio Telemetry</span>
        <span>Verified Project</span>
      </div>
    </div>
  );
}
