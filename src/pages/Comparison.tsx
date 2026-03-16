import React, { useState } from 'react';
import { careers, Career } from '../data';
import { Scale, Check, X, IndianRupee, Clock, TrendingUp } from 'lucide-react';

export const Comparison: React.FC = () => {
  const [career1, setCareer1] = useState<Career>(careers[0]);
  const [career2, setCareer2] = useState<Career>(careers[1]);

  const ComparisonRow = ({ label, val1, val2, icon }: { label: string, val1: any, val2: any, icon: React.ReactNode }) => (
    <div className="grid grid-cols-3 gap-4 py-6 border-b border-gray-50 items-center">
      <div className="text-sm font-bold text-gray-400 uppercase flex items-center gap-2">
        {icon} {label}
      </div>
      <div className="text-center font-semibold text-gray-800">{val1}</div>
      <div className="text-center font-semibold text-gray-800">{val2}</div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Career Comparison</h1>
        <p className="text-gray-600">Compare two career paths side-by-side to make an informed decision.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Selection Header */}
        <div className="grid grid-cols-3 gap-4 p-8 bg-gray-50 border-b border-gray-100">
          <div className="flex items-center justify-center">
            <Scale size={32} className="text-[#0056D2]" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Career A</label>
            <select 
              value={career1.id}
              onChange={(e) => setCareer1(careers.find(c => c.id === e.target.value)!)}
              className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0056D2] font-bold text-gray-700"
            >
              {careers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Career B</label>
            <select 
              value={career2.id}
              onChange={(e) => setCareer2(careers.find(c => c.id === e.target.value)!)}
              className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0056D2] font-bold text-gray-700"
            >
              {careers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="p-8">
          <ComparisonRow 
            label="Stream" 
            val1={career1.stream} 
            val2={career2.stream} 
            icon={<TrendingUp size={16} />} 
          />
          <ComparisonRow 
            label="Difficulty" 
            val1={career1.difficulty} 
            val2={career2.difficulty} 
            icon={<Scale size={16} />} 
          />
          <ComparisonRow 
            label="Duration" 
            val1={career1.duration} 
            val2={career2.duration} 
            icon={<Clock size={16} />} 
          />
          <ComparisonRow 
            label="Avg Salary" 
            val1={career1.avgSalary} 
            val2={career2.avgSalary} 
            icon={<IndianRupee size={16} />} 
          />
          <ComparisonRow 
            label="Growth" 
            val1={career1.growth} 
            val2={career2.growth} 
            icon={<TrendingUp size={16} />} 
          />
          
          <div className="grid grid-cols-3 gap-4 py-8">
            <div className="text-sm font-bold text-gray-400 uppercase">Top Skills</div>
            <div className="flex flex-wrap gap-2 justify-center">
              {career1.skills.map(s => <span key={s} className="bg-blue-50 text-[#0056D2] px-2 py-1 rounded text-xs font-medium">{s}</span>)}
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {career2.skills.map(s => <span key={s} className="bg-blue-50 text-[#0056D2] px-2 py-1 rounded text-xs font-medium">{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
