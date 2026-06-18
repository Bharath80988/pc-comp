import React from "react";
import { AlertCircle, CheckCircle2, Zap, Terminal } from "lucide-react";

function CompatibilityResult({ report }) {
  if (!report) return null;

  return (
    <div className={`glass-panel rounded-2xl overflow-hidden shadow-2xl relative border-t-2 ${report.is_compatible ? "border-t-accent bg-accent/1" : "border-t-error bg-error/1"}`}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            {report.is_compatible ? (
              <CheckCircle2 size={18} className="text-accent animate-pulse" />
            ) : (
              <AlertCircle size={18} className="text-error" />
            )}
            <h3 className={`text-base font-bold tracking-tight ${report.is_compatible ? "text-accent" : "text-error"}`}>
              {report.is_compatible ? "Bus Architecture Optimal" : "Hardware Path Deviation"}
            </h3>
          </div>
          <span className={`text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border ${report.is_compatible ? "bg-accent/10 text-accent border-accent/20" : "bg-error/10 text-error border-error/20"}`}>
            {report.is_compatible ? "Online" : "Interrupted"}
          </span>
        </div>

        {report.power_estimate && (
          <div className="bg-white/2 border border-white/5 p-3 rounded-xl flex justify-between items-center font-mono text-[11px]">
            <span className="text-slate-500 uppercase font-bold flex items-center gap-1.5">
              <Zap size={12} className="text-amber-400" />
              Electrical Draw
            </span>
            <span className="font-bold text-accent">{report.power_estimate} Watts</span>
          </div>
        )}

        <div>
          <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <Terminal size={11} />
            Diagnostic Bus Trace
          </h4>
          {report.issues && report.issues.length > 0 ? (
            <div className="space-y-2">
              {report.issues.map((issue, idx) => (
                <div key={idx} className="flex gap-2.5 items-start text-xs text-error bg-error/5 p-3 rounded-xl border border-error/10 font-sans leading-relaxed">
                  <span className="mt-0.5 text-[10px]">●</span>
                  <p>{issue}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-slate-400 bg-white/1 border border-white/5 p-4 rounded-xl font-sans leading-relaxed">
              All chosen tracking nodes pass socket configuration parameters, power metrics, architecture interfaces, and alignment verification specifications.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CompatibilityResult;