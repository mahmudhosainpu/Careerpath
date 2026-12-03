import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  currentStep: number;
  totalSteps: number;
  isCurrentStepValid: boolean;
  loading: boolean;
  roadmapAlreadyGenerated: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
};

export default function Navigation({
  currentStep,
  totalSteps,
  isCurrentStepValid,
  loading,
  roadmapAlreadyGenerated,
  onPrevious,
  onNext,
  onSubmit,
}: Props) {
  const submitDisabled = loading || !isCurrentStepValid || roadmapAlreadyGenerated;

  return (
    <div className="mt-10 pt-6 border-t border-gray-700/50 flex items-center justify-between">
      {currentStep === 1 ? (
        <Link href="/" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors">
          Cancel
        </Link>
      ) : (
        <button
          type="button"
          onClick={onPrevious}
          className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors px-4 py-2 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
      )}

      {currentStep < totalSteps ? (
        <button
          type="button"
          onClick={onNext}
          disabled={!isCurrentStepValid}
          className={`rounded-md px-5 py-2.5 text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
            isCurrentStepValid
              ? "bg-white text-gray-900 shadow-sm hover:bg-gray-200 cursor-pointer"
              : "bg-gray-700 text-gray-400 cursor-not-allowed opacity-50"
          }`}
        >
          Next Step <ChevronRight className="w-4 h-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitDisabled}
          className="relative inline-flex items-center cursor-pointer justify-center p-[1.5px] rounded-full group overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="absolute inset-0 bg-linear-to-r from-[#7775D6] to-[#E935C1] rounded-full" />
          <span className="relative inline-flex items-center gap-2 bg-[#0b0f19]/90 backdrop-blur-md text-white px-6 py-2.5 rounded-full text-sm font-semibold">
            {loading ? "Analyzing..." : "Generate AI Roadmap"}
          </span>
        </button>
      )}
    </div>
  );
}
