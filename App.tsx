
import React from 'react';
import { resumeData } from './data/resumeData';
import ResearchVisualizer from './components/ResearchVisualizer';
import ChatAgent from './components/ChatAgent';
import SkillsBento from './components/SkillsBento';
import ProjectCard from './components/ProjectCard';
import CertificationCard from './components/CertificationCard';
import MarketInsights from './components/MarketInsights';
import VoiceNarrator from './components/VoiceNarrator';
import AntigravityLogs from './components/AntigravityLogs';
import CareerHub from './components/CareerHub';
import VisionVideo from './components/VisionVideo';
import HeroCover from './components/HeroCover';

const App: React.FC = () => {
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-6 pb-24 relative">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-emerald-600/5 blur-[120px] rounded-full" />
      </div>

      {/* New Cinematic Cover Hero */}
      <HeroCover />

      {/* Profile Header Block */}
      <header className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 glass p-8 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center border border-white/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[80px] group-hover:bg-blue-500/20 transition-all duration-700" />
          <div className="relative">
            <div className="relative w-40 h-40 group/photo">
              {/* Initials Avatar for Professional Minimalist Look */}
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-[#0a0a0a] to-[#151515] border-2 border-emerald-500/30 glow-green animate-float flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                   <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                     <path d="M0 20 H100 M20 0 V100 M0 50 H100 M50 0 V100 M0 80 H100 M80 0 V100" stroke="currentColor" strokeWidth="0.5" fill="none" className="text-emerald-500"/>
                   </svg>
                </div>
                <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-emerald-400 to-emerald-600 tracking-tighter z-10">
                  RS
                </span>
                <div className="text-[8px] font-mono text-emerald-500/50 mt-1 uppercase tracking-[0.3em] z-10">AI Engineer</div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase text-black shadow-lg border border-black/10 z-10">
                Verified
              </div>
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                {resumeData.name}
              </span>
            </h1>
            <p className="text-xl text-gray-400 font-medium mb-4">{resumeData.role}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-medium text-gray-500 uppercase tracking-widest">
               <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"/> MS CS (3.9 GPA)</span>
               <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"/> GCP Associate</span>
               <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-white/20 rounded-full"/> Researcher</span>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-4 glass p-8 rounded-[2.5rem] border border-white/10 flex flex-col overflow-hidden">
          <MarketInsights />
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="glass p-6 rounded-[2rem] border border-emerald-500/10 min-h-[400px] flex flex-col">
              <ResearchVisualizer />
              <div className="mt-auto pt-4">
                <VoiceNarrator text="My research pioneered an adversarial framework simulating semantic poisoning attacks on LLM agent systems, testing over 1000 attack scenarios on a private Ethereum simulation." />
              </div>
            </section>
            
            <section className="glass p-6 rounded-[2rem] border border-blue-500/10 flex flex-col min-h-[400px]">
              <div className="flex-1">
                <SkillsBento />
              </div>
              <div className="mt-4 pt-4 border-t border-white/5">
                <AntigravityLogs />
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 grid grid-cols-1 gap-6">
                {resumeData.projects.map(p => (
                  <ProjectCard key={p.id} project={p} />
                ))}
            </div>
            <div className="md:col-span-5 space-y-6">
               <VisionVideo />
               <div className="glass p-6 rounded-[2rem] border border-white/5 flex flex-col justify-center items-center text-center py-10">
                  <div className="text-4xl font-black text-blue-400">-30%</div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase mt-1 tracking-widest">Tech Debt Delta</div>
                  <div className="mt-8 text-4xl font-black text-emerald-400">96%</div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase mt-1 tracking-widest">Threat Accuracy</div>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
             <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {resumeData.certifications.map((cert, idx) => (
                  <CertificationCard key={idx} cert={cert} />
                ))}
             </div>
             <div className="md:col-span-4 glass p-6 rounded-[2rem] border border-white/5">
                <CareerHub />
             </div>
          </div>
        </div>

        {/* AI Sidebar Agent */}
        <aside className="md:col-span-4">
          <div className="glass p-6 rounded-[2.5rem] border border-blue-500/20 h-full sticky top-8 flex flex-col max-h-[850px]">
            <div className="mb-4">
               <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                 Assistant Node
               </h3>
               <p className="text-[10px] text-gray-600 mt-1 uppercase tracking-tighter">Powered by Gemini 3 Pro</p>
            </div>
            <ChatAgent />
          </div>
        </aside>
      </main>

      <footer className="pt-24 text-center text-gray-600 space-y-6">
         <div className="flex justify-center gap-12 text-[10px] mono uppercase tracking-[0.4em]">
            <span className="text-white/20 hover:text-blue-400 cursor-default transition-all duration-300">Innovate</span>
            <span className="text-white/20 hover:text-emerald-400 cursor-default transition-all duration-300">Secure</span>
            <span className="text-white/20 hover:text-white cursor-default transition-all duration-300">Scale</span>
         </div>
         <div className="h-px w-24 bg-white/10 mx-auto" />
         <p className="text-[10px] mono tracking-widest opacity-40">
           Portfolio Engine v2.0 • Antigravity Optimized • Gemini CLI Verified • Cloud Run Deployed
         </p>
      </footer>
    </div>
  );
};

export default App;
