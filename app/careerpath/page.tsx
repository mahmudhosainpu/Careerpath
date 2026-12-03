"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, GraduationCap, Code2, Briefcase, ChevronLeft, ShieldAlert } from "lucide-react";

export default function CareerPath() {
  const [currentStep, setCurrentStep] = useState( 1 );
  const totalSteps = 4;

  // ===== নতুন: রেজাল্টের জন্য state =====
  const [result, setResult] = useState<{ career: string; probability: number }[] | null>( null );
  const [loading, setLoading] = useState( false );
  const [error, setError] = useState( "" );

  const [formData, setFormData] = useState( {
    semester: "",
    languages: [] as string[],
    coreSubjects: [] as string[],
    toolsAndDocs: [] as string[],
    domain: "",
    careerGoal: "",
    focus: "",
    timeCommitment: "",
    englishProficiency: "",
  } );

  // 100% Comprehensive CSE & IT Management Options for Defense
  const semesters = [
    "1st Year (Exploring basics)",
    "2nd Year (Core subjects)",
    "3rd Year (Advanced topics)",
    "Final Year (Projects & Thesis)",
    "Graduated (Job Seeker / Professional)",
  ];

  const programmingLanguages = [
    "C/C++", "Java", "Python", "JavaScript", "TypeScript",
    "C# (.NET)", "Kotlin", "Swift", "PHP", "Go", "Rust"
  ];

  const coreSubjectsList = [
    "DSA", "OOP", "DBMS", "OS", "Computer Networks",
    "Software Engineering", "Compiler Design"
  ];

  // Technical, Documentation & Management Tools
  const toolsAndDocsList = [
    "Git / GitHub", "Linux / Bash", "MS Office / Google Docs",
    "Figma (UI/UX)", "Jira / Trello (Project Mgmt)", "Docker / AWS"
  ];

  const domains = [
    "Web Development (Fullstack / Frontend / Backend)",
    "Mobile App Dev (Android / iOS / Flutter)",
    "Machine Learning, AI & Data Science",
    "Cyber Security & Network Administration",
    "Cloud Computing & DevOps",
    "Software Quality Assurance (SQA) & Testing",
    "UI/UX Design & Product Management",
    "IT Management, Systems & Infrastructure Operations",
    "Technical Writing & System Documentation"
  ];

  const careerGoals = [
    "Industry Job (Local Software Firms & MNCs)",
    "Remote Tech Job (Global / International Market)",
    "IT Management & Corporate Operations Role",
    "Higher Studies (MSc / PhD Abroad with Scholarship)",
    "Startup & Tech Entrepreneurship",
    "Freelancing & Agency Business (Upwork / Fiverr)"
  ];

  const focusAreas = [
    "Problem Solving & Competitive Programming (Codeforces / LeetCode)",
    "Building Real-world Production-grade Projects",
    "System Design, Architecture & Scalability",
    "IT Infrastructure, Systems Management & Operations",
    "UI/UX Design, Technical Writing & Documentation"
  ];

  const timeCommitments = ["1-2 hours/day (Part-time)", "3-5 hours/day (Consistent)", "5+ hours (Full Focus / Intensive)"];
  const englishLevels = ["Basic (Reading/Writing)", "Intermediate (Conversational)", "Advanced / Fluent (Global Standard)"];

  const handleToggle = ( category: 'languages' | 'coreSubjects' | 'toolsAndDocs', item: string ) => {
    setFormData( ( prev ) => ( {
      ...prev,
      [category]: prev[category].includes( item )
        ? prev[category].filter( ( i ) => i !== item )
        : [...prev[category], item],
    } ) );
  };

  const isCurrentStepValid = () => {
    if ( currentStep === 1 ) return formData.semester !== "" && formData.languages.length > 0;
    if ( currentStep === 2 ) return formData.domain !== "";
    if ( currentStep === 3 ) return formData.careerGoal !== "" && formData.focus !== "";
    if ( currentStep === 4 ) return formData.timeCommitment !== "" && formData.englishProficiency !== "";
    return true;
  };

 
const nextStep = () => {
  if (currentStep < totalSteps && isCurrentStepValid()) {
    setCurrentStep((prev) => prev + 1);

    window.scrollTo({
      top: 50,
      behavior: "smooth",
    });
  }
};

const prevStep = () => {
  if (currentStep > 1) {
    setCurrentStep((prev) => prev - 1);

    window.scrollTo({
      top: 50,
      behavior: "smooth",
    });
  }
};


  // ===== নতুন: Submit চাপলে মডেলকে ডাকার function =====
  const handleSubmit = async () => {
    if ( !isCurrentStepValid() ) return;
    setLoading( true );
    setError( "" );
    setResult( null );
    try {
      const res = await fetch( "/api/career-predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( {
          semester: formData.semester,
          domain: formData.domain,
          career_goal: formData.careerGoal,
          focus: formData.focus,
          time_commitment: formData.timeCommitment,
          english_proficiency: formData.englishProficiency,
          languages: formData.languages,
          core_subjects: formData.coreSubjects,
          tools_and_docs: formData.toolsAndDocs,
        } ),
      } );
      const data = await res.json();
      if ( !res.ok ) throw new Error( data.error || "Something went wrong" );

      const top3 = data.top3 as { career: string; probability: number }[];
      // ৭০% বা বেশি হলে ১টা, না হলে ২টা ক্যারিয়ার দেখাও
      setResult( top3[0].probability >= 70 ? [top3[0]] : [top3[0], top3[1]] );
    } catch ( e ) {
      setError( e instanceof Error ? e.message : "Something went wrong" );
    } finally {
      setLoading( false );
    }
  };

  return (
    <div className="relative isolate pt-30 pb-20 md:pt-40 md:pb-56 font-open min-h-screen bg-[#0b0f19] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">

      <div aria-hidden="true" className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none">
        <div style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)', }} className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75" />
      </div>

      <div className="max-w-4xl w-full relative bg-gray-900/50 backdrop-blur-xl border border-gray-800 px-6 pt-12 pb-16 shadow-2xl shadow-fuchsia-800 rounded-md sm:rounded-3xl sm:px-12 md:px-16">

        {/* Header & Progress */}
        <div className="mb-10 border-b border-gray-700 pb-4 sm:pb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

          {/* Step 1: Status & Technical Arsenal */}
          {currentStep === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="flex items-center gap-3 text-xl font-medium text-white">
                <GraduationCap className="text-[#E935C1]" />
                <h3>Current Status & Technical Arsenal</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Current Semester / Year <span className="text-red-400">*</span></label>
                <select
                  value={formData.semester}
                  onChange={( e ) => setFormData( { ...formData, semester: e.target.value } )}
                  className="w-full bg-[#0b0f19] border border-gray-700 text-sm text-white rounded-md px-4 py-3 focus:ring-2 focus:ring-[#7775D6] focus:border-transparent outline-none transition-all shadow-inner"
                >
                  <option value="" disabled>Select your current year</option>
                  {semesters.map( ( sem ) => ( <option key={sem} value={sem}>{sem}</option> ) )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Programming Languages Known (Select multiple) <span className="text-red-400">*</span></label>
                <div className="flex flex-wrap gap-2">
                  {programmingLanguages.map( ( lang ) => (
                    <button
                      type="button"
                      key={lang}
                      onClick={() => handleToggle( 'languages', lang )}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${formData.languages.includes( lang )
                        ? "bg-[#7775D6]/20 text-white border-[#7775D6] shadow-[0_0_10px_rgba(119,117,214,0.3)]"
                        : "bg-[#0b0f19] text-gray-300 border-gray-700 hover:border-gray-500"
                        }`}
                    >
                      {lang}
                    </button>
                  ) )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">CS Core Fundamentals Covered</label>
                <div className="flex flex-wrap gap-2">
                  {coreSubjectsList.map( ( sub ) => (
                    <button
                      type="button"
                      key={sub}
                      onClick={() => handleToggle( 'coreSubjects', sub )}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${formData.coreSubjects.includes( sub )
                        ? "bg-[#E935C1]/20 text-white border-[#E935C1]"
                        : "bg-[#0b0f19] text-gray-400 border-gray-700 hover:border-gray-500"
                        }`}
                    >
                      {sub}
                    </button>
                  ) )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Documentation, Office & Management Tools</label>
                <div className="flex flex-wrap gap-2">
                  {toolsAndDocsList.map( ( item ) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => handleToggle( 'toolsAndDocs', item )}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${formData.toolsAndDocs.includes( item )
                        ? "bg-indigo-500/20 text-white border-indigo-400"
                        : "bg-[#0b0f19] text-gray-400 border-gray-700 hover:border-gray-500"
                        }`}
                    >
                      {item}
                    </button>
                  ) )}
                </div>
              </div>
            </div>
          )}


          {/* Step 2: Areas of Interest & Micro-Domains */}

          {/* Step 2: Areas of Interest & Micro-Domains */}
          {currentStep === 2 && (
            <div className="w-full min-w-0 max-w-full overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500 space-y-5">

              <div className="flex items-center gap-2.5 sm:gap-3 text-lg sm:text-xl font-medium text-white min-w-0">
                <Code2 className="text-[#7775D6] w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                <h3 className="min-w-0 wrap-break-word">
                  Areas of Interest & Micro-Domains
                </h3>
              </div>

              <div className="w-full min-w-0">
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-3">
                  Which tech domain excites you the most?{" "}
                  <span className="text-red-400">*</span>
                </label>

                <div className="grid w-full min-w-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

                  {domains.map( ( domain ) => (
                    <button
                      type="button"
                      key={domain}
                      onClick={() => setFormData( { ...formData, domain } )}
                      aria-pressed={formData.domain === domain}
                      className={`group relative flex w-full min-w-0 md:min-h-22 items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${formData.domain === domain
                        ? "bg-gray-800/90 border-[#E935C1] shadow-[0_0_12px_rgba(233,53,193,0.25)]"
                        : "bg-[#0b0f19]/80 border-gray-700 hover:border-gray-500"
                        }`}
                    >
                      <span className="min-w-0 flex-1 whitespace-normal break-words [overflow-wrap:anywhere] text-gray-100 text-xs sm:text-sm font-medium leading-relaxed">
                        {domain}
                      </span>

                      {formData.domain === domain && (
                        <CheckCircle2 className="text-[#E935C1] h-5 w-5 shrink-0" />
                      )}
                    </button>
                  ) )}

                </div>
              </div>
            </div>
          )}


          {/* Step 3: Career Goals & Work Style */}
          {currentStep === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">
              <div className="flex items-center gap-3 text-xl font-medium text-white">
                <Briefcase className="text-[#E935C1]" />
                <h3>Career Goals & Learning Focus</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Primary Career Goal <span className="text-red-400">*</span></label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {careerGoals.map( ( goal ) => (
                    <div
                      key={goal}
                      onClick={() => setFormData( { ...formData, careerGoal: goal } )}
                      className={`cursor-pointer p-3 rounded-lg border text-sm transition-all ${formData.careerGoal === goal ? "bg-gray-800 border-[#7775D6] text-white" : "bg-[#0b0f19] border-gray-700 text-gray-300 hover:border-gray-500"
                        }`}
                    >
                      {goal}
                    </div>
                  ) )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Primary Work Style / Focus <span className="text-red-400">*</span></label>
                <div className="space-y-2">
                  {focusAreas.map( ( focus ) => (
                    <div
                      key={focus}
                      onClick={() => setFormData( { ...formData, focus } )}
                      className={`cursor-pointer p-3 rounded-xl border transition-all flex items-center gap-3 ${formData.focus === focus ? "bg-gray-800/80 border-[#7775D6]" : "bg-[#0b0f19]/80 border-gray-700 hover:border-gray-500"
                        }`}
                    >
                      <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${formData.focus === focus ? 'border-[#7775D6]' : 'border-gray-500'}`}>
                        {formData.focus === focus && <div className="h-2 w-2 bg-[#7775D6] rounded-full" />}
                      </div>
                      <span className="text-gray-100 text-sm font-medium">{focus}</span>
                    </div>
                  ) )}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Time Commitment & Constraints */}
          {currentStep === 4 && (
            <div className="animate-in fade-in duration-500 space-y-6">
              <div className="flex items-center gap-3 text-xl font-medium text-white">
                <ShieldAlert className="text-[#7775D6]" />
                <h3>Time Commitment & Constraints</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Daily Time Commitment <span className="text-red-400">*</span></label>
                  <select
                    value={formData.timeCommitment}
                    onChange={( e ) => setFormData( { ...formData, timeCommitment: e.target.value } )}
                    className="w-full bg-[#0b0f19] border border-gray-700 text-sm text-white rounded-md px-3 py-2.5 outline-none"
                  >
                    <option value="" disabled>Select hours per day</option>
                    {timeCommitments.map( t => <option key={t} value={t}>{t}</option> )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">English Proficiency <span className="text-red-400">*</span></label>
                  <select
                    value={formData.englishProficiency}
                    onChange={( e ) => setFormData( { ...formData, englishProficiency: e.target.value } )}
                    className="w-full bg-[#0b0f19] border border-gray-700 text-sm text-white rounded-md px-3 py-2.5 outline-none"
                  >
                    <option value="" disabled>Select level</option>
                    {englishLevels.map( l => <option key={l} value={l}>{l}</option> )}
                  </select>
                </div>
              </div>

              {/* Summary Box */}
              <div className="bg-[#0b0f19]/80 rounded-xl p-4 border border-gray-700 text-xs text-gray-300 space-y-1.5 shadow-inner mt-4">
                <p><strong className="text-white">Semester:</strong> {formData.semester || "N/A"}</p>
                <p><strong className="text-white">Languages:</strong> {formData.languages.join( ", " ) || "None"}</p>
                <p><strong className="text-white">Tools & Docs:</strong> {[...formData.coreSubjects, ...formData.toolsAndDocs].join( ", " ) || "None"}</p>
                <p><strong className="text-white">Domain:</strong> {formData.domain || "N/A"}</p>
                <p><strong className="text-white">Goal & Focus:</strong> {formData.careerGoal} | {formData.focus}</p>
              </div>

              {/* ===== নতুন: error ও রেজাল্ট দেখানোর অংশ ===== */}
              {error && <p className="text-sm text-red-400">{error}</p>}

              {result && (
                <div className="rounded-xl border border-[#7775D6] bg-gray-800/60 p-4 space-y-2">
                  <h4 className="text-white font-semibold">Your Suggested Career Path</h4>
                  {result.map( ( r, i ) => (
                    <div key={r.career} className="flex items-center justify-between text-sm text-gray-100">
                      <span>{i + 1}. {r.career}</span>
                      <span className="text-[#E935C1] font-semibold">{r.probability}%</span>
                    </div>
                  ) )}
                  <p className="text-xs text-gray-400 pt-2">
                    এটি একটি AI-ভিত্তিক পরামর্শ, চূড়ান্ত সিদ্ধান্ত নয়।
                  </p>
                </div>
              )}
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
              type="button"
              onClick={prevStep}
              className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors px-4 py-2 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          )}

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={nextStep}
              disabled={!isCurrentStepValid()}
              className={`rounded-md px-5 py-2.5 text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${isCurrentStepValid()
                ? "bg-white text-gray-900 shadow-sm hover:bg-gray-200 cursor-pointer"
                : "bg-gray-700 text-gray-400 cursor-not-allowed opacity-50"
                }`}
            >
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading || !isCurrentStepValid()}
              className="relative inline-flex items-center cursor-pointer justify-center p-[1.5px] rounded-full group overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="absolute inset-0 bg-linear-to-r from-[#7775D6] to-[#E935C1] rounded-full"></span>
              <span className="relative inline-flex items-center gap-2 bg-[#0b0f19]/90 backdrop-blur-md text-white px-6 py-2.5 rounded-full text-sm font-semibold">
                {loading ? "Analyzing..." : "Generate AI Roadmap"}
              </span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
