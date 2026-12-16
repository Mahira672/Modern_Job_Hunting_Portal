
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Briefcase,
  Banknote,
  ArrowUpRight,
  Bookmark,
} from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova",
    location: "Remote",
    type: "Full-time",
    salary: "$25 - $40/hour",
    category: "Development",
    description: "Build modern websites using React and Next.js.",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Product Designer",
    company: "DesignHub",
    location: "New York, USA",
    type: "Hybrid",
    salary: "$30 - $45/hour",
    category: "Design",
    description: "Create beautiful and user-friendly digital experiences.",
    skills: ["Figma", "UI/UX", "Prototyping"],
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "CloudBase",
    location: "Remote",
    type: "Full-time",
    salary: "$35 - $50/hour",
    category: "Development",
    description: "Develop APIs, backend systems, and databases.",
    skills: ["Node.js", "MongoDB", "API"],
  },
  {
    id: 4,
    title: "Digital Marketing Specialist",
    company: "Growthify",
    location: "London, UK",
    type: "Part-time",
    salary: "$20 - $30/hour",
    category: "Marketing",
    description: "Manage digital campaigns and grow online presence.",
    skills: ["SEO", "Marketing", "Analytics"],
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "DevStack",
    location: "Remote",
    type: "Full-time",
    salary: "$40 - $60/hour",
    category: "Development",
    description: "Manage cloud infrastructure and deployment pipelines.",
    skills: ["AWS", "Docker", "Kubernetes"],
  },
  {
    id: 6,
    title: "Data Analyst",
    company: "DataWorks",
    location: "New York, USA",
    type: "Contract",
    salary: "$28 - $42/hour",
    category: "Data",
    description: "Analyze data and create useful business reports.",
    skills: ["SQL", "Python", "Power BI"],
  },
];

const categories = [
  "All Jobs",
  "Development",
  "Design",
  "Marketing",
  "Data",
];

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All Types");
  const [category, setCategory] = useState("All Jobs");
  const [savedJobs, setSavedJobs] = useState([]);

  const toggleSaveJob = (jobId) => {
    const updatedJobs = savedJobs.includes(jobId)
      ? savedJobs.filter((id) => id !== jobId)
      : [...savedJobs, jobId];

    setSavedJobs(updatedJobs);

    localStorage.setItem(
      "hireloopSavedJobs",
      JSON.stringify(updatedJobs)
    );
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
      );

    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesType =
      jobType === "All Types" || job.type === jobType;

    const matchesCategory =
      category === "All Jobs" || job.category === category;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesType &&
      matchesCategory
    );
  });

  const resetFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("All Types");
    setCategory("All Jobs");
  };

  return (
    <main className="min-h-screen bg-[#08080b] text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 text-center">
          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            Explore Opportunities
          </span>

          <h1 className="mt-7 text-4xl font-bold sm:text-6xl">
            Find Your{" "}
            <span className="text-indigo-400">Dream Job</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400 sm:text-lg">
            Discover opportunities that match your skills,
            interests, and career goals.
          </p>

          {/* Search */}
          <div className="mx-auto mt-10 grid max-w-4xl gap-3 rounded-2xl border border-white/10 bg-[#121218] p-3 md:grid-cols-[1fr_1fr_auto]">

            <div className="flex items-center gap-3 px-3">
              <Search className="h-5 w-5 text-indigo-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Job title, company or skill"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>

            <div className="flex items-center gap-3 border-t border-white/10 px-3 md:border-l md:border-t-0">
              <MapPin className="h-5 w-5 text-indigo-400" />

              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                document.getElementById("available-jobs")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-xl bg-indigo-600 px-7 py-3 font-semibold hover:bg-indigo-500"
            >
              Search Jobs
            </button>
          </div>
        </div>
      </section>

      {/* Available Jobs */}
      <section
        id="available-jobs"
        className="mx-auto max-w-7xl px-5 py-16"
      >

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-indigo-400">
              OPPORTUNITIES FOR YOU
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Browse Available Jobs
            </h2>

            <p className="mt-2 text-gray-400">
              Find the right opportunity for your career.
            </p>
          </div>

          <p className="text-sm text-gray-400">
            <span className="font-bold text-white">
              {filteredJobs.length}
            </span>{" "}
            jobs found
          </p>
        </div>

        {/* Categories */}
        <div className="mt-8 flex gap-3 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-sm ${
                category === item
                  ? "border-indigo-500 bg-indigo-600 text-white"
                  : "border-white/10 bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#15151c] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="All Types">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Contract">Contract</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="text-sm text-indigo-400 hover:text-indigo-300"
          >
            Clear Filters
          </button>
        </div>

        {/* Job Cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              className="rounded-2xl border border-white/10 bg-[#111116] p-6 transition hover:-translate-y-1 hover:border-indigo-500/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold">
                    {job.title}
                  </h3>

                  <p className="mt-2 text-sm text-indigo-400">
                    {job.company}
                  </p>
                </div>

                <span className="rounded-lg bg-indigo-500/10 px-3 py-2 text-xs text-indigo-300">
                  {job.category}
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-gray-400">
                {job.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-indigo-400" />
                  {job.location}
                </span>

                <span className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-indigo-400" />
                  {job.type}
                </span>

                <span className="flex items-center gap-2">
                  <Banknote className="h-4 w-4 text-indigo-400" />
                  {job.salary}
                </span>
              </div>

              {/* Save Job and Details */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => toggleSaveJob(job.id)}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${
                    savedJobs.includes(job.id)
                      ? "border-indigo-500 bg-indigo-500/15 text-indigo-300"
                      : "border-white/10 text-gray-300 hover:border-indigo-500"
                  }`}
                >
                  <Bookmark className="h-4 w-4" />
                  {savedJobs.includes(job.id) ? "Saved" : "Save Job"}
                </button>

                <Link
                  href={`/job/${job.id}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold hover:bg-indigo-500"
                >
                  View Details
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* No Jobs Found */}
        {filteredJobs.length === 0 && (
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#111116] p-12 text-center">
            <h3 className="text-xl font-bold">
              No Jobs Found
            </h3>

            <p className="mt-2 text-gray-400">
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
