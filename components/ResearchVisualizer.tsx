
import React, { useState, useEffect } from 'react';

const ResearchVisualizer: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { title: "Prompt Injection", desc: "Adversarial semantics injected into RAG pipeline.", color: "border-red-500 text-red-400", icon: "⚠️" },
    { title: "Model Inference", desc: "LLaMA-2 7B processes poisoned embeddings.", color: "border-blue-500 text-blue-400", icon: "🧠" },
    { title: "Logic Corruption", desc: "Agent logic diverts to malicious contract calls.", color: "border-yellow-500 text-yellow-400", icon: "⚡" },
    { title: "Blockchain Commit", desc: "Poisoned state validated on simulated Ethereum.", color: "border-emerald-500 text-emerald-400", icon: "🔗" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 tracking-widest uppercase">Research Focus</div>
          <div className="h-px flex-1 bg-white/5" />
        </div>
        <h3 className="text-xl font-bold text-white">Semantic Poisoning Simulation</h3>
        <p className="text-xs text-gray-500">Adversarial LLM-Integrated Blockchain Systems</p>
      </div>

      <div className="flex-1 space-y-3 relative">
        {steps.map((step, idx) => (
          <div 
            key={idx}
            className={`transition-all duration-700 flex items-start gap-4 p-4 rounded-xl glass border-l-4 ${
              idx === activeStep 
                ? `${step.color} opacity-100 translate-x-2 bg-white/5` 
                : 'border-transparent opacity-30 scale-[0.98]'
            }`}
          >
            <div className="text-xl">{step.icon}</div>
            <div>
              <div className="font-bold text-sm flex items-center gap-2">
                {step.title}
                {idx === activeStep && <span className="flex h-1.5 w-1.5 rounded-full bg-current animate-ping" />}
              </div>
              <div className="text-[11px] text-gray-400 leading-snug mt-1">{step.desc}</div>
            </div>
          </div>
        ))}
        
        {/* Background Visual Element */}
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
          <svg width="150" height="150" viewBox="0 0 100 100" className="animate-spin-slow">
            <path d="M50 5 L95 27.5 L95 72.5 L50 95 L5 72.5 L5 27.5 Z" fill="none" stroke="currentColor" strokeWidth="1" className="text-emerald-500" />
          </svg>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-500 uppercase tracking-tighter">
        <span>Nodes: 1,000+ Scenarios</span>
        <span>Environment: PyTorch / EVM</span>
      </div>
    </div>
  );
};

export default ResearchVisualizer;
