import React from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Career Explorer', path: '/explorer' },
    { name: 'Exams', path: '/exams' },
    { name: 'Colleges', path: '/colleges' },
    { name: 'Roadmaps', path: '/roadmaps' },
    { name: 'Comparison', path: '/comparison' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center gap-2">
              <div className="bg-[#0056D2] p-1.5 rounded-lg">
                <GraduationCap className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold text-[#0056D2] tracking-tight">EduPath</span>
            </NavLink>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-[#0056D2] ${
                    isActive ? 'text-[#0056D2] border-b-2 border-[#0056D2] py-5' : 'text-gray-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <button className="bg-[#0056D2] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#00419e] transition-all">
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-lg">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-gray-600 hover:text-[#0056D2]"
            >
              {link.name}
            </NavLink>
          ))}
          <button className="w-full bg-[#0056D2] text-white px-5 py-3 rounded-lg text-sm font-semibold">
            Join Now
          </button>
        </div>
      )}
    </nav>
  );
};
