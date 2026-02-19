
import React, { useState } from 'react';
import { AUTOMOTIVE_HIERARCHY } from './data';
import { ComponentNode, UserMode, AppView, SubView } from './types';
import TreeNav from './components/TreeNav';
import Visualizer from './components/Visualizer';
import ResearchPanel from './components/ResearchPanel';
import AIAssistant from './components/AIAssistant';
import TimelineView from './components/TimelineView';
import MarketTrendsView from './components/MarketTrendsView';
import { 
  Search, 
  Settings2, 
  History, 
  BarChart3, 
  Box, 
  Info,
  Maximize,
  ChevronLeft,
  ChevronRight,
  User,
  Zap,
  LayoutGrid
} from 'lucide-react';

const App: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<ComponentNode | null>(null);
  const [mode, setMode] = useState<UserMode>(UserMode.ENGINEER);
  const [isExploded, setIsExploded] = useState(false);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('EXPLORER');
  const [activeSubView, setActiveSubView] = useState<SubView>('3D');

  return (
    <div className="h-screen flex flex-col bg-[#0a0a0c] text-slate-200 overflow-hidden select-none">
      {/* Top Header */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-[#0d0d0f] z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
             <div className="p-1.5 bg-cyan-600 rounded-lg">
                <Zap className="w-5 h-5 text-white fill-white" />
             </div>
             <div>
                <h1 className="text-sm font-bold tracking-[0.2em] text-white uppercase">Automotive Engineering</h1>
                <p className="text-[10px] font-mono text-slate-500 tracking-wider">KNOWLEDGE_DEEP_DIVE v4.1.0</p>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
           <div className="hidden md:flex bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 items-center gap-3">
              <Search className="w-4 h-4 text-slate-500" />
              <input 
                placeholder="Search components, materials, or failure modes..."
                className="bg-transparent border-none outline-none text-xs w-64 text-slate-300 font-medium placeholder:text-slate-600"
              />
           </div>

           <div className="flex bg-slate-950 border border-slate-800 rounded-lg p-1 gap-1">
              {(Object.keys(UserMode) as Array<keyof typeof UserMode>).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(UserMode[m])}
                  className={`px-3 py-1.5 rounded text-[10px] font-bold uppercase transition-all ${
                    mode === UserMode[m] 
                      ? 'bg-cyan-600 text-white shadow-lg' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {m}
                </button>
              ))}
           </div>
        </div>

        <div className="flex items-center gap-4">
           <button className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors">
              <Settings2 className="w-5 h-5" />
           </button>
           <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 text-slate-500" />
           </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Hierarchy */}
        <aside 
          className={`transition-all duration-300 border-r border-slate-800 flex flex-col bg-[#0d0d0f] ${
            leftPanelCollapsed ? 'w-12' : 'w-72'
          }`}
        >
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            {!leftPanelCollapsed && (
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Navigation</span>
            )}
            <button 
              onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
              className="p-1 hover:bg-slate-800 rounded transition-colors text-slate-500"
            >
              {leftPanelCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="p-2 border-b border-slate-800 flex flex-col gap-1">
             <button 
                onClick={() => setCurrentView('EXPLORER')}
                className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                  currentView === 'EXPLORER' ? 'bg-cyan-900/20 text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                }`}
             >
                <LayoutGrid className="w-4 h-4" />
                {!leftPanelCollapsed && <span className="text-xs font-medium">System Explorer</span>}
             </button>
             <button 
                onClick={() => setCurrentView('TIMELINE')}
                className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                  currentView === 'TIMELINE' ? 'bg-cyan-900/20 text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                }`}
             >
                <History className="w-4 h-4" />
                {!leftPanelCollapsed && <span className="text-xs font-medium">Evolution Timeline</span>}
             </button>
             <button 
                onClick={() => setCurrentView('MARKET')}
                className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                  currentView === 'MARKET' ? 'bg-cyan-900/20 text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                }`}
             >
                <BarChart3 className="w-4 h-4" />
                {!leftPanelCollapsed && <span className="text-xs font-medium">Market Trends</span>}
             </button>
          </div>

          {!leftPanelCollapsed && currentView === 'EXPLORER' && (
            <div className="flex-1 overflow-hidden">
               <div className="px-4 py-3 bg-slate-900/30 border-b border-slate-800">
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">ASSEMBLY_HIERARCHY</span>
               </div>
               <TreeNav 
                  data={AUTOMOTIVE_HIERARCHY} 
                  onSelect={setSelectedComponent} 
                  selectedId={selectedComponent?.id}
                />
            </div>
          )}
        </aside>

        {/* Dynamic Content Area */}
        {currentView === 'TIMELINE' ? (
          <TimelineView />
        ) : currentView === 'MARKET' ? (
          <MarketTrendsView />
        ) : (
          <>
            {/* Center Canvas: Visualizer */}
            <main className="flex-1 flex flex-col p-6 space-y-4 bg-[#0a0a0c] relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex bg-slate-950 border border-slate-800 rounded-lg p-1">
                      <button 
                        onClick={() => setActiveSubView('3D')}
                        className={`px-3 py-1.5 text-[10px] font-bold uppercase rounded transition-all ${activeSubView === '3D' ? 'bg-slate-800 text-slate-300' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        3D View
                      </button>
                      <button 
                        onClick={() => setActiveSubView('SECTIONAL')}
                        className={`px-3 py-1.5 text-[10px] font-bold uppercase rounded transition-all ${activeSubView === 'SECTIONAL' ? 'bg-slate-800 text-slate-300' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        Sectional
                      </button>
                      <button 
                        onClick={() => setActiveSubView('SANKEY')}
                        className={`px-3 py-1.5 text-[10px] font-bold uppercase rounded transition-all ${activeSubView === 'SANKEY' ? 'bg-slate-800 text-slate-300' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                        Sankey
                      </button>
                    </div>
                    <button 
                      onClick={() => setIsExploded(!isExploded)}
                      className={`px-3 py-1.5 text-[10px] font-bold uppercase border border-slate-700 rounded transition-all ${isExploded ? 'bg-cyan-600 border-cyan-500 text-white' : 'text-slate-400'}`}
                    >
                      Exploded View
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 bg-slate-950 border border-slate-800 rounded text-slate-500 hover:text-white transition-colors">
                      <Maximize className="w-4 h-4" />
                    </button>
                </div>
              </div>

              <Visualizer 
                selectedComponent={selectedComponent} 
                mode={mode} 
                isExploded={isExploded}
                subView={activeSubView}
              />

              <div className="grid grid-cols-3 gap-4 h-32">
                <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Efficiency</span>
                      <BarChart3 className="w-3 h-3 text-cyan-400" />
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold font-mono">94.2%</span>
                      <span className="text-[10px] text-green-400 mb-1">+2.4% vs 2023</span>
                    </div>
                </div>
                <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Torsional Stiffness</span>
                      <Box className="w-3 h-3 text-purple-400" />
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold font-mono">42k</span>
                      <span className="text-[10px] text-slate-400 mb-1">Nm/degree</span>
                    </div>
                </div>
                <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Safety Index</span>
                      <Info className="w-3 h-3 text-orange-400" />
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold font-mono text-green-400">EXCELLENT</span>
                    </div>
                </div>
              </div>
            </main>

            {/* Right Sidebar: Research & Analytics */}
            <aside className="w-96 border-l border-slate-800 bg-[#0d0d0f]">
              <ResearchPanel selectedComponent={selectedComponent} mode={mode} />
            </aside>
          </>
        )}
      </div>

      <AIAssistant mode={mode} selectedComponent={selectedComponent} />
    </div>
  );
};

export default App;
