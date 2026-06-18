import React from "react";
import { Edit2, Trash2, Cpu, SquareStack } from "lucide-react";

function ComponentCard({ item, onClick, onEdit, onDelete }) {
  return (
    <div 
      onClick={() => onClick?.(item)}
      className="glass-panel rounded-2xl p-5 hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col justify-between group shadow-sm"
    >
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <div className="max-w-47.5">
            <span className="text-[9px] font-mono tracking-widest text-primary uppercase font-bold flex items-center gap-1">
              <SquareStack size={10} />
              {item.category} Vector
            </span>
            <h3 className="font-bold text-base text-white mt-1 group-hover:text-primary transition-colors truncate">
              {item.name}
            </h3>
          </div>
          <span className="text-[9px] font-mono text-slate-500 tracking-wider">REF_ID_{item.id}</span>
        </div>
        
        <div className="flex flex-wrap gap-1">
          <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] text-slate-400 border border-white/5 font-mono">{item.brand}</span>
          {item.capacity && <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] text-slate-400 border border-white/5 font-mono">{item.capacity}</span>}
        </div>
      </div>

      <div className="flex justify-between items-center mt-6 pt-3 border-t border-white/5">
        <span className="font-mono font-bold text-primary text-sm">₹{Number(item.price).toLocaleString()}</span>
        
        {(onEdit || onDelete) && (
          <div className="flex gap-1 opacity-30 group-hover:opacity-100 transition-opacity">
            {onEdit && (
              <button className="p-1 hover:bg-white/5 rounded text-slate-400 hover:text-white" onClick={(e) => { e.stopPropagation(); onEdit(item); }}>
                <Edit2 size={11} />
              </button>
            )}
            {onDelete && (
              <button className="p-1 hover:bg-error/10 text-slate-400 hover:text-error" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}>
                <Trash2 size={11} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ComponentCard;