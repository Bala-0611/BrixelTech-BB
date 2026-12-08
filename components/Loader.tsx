
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-3 py-6 select-none">
      <div className="relative w-8 h-8 flex items-center justify-center">
        {/* Micro 4-block geometric assembly */}
        <div className="grid grid-cols-2 gap-1 w-6 h-6 animate-pulse">
          <div className="w-2.5 h-2.5 rounded-sm bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
          <div className="w-2.5 h-2.5 rounded-sm bg-blue-500/80 border border-white/10"></div>
          <div className="w-2.5 h-2.5 rounded-sm bg-blue-500/80 border border-white/10"></div>
          <div className="w-2.5 h-2.5 rounded-sm bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
        </div>
      </div>
      <span className="text-[10px] font-mono tracking-[0.2em] text-white/40 uppercase">
        Loading...
      </span>
    </div>
  );
};

export default Loader;