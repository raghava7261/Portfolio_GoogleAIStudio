
import React, { useState, useEffect } from 'react';

const AntigravityLogs: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  
  const rawLogs = [
    "antigravity init --template=ai-bento",
    "analyzing ms-cs-resume.pdf...",
    "gemini-cli optimize-gcp-architecture --region=us-central1",
    "applying glassmorphism theme #121212",
    "integrating gemini-3-flash for RAG chat",
    "deployment verified: cloud-run-dev-2026",
    "READY: System active."
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < rawLogs.length) {
        setLogs(prev => [...prev, `> ${rawLogs[i]}`]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black/80 rounded-xl border border-white/10 p-4 font-mono text-[10px] h-[180px] overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-2 border-b border-white/5 pb-1">
        <span className="text-gray-500 uppercase">Antigravity Dev Console</span>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
        </div>
      </div>
      <div className="flex-1 space-y-1">
        {logs.map((log, idx) => (
          <div key={idx} className={idx === logs.length - 1 ? "text-blue-400" : "text-gray-500"}>
            {log}
          </div>
        ))}
        <div className="w-2 h-4 bg-blue-500 animate-pulse inline-block" />
      </div>
    </div>
  );
};

export default AntigravityLogs;
