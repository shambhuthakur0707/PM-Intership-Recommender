
import React from 'react';
import { UserProfile, Internship } from '../types';
import { calculateReadinessScore } from '../logic/matching';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { Rocket, Target, Users, BookOpen, Clock, FileText } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  internships: Internship[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, internships }) => {
  const readiness = calculateReadinessScore(user);
  
  const chartData = [
    { name: 'Readiness', value: readiness, fill: '#4f46e5' }
  ];

  const stats = [
    { label: 'Active Matches', value: internships.length, icon: Target, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    // Fix: Added FileText to the icon list for stats
    { label: 'Applications', value: '4', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Interview Invites', value: '1', icon: Users, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Skill Points', value: user.skills.length * 120, icon: Rocket, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user.name}!</h1>
        <p className="text-slate-500">You have 3 new internship recommendations today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-sm text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Readiness Score Card */}
        <div className="lg:col-span-1 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Readiness Score</h3>
          <p className="text-sm text-slate-500 mb-8">Overall profile strength for 2024 roles</p>
          
          <div className="w-48 h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="80%" outerRadius="100%" barSize={10} data={chartData} startAngle={90} endAngle={450}>
                <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                <RadialBar background dataKey="value" cornerRadius={30} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-slate-900">{readiness}</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Score</span>
            </div>
          </div>

          <div className="mt-8 space-y-4 w-full">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Skills Strength</span>
              <span className="font-bold text-emerald-600">85%</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[85%]"></div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Project Portfolio</span>
              <span className="font-bold text-amber-500">60%</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full w-[60%]"></div>
            </div>
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
            <button className="text-indigo-600 text-sm font-semibold">View History</button>
          </div>
          
          <div className="space-y-6">
            {[
              // Fix: Using FileText icon for application activities
              { type: 'apply', title: 'Applied to ML Intern at Meta', time: '2 hours ago', icon: FileText, bg: 'bg-blue-50', text: 'text-blue-600' },
              { type: 'roadmap', title: 'Started Roadmap: SQL for Data Science', time: 'Yesterday', icon: BookOpen, bg: 'bg-violet-50', text: 'text-violet-600' },
              { type: 'view', title: 'Viewed AI Ethics Researcher role', time: '2 days ago', icon: Clock, bg: 'bg-slate-50', text: 'text-slate-600' }
            ].map((activity, idx) => (
              <div key={idx} className="flex gap-4">
                <div className={`w-10 h-10 ${activity.bg} ${activity.text} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <activity.icon size={18} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{activity.title}</div>
                  <div className="text-xs text-slate-500">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">!</div>
              <div>
                <div className="text-sm font-bold text-indigo-900">Resume Optimization Tip</div>
                <div className="text-xs text-indigo-700">Add "PyTorch" to your skills to unlock 15+ more roles.</div>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-white text-indigo-600 text-xs font-bold rounded-lg shadow-sm">Apply Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
