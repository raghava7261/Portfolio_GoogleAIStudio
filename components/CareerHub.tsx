
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

const CareerHub: React.FC = () => {
  const [data, setData] = useState<{text: string, chunks: any[]} | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchHubs = async () => {
    setLoading(true);
    const result = await gemini.getNearbyOpportunities();
    if (result) setData(result);
    setLoading(false);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
        <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Location Grounding</h3>
      </div>
      <p className="text-[10px] text-gray-500 mb-4 font-medium uppercase tracking-tighter">Strategic Tech Nodes: Kennesaw, GA</p>

      <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
        {data ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-2">
            <p className="text-[11px] text-gray-300 leading-relaxed italic border-l-2 border-emerald-500/30 pl-3">
              {data.text}
            </p>
            
            {data.chunks.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-white/5">
                <div className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Maps References</div>
                <div className="flex flex-col gap-1">
                  {data.chunks.map((chunk, i) => chunk.maps && (
                    <a 
                      key={i} 
                      href={chunk.maps.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[9px] text-emerald-400 hover:text-emerald-300 underline flex items-center gap-1 transition-colors"
                    >
                      <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                      {chunk.maps.title || "View on Maps"}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center opacity-30 py-4">
             <div className="w-12 h-12 rounded-full bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center mb-2">
                <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
             </div>
             <p className="text-[10px] text-center italic">Analyze regional tech expansion trends through Maps Grounding.</p>
          </div>
        )}
      </div>

      <button 
        onClick={fetchHubs}
        disabled={loading}
        className="mt-4 w-full py-2.5 rounded-xl bg-emerald-600/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 hover:bg-emerald-600/20 transition-all flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <span>SCANNING MAPS...</span>
          </>
        ) : "SCAN NEARBY HUBS"}
      </button>
    </div>
  );
};

export default CareerHub;
