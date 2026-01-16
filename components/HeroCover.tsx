
import React, { useState, useEffect } from 'react';
import { gemini } from '../services/geminiService';

const HeroCover: React.FC = () => {
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const generateInitialCover = async () => {
      setIsGenerating(true);
      const img = await gemini.generateVisionImage(
        "A cinematic, high-end widescreen cover for an AI Engineer's portfolio. Dark minimalist aesthetics, neon blue and emerald neural pathways, 8k resolution, photorealistic."
      );
      if (img) setCoverUrl(img);
      setIsGenerating(false);
    };
    generateInitialCover();
  }, []);

  return (
    <section className="relative w-full h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden border border-white/10 group mb-12">
      {/* Background Layer */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        {coverUrl ? (
          <img 
            src={coverUrl} 
            alt="Portfolio Cover" 
            className="w-full h-full object-cover opacity-60 transition-transform duration-[10000ms] group-hover:scale-110" 
          />
        ) : (
          <div className="w-full h-full mesh-gradient animate-pulse" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505]" />
        
        {/* Animated Scanlines */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_4px,3px_100%]" />
      </div>

      {/* Content Layer */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-emerald-500/20 text-[10px] font-bold text-emerald-400 tracking-[0.3em] uppercase animate-in fade-in slide-in-from-top-4 duration-1000">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            System Version 2026.01
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white animate-in zoom-in-95 duration-700">
            RAGHAVA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">SAMMETA</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 font-light tracking-widest uppercase max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            Architecting the <span className="text-blue-400 font-medium">Decentralized AI</span> Frontier
          </p>
        </div>

        {/* Dynamic Badge */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-8 text-[10px] font-mono text-gray-600 tracking-widest uppercase">
          <div className="flex flex-col items-center">
            <span className="text-blue-500 font-bold mb-1">MS CS</span>
            <span>3.9 GPA</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-emerald-500 font-bold mb-1">GCP</span>
            <span>Cloud Engineer</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-white font-bold mb-1">HACKATHON</span>
            <span>2026 ENTRY</span>
          </div>
        </div>
      </div>

      {/* Re-generate Button Overlay */}
      <button 
        onClick={async () => {
          if (isGenerating) return;
          setIsGenerating(true);
          const img = await gemini.generateVisionImage("Futuristic cybersecure neural network background, charcoal and emerald blue, 8k cinematic.");
          if (img) setCoverUrl(img);
          setIsGenerating(false);
        }}
        className="absolute top-6 right-6 p-2 rounded-xl glass hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 z-30"
        title="Regenerate Cover"
      >
        {isGenerating ? (
          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        ) : (
          <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
        )}
      </button>
    </section>
  );
};

export default HeroCover;
