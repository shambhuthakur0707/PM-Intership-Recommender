
import { Internship, UserProfile } from './types';

export const MOCK_USER: UserProfile = {
  name: "Alex Johnson",
  email: "alex.j@example.edu",
  skills: ["Python", "SQL", "Pandas", "Scikit-learn", "Git"],
  projects: ["House Price Prediction Model", "Customer Segmentation Dashboard"],
  education: "B.S. Computer Science, Class of 2025",
  experience: "Research Assistant at University Lab",
  readinessScore: 68
};

export const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: "1",
    title: "AI Research Intern",
    company: "FutureMind AI",
    location: "San Francisco, CA",
    description: "Develop NLP pipelines and optimize transformer models for production.",
    sector: "Technology",
    type: "hybrid",
    requiredSkills: [
      { name: "Python", weight: 5, category: 'technical' },
      { name: "PyTorch", weight: 5, category: 'technical' },
      { name: "NLP", weight: 4, category: 'technical' },
      { name: "FastAPI", weight: 3, category: 'technical' },
      { name: "Problem Solving", weight: 3, category: 'soft' }
    ]
  },
  {
    id: "2",
    title: "Data Science Intern",
    company: "DataStream Corp",
    location: "Remote",
    description: "Build predictive models and visualize insights for large scale retail data.",
    sector: "Retail",
    type: "remote",
    requiredSkills: [
      { name: "SQL", weight: 5, category: 'technical' },
      { name: "Python", weight: 4, category: 'technical' },
      { name: "Pandas", weight: 4, category: 'technical' },
      { name: "A/B Testing", weight: 3, category: 'technical' },
      { name: "Communication", weight: 3, category: 'soft' }
    ]
  },
  {
    id: "3",
    title: "ML Engineering Intern",
    company: "CloudVision",
    location: "Austin, TX",
    description: "Focus on computer vision tasks and model deployment on AWS.",
    sector: "Cybersecurity",
    type: "onsite",
    requiredSkills: [
      { name: "Python", weight: 5, category: 'technical' },
      { name: "OpenCV", weight: 5, category: 'technical' },
      { name: "TensorFlow", weight: 4, category: 'technical' },
      { name: "Docker", weight: 3, category: 'technical' }
    ]
  }
];
