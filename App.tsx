
import React, { useState, useCallback } from 'react';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import InternshipListing from './views/InternshipListing';
import RoadmapPage from './views/RoadmapPage';
import SystemDesign from './views/SystemDesign';
import { MOCK_USER, MOCK_INTERNSHIPS } from './constants';
import { UserProfile, Internship, RoadmapStep } from './types';
import { generateRoadmap } from './services/geminiService';
import { FileUp, Search, User, Briefcase, Plus } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<UserProfile>(MOCK_USER);
  const [activeRoadmap, setActiveRoadmap] = useState<{ internship: Internship, steps: RoadmapStep[] } | null>(null);
  const [roadmapLoading, setRoadmapLoading] = useState(false);

  const handleSelectRoadmap = async (internship: Internship) => {
    setActiveTab('roadmap');
    setRoadmapLoading(true);
    try {
      const steps = await generateRoadmap(user, internship);
      setActiveRoadmap({ internship, steps });
    } catch (e) {
      console.error(e);
    } finally {
      setRoadmapLoading(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} internships={MOCK_INTERNSHIPS} />;
      case 'internships':
        return <InternshipListing user={user} internships={MOCK_INTERNSHIPS} onSelectRoadmap={handleSelectRoadmap} />;
      case 'roadmap':
        return <RoadmapPage internship={activeRoadmap?.internship || null} steps={activeRoadmap?.steps || []} loading={roadmapLoading} />;
      case 'design':
        return <SystemDesign />;
      case 'profile':
        return (
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-32 h-32 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                <User size={64} />
              </div>
              <div className="flex-1 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                  <p className="text-slate-500">{user.email}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Core Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {user.skills.map(s => (
                        <span key={s} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                          {s}
                        </span>
                      ))}
                      <button className="px-3 py-1 border border-dashed border-slate-300 text-slate-400 rounded-full text-xs font-medium hover:border-indigo-400 hover:text-indigo-400">
                        + Add Skill
                      </button>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Education</h4>
                    <p className="text-sm text-slate-700">{user.education}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Resume Upload</h4>
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-indigo-400 hover:bg-indigo-50/50 transition-all cursor-pointer group">
                    <FileUp className="mx-auto text-slate-400 group-hover:text-indigo-500 mb-2" size={32} />
                    <p className="text-sm font-medium text-slate-600">Drag & drop your latest resume</p>
                    <p className="text-xs text-slate-400 mt-1">PDF, DOCX up to 5MB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard user={user} internships={MOCK_INTERNSHIPS} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="mb-8 flex justify-between items-center md:hidden">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">I</div>
            <h1 className="text-xl font-bold text-indigo-600">InternMatch</h1>
          </div>
          <button className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
            <User size={20} />
          </button>
      </div>
      {renderContent()}
    </Layout>
  );
};

export default App;
