
import React, { useState } from 'react';
import { Project } from '../types';
import { gemini } from '../services/geminiService';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [visionImage, setVisionImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);

  const handleExplain = async () => {
    if (explanation) {
      setExplanation(null);
      return;
    }
    setLoading(true);
    const text = await gemini.explainProject(project.title, `${project.description} ${project.complexity}`);
    setExplanation(text || null);
    setLoading(false);
  };

  const handleVisualize = async () => {
    if (visionImage) {
      setVisionImage(null);
      return;
    }
    setImgLoading(true);
    const img = await gemini.visualizeProject(project.title);
    setVisionImage(img);
    setImgLoading(false);
  };

  return (
    <div className="group relative glass p-5 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all h-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors">{project.title}</h3>
          <div className="flex gap-2 mt-1">
            {project.tech.map(t => (
              <span key={t} className="text-[10px] mono bg-white/5 px-2 py-0.5 rounded text-gray-400">{t}</span>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={handleVisualize}
            title="Visualize Scale"
            className="p-2 rounded-full glass hover:bg-emerald-500/10 text-emerald-400 border-none transition-all flex items-center gap-2 group/v"
          >
            {imgLoading ? (
               <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            )}
          </button>
          <button 
            onClick={handleExplain}
            className="p-2 rounded-full glass hover:bg-blue-500/10 text-blue-400 border-none transition-all flex items-center gap-2 group/btn"
          >
            {loading ? (
               <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-4 relative">
        {visionImage && (
          <div className="mb-4 rounded-xl overflow-hidden border border-emerald-500/20 animate-in zoom-in-95 duration-500">
            <img src={visionImage} alt="Project Vision" className="w-full h-32 object-cover opacity-80" />
            <div className="p-2 bg-emerald-500/10 text-[9px] text-emerald-400 font-mono text-center">GENERATED VISIONARY SCALE</div>
          </div>
        )}

        {!explanation ? (
          <>
            <p className="text-sm text-gray-400 leading-relaxed">{project.description}</p>
            <div className="bg-emerald-500/5 border border-emerald-500/20 p-3 rounded-xl">
               <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter mb-1">Impact</div>
               <p className="text-xs text-gray-300 italic">{project.outcome}</p>
            </div>
          </>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
              <div className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter mb-2">AI Recruiter Summary</div>
              <p className="text-xs text-blue-100 leading-relaxed italic">{explanation}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
