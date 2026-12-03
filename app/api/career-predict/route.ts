import { NextResponse } from "next/server";
import { predictTop3, type StudentInput } from "@/lib/careerModel";

export async function POST(req: Request) {
  try {
    const b = await req.json();

    const strings = [
      "semester", "domain", "career_goal", "focus",
      "time_commitment", "english_proficiency",
    ];
    const lists = ["languages", "core_subjects", "tools_and_docs"];

    for (const k of strings) {
      if (typeof b[k] !== "string" || b[k] === "") {
        return NextResponse.json({ error: `Missing field: ${k}` }, { status: 400 });
      }
    }
    for (const k of lists) {
      if (!Array.isArray(b[k])) b[k] = [];
    }

    const top3 = predictTop3(b as StudentInput, 3);
    return NextResponse.json({ top3 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Server error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
