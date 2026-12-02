"use client";

import React from "react";
import Link from "next/link";
import { BrainCircuit, Map, Target, FileSearch, ArrowRight, Zap, } from "lucide-react";

export default function Features() {
  const detailedFeatures = [
    {
      title: "Intelligent Career Matching",
      description: "Our core AI engine doesn't just look at your major. It analyzes your preferred programming languages, core interests, and working style to find the tech domain where you will truly thrive.",
      icon: BrainCircuit,
      color: "from-blue-500 to-cyan-400",
      stats: ["Analyzes 50+ Tech Roles", "Personalized Matching", "Real-time Processing"]
    },
    {
      title: "Dynamic Learning Roadmaps",
      description: "Forget generic tutorials. Get a step-by-step, week-by-week curriculum tailored to your exact target role. The roadmap adapts based on your current semester and existing knowledge.",
      icon: Map,
      color: "from-[#7775D6] to-[#E935C1]",
      stats: ["Step-by-step Milestones", "Curated Resources", "Project Suggestions"]
    },
    {
      title: "Skill Gap Analysis",
      description: "We compare your current skill set against the industry requirements for your dream job. The AI highlights exactly what technologies you are missing and prioritizes what you should learn next.",
      icon: Target,
      color: "from-emerald-400 to-teal-500",
      stats: ["Industry Standard Comparison", "Priority Matrix", "Time Estimation"]
    },
    {
      title: "Smart Resume Analyzer",
      description: "Upload your current resume and let our AI scan it against ATS (Applicant Tracking System) standards. Get actionable feedback on bullet points, keywords, and formatting.",
      icon: FileSearch,
      color: "from-orange-400 to-rose-400",
      stats: ["ATS Optimization", "Keyword Suggestions", "Formatting Fixes"]
    }
  ];

  return (
    <div className="relative isolate pt-30 pb-20 md:pt-40 md:pb-32 font-open min-h-screen bg-[#0b0f19] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Background Glowing Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#7775D6] to-[#E935C1] opacity-20 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Supercharge Your <span className="text-transparent bg-clip-text bg-linear-to-r from-[#7775D6] to-[#E935C1]">Tech Career</span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            Explore the powerful tools we have built to help Computer Science students navigate the complex world of tech roles, learn the right skills, and land their dream jobs.
          </p>
        </div>

        {/* Feature Blocks */}
        <div className="space-y-16 md:space-y-24">
          {detailedFeatures.map((feature, index) => (
            <div 
              key={feature.title} 
              className={`flex flex-col md:flex-row gap-10 md:gap-16 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Visual/Icon Side */}
              <div className="w-full md:w-1/2">
                <div className="relative aspect-video rounded-3xl bg-gray-900/40 border border-gray-800 backdrop-blur-xl flex items-center justify-center overflow-hidden group">
                  <div className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  <feature.icon className={`w-24 h-24 text-transparent bg-clip-text bg-linear-to-br ${feature.color} opacity-80 group-hover:scale-110 transition-transform duration-500`} stroke="url(#icon-gradient)" />
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-700"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-700"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-700"></div>
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 space-y-6">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 text-sm font-medium`}>
                  <Zap className="w-4 h-4 text-[#7775D6]" />
                  <span className="text-gray-300">Feature 0{index + 1}</span>
                </div>
                
                <h2 className="text-3xl font-bold text-white">{feature.title}</h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {feature.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {feature.stats.map((stat, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="shrink-0 w-5 h-5 rounded-full bg-[#7775D6]/20 flex items-center justify-center">
                        <ArrowRight className="w-3 h-3 text-[#7775D6]" />
                      </div>
                      {stat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-32 text-center bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-3xl p-10 md:p-16 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">Experience the platform yourself</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Stop worrying about what to learn next. Take our AI assessment today and get a crystal clear vision of your future tech career.
          </p>
          <Link
            href="/careerpath"
            className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-colors"
          >
            Start Your Journey <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
