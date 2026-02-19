
import React from 'react';
import { ADOPTION_TRENDS, REGIONAL_BEV_DATA, BATTERY_COST_DATA } from '../data';
// Added missing Info import from lucide-react
import { BarChart3, TrendingDown, Globe, Zap, ArrowUpRight, DollarSign, Info } from 'lucide-react';

const MarketTrendsView: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0c] p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-white flex items-center gap-4">
          <BarChart3 className="w-8 h-8 text-cyan-500" />
          Industrial Adoption Analytics
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Monitoring the global transition from traditional ICE vehicles to high-efficiency BEV platforms. 
          Real-time forecasting based on battery cost trajectories and regional regulation.
        </p>
      </header>

      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar space-y-8">
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between blueprint-grid">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Global EV Share</span>
              <Globe className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold text-white">15.4%</div>
              <div className="text-xs text-green-400 flex items-center gap-1 font-mono">
                <ArrowUpRight className="w-3 h-3" /> +4.2% YOY
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between blueprint-grid">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Avg Battery Cost</span>
              <DollarSign className="w-4 h-4 text-green-400" />
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold text-white">$125/kWh</div>
              <div className="text-xs text-blue-400 flex items-center gap-1 font-mono">
                <TrendingDown className="w-3 h-3" /> -12% YOY
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between blueprint-grid">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">R&D Intensity</span>
              <Zap className="w-4 h-4 text-yellow-400" />
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold text-white">82%</div>
              <div className="text-xs text-slate-500 font-mono">Focus on EV Powertrain</div>
            </div>
          </div>
        </div>

        {/* Global Adoption Line Chart (SVG Implementation) */}
        <div className="bg-slate-900/30 border border-slate-800 p-8 rounded-3xl space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-100 uppercase tracking-tighter">Powertrain Adoption Forecast (2020-2030)</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-slate-600 rounded-sm"></div>
                <span className="text-[10px] text-slate-500 font-mono">ICE</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-500 rounded-sm"></div>
                <span className="text-[10px] text-slate-500 font-mono">BEV</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-400 rounded-sm"></div>
                <span className="text-[10px] text-slate-500 font-mono">HEV</span>
              </div>
            </div>
          </div>

          <div className="h-64 w-full relative">
            <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
              {/* BEV Curve (Cyan) */}
              <path 
                d={`M 0 280 ${ADOPTION_TRENDS.map((t, i) => `L ${i * 200} ${280 - (t.bev * 2.5)}`).join(' ')}`}
                fill="none" stroke="#06b6d4" strokeWidth="4" strokeLinejoin="round"
              />
              {/* ICE Curve (Slate) */}
              <path 
                d={`M 0 10 ${ADOPTION_TRENDS.map((t, i) => `L ${i * 200} ${280 - (t.ice * 2.5)}`).join(' ')}`}
                fill="none" stroke="#475569" strokeWidth="4" strokeDasharray="8 4" strokeLinejoin="round"
              />
              {/* HEV Curve (Blue) */}
              <path 
                d={`M 0 260 ${ADOPTION_TRENDS.map((t, i) => `L ${i * 200} ${280 - (t.hev * 2.5)}`).join(' ')}`}
                fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinejoin="round"
              />
              
              {/* Data Points */}
              {ADOPTION_TRENDS.map((t, i) => (
                <circle key={i} cx={i * 200} cy={280 - (t.bev * 2.5)} r="5" fill="#06b6d4" />
              ))}
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2 text-[10px] font-mono text-slate-600">
              {ADOPTION_TRENDS.map(t => <span key={t.year}>{t.year}</span>)}
            </div>
          </div>
        </div>

        {/* Regional Data & Battery Cost */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Regional BEV Share */}
          <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl space-y-6">
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">Regional BEV Penetration</h3>
            <div className="space-y-4">
              {REGIONAL_BEV_DATA.map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-slate-400">{item.region}</span>
                    <span className="text-cyan-400">{item.share}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-600 rounded-full" style={{ width: `${item.share}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Battery Cost Curve */}
          <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl space-y-6">
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">Battery Pack Cost Evolution ($/kWh)</h3>
            <div className="flex items-end h-32 gap-4">
              {BATTERY_COST_DATA.map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-slate-800/50 rounded-t-md relative group">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-green-900/40 border-t border-green-500/50 transition-all duration-1000"
                      style={{ height: `${(item.cost / 1100) * 100}%` }}
                    ></div>
                    <div className="h-full w-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] font-mono text-white">${item.cost}</span>
                    </div>
                    <div className="h-24"></div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-600">{item.year}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 italic text-center font-mono">
              [CRITICAL_THRESHOLD: $100/kWh - Predicted Price Parity with ICE]
            </p>
          </div>
        </div>

        {/* Regulatory Overlay Section */}
        <div className="p-8 border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-center gap-4 bg-slate-900/10">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center">
            <Info className="w-8 h-8 text-slate-600" />
          </div>
          <div className="max-w-md">
            <h3 className="text-lg font-bold text-slate-300">Emissions Regulations Overlay</h3>
            <p className="text-sm text-slate-500 font-mono mt-2">
              Euro 7 (2025), EPA Tier 4, and China 6b standards are currently integrated into the adoption forecast model. 
              Toggle regional regulatory shifts to observe scenario impacts.
            </p>
          </div>
          <button className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg border border-slate-700 transition-all">
            MANAGE_REGULATORY_SCENARIOS
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketTrendsView;
