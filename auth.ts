
import NextAuth from "next-auth";

import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

import bcrypt from "bcryptjs";

import connectDB from "@/lib/database";
import User from "@/app/models/user";

export const { handlers, signIn, signOut, auth } = NextAuth({

  // Login Providers
  providers: [

    // Google Login
    Google({
      clientId: process.env.NEXT_GOOGLE_CLIENT_ID,
      clientSecret: process.env.NEXT_SECRET_GOOGLE_ID,
    }),

    // GitHub Login
    GitHub({
      clientId: process.env.NEXT_GITHUB_CLIENT_ID,
      clientSecret: process.env.NEXT_SECRET_GITHUB_ID,
    }),

    // Email Password Login
    Credentials({
      name: "credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },

        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        try {
          if (
            typeof credentials.email !== "string" ||
            typeof credentials.password !== "string"
          ) {
            return null;
          }

          await connectDB();

          const email = credentials.email.toLowerCase().trim();

          const user = await User.findOne({ email });

          if (!user || !user.password) {
            return null;
          }

          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordCorrect) {
            return null;
          }

          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            image: user.image,
          };

        } catch (error) {
          console.error("Credentials Login Error:", error);
          return null;
        }
      },
    }),
  ],

  // Save Google and GitHub users in MongoDB
  callbacks: {

    async signIn({ user, account }) {

      if (
        account?.provider === "google" ||
        account?.provider === "github"
      ) {
        try {
          if (!user.email) {
            return false;
          }

          await connectDB();

          const email = user.email.toLowerCase().trim();

          const existingUser = await User.findOne({ email });

          if (!existingUser) {
            await User.create({
              name: user.name || "New User",
              email,
              password: null,
              image: user.image || null,
              provider: account.provider,
            });
          }

          return true;

        } catch (error) {
          console.error("Social Login Error:", error);
          return false;
        }
      }

      return true;
    },
  },

  // Session Configuration
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  secret: process.env.AUTH_SECRET,
});
