import React, { useState, useEffect, useRef } from 'react';
import { Play, Copy, Check, Terminal, FileCode, MessageSquare, MousePointer2, RefreshCw, AlertCircle, Zap, ArrowRightLeft } from 'lucide-react';
import { DemoState } from '../types';

const INITIAL_CODE = `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`;

const REFACTORED_CODE = `const calculateTotal = (items: Item[]): number => {
  return items.reduce((sum, item) => sum + item.price, 0);
};`;

export const InteractiveDemo: React.FC = () => {
  const [mode, setMode] = useState<'chat' | 'ide'>('ide');
  const [demoState, setDemoState] = useState<DemoState>(DemoState.IDLE);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [activeWindow, setActiveWindow] = useState<'editor' | 'browser'>('editor');
  
  // Animation orchestration
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (demoState === DemoState.INPUT) {
      if (mode === 'chat') {
        // Chat Simulation: The Painful Loop
        const runChatSeq = async () => {
          // 1. Select Code
          setCursorPos({ x: 20, y: 40 }); 
          await new Promise(r => setTimeout(r, 500));
          
          // 2. Copy (Keyboard shortcut visual)
          // 3. Move to Browser
          setCursorPos({ x: 75, y: 80 }); 
          await new Promise(r => setTimeout(r, 800));
          setActiveWindow('browser');
          
          // 4. Paste & Type
          await new Promise(r => setTimeout(r, 1000));
          setDemoState(DemoState.PROCESSING);
        };
        runChatSeq();
      } else {
        // IDE Simulation: The Smooth Flow
        setDemoState(DemoState.PROCESSING);
      }
    }

    if (demoState === DemoState.PROCESSING) {
      if (mode === 'chat') {
        timer = setTimeout(() => {
          setDemoState(DemoState.RESULT);
        }, 2000);
      } else {
        // IDE: Fast context scanning
        timer = setTimeout(() => {
          setDemoState(DemoState.RESULT);
        }, 1500);
      }
    }

    if (demoState === DemoState.RESULT) {
      if (mode === 'chat') {
        const runBackSeq = async () => {
           // Wait for user to read
           await new Promise(r => setTimeout(r, 1000));
           // Copy result
           setCursorPos({ x: 75, y: 40 });
           await new Promise(r => setTimeout(r, 500));
           // Switch back
           setCursorPos({ x: 25, y: 50 });
           await new Promise(r => setTimeout(r, 800));
           setActiveWindow('editor');
           // Paste
           await new Promise(r => setTimeout(r, 500));
           setDemoState(DemoState.DONE);
        };
        runBackSeq();
      } else {
        // IDE: Instant diff
        timer = setTimeout(() => {
          setDemoState(DemoState.APPLYING);
        }, 500);
      }
    }

    if (demoState === DemoState.APPLYING) {
       timer = setTimeout(() => {
        setDemoState(DemoState.DONE);
      }, 800);
    }

    return () => clearTimeout(timer);
  }, [demoState, mode]);

  const startDemo = () => {
    setDemoState(DemoState.INPUT);
    setActiveWindow('editor');
    if (mode === 'chat') {
      setCursorPos({ x: 25, y: 50 }); // Start at editor
    }
  };

  const resetDemo = () => {
    setDemoState(DemoState.IDLE);
    setActiveWindow('editor');
  };

  const toggleMode = (m: 'chat' | 'ide') => {
    setMode(m);
    resetDemo();
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 lg:p-8">
      <div className="flex flex-col items-center justify-center mb-10 text-center">
        <div className="inline-flex bg-surfaceHighlight p-1.5 rounded-xl border border-white/10 relative z-10 mb-6">
          <button
            onClick={() => toggleMode('chat')}
            className={`px-8 py-3 rounded-lg text-sm font-bold transition-all flex items-center ${
              mode === 'chat' 
                ? 'bg-gradient-to-br from-red-500/20 to-orange-500/20 text-red-400 ring-1 ring-red-500/50' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <MessageSquare size={16} className="mr-2" />
            传统 Chat AI
          </button>
          <button
            onClick={() => toggleMode('ide')}
            className={`px-8 py-3 rounded-lg text-sm font-bold transition-all flex items-center ${
              mode === 'ide' 
                ? 'bg-gradient-to-br from-primary/20 to-accent/20 text-primary ring-1 ring-primary/50' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Zap size={16} className="mr-2" />
            原生 AI IDE
          </button>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {mode === 'chat' ? (
            <span className="text-gray-400">不仅是复制粘贴，是<span className="text-red-400 border-b-2 border-red-500/30 pb-1">上下文的丢失</span></span>
          ) : (
            <span className="text-white">全库感知，<span className="text-primary border-b-2 border-primary/50 pb-1">心流合一</span></span>
          )}
        </h2>
        <p className="text-gray-400 max-w-2xl">
          {mode === 'chat' 
            ? "在 Chat 模式下，你不仅仅是在编写代码，你还在扮演「数据搬运工」。频繁的窗口切换打断了你的思考。" 
            : "IDE 模式下，AI 主动读取项目上下文（如 types.ts），你只需按下 Tab 键，代码即刻生成。"}
        </p>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0c0c0e] aspect-[16/10] md:aspect-[21/9] group">
        
        {/* --- BACKGROUND VISUALS --- */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
        
        {/* --- CHAT MODE SIMULATION --- */}
        {mode === 'chat' && (
          <div className="absolute inset-0 flex gap-2 p-4 bg-[#121212]">
            
            {/* Editor Window */}
            <div className={`flex-1 rounded-lg border transition-all duration-500 flex flex-col overflow-hidden ${activeWindow === 'editor' ? 'border-white/20 shadow-xl scale-[1.01] z-10' : 'border-white/5 opacity-60 scale-95 blur-[1px]'}`}>
              <div className="h-8 bg-[#1e1e1e] flex items-center px-3 space-x-2 border-b border-white/5">
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                </div>
                <span className="text-xs text-gray-500 ml-2">math.ts</span>
              </div>
              <div className="flex-1 bg-[#1e1e1e] p-4 font-mono text-sm text-gray-300 relative">
                 {demoState === DemoState.DONE ? (
                    <pre className="text-green-400 animate-pulse">{REFACTORED_CODE}</pre>
                 ) : (
                    <pre className={`${demoState === DemoState.INPUT && 'bg-blue-500/20 text-white'}`}>{INITIAL_CODE}</pre>
                 )}
                 {/* Error Toast */}
                 {demoState === DemoState.DONE && (
                   <div className="absolute bottom-4 right-4 bg-red-900/80 border border-red-500/50 text-white p-2 rounded text-xs flex items-center animate-in slide-in-from-bottom">
                     <AlertCircle size={12} className="mr-2" /> Error: 'Item' not found
                   </div>
                 )}
              </div>
            </div>

            {/* Browser/Chat Window */}
            <div className={`flex-1 rounded-lg border transition-all duration-500 flex flex-col overflow-hidden bg-[#0f0f11] ${activeWindow === 'browser' ? 'border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.1)] scale-[1.01] z-10' : 'border-white/5 opacity-60 scale-95 blur-[1px]'}`}>
              <div className="h-8 bg-[#18181b] flex items-center px-3 space-x-2 border-b border-white/5">
                 <div className="w-full max-w-[200px] h-4 bg-[#27272a] rounded-full"></div>
              </div>
              <div className="flex-1 p-4 flex flex-col space-y-4 overflow-hidden relative">
                {demoState !== DemoState.IDLE && demoState !== DemoState.INPUT && (
                  <div className="self-end bg-indigo-600 text-white p-3 rounded-lg rounded-tr-none text-xs max-w-[90%] animate-in slide-in-from-bottom-2">
                    Refactor this code...
                  </div>
                )}
                {demoState === DemoState.PROCESSING && (
                   <div className="self-start text-gray-500 text-xs flex items-center">
                     <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce mr-1"></div>
                     AI is typing...
                   </div>
                )}
                {(demoState === DemoState.RESULT || demoState === DemoState.DONE) && (
                  <div className="self-start bg-zinc-800 border border-zinc-700 p-3 rounded-lg rounded-tl-none text-xs w-full animate-in fade-in">
                     <div className="text-gray-400 mb-1">Here is the code:</div>
                     <div className="bg-black p-2 rounded font-mono text-gray-300 overflow-hidden relative">
                        {REFACTORED_CODE}
                        <div className="absolute top-1 right-1 text-[10px] bg-zinc-700 px-1 rounded text-white flex items-center">
                           <Copy size={8} className="mr-1" /> Copy
                        </div>
                     </div>
                  </div>
                )}
              </div>
            </div>

            {/* Fake Cursor */}
            {demoState !== DemoState.IDLE && demoState !== DemoState.DONE && (
              <div 
                className="absolute w-6 h-6 pointer-events-none transition-all duration-700 ease-in-out z-50 drop-shadow-xl"
                style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
              >
                <MousePointer2 className="fill-white text-black" size={24} />
              </div>
            )}
          </div>
        )}

        {/* --- IDE MODE SIMULATION --- */}
        {mode === 'ide' && (
          <div className="absolute inset-0 flex flex-col bg-[#1e1e1e]">
             {/* IDE Header */}
             <div className="h-10 border-b border-white/5 bg-[#18181b] flex items-center px-4 justify-between">
               <div className="flex items-center text-xs text-gray-500 space-x-4">
                 <span className="flex items-center text-blue-400"><FileCode size={12} className="mr-1.5"/> src/utils/math.ts</span>
               </div>
               <div className="flex items-center space-x-2">
                 <span className="text-[10px] uppercase tracking-wider text-gray-600 font-semibold">AI Context Active</span>
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_rgba(34,197,94,0.8)] animate-pulse"></div>
               </div>
             </div>

             <div className="flex-1 flex relative">
                {/* Sidebar for Context Visualization */}
                <div className="w-64 border-r border-white/5 bg-[#18181b] hidden md:flex flex-col p-3">
                   <div className="text-[10px] font-bold text-gray-600 mb-2 uppercase">Project Files</div>
                   <div className="space-y-1">
                     <div className={`flex items-center p-2 rounded text-xs ${demoState === DemoState.PROCESSING ? 'text-primary bg-primary/10 border border-primary/20' : 'text-gray-400'}`}>
                        <FileCode size={14} className="mr-2"/> types.ts
                        {demoState === DemoState.PROCESSING && (
                          <span className="ml-auto text-[9px] text-primary animate-pulse">Reading...</span>
                        )}
                     </div>
                     <div className="flex items-center p-2 rounded text-xs bg-[#27272a] text-white">
                        <FileCode size={14} className="mr-2"/> math.ts
                     </div>
                   </div>
                </div>

                {/* Editor Area */}
                <div className="flex-1 p-6 font-mono text-sm text-gray-300 relative overflow-hidden">
                   <div className="absolute left-0 top-0 bottom-0 w-12 border-r border-white/5 bg-[#1e1e1e] text-right pr-3 py-6 text-gray-600 text-xs select-none">
                      1<br/>2<br/>3<br/>4<br/>5
                   </div>
                   
                   <div className="ml-8 relative z-10">
                      {/* The Code */}
                      {(demoState === DemoState.IDLE || demoState === DemoState.INPUT) && (
                        <pre>{INITIAL_CODE}</pre>
                      )}

                      {/* In-Editor Input Box */}
                      {(demoState === DemoState.INPUT || demoState === DemoState.PROCESSING) && (
                        <div className="absolute top-0 left-0 right-0 z-20">
                           <div className="bg-[#1e1e1e]/90 backdrop-blur-sm absolute inset-0 h-32 z-0"></div>
                           <div className="relative z-10 bg-[#27272a] border border-primary/30 rounded-lg p-3 shadow-2xl max-w-lg animate-in zoom-in-95 duration-200">
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-primary font-bold text-xs">AI Command</span>
                                <span className="text-gray-400 text-xs">Refactor to use reduce & typed interfaces</span>
                              </div>
                              {demoState === DemoState.PROCESSING && (
                                <div className="h-0.5 w-full bg-gray-700 rounded-full overflow-hidden">
                                  <div className="h-full bg-primary w-1/3 animate-beam"></div>
                                </div>
                              )}
                           </div>
                        </div>
                      )}

                      {/* Context Beams Visualization (Abstract) */}
                      {demoState === DemoState.PROCESSING && (
                         <div className="absolute top-10 -left-10 w-40 h-20 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 blur-xl -rotate-12 animate-pulse pointer-events-none"></div>
                      )}

                      {/* Result Stage */}
                      {(demoState === DemoState.RESULT || demoState === DemoState.APPLYING || demoState === DemoState.DONE) && (
                        <div className="relative">
                           {/* Inline Diff View */}
                           <div className="opacity-50 blur-[1px] line-through decoration-red-500/50 text-red-300/50 select-none absolute top-0 left-0">
                              {INITIAL_CODE}
                           </div>
                           <div className="relative z-10 animate-in fade-in slide-in-from-left-4 duration-500">
                             <pre className="text-green-300 bg-green-500/5 border-l-2 border-green-500/50 pl-2 py-1 rounded-r">
                               {REFACTORED_CODE}
                             </pre>
                           </div>
                        </div>
                      )}
                   </div>

                   {/* Success Toast */}
                   {demoState === DemoState.DONE && (
                     <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-zinc-900 text-white border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.2)] px-4 py-2 rounded-full text-xs flex items-center animate-in fade-in-up">
                        <div className="bg-green-500 rounded-full p-0.5 mr-2"><Check size={10} className="text-black"/></div>
                        <span>Imports auto-resolved from types.ts</span>
                     </div>
                   )}
                </div>
             </div>
          </div>
        )}

        {/* --- OVERLAYS --- */}
        {demoState === DemoState.IDLE && (
          <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/40 backdrop-blur-[2px]">
             <button 
               onClick={startDemo}
               className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg flex items-center hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] overflow-hidden"
             >
               <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></span>
               <Play size={24} className="mr-2 fill-black relative z-10" />
               <span className="relative z-10">运行演示</span>
             </button>
          </div>
        )}

        {demoState === DemoState.DONE && (
           <button 
              onClick={resetDemo}
              className="absolute bottom-6 right-6 z-30 bg-zinc-800 hover:bg-zinc-700 text-white p-3 rounded-full shadow-lg border border-zinc-600 transition-all hover:rotate-180"
           >
             <RefreshCw size={20} />
           </button>
        )}
      </div>
    </div>
  );
};