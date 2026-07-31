'use client'

import Link from "next/link"



export default function PageSections() {

  return (
    <div className="bg-gray-900">


      <div className="relative isolate px-6 pt-0 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
          />
        </div>

        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">

          <div className="text-center">
            <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
              Discover Your Ideal Career Path with AI
            </h1>

            {/* <div className="pt-9 justify-center mx-auto flex font-open font-medium">
              <Link  className=" flex text-center items-center hover:bg-blue-900 cursor-pointer  bg-blue-700 px-8 py-3 rounded-xl text-2xl font-sans tracking-wider text-balance text-white sm:text-3xl" type="button">

              </Link>
            </div> */}


            <Link href={"/careerpath"} className="font-open relative inline-flex items-center justify-center p-[1.5px] rounded-full mt-6 group overflow-hidden duration-300 hover:shadow-lg shadow-mauve-600">
              {/* Gradient Border Layer */}
              <span className="absolute inset-0 bg-linear-to-r from-[#7775D6] to-[#E935C1] rounded-full"></span>
              {/* Blur effect behind the text (optional subtle glow) */}
              <span className="absolute inset-0 bg-linear-to-r from-[#7775D6]/30 to-[#E935C1]/30 blur-md rounded-full group-hover:blur-lg transition-all duration-300"></span>
              {/* Inner Background (Glassmorphism effect) & Text Layer */}
              <span className="relative inline-flex items-center gap-2 bg-[#0b0f19]/80 backdrop-blur-md text-white px-16 py-3 rounded-full text-2xl font-medium transition-all duration-300 group-hover:bg-[#0b0f19]/60">
                <span>Find Our Career Path</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </Link>

            <p className=" mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
              Tell us about your skills, passions, and interests. Our smart AI model will analyze your inputs and guide you toward the perfect career path tailored for you.
            </p>


          </div>
        </div>


        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
          />
        </div>
      </div>
    </div>
  )
}
