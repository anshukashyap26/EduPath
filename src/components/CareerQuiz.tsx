import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, RefreshCcw } from 'lucide-react';
import { careers, Career } from '../data';

const questions = [
  {
    id: 1,
    text: "Which subjects do you enjoy the most?",
    options: [
      { text: "Mathematics & Physics", stream: "PCM" },
      { text: "Biology & Chemistry", stream: "PCB" },
      { text: "Economics & Business", stream: "Commerce" },
      { text: "Literature & History", stream: "Arts" }
    ]
  },
  {
    id: 2,
    text: "What kind of work environment do you prefer?",
    options: [
      { text: "Tech-driven & Innovation", trait: "tech" },
      { text: "Helping people & Healthcare", trait: "help" },
      { text: "Corporate & Finance", trait: "finance" },
      { text: "Creative & Artistic", trait: "creative" }
    ]
  },
  {
    id: 3,
    text: "How much challenge are you looking for?",
    options: [
      { text: "High intensity & Competitive", difficulty: "Hard" },
      { text: "Balanced & Steady", difficulty: "Medium" },
      { text: "Flexible & Creative", difficulty: "Easy" }
    ]
  }
];

export const CareerQuiz: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [results, setResults] = useState<Career[] | null>(null);

  const handleAnswer = (answer: any) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      calculateResults(newAnswers);
    }
  };

  const calculateResults = (finalAnswers: any[]) => {
    const stream = finalAnswers[0].stream;
    const difficulty = finalAnswers[2].difficulty;
    
    const filtered = careers.filter(c => 
      (c.stream === stream || c.stream === "Any") && 
      (c.difficulty === difficulty)
    );
    
    setResults(filtered.length > 0 ? filtered : careers.slice(0, 2));
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResults(null);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-[#0056D2] p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Career Discovery Quiz</h2>
        <p className="text-blue-100">Answer 3 quick questions to find your perfect path.</p>
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          {!results ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Question {step + 1} of {questions.length}</span>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div key={i} className={`h-1.5 w-8 rounded-full ${i <= step ? 'bg-[#0056D2]' : 'bg-gray-200'}`} />
                  ))}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900">{questions[step].text}</h3>

              <div className="grid gap-3">
                {questions[step].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(opt)}
                    className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-100 hover:border-[#0056D2] hover:bg-blue-50 transition-all text-left group"
                  >
                    <span className="font-medium text-gray-700 group-hover:text-[#0056D2]">{opt.text}</span>
                    <ChevronRight size={20} className="text-gray-300 group-hover:text-[#0056D2]" />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">We found some matches!</h3>
              <p className="text-gray-600">Based on your interests, here are the top careers for you:</p>

              <div className="grid gap-4 mt-6">
                {results.map(career => (
                  <div key={career.id} className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between">
                    <div className="text-left">
                      <h4 className="font-bold text-gray-900">{career.name}</h4>
                      <p className="text-sm text-gray-500">{career.stream} • {career.difficulty} Difficulty</p>
                    </div>
                    <button className="text-[#0056D2] font-semibold text-sm hover:underline">View Details</button>
                  </div>
                ))}
              </div>

              <button
                onClick={reset}
                className="mt-8 flex items-center gap-2 mx-auto text-gray-500 hover:text-[#0056D2] transition-colors"
              >
                <RefreshCcw size={18} />
                <span>Retake Quiz</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
