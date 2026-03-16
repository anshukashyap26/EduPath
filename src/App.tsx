import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Chatbot } from './components/Chatbot';
import { Home } from './pages/Home';
import { CareerExplorer } from './pages/CareerExplorer';
import { Exams } from './pages/Exams';
import { Colleges } from './pages/Colleges';
import { Roadmaps } from './pages/Roadmaps';
import { Comparison } from './pages/Comparison';
import { GraduationCap, Mail, Phone, MapPin, Github, Twitter, Linkedin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-[#0056D2] p-1.5 rounded-lg">
                <GraduationCap className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold text-[#0056D2]">EduPath</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering students to make informed career choices with data-driven insights and AI guidance.
            </p>
            <div className="flex gap-4">
              <Twitter size={20} className="text-gray-400 hover:text-[#0056D2] cursor-pointer" />
              <Linkedin size={20} className="text-gray-400 hover:text-[#0056D2] cursor-pointer" />
              <Github size={20} className="text-gray-400 hover:text-[#0056D2] cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="/explorer" className="hover:text-[#0056D2]">Career Explorer</a></li>
              <li><a href="/exams" className="hover:text-[#0056D2]">Entrance Exams</a></li>
              <li><a href="/colleges" className="hover:text-[#0056D2]">Top Colleges</a></li>
              <li><a href="/roadmaps" className="hover:text-[#0056D2]">Career Roadmaps</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#0056D2]">Help Center</a></li>
              <li><a href="#" className="hover:text-[#0056D2]">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#0056D2]">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#0056D2]">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center gap-2"><Mail size={16} /> support@edupath.com</li>
              <li className="flex items-center gap-2"><Phone size={16} /> +91 98765 43210</li>
              <li className="flex items-center gap-2"><MapPin size={16} /> New Delhi, India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} EduPath Guidance. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explorer" element={<CareerExplorer />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/roadmaps" element={<Roadmaps />} />
            <Route path="/comparison" element={<Comparison />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}
