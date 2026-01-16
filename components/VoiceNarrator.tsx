
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

// Manual Base64 decoding as per SDK rules
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Raw PCM to AudioBuffer decoding
async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const VoiceNarrator: React.FC<{ text: string }> = ({ text }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePlay = async () => {
    if (isPlaying || loading) return;
    
    setLoading(true);
    try {
      const base64Audio = await gemini.generateSpeech(text);
      
      if (base64Audio) {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const bytes = decodeBase64(base64Audio);
        const audioBuffer = await decodeAudioData(bytes, audioCtx, 24000, 1);
        
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        
        source.onended = () => {
          setIsPlaying(false);
          setLoading(false);
        };

        source.start();
        setIsPlaying(true);
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error("TTS Playback Error", error);
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handlePlay}
      disabled={loading}
      className={`flex items-center gap-2 text-[10px] font-bold transition-colors ${
        isPlaying ? 'text-blue-400' : 'text-emerald-400 hover:text-emerald-300'
      }`}
    >
      <div className={`w-4 h-4 rounded-full border border-emerald-500/30 flex items-center justify-center ${loading ? 'animate-spin' : ''}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-blue-500 animate-pulse' : 'bg-emerald-500'}`} />
      </div>
      {loading ? "SYNTHESIZING..." : isPlaying ? "PLAYING AUDIO..." : "LISTEN TO SUMMARY"}
    </button>
  );
};

export default VoiceNarrator;
