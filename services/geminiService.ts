
import { GoogleGenAI, Type } from "@google/genai";
import { Internship, UserProfile, RoadmapStep } from "../types";

// Fix: Strictly following the @google/genai initialization guideline
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const parseResume = async (text: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Extract skills, education, projects, and experience from this resume text. Normalize skills to standard industry terms.
    Text: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          education: { type: Type.STRING },
          projects: { type: Type.ARRAY, items: { type: Type.STRING } },
          experience: { type: Type.STRING },
        },
        required: ["skills", "education", "projects", "experience"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const generateExplanation = async (user: UserProfile, internship: Internship, score: number) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Explain why a student with these skills [${user.skills.join(', ')}] matched with a ${score}% score for the internship "${internship.title}" at ${internship.company}. 
    Required skills: ${internship.requiredSkills.map(s => s.name).join(', ')}. 
    Keep it professional and encouraging. 2-3 sentences.`,
  });
  return response.text;
};

export const generateRoadmap = async (user: UserProfile, internship: Internship): Promise<RoadmapStep[]> => {
  const missing = internship.requiredSkills.filter(req => !user.skills.includes(req.name));
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a 7-day personalized learning roadmap for a student to gain these missing skills: [${missing.map(m => m.name).join(', ')}] for the role of ${internship.title}.
    Output as JSON array of objects with keys: day, topic, resource, type.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.INTEGER },
            topic: { type: Type.STRING },
            resource: { type: Type.STRING },
            type: { type: Type.STRING },
          },
          required: ["day", "topic", "resource", "type"]
        }
      }
    }
  });
  return JSON.parse(response.text || '[]');
};
