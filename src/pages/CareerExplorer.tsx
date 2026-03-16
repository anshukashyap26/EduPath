import React, { useState } from 'react';
import { careers, Career } from '../data';
import { motion } from 'framer-motion';
import { Filter, Search, BookOpen, IndianRupee, TrendingUp, Clock, Briefcase, X } from 'lucide-react';

export const CareerExplorer: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  const filteredCareers = careers.filter(c => {
    const matchesStream = filter === 'All' || c.stream === filter;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                         c.description.toLowerCase().includes(search.toLowerCase());
    return matchesStream && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Career Explorer</h1>
          <p className="text-gray-600">Discover paths across Science, Commerce, and Arts.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search careers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0056D2] w-full sm:w-64"
            />
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2">
            <Filter size={18} className="text-gray-400" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-transparent focus:outline-none text-sm font-medium text-gray-700"
            >
              <option value="All">All Streams</option>
              <option value="PCM">Science (PCM)</option>
              <option value="PCB">Science (PCB)</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCareers.map((career) => (
          <motion.div
            layoutId={career.id}
            key={career.id}
            onClick={() => setSelectedCareer(career)}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src={career.image} 
                alt={career.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#0056D2] uppercase tracking-wider">
                {career.stream}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{career.name}</h3>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">{career.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  career.difficulty === 'Hard' ? 'bg-red-50 text-red-600' : 
                  career.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'
                }`}>
                  {career.difficulty} Difficulty
                </span>
                <span className="text-[#0056D2] text-sm font-semibold flex items-center gap-1">
                  Learn More <TrendingUp size={14} />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Career Detail Modal */}
      {selectedCareer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            layoutId={selectedCareer.id}
            className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
          >
            <button 
              onClick={() => setSelectedCareer(null)}
              className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-full">
                <img 
                  src={selectedCareer.image} 
                  alt={selectedCareer.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-12 space-y-8">
                <div>
                  <span className="text-[#0056D2] font-bold text-sm uppercase tracking-widest">{selectedCareer.stream}</span>
                  <h2 className="text-3xl font-bold text-gray-900 mt-2">{selectedCareer.name}</h2>
                </div>

                <p className="text-gray-600 leading-relaxed">{selectedCareer.description}</p>

                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <Clock className="text-blue-500 mt-1" size={20} />
                    <div>
                      <div className="text-xs text-gray-400 font-bold uppercase">Duration</div>
                      <div className="font-semibold text-gray-800">{selectedCareer.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <IndianRupee className="text-green-500 mt-1" size={20} />
                    <div>
                      <div className="text-xs text-gray-400 font-bold uppercase">Avg Salary</div>
                      <div className="font-semibold text-gray-800">{selectedCareer.avgSalary}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BookOpen className="text-purple-500 mt-1" size={20} />
                    <div>
                      <div className="text-xs text-gray-400 font-bold uppercase">Exams</div>
                      <div className="font-semibold text-gray-800">{selectedCareer.entranceExams.join(', ')}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Briefcase className="text-orange-500 mt-1" size={20} />
                    <div>
                      <div className="text-xs text-gray-400 font-bold uppercase">Growth</div>
                      <div className="font-semibold text-gray-800">{selectedCareer.growth}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-gray-900 border-b pb-2">Key Skills Required</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCareer.skills.map(skill => (
                      <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-[#0056D2] text-white py-4 rounded-xl font-bold hover:bg-[#00419e] transition-all">
                  View Full Roadmap
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
