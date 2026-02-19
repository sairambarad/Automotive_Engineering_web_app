
import React, { useEffect, useRef, useState } from 'react';
import { ComponentNode, UserMode, SubView } from '../types';

interface VisualizerProps {
  selectedComponent: ComponentNode | null;
  mode: UserMode;
  isExploded: boolean;
  subView: SubView;
}

const Visualizer: React.FC<VisualizerProps> = ({ selectedComponent, mode, isExploded, subView }) => {
  const [frame, setFrame] = useState(0);
  const requestRef = useRef<number>();

  const animate = (time: number) => {
    setFrame(Math.floor(time / 20));
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, []);

  // Shared SVG elements
  const Hatching = () => (
    <pattern id="hatch" patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="4" stroke="#475569" strokeWidth="1" />
    </pattern>
  );

  // 1. POWERTRAIN (ICE): Piston/Crank Dynamics & Sectional
  const renderPistonSimulation = () => {
    const angle = (frame * 0.05) % (Math.PI * 2);
    const rodLength = 150;
    const crankRadius = 50;
    const crankX = 200 + Math.cos(angle) * crankRadius;
    const crankY = 400 + Math.sin(angle) * crankRadius;
    const pistonY = 400 - (crankRadius * Math.cos(angle) + Math.sqrt(Math.pow(rodLength, 2) - Math.pow(crankRadius * Math.sin(angle), 2)));

    if (subView === 'SECTIONAL') {
      return (
        <svg viewBox="0 0 400 600" className="w-full h-full">
          <Hatching />
          {/* Engine Block Section */}
          <rect x="80" y="50" width="40" height="400" fill="url(#hatch)" />
          <rect x="280" y="50" width="40" height="400" fill="url(#hatch)" />
          {/* Cylinder Liner */}
          <line x1="120" y1="50" x2="120" y2="450" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,2" />
          <line x1="280" y1="50" x2="280" y2="450" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,2" />
          {/* Piston Rings Section */}
          <rect x="125" y={pistonY - 30} width="150" height="60" fill="#1e293b" stroke="#475569" />
          <rect x="125" y={pistonY - 25} width="150" height="2" fill="cyan" />
          <rect x="125" y={pistonY - 15} width="150" height="2" fill="cyan" />
          {/* Valve Section Preview */}
          <path d="M 160 50 L 160 80 M 140 80 L 180 80" stroke="#64748b" strokeWidth="4" />
          <path d="M 240 50 L 240 80 M 220 80 L 260 80" stroke="#64748b" strokeWidth="4" />
          <text x="200" y="30" textAnchor="middle" className="text-[10px] font-mono fill-slate-500">CYLINDER_HEAD_PLANE</text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 400 600" className="w-full h-full">
        <defs>
          <linearGradient id="metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <radialGradient id="combustion">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="120" y1="100" x2="120" y2="350" stroke="#334155" strokeWidth="4" />
        <line x1="280" y1="100" x2="280" y2="350" stroke="#334155" strokeWidth="4" />
        <circle cx="200" cy="400" r="10" fill="#64748b" />
        <line x1="200" y1="400" x2={crankX} y2={crankY} stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
        <line x1={crankX} y1={crankY} x2="200" y2={pistonY} stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
        <rect x="125" y={pistonY - 40} width="150" height="80" fill="url(#metal)" rx="4" />
        {Math.cos(angle) < -0.9 && (
          <circle cx="200" cy={pistonY - 60} r="40" fill="url(#combustion)" className="animate-pulse" />
        )}
      </svg>
    );
  };

  // 2. POWERTRAIN (EV): Motor flux & Sectional
  const renderMotorFlux = () => {
    const angle = (frame * 0.1) % (Math.PI * 2);
    if (subView === 'SECTIONAL') {
      return (
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <Hatching />
          {/* Stator Housing Section */}
          <circle cx="200" cy="200" r="180" fill="none" stroke="url(#hatch)" strokeWidth="20" />
          {/* Stator Teeth / Slots */}
          {[...Array(24)].map((_, i) => (
            <rect 
              key={i} 
              x="195" y="40" width="10" height="40" 
              fill="#1e293b" stroke="#475569" 
              transform={`rotate(${i * 15}, 200, 200)`} 
            />
          ))}
          {/* Winding Cross Section */}
          {[...Array(24)].map((_, i) => (
            <circle 
              key={i} 
              cx="200" cy="60" r="3" 
              fill="orange" opacity="0.8"
              transform={`rotate(${i * 15}, 200, 200)`} 
            />
          ))}
          {/* Rotor Section */}
          <circle cx="200" cy="200" r="120" fill="#0d0d0f" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
          <rect x="190" y="80" width="20" height="10" fill="cyan" transform={`rotate(${angle * 57.3}, 200, 200)`} />
          <text x="200" y="205" textAnchor="middle" className="text-[10px] font-mono fill-cyan-400">IPMSM_ROTOR_PLANE</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <circle cx="200" cy="200" r="160" fill="none" stroke="#1e293b" strokeWidth="40" />
        <g transform={`rotate(${angle * 57.3}, 200, 200)`}>
          <path d="M 120 200 L 280 200" stroke="#334155" strokeWidth="20" strokeLinecap="round" />
          <path d="M 200 120 L 200 280" stroke="#334155" strokeWidth="20" strokeLinecap="round" />
        </g>
        {[0, 120, 240].map(p => (
          <circle 
            key={p} 
            cx={200 + Math.cos((p + frame * 2) * Math.PI / 180) * 160} 
            cy={200 + Math.sin((p + frame * 2) * Math.PI / 180) * 160} 
            r="10" 
            fill="cyan" 
            className="animate-ping" 
          />
        ))}
      </svg>
    );
  };

  // 3. TRANSMISSION: Gears & Sectional
  const renderGearMeshing = () => {
    const angle = (frame * 0.03) % (Math.PI * 2);
    if (subView === 'SECTIONAL') {
      return (
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <Hatching />
          {/* Main Shaft Section */}
          <rect x="50" y="190" width="300" height="20" fill="#334155" stroke="#475569" />
          {/* Gear Side View Cutaway */}
          <rect x="120" y="140" width="15" height="120" fill="url(#hatch)" stroke="#475569" />
          <rect x="240" y="100" width="15" height="200" fill="url(#hatch)" stroke="#475569" />
          {/* Bearings */}
          <rect x="70" y="185" width="20" height="30" rx="2" fill="#1e293b" stroke="cyan" opacity="0.5" />
          <rect x="310" y="185" width="20" height="30" rx="2" fill="#1e293b" stroke="cyan" opacity="0.5" />
          <text x="200" y="230" textAnchor="middle" className="text-[10px] font-mono fill-slate-500">SHAFT_AXIS_PLANE</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <g transform={`rotate(${angle * 57.3}, 200, 200)`}>
          <circle cx="200" cy="200" r="80" fill="none" stroke="#475569" strokeWidth="15" strokeDasharray="12 4" />
        </g>
        <g transform={`rotate(${-angle * 114.6}, 320, 200)`}>
           <circle cx="320" cy="200" r="40" fill="none" stroke="#94a3b8" strokeWidth="10" strokeDasharray="8 4" />
        </g>
        <text x="200" y="205" textAnchor="middle" className="text-[10px] font-mono fill-cyan-400">GEAR RATIO 1:2.4</text>
      </svg>
    );
  };

  // 4. CHASSIS: Braking & Sectional
  const renderBraking = () => {
    const heat = Math.min(100, Math.max(20, 60 + Math.sin(frame * 0.05) * 40));
    if (subView === 'SECTIONAL') {
      return (
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <Hatching />
          {/* Brake Disc Side Section */}
          <rect x="190" y="50" width="20" height="300" fill="url(#hatch)" stroke="#475569" />
          <rect x="195" y="80" width="10" height="240" fill="#0a0a0c" stroke="#334155" /> {/* Venting Vane */}
          {/* Caliper Section */}
          <path d="M 140 120 L 260 120 L 260 280 L 140 280 Z" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="5,2" />
          <rect x="160" y="150" width="30" height="100" fill="#334155" /> {/* Piston A */}
          <rect x="210" y="150" width="30" height="100" fill="#334155" /> {/* Piston B */}
          <text x="200" y="380" textAnchor="middle" className="text-[10px] font-mono fill-slate-500">RADIAL_CROSS_SECTION</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <circle cx="200" cy="200" r="140" fill="none" stroke="#1e293b" strokeWidth="2" />
        <circle 
          cx="200" cy="200" r="120" 
          fill="none" 
          stroke={`rgb(255, ${255 - heat * 2}, ${255 - heat * 2})`} 
          strokeWidth="60" 
          opacity={heat / 100} 
        />
        <rect x="280" y="140" width="60" height="120" fill="#334155" rx="4" />
        <text x="200" y="205" textAnchor="middle" className="text-[10px] font-mono fill-red-400">DISC TEMP: {(heat * 8).toFixed(0)}°C</text>
      </svg>
    );
  };

  // 5. BODY: Aero & Sectional
  const renderAerodynamics = () => {
    if (subView === 'SECTIONAL') {
      return (
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <Hatching />
          {/* Body Panel Cross Section */}
          <path d="M 50 250 Q 150 150 350 250" fill="none" stroke="url(#hatch)" strokeWidth="10" />
          {/* Internal Bracing */}
          <line x1="150" y1="200" x2="150" y2="300" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
          <line x1="250" y1="210" x2="250" y2="300" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
          <text x="200" y="340" textAnchor="middle" className="text-[10px] font-mono fill-slate-500">BIW_SHELL_SECTION</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <path d="M 50 250 Q 150 150 350 250 L 350 300 L 50 300 Z" fill="#1e293b" stroke="#334155" />
        {[0, 1, 2, 3, 4].map(i => (
          <path 
            key={i} 
            d={`M -50 ${180 + i * 20} Q 150 ${100 + i * 15} 450 ${180 + i * 20}`} 
            stroke="cyan" 
            strokeWidth="1" 
            strokeDasharray="10 20" 
            opacity="0.5"
          >
            <animate attributeName="stroke-dashoffset" from="30" to="0" dur="1s" repeatCount="indefinite" />
          </path>
        ))}
        <text x="200" y="340" textAnchor="middle" className="text-[10px] font-mono fill-cyan-400">Cd: 0.24 | V: 120 km/h</text>
      </svg>
    );
  };

  // 6. BATTERY: Exploded & Sectional
  const renderBatteryExploded = () => {
    if (subView === 'SECTIONAL') {
      return (
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <Hatching />
          {/* Prismatic Cell Section */}
          <rect x="100" y="50" width="200" height="300" fill="none" stroke="#475569" strokeWidth="2" />
          {[...Array(12)].map((_, i) => (
            <line 
              key={i} 
              x1="110" y1={70 + i * 25} x2="290" y2={70 + i * 25} 
              stroke={i % 2 === 0 ? "cyan" : "orange"} 
              strokeWidth="2" 
              opacity="0.6"
            />
          ))}
          <text x="200" y="380" textAnchor="middle" className="text-[10px] font-mono fill-slate-500">CELL_LAYER_STACK</text>
        </svg>
      );
    }
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="grid grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className={`w-32 h-48 border-2 border-cyan-500/30 rounded-lg bg-cyan-900/10 flex flex-col items-center justify-center gap-2 transform transition-all duration-700 ${isExploded ? `translate-y-${i * 10} opacity-80 scale-110` : 'translate-y-0 opacity-100'}`}>
               <div className="w-16 h-24 bg-cyan-500/20 rounded border border-cyan-400/50 relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 right-0 bg-cyan-400/40" style={{ height: '70%' }}></div>
               </div>
               <span className="text-[10px] font-mono uppercase">Module {i}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderVisualContent = () => {
    if (!selectedComponent) return null;
    const id = selectedComponent.id.toLowerCase();
    
    if (id.includes('piston') || id.includes('crank') || id.includes('rod') || id.includes('engine')) return renderPistonSimulation();
    if (id.includes('motor') || id.includes('rotor') || id.includes('stator') || id.includes('flux')) return renderMotorFlux();
    if (id.includes('transmission') || id.includes('gear') || id.includes('differential')) return renderGearMeshing();
    if (id.includes('brake') || id.includes('caliper') || id.includes('abs')) return renderBraking();
    if (id.includes('aerodynamic') || id.includes('body') || id.includes('monocoque') || id.includes('crash')) return renderAerodynamics();
    if (id.includes('battery') || id.includes('cell')) return renderBatteryExploded();

    // Generic fallback for Sectional
    if (subView === 'SECTIONAL') {
      return (
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <Hatching />
          <rect x="100" y="100" width="200" height="200" fill="url(#hatch)" stroke="#475569" strokeWidth="2" />
          <line x1="200" y1="50" x2="200" y2="350" stroke="cyan" strokeWidth="1" strokeDasharray="10,5" />
          <text x="200" y="80" textAnchor="middle" className="text-[10px] font-mono fill-cyan-400">GENERIC_SECTIONAL_ACTIVE</text>
        </svg>
      );
    }

    return (
      <div className="flex flex-col items-center gap-4">
         <div className="w-64 h-64 border-2 border-dashed border-slate-700 rounded-full flex items-center justify-center relative">
            <div className="w-48 h-48 border-2 border-cyan-500/20 rounded-full animate-spin [animation-duration:15s]"></div>
            <div className="w-32 h-32 border border-blue-400/30 rounded-full absolute animate-pulse"></div>
            <Cpu className="w-12 h-12 text-cyan-400" />
         </div>
         <div className="text-center">
            <h3 className="text-xl font-bold text-slate-300 uppercase tracking-tighter">{selectedComponent.name}</h3>
            <p className="text-xs text-slate-500 max-w-xs mt-2 font-mono">CAD_REPRESENTATION: READY</p>
         </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-[#0d0d0f] relative overflow-hidden blueprint-grid rounded-xl border border-slate-800 flex items-center justify-center">
      <div className="absolute top-4 left-4 text-[10px] font-mono text-slate-500 flex flex-col gap-1 z-10 bg-black/40 p-2 rounded border border-slate-800 backdrop-blur">
        <span>VIEWPORT: {selectedComponent?.name || 'GLOBAL_SCAN'}</span>
        <span>LEVEL: {selectedComponent?.level || 'NULL'}</span>
        <span>VIEW_MODE: {subView}</span>
        <span>STATUS: SIMULATION_ACTIVE</span>
      </div>

      <div className="w-full h-full flex items-center justify-center p-8">
        {!selectedComponent ? (
          <div className="text-center text-slate-600 animate-pulse">
            <Cpu className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase">Initialize Vehicle Deep Dive</p>
          </div>
        ) : renderVisualContent()}
      </div>

      {mode === UserMode.ENGINEER && (
        <div className="absolute bottom-4 right-4 flex gap-4 z-10">
          <div className="bg-black/60 backdrop-blur border border-slate-700 p-3 rounded-lg text-[10px] font-mono text-cyan-400 min-w-[140px]">
            <div className="border-b border-slate-800 pb-1 mb-1 font-bold">TELEMETRY_DATA</div>
            <div className="flex justify-between"><span>CPU_LOAD:</span> <span>12%</span></div>
            <div className="flex justify-between"><span>LATENCY:</span> <span>0.8ms</span></div>
          </div>
          <div className="bg-black/60 backdrop-blur border border-slate-700 p-3 rounded-lg text-[10px] font-mono text-orange-400 min-w-[140px]">
            <div className="border-b border-slate-800 pb-1 mb-1 font-bold">PHYSICS_ENGINE</div>
            <div className="flex justify-between"><span>GRAVITY:</span> <span>9.81m/s²</span></div>
            <div className="flex justify-between"><span>AIR_DENS:</span> <span>1.225kg/m³</span></div>
          </div>
        </div>
      )}
    </div>
  );
};

const Cpu = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6v6H9z" /><path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" /><path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" />
  </svg>
);

export default Visualizer;
