
import React, { useState, useEffect } from 'react';
import { Internship, UserProfile, MatchResult } from '../types';
import { calculateMatch } from '../logic/matching';
import { generateExplanation } from '../services/geminiService';
import { CheckCircle, AlertTriangle, Sparkles, MapPin, Building2, ExternalLink } from 'lucide-react';

interface InternshipListingProps {
  user: UserProfile;
  internships: Internship[];
  onSelectRoadmap: (internship: Internship) => void;
}

const InternshipListing: React.FC<InternshipListingProps> = ({ user, internships, onSelectRoadmap }) => {
  const [matches, setMatches] = useState<Record<string, MatchResult>>({});
  const [loadingExplanations, setLoadingExplanations] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const newMatches: Record<string, MatchResult> = {};
    internships.forEach(intern => {
      newMatches[intern.id] = calculateMatch(user, intern);
    });
    setMatches(newMatches);
  }, [user, internships]);

  const handleExplain = async (intern: Internship) => {
    if (matches[intern.id]?.explanation || loadingExplanations[intern.id]) return;

    setLoadingExplanations(prev => ({ ...prev, [intern.id]: true }));
    try {
      const explanation = await generateExplanation(user, intern, matches[intern.id].score);
      setMatches(prev => ({
        ...prev,
        [intern.id]: { ...prev[intern.id], explanation: explanation || "Match explained by skills." }
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingExplanations(prev => ({ ...prev, [intern.id]: false }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recommended Internships</h2>
          <p className="text-slate-500">Based on your AI & Data Science profile</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>All Sectors</option>
            <option>Technology</option>
            <option>Finance</option>
            <option>Healthcare</option>
          </select>
          <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Match %: High to Low</option>
            <option>Newest</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {internships.map(intern => {
          const match = matches[intern.id];
          if (!match) return null;

          return (
            <div key={intern.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-400">
                      {intern.company.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-tight">{intern.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                        <span className="flex items-center gap-1"><Building2 size={14} /> {intern.company}</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> {intern.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    match.score > 80 ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
                    match.score > 50 ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                    'bg-rose-50 text-rose-600 border-rose-200'
                  }`}>
                    {match.score}% Match
                  </div>
                </div>

                <p className="text-slate-600 text-sm line-clamp-2 mb-6">
                  {intern.description}
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Skill Gap Analysis</h4>
                    <div className="flex flex-wrap gap-2">
                      {match.matchedSkills.map(s => (
                        <span key={s} className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-md border border-emerald-100">
                          <CheckCircle size={12} /> {s}
                        </span>
                      ))}
                      {match.missingSkills.map(s => (
                        <span key={s} className="inline-flex items-center gap-1 px-2 py-1 bg-rose-50 text-rose-700 text-xs rounded-md border border-rose-100">
                          <AlertTriangle size={12} /> {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {match.explanation ? (
                    <div className="bg-indigo-50/50 p-3 rounded-lg border border-indigo-100">
                      <div className="flex items-center gap-2 text-indigo-700 text-xs font-bold mb-1">
                        <Sparkles size={14} /> AI MATCH INSIGHT
                      </div>
                      <p className="text-slate-700 text-xs italic leading-relaxed">
                        "{match.explanation}"
                      </p>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleExplain(intern)}
                      disabled={loadingExplanations[intern.id]}
                      className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
                    >
                      {loadingExplanations[intern.id] ? "Thinking..." : "Why was this suggested? Ask AI →"}
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
                      Quick Apply
                    </button>
                    {match.score < 70 && (
                      <button 
                        onClick={() => onSelectRoadmap(intern)}
                        className="px-4 py-2 border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        Get Roadmap
                      </button>
                    )}
                  </div>
                  <button className="p-2 text-slate-400 hover:text-indigo-600">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InternshipListing;
