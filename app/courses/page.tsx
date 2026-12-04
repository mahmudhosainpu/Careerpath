"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle, BookOpen } from "lucide-react";
import { coursePlaylists } from "@/lib/coursePlaylists";

const bannerImage = "/banner.jpg";

export default function Courses() {
  const courses = [
   
   {
      id: "web-development-full-course",
      title: "Web Development Full Course",
      category: "Web Development",
      description:
        "Complete Web Development course in Bangla by Hablu Programmer covering core web fundamentals, environment setup, and HTML.",
      imageUrl: bannerImage,
      buttonText: "Watch Playlist",
    },
   
    {
      id: "dsa-mastery", // ID text আকারে দিলাম রাউটিং এর সুবিধার জন্য
      title: "Mastering Data Structures & Algorithms",
      category: "Foundation & Problem Solving",
      description: "Ace your coding interviews at top tech companies by mastering essential data structures like Trees, Graphs, Hash Tables, and dynamic programming.",
      imageUrl: bannerImage,
      buttonText: "Watch Playlist"
    },
    
    {
      id: "mern-stack",
      title: "Full-Stack MERN Development",
      category: "Web Development",
      description: "Build complete, production-ready web applications from scratch using modern tech stacks like React, Node.js, Express, and MongoDB.",
      imageUrl: bannerImage,
      buttonText: "Watch Playlist"
    },
    {
      id: "machine-learning",
      title: "Machine Learning & AI Engineering",
      category: "Artificial Intelligence & Data",
      description: "Dive into the world of AI. Learn the math behind machine learning, how to build predictive models, and understand deep learning concepts using Python.",
      imageUrl: bannerImage,
      buttonText: "Watch Playlist"
    },
    {
      id: "cloud-devops",
      title: "Cloud Computing & DevOps Mastery",
      category: "Infrastructure & Core Tech",
      description: "Learn how to deploy, scale, and manage modern applications using AWS, Docker, Kubernetes, and CI/CD pipelines. Essential for modern software engineering.",
      imageUrl: bannerImage,
      buttonText: "Watch Playlist"
    },
    {
      id: "career-hacking",
      title: "Tech Resume Building & Interview Hacking",
      category: "Soft Skills & Career",
      description: "Learn how to craft a standout tech resume, optimize your LinkedIn profile, and master behavioral and technical interviews to land your dream job.",
      imageUrl: bannerImage,
      buttonText: "Watch Playlist"
    },
    {
      id: "nextjs-enterprise",
      title: "Enterprise Web App Dev with Next.js",
      category: "Web Development",
      description: "Take your React skills to the next level. Build scalable, SEO-friendly, and highly performant enterprise applications using Next.js and TypeScript.",
      imageUrl: bannerImage,
      buttonText: "Watch Playlist"
    },
    ...coursePlaylists,
  ];

  return (
    <div className="relative isolate pt-20 md:pb-20 lg:pt-40 lg:pb-32 font-open min-h-screen bg-[#0b0f19] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Background Glowing Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#7775D6] to-[#E935C1] opacity-20 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7775D6]/10 border border-[#7775D6]/30 text-sm font-medium text-[#7775D6] mb-6">
            <BookOpen className="w-4 h-4" />
            <span>Curated Learning Resources</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Recommended <span className="text-transparent bg-clip-text bg-linear-to-r from-[#7775D6] to-[#E935C1]">Tech Courses</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Master the most demanded skills in the tech industry. Selected courses to boost your Engineering career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map( ( course ) => (
            <div
              key={course.id}
              className="bg-[#0f172a] border border-gray-800/60 rounded-xl overflow-hidden hover:border-[#7775D6]/50 hover:shadow-[0_0_30px_rgba(119,117,214,0.1)] transition-all duration-300 flex flex-col h-full group"
            >
              {/* Image Section */}
              <div className="p-6 pb-0">
                <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-gray-900 border border-gray-800">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-medium z-0">
                    Image Loading...
                  </div>
                  <Image
                    src={course.imageUrl}
                    alt={course.title}
                    fill
                    unoptimized
                    className="object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    onError={( e ) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                  {/* Category Badge over image */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="bg-[#0b0f19]/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full border border-gray-700 shadow-sm">
                      {course.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex flex-col grow items-start text-left">
                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 hover:text-[#7775D6] transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-8 grow line-clamp-4">
                  {course.description}
                </p>

                {/* Button Section - Changed link to point to dynamic route */}
                <div className="w-full mt-auto text-center">
                  <Link
                    href={`/courses/${course.id}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-gray-600 text-gray-300 hover:text-white hover:border-[#7775D6] hover:bg-[#7775D6]/10 transition-all duration-300 text-sm font-medium w-full sm:w-auto"
                  >
                    <PlayCircle className="w-4 h-4" />
                    {course.buttonText}
                  </Link>
                </div>
              </div>
            </div>
          ) )}
        </div>
      </div>
    </div>
  );
}