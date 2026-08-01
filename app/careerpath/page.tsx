"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, GraduationCap, Code2, Briefcase, ChevronLeft } from "lucide-react";

export default function CareerPath() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    semester: "",
    languages: [] as string[],
    domain: "",
    focus: "",
  });

  const programmingLanguages = ["C/C++", "Java", "Python", "JavaScript", "TypeScript", "Go", "Rust"];
  const domains = ["Web Development", "Mobile App Dev", "Machine Learning & AI", "Cyber Security", "Data Science", "Cloud Computing"];
  const focusAreas = ["Competitive Programming", "Building Real-world Projects", "Research & Algorithms"];

  const handleLanguageToggle = (lang: string) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter((l) => l !== lang)
        : [...prev.languages, lang],
    }));
  };

  const isCurrentStepValid = () => {
    if (currentStep === 1) return formData.semester !== "" && formData.languages.length > 0;
    if (currentStep === 2) return formData.domain !== "";
    if (currentStep === 3) return formData.focus !== "";
    return true;
  };

  const nextStep = () => {
    if (currentStep < totalSteps && isCurrentStepValid()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="relative isolate pt-30 pb-20 md:pt-40 md:pb-56 font-open min-h-screen bg-[#0b0f19] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
      
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>

      <div className="max-w-4xl w-full relative bg-gray-900/50 backdrop-blur-xl border border-gray-800 px-6 pt-12 pb-16 shadow-2xl shadow-fuchsia-800 rounded-md sm:rounded-3xl sm:px-12 md:px-16 ">
        
        {/* Header & Progress */}
        <div className="mb-10 border-b border-gray-400 pb-4 sm:pb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-[26px] sm:text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Tech Career Assessment
            </h2>
            <p className="mt-2 sm:text-lg text-gray-300">
              For Computer Science & Engineering Students
            </p>
          </div>
          
          <div className="flex items-center justify-center sm:justify-end gap-2 text-sm font-medium text-gray-400">
            <span className="bg-gray-800 text-white px-3 py-1 rounded-full border border-gray-700">Step {currentStep}</span>
            <span>of {totalSteps}</span>
          </div>
        </div>

        {/* Form Content Area */}
        <div className="min-h-80">
          {/* Step 1: Education & Skills */}
          {currentStep === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-3 mb-6 text-xl font-medium text-white">
                <GraduationCap className="text-[#E935C1]" />
                <h3>Current Status & Skills</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Current Semester / Year <span className="text-red-400">*</span></label>
                  <select 
                    value={formData.semester}
                    onChange={(e) => setFormData({...formData, semester: e.target.value})}
                    className="w-full bg-[#0b0f19] border border-gray-700 text-sm text-white rounded-md px-4 py-3 focus:ring-2 focus:ring-[#7775D6] focus:border-transparent outline-none transition-all appearance-none shadow-inner"
                  >
                    <option value="" disabled>Select your current year</option>
                    <option value="1st Year">1st Year (Exploring basics)</option>
                    <option value="2nd Year">2nd Year (Core subjects)</option>
                    <option value="3rd Year">3rd Year (Advanced topics)</option>
                    <option value="Final Year">Final Year (Projects & Thesis)</option>
                    <option value="Graduated">Fresh Graduate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3 -mt-3 sm:mt-0">Programming Languages you know (Select multiple) <span className="text-red-400">*</span></label>
                  <div className="flex flex-wrap gap-1 sm:gap-3">
                    {programmingLanguages.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => handleLanguageToggle(lang)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                          formData.languages.includes(lang)
                            ? "bg-[#7775D6]/20 text-white border-[#7775D6] shadow-[0_0_15px_rgba(119,117,214,0.3)]"
                            : "bg-[#0b0f19] text-gray-300 border-gray-700 hover:border-gray-500 hover:bg-gray-800"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Domain Interest */}
          {currentStep === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-3 mb-6 text-xl font-medium text-white">
                <Code2 className="text-[#7775D6]" />
                <h3>Areas of Interest</h3>
              </div>
              
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Which tech domain excites you the most? <span className="text-red-400">*</span></label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {domains.map((domain) => (
                    <div
                      key={domain}
                      onClick={() => setFormData({...formData, domain})}
                      className={`cursor-pointer p-4 rounded-xl border transition-all duration-200 ${
                        formData.domain === domain
                          ? "bg-gray-800/80 border-[#E935C1] shadow-[0_0_15px_rgba(233,53,193,0.2)]"
                          : "bg-[#0b0f19]/80 border-gray-700 hover:border-gray-500 hover:bg-gray-800"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-gray-100 font-medium">{domain}</span>
                        {formData.domain === domain && <CheckCircle2 className="text-[#E935C1] h-5 w-5" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Work Style */}
          {currentStep === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-3 mb-6 text-xl font-medium text-white">
                <Briefcase className="text-[#E935C1]" />
                <h3>Work Style & Focus</h3>
              </div>
              
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">What is your primary focus right now? <span className="text-red-400">*</span></label>
                <div className="space-y-3">
                  {focusAreas.map((focus) => (
                    <div
                      key={focus}
                      onClick={() => setFormData({...formData, focus})}
                      className={`cursor-pointer p-4 rounded-xl border transition-all duration-200 flex items-center gap-4 ${
                        formData.focus === focus
                          ? "bg-gray-800/80 border-[#7775D6] shadow-[0_0_15px_rgba(119,117,214,0.2)]"
                          : "bg-[#0b0f19]/80 border-gray-700 hover:border-gray-500"
                      }`}
                    >
                      <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${formData.focus === focus ? 'border-[#7775D6]' : 'border-gray-500'}`}>
                         {formData.focus === focus && <div className="h-2.5 w-2.5 bg-[#7775D6] rounded-full" />}
                      </div>
                      <span className="text-gray-100 font-medium">{focus}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className="animate-in fade-in zoom-in-95 duration-500 text-center py-8">
              <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-linear-to-tr from-[#7775D6] to-[#E935C1] mb-6 shadow-xl">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Ready for your AI Roadmap?</h3>
              <p className="text-sm text-gray-300 max-w-md mx-auto mb-8 text-pretty">
               {` We've`} gathered your skills and interests. Our AI will now analyze this data to suggest the best career paths and a tailored roadmap just for you.
              </p>
              
              <div className="bg-[#0b0f19]/80 rounded-xl p-4 text-left max-w-md mx-auto border border-gray-700 text-sm text-gray-400 mb-8 space-y-2 shadow-inner">
                <p><strong className="text-gray-200">Year:</strong> {formData.semester || "Not specified"}</p>
                <p><strong className="text-gray-200">Skills:</strong> {formData.languages.join(", ") || "None selected"}</p>
                <p><strong className="text-gray-200">Interest:</strong> {formData.domain || "Not specified"}</p>
                <p><strong className="text-gray-200">Focus:</strong> {formData.focus || "Not specified"}</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-10 pt-6 border-t border-gray-700/50 flex items-center justify-between">
          {currentStep === 1 ? (
             <Link href="/" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors">
                Cancel
             </Link>
          ) : (
            <button
              onClick={prevStep}
              className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors px-4 py-2"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          )}

          {currentStep < totalSteps ? (
            <button
              onClick={nextStep}
              disabled={!isCurrentStepValid()}
              className={`rounded-md px-5 py-2.5 text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                isCurrentStepValid() 
                  ? "bg-white text-gray-900 shadow-sm hover:bg-gray-200 cursor-pointer" 
                  : "bg-gray-700 text-gray-400 cursor-not-allowed opacity-50"
              }`}
            >
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
             <button
              onClick={() => alert("Backend API integration will happen here!")}
              className="relative inline-flex items-center cursor-pointer justify-center p-[1.5px] rounded-full group overflow-hidden"
            >
              <span className="absolute inset-0 bg-linear-to-r from-[#7775D6] to-[#E935C1] rounded-full"></span>
              <span className="absolute inset-0 bg-linear-to-r from-[#7775D6]/30 to-[#E935C1]/30 blur-md rounded-full group-hover:blur-lg transition-all duration-300"></span>
              <span className="relative inline-flex items-center gap-2 bg-[#0b0f19]/90 backdrop-blur-md text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 group-hover:bg-[#0b0f19]/70">
                Generate AI Roadmap
              </span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
