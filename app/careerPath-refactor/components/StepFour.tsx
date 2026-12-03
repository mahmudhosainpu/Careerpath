import { ShieldAlert } from "lucide-react";
import type { CareerResult, FormData } from "./types";

type Props = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  timeCommitments: string[];
  englishLevels: string[];
  error: string;
  result: CareerResult[] | null;
};

export default function StepFour({
  formData,
  setFormData,
  timeCommitments,
  englishLevels,
  error,
  result,
}: Props) {
  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex items-center gap-3 text-base md:text-xl  font-medium text-white">
        <ShieldAlert className="text-[#7775D6]" />
        <h3>Time Commitment & Constraints</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Daily Time Commitment <span className="text-red-400">*</span>
          </label>
          <select
            value={formData.timeCommitment}
            onChange={(e) => setFormData((prev) => ({ ...prev, timeCommitment: e.target.value }))}
            className="w-full bg-[#0b0f19] border border-gray-700 text-sm text-white rounded-md px-3 py-2.5 outline-none"
          >
            <option value="" disabled>Select hours per day</option>
            {timeCommitments.map((time) => <option key={time} value={time}>{time}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            English Proficiency <span className="text-red-400">*</span>
          </label>
          <select
            value={formData.englishProficiency}
            onChange={(e) => setFormData((prev) => ({ ...prev, englishProficiency: e.target.value }))}
            className="w-full bg-[#0b0f19] border border-gray-700 text-sm text-white rounded-md px-3 py-2.5 outline-none"
          >
            <option value="" disabled>Select level</option>
            {englishLevels.map((level) => <option key={level} value={level}>{level}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-[#0b0f19]/80 rounded-xl p-4 border border-gray-700 text-xs text-gray-300 space-y-1.5 shadow-inner mt-4">
        <p><strong className="text-white">Semester:</strong> {formData.semester || "N/A"}</p>
        <p><strong className="text-white">Languages:</strong> {formData.languages.join(", ") || "None"}</p>
        <p><strong className="text-white">Tools & Docs:</strong> {[...formData.coreSubjects, ...formData.toolsAndDocs].join(", ") || "None"}</p>
        <p><strong className="text-white">Domain:</strong> {formData.domain || "N/A"}</p>
        <p><strong className="text-white">Goal & Focus:</strong> {formData.careerGoal} | {formData.focus}</p>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      {result && (
        <div className="rounded-xl border border-[#7775D6] bg-gray-800/60 p-4 space-y-2">
          <h4 className="text-white font-semibold">Your Suggested Career Path</h4>
          {result.map((item, index) => (
            <div key={item.career} className="flex items-center justify-between text-sm text-gray-100">
              <span>{index + 1}. {item.career}</span>
              <span className="text-[#E935C1] font-semibold">{item.probability}%</span>
            </div>
          ))}
          <p className="text-xs text-gray-400 pt-2">এটি একটি AI-ভিত্তিক পরামর্শ, চূড়ান্ত সিদ্ধান্ত নয়।</p>
        </div>
      )}
    </div>
  );
}
