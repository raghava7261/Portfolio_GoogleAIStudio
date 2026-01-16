
import { ResumeData } from '../types';

export const resumeData: ResumeData = {
  name: "Raghava Sammeta",
  role: "AI Specialist & Cloud Engineer",
  education: [
    {
      institution: "Kennesaw State University",
      degree: "Master of Science in Computer Science",
      period: "Aug 2024 – Dec 2025",
      gpa: "3.9 / 4.0",
      highlights: ["Specialization in AI & Cybersecurity", "Graduate Research Assistant"]
    }
  ],
  certifications: [
    {
      name: "Associate Cloud Engineer",
      issuer: "Google Cloud",
      date: "2024",
      icon: "cloud"
    },
    {
      name: "Certified Cloud Practitioner",
      issuer: "AWS",
      date: "2023",
      icon: "aws"
    }
  ],
  skills: [
    { name: "Python", level: "Expert", category: "Languages" },
    { name: "LLaMA-2", level: "Advanced", category: "AI/ML" },
    { name: "GCP", level: "Expert", category: "Cloud" },
    { name: "PyTorch", level: "Advanced", category: "AI/ML" },
    { name: "PySpark", level: "Advanced", category: "Big Data" },
    { name: "Ethereum", level: "Intermediate", category: "Blockchain" },
    { name: "Docker", level: "Advanced", category: "DevOps" },
    { name: "TensorFlow", level: "Advanced", category: "AI/ML" },
    { name: "SQL", level: "Expert", category: "Data" }
  ],
  experience: [
    {
      company: "HCL Technologies",
      role: "Senior Software Engineer",
      period: "Feb 2022 – July 2024",
      bullets: [
        "Designed scalable backend services on GCP for global operations.",
        "Refactored legacy systems, reducing manual technical debt by 30%.",
        "Built RESTful APIs and microservices for low-latency enterprise applications."
      ]
    },
    {
      company: "Kennesaw State University",
      role: "Graduate Research Assistant",
      period: "Jan 2025 – Aug 2025",
      bullets: [
        "Pioneered an adversarial framework simulating semantic poisoning attacks on LLM agent systems.",
        "Engineered a private Ethereum simulation to test 1000+ attack scenarios.",
        "Implemented RAG pipelines with low-temperature quantization on LLaMA-2 7B."
      ]
    }
  ],
  projects: [
    {
      id: "cyber-threat",
      title: "Cybersecurity Threat Detection",
      tech: ["PySpark", "DQN", "UNSW-NB15"],
      description: "Real-time network traffic classification pipeline.",
      complexity: "Utilized Deep Q-Networks (DQN) for dynamic threat classification in a massive dataset.",
      outcome: "Achieved 96% accuracy and 94% precision."
    },
    {
      id: "vehicle-tracking",
      title: "Real-Time Vehicle Tracking",
      tech: ["YOLOv8", "DeepSORT", "Streamlit"],
      description: "Advanced vehicle detection and tracking system.",
      complexity: "Implemented custom deep learning inference at 3.9 FPS with high tracking stability.",
      outcome: "Processed 20K+ vehicles with 28% improved frame accuracy."
    }
  ]
};
