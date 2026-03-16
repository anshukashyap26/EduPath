import React from 'react';
import { careers } from '../data';
import { Map, ChevronRight, GraduationCap, Briefcase, Award } from 'lucide-react';

export const Roadmaps: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Career Roadmaps</h1>
        <p className="text-gray-600">Visual step-by-step guides to help you navigate your journey.</p>
      </div>

      <div className="grid gap-12">
        {careers.slice(0, 3).map((career) => (
          <div key={career.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="bg-[#0056D2] p-3 rounded-2xl text-white">
                <Map size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{career.name} Roadmap</h2>
                <p className="text-gray-500">From 12th Grade to Professional Success</p>
              </div>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-blue-50 hidden md:block" />

              <div className="space-y-12">
                {[
                  { 
                    step: "12th Grade", 
                    icon: <GraduationCap />, 
                    title: "Foundation", 
                    desc: `Complete 12th with ${career.stream} stream. Focus on core subjects like ${career.skills.slice(0, 2).join(', ')}.` 
                  },
                  { 
                    step: "Entrance Exams", 
                    icon: <Award />, 
                    title: "The Gateway", 
                    desc: `Prepare and clear exams like ${career.entranceExams.join(', ')}. Aim for top-tier colleges.` 
                  },
                  { 
                    step: "Undergraduate", 
                    icon: <BookOpen />, 
                    title: "Skill Acquisition", 
                    desc: `Pursue ${career.duration} degree. Focus on internships and building a strong portfolio.` 
                  },
                  { 
                    step: "Professional", 
                    icon: <Briefcase />, 
                    title: "Career Launch", 
                    desc: `Apply for roles like ${career.jobRoles.slice(0, 2).join(', ')}. Start with an average salary of ${career.avgSalary.split('-')[0]}.` 
                  }
                ].map((item, i) => (
                  <div key={i} className="relative flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-16 h-16 bg-white border-4 border-blue-50 rounded-2xl flex items-center justify-center text-[#0056D2] z-10 shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="text-xs font-bold text-[#0056D2] uppercase tracking-widest mb-1">{item.step}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed max-w-2xl">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BookOpen = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);
