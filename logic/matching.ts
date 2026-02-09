
import { Internship, UserProfile, MatchResult } from '../types';

export const calculateMatch = (user: UserProfile, internship: Internship): MatchResult => {
  const userSkills = new Set(user.skills.map(s => s.toLowerCase()));
  let totalWeight = 0;
  let matchedWeight = 0;
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  internship.requiredSkills.forEach(skill => {
    const isMatched = userSkills.has(skill.name.toLowerCase());
    totalWeight += skill.weight;
    if (isMatched) {
      matchedWeight += skill.weight;
      matchedSkills.push(skill.name);
    } else {
      missingSkills.push(skill.name);
    }
  });

  const score = Math.round((matchedWeight / totalWeight) * 100);

  return {
    internshipId: internship.id,
    score,
    matchedSkills,
    missingSkills,
    explanation: "" // Will be populated by AI service
  };
};

export const calculateReadinessScore = (user: UserProfile): number => {
  // Simple weighted score for readiness
  // Skills: 50%, Projects: 30%, Experience: 20%
  const skillCount = user.skills.length;
  const projectCount = user.projects.length;
  const hasExp = user.experience.length > 50 ? 1 : 0.5;

  const skillScore = Math.min(100, skillCount * 10) * 0.5;
  const projectScore = Math.min(100, projectCount * 25) * 0.3;
  const expScore = hasExp * 100 * 0.2;

  return Math.round(skillScore + projectScore + expScore);
};
