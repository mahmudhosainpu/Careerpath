import { CheckCircle2, Code2 } from "lucide-react";
import type { FormData } from "./types";

type Props = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  domains: string[];
};

export default function StepTwo({ formData, setFormData, domains }: Props) {
  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500 space-y-5">
      <div className="flex items-center gap-2.5 sm:gap-3 text-base md:text-xl font-medium text-white min-w-0">
        <Code2 className="text-[#7775D6] w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
        <h3 className="min-w-0 wrap-break-word">Areas of Interest & Micro-Domains</h3>
      </div>

      <div className="w-full min-w-0">
        <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-3">
          Which tech domain excites you the most? <span className="text-red-400">*</span>
        </label>

        <div className="grid w-full min-w-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {domains.map((domain) => (
            <button
              type="button"
              key={domain}
              onClick={() => setFormData((prev) => ({ ...prev, domain }))}
              aria-pressed={formData.domain === domain}
              className={`group relative flex w-full min-w-0 md:min-h-22 items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
                formData.domain === domain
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
          ))}
        </div>
      </div>
    </div>
  );
}
