import { Type } from "@google/genai";

export interface Career {
  id: string;
  name: string;
  stream: "PCM" | "PCB" | "Commerce" | "Arts" | "Any";
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  entranceExams: string[];
  eligibility: string;
  skills: string[];
  duration: string;
  jobRoles: string[];
  avgSalary: string;
  growth: string;
  image: string;
}

export interface EntranceExam {
  id: string;
  name: string;
  fullName: string;
  eligibility: string;
  difficulty: "Easy" | "Medium" | "Hard";
  timeline: string;
  description: string;
  website: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  fees: string;
  placement: string;
  careerPath: string;
  rating: number;
}

export const careers: Career[] = [
  {
    id: "software-engineer",
    name: "Software Engineering",
    stream: "PCM",
    difficulty: "Hard",
    description: "Designing, developing, and maintaining software systems and applications.",
    entranceExams: ["JEE Main", "JEE Advanced", "BITSAT"],
    eligibility: "12th with Physics, Chemistry, Maths (min 75%)",
    skills: ["Problem Solving", "Coding", "Logic", "Mathematics"],
    duration: "4 Years (B.Tech/B.E)",
    jobRoles: ["Frontend Developer", "Backend Developer", "Full Stack Engineer", "Data Scientist"],
    avgSalary: "₹6L - ₹25L per annum",
    growth: "High - Constant demand in tech industry",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "doctor",
    name: "Medicine (MBBS)",
    stream: "PCB",
    difficulty: "Hard",
    description: "Diagnosing and treating illnesses and injuries to improve human health.",
    entranceExams: ["NEET UG"],
    eligibility: "12th with Physics, Chemistry, Biology (min 50%)",
    skills: ["Empathy", "Patience", "Analytical Thinking", "Resilience"],
    duration: "5.5 Years",
    jobRoles: ["General Physician", "Surgeon", "Specialist Doctor", "Medical Researcher"],
    avgSalary: "₹8L - ₹30L per annum",
    growth: "Very High - Essential service with high prestige",
    image: "https://images.unsplash.com/photo-1505751172107-573225a9627e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "chartered-accountant",
    name: "Chartered Accountancy",
    stream: "Commerce",
    difficulty: "Hard",
    description: "Managing financial accounts, auditing, and providing tax-related advice.",
    entranceExams: ["CA Foundation"],
    eligibility: "12th in any stream (Commerce preferred)",
    skills: ["Accounting", "Law", "Auditing", "Taxation"],
    duration: "4.5 - 5 Years",
    jobRoles: ["Auditor", "Tax Consultant", "Financial Advisor", "CFO"],
    avgSalary: "₹7L - ₹20L per annum",
    growth: "Stable - High demand in corporate sector",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "graphic-designer",
    name: "Graphic Design",
    stream: "Arts",
    difficulty: "Medium",
    description: "Creating visual content to communicate messages through typography and imagery.",
    entranceExams: ["NIFT", "NID DAT", "UCEED"],
    eligibility: "12th in any stream",
    skills: ["Creativity", "Adobe Suite", "Visual Communication", "Typography"],
    duration: "3 - 4 Years",
    jobRoles: ["UI/UX Designer", "Brand Identity Designer", "Illustrator", "Art Director"],
    avgSalary: "₹3L - ₹12L per annum",
    growth: "Moderate to High - Growing digital economy",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "data-analyst",
    name: "Data Analytics",
    stream: "PCM",
    difficulty: "Medium",
    description: "Interpreting data to help businesses make informed decisions.",
    entranceExams: ["CUET", "State CETs"],
    eligibility: "12th with Maths",
    skills: ["Statistics", "SQL", "Python", "Data Visualization"],
    duration: "3 Years (B.Sc/BCA)",
    jobRoles: ["Data Analyst", "Business Analyst", "Market Researcher"],
    avgSalary: "₹4L - ₹15L per annum",
    growth: "High - Data-driven decision making is key",
    image: "https://images.unsplash.com/photo-1551288049-bbbda540d3cf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fashion-designer",
    name: "Fashion Design",
    stream: "Arts",
    difficulty: "Medium",
    description: "Creating original clothing, accessories, and footwear.",
    entranceExams: ["NIFT", "NID DAT"],
    eligibility: "12th in any stream",
    skills: ["Creativity", "Sewing", "Sketching", "Trend Analysis"],
    duration: "4 Years",
    jobRoles: ["Fashion Designer", "Stylist", "Merchandiser", "Textile Designer"],
    avgSalary: "₹4L - ₹15L per annum",
    growth: "High - Dynamic and global industry",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "lawyer",
    name: "Law (Integrated LLB)",
    stream: "Any",
    difficulty: "Hard",
    description: "Practicing law, providing legal advice, and representing clients in court.",
    entranceExams: ["CLAT", "AILET", "LSAT India"],
    eligibility: "12th in any stream (min 45%)",
    skills: ["Critical Thinking", "Research", "Public Speaking", "Writing"],
    duration: "5 Years (Integrated)",
    jobRoles: ["Corporate Lawyer", "Litigator", "Legal Advisor", "Judge"],
    avgSalary: "₹5L - ₹25L per annum",
    growth: "Very High - Essential in every sector",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pilot",
    name: "Commercial Pilot",
    stream: "PCM",
    difficulty: "Hard",
    description: "Operating aircraft for airlines, cargo, or private clients.",
    entranceExams: ["NDA", "Pilot Entrance Exams"],
    eligibility: "12th with PCM (min 50%)",
    skills: ["Spatial Awareness", "Decision Making", "Technical Knowledge", "Discipline"],
    duration: "18 - 24 Months (Training)",
    jobRoles: ["First Officer", "Captain", "Flight Instructor"],
    avgSalary: "₹15L - ₹60L per annum",
    growth: "High - Expanding aviation sector",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80"
  }
];

