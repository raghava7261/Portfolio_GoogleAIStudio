
export interface Project {
  id: string;
  title: string;
  tech: string[];
  description: string;
  complexity: string;
  outcome: string;
}

export interface Skill {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
  category: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  icon: string;
}

export interface ResumeData {
  name: string;
  role: string;
  education: {
    institution: string;
    degree: string;
    period: string;
    gpa: string;
    highlights: string[];
  }[];
  skills: Skill[];
  certifications: Certification[];
  experience: {
    company: string;
    role: string;
    period: string;
    bullets: string[];
  }[];
  projects: Project[];
}
