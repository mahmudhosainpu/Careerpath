"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, PlayCircle, Clock, AlertCircle } from "lucide-react";
import { useParams } from "next/navigation";
import { coursePlaylists } from "@/lib/coursePlaylists";

type CourseVideo = {
  id: string;
  title: string;
  duration: string;
};

type VideoCourse = {
  title: string;
  description: string;
  videos: CourseVideo[];
};

// Local Database for all 6 courses
// You can easily replace the 'id' fields below with your own YouTube video IDs later
const coursesDB: Partial<Record<string, VideoCourse>> = {

  "web-development-full-course": {
    title: "Web Development Full Course",
    description: "Complete Web Development course in Bangla by Hablu Programmer covering core web fundamentals, environment setup, and HTML.",
    videos: [
      {
        id: "cc15nktdXjI",
        title: "00. Environment Setup | Complete Web Development Course with Hablu Programmer | Bangla",
        duration: "09:50"
      },
      {
        id: "YdoZmglzFv4",
        title: "20. HTML Form Tag 01 | Complete Web Development Course with Hablu Programmer | Bangla",
        duration: "10:20"
      },
      {
        id: "b4Rlq3KTSik",
        title: "HTML5 Tutorial || HTML Crash Course Bangla - এক টিউটোরিয়ালে HTML শিখুন",
        duration: "160:26"
      },
      {
        id: "PB_FEJddfIA",title: "2023 সালে Web Developer হওয়ার মাস্টার প্লান 😍| How To Become A Web Developer 2023 |",duration: "14:37"
      },
      {
        id: "3VcmZ3anN1I",title: "Freelancing এর শুরুটা হোক এখান থেকে | Web Development 100% Free Course", duration: "12:55"
      }
    ]
  },

  "dsa-mastery": {
    title: "Mastering Data Structures & Algorithms",
    description: "Ace your coding interviews at top tech companies by mastering essential data structures.",
    videos: [
      { id: "RBSGKlAvoiM", title: "1. Data Structures & Algorithms Introduction", duration: "15:20" },
      { id: "8hly31xKli0", title: "2. Arrays and Memory Allocation", duration: "22:15" },
      { id: "jM-zEV6V_Hw", title: "3. Linked Lists Explained in Detail", duration: "35:40" },
      { id: "t0Cq6tV_C-g", title: "4. Binary Trees & Traversal Algorithms", duration: "45:10" },
      { id: "shs0KM3wKv8", title: "5. Dynamic Programming Fundamentals", duration: "55:00" },
    ]
  },

  "mern-stack": {
    title: "Full-Stack MERN Development",
    description: "Build complete, production-ready web applications from scratch using modern tech stacks.",
    videos: [
      { id: "7CqJlxBYj-M", title: "1. React JS Crash Course for Beginners", duration: "1:25:00" },
      { id: "Oe421EPjeBE", title: "2. Node.js & Express API Development", duration: "45:30" },
      { id: "excj0Ya-Neq", title: "3. MongoDB Database Architecture", duration: "32:15" },
      { id: "O3BUHvf458", title: "4. Authentication and JWT Setup", duration: "50:10" },
      { id: "ldYcgPKEZC8", title: "5. Deploying MERN Apps to Production", duration: "25:40" },
    ]
  },
  "machine-learning": {
    title: "Machine Learning & AI Engineering",
    description: "Dive into the world of AI. Learn the math behind machine learning and predictive models.",
    videos: [
      { id: "cKxRvEZd3Mw", title: "1. What is Machine Learning?", duration: "12:00" },
      { id: "aircAruvnKk", title: "2. Neural Networks visually explained", duration: "19:15" },
      { id: "i_LwzRmAEN8", title: "3. Python for Data Science Crash Course", duration: "1:15:00" },
      { id: "7eh4d6sabA0", title: "4. Deep Learning Basics", duration: "40:20" },
      { id: "KNAWp2cw6E4", title: "5. Building your first AI model", duration: "55:10" },
    ]
  },
  "cloud-devops": {
    title: "Cloud Computing & DevOps Mastery",
    description: "Learn how to deploy, scale, and manage modern applications using AWS, Docker, and Kubernetes.",
    videos: [
      { id: "hQcFE0RD0cQ", title: "1. Docker Tutorial for Beginners", duration: "1:05:00" },
      { id: "Xrgk023l4lI", title: "2. AWS Basics Explained", duration: "45:10" },
      { id: "d6WC5n9G_sM", title: "3. Kubernetes Architecture", duration: "30:45" },
      { id: "JcO1XF3n7i0", title: "4. CI/CD Pipelines with GitHub Actions", duration: "25:20" },
      { id: "3c-iBn73dVU", title: "5. Cloud Security Fundamentals", duration: "35:00" },
    ]
  },
  "career-hacking": {
    title: "Tech Resume Building & Interview Hacking",
    description: "Learn how to craft a standout tech resume and master behavioral interviews.",
    videos: [
      { id: "uBcr8L2L6nQ", title: "1. How to write a Software Engineer Resume", duration: "15:30" },
      { id: "J-FVvvEb3K8", title: "2. Acing the Technical Interview", duration: "28:40" },
      { id: "5eYq5ZlO3kE", title: "3. LinkedIn Optimization for Devs", duration: "22:15" },
      { id: "P2v06A5J0J4", title: "4. Behavioral Interview Questions (STAR)", duration: "18:50" },
      { id: "b5Zno5PZc24", title: "5. Salary Negotiation for Tech Jobs", duration: "12:40" },
    ]
  },
  "nextjs-enterprise": {
    title: "Enterprise Web App Dev with Next.js",
    description: "Build scalable, SEO-friendly, and highly performant enterprise applications using Next.js.",
    videos: [
      { id: "ZVnjOPwW4ZA", title: "1. Next.js 14 Full Course 2024", duration: "2:30:00" },
      { id: "wm5gMKuwSYk", title: "2. React Server Components Explained", duration: "18:20" },
      { id: "V6vE_VBe3H8", title: "3. Advanced Routing & Layouts", duration: "25:40" },
      { id: "v_3Hw1yK5Yw", title: "4. Fetching Data in Next.js", duration: "32:10" },
      { id: "KjY94sAKLlw", title: "5. Deploying Next.js to Vercel", duration: "15:00" },
    ]
  }
};