export const entranceExams: EntranceExam[] = [
  {
    id: "jee-main",
    name: "JEE Main",
    fullName: "Joint Entrance Examination - Main",
    eligibility: "12th with PCM",
    difficulty: "Hard",
    timeline: "January & April",
    description: "Entrance for NITs, IIITs and other GFTIs. Also a qualifier for JEE Advanced.",
    website: "https://jeemain.nta.nic.in/"
  },
  {
    id: "neet",
    name: "NEET",
    fullName: "National Eligibility cum Entrance Test",
    eligibility: "12th with PCB",
    difficulty: "Hard",
    timeline: "May",
    description: "Single entrance exam for MBBS, BDS and other medical courses in India.",
    website: "https://neet.nta.nic.in/"
  },
  {
    id: "clat",
    name: "CLAT",
    fullName: "Common Law Admission Test",
    eligibility: "12th in any stream (45% marks)",
    difficulty: "Medium",
    timeline: "December",
    description: "Entrance for National Law Universities (NLUs) across India.",
    website: "https://consortiumofnlus.ac.in/"
  }
];

export const colleges: College[] = [
  {
    id: "iit-bombay",
    name: "IIT Bombay",
    location: "Mumbai, Maharashtra",
    fees: "₹2L - ₹3L per year",
    placement: "90%+, Avg package ₹20L+",
    careerPath: "software-engineer",
    rating: 4.9
  },
  {
    id: "aiims-delhi",
    name: "AIIMS Delhi",
    location: "New Delhi",
    fees: "₹1,600 per year",
    placement: "100% (Residency/Practice)",
    careerPath: "doctor",
    rating: 5.0
  },
  {
    id: "srcc-delhi",
    name: "SRCC Delhi",
    location: "New Delhi",
    fees: "₹30k per year",
    placement: "85%+, Avg package ₹10L+",
    careerPath: "chartered-accountant",
    rating: 4.8
  }
];
