"use client";

import { useState } from "react";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import StepFour from "./components/StepFour";
import Navigation from "./components/Navigation";
import type { CareerResult, FormData, ToggleCategory } from "./components/types";

export default function CareerPath() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [result, setResult] = useState<CareerResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submittedFormData, setSubmittedFormData] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    semester: "",
    languages: [],
    coreSubjects: [],
    toolsAndDocs: [],
    domain: "",
    careerGoal: "",
    focus: "",
    timeCommitment: "",
    englishProficiency: "",
  });

  // Step 1 options
  const semesters = [
    "1st Year (Exploring basics)",
    "2nd Year (Core subjects)",
    "3rd Year (Advanced topics)",
    "Final Year (Projects & Thesis)",
    "Graduated (Job Seeker / Professional)",
  ];

  const programmingLanguages = [
    "C/C++", "Java", "Python", "JavaScript", "TypeScript",
    "C# (.NET)", "Kotlin", "Swift", "PHP", "Go", "Rust",
  ];

  const coreSubjectsList = [
    "DSA", "OOP", "DBMS", "OS", "Computer Networks",
    "Software Engineering", "Compiler Design",
  ];

  const toolsAndDocsList = [
    "Git / GitHub", "Linux / Bash", "MS Office / Google Docs",
    "Figma (UI/UX)", "Jira / Trello (Project Mgmt)", "Docker / AWS",
  ];

  // Step 2 options
  const domains = [
    "Web Development (Fullstack / Frontend / Backend)",
    "Mobile App Dev (Android / iOS / Flutter)",
    "Machine Learning, AI & Data Science",
    "Cyber Security & Network Administration",
    "Cloud Computing & DevOps",
    "Software Quality Assurance (SQA) & Testing",
    "UI/UX Design & Product Management",
    "IT Management, Systems & Infrastructure Operations",
    "Technical Writing & System Documentation",
  ];

  // Step 3 options
  const careerGoals = [
    "Industry Job (Local Software Firms & MNCs)",
    "Remote Tech Job (Global / International Market)",
    "IT Management & Corporate Operations Role",
    "Higher Studies (MSc / PhD Abroad with Scholarship)",
    "Startup & Tech Entrepreneurship",
    "Freelancing & Agency Business (Upwork / Fiverr)",
  ];

  const focusAreas = [
    "Problem Solving & Competitive Programming (Codeforces / LeetCode)",
    "Building Real-world Production-grade Projects",
    "System Design, Architecture & Scalability",
    "IT Infrastructure, Systems Management & Operations",
    "UI/UX Design, Technical Writing & Documentation",
  ];

  // Step 4 options
  const timeCommitments = [
    "1-2 hours/day (Part-time)",
    "3-5 hours/day (Consistent)",
    "5+ hours (Full Focus / Intensive)",
  ];

  const englishLevels = [
    "Basic (Reading/Writing)",
    "Intermediate (Conversational)",
    "Advanced / Fluent (Global Standard)",
  ];

  const handleToggle = (category: ToggleCategory, item: string) => {
    setFormData((prev) => ({
      ...prev,
      [category]: prev[category].includes(item)
        ? prev[category].filter((value) => value !== item)
        : [...prev[category], item],
    }));
  };

  const isCurrentStepValid = () => {
    if (currentStep === 1) return formData.semester !== "" && formData.languages.length > 0;
    if (currentStep === 2) return formData.domain !== "";
    if (currentStep === 3) return formData.careerGoal !== "" && formData.focus !== "";
    if (currentStep === 4) return formData.timeCommitment !== "" && formData.englishProficiency !== "";
    return true;
  };

  const nextStep = () => {
    if (currentStep < totalSteps && isCurrentStepValid()) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 50, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 50, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    if (!isCurrentStepValid() || loading) return;

    // Generate করার পর একই তথ্য থাকলে button disabled থাকবে।
    // Form-এর যেকোনো option বদলালে button আবার enabled হবে।
    setSubmittedFormData(JSON.stringify(formData));

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/career-predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          semester: formData.semester,
          domain: formData.domain,
          career_goal: formData.careerGoal,
          focus: formData.focus,
          time_commitment: formData.timeCommitment,
          english_proficiency: formData.englishProficiency,
          languages: formData.languages,
          core_subjects: formData.coreSubjects,
          tools_and_docs: formData.toolsAndDocs,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      const top3 = data.top3 as CareerResult[];
      setResult(top3[0].probability >= 70 ? [top3[0]] : [top3[0], top3[1]]);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const roadmapAlreadyGenerated = submittedFormData === JSON.stringify(formData);

  return (
    <div className="relative isolate pt-30 pb-20 md:pt-40 md:pb-56 font-open min-h-screen bg-[#0b0f19] py-12 px-4 sm:px-6 lg:px-8 flex items-start justify-center overflow-x-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>

      <div className="max-w-4xl w-full shrink-0 relative bg-gray-900/50 backdrop-blur-xl border border-gray-800 px-6 pt-12 pb-16 shadow-2xl shadow-fuchsia-800 rounded-md sm:rounded-3xl sm:px-12 md:px-16">
        {/* Header & Progress */}
        <div className="mb-10 border-b border-gray-700 pb-4 sm:pb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-[24px] sm:text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Tech Career Assessment
            </h2>
            <p className="mt-2 sm:text-lg text-gray-300">
              For Computer Science & Engineering Students
            </p>
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-2 text-sm font-medium text-gray-400">
            <span className="bg-gray-800 text-white px-3 py-1 rounded-full border border-gray-700">
              Step {currentStep}
            </span>
            <span>of {totalSteps}</span>
          </div>
        </div>

        {/* Current step content */}
        <div className="min-h-80 min-w-0">
          {currentStep === 1 && (
            <StepOne
              formData={formData}
              setFormData={setFormData}
              handleToggle={handleToggle}
              semesters={semesters}
              programmingLanguages={programmingLanguages}
              coreSubjectsList={coreSubjectsList}
              toolsAndDocsList={toolsAndDocsList}
            />
          )}

          {currentStep === 2 && (
            <StepTwo formData={formData} setFormData={setFormData} domains={domains} />
          )}

          {currentStep === 3 && (
            <StepThree
              formData={formData}
              setFormData={setFormData}
              careerGoals={careerGoals}
              focusAreas={focusAreas}
            />
          )}

          {currentStep === 4 && (
            <StepFour
              formData={formData}
              setFormData={setFormData}
              timeCommitments={timeCommitments}
              englishLevels={englishLevels}
              error={error}
              result={result}
            />
          )}
        </div>

        <Navigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          isCurrentStepValid={isCurrentStepValid()}
          loading={loading}
          roadmapAlreadyGenerated={roadmapAlreadyGenerated}
          onPrevious={prevStep}
          onNext={nextStep}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
