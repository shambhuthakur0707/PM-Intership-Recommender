
export interface Skill {
  name: string;
  weight: number; // 1 to 5
  category: 'technical' | 'soft' | 'domain';
}

export interface UserProfile {
  name: string;
  email: string;
  skills: string[];
  projects: string[];
  education: string;
  experience: string;
  readinessScore: number;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requiredSkills: Skill[];
  sector: string;
  type: 'remote' | 'hybrid' | 'onsite';
}

export interface MatchResult {
  internshipId: string;
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  explanation: string;
}

export interface RoadmapStep {
  day: number;
  topic: string;
  resource: string;
  type: 'article' | 'video' | 'practice';
}
