
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Minimize2, Maximize2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { askEngineeringAssistant } from '../geminiService';
import { UserMode, ComponentNode } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIAssistantProps {
  mode: UserMode;
  selectedComponent: ComponentNode | null;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ mode, selectedComponent }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMsg = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await askEngineeringAssistant(
      userMsg,
      selectedComponent?.name || 'General Automotive Systems',
      mode
    );

    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isOpen ? 'w-96' : 'w-14'}`}>
      {isOpen ? (
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col h-[550px] overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-xs font-bold tracking-widest uppercase text-slate-300">Engineering Assistant</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-slate-300 p-1">
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.length === 0 && (
              <div className="text-center mt-10 space-y-4">
                <Bot className="w-12 h-12 text-slate-700 mx-auto" />
                <div className="space-y-2">
                  <p className="text-sm text-slate-300 font-bold uppercase tracking-tighter">Diagnostic Link Established</p>
                  <p className="text-xs text-slate-500 max-w-[200px] mx-auto">Query the system regarding {selectedComponent?.name || 'automotive architectures'}.</p>
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-4 rounded-2xl leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-cyan-600 text-white rounded-br-none shadow-lg' 
                    : 'bg-slate-800 text-slate-300 rounded-bl-none border border-slate-700'
                }`}>
                  {msg.role === 'user' ? (
                    <p className="text-xs">{msg.content}</p>
                  ) : (
                    <div className="prose-ai">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800/50 p-4 rounded-2xl rounded-bl-none border border-slate-700/50 flex items-center gap-3">
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                  <span className="text-[10px] text-slate-500 uppercase font-mono tracking-widest">Compiling Engineering Data...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-950/50 border-t border-slate-800 flex gap-2">
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query technical systems..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-cyan-500 outline-none placeholder:text-slate-600 text-slate-200"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-cyan-600 hover:bg-cyan-500 p-2.5 rounded-xl transition-all shadow-lg shadow-cyan-900/20 disabled:opacity-50 active:scale-95 flex items-center justify-center"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-cyan-600 hover:bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(8,145,178,0.4)] transform hover:scale-105 transition-all group relative"
        >
          <Bot className="w-6 h-6 text-white" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-[#0a0a0c] rounded-full"></div>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;