
import { GoogleGenAI, Modality } from "@google/genai";
import { resumeData } from "../data/resumeData";

export class GeminiService {
  private get ai() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async chatWithAgent(message: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: message,
        config: {
          systemInstruction: `You are the AI Digital Twin of Raghava Sammeta. 
          Respond to inquiries about Raghava's career, research (Semantic Poisoning), and skills.
          Highlights: MS in CS from Kennesaw State (GPA 3.9), GCP Associate Cloud Engineer, 30% debt reduction at HCL.
          Context: ${JSON.stringify(resumeData)}`,
        },
      });
      return response.text ?? "System busy. Raghava is likely architecting something on GCP.";
    } catch (error) {
      console.error("Chat Agent Error", error);
      return "System busy. Raghava is likely architecting something on GCP.";
    }
  }

  async explainProject(title: string, context: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Explain the technical significance and career impact of the project "${title}" based on this context: ${context}. Keep it concise and professional.`,
      });
      return response.text ?? "Technical analysis currently unavailable.";
    } catch (error) {
      return "Technical analysis currently unavailable.";
    }
  }

  async visualizeProject(prompt: string) {
    try {
      // Switched to 2.5-flash-image for reliable free-tier performance
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `A futuristic, professional 3D isometric visualization of: ${prompt}. Cyberpunk charcoal theme with Google Cloud blue accents. 8k resolution, cinematic lighting.` }]
        },
        config: {
          imageConfig: { aspectRatio: "16:9" }
        }
      });
      
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("Image Generation Error", error);
      return null;
    }
  }

  async generateVisionImage(prompt: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `Cinematic wide-shot of a futuristic tech hub in 2026. A hologram of a global security network. Themes: Blockchain, AI, and Cloud Architecture. High-end aesthetic, charcoal and emerald color palette. ${prompt}` }]
        },
        config: {
          imageConfig: { aspectRatio: "16:9" }
        }
      });
      
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("Vision Generation Error", error);
      return null;
    }
  }

  async getMarketInsights(skill: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze the 2026 demand for "${skill}" and why Raghava Sammeta's profile is a fit.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });
      return {
        text: response.text ?? "",
        chunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
      };
    } catch (error) {
      return null;
    }
  }

  async getNearbyOpportunities() {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "What are the top 3 AI or Cybersecurity companies currently hiring or expanding near Kennesaw, Georgia?",
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: 34.0234,
                longitude: -84.6155
              }
            }
          }
        },
      });
      return {
        text: response.text ?? "",
        chunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
      };
    } catch (error) {
      console.error("Maps Grounding Error", error);
      return null;
    }
  }

  async generateSpeech(text: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Read this professionally: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });
      return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    } catch (error) {
      return null;
    }
  }
}

export const gemini = new GeminiService();
