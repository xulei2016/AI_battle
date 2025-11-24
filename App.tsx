import React from 'react';
import { InteractiveDemo } from './components/InteractiveDemo';
import { FeatureCard } from './components/FeatureCard';
import { TechCube, BackgroundShard } from './components/Decorative3D';
import { Zap, Brain, Layers, Shield, Github, Terminal } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30 overflow-x-hidden font-sans flex flex-col relative perspective-1000">
      
      {/* --- 3D Background Elements --- */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
         {/* Left side deep shards */}
         <BackgroundShard content="{" top="15%" left="5%" delay={0} scale={0.8} blur={2} />
         <BackgroundShard content="}" top="25%" left="8%" delay={2} scale={0.6} blur={3} />
         
         {/* Right side shards */}
         <BackgroundShard content="</>" top="10%" left="85%" delay={1} scale={1.2} blur={1} />
         <BackgroundShard content="fn" top="60%" left="90%" delay={4} scale={0.7} blur={4} />
         
         {/* Bottom area */}
         <BackgroundShard content="import" top="85%" left="15%" delay={1.5} scale={0.5} blur={2} className="rotate-12" />
      </div>

      {/* New Header Section */}
      <header className="pt-24 pb-12 text-center px-6 relative z-10 bg-[#09090b]/80 backdrop-blur-[2px]">
        <div className="max-w-5xl mx-auto relative">
           
           {/* 3D Tech Cube Decoration - Floating next to title */}
           <div className="absolute -top-10 left-[10%] md:left-[20%] opacity-40 animate-float-delayed hidden md:block">
              <TechCube size={80} />
           </div>
           <div className="absolute top-20 right-[10%] md:right-[15%] opacity-30 animate-float hidden md:block">
              <TechCube size={60} />
           </div>

           <div className="inline-flex items-center justify-center p-1.5 bg-white/5 rounded-full mb-8 border border-white/10 backdrop-blur-sm animate-fade-in-up relative z-20">
              <span className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-xs font-bold mr-3 border border-white/5">VS</span>
              <span className="text-sm text-gray-400 pr-2 tracking-wide">沉浸式对比演示</span>
           </div>
           <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 animate-fade-in-up relative z-20" style={{ animationDelay: '0.1s' }}>
             <span className="text-zinc-600 transition-colors duration-500 hover:text-zinc-500 cursor-default block md:inline">传统 Chat AI</span>
             <span className="mx-2 md:mx-6 text-zinc-800 hidden md:inline">/</span>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-accent block md:inline mt-2 md:mt-0 relative">
               原生 AI IDE
               {/* Glowing underline effect */}
               <div className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-sm"></div>
             </span>
           </h1>
           <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed animate-fade-in-up relative z-20" style={{ animationDelay: '0.2s' }}>
             这不仅是工具的更换，更是<span className="text-white font-semibold border-b border-white/20 pb-0.5">开发范式</span>的彻底进化。
           </p>
        </div>
        
        {/* Decorative glow behind header */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-[100%] blur-[120px] -z-10 pointer-events-none"></div>
      </header>

      {/* Interactive Demo Section */}
      <section id="demo" className="bg-[#050505] border-y border-white/5 py-16 relative overflow-hidden z-10">
        {/* Background Grid */}
        <div className="absolute inset-0 grid-bg opacity-30"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        
        <InteractiveDemo />
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-6 relative flex-grow z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -z-10"></div>

        <div className="text-center mb-20 relative">
           {/* Tiny floating cube above title */}
           <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-20">
             <TechCube size={40} />
           </div>
           
          <h2 className="text-3xl md:text-5xl font-bold mb-6">为什么你需要 <span className="text-primary">切换</span>？</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">从“人机对话”到“人机协作”的范式转移。</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
            title="全库上下文感知" 
            description="AI 不再是瞎子。它可以索引并理解你的整个项目结构、类型定义和依赖关系，无需手动喂食 Context。"
            icon={Brain}
            delay={100}
          />
          <FeatureCard 
            title="Flow 模式" 
            description="彻底消灭复制粘贴。AI 生成的代码直接以 Diff 形式流式传输到编辑器中，按 Tab 即可接受，保持心流不被打断。"
            icon={Zap}
            delay={200}
          />
          <FeatureCard 
            title="智能运行时修复" 
            description="终端报错了？点击错误日志，AI 会自动分析堆栈跟踪，定位问题代码，并直接提供修复补丁。"
            icon={Terminal}
            delay={300}
          />
          <FeatureCard 
            title="多文件重构 Agent" 
            description="一句“将所有 class 组件改为 hooks”，AI Agent 会自动规划任务，遍历多个文件进行原子化修改。"
            icon={Layers}
            delay={400}
          />
          <FeatureCard 
            title="本地隐私优先" 
            description="采用先进的本地索引技术（Local Indexing）。你的代码库结构在本地处理，无需上传完整源码即可获得高精度提示。"
            icon={Shield}
            delay={500}
          />
          <FeatureCard 
            title="Git 语义化集成" 
            description="自动生成语义化的 Commit Message，甚至能在合并冲突时理解双方意图，智能解决 Merge Conflict。"
            icon={Github}
            delay={600}
          />
        </div>
      </section>
    </div>
  );
};

export default App;