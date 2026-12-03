import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/app/models/user";
import connectDB from "@/lib/database";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { name, email, password, age } = await request.json();


    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      name,
      email,
      age,
      password: hashedPassword
    });

    return NextResponse.json({
      success: true,
      message: "Registration Successful",
      user: {
        name: newUser.name,
        email: newUser.email,
        password: hashedPassword,
      },
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Registration Failed",
    }, { status: 500 });
  }
}