import React from 'react';
import { motion } from 'framer-motion';
import { Search, Map, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CareerQuiz } from '../components/CareerQuiz';

export const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#0056D2] text-white py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/20 skew-x-12 transform translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                <Sparkles size={16} className="text-yellow-300" />
                <span>AI-Powered Career Guidance</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Discover Your <span className="text-blue-200">Future</span> After 12th.
              </h1>
              <p className="text-xl text-blue-100 max-w-lg">
                Personalized career recommendations, exam guides, and college insights to help you make the right choice.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/explorer" className="bg-white text-[#0056D2] px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center gap-2">
                  Explore Careers <ArrowRight size={20} />
                </Link>
                <button className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
                  Watch Demo
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80" 
                alt="Students" 
                className="rounded-3xl shadow-2xl border-8 border-white/10"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-10 bg-white rounded-3xl shadow-xl border border-gray-100">
          {[
            { label: "Career Paths", value: "500+" },
            { label: "Colleges", value: "2000+" },
            { label: "Entrance Exams", value: "50+" },
            { label: "Students Helped", value: "100k+" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold text-[#0056D2] mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Quiz Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Not sure where to start?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Take our interest-based quiz and get instant recommendations tailored to your stream and personality.</p>
        </div>
        <CareerQuiz />
      </section>

      {/* Features Grid */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="text-blue-600" />,
                title: "Career Explorer",
                desc: "Filter through hundreds of careers based on your stream and interests.",
                link: "/explorer"
              },
              {
                icon: <Map className="text-green-600" />,
                title: "Career Roadmaps",
                desc: "Step-by-step guides from 12th grade to your dream job role.",
                link: "/roadmaps"
              },
              {
                icon: <GraduationCap className="text-purple-600" />,
                title: "Top Colleges",
                desc: "Find the best institutions with detailed fee structures and placements.",
                link: "/colleges"
              }
            ].map((feature, i) => (
              <Link to={feature.link} key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
