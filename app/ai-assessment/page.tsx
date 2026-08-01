
"use client";

import React from "react";
import Link from "next/link";
import { Brain, Cpu, Database, Network, ChevronRight, Lock, CheckCircle } from "lucide-react";

export default function AIAssessmentInfoPage() {
  const processSteps = [
    {
      title: "Data Collection",
      description: "You provide basic inputs about your academic year, programming languages, and areas of interest through our interactive form.",
      icon: Database,
    },
    {
      title: "Contextual Processing",
      description: "The system structures your data and combines it with current industry trends, job market demands, and standard CS curriculums.",
      icon: Network,
    },
    {
      title: "AI Model Analysis",
      description: "Our advanced language model analyzes the context to identify patterns, match you with optimal roles, and generate a custom path.",
      icon: Brain,
    },
    {
      title: "Roadmap Generation",
      description: "The AI outputs a highly structured, week-by-week actionable plan with specific resources, tools, and projects.",
      icon: Cpu,
    },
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
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#9089fc] to-[#ff80b5] opacity-20 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>

      <div className="max-w-7xl w-full mx-auto relative">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7775D6]/10 border border-[#7775D6]/30 text-sm font-medium text-[#7775D6] mb-6">
            <Brain className="w-4 h-4" />
            <span>Powered by Advanced LLMs</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How Our AI Assessment Works
          </h1>
          <p className="text-gray-400 text-lg">
            We use state-of-the-art Generative AI to understand your unique profile and map it directly to the tech industrys real-world requirements.
          </p>
        </div>

        {/* Process Diagram Section */}
        <div className="relative mb-24">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 -translate-y-1/2 z-0"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {processSteps.map((step, index) => (
              <div key={index} className="bg-gray-900/80 backdrop-blur-md border border-gray-800 p-6 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 rounded-xl bg-gray-800 flex items-center justify-center mb-6 shadow-inner">
                  <step.icon className="w-7 h-7 text-[#E935C1]" />
                </div>
                <div className="text-xs font-bold text-[#7775D6] uppercase tracking-wider mb-2">Phase 0{index + 1}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Data Privacy & Accuracy Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-800 p-8 sm:p-10 rounded-3xl">
            <Lock className="w-10 h-10 text-emerald-400 mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Privacy First Approach</h3>
            <p className="text-gray-400 mb-6">
              Your assessment data is strictly used for generating your roadmap. We do not store your personal identifiable information in the AI models, ensuring complete privacy of your academic and skill data.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="w-5 h-5 text-emerald-500" /> No data sold to third parties
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="w-5 h-5 text-emerald-500" /> Ephemeral processing
              </li>
            </ul>
          </div>

          <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-800 p-8 sm:p-10 rounded-3xl">
            <Cpu className="w-10 h-10 text-[#7775D6] mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">High Accuracy Modeling</h3>
            <p className="text-gray-400 mb-6">
              Our backend prompt engineering is meticulously crafted to prevent AI hallucinations. The model is constrained to recommend standard, verified technologies and frameworks actively used in the industry.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="w-5 h-5 text-[#7775D6]" /> Constrained output generation
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle className="w-5 h-5 text-[#7775D6]" /> Industry-verified datasets
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Ready to see the AI in action?</h2>
          <Link
            href="/careerpath"
            className="inline-flex items-center gap-2 bg-linear-to-r from-[#7775D6] to-[#E935C1] text-white px-8 py-4 rounded-full font-semibold shadow-[0_0_20px_rgba(119,117,214,0.4)] hover:shadow-[0_0_30px_rgba(233,53,193,0.6)] transition-all duration-300"
          >
            Start Assessment Now <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
