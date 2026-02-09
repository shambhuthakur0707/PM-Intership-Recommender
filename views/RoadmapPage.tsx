
import React from 'react';
import { RoadmapStep, Internship } from '../types';
import { Calendar, PlayCircle, FileText, ChevronRight, Trophy } from 'lucide-react';

interface RoadmapPageProps {
  internship: Internship | null;
  steps: RoadmapStep[];
  loading: boolean;
}

const RoadmapPage: React.FC<RoadmapPageProps> = ({ internship, steps, loading }) => {
  if (!internship && !loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mb-6">
          <Calendar size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">No active roadmap</h2>
        <p className="text-slate-500 max-w-md">Select an internship where your match score is below 70% to generate a personalized learning roadmap.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
        <p className="text-slate-600 font-medium">AI is crafting your 7-day master plan...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-3 text-indigo-100 text-sm font-semibold uppercase tracking-widest mb-4">
          <Trophy size={20} /> Bridge the Gap
        </div>
        <h1 className="text-3xl font-bold mb-2">Roadmap for {internship?.title}</h1>
        <p className="text-indigo-100 max-w-2xl opacity-90">
          This 7-day plan is designed to help you master the skills needed for {internship?.company}. Complete these steps to increase your match score.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block"></div>
        
        <div className="space-y-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col md:flex-row gap-6 group">
              {/* Day Marker */}
              <div className="z-10 flex-shrink-0 flex items-center justify-center w-16 h-16 bg-white border-2 border-indigo-600 rounded-2xl shadow-sm text-indigo-600 font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                D{step.day}
              </div>

              {/* Content Card */}
              <div className="flex-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-200 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1">
                      {step.type === 'video' ? <PlayCircle size={14} /> : <FileText size={14} />}
                      {step.type}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{step.topic}</h3>
                    <p className="text-slate-500 text-sm flex items-center gap-1 underline underline-offset-4 decoration-slate-200 hover:decoration-indigo-300 cursor-pointer">
                      Resource: {step.resource}
                    </p>
                  </div>
                  <button className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg text-slate-600 text-sm font-semibold hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                    Mark as Done <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoadmapPage;
