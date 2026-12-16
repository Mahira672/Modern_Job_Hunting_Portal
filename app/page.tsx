
import Link from "next/link";
import { Briefcase, Building2, Users, Star } from "lucide-react";

import JobDiscovery from "./components/JobDiscovery";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "DevOps Engineer",
];

const stats = [
  { icon: Briefcase, number: "50K", label: "Active Jobs" },
  { icon: Building2, number: "12K", label: "Companies" },
  { icon: Users, number: "2M", label: "Job Seekers" },
  { icon: Star, number: "97%", label: "Satisfaction Rate" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#08080b] text-white">

      {/* HERO SECTION */}
      <section className="relative min-h-[850px] overflow-hidden px-5 pt-16 sm:pt-20">

        {/* Background glow */}
        <div className="pointer-events-none absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">

          {/* Announcement */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5">
            <Briefcase className="h-4 w-4 text-orange-400" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-widest">
              50,000+ NEW JOBS THIS MONTH
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Find Your Dream Job Today
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>

          {/* Job Search */}
          <form
            action="/jobs"
            method="GET"
            className="mx-auto mt-10 flex max-w-3xl flex-col gap-2 rounded-2xl border border-white/10 bg-[#17171c] p-2 shadow-2xl shadow-indigo-500/10 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-3 py-3">
              <svg
                className="h-5 w-5 shrink-0 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" strokeWidth="2" />
                <path d="m16 16 4 4" strokeWidth="2" />
              </svg>

              <input
                type="text"
                name="keyword"
                aria-label="Job title, skill or company"
                placeholder="Job title, skill or company"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>

            <div className="hidden h-9 w-px bg-white/10 sm:block" />

            <div className="flex flex-1 items-center gap-3 px-3 py-3">
              <svg
                className="h-5 w-5 shrink-0 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                  strokeWidth="2"
                />
                <circle cx="12" cy="10" r="2.5" strokeWidth="2" />
              </svg>

              <input
                type="text"
                name="location"
                aria-label="Location or Remote"
                placeholder="Location or Remote"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>

            <button
              type="submit"
              aria-label="Search jobs"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 font-semibold transition hover:bg-indigo-500 sm:w-12 sm:px-0"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" strokeWidth="2" />
                <path d="m16 16 4 4" strokeWidth="2" />
              </svg>
              <span className="sm:hidden">Search Jobs</span>
            </button>
          </form>

          {/* Trending Positions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-xs text-gray-500">
              Trending Position
            </span>

            {trendingPositions.map((position) => (
              <Link
                key={position}
                href={`/jobs?keyword=${encodeURIComponent(position)}`}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-gray-300 transition hover:border-indigo-500 hover:text-white"
              >
                {position}
              </Link>
            ))}
          </div>

        </div>

        {/* GLOBE + STATS */}
        <div className="relative mx-auto mt-16 max-w-5xl">

          <div className="absolute left-1/2 top-12 h-80 w-full -translate-x-1/2 rounded-full bg-indigo-600/30 blur-[100px]" />

          <div className="relative mx-auto aspect-square w-[115%] max-w-[850px] -translate-x-[6%] overflow-hidden rounded-full border border-indigo-400/20 bg-[radial-gradient(ellipse_at_40%_30%,#4441a1_0%,#25235e_32%,#101024_62%,#030308_80%)] shadow-[0_-20px_100px_rgba(91,65,255,0.45)] sm:translate-x-0">

            <div className="absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_35%_20%,rgba(129,140,248,0.5),transparent_55%)]" />

            {/* Continents */}
            <svg
              viewBox="0 0 800 800"
              className="absolute inset-0 h-full w-full opacity-40"
              fill="#aaa9df"
              aria-hidden="true"
            >
              <path d="M140 180 L190 120 L260 100 L290 135 L275 175 L310 190 L300 235 L260 250 L245 290 L205 280 L180 240 L140 230 Z" />
              <path d="M310 290 L355 310 L370 365 L345 420 L330 485 L300 530 L285 470 L270 400 L285 340 Z" />
              <path d="M390 140 L440 110 L500 120 L525 155 L590 165 L625 200 L600 240 L550 250 L535 290 L490 275 L465 310 L425 280 L400 235 L360 205 Z" />
              <path d="M470 330 L520 310 L565 350 L580 405 L550 465 L520 520 L480 490 L460 430 L445 370 Z" />
              <path d="M600 290 L665 280 L700 310 L675 345 L630 350 Z" />
            </svg>

            <div className="absolute inset-x-0 top-[28%] z-10 px-4 text-center">
              <h2 className="text-xl font-semibold leading-relaxed text-white drop-shadow-lg sm:text-2xl md:text-3xl">
                Assisting over 15,000 job seekers
                <br />
                find their dream positions.
              </h2>
            </div>

          </div>

          {/* Stats */}
          <div className="relative z-20 -mt-10 grid grid-cols-2 gap-3 sm:-mt-16 sm:grid-cols-4 sm:gap-4">

            {stats.map(({ icon: Icon, number, label }) => (
              <div
                key={label}
                className="flex min-h-[145px] flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-[#111114] to-[#08080a] p-4 shadow-xl backdrop-blur-xl transition duration-300 hover:border-indigo-500/50 sm:min-h-[170px] sm:p-5"
              >
                <Icon
                  className="h-5 w-5 text-gray-300"
                  aria-hidden="true"
                />

                <div>
                  <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {number}
                  </p>

                  <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                    {label}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>

      </section>

      {/* JOB DISCOVERY SECTION */}
      <JobDiscovery />

      {/* FEATURES SECTION */}
      <FeaturesSection />

      {/* FOOTER SECTION */}
      <Footer />

    </main>
  );
}
