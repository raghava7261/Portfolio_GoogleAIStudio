
import React, { useState, useRef, useEffect } from 'react';
import { gemini } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const ChatAgent: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Systems online. I'm Raghava's Digital Twin. Ask me about my research on Semantic Poisoning, my GCP expertise, or my 3.9 GPA at Kennesaw State." }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "Tell me about the 30% debt reduction",
    "Explain your research",
    "What are your GCP skills?"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (customMsg?: string) => {
    const msgToSend = customMsg || input;
    if (!msgToSend.trim() || isTyping) return;

    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: msgToSend }]);
    setIsTyping(true);

    // @google/genai Fix: Removed redundant second argument []. chatWithAgent expects only 1 argument.
    const response = await gemini.chatWithAgent(msgToSend);
    setMessages(prev => [...prev, { role: 'assistant', text: response || "Core systems offline. Please retry." }]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-full max-h-[600px] overflow-hidden">
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide py-2">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] p-4 rounded-2xl text-[13px] leading-relaxed ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none shadow-lg' 
                : 'glass text-gray-300 rounded-tl-none border border-white/5'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="glass p-3 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-3 bg-black/40 p-4 rounded-2xl border border-white/5">
        <div className="flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button 
              key={s} 
              onClick={() => handleSend(s)}
              className="text-[10px] px-2 py-1 rounded-full border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-gray-500 hover:text-blue-400 whitespace-nowrap"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Transmit query..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs outline-none focus:border-blue-500 transition-colors placeholder:text-gray-700"
          />
          <button 
            onClick={() => handleSend()}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 rounded-xl text-xs font-bold transition-all"
          >
            SEND
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAgent;