export default function CourseVideoPage() {
  const params = useParams();
  const courseId = params.id as string;

  // Fetch course data based on the URL parameter
  const course = coursesDB[courseId] ?? coursePlaylists.find((item) => item.id === courseId);
  const [activeVideoIndex, setActiveVideoIndex] = useState( 0 );

  // Handle case where course is not found
  if ( !course ) {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex flex-col items-center justify-center p-4">
        <AlertCircle className="w-16 h-16 text-[#E935C1] mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">Course Not Found</h1>
        <p className="text-gray-400 mb-6">The course you are looking for does not exist.</p>
        <Link href="/courses" className="bg-[#7775D6] text-white px-6 py-2 rounded-full font-medium">
          Return to Courses
        </Link>
      </div>
    );
  }

  const isPlaylistCourse = "playlistId" in course;

  return (
    <div className="relative isolate pt-24 pb-20 md:pt-32 md:pb-32 font-open min-h-screen bg-[#0b0f19] px-4 sm:px-6 lg:px-8 overflow-hidden">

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

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Top Navigation */}
        <div className="mb-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Courses
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            {course.title}
          </h1>
          <p className="text-gray-400 mt-2 text-sm">{course.description}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

          {/* Left Side: Video Player (Main Focus) */}
          <div className="w-full lg:w-2/3">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full aspect-video bg-black">
                {/* YouTube Iframe Embed */}
                <iframe
                  src={
                    isPlaylistCourse
                      ? `https://www.youtube.com/embed/videoseries?list=${course.playlistId}&autoplay=1&rel=0`
                      : `https://www.youtube.com/embed/${course.videos[activeVideoIndex].id}?autoplay=1&rel=0`
                  }
                  title={isPlaylistCourse ? course.playlistTitle : "YouTube video player"}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full"
                ></iframe>
              </div>
              <div className="p-6">
                {isPlaylistCourse ? (
                  <>
                    <h2 className="text-xl font-bold text-white mb-2">{course.playlistTitle}</h2>
                    <Link
                      href={`https://www.youtube.com/playlist?list=${course.playlistId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#b8b7ff] hover:text-white"
                    >
                      Open playlist on YouTube
                    </Link>
                  </>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-white mb-2">{course.videos[activeVideoIndex].title}</h2>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.videos[activeVideoIndex].duration}</span>
                      <span className="bg-gray-800 px-3 py-1 rounded-full text-xs font-medium border border-gray-700">
                        Video {activeVideoIndex + 1} of {course.videos.length}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Side: Playlist Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-2xl overflow-hidden h-150 flex flex-col">
              <div className="p-5 border-b border-gray-800 bg-gray-900/90">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-[#E935C1]" /> Course Playlist
                </h3>
                <div className="mt-2 text-xs text-gray-400">
                  {isPlaylistCourse ? "Full YouTube playlist" : `${course.videos.length} videos available`}
                </div>
              </div>

              {/* Scrollable Video List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
                {isPlaylistCourse ? (
                  <Link
                    href={`https://www.youtube.com/playlist?list=${course.playlistId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-xl border border-gray-800/50 bg-gray-800/30 p-4 text-sm text-gray-300 transition-colors hover:border-[#7775D6]/50 hover:bg-gray-800 hover:text-white"
                  >
                    <PlayCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E935C1]" />
                    <span>{course.playlistTitle}<span className="mt-2 block text-xs text-gray-500">Open the complete playlist on YouTube</span></span>
                  </Link>
                ) : (
                  course.videos.map((video, index) => (
                    <button
                      key={video.id}
                      onClick={() => setActiveVideoIndex(index)}
                      className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex gap-3 items-start group ${activeVideoIndex === index
                          ? "bg-[#7775D6]/20 border border-[#7775D6]/50 shadow-[0_0_15px_rgba(119,117,214,0.1)]"
                          : "bg-gray-800/30 hover:bg-gray-800 border border-gray-800/50 hover:border-gray-700"
                        }`}
                    >
                      <div className="mt-1 shrink-0">
                        {activeVideoIndex === index ? (
                          <PlayCircle className="w-5 h-5 text-[#E935C1] animate-pulse" />
                        ) : (
                          <span className="text-gray-500 text-xs font-medium w-5 h-5 flex items-center justify-center rounded-full bg-gray-800 group-hover:bg-gray-700 transition-colors">
                            {index + 1}
                          </span>
                        )}
                      </div>
                      <div>
                        <p className={`text-sm font-medium line-clamp-2 leading-snug ${activeVideoIndex === index ? "text-white" : "text-gray-300 group-hover:text-white transition-colors"}`}>
                          {video.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {video.duration}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
