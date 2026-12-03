import { GraduationCap } from "lucide-react";
import type { FormData, ToggleCategory } from "./types";

type Props = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  handleToggle: (category: ToggleCategory, item: string) => void;
  semesters: string[];
  programmingLanguages: string[];
  coreSubjectsList: string[];
  toolsAndDocsList: string[];
};

export default function StepOne({
  formData,
  setFormData,
  handleToggle,
  semesters,
  programmingLanguages,
  coreSubjectsList,
  toolsAndDocsList,
}: Props) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      <div className="flex items-center gap-3 text-base md:text-xl font-medium text-white">
        <GraduationCap className="text-[#E935C1]" />
        <h3>Current Status & Technical Arsenal</h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Current Semester / Year <span className="text-red-400">*</span>
        </label>
        <select
          value={formData.semester}
          onChange={(e) => setFormData((prev) => ({ ...prev, semester: e.target.value }))}
          className="w-full bg-[#0b0f19] border border-gray-700 text-sm text-white rounded-md px-4 py-3 focus:ring-2 focus:ring-[#7775D6] focus:border-transparent outline-none transition-all shadow-inner"
        >
          <option value="" disabled>Select your current year</option>
          {semesters.map((sem) => <option key={sem} value={sem}>{sem}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Programming Languages Known (Select multiple) <span className="text-red-400">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {programmingLanguages.map((lang) => (
            <button
              type="button"
              key={lang}
              onClick={() => handleToggle("languages", lang)}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                formData.languages.includes(lang)
                  ? "bg-[#7775D6]/20 text-white border-[#7775D6] shadow-[0_0_10px_rgba(119,117,214,0.3)]"
                  : "bg-[#0b0f19] text-gray-300 border-gray-700 hover:border-gray-500"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">CS Core Fundamentals Covered</label>
        <div className="flex flex-wrap gap-2">
          {coreSubjectsList.map((subject) => (
            <button
              type="button"
              key={subject}
              onClick={() => handleToggle("coreSubjects", subject)}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                formData.coreSubjects.includes(subject)
                  ? "bg-[#E935C1]/20 text-white border-[#E935C1]"
                  : "bg-[#0b0f19] text-gray-400 border-gray-700 hover:border-gray-500"
              }`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Documentation, Office & Management Tools
        </label>
        <div className="flex flex-wrap gap-2">
          {toolsAndDocsList.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => handleToggle("toolsAndDocs", item)}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                formData.toolsAndDocs.includes(item)
                  ? "bg-indigo-500/20 text-white border-indigo-400"
                  : "bg-[#0b0f19] text-gray-400 border-gray-700 hover:border-gray-500"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
