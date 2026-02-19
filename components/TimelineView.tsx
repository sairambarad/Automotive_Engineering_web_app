
import React from 'react';
import { EVOLUTION_TIMELINE } from '../data';
import { Clock, TrendingUp, Zap, ShieldCheck } from 'lucide-react';

const TimelineView: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'POWERTRAIN': return <Zap className="w-4 h-4 text-cyan-400" />;
      case 'SAFETY': return <ShieldCheck className="w-4 h-4 text-red-400" />;
      case 'ELECTRONICS': return <Clock className="w-4 h-4 text-purple-400" />;
      default: return <TrendingUp className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#0d0d0f] p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-white flex items-center gap-4">
          <Clock className="w-8 h-8 text-cyan-500" />
          Automotive Engineering Evolution
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          From the first patent-motorwagen to solid-state energy storage, explore the technological breakthroughs 
          that redefined human mobility.
        </p>
      </header>

      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
        <div className="relative border-l border-slate-800 ml-4 pl-12 py-8 space-y-12">
          {EVOLUTION_TIMELINE.map((milestone, index) => (
            <div key={index} className="relative group">
              {/* Timeline Dot */}
              <div className="absolute -left-[57px] top-1 w-10 h-10 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-cyan-500 group-hover:bg-cyan-900/20 transition-all">
                <span className="text-[10px] font-bold text-slate-500 group-hover:text-cyan-400">
                  {index + 1}
                </span>
              </div>

              {/* Milestone Card */}
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 hover:bg-slate-900/80 transition-all backdrop-blur-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <span className="text-2xl font-mono font-bold text-cyan-400 leading-none">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-bold text-slate-100">{milestone.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700">
                    {getCategoryIcon(milestone.category)}
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {milestone.category}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                  {milestone.description}
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800/50">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-xs font-mono text-slate-300">
                      Impact: {milestone.impact}
                    </span>
                  </div>
                </div>
              </div>

              {/* Connector line for student mode aesthetics */}
              <div className="absolute -left-[12px] top-5 w-12 h-[1px] bg-slate-800 group-hover:bg-cyan-900 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimelineView;
