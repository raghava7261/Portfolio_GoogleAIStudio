
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

const MarketInsights: React.FC = () => {
  const [data, setData] = useState<{text: string, chunks: any[]} | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsight = async () => {
    setLoading(true);
    const result = await gemini.getMarketInsights("GCP Cloud Architecture and LLM Security");
    if (result) setData(result);
    setLoading(false);
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
        <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400">Market Grounding</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
        {data ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            <p className="text-[11px] text-gray-300 leading-relaxed italic border-l-2 border-blue-500/30 pl-3">
              {data.text.substring(0, 250)}...
            </p>
            
            {data.chunks.length > 0 && (
              <div className="space-y-2">
                <div className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Verified Sources</div>
                <div className="flex flex-col gap-1">
                  {data.chunks.map((chunk, i) => chunk.web && (
                    <a 
                      key={i} 
                      href={chunk.web.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[9px] text-blue-400 hover:text-blue-300 underline truncate max-w-full block"
                    >
                      {chunk.web.title || "Reference Source"}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full opacity-40 py-4">
             <svg className="w-8 h-8 mb-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
             <p className="text-[10px] text-center">Analyze Raghava's stack against 2026 industry trends via Search Grounding.</p>
          </div>
        )}
      </div>

      <button 
        onClick={fetchInsight}
        disabled={loading}
        className="mt-4 w-full py-2.5 rounded-xl bg-blue-600/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 hover:bg-blue-600/20 transition-all flex items-center justify-center gap-2"
      >
        {loading ? (
          <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        ) : "GENERATE MARKET REPORT"}
      </button>
    </div>
  );
};

export default MarketInsights;
