import React from "react";
import { Edit2, Trash2, Cpu, CreditCard } from "lucide-react";

function BuildCard({ build, onEdit, onDelete }) {
  const calculateTotalCost = () => {
    const components = [build.cpu, build.gpu, build.motherboard, build.ram, build.storage, build.psu, build.cabinet];
    return components.reduce((sum, item) => sum + Number(item?.price || 0), 0);
  };

  const hardwareRows = [
    { label: "Processor Unit", name: build.cpu_name || build.cpu?.name },
    { label: "Graphics Accelerator", name: build.gpu_name || build.gpu?.name },
    { label: "Motherboard Core", name: build.motherboard_name || build.motherboard?.name },
    { label: "Memory Module Array", name: build.ram_name || build.ram?.name },
    { label: "Storage Pipeline", name: build.storage_name || build.storage?.name },
    { label: "Power Distribution", name: build.psu_name || build.psu?.name },
    { label: "Chassis Enclosure", name: build.cabinet_name || build.cabinet?.name },
  ];

  return (
    <div className="glass-panel rounded-2xl overflow-hidden hover:border-primary/20 transition-all duration-300 group shadow-lg flex flex-col justify-between">
      <div className="p-5 border-b border-white/5 bg-white/1 flex justify-between items-center gap-4">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight group-hover:text-primary transition-colors line-clamp-1">
            {build.name}
          </h3>
          <span className="text-[9px] font-mono text-slate-500 block mt-0.5 uppercase tracking-wider">
            MATRIX NO. {build.id}
          </span>
        </div>
        
        <div className="flex gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
          <button className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white" onClick={() => onEdit?.(build)}>
            <Edit2 size={12} />
          </button>
          <button className="p-1.5 hover:bg-error/10 rounded-lg text-slate-400 hover:text-error" onClick={() => onDelete?.(build.id)}>
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 divide-y divide-white/5 text-[11px] font-mono">
          {hardwareRows.map((row, i) => (
            <div key={i} className="flex justify-between items-center py-2.5">
              <span className="text-slate-500 text-[10px] uppercase font-bold">{row.label}</span>
              <span className="text-slate-300 font-sans font-medium text-right max-w-40 truncate">
                {row.name || "Vacant Port"}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white/1 p-3 rounded-xl border border-white/5 flex justify-between items-center">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Total Evaluation</span>
          <span className="font-mono text-primary font-bold text-sm">
            {calculateTotalCost() > 0 ? `₹${calculateTotalCost().toLocaleString()}` : "Variable Value"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default BuildCard;