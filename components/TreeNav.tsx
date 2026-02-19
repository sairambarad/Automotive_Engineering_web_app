
import React, { useState } from 'react';
import { ComponentNode } from '../types';
import { ChevronRight, ChevronDown, Package, Settings, Cpu, Layers } from 'lucide-react';

interface TreeNavProps {
  data: ComponentNode[];
  onSelect: (node: ComponentNode) => void;
  selectedId?: string;
}

const TreeNav: React.FC<TreeNavProps> = ({ data, onSelect, selectedId }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getIcon = (level: string) => {
    switch (level) {
      case 'SYSTEM': return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 'SUBSYSTEM': return <Layers className="w-4 h-4 text-blue-400" />;
      case 'ASSEMBLY': return <Package className="w-4 h-4 text-indigo-400" />;
      default: return <Settings className="w-4 h-4 text-slate-400" />;
    }
  };

  const renderNode = (node: ComponentNode, depth: number = 0) => {
    const isExpanded = expanded[node.id];
    const isSelected = selectedId === node.id;

    return (
      <div key={node.id} className="select-none">
        <div 
          className={`group flex items-center py-1.5 px-2 rounded-md cursor-pointer transition-colors ${
            isSelected ? 'bg-cyan-900/40 text-cyan-100' : 'hover:bg-slate-800/50 text-slate-300'
          }`}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
          onClick={() => onSelect(node)}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {node.children && node.children.length > 0 ? (
              <button 
                onClick={(e) => toggleExpand(node.id, e)}
                className="p-0.5 hover:bg-slate-700 rounded"
              >
                {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            ) : (
              <div className="w-4.5" />
            )}
            {getIcon(node.level)}
            <span className={`truncate text-xs font-medium tracking-tight ${isSelected ? 'text-cyan-300' : ''}`}>
              {node.name}
            </span>
          </div>
          <span className="text-[10px] opacity-0 group-hover:opacity-60 font-mono ml-2 uppercase">
            {node.level.split('-')[0]}
          </span>
        </div>
        
        {isExpanded && node.children && (
          <div className="mt-0.5 border-l border-slate-800/50 ml-[18px]">
            {node.children.map(child => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full overflow-y-auto py-4 space-y-1">
      {data.map(node => renderNode(node))}
    </div>
  );
};

export default TreeNav;
