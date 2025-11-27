import React from "react";
import { useAoiStore } from "../store/aoiStore";

export const Sidebar: React.FC = () => {
  const { aois, selectedAoiId, selectAoi } = useAoiStore();

  return (
    <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col">
      <div className="px-4 py-3 border-b border-slate-800">
        <h2 className="text-sm font-semibold tracking-wide">
          Areas of Interest
        </h2>
        <p className="text-xs text-slate-400">
          Select or draw an AOI on the map.
        </p>
      </div>

      <div className="flex-1 overflow-auto">
        {aois.length === 0 && (
          <p className="p-4 text-xs text-slate-500">
            No AOIs yet. Use the drawing tools on the map to create one.
          </p>
        )}

        <ul className="p-2 space-y-1">
          {aois.map((aoi) => (
            <li key={aoi.id}>
              <button
                onClick={() => selectAoi(aoi.id)}
                className={`w-full text-left px-3 py-2 rounded text-xs ${
                  selectedAoiId === aoi.id
                    ? "bg-emerald-600/20 border border-emerald-500 text-emerald-100"
                    : "bg-slate-800/60 hover:bg-slate-700"
                }`}
                data-testid={`aoi-item-${aoi.id}`}
              >
                <div className="font-medium">{aoi.name}</div>
                {aoi.description && (
                  <div className="text-[10px] text-slate-400">
                    {aoi.description}
                  </div>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
