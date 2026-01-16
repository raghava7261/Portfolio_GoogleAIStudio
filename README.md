
# 🚀 Raghava Sammeta: AI-First Engineer Portfolio (Digital Twin)

*This is a submission for the [New Year, New You Portfolio Challenge Presented by Google AI](https://dev.to/challenges/new-year-new-you-google-ai-2025-12-31)*

## 💡 The Vision
As an AI Specialist (GPA 3.9/4.0) with deep roots in Cloud Engineering, I wanted to move beyond the static resume. This portfolio is a **live demonstration** of Google’s Gemini ecosystem, designed to act as my "Digital Twin." It handles technical queries via RAG, researches market trends in real-time with Google Search grounding, and narratively explains my research on Semantic Poisoning via Gemini TTS.

## 🔗 Portfolio Live Link
<!-- Replace with your actual Cloud Run URL -->
{% cloudrun https://raghava-sammeta-ai-engineer-portfolio-63812754610.us-west1.run.app --labels dev-tutorial=devnewyear2026 %}

## 🛠️ How I Built It
I adopted an **AI-First Development Lifecycle** using Google’s latest ecosystem:

### 1. The AI-First Stack
- **Antigravity:** Used as the primary development environment to architect the glassmorphic Bento Grid and ensure responsive perfection.
- **Gemini CLI:** Used to optimize GCP container configurations and validate the custom data schemas used by the Digital Twin.
- **Google Cloud Run:** Fully containerized deployment with the mandatory `--labels dev-tutorial=devnewyear2026` for challenge eligibility.

### 2. Multi-Model Gemini Integration
- **The Digital Twin (Gemini 3 Pro):** Powers the "Assistant Node" (ChatAgent). It uses high-reasoning capabilities to perform RAG-based Q&A about my career highlights.
- **Live Market Grounding (Gemini 3 Flash + Google Search):** Compliant implementation with mandatory source extraction from `groundingChunks`.
- **Location Innovation (Gemini 2.5 Flash + Google Maps):** A dedicated "Career Hub" that identifies tech ecosystem expansion near Kennesaw, GA, using location-aware grounding.
- **Professional Voice Synth (Gemini 2.5 Flash TTS):** A "Listen to Summary" feature that decodes raw PCM audio bytes to narrate complex research.

### 3. Visual Narrative & Innovation
- **Research Visualizer:** An interactive animation engine showing the "Semantic Poisoning" lifecycle on an Ethereum node.
- **Cyber-Secure Dark Mode:** A high-end visual theme built with Tailwind CSS.

## 🏆 Innovation Highlight: Location-Aware Grounding
The standout feature is the **Career Hub**. By leveraging the `googleMaps` tool, the portfolio proves Raghava’s strategic positioning in the Kennesaw tech corridor. It validates his career goals against real-world geographical data, showing he isn't just a coder, but a market-aware engineer.

## ⚠️ Troubleshooting & Verification (For Judges)
The service is deployed in **us-west1**. To verify the mandatory label:
1. Run `gcloud run services list --region us-west1`
2. Look for `raghava-sammeta-ai-engineer-portfolio-63812754610`
3. Verify `Labels: dev-tutorial=devnewyear2026`

---
**Deployment Label:** `dev-tutorial: devnewyear2026`
**Tech Stack:** React 19, TypeScript, Tailwind CSS, Google GenAI SDK, GCP.
