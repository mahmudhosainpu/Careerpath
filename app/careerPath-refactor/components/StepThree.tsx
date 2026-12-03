import { Briefcase } from "lucide-react";
import type { FormData } from "./types";

type Props = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  careerGoals: string[];
  focusAreas: string[];
};

export default function StepThree({ formData, setFormData, careerGoals, focusAreas }: Props) {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">
      <div className="flex items-center gap-3 text-base md:text-xl font-medium text-white">
        <Briefcase className="text-[#E935C1]" />
        <h3>Career Goals & Learning Focus</h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Primary Career Goal <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {careerGoals.map((goal) => (
            <button
              type="button"
              key={goal}
              onClick={() => setFormData((prev) => ({ ...prev, careerGoal: goal }))}
              aria-pressed={formData.careerGoal === goal}
              className={`text-left cursor-pointer p-3 rounded-lg border text-sm transition-all ${
                formData.careerGoal === goal
                  ? "bg-gray-800 border-[#7775D6] text-white"
                  : "bg-[#0b0f19] border-gray-700 text-gray-300 hover:border-gray-500"
              }`}
            >
              {goal}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Primary Work Style / Focus <span className="text-red-400">*</span>
        </label>
        <div className="space-y-2">
          {focusAreas.map((focus) => (
            <button
              type="button"
              key={focus}
              onClick={() => setFormData((prev) => ({ ...prev, focus }))}
              aria-pressed={formData.focus === focus}
              className={`w-full text-left cursor-pointer p-3 rounded-xl border transition-all flex items-center gap-3 ${
                formData.focus === focus
                  ? "bg-gray-800/80 border-[#7775D6]"
                  : "bg-[#0b0f19]/80 border-gray-700 hover:border-gray-500"
              }`}
            >
              <span className={`h-4 w-4 shrink-0 rounded-full border-2 flex items-center justify-center ${
                formData.focus === focus ? "border-[#7775D6]" : "border-gray-500"
              }`}>
                {formData.focus === focus && <span className="h-2 w-2 bg-[#7775D6] rounded-full" />}
              </span>
              <span className="text-gray-100 text-sm font-medium">{focus}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
