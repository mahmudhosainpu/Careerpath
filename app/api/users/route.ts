import User from "@/app/models/user";
import connectDB from "@/lib/database";
import { NextResponse } from "next/server";
 

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const newUser = await User.create({
      name: body.name,
      email: body.email,
      age: body.age,
    });

    return NextResponse.json({
      success: true,
      message: "User Created Successfully",
      data: newUser,
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Failed to Create User",
    }, { status: 500 });
  }
}