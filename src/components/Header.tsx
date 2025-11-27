import React from "react";

export const Header: React.FC = () => {
  return (
    <header className="h-14 px-4 flex items-center justify-between border-b border-slate-800 bg-slate-900">
      <div className="flex items-center gap-2">
        <span className="h-6 w-6 rounded bg-emerald-500" />
        <span className="font-semibold tracking-wide">AOI Creation</span>
      </div>
      <div className="text-xs text-slate-400">
        Satellite / Drone Imagery • NRW WMS
      </div>
    </header>
  );
};
