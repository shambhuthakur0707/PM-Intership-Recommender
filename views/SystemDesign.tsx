
import React from 'react';
import { Database, Server, Cpu, Layers, ShieldCheck } from 'lucide-react';

const SystemDesign: React.FC = () => {
  return (
    <div className="space-y-12 pb-12 animate-fadeIn">
      <header className="border-b border-slate-200 pb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Technical Design Document</h1>
        <p className="text-lg text-slate-500 max-w-3xl">InternMatch AI: A Production-Ready Feature Design for Skill-Based Recommendation.</p>
      </header>

      {/* Database Schema Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Database className="text-indigo-600" size={28} />
          <h2 className="text-2xl font-bold text-slate-900">1. MongoDB Schema Design</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-xs overflow-auto">
            <h4 className="text-emerald-400 mb-2 font-bold">// Users Schema</h4>
            {`{
  _id: ObjectId,
  email: String (index: unique),
  profile: {
    firstName: String,
    lastName: String,
    skills: [ObjectId] (index),
    readinessScore: Number,
    lastActive: Date
  },
  preferences: {
    sectors: [String],
    locations: [String],
    internshipType: Enum['remote', 'hybrid', 'onsite']
  }
}`}
          </div>
          <div className="bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-xs overflow-auto">
            <h4 className="text-emerald-400 mb-2 font-bold">// Internships Schema</h4>
            {`{
  _id: ObjectId,
  companyId: ObjectId (index),
  title: String,
  requirements: [
    { skillId: ObjectId, weight: Number, importance: Enum['critical', 'preferred'] }
  ],
  metadata: {
    location: String,
    sector: String,
    embedding: [Number] // For vector search
  }
}`}
          </div>
        </div>
      </section>

      {/* Algorithms Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Cpu className="text-indigo-600" size={28} />
          <h2 className="text-2xl font-bold text-slate-900">2. Core Algorithms</h2>
        </div>
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Weighted Matching Logic</h3>
            <p className="text-slate-600 text-sm mb-4">The match score is calculated using a weighted intersection over union (IoU) variant:</p>
            <code className="block bg-slate-50 p-4 rounded-lg text-indigo-700 font-mono text-xs">
              MatchScore = (Σ (UserSkills ∩ JobReqs) * Weight_i) / (Σ JobReqs * Weight_i)
            </code>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">ML vs Rule-Based Decision</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-blue-50 rounded-lg">
                <span className="font-bold text-blue-700">Rule-Based:</span> Initial skill extraction, base scoring, and roadmap step sequencing.
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <span className="font-bold text-purple-700">ML (LLMs):</span> Resume NLP parsing, skill normalization, personalized roadmap resource generation, and match explainability.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* API Design Table */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Server className="text-indigo-600" size={28} />
          <h2 className="text-2xl font-bold text-slate-900">3. REST API Design</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Endpoint</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Method</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Purpose</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Auth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              <tr>
                <td className="p-4 font-mono text-indigo-600 font-bold">/v1/resume/parse</td>
                <td className="p-4"><span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs font-bold">POST</span></td>
                <td className="p-4 text-slate-600">Extract skills from PDF/DOC</td>
                <td className="p-4"><ShieldCheck className="text-emerald-500" size={16} /></td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-indigo-600 font-bold">/v1/internships/match</td>
                <td className="p-4"><span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs font-bold">GET</span></td>
                <td className="p-4 text-slate-600">List matches with score explanation</td>
                <td className="p-4"><ShieldCheck className="text-emerald-500" size={16} /></td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-indigo-600 font-bold">/v1/roadmap/generate</td>
                <td className="p-4"><span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs font-bold">POST</span></td>
                <td className="p-4 text-slate-600">Create personalized 7-30 day plan</td>
                <td className="p-4"><ShieldCheck className="text-emerald-500" size={16} /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Real-world considerations */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Layers className="text-indigo-600" size={28} />
          <h2 className="text-2xl font-bold text-slate-900">4. Scalability & Ethics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900">Cold Start Strategy</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              For new users, we use a brief onboarding quiz to capture "Aspirational Skills" and "Interests". For new internships, we rely on content-based filtering (weighted similarity) until interaction data (clicks/saves) is sufficient for collaborative filtering.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900">Bias & Fairness</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              We explicitly remove demographic data (gender, ethnicity, age) from the embedding generation. Resume parsing is anonymized during the skill extraction phase to prevent institutional bias (e.g., favoring specific university names).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SystemDesign;
