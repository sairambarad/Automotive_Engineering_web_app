
import React from 'react';
import { ComponentNode, UserMode } from '../types';
import { AlertTriangle, Hammer, Ruler, Zap, Info, ChevronRight } from 'lucide-react';

interface ResearchPanelProps {
  selectedComponent: ComponentNode | null;
  mode: UserMode;
}

const ResearchPanel: React.FC<ResearchPanelProps> = ({ selectedComponent, mode }) => {
  if (!selectedComponent) {
    return (
      <div className="h-full flex items-center justify-center text-slate-600 p-8 text-center border-l border-slate-800 bg-[#0d0d0f]">
        <div className="space-y-4">
          <Info className="w-10 h-10 mx-auto opacity-20" />
          <p className="text-xs uppercase tracking-widest font-mono">Select a component to view engineering metrics</p>
        </div>
      </div>
    );
  }

  const { specs } = selectedComponent;

  return (
    <div className="h-full overflow-y-auto bg-[#0a0a0c] p-6 space-y-8 border-l border-slate-800">
      <header className="space-y-3">
        <div className="flex items-center gap-2">
           <div className="px-2 py-0.5 bg-cyan-900/30 text-cyan-400 rounded text-[10px] font-mono font-bold uppercase tracking-wider">
             {selectedComponent.level}
           </div>
           <div className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded text-[10px] font-mono uppercase tracking-wider">
             ID: {selectedComponent.id.toUpperCase()}
           </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-100 leading-tight">{selectedComponent.name}</h2>
        <p className="text-sm text-slate-400 leading-relaxed font-medium">{selectedComponent.description}</p>
      </header>

      {mode !== UserMode.KID && (
        <>
          <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Ruler className="w-3.5 h-3.5" /> Technical Specification
            </h3>
            {specs ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg hover:border-slate-700 transition-colors">
                  <div className="text-[10px] text-slate-500 uppercase mb-1 font-mono">Material Class</div>
                  <div className="text-sm font-semibold text-slate-200">{specs.material}</div>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg hover:border-slate-700 transition-colors">
                  <div className="text-[10px] text-slate-500 uppercase mb-1 font-mono">Mfg. Method</div>
                  <div className="text-sm font-semibold text-slate-200">{specs.manufacturing}</div>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg hover:border-slate-700 transition-colors">
                  <div className="text-[10px] text-slate-500 uppercase mb-1 font-mono">Component Mass</div>
                  <div className="text-sm font-semibold text-slate-200">{specs.weight_kg} kg</div>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg hover:border-slate-700 transition-colors">
                  <div className="text-[10px] text-slate-500 uppercase mb-1 font-mono">Safety Factor</div>
                  <div className="text-sm font-semibold text-slate-200">1.8 (Nominal)</div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-lg text-xs text-slate-500 italic">
                Detailed technical metrics for this assembly level are defined at the part level.
              </div>
            )}
          </section>

          {specs?.failure_modes && (
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" /> Failure Mode Analysis (FMEA)
              </h3>
              <ul className="space-y-2">
                {specs.failure_modes.map((mode, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs bg-red-950/10 border border-red-900/20 p-2.5 rounded text-red-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_red]" />
                    <span className="font-medium">{mode}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      {mode === UserMode.ENGINEER && (
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" /> Engineering R&D
          </h3>
          <div className="bg-blue-950/10 border border-blue-900/30 p-4 rounded-xl space-y-4">
            <div className="flex items-start gap-3">
               <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
               <p className="text-xs text-blue-200/80 leading-relaxed italic">
                 "Component is a candidate for additive manufacturing (3D Printing) to reduce part count and consolidate assembly joints."
               </p>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold py-2 rounded-lg uppercase tracking-wider transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
                Simulate Load <ChevronRight className="w-3 h-3" />
              </button>
              <button className="flex-1 border border-blue-700 hover:bg-blue-900/30 text-blue-300 text-[10px] font-bold py-2 rounded-lg uppercase tracking-wider transition-colors">
                LCA Analysis
              </button>
            </div>
          </div>
        </section>
      )}

      {mode === UserMode.KID && (
        <div className="p-6 bg-yellow-500/10 border-2 border-yellow-500/30 rounded-3xl space-y-3">
          <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center text-2xl">💡</div>
          <h3 className="text-lg font-bold text-yellow-500">Cool Fact!</h3>
          <p className="text-sm text-yellow-200/80 leading-relaxed font-medium">
            {selectedComponent.id.includes('piston') 
              ? "This part is like a jumper! It moves up and down thousands of times every minute to make the car move. It's super strong!" 
              : "Every single piece of a car works together like a big team. Without this part, the car might feel sleepy!"}
          </p>
        </div>
      )}
    </div>
  );
};

export default ResearchPanel;
