import React from 'react';
import { entranceExams } from '../data';
import { Calendar, ExternalLink, Award, Users } from 'lucide-react';

export const Exams: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Entrance Exams</h1>
        <p className="text-gray-600">Stay updated with the most important competitive exams in India.</p>
      </div>

      <div className="grid gap-8">
        {entranceExams.map((exam) => (
          <div key={exam.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-all">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/3">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-50 p-3 rounded-2xl text-[#0056D2]">
                    <Award size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{exam.name}</h2>
                </div>
                <p className="text-sm text-gray-500 font-medium mb-6">{exam.fullName}</p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar size={18} className="text-blue-500" />
                    <span className="text-sm">Timeline: <strong>{exam.timeline}</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Users size={18} className="text-green-500" />
                    <span className="text-sm">Eligibility: <strong>{exam.eligibility}</strong></span>
                  </div>
                </div>
              </div>

              <div className="lg:w-2/3 border-l border-gray-100 lg:pl-8">
                <h3 className="font-bold text-gray-900 mb-3">About the Exam</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{exam.description}</p>
                
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-400 uppercase">Difficulty</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      exam.difficulty === 'Hard' ? 'bg-red-50 text-red-600' : 'bg-yellow-50 text-yellow-600'
                    }`}>
                      {exam.difficulty}
                    </span>
                  </div>
                  <a 
                    href={exam.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#0056D2] font-bold text-sm hover:underline"
                  >
                    Official Website <ExternalLink size={14} />
                  </a>
                </div>

                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  <button className="bg-[#0056D2] text-white py-3 rounded-xl font-bold text-sm">
                    Preparation Guide
                  </button>
                  <button className="bg-gray-50 text-gray-700 py-3 rounded-xl font-bold text-sm border border-gray-200">
                    Previous Year Papers
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
