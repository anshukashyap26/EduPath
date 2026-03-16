import React from 'react';
import { colleges, careers } from '../data';
import { MapPin, Star, IndianRupee, Briefcase, Search } from 'lucide-react';

export const Colleges: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Top Colleges</h1>
          <p className="text-gray-600">Explore premier institutions for your chosen career path.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search colleges..."
            className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0056D2] w-full sm:w-64"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {colleges.map((college) => {
          const career = careers.find(c => c.id === college.careerPath);
          return (
            <div key={college.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-blue-50 p-3 rounded-2xl text-[#0056D2]">
                    <Star size={24} fill="currentColor" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{college.rating}</div>
                    <div className="text-xs text-gray-400 font-bold uppercase">Rating</div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0056D2] transition-colors">{college.name}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                  <MapPin size={14} />
                  {college.location}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400 flex items-center gap-2"><IndianRupee size={14} /> Approx Fees</span>
                    <span className="font-bold text-gray-700">{college.fees}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400 flex items-center gap-2"><Briefcase size={14} /> Placement</span>
                    <span className="font-bold text-gray-700">{college.placement}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50">
                  <div className="text-xs text-gray-400 font-bold uppercase mb-2">Best For</div>
                  <span className="inline-block bg-blue-50 text-[#0056D2] px-3 py-1 rounded-full text-xs font-bold">
                    {career?.name || 'General'}
                  </span>
                </div>
              </div>
              <button className="w-full bg-gray-50 text-[#0056D2] py-4 font-bold hover:bg-[#0056D2] hover:text-white transition-all">
                View Admission Details
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
