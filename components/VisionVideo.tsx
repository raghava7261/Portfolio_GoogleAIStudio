
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

const VisionVideo: React.FC = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const generateVision = async () => {
    setLoading(true);
    setStatus("Architecting Vision...");
    
    try {
      const img = await gemini.generateVisionImage(
        "A visionary scene showing Raghava Sammeta leading a team of AI agents to secure a global blockchain infrastructure. Cinematic lighting, 8k detail."
      );
      setImageUrl(img);
    } catch (error) {
      console.error("Vision Error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass p-6 rounded-3xl border border-blue-500/20 flex flex-col items-center justify-center text-center">
      <div className="mb-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400">2026 Career Projection</h3>
        <p className="text-[10px] text-gray-500 mt-1 italic uppercase tracking-tighter">Powered by Gemini 2.5 Flash</p>
      </div>

      {imageUrl ? (
        <div className="w-full space-y-4 animate-in fade-in zoom-in-95 duration-700">
          <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl group">
            <img src={imageUrl} alt="Career Vision" className="w-full h-full object-cover transition-transform duration-10000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
              <p className="text-[10px] text-blue-200 font-mono italic">"Securing the decentralized future through semantic resilience."</p>
            </div>
          </div>
          <button 
            onClick={() => setImageUrl(null)}
            className="text-[10px] text-gray-500 hover:text-white underline uppercase tracking-widest"
          >
            Regenerate Vision
          </button>
        </div>
      ) : (
        <div className="w-full py-8 flex flex-col items-center justify-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] text-gray-400 max-w-[240px]">
              Visualize Raghava's career impact through AI-generated cinematic projections.
            </p>
          </div>

          <button 
            onClick={generateVision}
            disabled={loading}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-[10px] font-bold text-white shadow-lg hover:shadow-blue-500/20 transition-all flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>PROJECTING...</span>
              </>
            ) : "PROJECT FUTURE VISION"}
          </button>
        </div>
      )}
    </div>
  );
};

export default VisionVideo;
